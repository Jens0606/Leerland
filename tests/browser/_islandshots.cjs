// screenshots of island lists: node _islandshots.cjs <prefix> [islands...]
const { open } = require('./lib.cjs');
const prefix = process.argv[2];
const sizes = [[1280, 800], [800, 1280], [360, 740]];
const islands = process.argv.slice(3);
(async () => {
  for (const [w, h] of sizes) {
    const app = await open({ width: w, height: h, touch: true });
    const { page } = app;
    await app.start();
    await app.firstRun({});
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.play('Toets', process.env.AGE || '1', process.env.CH || 'gentle').catch(async (e) => { console.log('play', e.message); });
    for (const i of islands) {
      await page.evaluate((i) => { location.hash = `#/island/${i}`; }, i);
      await page.waitForFunction((i) => location.hash === `#/island/${i}` && document.getElementById('app').dataset.screen === 'island', i);
      await page.waitForTimeout(500);
      const m = await page.evaluate(() => {
        const cs = [...document.querySelectorAll('.game-card')].filter((c) => !c.hidden);
        const vis = cs.filter((c) => { const r = c.getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight + 2; });
        const mn = Math.min(...cs.map((c) => Math.min(c.getBoundingClientRect().width, c.getBoundingClientRect().height)));
        return { total: cs.length, aboveFold: vis.length, minDim: Math.round(mn), wide: document.documentElement.scrollWidth - innerWidth, header: Math.round(document.querySelector('.topbar').getBoundingClientRect().height) };
      });
      console.log(w + 'x' + h, i, JSON.stringify(m));
      await page.screenshot({ path: `/tmp/island-shots/${prefix}-${w}x${h}-${i}.png` });
    }
    await app.browser.close();
  }
})();
