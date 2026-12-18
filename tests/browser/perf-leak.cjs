// Leak and long-task check: enters and leaves screens many times and watches the heap, the DOM,
// listeners, timers and audio nodes.  node tests/browser/perf-leak.cjs [width height] [rounds=30]
const { open } = require('./lib.cjs');
const [w = '1280', h = '800', rounds = '30'] = process.argv.slice(2);

(async () => {
  const app = await open({ width: Number(w), height: Number(h) });
  const { page, context } = app;
  // count live listeners (window, document) and timers, and long tasks
  await page.addInitScript(() => {
    const L = (window.__live = { ev: new Map(), intervals: new Set(), timeouts: 0, raf: new Set(), lt: [] });
    for (const T of [window, document]) {
      const add = T.addEventListener.bind(T), rem = T.removeEventListener.bind(T);
      const tag = T === window ? 'w' : 'd';
      const key = (t, fn, o) => `${tag}:${t}:${typeof fn === 'function' ? fn.toString().length : 'obj'}:${o && o.capture ? 1 : 0}`;
      const seen = new WeakMap();
      T.addEventListener = (t, fn, o) => {
        let m = seen.get(fn); if (!m) seen.set(fn, (m = new Set()));
        const k = key(t, fn, o);
        if (!m.has(k)) { m.add(k); L.ev.set(k, (L.ev.get(k) || 0) + 1); }
        return add(t, fn, o);
      };
      T.removeEventListener = (t, fn, o) => {
        const m = seen.get(fn); const k = key(t, fn, o);
        if (m && m.has(k)) { m.delete(k); L.ev.set(k, L.ev.get(k) - 1); }
        return rem(t, fn, o);
      };
    }
    const si = window.setInterval.bind(window), ci = window.clearInterval.bind(window);
    window.setInterval = (f, ms, ...a) => { const id = si(f, ms, ...a); L.intervals.add(id); return id; };
    window.clearInterval = (id) => { L.intervals.delete(id); return ci(id); };
    const ra = window.requestAnimationFrame.bind(window), ca = window.cancelAnimationFrame.bind(window);
    window.requestAnimationFrame = (f) => { const id = ra((t) => { L.raf.delete(id); f(t); }); L.raf.add(id); return id; };
    window.cancelAnimationFrame = (id) => { L.raf.delete(id); return ca(id); };
    try { new PerformanceObserver((l) => { for (const e of l.getEntries()) L.lt.push(Math.round(e.duration)); }).observe({ type: 'longtask' }); } catch {}
  });
  await app.start();
  await app.firstRun();
  await page.locator('.topbar .back').click(); await app.waitScreen('profiles'); await app.play('Toets', '4-5', 'normal');
  const cdp = await context.newCDPSession(page);
  await cdp.send('HeapProfiler.enable');
  const snap = async (label) => {
    await cdp.send('HeapProfiler.collectGarbage');
    await cdp.send('HeapProfiler.collectGarbage');
    const c = await cdp.send('Memory.getDOMCounters');
    const heap = (await cdp.send('Runtime.getHeapUsage')).usedSize / 1048576;
    const live = await page.evaluate(() => ({ ev: [...window.__live.ev.values()].reduce((a, b) => a + b, 0), iv: window.__live.intervals.size, raf: window.__live.raf.size, lt: window.__live.lt.slice() }));
    return { label, heap: +heap.toFixed(1), nodes: c.nodes, listeners: c.jsEventListeners, docs: c.documents, ...live };
  };
  const screens = await app.hook('L.games("4-5").slice(0, 200)');
  const go = async (hash) => { await page.evaluate((x) => { location.hash = x; }, hash); await page.waitForTimeout(160); };
  // the screens: every game opened the way a child would (map, island, game, back)
  const paths = ['/map', ...screens.slice(0, Number(rounds)).map((g) => `/game/${g}`)];
  await go('/map');
  const base = await snap('start');
  console.log(JSON.stringify(base));
  const R = Number(rounds);
  const t0 = Date.now();
  for (let r = 0; r < 2; r++) {
    for (let i = 0; i < R; i++) {
      const before = await page.evaluate(() => window.__live.lt.length);
      await go(paths[(i % (paths.length - 1)) + 1]);
      await go('/map');
      const lts = await page.evaluate((b) => window.__live.lt.slice(b), before);
      if (r === 0 && lts.some((x) => x >= 100)) console.log(`  long tasks at ${paths[(i % (paths.length - 1)) + 1]}: ${lts.join(', ')} ms`);
    }
    const s = await snap(`after ${(r + 1) * R} visits`);
    console.log(JSON.stringify({ ...s, lt: s.lt.filter((x) => x >= 50).length, ltWorst: Math.max(0, ...s.lt) }));
    if (r === 1) {
      const first = base, last = s;
      console.log(`growth over ${2 * R} visits: heap ${(last.heap - first.heap).toFixed(1)} MB, DOM ${last.nodes - first.nodes}, listeners ${last.listeners - first.listeners}, window/document listeners ${last.ev - first.ev}, intervals ${last.iv - first.iv}, rAF ${last.raf - first.raf}`);
    }
  }
  console.log(`took ${Math.round((Date.now() - t0) / 1000)} s; problems: ${app.problems.slice(0, 5).join(' | ') || 'none'}`);
  await app.browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
