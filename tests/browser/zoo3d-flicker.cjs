// Measures the 3D/2D flicker: once an animal has been drawn in 3D it must never be drawn as the flat 2D sprite again
// (while animals walk, the camera moves and zooms). node tests/browser/zoo3d-flicker.cjs [width height]
// Needs the built site served (LEERLAND_URL). Reads window.__zoo3d().flips (counted by src/zoo/3d/hook.ts).
const { open } = require('./lib.cjs');
const fs = require('fs');
const [w = '1280', h = '800'] = process.argv.slice(2);
(async () => {
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots: null });
  const { page } = app;
  const sleep = (ms) => page.waitForTimeout(ms);
  const api = (expr) => page.evaluate(`(() => { const A = window.__leerland.zooApi; return ${expr}; })()`);
  const z3 = () => page.evaluate(() => window.__zoo3d());
  let pass = 0, fail = 0;
  const check = (name, ok, extra) => { ok ? pass++ : fail++; console.log(`${ok ? '  ok' : '  NOT OK'}: ${name}${extra ? ' (' + extra + ')' : ''}`); };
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
    await page.evaluate(fs.readFileSync(`${__dirname}/zoo3d-build.js`, 'utf8'));
    await api('A.clock(11 * 60)');
    check('3D is on by default', (await z3()).use3d === true);
    // walk about: pan and zoom over the pens while the animals move
    const views = [[13, 2, 2.0], [24, 2, 1.8], [13, 2, 1.0], [35, 2, 1.8], [13, 2, 2.4], [24, 2, 0.8], [13, 2, 2.0]];
    for (const [x, y, zm] of views) {
      await api(`A.camera(${x}, ${y}, ${zm})`);
      for (let i = 0; i < 6; i++) await sleep(1500);
    }
    const r = await z3();
    console.log('flips', JSON.stringify(r.flips));
    check('animals were shown in 3D', r.flips.shown3d > 0, String(r.flips.shown3d));
    check('no animal went back to the 2D sprite after it was 3D', r.flips.n === 0, `${r.flips.n} flips ${JSON.stringify(r.flips.first)}`);
    // the tick box switches it off and on (and it is remembered)
    await page.evaluate(() => document.querySelector('[data-action="tick-3d"]').click());
    await sleep(500);
    check('ticking off turns 3D off', (await z3()).use3d === false && (await page.evaluate(() => localStorage.getItem('leerland-zoo-3d'))) === 'off');
    await page.evaluate(() => document.querySelector('[data-action="tick-3d"]').click());
    await sleep(500);
    check('ticking on turns 3D on', (await z3()).use3d === true);
  } catch (e) {
    fail++;
    console.log('STOPPED:', e.message);
  }
  console.log(app.problems.filter((p) => !/voice/i.test(p)).slice(0, 10).join('\n'));
  console.log(`${pass} passed, ${fail} failed`);
  await app.browser.close();
  process.exit(fail ? 1 : 0);
})();
