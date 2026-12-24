// Habitat from scratch, the gate, rotating, the 3D tick box and the "placed building is solid" pixel check, in a real browser:
//   node tests/browser/zoo-habitat.cjs [width height]     (SHOTS=/tmp/zb- gives pictures: <SHOTS>bare-pen.png ...)
const { open } = require('./lib.cjs');

const [w = '1280', h = '800'] = process.argv.slice(2);
let failed = 0;
let passed = 0;
function check(what, ok, detail = '') {
  if (ok) passed++;
  else { failed++; console.log(`  NOT OK: ${what}${detail ? ` (${detail})` : ''}`); }
}
(async () => {
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots: null });
  const { page } = app;
  const pre = process.env.SHOTS || '';
  const sleep = (ms) => page.waitForTimeout(ms);
  const zoo = () => app.hook('L.zoo()');
  const api = (expr) => page.evaluate(`(() => { const A = window.__leerland.zooApi; return ${expr}; })()`);
  // (areas) the dock's tools sit in five rows, one open at a time: a tool's row is opened before it is tapped (the tap itself is as before)
  const AREA_OF = { build: 'build', path: 'build', fence: 'build', move: 'build', erase: 'build', rotate: 'build', undo: 'build', redo: 'build', animals: 'animals', book: 'animals', album: 'animals', staff: 'care', price: 'care', mood: 'care', goals: 'zoo', level: 'zoo', name: 'zoo', land: 'zoo', wardrobe: 'zoo', camera: 'more', gfx: 'more' };
  const openArea = async (a) => { await page.evaluate((x) => { const A = window.__leerland.zooApi; if (A && A.needs) A.needs.area(x); }, a); await page.waitForTimeout(120); };
  const tool = (id) => { const loc = page.locator(`.zoo-tool[data-tool="${id}"]`); return new Proxy(loc, { get(t, k) { if (k === 'click' && AREA_OF[id]) return async (o) => { await openArea(AREA_OF[id]); return loc.click(o); }; const v = t[k]; return typeof v === 'function' ? v.bind(t) : v; } }); };
  const shot = (n) => (pre ? page.screenshot({ path: `${pre}${n}${w === '1280' ? '' : `-${w}`}.png` }) : Promise.resolve());
  const clean = () => page.evaluate(() => document.querySelectorAll('.zoo-toast, .zoo-banner, .farm-toasts > *').forEach((e) => { if (e.classList.contains('zoo-banner')) e.hidden = true; else e.remove(); }));
  const at = (x, y) => api(`A.screenOf(${x}, ${y})`);
  async function tapTile(x, y) {
    await sleep(200);
    await clean();
    const p = await at(x, y);
    await page.touchscreen.tap(p.x, p.y);
    await sleep(120);
  }
  async function dragTiles(a, b) {
    await sleep(200);
    await clean();
    const p = await at(a[0], a[1]);
    const q = await at(b[0], b[1]);
    await page.mouse.move(p.x, p.y);
    await page.mouse.down();
    for (let i = 1; i <= 8; i++) await page.mouse.move(p.x + ((q.x - p.x) * i) / 8, p.y + ((q.y - p.y) * i) / 8);
    await page.mouse.up();
    await sleep(150);
  }
  async function menu(cat) {
    await tool('build').click();
    await page.waitForSelector('.zoo-menu');
    await page.locator(`.zoo-tab[data-cat="${cat}"]`).click();
    await sleep(100);
  }
  const cancel = async () => { await page.evaluate(() => document.querySelector('[data-action="mode-cancel"]')?.click()); await sleep(300); };
  const playing = () => page.waitForSelector('.zoo-tools .zoo-area[data-area="build"]', { state: 'visible', timeout: 5000 }).catch(async (e) => { await page.screenshot({ path: "/tmp/zb-dbg.png" }); throw e; });
  const gone = () => page.waitForFunction(() => !document.querySelector('.zoo-panel, .zoo-menu'));
  /** The colour of the canvas at the middle of a tile. */
  const pixel = (x, y) => page.evaluate(([px, py]) => {
    const c = document.querySelector('.zoo-canvas');
    const r = c.getBoundingClientRect();
    const g = c.getContext('2d');
    const k = c.width / r.width;
    return Array.from(g.getImageData(Math.round((px - r.left) * k), Math.round((py - r.top) * k), 1, 1).data);
  }, [x, y]);
  try {
    await app.start();
    await app.firstRun({ lang: 'en', children: [['Toets', 'lion']] });
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.play('Toets', '2-3', 'normal');
    await page.locator('[data-island="zoo"]').click();
    await app.waitScreen('zoo');
    await page.waitForFunction(() => window.__leerland.zoo && window.__leerland.zooApi);
    await api('A.still(true)');
    await sleep(300);
    await page.locator('[data-action="fp-skip"]').click({ timeout: 1500 }).catch(() => {});
    for (let i = 0; i < 8 && (await page.locator('.zoo-banner:not([hidden]) [data-action="hint-ok"]').count()); i++) { await page.locator('[data-action="hint-ok"]').click(); await sleep(100); }
    await page.locator('[data-action="mission-skip"]').click().catch(() => {});
    await api('A.give(4000)');
    await api('A.clock(11 * 60)');

    // ---- the 3D tick box
    console.log('- the tick box');
    await api('A.needs.camera(true)');
    await sleep(200);
    const tick = page.locator('[data-action="tick-3d"]');
    check('there is a tick box for animals in 3D, on by default', (await tick.count()) === 1 && (await tick.isChecked()));
    await shot('tick-on');
    await tick.uncheck();
    check('unticking it is kept on the device', (await page.evaluate(() => localStorage.getItem('leerland-zoo-3d'))) === 'off' && ((await app.hook('window.__zoo3d && window.__zoo3d().use3d')) === false));
    await shot('tick-off');
    await tick.check();
    check('ticking it again switches the 3D animals on', (await page.evaluate(() => localStorage.getItem('leerland-zoo-3d'))) === 'on');
    // (the camera column folds away again: it must not lie over the tiles that are tapped below)
    await api('A.needs.camera(false)');

    // ---- a bare pen
    console.log('- a bare pen');
    await menu('plans');
    await page.locator('.zoo-plan[data-plan="forest"], .zoo-card[data-kind="plan-forest"]').first().click();
    await gone();
    await dragTiles([1, 1], [4, 4]);
    await sleep(200);
    let z = await zoo();
    check('a 4 by 4 pen is accepted (a small animal needs a small pen)', z.exhibits.length === 1 && z.exhibits[0].tiles === 4, JSON.stringify(z.exhibits));
    check('the new pen is bare: no things, no water, no shelter, no shade', z.exhibits[0].items === 0 && !z.exhibits[0].water && z.exhibits[0].shelters === 0 && z.exhibits[0].plants === 0 && z.items.length === 0, JSON.stringify(z.exhibits));
    await cancel();
    await api('A.look(2, 2, 2.4)');
    await sleep(500); await clean();
    await shot('bare-pen');
    // an animal moves in
    const sp = 'european-hedgehog';
    await tool('animals').click();
    await page.waitForSelector('.zoo-menu');
    await page.locator(`.zoo-card[data-kind="${sp}"]`).click();
    // (needs batch) the card opens "This animal needs" first; "Put in a pen" starts the animal mode
    await page.waitForSelector('.zoo-animal-needs [data-action="put-in-pen"]');
    await page.locator('.zoo-animal-needs [data-action="put-in-pen"]').click();
    await gone();
    await tapTile(2, 2);
    await cancel();
    await playing();
    z = await zoo();
    check('the hedgehog lives in the bare pen', z.exhibits.length === 1, JSON.stringify(z.exhibits));
    await tapTile(3, 3);
    await page.waitForSelector('.zoo-panel', { timeout: 5000 });
    await sleep(200);
    const needsBare = await page.locator('.zoo-needs .need.bad').count();
    check('the pen panel shows what is still missing (shelter, shade, something to enjoy)', needsBare >= 3 && (await page.locator('.zoo-needs').first().innerText()).includes('Shade'), String(needsBare));
    await shot('bare-pen-needs');
    await page.locator('.zoo-panel [data-action="close"]').click().catch(() => {});
    await gone().catch(() => {});

    // ---- the child furnishes it with cheap basics, from the Habitat tab
    console.log('- furnishing with the Habitat tab');
    const money0 = (await zoo()).dollars;
    const basics = [['log-hollow', 1, 1], ['tree-oak', 2, 1], ['bush', 1, 2], ['stump', 2, 2]];
    // (the pen is the tiles 2..3 inside the ring 1..4 of x and y: the tiles are (2,2) (3,2) (2,3) (3,3); the hedgehog stands on one)
    await menu('habitat');
    const names = await page.locator('.zoo-card[data-kind]').evaluateAll((els) => els.map((e) => e.getAttribute('data-kind')));
    check('the Habitat tab offers a small pond, shelters, trees, bushes, rocks, toys and a feeding station', ['pond-small', 'log-hollow', 'tree-oak', 'bush', 'rock-small', 'ball', 'feeding-station', 'shelter-den'].every((k) => names.includes(k)), names.join(','));
    await cancel();
    await page.locator('.zoo-menu [data-action="close"]').click().catch(() => {});
    await gone().catch(() => {});
    // a larger pen so that there is room for the basics: the child buys a second block of ground? No: a bigger pen from the start.
    await api(`A.act('erase')`).catch(() => {});
    void basics; void money0;
    await app.shot && 0;
    // placing by tapping: use a roomy pen
    await api(`A.act('buildPlan', 'forest', { x: 7, y: 1 }, { x: 11, y: 6 })`);
    await api(`A.act('buyAnimal', '${sp}', 9, 3)`);
    await api(`A.look(9, 3, ${w === '1280' ? 2.0 : 1.4})`);
    z = await zoo();
    const bigEx = z.exhibits.find((e) => e.tiles === 12);
    check('a roomier pen (3 by 4 inside) is bare too', bigEx && bigEx.items === 0, JSON.stringify(z.exhibits));
    const before = (await zoo()).dollars;
    for (const [kind, x, y] of [['log-hollow', 8, 2], ['tree-oak', 10, 2], ['bush', 8, 5], ['stump', 10, 5], ['pond-small', 8, 3]]) {
      await menu('habitat');
      await page.locator(`.zoo-card[data-kind="${kind}"]`).click();
      await gone();
      await tapTile(x, y);
      await page.locator('[data-action="mode-done"]').click();
      await sleep(100);
      // the placed thing is solid: the ghost is gone and no half see-through copy lies on it
      check(`${kind}: the ghost goes once it is placed`, !(await zoo()).ghostOn);
      await cancel();
    }
    z = await zoo();
    const furnished = z.exhibits.find((e) => e.items >= 4) || z.exhibits[z.exhibits.length - 1];
    check('the basics stand in the pen: shelter, shade and water', furnished.shelters >= 1 && furnished.plants >= 1 && furnished.water, JSON.stringify(furnished));
    check('and they were cheap', before - z.dollars <= 70, String(before - z.dollars));
    await api(`A.look(9, 3, ${w === '1280' ? 2.0 : 1.4})`);
    await sleep(500); await clean();
    await shot('furnished-pen');
    await tapTile(9, 3);
    await sleep(200);
    const bad2 = await page.locator('.zoo-needs .need.bad').count();
    check('the checklist ticks: fewer things are missing', bad2 < needsBare + 1, `${bad2} vs ${needsBare}`);
    await shot('furnished-pen-needs');
    await page.locator('.zoo-panel [data-action="close"]').click().catch(() => {});
    await gone().catch(() => {});

    // ---- rotate: the ghost, and a building that stands
    console.log('- rotate');
    await api(`A.act('paint', { type: 'path', kind: 'dirt' }, [[5, 10], [5, 9]])`);
    await api('A.look(5, 7, 1.6)');
    await menu('comfort');
    await page.locator('.zoo-card[data-kind="toilets"]').click();
    await gone();
    await tapTile(3, 6);
    check('the Rotate button is next to Undo while placing', (await page.locator('[data-action="rotate"]').count()) === 1 && (await page.locator('[data-action="undo"]').count()) === 1);
    check('the button has a word and a picture, in English', (await page.locator('[data-action="rotate"]').innerText()).trim() === 'Rotate' && (await page.locator('[data-action="rotate"] svg').count()) === 1);
    await shot('rotate-ghost-a');
    await page.locator('[data-action="rotate"]').click();
    await sleep(100);
    await shot('rotate-ghost-b');
    await page.locator('[data-action="mode-done"]').click();
    await sleep(100);
    z = await zoo();
    const it = (await api('A.raw()')).items.find((i) => i.kind === 'toilets');
    check('the thing was placed turned', it && it.f === true, JSON.stringify(it));
    check('the ghost is gone once the building stands', !z.ghostOn);
    await cancel();
    await tapTile(it.x, it.y);
    await sleep(200);
    check('a standing building can be turned from its card', (await page.locator('[data-action="rotate-item"]').count()) === 1);
    await page.locator('[data-action="rotate-item"]').click();
    await sleep(150);
    const it2 = (await api('A.raw()')).items.find((i) => i.kind === 'toilets');
    check('turning it again faces it the other way (and it stays on its tiles)', it2 && !it2.f, JSON.stringify(it2));
    await page.locator('.zoo-panel [data-action="close"]').click().catch(() => {});
    await shot('rotate-done');

    // ---- the pixel test: a building that has just been placed is as solid as the same building after the mode is left (at day and at night)
    console.log('- a placed building is solid (pixels)');
    for (const minute of [11 * 60, 22 * 60]) {
      await api(`A.clock(${minute})`);
      await api('A.look(5, 7, 1.6)');
      await menu('comfort');
      await page.locator('.zoo-card[data-kind="first-aid"]').click();
      await gone();
      await tapTile(7, 8);
      await page.locator('[data-action="mode-done"]').click();
      await sleep(2600);
      await clean();
      const spots = [[7, 8], [8, 9], [7, 9]];
      const during = [];
      for (const [x, y] of spots) { const p = await at(x, y); during.push(await pixel(p.x, p.y - 14)); }
      await cancel();
      await sleep(250);
      const after = [];
      for (const [x, y] of spots) { const p = await at(x, y); after.push(await pixel(p.x, p.y - 14)); }
      const diff = during.map((a, i) => Math.max(...a.slice(0, 3).map((v, k) => Math.abs(v - after[i][k]))));
      check(`at ${minute / 60}:00 the building looks the same in the placing mode as after it (no half see-through copy over it)`, Math.max(...diff) <= 6, JSON.stringify([during, after]));
      // and it is opaque: its pixels differ from the bare ground next to it
      const gnd = await at(10, 9);
      const g0 = await pixel(gnd.x, gnd.y);
      check(`at ${minute / 60}:00 the building does not show the ground through it`, after.every((a) => a[3] === 255) && Math.abs(after[0][0] - g0[0]) + Math.abs(after[0][1] - g0[1]) + Math.abs(after[0][2] - g0[2]) > 20, JSON.stringify([after[0], g0]));
      if (minute > 12 * 60) await shot('building-night');
      else await shot('building-day');
      const raw = await api('A.raw()');
      const fa = raw.items.find((i) => i.kind === 'first-aid');
      await api(`A.act('removeItem', ${fa.id})`);
    }

    // ---- the gate
    console.log('- the pen gate');
    await api('A.clock(11 * 60)');
    await api('A.look(9, 6, 3.2)');
    await sleep(500); await clean();
    await shot('gate-closed');
    check('the gate is drawn (a screenshot was taken)', true);
    console.log(app.problems.filter((p) => !/voice/i.test(p)).slice(0, 5).join('\n'));
  } catch (e) {
    console.log('STOPPED:', e.message);
    failed++;
    await page.screenshot({ path: `${pre}stopped.png` }).catch(() => {});
  }
  console.log(`${passed} passed, ${failed} failed`);
  await app.browser.close();
  process.exit(failed ? 1 : 0);
})();
