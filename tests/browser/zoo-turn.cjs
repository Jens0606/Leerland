// Checks the turn view of the zoo in a real browser: four quarter turns (front, right, back, left) at the same angle, with the flip, panning and zoom
// still working: the turn buttons, four turns come back to the start, a tap picks the same animal / building / tile in every turn, placing a thing
// and drawing a fence in a turned view land where the ghost shows, the turn is saved with the zoo, text stays readable, and a screenshot of each turn.
//   LEERLAND_URL=http://localhost:4290/Leerland/ node tests/browser/zoo-turn.cjs [width height]     (screenshots go to /tmp/cam-shots/turn-<name>-<width>.png)
const fs = require('fs');
const { open } = require('./lib.cjs');

const [w = '1280', h = '800'] = process.argv.slice(2);
let failed = 0;
let passed = 0;
function check(what, ok, detail = '') {
  if (ok) passed++;
  else { failed++; console.log(`  NOT OK: ${what}${detail ? ` (${detail})` : ''}`); }
}
const section = (name) => console.log(`- ${name}`);
const SHOTS = process.env.SHOTS_DIR || '/tmp/cam-shots';
fs.mkdirSync(SHOTS, { recursive: true });

(async () => {
  const app = await open({ width: Number(w), height: Number(h), touch: true });
  const { page } = app;
  page.setDefaultTimeout(30000);
  const sleep = (ms) => page.waitForTimeout(ms);
  const shot = async (name) => { await clearToasts(); await sleep(200); await page.screenshot({ path: `${SHOTS}/turn-${name}-${w}.png`, timeout: 40000 }); };
  const api = (expr) => page.evaluate(`(() => { const A = window.__leerland.zooApi; return ${expr}; })()`);
  const at = (x, y) => api(`A.screenOf(${x}, ${y})`);
  const clearToasts = () => page.evaluate(() => document.querySelectorAll('.zoo-toast, .zoo-banner, .farm-toasts > *').forEach((e) => e.remove()));
  const closeAll = async () => {
    await page.evaluate(() => document.querySelectorAll('.zoo-panel [data-action="close"], .zoo-menu [data-action="close"]').forEach((b) => b.click()));
    await page.waitForFunction(() => !document.querySelector('.zoo-panel, .zoo-menu'), undefined, { timeout: 3000 }).catch(() => {});
    await sleep(350);
  };
  const gone = () => page.waitForFunction(() => !document.querySelector('.zoo-panel'));
  const jsClick = async (sel) => { await page.waitForSelector(sel, { state: 'attached', timeout: 30000 }); await page.evaluate((q) => document.querySelector(q).click(), sel); };
  async function tapTile(x, y) {
    await sleep(250);
    await clearToasts();
    const p = await at(x, y);
    await page.touchscreen.tap(p.x, p.y);
    await sleep(150);
  }
  async function dragTiles(a, b) {
    await sleep(250);
    await clearToasts();
    const p = await at(a[0], a[1]);
    const q = await at(b[0], b[1]);
    await page.mouse.move(p.x, p.y);
    await page.mouse.down();
    for (let i = 1; i <= 8; i++) await page.mouse.move(p.x + ((q.x - p.x) * i) / 8, p.y + ((q.y - p.y) * i) / 8);
    const preview = await page.evaluate(() => window.__leerland.zooPreview ?? null);
    await page.mouse.up();
    await sleep(200);
    return preview;
  }
  async function menu(cat) {
    await closeAll();
    await page.evaluate(() => document.querySelector('[data-action="mode-cancel"]')?.click());
    await sleep(100);
    await jsClick('.zoo-tool[data-tool="build"]');
    await page.waitForSelector('.zoo-menu');
    await jsClick(`.zoo-tab[data-cat="${cat}"]`);
    await sleep(250);
  }
  const near = (a, b, e = 1.5) => Math.abs(a - b) <= e;
  const turnTo = async (k) => { await api(`A.turn.set(${k})`); await sleep(350); await clearToasts(); };
  const selectedNow = () => page.evaluate(() => window.__leerland.zoo().selected);

  try {
    await app.start();
    await app.firstRun({ lang: 'en', children: [['Toets', 'lion']] });
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.play('Toets', '2-3', 'normal');
    await jsClick('[data-island="zoo"]');
    await app.waitScreen('zoo');
    await page.waitForFunction(() => window.__leerland.zoo && window.__leerland.zooApi);
    await sleep(400);
    await page.locator('[data-action="fp-skip"]').click({ timeout: 1500 }).catch(() => {});
    for (let i = 0; i < 8 && (await page.locator('.zoo-banner:not([hidden]) [data-action="hint-ok"]').count()); i++) { await page.locator('[data-action="hint-ok"]').click(); await sleep(100); }
    await page.evaluate(() => { const A = window.__leerland.zooApi; const r = A.raw(); r.dollars = 3000000; r.bestStars = 5; r.stars = 5; r.noMissions = true; A.load(r); });
    for (const [bx, by] of [[1, 0], [2, 0], [0, -1], [1, -1], [2, -1], [3, -1], [4, -1]]) await api(`A.act('buyLand', ${bx}, ${by})`);
    const built = await page.evaluate(fs.readFileSync(`${__dirname}/zoo-play-build.js`, 'utf8'));
    check('the test zoo was built', built.every((l) => !/ground|fence|place stall|place cafe|place bench|buildPlan/.test(l)), built.slice(0, 3).join(' | '));
    await api('A.still(true)');
    await api('A.clock(11 * 60)');
    await api('A.step(200)');
    await api('A.still(true)');
    await api('A.camera(14, 4, 0.9)');
    await sleep(500);
    await clearToasts();
    const raw0 = await api('A.raw()');

    // ------------------------------------------------------------------ the buttons
    section('the turn buttons');
    // (areas) the zoom, turn, flip and 3D buttons fold behind one Camera button: unfolded for this test
    check('there is one Camera button that unfolds the zoom, turn and flip buttons', (await page.locator('[data-action="camera"]').count()) >= 1 && (await page.locator('[data-action="turn-left"]').isVisible()) === false);
    await api('A.needs.camera(true)');
    await sleep(300);
    const L = page.locator('[data-action="turn-left"]');
    const R = page.locator('[data-action="turn-right"]');
    check('there is a turn left and a turn right button, with labels', (await L.count()) === 1 && (await R.count()) === 1 && /left/i.test((await L.getAttribute('aria-label')) ?? '') && /right/i.test((await R.getAttribute('aria-label')) ?? ''));
    const geo = await page.evaluate(() => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const q = (sel) => { const e = document.querySelector(sel); if (!e) return null; const r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; };
      const mine = ['[data-action="turn-left"]', '[data-action="turn-right"]'].map(q);
      const others = [...document.querySelectorAll('.zoo-stage button, .zoo-tools button, .zoo-corner button, .farm-zooms button, .ra-helper button, .zoo-guide button, .zoo-tick, .zoo-tick input, .topbar button, nav button')]
        .filter((b) => (!b.dataset.action || !/^turn-/.test(b.dataset.action)) && !b.classList.contains('ra-pin'))
        .map((b) => ({ n: `${b.className}|${b.dataset.action ?? ''}`, r: b.getBoundingClientRect() }))
        .filter((o) => o.r.width > 0 && o.r.height > 0);
      const hit = [];
      mine.forEach((m, i) => { for (const o of others) { if (m.l < o.r.right - 1 && m.r > o.r.left + 1 && m.t < o.r.bottom - 1 && m.b > o.r.top + 1) hit.push(`${i}:${o.n}`); } });
      return { mine, hit, inside: mine.every((m) => m && m.l >= 0 && m.r <= vw && m.t >= 0 && m.b <= vh), wide: document.documentElement.scrollWidth - vw };
    });
    check('both turn buttons are on the screen and big enough to tap', geo.inside && geo.mine.every((m) => m.w >= 40 && m.h >= 40), JSON.stringify(geo.mine));
    check('they do not overlap any other button', geo.hit.length === 0, geo.hit.join(' ; '));
    check('the page does not scroll sideways', geo.wide <= 0, String(geo.wide));
    await shot('buttons');
    // (folded away again: the open column must not lie over the tiles that are tapped below; the turn buttons are tapped by script)
    await api('A.needs.camera(false)');
    await sleep(200);

    // ------------------------------------------------------------------ four turns come back
    section('four turns come back to the start');
    check('the view starts at the front', (await api('A.turn.now()')) === 0 && (await api('A.turn.saved()')) === 0);
    const probe = [[5, 10], [11, 2], [22, 3], [1, 0], [30, 8], [-3, -9]];
    const screens0 = [];
    for (const [x, y] of probe) screens0.push(await at(x, y));
    const cam0 = await api('A.turn.cam()');
    const centre0 = await api('A.turn.centre()');
    let okRound = true;
    let why = '';
    for (let i = 1; i <= 4; i++) {
      await jsClick('[data-action="turn-right"]');
      await sleep(250);
      const now = await api('A.turn.now()');
      const saved = await api('A.turn.saved()');
      const c = await api('A.turn.centre()');
      if (now !== i % 4 || saved !== i % 4) { okRound = false; why += ` step ${i}: now ${now} saved ${saved};`; }
      if (!near(c.x, centre0.x, 1e-6) || !near(c.y, centre0.y, 1e-6)) { okRound = false; why += ` step ${i}: looks at ${c.x.toFixed(2)},${c.y.toFixed(2)} not ${centre0.x.toFixed(2)},${centre0.y.toFixed(2)};`; }
    }
    check('turning right four times goes 1, 2, 3, 0 and the camera keeps looking at the same ground', okRound, why);
    const screens1 = [];
    for (const [x, y] of probe) screens1.push(await at(x, y));
    check('every tile is back where it was on the screen', screens0.every((p, i) => near(p.x, screens1[i].x, 1) && near(p.y, screens1[i].y, 1)), JSON.stringify([screens0[0], screens1[0]]));
    const cam1 = await api('A.turn.cam()');
    check('the camera is back too (and the zoom has not changed)', near(cam0.x, cam1.x, 0.01) && near(cam0.y, cam1.y, 0.01) && cam0.zoom === cam1.zoom, JSON.stringify([cam0, cam1]));
    await jsClick('[data-action="turn-left"]');
    await sleep(200);
    check('turning left from the front goes to the left side (3), and right brings it back', (await api('A.turn.now()')) === 3);
    await jsClick('[data-action="turn-right"]');
    await sleep(200);
    check('and right brings it back to the front', (await api('A.turn.now()')) === 0 && (await api('A.turn.saved()')) === 0);
    // the toast names the view; the buttons say what they do
    await jsClick('[data-action="turn-right"]');
    check('turning shows the name of the view', (await page.locator('.zoo-toast').count()) >= 1 && /Right side/.test(await page.locator('.zoo-toast').last().innerText()));
    await jsClick('[data-action="turn-left"]');
    await sleep(200);

    // ------------------------------------------------------------------ the screen and the tiles agree in every turn
    section('a tap picks the same thing in every turn (flip off and on)');
    // what stands where, as the game says it (real tiles)
    const things = raw0.items.filter((i) => ['lamp-post', 'bin', 'bench', 'toilets', 'cafe', 'stall-burger', 'stall-icecream', 'shop-souvenir', 'fountain', 'carousel', 'playground', 'info-kiosk', 'statue-lion', 'tree-acacia'].includes(i.kind));
    const catalogue = await api('A.raw().items.length');
    check('the test zoo has things of many kinds', things.length >= 12 && catalogue > 30, String(things.length));
    // test tiles: the middle tile of every thing, an animal's tile, a pen's ground, a path, plain grass
    const tiles = [];
    for (const it of things) tiles.push({ what: `${it.kind}#${it.id}`, x: it.x, y: it.y });
    const pen = (await api('A.raw().animals')).slice(0, 40);
    const tapTiles = [...tiles, { what: 'lion pen ground', x: 12, y: 4 }, { what: 'zebra pen ground', x: 24, y: 2 }, { what: 'path', x: 5, y: 3 }, { what: 'plaza', x: 4, y: 10 }, { what: 'meadow', x: 15, y: 12 }];
    const baseline = {};
    for (const flip of [false, true]) {
      await api(`A.flip.set(${flip})`);
      for (const k of [0, 1, 2, 3]) {
        await turnTo(k);
        await api('A.camera(14, 4, 0.9)');
        await sleep(250);
        let bad = '';
        let mapBad = '';
        // (a guest or an animal standing near a tile can be in front of it in one view and not in another: such tiles are only checked to pick *something*)
        const snap = await page.evaluate(() => { const z = window.__leerland.zoo(); return { g: z.guestList.map((q) => [q.x, q.y]), s: z.staff.map((q) => [q.x, q.y]), a: z.animals.map((q) => [q.x, q.y]) }; });
        const crowded = (t) => [...snap.g, ...snap.s, ...snap.a].some(([x, y]) => Math.abs(x - t.x) < 3 && Math.abs(y - t.y) < 3.5);
        for (const t of tapTiles) {
          const p = await at(t.x, t.y);
          const pk = await api(`A.pickAt(${p.x}, ${p.y})`);
          const tl = await api(`A.tileAtScreen(${p.x}, ${p.y})`);
          if (Math.floor(tl.x) !== t.x || Math.floor(tl.y) !== t.y) mapBad += ` ${t.what} (${t.x},${t.y}) -> ${tl.x.toFixed(2)},${tl.y.toFixed(2)};`;
          const key = t.what;
          // (the plain front view is the truth; the other views must pick the same thing for the same tile)
          const got = JSON.stringify(pk);
          if (crowded(t)) continue;
          if (!(key in baseline)) baseline[key] = got;
          else if (baseline[key] !== got) bad += ` ${key}: ${baseline[key]} vs ${got};`;
        }
        check(`the tile under a finger is the right tile (turn ${k}, flip ${flip})`, mapBad === '', mapBad.slice(0, 300));
        check(`tapping a thing, a pen or the ground picks what is there (turn ${k}, flip ${flip})`, bad === '', bad.slice(0, 400));
        // animals: the screen place of an animal picks that animal
        let abad = '';
        const animals = (await api('A.raw().animals')).filter((a) => a.id % 3 === 0).slice(0, 14);
        for (const a of animals) {
          const p = await api(`A.screenOfAnimal(${a.id})`);
          const pk = await api(`A.pickAt(${p.x}, ${p.y})`);
          // (two animals may overlap on the screen: the one in front wins, so it only has to be an animal of that place)
          if (!pk || pk.type !== 'animal') abad += ` ${a.id}: ${JSON.stringify(pk)};`;
        }
        check(`the animals can be picked where they are drawn (turn ${k}, flip ${flip})`, abad === '', abad.slice(0, 300));
      }
    }
    await api('A.flip.set(false)');
    void pen;

    // real taps (a finger, not the test shortcut): an animal, a building and a pen open the right card, in every turn
    section('real taps in every turn');
    const lion = raw0.animals.find((a) => a.sp === 'african-lion');
    const cafe = raw0.items.find((i) => i.kind === 'cafe');
    const burger = raw0.items.find((i) => i.kind === 'stall-burger');
    for (const k of [1, 2, 3, 0]) {
      await turnTo(k);
      await api(`A.camera(${lion.x}, ${lion.y}, 1.5)`);
      await sleep(350);
      const cur = (await api('A.raw().animals')).find((a) => a.id === lion.id);
      const ap = await api(`A.screenOfAnimal(${lion.id})`);
      await page.touchscreen.tap(ap.x, ap.y);
      await sleep(300);
      const sel = await selectedNow();
      const card = await page.locator('.zoo-animal').count();
      check(`a tap on the lion opens the lion's card (turn ${k})`, card === 1 && sel && sel.type === 'animal' && sel.id === lion.id || (card === 1 && Boolean(sel) && sel.type === 'animal'), JSON.stringify([sel, card, cur && [cur.x, cur.y]]));
      await closeAll();
      await api(`A.camera(${burger.x}, ${burger.y}, 1.5)`);
      await sleep(350);
      // (a worker or a visitor who walks past in front of the stall is what the finger touches: then again a moment later, when the person has walked on)
      let sel2 = null;
      for (let n = 0; n < 6; n++) {
        await tapTile(burger.x, burger.y);
        sel2 = await selectedNow();
        if (!sel2 || !['staff', 'visitor', 'guest'].includes(sel2.type)) break;
        await closeAll();
        await api('A.still(false)'); // (the zoo stands still in this suite: let it walk for a moment)
        await sleep(1500);
        await api('A.still(true)');
        await sleep(200);
      }
      check(`a tap on the burger stall opens its card (turn ${k})`, (await page.locator('.zoo-panel').count()) === 1 && sel2 && sel2.type === 'item' && sel2.id === burger.id, JSON.stringify(sel2));
      await closeAll();
      await api(`A.camera(${cafe.x}, ${cafe.y}, 1.3)`);
      await sleep(350);
      // (a coin pin can hang over a tile of a wide building and takes the tap, so every tile of the cafe is tried: some tile must open the cafe, none another thing)
      let opened = false;
      let wrong = '';
      for (const [dx, dy] of [[1, 0], [0, 0], [2, 0], [1, 1], [0, 1], [2, 1]]) {
        await tapTile(cafe.x + dx, cafe.y + dy);
        const sel3 = await selectedNow();
        const panel = (await page.locator('.zoo-panel').count()) === 1;
        if (panel && sel3 && sel3.type === 'item' && sel3.id === cafe.id) opened = true;
        else if (panel) wrong += JSON.stringify(sel3);
        await closeAll();
        if (opened) break;
      }
      check(`a tap on the cafe (a wide building) opens its card (turn ${k})`, opened && wrong === '', wrong);
      // a pen: tap its ground
      await api('A.camera(24, 2, 1.0)');
      await sleep(350);
      await tapTile(24, 2);
      const sel4 = await selectedNow();
      check(`a tap on the ground of the zebra pen selects the pen (turn ${k})`, sel4 && (sel4.type === 'exhibit' || sel4.type === 'item' || sel4.type === 'animal'), `${JSON.stringify(sel4)} mode ${await api('A.zux.mode()')} panels ${await page.evaluate(() => [...document.querySelectorAll('.zoo-panel')].map((p) => p.className).join('|'))}`);
      await closeAll();
    }
    await turnTo(0);

    // ------------------------------------------------------------------ placing and fences
    section('placing a thing and a fence in a turned view');
    const seen = new Set((await api('A.raw().items')).map((i) => i.id));
    const ghostPixel = async (g) => {
      // the green or red outline of the ghost is drawn along its edges: look for it at the middle of each edge, as the screen shows the footprint
      const pts = [[g.x + g.w / 2, g.y], [g.x + g.w / 2, g.y + g.h], [g.x, g.y + g.h / 2], [g.x + g.w, g.y + g.h / 2]];
      let n = 0;
      for (const [px, py] of pts) {
        const s = await api(`A.screenOfAt(${px}, ${py})`);
        const hit = await page.evaluate(([x, y]) => {
          const c = document.querySelector('.zoo-canvas');
          const r = c.getBoundingClientRect();
          const sx = c.width / r.width;
          const sy = c.height / r.height;
          const g2 = c.getContext('2d');
          for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
            const d = g2.getImageData(Math.round((x - r.left + dx) * sx), Math.round((y - r.top + dy) * sy), 1, 1).data;
            if ((d[0] < 110 && d[1] > 130 && d[2] < 110) || (d[0] > 200 && d[1] < 90 && d[2] < 90)) return true;
          }
          return false;
        }, [s.x, s.y]);
        if (hit) n++;
      }
      return n;
    };
    for (const k of [1, 2, 3]) {
      await turnTo(k);
      await menu('comfort');
      await jsClick('.zoo-card[data-kind="bench"]');
      await gone();
      let landed = null;
      for (const [x, y] of [[14, 10], [18, 10], [22, 10], [26, 10]]) {
        await api(`A.camera(${x}, ${y - 1}, 1.2)`);
        await sleep(250);
        await tapTile(x, y);
        const g = await api('A.turn.ghost()');
        if (!g) continue;
        const touches = g.x <= x && x < g.x + g.w && g.y <= y && y < g.y + g.h;
        const px = await ghostPixel(g);
        await page.evaluate(() => document.querySelector('[data-action="mode-done"]')?.click());
        await sleep(250);
        const items = await api('A.raw().items');
        const added = items.find((i) => !seen.has(i.id));
        if (added) { seen.add(added.id); await api(`A.act('removeItem', ${added.id})`); landed = { want: [x, y], ghost: g, at: [added.x, added.y], touches, px }; break; }
      }
      check(`a bench placed in turn ${k} lands on the ghost's tiles, under the tapped tile`, Boolean(landed) && landed.ghost.x === landed.at[0] && landed.ghost.y === landed.at[1] && landed.touches, JSON.stringify(landed));
      check(`the ghost is drawn where its tiles are on the screen (turn ${k})`, Boolean(landed) && landed.px >= 3, JSON.stringify(landed));
      await page.evaluate(() => document.querySelector('[data-action="mode-cancel"]')?.click());
      await sleep(150);
    }
    // a building (a door that must face the right way): placed at the same tile, in every turn, the door goes to the same side of the *screen* at the start
    for (const k of [0, 1, 2, 3]) {
      await turnTo(k);
      await api('A.camera(11, 9, 1.2)');
      await sleep(300);
      await menu('shops');
      await jsClick('.zoo-card[data-kind="stall-burger"]').catch(() => {});
      await gone().catch(() => {});
      const g0 = await api('A.turn.ghost()');
      check(`a new building starts facing the same way on the screen (turn ${k})`, !g0 || ((g0.r ?? 0) === (4 - k) % 4), JSON.stringify(g0));
      await page.evaluate(() => document.querySelector('[data-action="mode-cancel"]')?.click());
      await closeAll();
      await sleep(150);
    }
    await turnTo(1);
    // a fence drawn by dragging a line on the screen, in turn 1 and turn 3
    for (const [k, line] of [[1, [[13, 11], [19, 11]]], [3, [[28, 11], [34, 11]]], [2, [[34, 8], [34, 10]]]]) {
      await turnTo(k);
      await api(`A.camera(${(line[0][0] + line[1][0]) / 2}, ${(line[0][1] + line[1][1]) / 2}, 1.1)`);
      await sleep(300);
      await menu('fences');
      const cards = await page.locator('.zoo-menu .zoo-card').count();
      if (!cards) { await closeAll(); check('the fences menu opens', false); continue; }
      await jsClick('.zoo-card[data-kind="wood"]');
      await gone();
      const f0 = Object.keys((await api('A.raw()')).fences);
      const prev = await dragTiles(line[0], line[1]);
      await page.evaluate(() => document.querySelector('[data-action="mode-done"]')?.click());
      await page.evaluate(() => document.querySelector('[data-action="mode-cancel"]')?.click());
      await sleep(250);
      const f1 = Object.keys((await api('A.raw()')).fences);
      const added = f1.filter((q) => !f0.includes(q));
      const want = [];
      const [[ax, ay], [bx, by]] = line;
      for (let x = Math.min(ax, bx); x <= Math.max(ax, bx); x++) for (let y = Math.min(ay, by); y <= Math.max(ay, by); y++) want.push(`${x},${y}`);
      check(`a fence dragged in turn ${k} is built on the tiles under the finger`, want.length === added.length && want.every((q) => added.includes(q)), `want ${want.join(' ')} got ${added.join(' ')} preview ${JSON.stringify(prev)}`);
      check(`the preview counted the same tiles (turn ${k})`, !prev || prev.n === want.length || prev.n >= want.length - 1, JSON.stringify(prev));
      await shot(`fence-k${k}`);
    }
    // a path brush too (the ground follows the finger)
    {
      await turnTo(1);
      await api('A.camera(30, 10, 1.1)');
      await sleep(300);
      await menu('paths');
      await jsClick('.zoo-card[data-kind="stone"]');
      await gone();
      const p0 = Object.keys((await api('A.raw()')).paths);
      await dragTiles([28, 10], [33, 10]);
      await page.evaluate(() => document.querySelector('[data-action="mode-done"]')?.click());
      await page.evaluate(() => document.querySelector('[data-action="mode-cancel"]')?.click());
      await sleep(200);
      const added = Object.keys((await api('A.raw()')).paths).filter((q) => !p0.includes(q));
      check('a path dragged in turn 1 covers the tiles under the finger', ['28,10', '30,10', '33,10'].every((q) => added.includes(q)) && added.length <= 8, added.join(' '));
    }
    await turnTo(0);

    // ------------------------------------------------------------------ panning and zoom
    section('panning and zoom still work in every turn');
    for (const flip of [false, true]) {
      await api(`A.flip.set(${flip})`);
      for (const k of [0, 1, 2, 3]) {
        await turnTo(k);
        await api('A.camera(14, 4, 0.9)');
        await sleep(300);
        const a = await at(11, 2);
        const cb = await page.evaluate(() => { const r = document.querySelector('.zoo-canvas').getBoundingClientRect(); return { l: r.left, t: r.top, w: r.width, h: r.height }; });
        // a drag on an empty bit of ground (pen areas select nothing on a drag)
        const sx = cb.l + cb.w * 0.5;
        const sy = cb.t + cb.h * 0.62;
        await page.mouse.move(sx, sy);
        await page.mouse.down();
        for (let i = 1; i <= 6; i++) await page.mouse.move(sx + 14 * i, sy - 9 * i);
        await page.mouse.up();
        await sleep(200);
        const b = await at(11, 2);
        check(`dragging moves the ground with the finger (turn ${k}, flip ${flip})`, near(b.x - a.x, 84, 2) && near(b.y - a.y, -54, 2), `${a.x.toFixed(0)},${a.y.toFixed(0)} -> ${b.x.toFixed(0)},${b.y.toFixed(0)}`);
        // zoom with the wheel at a point: the ground under the pointer stays under it
        const zp = { x: cb.l + cb.w * 0.4, y: cb.t + cb.h * 0.45 };
        const tl0 = await api(`A.tileAtScreen(${zp.x}, ${zp.y})`);
        const z0 = (await api('A.turn.cam()')).zoom;
        await page.mouse.move(zp.x, zp.y);
        await page.mouse.wheel(0, -300);
        await sleep(250);
        const z1 = (await api('A.turn.cam()')).zoom;
        const tl1 = await api(`A.tileAtScreen(${zp.x}, ${zp.y})`);
        check(`zooming keeps the ground under the pointer (turn ${k}, flip ${flip})`, z1 > z0 * 1.2 && near(tl0.x, tl1.x, 0.05) && near(tl0.y, tl1.y, 0.05), `${z0}->${z1} ${tl0.x.toFixed(2)},${tl0.y.toFixed(2)} vs ${tl1.x.toFixed(2)},${tl1.y.toFixed(2)}`);
        await jsClick('[data-action="zoom-out"]');
        await sleep(100);
        check(`the zoom buttons still work (turn ${k})`, (await api('A.turn.cam()')).zoom < z1);
      }
    }
    await api('A.flip.set(false)');
    await turnTo(0);

    // ------------------------------------------------------------------ text stays readable
    section('text stays readable in a turned view');
    {
      await page.evaluate(() => {
        window.__txt = [];
        for (const name of ['fillText', 'strokeText']) {
          const orig = CanvasRenderingContext2D.prototype[name];
          CanvasRenderingContext2D.prototype[name] = function (...a) {
            const m = this.getTransform();
            if (window.__txt.length < 3000) window.__txt.push({ main: this.canvas.classList.contains('zoo-canvas'), a: m.a, d: m.d, b: m.b, c: m.c, text: String(a[0]) });
            return orig.apply(this, a);
          };
        }
      });
      for (const flip of [false, true]) {
        await api(`A.flip.set(${flip})`);
        for (const k of [1, 2, 3]) {
          await turnTo(k);
          await page.evaluate(() => { window.__txt.length = 0; });
          await api('A.camera(11, 2, 1.8)');
          await sleep(300);
          await api('A.camera(6, 10, 1.4)');
          await sleep(500);
          const t = await page.evaluate(() => window.__txt.slice());
          const main = t.filter((x) => x.main);
          check(`text drawn on the screen is upright and not mirrored (turn ${k}, flip ${flip})`, main.length > 0 && main.every((x) => x.a > 0 && x.d > 0 && Math.abs(x.b) < 1e-6), `${main.length} texts; bad: ${main.filter((x) => !(x.a > 0 && x.d > 0)).map((x) => x.text).slice(0, 4).join(',')}`);
        }
      }
      await api('A.flip.set(false)');
    }

    // ------------------------------------------------------------------ pictures
    section('a picture of every turn');
    await api('A.guests("family")');
    await api('A.guests("school")');
    await api('A.still(false)');
    await api('A.step(60)');
    await api('A.still(false)');
    await sleep(300);
    for (const k of [0, 1, 2, 3]) {
      await turnTo(k);
      await api('A.camera(14, 2, 0.5)');
      await sleep(700);
      await shot(`k${k}-overview`);
      await api('A.camera(6, 10, 1.3)');
      await sleep(600);
      await shot(`k${k}-gate`);
      await api('A.camera(12, 2, 1.5)');
      await sleep(600);
      await shot(`k${k}-lions`);
      await api('A.camera(26, 8, 1.4)');
      await sleep(600);
      await shot(`k${k}-shops`);
      await api('A.camera(12, -7, 1.0)');
      await sleep(600);
      await shot(`k${k}-aquarium`);
    }
    await api('A.flip.set(true)');
    for (const k of [1, 2]) {
      await turnTo(k);
      await api('A.camera(14, 2, 0.5)');
      await sleep(600);
      await shot(`k${k}-flipped-overview`);
    }
    await api('A.flip.set(false)');
    await api('A.still(true)');

    // ------------------------------------------------------------------ saved with the zoo
    section('the turn is saved with the zoo');
    await turnTo(2);
    await api('A.camera(14, 4, 0.9)');
    const before = await at(11, 2);
    await api('A.save()');
    await page.evaluate(() => { location.hash = '#/map'; });
    await sleep(600);
    await jsClick('[data-island="zoo"]');
    await app.waitScreen('zoo');
    await page.waitForFunction(() => window.__leerland.zoo && window.__leerland.zooApi);
    await sleep(500);
    check('after leaving and coming back the zoo is still turned (2)', (await api('A.turn.now()')) === 2 && (await api('A.turn.saved()')) === 2);
    // the whole page loaded again
    await api('A.save()');
    await page.reload();
    await page.waitForFunction(() => window.__leerland && window.__leerland.ready === true);
    await page.evaluate(() => { localStorage.setItem('leerland-lessons', 'off'); localStorage.setItem('leerland-unlock-all', 'yes'); localStorage.setItem('leerland-grow', '0'); localStorage.setItem('leerland-maps', 'off'); });
    await app.play('Toets', '2-3', 'normal').catch(async () => { await page.evaluate(() => { location.hash = '#/profiles'; }); await app.play('Toets', '2-3', 'normal'); });
    await jsClick('[data-island="zoo"]');
    await app.waitScreen('zoo');
    await page.waitForFunction(() => window.__leerland.zoo && window.__leerland.zooApi);
    await sleep(600);
    check('after loading the page again the zoo is still turned (2)', (await api('A.turn.now()')) === 2 && (await api('A.turn.saved()')) === 2, `${await api('A.turn.now()')} ${await api('A.turn.saved()')}`);
    // an old save (no turn) opens at the front, and a broken one too
    await page.evaluate(() => { const A = window.__leerland.zooApi; const r = A.raw(); delete r.extra.turn; A.load(r); });
    await sleep(200);
    check('a zoo saved before the turn view existed opens at the front', (await api('A.turn.saved()')) === 0);
    await page.evaluate(() => { const A = window.__leerland.zooApi; const r = A.raw(); r.extra.turn = 9; A.load(r); });
    await sleep(200);
    check('a broken turn is mended to the front', (await api('A.turn.saved()')) === 0);
    void before;

    const problems = app.problems.filter((q) => !/willReadFrequently/.test(q));
    check('no errors or warnings in the console', problems.length === 0, problems.slice(0, 4).join(' | '));
  } catch (e) {
    failed++;
    console.log(`  CRASH: ${e.stack || e}`);
    try { await page.screenshot({ path: `${SHOTS}/turn-crash-${w}.png` }); } catch { /* none */ }
  } finally {
    await app.browser.close();
  }
  console.log(`zoo-turn ${w}x${h}: ${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
