// The real 3D mesh animals (lion and zebra, GLB files from Meshy) in a savanna pen, in a real browser:
//   node tests/browser/zoo-lion.cjs [width height]     (SHOTS=/tmp/lion- gives pictures <SHOTS><name>-<width>.png)
// Checks: the file loads lazily and the mesh pictures are what the zoo draws, no console errors, the 2D tick box works,
// the flip view, baby and old animals, the animal card, and the time a frame takes with several lions.
const { open } = require('./lib.cjs');

const [w = '1280', h = '800'] = process.argv.slice(2);
let failed = 0;
function check(what, ok, detail = '') {
  if (!ok) { failed++; console.log(`  NOT OK: ${what}${detail ? ` (${detail})` : ''}`); }
}
(async () => {
  const app = await open({ width: Number(w), height: Number(h), touch: true });
  const { page } = app;
  page.setDefaultTimeout(30000);
  const sleep = (ms) => page.waitForTimeout(ms);
  const pre = process.env.SHOTS || '';
  const clear = () => page.evaluate(() => document.querySelectorAll('.zoo-toast, .zoo-banner, .farm-toasts > *').forEach((e) => e.remove()));
  const shot = async (n) => { if (!pre) return; await clear(); await sleep(150); await page.screenshot({ path: `${pre}${n}-${w}.png` }); };
  const api = (expr) => page.evaluate(`(() => { const A = window.__leerland.zooApi; return ${expr}; })()`);
  const z3 = () => page.evaluate(() => window.__zoo3d());
  const jsClick = async (sel) => { await page.waitForSelector(sel, { state: 'attached' }); await page.evaluate((q) => document.querySelector(q).click(), sel); };
  /** Waits until the mesh has drawn pictures (the zoo asks for them as the animals are on the screen). */
  const meshReady = async () => { for (let i = 0; i < 80; i++) { const z = await z3(); if (z.perf && z.perf.mesh >= 12) return z; await sleep(500); } return z3(); };
  try {
    await app.start();
    await app.firstRun({ lang: 'en', children: [['Toets', 'lion']] });
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.play('Toets', '2-3', 'normal');
    check('nothing loads the lion before the zoo is open', (await page.evaluate(() => performance.getEntriesByType('resource').filter((r) => /\.glb/.test(r.name)).length)) === 0);
    await jsClick('[data-island="zoo"]');
    await app.waitScreen('zoo');
    await page.waitForFunction(() => window.__leerland.zoo && window.__leerland.zooApi);
    await sleep(400);
    await page.locator('[data-action="fp-skip"]').click({ timeout: 1500 }).catch(() => {});
    for (let i = 0; i < 8 && (await page.locator('.zoo-banner:not([hidden]) [data-action="hint-ok"]').count()); i++) { await page.locator('[data-action="hint-ok"]').click(); await sleep(100); }
    check('an empty zoo has not fetched any model', (await page.evaluate(() => performance.getEntriesByType('resource').filter((r) => /\.glb/.test(r.name)).length)) === 0);
    await page.evaluate(() => {
      const A = window.__leerland.zooApi;
      const q = A.raw();
      q.dollars = 90000; q.bestStars = 5; q.stars = 5; q.firstPen = 'done'; q.noMissions = true; q.band = '2-3';
      A.load(q);
      A.act('buildPlan', 'savanna', { x: 1, y: 1 }, { x: 10, y: 6 });
      A.act('paint', { type: 'path', kind: 'stone' }, [[5, 7]]);
      for (const [k, x, y] of [['log-hollow', 2, 2], ['pond-small', 7, 2], ['tree-acacia', 4, 2], ['scratch-post', 2, 5], ['food-trough', 7, 5]]) A.act('place', k, x, y);
      let n = 0;
      for (let y = 3; y <= 5 && n < 4; y++) for (let x = 3; x <= 9 && n < 4; x++) if (A.act('buyAnimal', n < 3 ? 'african-lion' : 'plains-zebra', x, y).ok) n++;
    });
    const z0 = await api('A.raw()');
    const lions = z0.animals.filter((a) => a.sp === 'african-lion');
    const zebras = z0.animals.filter((a) => a.sp === 'plains-zebra');
    check('the pen has lions and a zebra', lions.length >= 2 && zebras.length >= 1, `${lions.length} ${zebras.length}`);
    await api('A.still(true)');
    await api('A.clock(10 * 60)');
    await api('A.camera(5.5, 3.5, 2.2)');
    const z = await meshReady();
    check('3D is on and ready', z.status === 'ready' && z.use3d, JSON.stringify(z.status));
    check('both model files loaded', z.meshes && z.meshes['african-lion'] === 'ready' && z.meshes['plains-zebra'] === 'ready', JSON.stringify(z.meshes));
    check('mesh pictures were drawn (cache filled from the models)', z.perf && z.perf.mesh >= 12 && z.perf.failed === 0, JSON.stringify(z.perf));
    await sleep(1500);
    await shot('pen');
    // the animals show as 3D (none went back to the flat art)
    check('no animal flickered back to the flat art', (await z3()).flips.n === 0, JSON.stringify((await z3()).flips.first));
    await api('A.look(4, 3, 3)');
    await sleep(5000);
    await shot('zoom');
    await api('A.look(5.5, 3.5, 1)');
    // the card portrait
    await api(`A.b3.card(${lions[0].id})`);
    await page.waitForSelector('.zoo-animal');
    await sleep(1500);
    // (the little picture on the card is the flat art the first time and the model's picture once it is ready)
    await page.evaluate(() => document.querySelectorAll('.zoo-panel [data-action="close"]').forEach((b) => b.click()));
    await sleep(300);
    await api(`A.b3.card(${lions[0].id})`);
    await page.waitForSelector('.zoo-animal');
    await sleep(1500);
    await shot('card');
    await page.evaluate(() => document.querySelectorAll('.zoo-panel [data-action="close"]').forEach((b) => b.click()));
    await sleep(200);
    // baby and old
    await api(`A.b3.setAge(${lions[1].id}, 0)`);
    await api(`A.b3.setAge(${zebras[0].id}, 0)`);
    await api(`A.b3.setAge(${lions[2] ? lions[2].id : lions[0].id}, 55)`);
    await sleep(2500);
    await shot('baby-old');
    // flip view
    await jsClick('[data-action="flip"]');
    await sleep(2500);
    await shot('flip');
    check('flip view still draws mesh pictures without going flat', (await z3()).flips.n === 0, JSON.stringify((await z3()).flips.first));
    await jsClick('[data-action="flip"]');
    await sleep(500);
    // frame time
    const ms = await api('A.bench(30)');
    const zp = await z3();
    console.log(`frame ${ms.toFixed(1)} ms with ${lions.length} lions and ${zebras.length} zebras; mesh pictures ${zp.perf.mesh}, ${(zp.perf.meshMs / Math.max(1, zp.perf.mesh)).toFixed(0)} ms each; cache ${JSON.stringify(zp.info)}`);
    check('a frame is quick', ms < 60, `${ms.toFixed(1)} ms`);
    // 2D mode
    await page.evaluate(() => { const b = document.querySelector('[data-action="tick-3d"]'); b.checked = false; b.dispatchEvent(new Event('change', { bubbles: true })); });
    await sleep(1500);
    check('the 2D tick is saved', (await z3()).use3d === false);
    console.log(`frame with 3D off: ${(await api('A.bench(30)')).toFixed(1)} ms`);
    await shot('flat');
    const sp = await api(`A.screenOfAnimal(${lions[0].id})`);
    const px = await page.screenshot({ clip: { x: Math.max(0, sp.x - 60), y: Math.max(0, sp.y - 90), width: 120, height: 110 } });
    check('the flat lion is drawn', px.length > 3000, String(px.length));
    await page.evaluate(() => { const b = document.querySelector('[data-action="tick-3d"]'); b.checked = true; b.dispatchEvent(new Event('change', { bubbles: true })); });
    await sleep(2500);
    check('3D comes back', (await z3()).use3d === true);
    await shot('back3d');
    // a lioness: the zoo has no sexes, so every lion is the maned one (documented in docs/zoo-meshes.md)
    check('no console errors', app.problems.length === 0, app.problems.slice(0, 3).join(' | '));
  } catch (e) {
    failed++;
    console.log('  ERROR:', e.message);
    await page.screenshot({ path: '/tmp/lion-error.png' }).catch(() => {});
  }
  await app.browser.close();
  console.log(failed ? `${failed} FAILED` : 'all ok');
  process.exit(failed ? 1 : 0);
})();
