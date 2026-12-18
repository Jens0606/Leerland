// Startup profile: node tests/browser/perf-startup.cjs [cpuRate=4] [kbps=0 (none)]
// Cold load (empty cache, no service worker) then a warm reload, with long tasks, requests and bytes.
const { chromium } = require('playwright');
const URL = process.env.LEERLAND_URL || 'http://localhost:6485/Leerland/';
const cpu = Number(process.argv[2] || 4);
const kbps = Number(process.argv[3] || 0);

async function run(page, cdp, label) {
  const reqs = [];
  const onreq = (r) => reqs.push(r.url());
  const sizes = {};
  cdp.on('Network.loadingFinished', (e) => { sizes[e.requestId] = e.encodedDataLength; });
  const idUrl = {};
  cdp.on('Network.responseReceived', (e) => { idUrl[e.requestId] = e.response.url; });
  page.on('request', onreq);
  await page.addInitScript(() => {
    window.__lt = [];
    try { new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lt.push([Math.round(e.startTime), Math.round(e.duration)]); }).observe({ type: 'longtask', buffered: true }); } catch {}
  });
  const t0 = Date.now();
  await page.goto(URL, { waitUntil: 'commit' });
  await page.waitForFunction(() => window.__leerland && window.__leerland.ready === true, null, { timeout: 120000 });
  const ready = Date.now() - t0;
  await page.waitForTimeout(1500);
  const m = await page.evaluate(() => {
    const paint = Object.fromEntries(performance.getEntriesByType('paint').map((p) => [p.name, Math.round(p.startTime)]));
    const nav = performance.getEntriesByType('navigation')[0];
    return { paint, dcl: Math.round(nav.domContentLoadedEventEnd), load: Math.round(nav.loadEventEnd), lt: window.__lt, heap: performance.memory && Math.round(performance.memory.usedJSHeapSize / 1048576), nodes: document.getElementsByTagName('*').length };
  });
  let bytes = 0, js = 0, n = 0;
  for (const [id, b] of Object.entries(sizes)) { bytes += b; n++; if (/\.js(\?|$)/.test(idUrl[id] || '')) js += b; }
  const lt = m.lt.filter((x) => x[1] >= 50);
  console.log(`${label}: ready ${ready} ms, FCP ${m.paint['first-contentful-paint']} ms, DCL ${m.dcl}, load ${m.load}; requests ${n}, ${(bytes / 1024).toFixed(0)} kB (js ${(js / 1024).toFixed(0)} kB); long tasks>=50ms: ${lt.length} total ${lt.reduce((a, x) => a + x[1], 0)} ms, worst ${Math.max(0, ...lt.map((x) => x[1]))} ms; heap ${m.heap} MB, DOM ${m.nodes}`);
  page.off('request', onreq);
  return { ready, lt, reqs };
}

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, serviceWorkers: 'allow' });
  const page = await ctx.newPage();
  const cdp = await ctx.newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.setCacheDisabled', { cacheDisabled: false });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpu });
  if (kbps) await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 100, downloadThroughput: (kbps * 1024) / 8, uploadThroughput: (kbps * 1024) / 8 });
  const cold = await run(page, cdp, `cold (cpu ${cpu}x${kbps ? `, ${kbps} kbps` : ''})`);
  await page.waitForTimeout(3000);
  const page2 = await ctx.newPage();
  const cdp2 = await ctx.newCDPSession(page2);
  await cdp2.send('Network.enable');
  await cdp2.send('Emulation.setCPUThrottlingRate', { rate: cpu });
  const warm = await run(page2, cdp2, 'warm (cached, sw)');
  if (process.env.LIST) console.log(cold.reqs.map((r) => r.replace(URL, '')).join('\n'));
  await browser.close();
})();
