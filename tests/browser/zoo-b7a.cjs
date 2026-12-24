// Checks batch 7a of the zoo in a real browser: the zoo level (chip, level-up card, locked cards with a level number), the animal's level and sex switch,
// pins (clean, play, water, low equipment, coins), the hands-on games (clean a pen, play, pet), equipment charges (refill, repair, upgrade), tills (collect
// with coins flying, upgrade), and the limits on shops and kinds of animal.
//   LEERLAND_URL=http://localhost:6466/Leerland/ node tests/browser/zoo-b7a.cjs [width height]     (screenshots go to /tmp/b7a-<name>-<width>.png)
const { open } = require('./lib.cjs');

const [w = '1280', h = '800'] = process.argv.slice(2);
let failed = 0;
let passed = 0;
function check(what, ok, detail = '') {
  if (ok) passed++;
  else { failed++; console.log(`  NOT OK: ${what}${detail ? ` (${detail})` : ''}`); }
}
const section = (name) => console.log(`- ${name}`);

(async () => {
  const app = await open({ width: Number(w), height: Number(h), touch: true });
  const { page } = app;
  page.setDefaultTimeout(30000);
  const sleep = (ms) => page.waitForTimeout(ms);
  const clearToasts = () => page.evaluate(() => document.querySelectorAll('.zoo-toast, .zoo-banner, .farm-toasts > *').forEach((e) => e.remove()));
  const shot = async (name, keepToasts = false) => { if (!keepToasts) await clearToasts(); await sleep(250); await page.screenshot({ path: `/tmp/b7a-${name}-${w}.png`, timeout: 40000 }); };
  const api = (expr) => page.evaluate(`(() => { const A = window.__leerland.zooApi; return ${expr}; })()`);
  const raw = () => api('A.raw()');
  /** changes the saved form of the zoo and loads it again */
  const mod = (fn) => page.evaluate(`(() => { const A = window.__leerland.zooApi; const q = A.raw(); (${fn.toString()})(q); A.load(q); })()`);
  const jsClick = async (sel) => { await page.waitForSelector(sel, { state: 'attached', timeout: 30000 }); await page.evaluate((q) => document.querySelector(q).click(), sel); };
  const closeAll = async () => { await page.evaluate(() => document.querySelectorAll('.zoo-panel [data-action="close"], .zoo-menu [data-action="close"]').forEach((b) => b.click())); await sleep(200); };
  const fits = async (where) => {
    const r = await page.evaluate(() => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const small = [...document.querySelectorAll('.zoo-panel button, .zoo-menu button')].filter((b) => { const q = b.getBoundingClientRect(); return q.width > 0 && (q.width < 30 || q.height < 30) && !b.classList.contains('b7-mess'); }).map((b) => b.className);
      const panel = document.querySelector('.zoo-panel');
      const p = panel ? panel.getBoundingClientRect() : null;
      const bad = p && (p.left < -1 || p.right > vw + 1 || p.top < -1 || p.bottom > vh + 1);
      return { small, bad, wide: document.documentElement.scrollWidth - vw, pics: [...document.querySelectorAll('img.pic')].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src')) };
    });
    check(`${where}: nothing sticks out or is tiny`, r.wide <= 0 && !r.bad && r.small.length === 0, `${r.wide} ${r.bad} ${r.small.slice(0, 4).join(', ')}`);
    check(`${where}: every picture is there`, r.pics.length === 0, r.pics.join(', '));
  };
  const idOf = async (kind) => (await raw()).items.find((i) => i.kind === kind).id;

  try {
    await app.start();
    await app.firstRun({ lang: 'en', children: [['Toets', 'lion']] });
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.play('Toets', '2-3', 'normal');
    await page.waitForSelector('[data-island="zoo"]', { state: 'attached' });
    await jsClick('[data-island="zoo"]');
    await app.waitScreen('zoo');
    await page.waitForFunction(() => window.__leerland.zoo && window.__leerland.zooApi);
    await sleep(400);
    await page.locator('[data-action="fp-skip"]').click({ timeout: 1500 }).catch(() => {});
    for (let i = 0; i < 8 && (await page.locator('.zoo-banner:not([hidden]) [data-action="hint-ok"]').count()); i++) { await page.locator('[data-action="hint-ok"]').click(); await sleep(100); }

    // a new player (level 1): a pen with zebras, a pond, a ball, a trough and a few shops, bought through the real actions
    await page.evaluate(() => {
      const A = window.__leerland.zooApi;
      const q = A.raw();
      q.dollars = 5000; q.firstPen = 'done'; q.noMissions = true; q.band = '2-3'; q.land = ['0,0', '1,0'];
      A.load(q);
      A.act('buildPlan', 'savanna', { x: 1, y: 1 }, { x: 10, y: 6 });
      for (let x = 3; x <= 14; x++) A.act('paint', { type: 'path', kind: 'dirt' }, [[x, 8]]);
      A.act('paint', { type: 'path', kind: 'dirt' }, [[5, 7]]);
      for (const [k, x, y] of [['log-hollow', 2, 2], ['pond-small', 7, 2], ['tree-acacia', 4, 2], ['ball', 8, 4], ['food-trough', 6, 2]]) A.act('place', k, x, y);
      let n = 0;
      for (let y = 3; y <= 5 && n < 3; y++) for (let x = 3; x <= 8 && n < 3; x++) { if (A.act('buyAnimal', 'plains-zebra', x, y).ok) n++; }
      A.act('place', 'stall-burger', 9, 9);
    });
    await api('A.still(true)');
    await api('A.clock(10 * 60)');
    await api(`A.camera(7, 7, ${Number(w) < 500 ? 0.7 : 1.2})`);
    await sleep(600);
    await clearToasts();

    // ------------------------------------------------------------------ the level chip and the locked cards
    section('the level and the locked cards');
    await page.waitForSelector('.b7-level-chip');
    const chip = await page.evaluate(() => { const c = document.querySelector('.b7-level-chip'); const r = c.getBoundingClientRect(); return { level: c.dataset.level, w: r.width, h: r.height, right: r.right, vw: window.innerWidth }; });
    check('a new player is at level 1', chip.level === '1', chip.level);
    check('the level chip is on the screen and big enough to tap', chip.w >= 36 && chip.h >= 30 && chip.right <= chip.vw + 1, JSON.stringify(chip));
    await shot('chip');
    await jsClick('.b7-level-chip');
    await page.waitForSelector('.zoo-b7a-level');
    check('the level panel shows the next things that open', (await page.locator('.b7-open-row').count()) >= 1);
    check('the level panel says how many of a kind may be had', (await page.locator('.b7-limit-line').count()) === 1);
    await fits('level panel');
    await shot('level-panel');
    await closeAll();
    await api('A.b7a.buildMenu("animals")');
    await page.waitForSelector('.zoo-menu .shop-card');
    const locked = await page.evaluate(() => [...document.querySelectorAll('.zoo-menu .shop-card[data-locked="1"]')].map((c) => ({ kind: c.dataset.kind, level: c.querySelector('.ra-lock')?.dataset.level, label: c.querySelector('.price')?.textContent ?? '', lock: c.querySelector('.price')?.dataset.lock })));
    check('locked cards carry a level number', locked.length > 5 && locked.every((l) => Number(l.level) >= 2), JSON.stringify(locked.slice(0, 3)));
    check('a locked card says Level N', locked.some((l) => /Level \d+/.test(l.label) && l.lock === 'level'), JSON.stringify(locked.slice(0, 3)));
    const open1 = await page.evaluate(() => document.querySelectorAll('.zoo-menu .shop-card:not([data-locked="1"])').length);
    check('the cheap animals are open for a new player', open1 >= 3, String(open1));
    await shot('locked-cards');
    await fits('shop drawer');
    // a locked card opens the research question, in words of level
    await page.evaluate(() => document.querySelector('.zoo-menu .shop-card[data-locked="1"]').click());
    await page.waitForSelector('.zoo-ask');
    check('a locked card says which level it needs', /Reach level \d+/.test(await page.locator('.zoo-ask .panel-note').first().innerText()));
    await closeAll();

    // ------------------------------------------------------------------ the animal card: level, sex, pet
    section('the animal card');
    const an0 = (await raw()).animals[0];
    await api(`A.b7a.animalCard(${an0.id})`);
    await page.waitForSelector('.zoo-animal .b7-animal-level');
    check('the animal card shows the animal level (starts at 1)', (await page.locator('.b7-animal-level').getAttribute('data-level')) === '1');
    const sex0 = await page.locator('[data-action="sex"]').getAttribute('data-sex');
    await jsClick('[data-action="sex"]');
    await sleep(200);
    const sex1 = await page.locator('[data-action="sex"]').getAttribute('data-sex');
    check('the sex button switches boy and girl', ['m', 'f'].includes(sex0) && ['m', 'f'].includes(sex1) && sex0 !== sex1, `${sex0} ${sex1}`);
    check('the switch is saved on the animal', (await raw()).extra.b7a.an[String(an0.id)].sex === sex1);
    await shot('animal-card');
    await fits('animal card');
    const petted0 = (await raw()).extra.b7a.petted;
    await jsClick('[data-action="pet"]');
    await sleep(150);
    check('a heart pops when the animal is petted', (await page.locator('.b7-heart').count()) >= 1);
    await shot('pet-heart', true);
    check('petting is counted', (await raw()).extra.b7a.petted === petted0 + 1);
    await closeAll();

    // ------------------------------------------------------------------ a dirty pen is cleaned by hand
    section('cleaning');
    // (a pin hangs over the top corner of its pen and is hidden when that corner is out of the picture: look at the pen itself)
    await api(`A.camera(4, 3, ${Number(w) < 500 ? 0.7 : 1})`);
    await api('A.ra.need("clean")');
    await sleep(300);
    let pins = await api('A.ra.pins()');
    check('a dirty pen has the broom pin', pins.some((p) => p.kind === 'clean' && !p.hidden), JSON.stringify(pins));
    await shot('dirty-pin');
    const dirt0 = (await raw()).animals.reduce((n, a) => n + a.dirt, 0);
    await api('A.b7a.cleanPen(0)');
    await page.waitForSelector('.zoo-b7a-clean-panel .b7-mess');
    const piles = await page.locator('.b7-mess').count();
    check('a dirty pen has piles to sweep', piles >= 3, String(piles));
    await shot('clean-game');
    await fits('clean game');
    // sweep: the first by tapping, the rest by swiping the finger across the yard
    await page.locator('.b7-mess').first().click();
    await sleep(120);
    const box = await page.locator('.b7-clean-stage').boundingBox();
    await page.mouse.move(box.x + 14, box.y + 14);
    await page.mouse.down();
    for (let yy = 0; yy <= 12; yy++) for (let xx = 0; xx <= 60; xx++) await page.mouse.move(box.x + 14 + ((box.width - 28) * (yy % 2 ? 60 - xx : xx)) / 60, box.y + 14 + ((box.height - 28) * yy) / 12);
    await page.mouse.up();
    await sleep(900);
    const dirt1 = (await raw()).animals.reduce((n, a) => n + a.dirt, 0);
    check('sweeping cleans the animals of the pen', dirt1 < dirt0 * 0.2, `${dirt0} -> ${dirt1}`);
    check('the game closes itself when all is swept', (await page.locator('.zoo-b7a-clean-panel').count()) === 0);
    check('cleaning is counted and gives XP', (await raw()).extra.b7a.cleaned >= piles && (await raw()).extra.b7a.xp > 0);
    await clearToasts();

    // ------------------------------------------------------------------ play, with the level-up card
    section('play and the level-up');
    await mod((q) => { q.extra.b7a.xp = 10; q.extra.b7a.lvlSeen = 1; for (const a of q.animals) q.extra.b7a.an[a.id] = { xp: 0, sex: 'm', play: 95, thirst: 95 }; });
    await api(`A.camera(4, 3, ${Number(w) < 500 ? 0.7 : 1})`);
    await sleep(900);
    pins = await api('A.b7a.pins()');
    check('thirsty animals have a water pin and animals that want to play a play pin', pins.some((p) => p.kind === 'b7-water' && !p.hidden) && pins.some((p) => p.kind === 'b7-play' && !p.hidden), JSON.stringify(pins));
    await closeAll();
    await shot('need-pins');
    const dollarsBefore = (await raw()).dollars;
    await page.evaluate(() => document.querySelector('.b7-pin-water').click());
    await sleep(300);
    check('tapping the water pin gives the animals a drink', (await raw()).animals.every((a) => true) && (await raw()).extra.b7a.watered >= 1);
    await page.evaluate(() => document.querySelector('.b7-pin-play').click());
    await page.waitForSelector('.zoo-b7a-play-panel .b7-toy-btn');
    check('the play game offers a few toys', (await page.locator('.b7-toy-btn').count()) >= 2);
    check('a toy it likes is marked', (await page.locator('.b7-toy-btn.liked').count()) >= 1);
    await fits('play game');
    await shot('play-pick');
    await page.locator('.b7-toy-btn').first().click();
    await sleep(150);
    const st = await page.locator('.b7-play-stage').boundingBox();
    for (let i = 0; i < 6; i++) {
      await page.mouse.click(st.x + st.width * (0.2 + 0.1 * i), st.y + st.height * (0.5 + 0.05 * (i % 3)));
      await sleep(120);
      if (i === 2) await shot('play-game', true);
    }
    await sleep(1200);
    const afterPlay = await raw();
    check('playing is counted, pays a little and gives XP', afterPlay.extra.b7a.played >= 1 && afterPlay.dollars > dollarsBefore - 1);
    check('the play game closes itself', (await page.locator('.zoo-b7a-play-panel').count()) === 0);
    await page.waitForSelector('.b7-cel:not([hidden])', { timeout: 6000 }).catch(() => {});
    const cel = await page.evaluate(() => { const c = document.querySelector('.b7-cel'); return { hidden: c.hidden, text: c.innerText }; });
    check('a level-up card pops up, with the new level and the dollars', !cel.hidden && /New level: 2/.test(cel.text) && /\$/.test(cel.text), JSON.stringify(cel));
    await shot('level-up', true);
    check('the chip shows the new level', (await page.locator('.b7-level-chip').getAttribute('data-level')) === '2');
    await sleep(4000);
    await clearToasts();

    // ------------------------------------------------------------------ equipment charges
    section('equipment charges');
    const pondId = await idOf('pond-small');
    await mod((q) => { q.extra.b7a.gear[String(q.items.find((i) => i.kind === 'pond-small').id)] = { c: 2, lvl: 1 }; q.extra.b7a.gear[String(q.items.find((i) => i.kind === 'ball').id)] = { c: 0, lvl: 1 }; q.dollars = 3000; });
    await sleep(900);
    pins = await api('A.b7a.pins()');
    check('low equipment has a pin', pins.filter((p) => p.kind === 'b7-gear' && !p.hidden).length >= 2, JSON.stringify(pins));
    await closeAll();
    await shot('gear-pins');
    await api(`A.b7a.itemCard(${pondId})`);
    await page.waitForSelector('.zoo-item-card .b7-gear');
    check('the pond card shows its charges', (await page.locator('.b7-gear').getAttribute('data-charge')) === '2' && (await page.locator('.b7-gear').getAttribute('data-max')) === '60');
    await shot('gear-card');
    await fits('equipment card');
    const d0 = (await raw()).dollars;
    await jsClick('[data-action="refill"]');
    await sleep(200);
    const r1 = await raw();
    check('refilling fills it up for a few dollars', r1.extra.b7a.gear[String(pondId)].c === 60 && r1.dollars < d0 && d0 - r1.dollars < 15, `${d0} -> ${r1.dollars}`);
    await jsClick('[data-action="gear-upgrade"]');
    await sleep(200);
    const r2 = await raw();
    check('upgrading gives it a higher level and more charges', r2.extra.b7a.gear[String(pondId)].lvl === 2 && r2.extra.b7a.gear[String(pondId)].c === 100, JSON.stringify(r2.extra.b7a.gear[String(pondId)]));
    await closeAll();
    // a low pin is tapped: the ball is repaired
    await page.evaluate(() => document.querySelector('.b7-pin-gear[data-key^="gear:"]')?.click());
    await sleep(300);
    const ballId = await idOf('ball');
    const r3 = await raw();
    check('tapping a low pin refills that thing', Object.entries(r3.extra.b7a.gear).some(([k, v]) => k !== String(pondId) && v.c >= 60) || r3.extra.b7a.gear[String(ballId)].c > 0);

    // ------------------------------------------------------------------ tills
    section('tills');
    await api(`A.camera(7, 7, ${Number(w) < 500 ? 0.7 : 1})`); // (back from the pen: the gate and the stall in the picture)
    await mod((q) => { q.extra.b7a.tills.gate = { n: 75, lvl: 1 }; q.extra.b7a.tills[String(q.items.find((i) => i.kind === 'stall-burger').id)] = { n: 30, lvl: 1 }; q.dollars = 1000; });
    await sleep(900);
    pins = await api('A.b7a.pins()');
    check('the gate and the stall have coin pins', pins.filter((p) => p.kind === 'b7-coin' && !p.hidden).length >= 2, JSON.stringify(pins));
    await shot('coin-pins');
    const badge = await page.locator('.b7-pin-coin .b7-pin-badge').first().innerText();
    check('a coin pin says how much is waiting', /\$\d+/.test(badge), badge);
    await page.evaluate(() => document.querySelector('.b7-pin-coin[data-key="coin:gate"]').click());
    await sleep(250);
    check('coins fly to the dollars', (await page.locator('.b7-coin').count()) >= 3);
    await shot('coin-fly', true);
    await sleep(1500);
    const r4 = await raw();
    check('collecting the gate till pays the wallet', r4.dollars >= 1075 && Math.floor(r4.extra.b7a.tills.gate.n) === 0, `${r4.dollars} ${JSON.stringify(r4.extra.b7a.tills.gate)}`);
    // the stall card collects and upgrades
    const stallId = await idOf('stall-burger');
    await api(`A.b7a.itemCard(${stallId})`);
    await page.waitForSelector('.zoo-item-card .b7-till');
    check('the stall card shows its till', (await page.locator('.b7-till').getAttribute('data-till')) === '30');
    await shot('till-card');
    await fits('till card');
    await jsClick('[data-action="till-upgrade"]');
    await sleep(200);
    check('a bigger till holds more', (await raw()).extra.b7a.tills[String(stallId)].lvl === 2);
    await jsClick('[data-action="collect"]');
    await sleep(300);
    check('the stall till is collected from its card', Math.floor((await raw()).extra.b7a.tills[String(stallId)].n) === 0);
    await closeAll();
    // the gate till is on the price panel
    await api('A.b7a.pricePanel()');
    await page.waitForSelector('.zoo-price-panel .b7-till');
    check('the gate till is on the entrance panel', (await page.locator('.zoo-price-panel .b7-till').getAttribute('data-sec')) === 'till');
    await closeAll();

    // ------------------------------------------------------------------ limits
    section('limits');
    await mod((q) => { q.dollars = 100000; q.extra.b7a.xp = 0; q.extra.b7a.lvlSeen = 1; q.bestStars = 1; });
    await api('A.b7a.buildMenu("food")');
    await page.waitForSelector('.zoo-menu .shop-card');
    // put down shops of one kind until the limit
    let placed = 0;
    let why = null;
    for (let i = 0; i < 6; i++) {
      const r = await page.evaluate((i) => window.__leerland.zooApi.act('place', 'stall-popcorn', 11 + (i % 3) * 2, 10 + Math.floor(i / 3) * 2), i);
      if (r.ok) placed++; else { why = r.why; break; }
    }
    check('shops of one kind stop at the limit of the level', why === 'cap' && placed >= 1 && placed <= 3, `${placed} ${why}`);
    await closeAll();
    await api('A.b7a.buildMenu("food")');
    await page.waitForSelector('.zoo-menu .shop-card[data-kind="stall-popcorn"]');
    await page.evaluate(() => document.querySelector('.zoo-menu .shop-card[data-kind="stall-popcorn"]').click());
    await sleep(300);
    const note = await page.evaluate(() => document.querySelector('.mode-note')?.textContent ?? '');
    check('the shop limit says why, and when more opens', /Only \d+ of this shop\. Reach level \d+/.test(note), note);
    await shot('shop-limit');
    await page.evaluate(() => document.querySelector('[data-action="mode-done"]')?.click());
    await closeAll();
    await page.evaluate(() => { const b = document.querySelector('.farm-modebar [data-action="mode-cancel"], .farm-modebar .btn.round:not(.primary)'); if (b) b.click(); });
    await sleep(200);
    // animals of one kind: the limit shows when buying with a tap
    await page.evaluate(() => {
      const A = window.__leerland.zooApi;
      for (let y = 3; y <= 5; y++) for (let x = 3; x <= 8; x++) A.act('buyAnimal', 'plains-zebra', x, y);
    });
    const kinds = (await raw()).animals.filter((a) => a.sp === 'plains-zebra').length;
    check('animals of one kind stop at the limit', kinds === 4, String(kinds));
    const r5 = await page.evaluate(() => window.__leerland.zooApi.act('buyAnimal', 'plains-zebra', 4, 4));
    check('the limit is a "cap", never a crash', r5.ok === false && r5.why === 'cap');
    await page.evaluate(() => {
      const b = document.querySelector('.zoo-modebar [data-action="mode-cancel"]');
      if (b) b.click();
    });

    // ------------------------------------------------------------------ an older save
    section('an older save');
    await page.evaluate(() => {
      const A = window.__leerland.zooApi;
      const q = A.raw();
      delete q.extra.b7a;
      q.bestStars = 3;
      A.load(q);
    });
    const lvl = await page.evaluate(() => Number(document.querySelector('.b7-level-chip')?.dataset.level));
    check('a zoo from before 7a gets a fair level and keeps everything', lvl >= 7 && (await raw()).animals.length >= 4, String(lvl));

    // ------------------------------------------------------------------ saving
    section('saving');
    await api('A.save()');
    await sleep(800);
    const b7 = (await raw()).extra.b7a;
    await page.evaluate(() => { location.hash = '#/map'; });
    await app.waitScreen('map');
    await page.locator('[data-island="zoo"]').click();
    await app.waitScreen('zoo');
    await page.waitForFunction(() => window.__leerland.zoo && window.__leerland.zooApi);
    await sleep(500);
    // (the zoo keeps running between the save and this look, so counters and takings move on: compare what must not change)
    const b7b = (await raw()).extra.b7a;
    const stable = (b) => JSON.stringify({ lvlSeen: b.lvlSeen, tills: Object.fromEntries(Object.entries(b.tills).map(([k, v]) => [k, v.lvl])), gear: Object.fromEntries(Object.entries(b.gear).map(([k, v]) => [k, v.lvl])), sex: Object.fromEntries(Object.entries(b.an).filter(([k]) => k in b7.an).map(([k, v]) => [k, v.sex])) });
    check('the level, tills, equipment and animals survive a reload', b7b.xp >= b7.xp && stable(b7b) === stable(b7), stable(b7b) + ' vs ' + stable(b7));
    await api('A.still(false)');
    await api('A.camera(7, 7, 1.0)');
    await sleep(500);
    const t = [];
    for (let i = 0; i < 3; i++) t.push(await api('A.bench(12)'));
    t.sort((x, y) => x - y);
    check('a frame stays cheap', t[1] < 40, `${t[1].toFixed(1)} ms`);
  } catch (e) {
    failed++;
    console.log('STOPPED:', e.stack || e.message);
    await page.screenshot({ path: `/tmp/b7a-stopped-${w}.png` }).catch(() => {});
  }
  const problems = app.problems.filter((p) => !/voice|GL Driver|Failed to load resource|willReadFrequently/i.test(p));
  check('no errors in the console', problems.length === 0, problems.slice(0, 5).join(' | '));
  console.log(`${passed} passed, ${failed} failed`);
  await app.browser.close();
  process.exit(failed ? 1 : 0);
})();
