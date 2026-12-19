// Screenshots of the colouring page, free drawing and learn-to-draw:  node scripts/complexity/shots.cjs <outdir> [page-id]
// (needs the preview server: LEERLAND_URL=http://localhost:4291/Leerland/)
const { open } = require('../../tests/browser/lib.cjs');
const out = process.argv[2] || '/tmp/draw-shots';
const pageId = process.argv[3] || 'reef-turtle-coral';
(async () => {
  for (const [w, h] of [[1280, 800], [360, 740]]) {
    const app = await open({ width: w, height: h, touch: true, shots: out });
    const { page } = app;
    const { toProfiles, sleep } = require('../../tests/browser/kit.cjs')(app, () => {});
    await app.start();
    await app.firstRun({ lang: 'en', children: [['Toets', 'lion']] });
    await toProfiles();
    await app.play('Toets', '2-3', 'normal');
    const go = async (hash, kind) => {
      await page.evaluate((x) => { location.hash = x; }, hash);
      await page.waitForFunction((k) => window.__leerland.draw && window.__leerland.draw.kind === k, kind, { timeout: 20000 });
      await sleep(500);
    };
    await go(`#/game/colour/${pageId}`, 'colour');
    // colour a few areas so the shot shows something
    const box = await page.locator('.easel-stage').first().boundingBox();
    const cols = ['#e53935', '#fdd835', '#4fb3f0', '#2e9e4f'];
    for (let i = 0; i < 4; i++) {
      await page.locator(`.swatch[data-swatch="${cols[i]}"]`).click();
      await page.mouse.click(box.x + box.width * (0.35 + 0.1 * i), box.y + box.height * (0.45 + 0.03 * i));
    }
    await page.screenshot({ path: `${out}/colour-${w}x${h}.png` });
    await page.locator('[data-action="menu"]').click();
    await page.screenshot({ path: `${out}/colour-menu-${w}x${h}.png` });
    await page.locator('[data-action="menu"]').click();
    await page.locator('[data-action="own-colour"]').click();
    await page.screenshot({ path: `${out}/colour-wheel-${w}x${h}.png` });
    await go('#/game/sketch', 'sketch');
    await page.screenshot({ path: `${out}/sketch-${w}x${h}.png` });
    await go('#/game/learn/cat', 'learn');
    await page.screenshot({ path: `${out}/learn-${w}x${h}.png` });
    await app.browser.close();
  }
})();
