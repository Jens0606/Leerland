// Long tasks and frame times on the busiest screens, with the CPU slowed down:  node tests/browser/perf-runtime.cjs [width height] [cpu=4]
const { open } = require('./lib.cjs');
const [w = '1280', h = '800', cpu = '4'] = process.argv.slice(2);
(async () => {
  const app = await open({ width: Number(w), height: Number(h), touch: false });
  const { page, context } = app;
  await page.addInitScript(() => {
    window.__lt = [];
    new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lt.push(Math.round(e.duration)); }).observe({ type: 'longtask' });
    window.__frames = [];
    let last = 0; const f = (t) => { if (last) window.__frames.push(t - last); last = t; requestAnimationFrame(f); }; requestAnimationFrame(f);
  });
  await app.start();
  await app.firstRun();
  await page.evaluate(() => { location.hash = '#/profiles'; });
  await app.waitScreen('profiles');
  await app.play('Toets', '4-5', 'normal');
  const cdp = await context.newCDPSession(page);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: Number(cpu) });
  const rows = [];
  const probe = async (name, fn) => {
    await page.evaluate(() => { window.__lt.length = 0; window.__frames.length = 0; });
    const t0 = Date.now();
    try { await fn(); } catch (e) { rows.push(`${name}: FAILED ${String(e.message).split('\n')[0]}`); return; }
    await page.waitForTimeout(300);
    const r = await page.evaluate(() => ({ lt: window.__lt.slice(), fr: window.__frames.slice() }));
    const fr = r.fr.filter((x) => x < 2000).sort((a, b) => a - b);
    const p95 = fr.length ? Math.round(fr[Math.floor(fr.length * 0.95)]) : 0;
    rows.push(`${name.padEnd(34)} ${String(Date.now() - t0).padStart(5)} ms | long tasks ${r.lt.length}, total ${r.lt.reduce((a, b) => a + b, 0)} ms, worst ${Math.max(0, ...r.lt)} ms | frames ${fr.length}, p95 ${p95} ms, >50ms ${fr.filter((x) => x > 50).length}`);
  };
  const go = async (hash) => { await page.evaluate((x) => { location.hash = x; }, hash); await page.waitForTimeout(100); };
  const drag = async (box, pts) => {
    await page.mouse.move(box.x + box.width * pts[0][0], box.y + box.height * pts[0][1]);
    await page.mouse.down();
    for (const [x, y] of pts.slice(1)) await page.mouse.move(box.x + box.width * x, box.y + box.height * y, { steps: 12 });
    await page.mouse.up();
  };
  await probe('map -> island -> map', async () => { await go('/island/maths'); await app.waitScreen('island'); await go('/map'); await app.waitScreen('map'); });
  await probe('colour: picker', async () => { await go('/game/colour'); await page.waitForSelector('.colour-thumb'); });
  await probe('colour: open a page', async () => { await page.locator('.colour-thumb').first().click(); await page.waitForSelector('.colour-page canvas'); });
  const stage = () => page.locator('.easel-stage').first().boundingBox();
  await probe('colour: 6 fills', async () => { const b = await stage(); for (let i = 0; i < 6; i++) { await page.locator('.swatch').nth(i * 9).click(); await page.mouse.click(b.x + b.width * (0.25 + 0.1 * i), b.y + b.height * (0.3 + 0.07 * i)); } });
  await probe('colour: brush strokes', async () => { await page.locator('[data-tool="brush"]').first().click(); const b = await stage(); for (let i = 0; i < 4; i++) await drag(b, [[0.2, 0.2 + i * 0.1], [0.5, 0.5], [0.8, 0.2 + i * 0.1]]); });
  await probe('colour: undo x3', async () => { for (let i = 0; i < 3; i++) await page.locator('[data-action="undo"]').click(); });
  await probe('sketch: open', async () => { await go('/game/sketch'); await page.waitForSelector('.sketch-page canvas'); });
  await probe('sketch: 8 long strokes', async () => { const b = await stage(); for (let i = 0; i < 8; i++) await drag(b, [[0.1, 0.1 + i * 0.1], [0.3, 0.9 - i * 0.05], [0.6, 0.2], [0.9, 0.8 - i * 0.05]]); });
  await probe('learn (letters) open', async () => { await go('/game/learn'); await page.waitForTimeout(500); });
  await probe('chess: menu', async () => { await go('/game/chess'); await page.waitForSelector('.chess-menu'); });
  await probe('chess: learn board', async () => { await page.locator('.chess-mode.learn').click(); await page.waitForSelector('.chess-learn svg.chess-svg'); });
  await probe('word search: open', async () => { await go('/map'); await go('/game/search'); await page.waitForSelector('.ws-cell'); });
  await probe('word search: 6 drags', async () => {
    for (let i = 0; i < 6; i++) {
      const a = await page.locator('.ws-cell').nth(i).boundingBox(); const c = await page.locator('.ws-cell').nth(i + 3).boundingBox();
      await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2); await page.mouse.down(); await page.mouse.move(c.x + c.width / 2, c.y + c.height / 2, { steps: 6 }); await page.mouse.up();
    }
  });
  await probe('quiz (plus): 5 answers', async () => { await go('/map'); await go('/game/plus'); await page.waitForSelector('[data-option], .q-answers'); for (let i = 0; i < 5; i++) { await page.locator('[data-option="0"]').click().catch(() => {}); await page.waitForTimeout(900); } });
  await probe('daily screen', async () => { await go('/map'); await go('/daily'); await page.waitForTimeout(400); });
  await probe('stickers screen', async () => { await go('/map'); await go('/stickers'); await page.waitForTimeout(400); });
  console.log(`runtime at ${w}x${h}, CPU x${cpu}`);
  for (const r of rows) console.log(r);
  console.log('problems:', app.problems.slice(0, 4).join(' | ') || 'none');
  await app.browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
