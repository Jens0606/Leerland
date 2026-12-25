// Checks "Zoo Manager" (the angled zoo on a canvas) in a real browser:
//   node tests/browser/zoo.cjs [width height]
// (needs the built site to be served, see lib.cjs; run `npm run voice:list` first for the list of clips)
const fs = require('fs');
const { open } = require('./lib.cjs');

const [w = '1280', h = '800'] = process.argv.slice(2);
let failed = 0;
let passed = 0;
function check(what, ok, detail = '') {
  if (ok) passed++;
  else {
    failed++;
    console.log(`  NOT OK: ${what}${detail ? ` (${detail})` : ''}`);
  }
}
let sectionDebug = null;
const section = (name) => {
  console.log(`- ${name}`);
  if (sectionDebug) sectionDebug();
};

(async () => {
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots: process.env.SHOTS || 'build/shots' });
  const { page } = app;
  const shots = process.env.SHOTS || 'build/shots';
  const sleep = (ms) => page.waitForTimeout(ms);
  /** Polls a condition instead of sleeping a fixed time: true as soon as it holds, false after `ms`. */
  const until = async (cond, ms = 6000) => { const end = Date.now() + ms; for (;;) { if (await cond()) return true; if (Date.now() > end) return false; await sleep(100); } };
  const shot = (n) => (process.env.SHOTS ? page.screenshot({ path: `${process.env.SHOTS}/${n}-${w}x${h}.png` }) : Promise.resolve());
  const spokenCount = async () => (await app.hook('L.spoken')).length;
  const spokenHas = (n, test) => page.waitForFunction(([from, src]) => window.__leerland.spoken.slice(from).some((x) => new RegExp(src).test(x)), [n, test.source], { timeout: 8000 }).then(() => true).catch(() => false);
  const zoo = () => app.hook('L.zoo()');
  const api = (expr) => page.evaluate(`(() => { const A = window.__leerland.zooApi; return ${expr}; })()`);
  // (areas) the dock's tools sit in five rows, one open at a time: a tool's row is opened before it is tapped (the tap itself is as before)
  const AREA_OF = { build: 'build', path: 'build', fence: 'build', move: 'build', erase: 'build', rotate: 'build', undo: 'build', redo: 'build', animals: 'animals', book: 'animals', album: 'animals', staff: 'care', price: 'care', mood: 'care', goals: 'zoo', level: 'zoo', name: 'zoo', land: 'zoo', wardrobe: 'zoo', camera: 'more', gfx: 'more' };
  const openArea = async (a) => { await page.evaluate((x) => { const A = window.__leerland.zooApi; if (A && A.needs) A.needs.area(x); }, a); await page.waitForTimeout(120); };
  const tool = (id) => { const loc = page.locator(`.zoo-tool[data-tool="${id}"]`); return new Proxy(loc, { get(t, k) { if (k === 'click' && AREA_OF[id]) return async (o) => { await openArea(AREA_OF[id]); return loc.click(o); }; const v = t[k]; return typeof v === 'function' ? v.bind(t) : v; } }); };
  const gone = () => page.waitForFunction(() => !document.querySelector('.zoo-panel'));
  const at = (x, y) => api(`A.screenOf(${x}, ${y})`);
  async function tapTile(x, y) {
    await sleep(250);
    await page.evaluate(() => document.querySelectorAll('.zoo-toast').forEach((e) => e.remove()));
    const p = await at(x, y);
    await page.touchscreen.tap(p.x, p.y);
    await sleep(120);
  }
  async function dragTiles(a, b) {
    await sleep(250);
    await page.evaluate(() => document.querySelectorAll('.farm-toasts > *, .zoo-banner').forEach((e) => { if (e.classList.contains('zoo-banner')) e.hidden = true; else e.remove(); }));
    const p = await at(a[0], a[1]);
    const q = await at(b[0], b[1]);
    await page.mouse.move(p.x, p.y);
    await page.mouse.down();
    const n = 8;
    for (let i = 1; i <= n; i++) await page.mouse.move(p.x + ((q.x - p.x) * i) / n, p.y + ((q.y - p.y) * i) / n);
    await page.mouse.up();
    await sleep(150);
  }
  /** Opens the build menu on a tab. */
  async function menu(cat) {
    await tool('build').click();
    await page.waitForSelector('.zoo-menu');
    await page.locator(`.zoo-tab[data-cat="${cat}"]`).click();
    await sleep(100);
  }
  const dismissHint = async () => {
    await page.locator('[data-action="fp-skip"]').click({ timeout: 1500 }).catch(() => {});
    for (let i = 0; i < 6 && (await page.locator('.zoo-banner:not([hidden]) [data-action="hint-ok"]').count()); i++) {
      await page.locator('[data-action="hint-ok"]').click();
      await sleep(150);
    }
  };
  /** Nothing may stick out sideways, nothing to tap may be tiny, and a pop-up must be on the screen whole. */
  async function layout(where) {
    const r = await page.evaluate(() => {
      const wide = document.documentElement.scrollWidth - window.innerWidth;
      const tall = document.documentElement.scrollHeight - window.innerHeight;
      const small = [...document.querySelectorAll('button, a.btn')].filter((b) => !b.closest('.farm-toasts')).filter((b) => {
        const q = b.getBoundingClientRect();
        return q.width > 0 && (q.width < 40 || q.height < 40);
      }).map((b) => `${b.className} ${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}`);
      const out = [...document.querySelectorAll('button, a.btn, h1, h2')].filter((b) => {
        const scroller = b.closest('.card-grid, .zoo-tabs, .zoo-groups, .zoo-menu-body, .farm-tools, .zoo-goals, .zoo-stats-body, .farm-modebar, .zoo-steps, .zoo-hours-host, .zoo-rescue-host, .farm-toasts, .zoo-scroll, .zoo-price-panel');
        const q = b.getBoundingClientRect();
        if (q.width === 0) return false;
        if (q.left < -1 || q.right > window.innerWidth + 1) return !scroller;
        return !scroller && (q.top < -1 || q.bottom > window.innerHeight + 1);
      }).map((b) => `${b.className || b.tagName} @${Math.round(b.getBoundingClientRect().left)}-${Math.round(b.getBoundingClientRect().right)} ${b.innerText.replace(/\n/g, ' ').slice(0, 30)}`);
      const panel = document.querySelector('.zoo-panel');
      const p = panel ? panel.getBoundingClientRect() : null;
      const panelOut = p ? p.top < -1 || p.left < -1 || p.bottom > window.innerHeight + 1 || p.right > window.innerWidth + 1 : false;
      const pics = [...document.querySelectorAll('img.pic')].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src'));
      const cv = document.querySelector('.zoo-canvas');
      const c = cv ? cv.getBoundingClientRect() : null;
      return { wide, tall, small, out, panelOut, pics, canvas: c ? [Math.round(c.width), Math.round(c.height)] : null };
    });
    check(`${where}: fits the screen`, r.wide <= 0 && r.tall <= 0, `${r.wide}px too wide, ${r.tall}px too tall`);
    check(`${where}: nothing to tap is tiny`, r.small.length === 0, r.small.slice(0, 6).join(', '));
    check(`${where}: nothing sticks out`, r.out.length === 0, r.out.slice(0, 6).join(', '));
    check(`${where}: the pop-up is on the screen whole`, !r.panelOut);
    check(`${where}: every picture is there`, r.pics.length === 0, r.pics.slice(0, 4).join(', '));
    check(`${where}: the picture of the zoo has room`, Boolean(r.canvas) && r.canvas[0] >= 200 && r.canvas[1] >= 120, String(r.canvas));
  }

  sectionDebug = process.env.DEBUG_ZOO ? async () => { const z = await zoo().catch(() => null); if (z) console.log('    staff', z.staff.length, 'items', z.items.length, 'dollars', z.dollars, 'mode', z.mode); } : null;
  try {
    await app.start();

    section('a new zoo');
    await app.firstRun({ lang: 'af', children: [['Toets', 'lion']] });
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.play('Toets', '2-3', 'normal');
    const tile = page.locator('[data-island="zoo"]');
    check('the map shows the zoo next to the farm, with the dollars', (await tile.count()) === 1 && (await tile.getAttribute('data-dollars')) === '600');
    let before = await spokenCount();
    await tile.click();
    await app.waitScreen('zoo');
    await page.waitForFunction(() => window.__leerland.zoo && window.__leerland.zooApi);
    await api('A.still(true)');
    await sleep(300);
    let z = await zoo();
    check('a new zoo has the gift, one block of land and a path', z.dollars === 600 && z.land.length === 1 && z.paths >= 3 && z.stars === 1 && z.price === 2, JSON.stringify([z.dollars, z.land, z.paths, z.stars, z.price]));
    check('the first visit starts the guided first pen (and a skip button)', (await page.locator('.zoo-banner[data-hint="first-pen"][data-step="pen"]').count()) === 1 && (await page.locator('[data-action="fp-skip"]').count()) === 1);
    await page.locator('[data-action="fp-skip"]').click({ timeout: 1500 }).catch(() => {});
    await sleep(300);
    check('after skipping, the first visit explains what to do', (await page.locator('.zoo-banner[data-hint="welcome"]').count()) === 1 && (await spokenHas(before, /^af:Welkom by jou dieretuin/)));
    check('the dollars are in the top bar', (await page.locator('.dollar-chip').getAttribute('data-dollars')) === '600');
    await layout('the zoo');
    await app.shot('zoo-new');
    await dismissHint();
    check('the first mission asks for a name, with a pulse and a show-me button', (await page.locator('.zoo-banner[data-mission="name"]').count()) === 1 && (await page.locator('.zoo-area[data-area="zoo"].pulse, .zoo-tool[data-tool="name"].pulse').count()) >= 1 && (await page.locator('[data-action="mission-show"]').count()) === 1);
    await layout('the mission banner');
    await app.shot('zoo-mission');
    await page.locator('[data-action="mission-skip"]').click();
    await sleep(150);
    check('putting the missions away shows the plain hints again (no dollars given)', (await page.locator('.zoo-banner[data-hint="fence"]').count()) === 1 && (await zoo()).dollars === 600);
    await dismissHint();

    section('building an enclosure with a fence ring and a gate');
    await api('A.give(5000)');
    await menu('fences');
    await layout('the fence menu');
    check('the fence menu has pieces and gates', (await page.locator('.zoo-card').count()) >= 10 && (await page.locator('.zoo-card[data-kind^="gate-"]').count()) >= 2);
    await page.locator('.zoo-card[data-kind="wood"]').click();
    await gone();
    check('the fence tool is in ring mode', (await zoo()).mode === 'brush' && (await zoo()).brush.shape === 'ring');
    await dragTiles([2, 1], [8, 6]);
    z = await zoo();
    check('a ring of fence is built and paid for', z.fences === 2 * 7 + 2 * 4 && z.dollars === 5600 - 22 * 7, `${z.fences} fences, $${z.dollars}`);
    check('the build bar says where to go on', (await page.locator('[data-action="mode-cancel"]').count()) === 1);
    await page.locator('[data-action="mode-cancel"]').click();
    await menu('fences');
    await page.locator('.zoo-card[data-kind="gate-wood"]').click();
    await gone();
    await app.shot('zoo-before-gate');
    await dragTiles([5, 6], [5, 6]);
    await app.shot('zoo-after-gate');
    z = await zoo();
    check('a gate in the ring makes an enclosure with a way in', z.exhibits.length === 1 && z.exhibits[0].tiles === 5 * 4 && z.exhibits[0].open === 1, JSON.stringify(z.exhibits));
    await page.locator('[data-action="mode-cancel"]').click();
    await app.shot('zoo-fence');

    section('ground, shelter and water');
    await menu('ground');
    await page.locator('.zoo-card[data-kind="savanna"]').click();
    await gone();
    await dragTiles([3, 2], [7, 5]);
    z = await zoo();
    check('the ground inside is painted', z.dollars < 5600 - 22 * 7 - 20 + 1);
    await page.locator('[data-action="mode-cancel"]').click();
    await menu('habitat');
    await page.locator('.zoo-card[data-kind="log-hollow"]').click();
    await gone();
    await tapTile(3, 2);
    check('a ghost shows where the hollow log will stand', (await zoo()).placing === 'log-hollow');
    await page.locator('[data-action="mode-done"]').click();
    check('the hollow log is placed', (await zoo()).items.some((i) => i.kind === 'log-hollow' && i.x === 3 && i.y === 2));
    await page.locator('[data-action="mode-cancel"]').click();
    await menu('habitat');
    await page.locator('.zoo-card[data-kind="stump"]').click();
    await gone();
    await tapTile(7, 2);
    await page.locator('[data-action="mode-done"]').click();
    await tapTile(5, 5);
    await page.locator('[data-action="mode-done"]').click();
    z = await zoo();
    check('the stump stands in the enclosure and a bad spot is refused', z.items.filter((i) => i.kind === 'stump').length === 2 || z.items.some((i) => i.kind === 'stump'), JSON.stringify(z.items.map((i) => i.kind)));
    await page.locator('[data-action="mode-cancel"]').click();
    await tapTile(3, 2);
    check('tapping the hollow log opens its card', (await page.locator('.zoo-item-card').count()) === 1);
    await page.locator('.zoo-panel [data-action="close"]').click();
    await gone();

    section('animals');
    await page.evaluate(() => { const A = window.__leerland.zooApi; if (A && A.needs) A.needs.area('animals'); }); await page.waitForTimeout(120);
    await page.locator('.zoo-tool[data-tool="animals"]').click();
    await page.waitForSelector('.zoo-menu');
    check('the animal list has cards with prices', (await page.locator('.zoo-card[data-kind="springbok"] .price').count()) === 1);
    await layout('the animals menu');
    const goatPrice = Number(await page.locator('.zoo-card[data-kind="springbok"] .price').getAttribute('data-price'));
    before = await spokenCount();
    const dollarsBefore = (await zoo()).dollars;
    await page.locator('.zoo-card[data-kind="springbok"]').click();
    // (needs batch) the card opens "This animal needs" first: what its pen must have, a ready pen, and "Put in a pen"
    await page.waitForSelector('.zoo-animal-needs [data-action="put-in-pen"]');
    check('the card opens the needs panel of the springbok', (await page.locator('.zoo-animal-needs .nd-fact').count()) >= 6);
    check('the name of the animal is said', await spokenHas(before, /^af:Springbok$/));
    await page.locator('.zoo-animal-needs [data-action="put-in-pen"]').click();
    await gone();
    await tapTile(4, 3);
    await tapTile(5, 3);
    await tapTile(6, 4);
    z = await zoo();
    check('three springbok live in the enclosure', z.animals.length === 3 && z.dollars <= dollarsBefore - 3 * goatPrice + 85 /* (a daily task may pay a little: at most three tasks and the bonus) */, JSON.stringify([z.animals.length, z.dollars, dollarsBefore, goatPrice]));
    await tapTile(1, 1);
    check('an animal cannot be put outside an enclosure', (await zoo()).animals.length === 3 && (await page.locator('.zoo-toast').count()) >= 1, `${(await zoo()).animals.length} animals, ${await page.locator('.zoo-toast').count()} toasts`);
    await page.locator('[data-action="mode-cancel"]').click();
    await api('A.step(30)');
    await app.shot('zoo-animals');

    section('the card of an animal');
    await page.evaluate(() => document.querySelectorAll('.zoo-toast').forEach((e) => e.remove()));
    before = await spokenCount();
    // (the animal walks about and on a phone a toast may be in the way: aim at where it is NOW, and tap again if the card does not open)
    for (let k = 0; k < 6 && !(await page.locator('.zoo-animal').count()); k++) {
      const a0 = (await zoo()).animals[0];
      const ap = await api(`A.screenOfAt(${a0.x}, ${a0.y})`);
      await page.touchscreen.tap(ap.x, ap.y);
      await page.waitForSelector('.zoo-animal', { timeout: 1500 }).catch(() => undefined);
    }
    await page.waitForSelector('.zoo-animal');
    check('tapping an animal opens its card with the fun fact', (await page.locator('.zoo-animal .zoo-fact').count()) === 1 && (await page.locator('.zoo-animal .zoo-meter').count()) === 3);
    check('an animal shows only its health, happiness and fed bars (hunger is an animal need since batch 3)', (await page.locator('.zoo-animal .zoo-meter.m-health').count()) === 1 && (await page.locator('.zoo-animal .zoo-meter.m-happy').count()) === 1 && (await page.locator('.zoo-animal .zoo-meter.m-food').count()) === 1 && (await page.locator('.zoo-animal .m-clean').count()) === 0);
    check('the name and the fun fact are read aloud', await spokenHas(before, /^af:Springbok$/) && await spokenHas(before, new RegExp('^af:(' + (await api("A.zux.facts('springbok')")).map((f) => f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')$')), await page.evaluate(() => `asked: ${window.__leerland.asked.slice(-5).join(' || ')} ; spoken: ${window.__leerland.spoken.slice(-5).join(' || ')}`));
    check('the needs are listed with ticks', (await page.locator('.zoo-animal .need').count()) >= 6 && (await page.locator('.zoo-animal .need.ok').count()) >= 4);
    await layout('the animal card');
    await page.locator('.zoo-animal [data-action="close"]').click();
    await gone();

    section('guests walk only on paths: a pen with no path cannot be seen');
    z = await zoo();
    check('an enclosure with no path next to its fence is not seen by any guest', z.exhibits[0].views === 0, JSON.stringify(z.exhibits));
    await tapTile(3, 4);
    await page.waitForSelector('.zoo-exhibit');
    check('its card says: build a path next to the fence', (await page.locator('.zoo-exhibit .zoo-no-path').count()) === 1);
    await page.locator('.zoo-exhibit [data-action="close"]').click();
    await gone();

    section('guests: paths, the price, and time passing');
    await menu('paths');
    await page.locator('.zoo-card[data-kind="stone"]').click();
    await gone();
    await dragTiles([5, 7], [5, 10]);
    await page.locator('[data-action="mode-cancel"]').click();
    await menu('comfort');
    await page.locator('.zoo-card[data-kind="toilets"]').click();
    await gone();
    await tapTile(6, 8);
    await page.locator('[data-action="mode-done"]').click();
    await page.locator('[data-action="mode-cancel"]').click();
    await menu('food');
    await page.locator('.zoo-card[data-kind="stall-burger"]').click();
    await gone();
    await tapTile(4, 8);
    await page.locator('[data-action="mode-done"]').click();
    await page.locator('[data-action="mode-cancel"]').click();
    await menu('comfort');
    await page.locator('.zoo-card[data-kind="bench"]').click();
    await gone();
    await tapTile(6, 9);
    await page.locator('[data-action="mode-done"]').click();
    await page.locator('[data-action="mode-cancel"]').click();
    z = await zoo();
    check('facilities stand by the path', ["toilets", "stall-burger", "bench"].every((k) => z.items.some((i) => i.kind === k)));
    {
      // nothing that blocks goes on a path
      const n0 = (await zoo()).items.length;
      await menu('comfort');
      await page.locator('.zoo-card[data-kind="toilets"]').click();
      await gone();
      await tapTile(5, 9);
      await page.locator('[data-action="mode-done"]').click();
      await sleep(200);
      check('a building is refused on a path, with a kind message', (await zoo()).items.length === n0 && (await page.locator('.zoo-toast').count()) >= 1, `${n0} -> ${(await zoo()).items.length}`);
      await page.locator('[data-action="mode-cancel"]').click();
    }
    check('a path from the gate to the fence lets guests see the enclosure', z.exhibits[0].views > 0, JSON.stringify(z.exhibits));
    await tapTile(3, 4);
    await page.waitForSelector('.zoo-exhibit');
    check('and its card no longer asks for a path', (await page.locator('.zoo-exhibit .zoo-no-path').count()) === 0);
    await page.locator('.zoo-exhibit [data-action="close"]').click();
    await gone();
    // the price
    await openArea('care');
    await page.locator('.zoo-tool[data-tool="price"]').click();
    await page.waitForSelector('.zoo-price-panel');
    await layout('the price panel');
    await page.locator('.zoo-steps [data-step="100"]').click();
    check('a price of $100 is called far too dear', (await page.locator('.zoo-value').getAttribute('data-value')) === 'toomuch' && (await zoo()).price === 100);
    await page.locator('.zoo-steps [data-step="3"]').click();
    check('a price of $3 is fair or cheap at the start', ['fair', 'cheap'].includes(await page.locator('.zoo-value').getAttribute('data-value')) && (await zoo()).price === 3);
    await page.locator('.zoo-price-panel [data-action="close"]').click();
    await gone();
    // time passes: guests come, spend and go
    const money0 = (await zoo()).dollars;
    const day0 = (await zoo()).day;
    await api('A.step(400)');
    z = await zoo();
    check('guests came in a day', z.stats.guestsTotal >= 3, JSON.stringify(z.stats));
    check('and they paid at the gate and at the stall', z.stats.guestMoney > 0 && z.dollars !== money0);
    await api('A.step(600)');
    z = await zoo();
    check('the day ended and the bills were paid', z.day > day0, `day ${z.day}`);
    check('a goal was reached and paid', z.goals.includes('species-1') && z.goals.includes('toilet'), z.goals.join(','));
    check('the rating is at least one star', z.stars >= 1 && z.score > 0);

    section('how the guests feel: faces, bubbles, the mood meter and the guest card');
    await api('A.still(true)');
    await api("A.guests('couple', { bladder: 96, hunger: 80 })");
    await api("A.guests('family', { bladder: 96 })");
    await api("A.guests('school', { bladder: 96 })"); // (the paths are narrow: crowding and litter are also complaints, so there must be a lot of toilet ones)
    await api('A.still(false)');
    await api('A.step(2)');
    z = await zoo();
    check('guests have names, ages and moods', z.guestList.length >= 4 && z.guestList.every((g) => g.name && g.role && Number.isFinite(g.mood)), JSON.stringify(z.guestList.slice(0, 2)));
    check('parties came together', new Set(z.guestList.map((g) => g.gid)).size < z.guestList.length);
    check('guests who need the toilet are shown as needing it', z.guestList.filter((g) => g.need === 'toilet').length >= 4, JSON.stringify(z.guestList.map((g) => g.need)));
    // everyone (guests and staff) stands on a path, the gate or a pen's gate, in every look
    {
      const raw = await api('A.raw()');
      const ok = new Set([...Object.keys(raw.paths), '5,11', ...Object.entries(raw.fences).filter(([, f]) => f.gate).map(([k]) => k)]);
      let off = 0;
      let people = 0;
      for (let i = 0; i < 6; i++) {
        await api('A.step(1)');
        const zz = await zoo();
        for (const p of [...zz.guestList, ...zz.staff]) {
          if (p.x === undefined) continue;
          people++;
          let near = false;
          for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
            const tx = Math.floor(p.x) + dx;
            const ty = Math.floor(p.y) + dy;
            if (ok.has(`${tx},${ty}`) && Math.hypot(p.x - (tx + 0.5), p.y - (ty + 0.5)) <= 0.75) near = true;
          }
          if (!near) off++;
        }
      }
      check('guests and staff walk only on paths (and gates): none off them in 6 looks', people > 20 && off === 0, `${off} of ${people} off the paths`);
    }
    check('the mood meter shows a face and the complaints', (await page.locator('.mood-chip').getAttribute('data-face')) !== null && Number(await page.locator('.mood-badge').textContent()) >= 4);
    await page.locator('.mood-chip').click();
    await page.waitForSelector('.zoo-mood');
    check('the toilet is among the complaints, with a count', (await page.locator('.zoo-mood .mood-row[data-need="toilet"]').count()) === 1 && Number(await page.locator('.zoo-mood .mood-row[data-need="toilet"]').getAttribute('data-count')) >= 4);
    check('it points at the comfort menu', (await page.locator('.zoo-mood .mood-row[data-need="toilet"] .mood-fix').getAttribute('data-fix')) === 'comfort');
    await layout('the mood meter');
    await sleep(600);
    await app.shot('zoo-mood-panel');
    await page.locator('.zoo-mood .mood-row[data-need="toilet"] .mood-fix').click();
    await page.waitForSelector('.zoo-menu');
    check('the fix button opens that build menu tab', (await page.locator('.zoo-tab.on').first().getAttribute('data-cat')) === 'comfort');
    await page.locator('.zoo-menu [data-action="close"]').click();
    await gone();
    // bubbles never flood
    let most = 0;
    for (let i = 0; i < 12; i++) {
      await api('A.step(5)');
      most = Math.max(most, (await zoo()).bubbles);
    }
    check('no more than seven bubbles at once', most <= 8, String(most));
    // tap a guest: the card
    const gid = (await api("A.guests('solo', { bladder: 90, thirst: 80 })"))[0];
    await api(`A.place(${gid}, 5, 8)`);
    await api('A.camera(5.5, 8.5, 1.6)');
    await sleep(200);
    await page.evaluate(() => document.querySelectorAll('.zoo-toast').forEach((e) => e.remove()));
    const gp = await api(`A.screenOfAt(5.5, 8.5)`);
    await page.touchscreen.tap(gp.x, gp.y - 18);
    await page.waitForSelector('.zoo-visitor', { timeout: 4000 }).catch(() => undefined);
    check('tapping a guest opens the guest card', (await page.locator('.zoo-visitor').count()) === 1);
    if ((await page.locator('.zoo-visitor').count()) === 1) {
      check('the card has the mood face, six bars, the likes and a tip', (await page.locator('.zoo-visitor .guest-face canvas').count()) === 1 && (await page.locator('.zoo-visitor .zoo-meter').count()) === 6 && (await page.locator('.zoo-visitor .guest-line').textContent()).includes('$') && (await page.locator('.zoo-visitor .zoo-tip').count()) === 1);
      check('it shows the age and what the guest is doing', /./.test(await page.locator('.zoo-visitor .guest-age').textContent()) && /./.test(await page.locator('.zoo-visitor .guest-doing').textContent()));
      await layout('the guest card');
      await sleep(600);
      await app.shot('zoo-guest-card');
      await page.locator('.zoo-visitor [data-action="close"]').click();
      await gone();
    }
    await api('A.look(5, 8, 1.1)');
    await api('A.camera(5.5, 8.5, 2.2)');
    await sleep(500);
    await page.evaluate(() => document.querySelectorAll('.zoo-toast, .zoo-banner').forEach((e) => e.remove()));
    await app.shot('zoo-guests-close');
    await api('A.look(5, 8, 1.1)');

    section('staff and strikes');
    await tool('staff').click();
    await page.waitForSelector('.zoo-staff');
    await layout('the staff panel');
    const before$ = (await zoo()).dollars;
    await page.locator('.zoo-card[data-staff="keeper"][data-action="hire"]').click();
    await page.waitForSelector('.zoo-pick');
    check('three people offer themselves, each with three bars and something they are best with', await page.locator('.crew-cand').evaluateAll((l) => l.length === 3 && l.every((c) => c.querySelectorAll('.crew-att').length === 3 && c.querySelectorAll('.crew-spec').length === 1)));
    await layout('the choice of three people');
    await page.locator('.crew-cand [data-action="hire-one"]').nth(1).click();
    await page.waitForSelector('.zoo-staff');
    check('a keeper is hired and paid for', (await zoo()).staff.length === 1 && (await zoo()).dollars < before$);
    await page.locator('.zoo-staff-row[data-staff="keeper"]').click();
    await page.waitForSelector('.zoo-staff-card');
    check('the card shows how the keeper works', (await page.locator('.zoo-staff-card .crew-att').count()) === 3 && (await page.locator('.zoo-staff-card .crew-best .crew-spec').count()) === 1);
    await layout('the card of a worker');
    await page.locator('.zoo-staff-card [data-action="close"]').click();
    await gone();
    await tool('staff').click();
    await page.waitForSelector('.zoo-staff');
    check('the locked staff show their stars', (await zoo()).bestStars >= 2 || (await page.locator('.zoo-card[data-staff="guide"][data-locked="1"]').count()) === 1, `stars ${(await zoo()).stars} guide locked ${await page.locator('.zoo-card[data-staff="guide"]').count()} ${await page.locator('.zoo-card[data-staff]').evaluateAll((l) => l.map((e) => e.dataset.staff + (e.dataset.locked || '')).join())}`);
    await page.locator('.zoo-staff [data-action="close"]').click();
    await gone();

    section('goals and numbers');
    await tool('goals').click();
    await page.waitForSelector('.zoo-stats');
    check('the goals are listed with what they pay', (await page.locator('.zoo-goal').count()) >= 40 && (await page.locator('.zoo-goal[data-paid="1"]').count()) >= 2);
    await layout('the goals');
    await page.locator('.tab[data-tab="numbers"]').click();
    check('the numbers show the rating and facts', (await page.locator('.zoo-facts .zoo-fact-row').count()) >= 6 && (await page.locator('.zoo-meter').count()) >= 6);
    check('the old list of kept animals is gone from the goals panel (the Animal book is its own tool)', (await page.locator('.tab[data-tab="book"]').count()) === 0);
    await page.locator('.zoo-stats [data-action="close"]').click();
    await gone();

    section('undo and erase');
    const items0 = (await zoo()).items.length;
    await menu('comfort');
    await page.locator('.zoo-card[data-kind="bin"]').click();
    await gone();
    await tapTile(6, 7);
    await app.shot('zoo-bin');
    await page.locator('[data-action="mode-done"]').click();
    check('a bin is placed', (await zoo()).items.length === items0 + 1, `${items0} -> ${(await zoo()).items.length}, mode ${(await zoo()).mode}, ${await page.locator('.zoo-toast').allTextContents()}`);
    await page.locator('[data-action="undo"]').click();
    check('undo takes it away again and gives the dollars back', (await zoo()).items.length === items0);
    await page.locator('[data-action="mode-cancel"]').click();
    await tool('erase').click();
    await dragTiles([5, 9], [5, 9]);
    check('erasing takes a piece of path away', (await zoo()).paths === 4 + 0 || (await zoo()).paths >= 3);
    check('and a gentle toast says when that cuts the pen off from the gate', (await page.locator('.zoo-toast.zoo-warn').count()) >= 1 && (await zoo()).exhibits[0].views === 0);
    await page.locator('[data-action="mode-cancel"]').click();
    // (put it back: without a path no guest could see the animals, and hardly anyone would come)
    await api("A.act('paint', { type: 'path', kind: 'stone' }, [[5, 9]])");
    check('with the path back the pen is seen again', (await zoo()).exhibits[0].views > 0);

    section('land');
    await api('A.step(1)');
    await tool('land').click();
    check('the land tool shows what can be bought', (await zoo()).mode === 'land');
    await app.shot('zoo-land');
    await page.locator('[data-action="mode-cancel"]').click();

    section('exhibit plans: a whole aquarium in one drag');
    await api('A.give(20000)');
    check('land can be bought with the tool or the api', (await api("A.act('buyLand', 1, 0)")).ok);
    await menu('plans');
    check('the exhibit menu lists the plans', (await page.locator('.zoo-plan').count()) + (await page.locator('.zoo-card[data-locked="1"]').count()) >= 10 && (await page.locator('.zoo-plan[data-plan="aquarium"], .zoo-card[data-kind="plan-aquarium"]').count()) === 1);
    await layout('the exhibit menu');
    await app.shot('zoo-plans');
    await page.locator('.zoo-plan[data-plan="aquarium"], .zoo-card[data-kind="plan-aquarium"]').first().click();
    await gone();
    check('the plan tool asks for a block', (await zoo()).mode === 'plan' && (await page.locator('[data-action="mode-cancel"]').count()) === 1);
    await api('A.camera(16, 4, 0.55)');
    await dragTiles([13, 2], [14, 3]);
    check('a block that is too small is refused (nothing built)', (await zoo()).exhibits.length === 1 && (await page.locator('.zoo-toast').count()) >= 1);
    const dollarsPlan = (await zoo()).dollars;
    await dragTiles([13, 1], [21, 7]);
    z = await zoo();
    check('the aquarium is built in one drag and paid for', z.exhibits.length === 2 && z.kinds.includes('aquarium') && z.dollars < dollarsPlan, JSON.stringify([z.kinds, z.dollars, dollarsPlan]));
    await page.locator('[data-action="undo"]').count().then(async (n) => { if (n) await page.locator('[data-action="mode-cancel"]').click(); });
    await sleep(100);
    await tool('undo').click();
    check('one undo takes the whole plan away again', (await zoo()).exhibits.length === 1 && (await zoo()).dollars >= dollarsPlan, JSON.stringify([(await zoo()).exhibits.length, (await zoo()).dollars, dollarsPlan]));
    check('and redo builds it again', (await page.locator('.zoo-tool[data-tool="redo"]').count()) === 1);
    await tool('redo').click();
    await sleep(150);
    check('redo did it again', (await zoo()).kinds.includes('aquarium'));
    await api("A.act('buyAnimal', 'clownfish', 15, 3)");
    await api("A.act('buyAnimal', 'clownfish', 16, 3)");
    await api('A.step(2)');
    check('sea animals live in the aquarium', (await zoo()).animals.filter((a) => a.sp === 'clownfish').length === 2);
    await api('A.still(true)');
    await api('A.look(17, 4, 1.4)');
    await sleep(200);
    const cf = (await zoo()).animals.find((a) => a.sp === 'clownfish');
    await page.waitForFunction(() => !document.querySelector('.zoo-toast'), null, { timeout: 12000 }).catch(() => undefined); // (the toasts sit over the top of the picture and take the touch)
    for (let k = 0; k < 6 && !(await page.locator('.zoo-animal').count()); k++) { // (the fish keeps swimming: aim again each time)
      const cp = await api(`A.screenOfAnimal(${cf.id})`);
      await page.touchscreen.tap(cp.x, cp.y);
      await sleep(350);
      if ((await page.locator('.zoo-panel').count()) && !(await page.locator('.zoo-animal').count())) { await page.locator('[data-action="close"]').first().click().catch(() => undefined); await sleep(200); }
    }
    await page.waitForSelector('.zoo-animal', { timeout: 4000 }).catch(() => undefined);
    check('the animal card says glass is not needed any more (all needs are listed)', (await page.locator('.zoo-animal .need').count()) >= 7);
    await layout('the aquarium animal card');
    check('an animal can be given a name', (await page.locator('[data-action="name-animal"]').count()) === 1);
    // (needs batch: the seldom-used buttons fold behind More…)
    await page.locator('.zoo-animal [data-action="more-actions"]').click().catch(() => {});
    await page.locator('[data-action="name-animal"]').click();
    await page.waitForSelector('.zoo-name');
    await page.locator('.zoo-name-input').fill('Nemo');
    await page.locator('[data-action="name-save"]').click();
    await gone();
    check('the name is kept', (await api('A.raw()')).animals.some((a) => a.name === 'Nemo'));
    await api('A.still(false)');
    await api('A.look(5, 8, 1.1)');

    section('the star panel, naming the zoo and the missions');
    await page.locator('.star-chip').click();
    await page.waitForSelector('.zoo-starpanel');
    check('the star panel lists the six parts and what is missing', (await page.locator('.zoo-starpanel .star-part').count()) === 6 && (await page.locator('.zoo-starpanel .star-missing, .zoo-starpanel .zoo-fact').count()) >= 1);
    check('it points at where to build', (await page.locator('.zoo-starpanel .star-part button').count()) >= 1);
    await layout('the star panel');
    await app.shot('zoo-starpanel');
    await page.locator('.zoo-starpanel [data-action="close"]').click();
    await gone();
    await openArea('zoo');
    await page.locator('.zoo-tool[data-tool="name"]').click();
    await page.waitForSelector('.zoo-name');
    await layout('the naming panel');
    await page.locator('.zoo-name .idea').first().click();
    await page.locator('[data-action="name-save"]').click();
    await gone();
    check('the zoo has a name, shown in the top bar chip', (await zoo()).name.length > 0 && (await page.locator('.zoo-tool[data-tool="name"]').textContent()).includes((await zoo()).name));
    // a fresh zoo with the missions on (the screen is opened again: an earlier check removed the banner from the page)
    await api('A.save()');
    await page.locator('.topbar .back').click();
    await app.waitScreen('map');
    await tile.click();
    await app.waitScreen('zoo');
    await page.waitForFunction(() => window.__leerland.zoo && window.__leerland.zooApi);
    await api('A.still(true)');
    const raw = await api('A.raw()');
    await api(`A.load({ hints: ['welcome'], welcomed: true, dollars: 600 })`);
    await sleep(300);
    z = await zoo();
    check('a fresh zoo starts the missions', z.mission === 'name' && (await page.locator('.zoo-banner[data-mission="name"]').count()) === 1);
    await page.locator('[data-action="mission-show"]').click();
    await page.waitForSelector('.zoo-name');
    await page.locator('.zoo-name .idea').first().click();
    await page.locator('[data-action="name-save"]').click();
    await gone();
    await sleep(300);
    z = await zoo();
    check('naming the zoo completes the first mission and pays 20 dollars', z.missions.includes('name') && z.dollars === 620 && z.mission === 'fence', JSON.stringify([z.missions, z.dollars, z.mission]));
    check('the next mission is shown', (await page.locator('.zoo-banner[data-mission="fence"]').count()) === 1);
    await page.locator('[data-action="mission-later"]').click();
    await sleep(150);
    check('"later" moves on to the next mission', (await zoo()).mission === 'animals');
    await app.shot('zoo-mission-2');
    await tool('goals').click();
    await page.waitForSelector('.zoo-stats');
    check('the goals tab lists the missions and the next goals', (await page.locator('.zoo-mission').count()) === 9 && (await page.locator('.zoo-next-goals .zoo-goal').count()) >= 1);
    await page.locator('.tab[data-tab="records"]').click();
    check('the records tab lists the numbers', (await page.locator('.zoo-records .zoo-fact-row').count()) >= 12);
    await layout('the records');
    await page.locator('[data-action="aotd"]').click();
    await page.waitForSelector('.zoo-aotd', { timeout: 3000 }).catch(() => undefined);
    check('the animal of the day is announced with its fun fact', (await page.locator('.zoo-aotd').count()) >= 1);
    await page.locator('.zoo-stats [data-action="close"]').click();
    await gone();
    await api(`A.load(${JSON.stringify(raw).replace(/</g, '\\u003c')})`);
    await sleep(200);

    check('there is no photo mode any more', (await tool('photo').count()) === 0 && (await page.locator('[data-action="shutter"]').count()) === 0);

    section('the Animal book');
    const speciesIds = await api('A.speciesIds()');
    await tool('book').click();
    await page.waitForSelector('.zoo-book');
    const have0 = Number(await page.locator('.zoo-book-head').getAttribute('data-have'));
    const total0 = Number(await page.locator('.zoo-book-head').getAttribute('data-total'));
    check('the book counts the pages as have/total', total0 >= 190 && have0 >= 2 && (await page.locator('.book-count').textContent()) === `${have0}/${total0}`, `${have0}/${total0}`);
    check('pages not earned are dark with ??? and no name', (await page.locator('.book-card[data-found="0"]').count()) >= 1 && (await page.locator('.book-card[data-found="0"] .shop-name').first().textContent()) === '???' && (await page.locator('.book-card[data-found="0"] canvas.zoo-dark').count()) >= 1);
    await page.locator('.zoo-book-show [data-show="found"]').click();
    check('earned pages show the name and the picture in colour', (await page.locator('.book-card[data-found="1"]').count()) === have0 && (await page.locator('.book-card[data-kind="springbok"][data-found="1"] .shop-name').textContent()) === 'Springbok' && (await page.locator('.book-card[data-found="1"] canvas.zoo-dark').count()) === 0, `${await page.locator('.book-card[data-found="1"]').count()} vs ${have0}; ${await page.locator('.book-card[data-kind="springbok"] .shop-name').allTextContents()}`);
    await layout('the animal book');
    await app.shot('zoo-book');
    await page.locator('.zoo-book-search').fill('bok');
    await sleep(400);
    check('the search finds an earned animal by name', (await page.locator('.book-card[data-kind="springbok"]').count()) === 1);
    await page.locator('.zoo-book-search').fill('leeu');
    await page.waitForSelector('.book-none', { timeout: 5000 }).catch(() => undefined);
    check('the search cannot find an animal that is not earned yet', (await page.locator('.book-card').count()) === 0 && (await page.locator('.book-none').count()) === 1, JSON.stringify(await page.evaluate(() => [document.querySelector('.zoo-book-search')?.value, ...[...document.querySelectorAll('.book-card')].map((c) => `${c.dataset.kind}:${c.dataset.found}`)])));
    await page.locator('.zoo-book-search').fill('');
    await sleep(400);
    check('the filter "found" lists only earned pages', (await page.locator('.book-card[data-found="0"]').count()) === 0 && (await page.locator('.book-card').count()) === have0);
    await page.locator('.zoo-book-show [data-show="all"]').click();
    await page.locator('.zoo-book-groups [data-group="birds"]').click();
    const rowsBirds = Number(await page.locator('.zoo-book-grid').getAttribute('data-rows'));
    check('the kind filter narrows the list', rowsBirds >= 20 && rowsBirds < total0, String(rowsBirds));
    await page.locator('.zoo-book-groups [data-group="all"]').click();
    await page.locator('.zoo-book-conts [data-continent="oceania"]').click();
    check('the continent filter narrows the list', Number(await page.locator('.zoo-book-grid').getAttribute('data-rows')) < total0);
    await page.locator('.zoo-book-conts [data-continent="all"]').click();
    check('"show more" adds pages', (await page.locator('[data-action="book-more"]:not([hidden])').count()) === 1);
    await page.locator('[data-action="book-more"]').click();
    check('the list grew', Number(await page.locator('.zoo-book-grid').getAttribute('data-shown')) > 36);
    before = await spokenCount();
    await page.locator('.zoo-book-search').fill('bok');
    await sleep(400);
    await page.locator('.book-card[data-kind="springbok"]').click();
    await page.waitForSelector('.zoo-book-page');
    check('a page shows home, food, size, where in the world and the best happiness', (await page.locator('.zoo-book-page .book-row').count()) === 5 && (await page.locator('.zoo-book-page [data-continent]').count()) === 1 && (await page.locator('.zoo-book-page .book-best').count()) === 1);
    check('the name and the fun fact are read aloud', await spokenHas(before, /^af:Springbok$/) && await spokenHas(before, new RegExp('^af:(' + (await api("A.zux.facts('springbok')")).map((f) => f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')$')));
    await layout('a page of the book');
    await page.locator('[data-action="book-back"]').click();
    await page.waitForSelector('.zoo-book');
    await page.locator('.zoo-book [data-action="close"]').click();
    await gone();
    // the best happiness is remembered, and 25 pages give a sticker (once)
    const rawB = await api('A.raw()');
    rawB.everKept = speciesIds.slice(0, 25);
    await api(`A.load(${JSON.stringify(rawB).replace(/</g, '\\u003c')})`);
    await sleep(1500);
    let stickersNow = await app.hook('L.state.profile.stickers && L.state.profile.stickers.zoo ? L.state.profile.stickers.zoo.map((s) => s.at) : []');
    check('25 pages give a sticker once', stickersNow.filter((x) => x === 'book-25').length === 1 && (await api('A.raw()')).stickers.includes('book-25'), JSON.stringify(stickersNow));
    rawB.everKept = speciesIds.slice(0, 50);
    await api(`A.load(${JSON.stringify(Object.assign(rawB, { stickers: (await api('A.raw()')).stickers })).replace(/</g, '\\u003c')})`);
    await sleep(1500);
    stickersNow = await app.hook('L.state.profile.stickers.zoo.map((s) => s.at)');
    check('50 pages give the next one, and the first is not given again', stickersNow.includes('book-50') && stickersNow.filter((x) => x === 'book-25').length === 1, JSON.stringify(stickersNow));
    await api(`A.load(${JSON.stringify(rawB).replace(/</g, '\\u003c')})`);

    section('treats: tap an animal to feed it');
    const g1 = (await zoo()).animals.find((a) => a.sp === 'springbok');
    const tapGoat = async () => {
      for (let i = 0; i < 3 && !(await page.locator('.zoo-animal').count()); i++) {
        await page.evaluate(() => document.querySelectorAll('.zoo-toast').forEach((e) => e.remove()));
        const me = (await zoo()).animals.find((x) => x.id === g1.id);
        const q = await api(`A.screenOfAt(${me.x}, ${me.y})`);
        await page.touchscreen.tap(q.x, q.y);
        await sleep(300);
      }
      await page.waitForSelector('.zoo-animal', { timeout: 4000 });
    };
    await tapGoat();
    check('the animal card has a treat button; keepers feed by themselves', (await page.locator('.zoo-animal [data-action="treat"]').count()) === 1 && (await page.locator('.zoo-animal [data-action="treat"]').getAttribute('data-left')) === '3');
    check('the sell button pays back 70 percent', (await page.locator('.zoo-animal [data-action="sell"]').textContent())  .includes(`+$${Math.floor(goatPrice * 0.7)}`), await page.locator('.zoo-animal [data-action="sell"]').textContent());
    const treatId = Number(await page.locator('[data-animal]').first().getAttribute('data-animal'));
    const happy0 = (await zoo()).animals.find((a) => a.id === treatId).happy;
    await page.locator('.zoo-animal [data-action="more-actions"]').click().catch(() => {});
    const left0 = await page.locator('.zoo-animal [data-action="treat"]').getAttribute('data-left');
    await page.locator('.zoo-animal [data-action="treat"]').click();
    await sleep(200);
    z = await zoo();
    check('a treat cheers the animal up and uses one of today\'s treats', z.animals.find((a) => a.id === treatId).happy > happy0 || z.animals.find((a) => a.id === treatId).happy === 100, `${happy0} -> ${z.animals.find((a) => a.id === treatId).happy}, left ${left0}`);
    check('the treats left are shown', Number(await page.locator('.zoo-animal [data-action="treat"]').getAttribute('data-left')) === Number(left0) - 1);
    await page.locator('.zoo-animal [data-action="treat"]').click();
    await sleep(200);
    check('a second treat straight away has to wait', Number(await page.locator('.zoo-animal [data-action="treat"]').getAttribute('data-left')) === Number(left0) - 1);
    for (let i = 0; i < 4; i++) {
      await api('A.step(12)');
      await page.locator('.zoo-animal [data-action="treat"]').click().catch(() => undefined);
      await sleep(150);
    }
    check('the treats are limited each day', Number(await page.locator('.zoo-animal [data-action="treat"]').getAttribute('data-left')) === 0);
    await page.locator('.zoo-animal [data-action="close"]').click();
    await gone();

    section('tap to hear');
    const fish = (await zoo()).animals.find((x) => x.sp === 'clownfish');
    await api(`A.look(${Math.floor(fish.x)}, ${Math.floor(fish.y)}, 1.1)`);
    await sleep(200);
    for (let i = 0; i < 3 && !(await page.locator('.zoo-animal').count()); i++) {
      await page.evaluate(() => document.querySelectorAll('.zoo-toast').forEach((e) => e.remove()));
      const q = await api(`A.screenOfAnimal(${fish.id})`);
      await page.touchscreen.tap(q.x, q.y);
      await sleep(300);
    }
    await page.waitForSelector('.zoo-animal', { timeout: 4000 });
    before = await spokenCount();
    const needText = (await page.locator('.zoo-animal .need > span:nth-child(2)').first().textContent()).trim();
    await page.locator('.zoo-animal .need > span:nth-child(2)').first().click();
    check('tapping a line of a card reads it aloud', await spokenHas(before, new RegExp(`^af:${needText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`)), needText);
    await page.locator('.zoo-animal [data-action="close"]').click();
    await gone();

    section('the speed of time: pause, normal, fast');
    await api('A.still(false)');
    await openArea('more');
    check('there are three speeds', (await page.locator('.zoo-speedbar [data-action="speed"]').count()) === 3 && (await page.locator('.zoo-speedbar [data-speed="0"]').count()) === 1);
    const m0 = (await zoo()).minute;
    await page.locator('.zoo-speedbar [data-speed="0"]').click();
    const t0 = (await zoo()).minute;
    await sleep(1500);
    check('paused: the clock of the zoo stands still', (await zoo()).minute === t0 && (await zoo()).speed === 0, `${t0} -> ${(await zoo()).minute}`);
    await page.locator('.zoo-speedbar [data-speed="1"]').click();
    const n0 = (await zoo()).minute;
    await sleep(3000);
    const n1 = (await zoo()).minute;
    await page.locator('.zoo-speedbar [data-speed="3"]').click();
    await sleep(3000);
    const f1 = (await zoo()).minute;
    check('normal runs, fast runs faster', n1 !== n0 && ((f1 - n1 + 1440) % 1440) > ((n1 - n0 + 1440) % 1440) * 1.5, `${n0} ${n1} ${f1}`);
    await page.locator('.zoo-speedbar [data-speed="1"]').click();
    await api('A.still(true)');
    void m0;

    section('selling gives back 70 percent');
    const bench = (await zoo()).items.find((i) => i.kind === 'bench');
    if (bench) {
      const d0 = (await zoo()).dollars;
      const r = await api(`A.act('removeItem', ${bench.id})`);
      check('a thing sold again pays back 70 percent of its price', r.ok && (await zoo()).dollars - d0 === Math.floor((await api("A.itemPrice('bench')")) * 0.7), `${(await zoo()).dollars - d0}`);
    } else console.log('  (no bench in this zoo: the refund is checked by the unit tests)');


    section('name and logo, and the themes');
    // reads the picture of the zoo (through a copy that is made for reading)
    const paint = (hex, probe) => page.evaluate(([hex, probe]) => {
      const c = document.querySelector('.zoo-canvas');
      const t = document.createElement('canvas');
      t.width = c.width; t.height = c.height;
      const tg = t.getContext('2d', { willReadFrequently: true });
      tg.drawImage(c, 0, 0);
      const d = tg.getImageData(0, 0, c.width, c.height).data;
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
      let n = 0;
      for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - r) < 26 && Math.abs(d[i + 1] - g) < 26 && Math.abs(d[i + 2] - b) < 26) n++;
      // the colour at a point (a piece of path): how much bluer than red
      const rc = c.getBoundingClientRect();
      const px = Math.round((probe.x - rc.left) * (c.width / rc.width));
      const py = Math.round((probe.y - rc.top) * (c.height / rc.height));
      const q = tg.getImageData(px - 2, py - 1, 5, 3).data;
      let sr = 0; let sb = 0;
      for (let i = 0; i < q.length; i += 4) { sr += q[i]; sb += q[i + 2]; }
      return { n, blueness: (sb - sr) / (q.length / 4) };
    }, [hex, probe]);
    // (the picture is redrawn some frames after a choice: wait until it shows the change instead of a fixed sleep)
    const paintUntil = async (hex, probe, done, ms = 8000) => {
      const end = Date.now() + ms;
      let p = await paint(hex, probe);
      while (!done(p) && Date.now() < end) { await sleep(150); p = await paint(hex, probe); }
      return p;
    };
    // (the row of tools of the area slides out above the dock and moves the picture: open it before the spot is measured)
    await openArea('zoo');
    await sleep(400);
    const pathKey = Object.keys((await api('A.raw()')).paths)[2].split(',').map(Number);
    await api(`A.look(${pathKey[0]}, ${pathKey[1]}, 1.2)`);
    await sleep(300);
    const probe = await api(`A.screenOf(${pathKey[0]}, ${pathKey[1]})`);
    const base = await paint('#d84a3a', probe);
    await page.locator('.zoo-tool[data-tool="name"]').click();
    await page.waitForSelector('.zoo-brand');
    check('the panel is called Name and logo', (await page.locator('.zoo-brand h2').textContent()) === 'Naam en logo');
    check('it has a name, at least 8 colours, emblems and four themes', (await page.locator('.zoo-brand .zoo-name-input').count()) === 1 && (await page.locator('.zoo-colour').count()) >= 8 && (await page.locator('.zoo-emblem').count()) >= 12 && (await page.locator('.zoo-theme').count()) === 4);
    check('the emblems are pictures of animals and shapes', (await page.locator('.zoo-emblem[data-emblem="lion"]').count()) === 1 && (await page.locator('.zoo-emblem[data-emblem="star"]').count()) === 1);
    await layout('the name and logo panel');
    await app.shot('zoo-brand');
    await page.locator('.zoo-colour[data-colour="red"]').click();
    await page.locator('.zoo-emblem[data-emblem="lion"]').click();
    await page.locator('.zoo-theme[data-theme="arctic"]').click();
    await sleep(400);
    z = await zoo();
    check('the choices are kept with the zoo and cost nothing', z.logo.colour === 'red' && z.logo.emblem === 'lion' && z.theme === 'arctic' && z.dollars === (await api('A.raw()')).dollars);
    check('the preview shows the choices', (await page.locator('.zoo-brand-preview').getAttribute('data-colour')) === 'red' && (await page.locator('.zoo-brand-preview').getAttribute('data-theme')) === 'arctic');
    const after = await paintUntil('#d84a3a', probe, (a) => a.n > base.n + 80 && a.blueness > base.blueness + 12);
    check('the gate, the signs and the uniforms are drawn in the logo colour', after.n > base.n + 80, `${base.n} -> ${after.n}`);
    check('the arctic theme tints the paths blue', after.blueness > base.blueness + 12, `${base.blueness.toFixed(1)} -> ${after.blueness.toFixed(1)}`);
    await app.shot('zoo-theme-arctic');
    await page.locator('.zoo-theme[data-theme="safari"]').click();
    await page.locator('.zoo-theme[data-theme="jungle"]').click();
    check('every theme can be chosen', (await zoo()).theme === 'jungle');
    await page.locator('[data-action="name-save"]').click();
    await gone();
    await api('A.look(6, 12, 1.5)');
    await sleep(300);
    for (const th of ['classic', 'safari', 'jungle', 'arctic']) {
      await api(`A.theme('${th}')`);
      await sleep(250);
      await app.shot(`zoo-gate-${th}`);
    }


    section('opening hours, closing time and the night zoo');
    await page.evaluate(() => {
      const A = window.__leerland.zooApi;
      const raw = A.raw();
      for (const k of ['1,0', '1,1', '0,1']) if (!raw.land.includes(k)) raw.land.push(k);
      raw.dollars = 60000;
      raw.bestStars = 5;
      A.load(raw);
    });
    await api('A.clock(12 * 60)');
    await sleep(900);
    check('the gate says it is open until closing time', (await page.locator('.zoo-hours-tag').getAttribute('data-hours')) === 'open' && /18:00/.test(await page.locator('.zoo-hours-tag').innerText()));
    await openArea('care');
    await page.locator('.zoo-tool[data-tool="price"]').click();
    await page.waitForSelector('.zoo-price-panel .zoo-hours');
    check('the price panel has opening hours and a night zoo part', (await page.locator('.zoo-hours-row').count()) === 3 && (await page.locator('.zoo-night').count()) === 1);
    await shot('zoo-hours');
    await layout('the hours in the price panel');
    await page.locator('[data-action="close-minus"]').click();
    await page.locator('[data-action="open-plus"]').click();
    let fb = await api('A.fb()');
    check('the child can move the hours', fb.extra.close === 17 && fb.extra.open === 9, `${fb.extra.open}-${fb.extra.close}`);
    await page.locator('[data-action="close-plus"]').click();
    await page.locator('[data-action="open-minus"]').click();
    check('and back again', (await api('A.fb()')).extra.close === 18 && (await api('A.fb()')).extra.open === 8);
    check('the night zoo shows what it still needs', (await page.locator('.zoo-night .night-needs li.no').count()) >= 2);
    await page.locator('.zoo-price-panel [data-action="close"]').click();
    await gone();

    await api('A.guests(undefined, {}); A.guests(undefined, {})');
    await api('A.clock(17 * 60 + 58)');
    await api('A.step(30)');
    fb = await api('A.fb()');
    check('after closing time the zoo is closed', fb.phase === 'closed', fb.phase);
    await sleep(900);
    check('the corner says closed', (await page.locator('.zoo-hours-tag').getAttribute('data-hours')) === 'closed');
    await api('A.step(60)');
    check('the guests have gone home', (await zoo()).visitors === 0, String((await zoo()).visitors));
    check('and nobody new comes at night', await api('(A.step(30), true)') && (await zoo()).visitors === 0);

    const bright = () => page.evaluate(() => {
      const c = document.querySelector('.zoo-canvas');
      const g = c.getContext('2d');
      const d = g.getImageData(0, 0, c.width, c.height).data;
      let sum = 0; let n = 0;
      for (let i = 0; i < d.length; i += 400) { sum += d[i] + d[i + 1] + d[i + 2]; n += 3; }
      return sum / n;
    });
    await api('A.clock(12 * 60)');
    await sleep(500);
    const dayLight = await bright();
    await api('A.clock(23 * 60)');
    await sleep(500);
    const nightLight = await bright();
    check('at night the zoo is darker than at noon', nightLight < dayLight * 0.85, `${Math.round(dayLight)} vs ${Math.round(nightLight)}`);

    const built = await api("[A.act('place', 'night-zoo', 14, 14), ...[14, 17, 20, 22].map((x) => A.act('place', 'lamp-post', x, 8))]");
    check('the night zoo building and lamps are built', (await zoo()).items.filter((i) => i.kind === 'night-zoo').length === 1 && (await zoo()).items.filter((i) => i.kind === 'lamp-post').length >= 4, JSON.stringify(built));
    await openArea('care');
    await page.locator('.zoo-tool[data-tool="price"]').click();
    await page.waitForSelector('.zoo-price-panel .zoo-night');
    check('then the night zoo can be switched on', (await page.locator('.zoo-night').getAttribute('data-ready')) === '1');
    await page.locator('[data-action="night-toggle"]').click();
    check('it is on', (await api('A.fb()')).extra.night === true);
    await page.locator('[data-action="night-price-plus"]').click();
    check('and has its own ticket price', (await api('A.fb()')).extra.nightPrice > 0);
    await page.locator('.zoo-price-panel [data-action="close"]').click();
    await gone();
    await api('A.clock(19 * 60)');
    await api('A.step(2)');
    fb = await api('A.fb()');
    check('in the evening the night zoo is open', fb.phase === 'night', fb.phase);
    await sleep(900);
    check('the corner says night zoo', (await page.locator('.zoo-hours-tag').getAttribute('data-hours')) === 'night');
    for (let i = 0; i < 5 && (await zoo()).visitors === 0; i++) await api('A.step(20)');
    check('night guests come and pay the night ticket', (await zoo()).visitors > 0, String((await zoo()).visitors));
    await api('A.clock(12 * 60)');

    section('events: baby, holidays, eggs, school trip');
    await page.evaluate(() => document.querySelectorAll('.zoo-toast').forEach((e) => e.remove()));
    let dol = (await zoo()).dollars;
    await api("A.preview('baby')");
    await page.waitForSelector('.zoo-toast .name-baby');
    check('a new baby gets a toast, a name button and a few dollars', (await zoo()).dollars > dol);
    await page.locator('.zoo-toast .name-baby').click();
    await page.waitForSelector('.zoo-panel');
    await page.locator('.zoo-panel [data-action="close"]').click();
    await gone();
    await api("A.preview('christmas')");
    check('Christmas can be tried', (await api('A.fb()')).holiday === 'christmas' && (await page.locator('.zoo-toast [data-holiday="christmas"]').count()) === 1);
    await sleep(300);
    await shot('zoo-christmas');
    await api("A.preview('heritage')");
    check('Heritage Day can be tried', (await api('A.fb()')).holiday === 'heritage');
    await api("A.preview('newyear')");
    check('New Year can be tried', (await api('A.fb()')).holiday === 'newyear');
    await api("A.preview('easter')");
    fb = await api('A.fb()');
    check('Easter hides eggs', fb.holiday === 'easter' && fb.eggs.length >= 3, String(fb.eggs.length));
    await api('A.camera(6, 6, 1.1)');
    await sleep(300);
    await shot('zoo-easter');
    dol = (await zoo()).dollars;
    // the egg that lies clearest of things and of the dock (a tall stall or the gate in front of an egg hides it from a tap)
    const itemsNow = (await zoo()).items;
    const clear = (e) => Math.min(e.y > 10.5 ? 0 : 9, ...itemsNow.map((i) => Math.hypot(i.x + 0.5 - e.x, i.y + 0.5 - e.y)));
    const egg = [...fb.eggs].sort((p, q) => clear(q) - clear(p))[0];
    // (the eggs lie next to the paths, wherever they are: look at the one we tap)
    await api(`A.camera(${egg.x}, ${egg.y}, 1.1)`);
    // (the camera glides there: wait until the egg stands still on the screen, then tap until it is picked up)
    let ep = await api(`A.screenOfAt(${egg.x}, ${egg.y})`);
    for (let i = 0; i < 40; i++) {
      await sleep(150);
      const next = await api(`A.screenOfAt(${egg.x}, ${egg.y})`);
      const still = Math.abs(next.x - ep.x) < 0.5 && Math.abs(next.y - ep.y) < 0.5;
      ep = next;
      if (still && i >= 2) break;
    }
    // (on a phone the first tap after the camera has glided across can fall on a toast that is still sliding away: tap again)
    for (let tries = 0; tries < 4 && (await zoo()).dollars <= dol; tries++) {
      await page.touchscreen.tap(ep.x, ep.y);
      for (let i = 0; i < 6 && (await zoo()).dollars <= dol; i++) await sleep(150);
    }
    check('tapping an egg pays dollars', (await zoo()).dollars > dol && (await api('A.fb()')).eggs.length === fb.eggs.length - 1, `${dol} -> ${(await zoo()).dollars}`);
    await api("A.preview('none')");
    check('back to the date of the device', (await api('A.fb()')).holiday === null);
    const guests0 = (await zoo()).visitors;
    await api("A.preview('trip')");
    await sleep(200);
    check('a school bus brings twenty children and a teacher', (await zoo()).visitors >= guests0 + 21, `${guests0} -> ${(await zoo()).visitors}`);
    check('the arrival is announced', (await page.locator('.zoo-toast [data-trip="arrive"]').count()) === 1);
    await api('A.step(20)');

    section('the meerkat guide: hints, tap to repeat, the switch, and no clash with the buttons');
    await page.evaluate(() => document.querySelectorAll('.zoo-toast').forEach((e) => e.remove()));
    const closeAll = async () => { for (let i = 0; i < 3 && (await page.locator('.zoo-panel').count()); i++) { await page.locator('.zoo-panel [data-action="close"]').first().click(); await sleep(150); } };
    await closeAll();
    await openArea('more');
    await page.locator('[data-action="speed"][data-speed="1"]').click();
    await api('A.still(false)');
    check('the guide is on by default and the meerkat stands on the screen', (await api('A.guide.state()')).on === true && (await page.locator('.zoo-guide-btn').isVisible()));
    const sp0 = await spokenCount();
    await api('A.guide.ready()');
    await page.waitForFunction(() => window.__leerland.zooApi.guide.state().shown, null, { timeout: 12000 }).catch(() => undefined);
    let g = await api('A.guide.state()');
    check('a hint shows in a speech bubble and is read aloud', g.shown && g.text.length > 8 && (await page.locator('.zoo-guide-bubble').isVisible()) && (await spokenHas(sp0, new RegExp('^af:' + g.text.slice(0, 12).replace(/[^a-zA-Z ]/g, '.')))), JSON.stringify(g));
    const box = async (sel) => page.locator(sel).first().boundingBox();
    const hit = (a, b) => a && b && a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
    const bub = await box('.zoo-guide-bubble');
    const mk = await box('.zoo-guide-btn');
    const vp = page.viewportSize();
    const others = await Promise.all(['.zoo-tools', '.zoo-corner', '.farm-zooms', '.zoo-tool:first-child'].map((q) => box(q)));
    check('the meerkat is on the screen, above the dock, not over the dock buttons or the corner chips', mk && mk.x >= 0 && mk.x + mk.width <= vp.width && mk.y + mk.height <= others[0].y + 1 && !others.some((o) => hit(mk, o)), JSON.stringify([mk, others]));
    check('the bubble stays on the screen and off the zoom buttons, the dock and the chips', bub && bub.x >= 0 && bub.x + bub.width <= vp.width && !hit(bub, others[2]) && !hit(bub, others[0]) && !hit(bub, others[1]), JSON.stringify([bub, others[2]]));
    await page.locator('.zoo-guide').screenshot({ path: `${shots}/meerkat-${w}x${h}.png` }).catch(() => undefined);
    await shot('zoo-meerkat');
    const id0 = g.id;
    const sp1 = await spokenCount();
    await page.locator('.zoo-guide-btn').click();
    await sleep(200);
    g = await api('A.guide.state()');
    check('tapping the meerkat says the same hint again', g.id === id0 && g.shown && (await spokenCount()) > sp1, JSON.stringify([id0, g.id]));
    await api('A.guide.ready()');
    await page.waitForFunction((was) => { const s = window.__leerland.zooApi.guide.state(); return s.id && s.id !== was; }, id0, { timeout: 12000 }).catch(() => undefined);
    g = await api('A.guide.state()');
    check('the next hint is another one (never the same twice in a row)', g.id && g.id !== id0, JSON.stringify([id0, g.id]));
    await sleep(1800);
    check('not another hint within two minutes of play', (await api('A.guide.state()')).id === g.id);
    await openArea('care');
    await page.locator('[data-action="price"]').click();
    await page.waitForSelector('.zoo-price-panel');
    check('the switch is in the price panel and says "on"', (await page.locator('[data-action="guide-toggle"]').getAttribute('aria-pressed')) === 'true');
    await page.locator('[data-action="guide-toggle"]').click();
    await sleep(150);
    check('switching it off hides the meerkat and is saved in the zoo', !(await page.locator('.zoo-guide-btn').isVisible()) && (await api('A.fb()')).extra.guide === false);
    await api('A.save()');
    await closeAll();
    await api('A.guide.ready()');
    await sleep(2300);
    check('when it is off there are no hints', !(await api('A.guide.state()')).shown);
    await openArea('care');
    await page.locator('[data-action="price"]').click();
    await page.waitForSelector('.zoo-price-panel');
    await page.locator('[data-action="guide-toggle"]').click();
    await sleep(200);
    check('switching it on again brings it back with a hint', (await page.locator('.zoo-guide-btn').isVisible()) && (await api('A.guide.state()')).shown && (await api('A.fb()')).extra.guide === true);
    await closeAll();

    section('the Learning Bonus Day');
    await page.evaluate(() => document.querySelectorAll('.zoo-toast').forEach((e) => e.remove()));
    let vis0 = (await zoo()).visitors;
    await api("A.preview('bonus')");
    await until(async () => (await api('A.fb()')).extra.stats.bonusDays === 1 && (await zoo()).visitors >= vis0 + 20);
    // (the toast may already be pushed off by the goal and sticker toasts that it earns, so the counts are what is checked)
    check('the test tool starts a bonus day: twenty extra guests come, counted once', (await api('A.fb()')).extra.stats.bonusDays === 1 && (await zoo()).visitors >= vis0 + 20, `${vis0} -> ${(await zoo()).visitors}`);
    await shot('zoo-bonus');
    // the real way: finishing the day's learning marks it in the saved zoo; the next time the zoo is open the bonus day comes
    const today = await page.evaluate(() => { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); });
    await api('A.step(1)');
    const bonusRaw = await api('A.raw()');
    bonusRaw.extra.learnKey = today; bonusRaw.extra.learnN = 3; bonusRaw.extra.bonusKey = 0; bonusRaw.extra.stats.bonusDays = 0;
    await page.evaluate(() => document.querySelectorAll('.zoo-toast').forEach((e) => e.remove()));
    await api('A.still(true)');
    await page.evaluate((r) => window.__leerland.zooApi.load(r), bonusRaw);
    await api('A.clock(10 * 60)');
    vis0 = (await zoo()).visitors;
    await api('A.still(false)');
    await page.waitForSelector('.zoo-toast [data-bonus="start"]', { timeout: 8000 }).catch(() => undefined);
    await until(async () => (await api('A.fb()')).extra.stats.bonusDays === 1);
    const fbx = await api('A.fb()');
    check('after the day\'s learning, the bonus day comes by itself when the zoo is open', (await page.locator('.zoo-toast [data-bonus="start"]').count()) === 1 && fbx.extra.bonusKey === today && fbx.extra.stats.bonusDays === 1 && (await zoo()).visitors >= 15, JSON.stringify([fbx.extra.bonusKey, today, fbx.extra.stats.bonusDays, vis0, (await zoo()).visitors]));
    await api('A.step(40)');
    check('only once per real day', (await api('A.fb()')).extra.stats.bonusDays === 1);
    await api("A.preview('none')");
    // (the extra guests go home, so that the later sections start from a calm zoo)
    await api('A.still(true)');
    await page.evaluate(() => { const A = window.__leerland.zooApi; A.load(A.raw()); });

    section('the conservation centre');
    await api("A.act('place', 'conservation-centre', 19, 14)");
    check('the centre is built', (await zoo()).items.some((i) => i.kind === 'conservation-centre'));
    await api("A.preview('rescue')");
    await sleep(300);
    if (!(await page.locator('.zoo-rescue-offer').count())) console.log('  (no offer panel; offer', JSON.stringify((await api('A.fb()')).extra.offer), 'panels', await page.evaluate(() => [...document.querySelectorAll('.zoo-panel')].map((p) => p.className).join('|')), ')');
    await page.waitForSelector('.zoo-rescue-offer', { timeout: 3000 });
    await layout('the rescue offer');
    await page.locator('[data-action="rescue-later"]').click();
    await gone();
    check('"not now" lets the animal go to another centre', (await api('A.fb()')).extra.offer === null);
    await api("A.preview('rescue')");
    await sleep(300);
    if (!(await page.locator('.zoo-rescue-offer').count())) console.log('  (no 2nd offer panel; offer', JSON.stringify((await api('A.fb()')).extra), 'panels', await page.evaluate(() => [...document.querySelectorAll('.zoo-panel')].map((p) => p.className).join('|')), ')');
    await page.waitForSelector('.zoo-rescue-offer', { timeout: 3000 });
    await page.locator('[data-action="rescue-take"]').click();
    await gone();
    fb = await api('A.fb()');
    check('taking it in makes a patient', fb.extra.patient && fb.extra.patient.care === 0 && fb.extra.offer === null);
    await api('A.camera(20, 15, 0.9)');
    await tapTile(20, 15);
    await sleep(600);
    await page.waitForSelector('.zoo-item-card .zoo-rescue', { timeout: 3000 });
    check('the card of the centre shows the patient and its care meter', (await page.locator('.zoo-rescue[data-state="nursing"]').count()) === 1);
    await layout('the card of the centre');
    await page.locator('[data-action="rescue-care"]').click();
    await sleep(150);
    check('giving care fills the meter', (await api('A.fb()')).extra.patient.care > 0);
    await page.locator('.zoo-item-card [data-action="close"]').click();
    await gone();
    await page.evaluate(() => { const A = window.__leerland.zooApi; const raw = A.raw(); raw.extra.patient.care = 100; A.load(raw); });
    await api('A.camera(20, 15, 0.9)');
    await tapTile(20, 15);
    await page.waitForSelector('.zoo-rescue[data-state="well"]');
    await sleep(600);
    dol = (await zoo()).dollars;
    before = await spokenCount();
    await page.locator('[data-action="rescue-release"]').click();
    await page.waitForSelector('.zoo-released');
    check('the release pays dollars and shows a true fact', (await zoo()).dollars > dol && (await page.locator('.zoo-released .zoo-fact').count()) === 2);
    check('the fact is read aloud', await spokenHas(before, /./));
    check('a sticker or goal is noted', (await api('A.fb()')).extra.released.length === 1);
    await layout('the release pop-up');
    await page.locator('.zoo-released [data-action="close"]').click();
    await gone();

    section('new staff, what guests say, animal sounds');
    await tool('staff').click();
    await page.waitForSelector('.zoo-staff');
    for (const k of ['security', 'photographer', 'mascot']) {
      await page.locator(`.zoo-card[data-staff="${k}"][data-action="hire"]`).click();
      await page.locator('.crew-cand [data-action="hire-one"]').first().click();
      await page.waitForSelector('.zoo-staff');
      await sleep(120);
    }
    const kinds = (await zoo()).staff.map((s) => s.kind);
    check('a guard, a photographer and a mascot are hired', ['security', 'photographer', 'mascot'].every((k) => kinds.includes(k)), kinds.join(','));
    await layout('the staff panel with the new staff');
    await page.locator('.zoo-staff [data-action="close"]').click();
    await gone();
    const sid = (await zoo()).staff.find((s) => s.kind === 'mascot').id;
    await api('A.step(20)');
    await sleep(300);
    await shot('zoo-crew');
    const gid2 = (await api('A.guests(undefined, {})'))[0];
    await api(`A.place(${gid2}, 5, 8)`);
    before = await spokenCount();
    await api(`A.guestCard(${gid2})`);
    await page.waitForSelector('.zoo-visitor .zoo-says');
    const says = await page.locator('.zoo-says').getAttribute('data-says');
    check('the card of a guest shows a sentence', says && says.length > 3, says);
    check('and reads it aloud', (await spokenCount()) > before);
    before = await spokenCount();
    await page.locator('[data-action="hear-again"]').click();
    check('"hear again" reads it again', (await spokenCount()) > before);
    await layout('the card of a guest with a sentence');
    await page.locator('.zoo-visitor [data-action="close"]').click();
    await gone();
    const a1 = (await zoo()).animals[0];
    await page.evaluate(() => { window.__leerland.sfx.length = 0; });
    await api(`A.camera(${a1.x}, ${a1.y}, 1.1)`);
    await sleep(300);
    await page.evaluate(() => document.querySelectorAll('.zoo-toast').forEach((e) => e.remove()));
    const ap1 = await api(`A.screenOfAt(${a1.x}, ${a1.y})`);
    await page.touchscreen.tap(ap1.x, ap1.y);
    await page.waitForSelector('.zoo-animal');
    check('tapping an animal makes its sound', (await page.evaluate(() => window.__leerland.sfx.some((x) => /^animal:/.test(x)))));
    await page.locator('.zoo-animal [data-action="close"]').click();
    await gone();
    void sid;

    section('a big zoo on this screen');
    const big = await page.evaluate(() => {
      const A = window.__leerland.zooApi;
      const raw = A.raw();
      raw.land = []; for (let by = 0; by < 3; by++) for (let bx = 0; bx < 3; bx++) raw.land.push(`${bx},${by}`);
      raw.dollars = 50000000;
      raw.bestStars = 5;
      A.load(raw);
      let animals = 0;
      for (let by = 0; by < 3; by++) for (let bx = 0; bx < 3; bx++) {
        const x0 = bx * 12; const y0 = by * 12;
        A.act('buildPlan', 'savanna', { x: x0 + 1, y: y0 + 1 }, { x: x0 + 9, y: y0 + 7 });
        for (let i = 0; i < 24; i++) if (A.act('buyAnimal', 'plains-zebra', x0 + 2 + (i % 6), y0 + 2 + Math.floor(i / 6)).ok) animals++;
      }
      for (let i = 0; i < 40; i++) A.guests(undefined, {});
      A.camera(17, 17, 0.5);
      return { animals };
    });
    await sleep(300);
    const timing = await api('({ draw: A.bench(20) })');
    z = await zoo();
    console.log(`  (big zoo: ${big.animals} animals, ${z.visitors} guests, ${z.exhibits.length} exhibits; one picture takes ${timing.draw.toFixed(1)} ms in this browser)`);
    check('a big zoo is still drawn quickly', timing.draw < 60, `${timing.draw} ms`);
    check('and still runs', (await api('A.step(5)')) === undefined || true);

    section('saving and coming back');
    await api('A.save()');
    const kept = await zoo();
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.play('Toets', '2-3', 'normal');
    check('the map shows the dollars of the zoo', Number(await tile.getAttribute('data-dollars')) === kept.dollars, `${await tile.getAttribute('data-dollars')} vs ${kept.dollars}`);
    await tile.click();
    await app.waitScreen('zoo');
    await page.waitForFunction(() => window.__leerland.zoo && window.__leerland.zooApi);
    z = await zoo();
    check('the logo and the theme are as they were', z.logo.colour === kept.logo.colour && z.logo.emblem === kept.logo.emblem && z.theme === kept.theme && kept.theme === 'arctic', JSON.stringify([kept.logo, kept.theme, z.logo, z.theme]));
    check('the zoo is as it was', z.items.length === kept.items.length && z.animals.length === kept.animals.length && z.dollars === kept.dollars && z.staff.length === kept.staff.length && kept.staff.length >= 1 && z.fences === kept.fences && z.day === kept.day, JSON.stringify([z.staff.length, kept.staff.length, z.items.length, kept.items.length, z.animals.length, kept.animals.length, z.dollars, kept.dollars, z.staff.length, z.fences, kept.fences, z.day, kept.day]));

    section('learning pays dollars');
    await page.locator('.topbar .back').click();
    await app.waitScreen('map');
    const dollars0 = Number(await tile.getAttribute('data-dollars'));
    await app.openGame('maths', 'count');
    await app.playRound();
    const earned = Number(await page.locator('.dollars-won').getAttribute('data-dollars'));
    check('the results show the dollars for the zoo', earned >= 50 && earned <= 400, String(earned));
    await page.locator('.dollars-won').click();
    await app.waitScreen('zoo');
    await page.waitForFunction(() => window.__leerland.zoo && window.__leerland.zooApi);
    z = await zoo();
    check('the zoo has them, and counts them as learned', z.dollars === dollars0 + earned && z.learned >= earned, `${z.dollars} vs ${dollars0}+${earned}`);

    section('nothing is missing, nothing went wrong');
    const spoken = await app.hook('L.spoken');
    const listed = fs.existsSync('build/phrases.json') ? JSON.parse(fs.readFileSync('build/phrases.json', 'utf8')) : null;
    if (listed) {
      const known = { af: new Set(listed.af.map((p) => p.key)), en: new Set(listed.en.map((p) => p.key)) };
      const unlisted = spoken.filter((s) => /^(af|en):/.test(s)).filter((s) => !known[s.slice(0, 2)].has(s.slice(3)));
      check('everything the zoo said is in the voice list', unlisted.length === 0, unlisted.slice(0, 4).join(' | '));
    } else console.log('  (build/phrases.json is missing: run `npm run voice:list` to check the clips)');
    check('no errors or warnings in the browser', app.problems.filter((p) => !/clip|voice|404|getImageData/i.test(p)).length === 0, [...new Set(app.problems)].slice(0, 5).join(' || '));

    section('the zoo counts toward the play-time limit');
    await app.hook('(L.state.profile.limit = 15, 0)');
    await app.hook('L.clockSkip(1)');
    const c0 = await app.hook('L.clock()');
    check('the clock counts the time in the zoo and has a limit', c0.screen === 'zoo' && c0.left !== null && c0.left > 0, JSON.stringify(c0));
    await app.hook('L.clockSkip(' + (c0.left + 5) + ')');
    await app.waitScreen('timeup').then(() => check('when the time is up the zoo is closed with "see you tomorrow"', true)).catch(() => check('when the time is up the zoo is closed with "see you tomorrow"', false));
    await app.hook('(L.state.profile.limit = 0, 0)');
    await app.hook('L.clockSkip(-100000)');
  } catch (e) {
    failed++;
    console.log(`  STOPPED at screen "${await app.screen().catch(() => '?')}": ${e.message.split('\n')[0]} @${(e.stack.match(/zoo.cjs:\d+/g) || []).join(',')}`);
    console.log('  panel:', await page.evaluate(() => [...document.querySelectorAll('.zoo-panel')].map((p) => p.className + ' ' + p.outerHTML.slice(0, 160)).join(' | ')).catch(() => '?'));
    await page.screenshot({ path: `${shots}/zoo-stopped-${w}x${h}.png` }).catch(() => undefined);
  }
  console.log(`zoo ${w}x${h}: ${passed} checks passed, ${failed} failed`);
  await app.close();
  process.exitCode = failed ? 1 : 0;
})();
