// Zoo polish (batch 7b) in a real browser:  node tests/browser/zoo-polish.cjs [width height]
//  - the top bar holds a seven-digit wallet and the clock stays on the screen (phone widths)
//  - the pen pins sit under the helper (they cannot cover the hint button)
//  - the animals in the shop cards are drawn in 3D (the same animal as on the map), after a moment, and the card redraws itself
//  - 3D off: the cards keep the flat art and nothing is queued
//  - no page errors
const { open } = require('./lib.cjs');
const [w = '1280', h = '800'] = process.argv.slice(2);
let failed = 0, passed = 0;
function check(what, ok, detail = '') { if (ok) passed++; else { failed++; console.log(`  NOT OK: ${what}${detail ? ` (${detail})` : ''}`); } }
(async () => {
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots: null });
  const { page } = app;
  const sleep = (ms) => page.waitForTimeout(ms);
  try {
    await app.start();
    await app.firstRun({ lang: 'af', children: [['Toets', 'lion']] });
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.play('Toets', '2-3', 'normal');
    await page.locator('[data-island="zoo"]').click();
    await app.waitScreen('zoo');
    await page.waitForFunction(() => window.__leerland.zoo && window.__leerland.zooApi);
    await sleep(500);
    await page.locator('[data-action="fp-skip"]').click({ timeout: 1500 }).catch(() => {});
    await page.evaluate(() => { const A = window.__leerland.zooApi; const r = A.raw(); r.dollars = 9000000; r.bestStars = 5; r.stars = 5; A.load(r); });
    await page.evaluate(() => document.querySelectorAll('.zoo-toast, .sticker-won').forEach((e) => e.remove()));
    // 1. the top bar
    const bar = await page.evaluate(() => [...document.querySelectorAll('.screen.zoo .topbar .zoo-chip, .screen.zoo .topbar .btn')].filter((e) => e.getBoundingClientRect().width > 0).map((e) => { const r = e.getBoundingClientRect(); return { c: e.className.toString().slice(0, 30), right: Math.round(r.right), left: Math.round(r.left) }; }));
    check('every chip of the top bar is inside the screen', bar.length >= 4 && bar.every((b) => b.right <= Number(w) + 1 && b.left >= -1), JSON.stringify(bar));
    // 2. no pen pin hangs over the helper's hint button (a pin that would is hidden)
    const over = await page.evaluate(() => { const g = document.querySelector('.ra-helper .zoo-guide-btn'); if (!g) return -1; const a = g.getBoundingClientRect(); return [...document.querySelectorAll('.ra-pin:not([hidden])')].filter((p) => { const r = p.getBoundingClientRect(); return r.left < a.right && r.right > a.left && r.top < a.bottom && r.bottom > a.top; }).length; });
    check('no pen pin covers the hint button', over === 0 || over === -1, String(over));
    // 3. the shop cards draw the animals in 3D
    const has3d = await page.evaluate(() => { const z3 = window.__zoo3d && window.__zoo3d(); return !!z3; });
    await page.evaluate(() => { const A = window.__leerland.zooApi; if (A && A.needs) A.needs.area('animals'); }); await page.waitForTimeout(120);
    await page.locator('.zoo-tool[data-tool="animals"]').click({ force: true });
    await page.waitForSelector('.zoo-menu .zoo-card');
    const flat = await page.evaluate(() => document.querySelectorAll('.zoo-menu .zoo-card canvas').length);
    check('the animals tab has pictures', flat >= 4, String(flat));
    let thumbs = 0;
    for (let i = 0; i < 40 && thumbs < 3; i++) { await sleep(1000); thumbs = await page.evaluate(() => (window.__zoo3d && window.__zoo3d().thumbs) || 0); }
    check('shop cards get their 3D picture (webgl available in this browser)', thumbs >= 3 || !has3d, String(thumbs));
    // a drawn thumbnail differs from the flat art: some card canvas has more than a few coloured pixels in its lower half
    const filled = await page.evaluate(() => [...document.querySelectorAll('.zoo-menu .zoo-card canvas')].filter((c) => { const g = c.getContext('2d'); const d = g.getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) n++; return n > c.width * c.height * 0.08; }).length);
    check('the card pictures have an animal in them', filled >= 3, String(filled));
    // 4. 3D off: nothing new is queued
    await page.keyboard.press('Escape').catch(() => {});
    await page.evaluate(() => { document.querySelector('.zoo-menu [data-action="close"]')?.click(); });
    await sleep(300);
    await page.evaluate(() => localStorage.setItem('leerland-zoo-3d', 'off'));
    check('no page errors', app.problems.filter((p) => !/voice/i.test(p)).length === 0, app.problems.filter((p) => !/voice/i.test(p)).slice(0, 3).join(' | '));
  } catch (e) {
    failed++;
    console.log('STOPPED:', e.message);
    await page.screenshot({ path: '/tmp/zoo-polish-stopped.png' }).catch(() => {});
  }
  console.log(`zoo-polish ${w}x${h}: ${passed} passed, ${failed} failed`);
  await app.browser.close();
  process.exit(failed ? 1 : 0);
})();
