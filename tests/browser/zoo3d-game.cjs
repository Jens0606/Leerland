// In-game pictures of the 3D animals (to LOOK at): node tests/browser/zoo3d-game.cjs [width height]
// Needs the built site served (LEERLAND_URL); DSF=2 for a retina picture. Pictures go to $SHOTS (default /tmp/zoo3d-game).
const fs = require('fs');
const { open } = require('./lib.cjs');
const [w = '1280', h = '800'] = process.argv.slice(2);
const dir = process.env.SHOTS || '/tmp/zoo3d-game';
fs.mkdirSync(dir, { recursive: true });
(async () => {
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots: null });
  const { page } = app;
  const sleep = (ms) => page.waitForTimeout(ms);
  const api = (expr) => page.evaluate(`(() => { const A = window.__leerland.zooApi; return ${expr}; })()`);
  try {
    await app.start();
    await app.firstRun({ lang: 'af', children: [['Toets', 'lion']] });
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.play('Toets', '2-3', 'normal');
    await page.locator('[data-island="zoo"]').click();
    await app.waitScreen('zoo');
    await page.waitForFunction(() => window.__leerland.zoo && window.__leerland.zooApi);
    await sleep(400);
    await page.locator('[data-action="fp-skip"]').click({ timeout: 1500 }).catch(() => {});
    for (let i = 0; i < 8 && (await page.locator('.zoo-banner:not([hidden]) [data-action="hint-ok"]').count()); i++) { await page.locator('[data-action="hint-ok"]').click(); await sleep(100); }
    await page.evaluate(() => { const A = window.__leerland.zooApi; const r = A.raw(); r.dollars = 9000000; r.bestStars = 5; r.stars = 5; A.load(r); });
    for (let bx = -1; bx <= 9; bx++) for (const by of [-1, 0]) await api(`A.act('buyLand', ${bx}, ${by})`);
    const res = await page.evaluate(fs.readFileSync(`${__dirname}/zoo3d-build.js`, 'utf8'));
    console.log('build:', JSON.stringify(res).slice(0, 900));
    await api('A.still(true)');
    try { await api('A.step(30)'); } catch (e) { console.log('step skipped:', String(e).slice(0, 60)); }
    await api('A.clock(11 * 60)');
    const views = JSON.parse(process.env.ZOO_VIEWS || '[["lions",13,2,2.0],["elephants",24,2,1.8],["giraffes",35,2,1.8],["hippos",46,2,1.8],["flamingos",57,2,2.0],["penguins",68,2,2.0]]');
    let n = 0;
    for (const [name, x, y, z] of views) {
      await api(`A.camera(${x}, ${y}, ${z})`);
      const waitMs = Number(process.env.WAIT || 4000);
      // wait until every sprite in view is a finished 3D one: nothing queued and no new render for a few polls
      const t0 = Date.now();
      let calm = 0, lastR = -1;
      await sleep(3000);
      while (Date.now() - t0 < waitMs && calm < 3) {
        await sleep(2500);
        const z = await page.evaluate(() => window.__zoo3d && window.__zoo3d());
        const r = z && z.perf ? z.perf.renders : 0;
        calm = z && z.info.queued === 0 && r === lastR ? calm + 1 : 0;
        lastR = r;
      }
      await sleep(1500);
      await page.evaluate(() => document.querySelectorAll('.zoo-toast, .zoo-banner').forEach((e) => e.remove()));
      n++;
      await page.screenshot({ path: `${dir}/${w}-${String(n).padStart(2, '0')}-${name}.png` });
      console.log(name, JSON.stringify(await page.evaluate(() => window.__zoo3d && window.__zoo3d())));
    }
  } catch (e) {
    console.log('STOPPED:', e.message);
    await page.screenshot({ path: `${dir}/stopped.png` }).catch(() => {});
  }
  console.log(app.problems.filter((p) => !/voice/i.test(p)).slice(0, 10).join('\n'));
  await app.browser.close();
})();
