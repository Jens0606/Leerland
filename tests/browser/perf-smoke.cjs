// Guards the main speed-ups:  node tests/browser/perf-smoke.cjs [width height]
// (needs the built site, see lib.cjs; checks dist/ for the bundle sizes too)
//  - the first screen loads only the core: the entry script stays small and the zoo, farm and Bible code is not in it
//  - nothing blocks the main thread for long while the app starts
//  - going into and out of screens again and again does not make the heap, the page or the listeners grow
const fs = require('fs');
const path = require('path');
const { open } = require('./lib.cjs');

const [w = '1280', h = '800'] = process.argv.slice(2);
let failed = 0;
let passed = 0;
function check(what, ok, detail = '') {
  if (ok) passed++;
  else {
    failed++;
    console.log(`  NOT OK: ${what}${detail ? ` (${detail})` : ''}`);
  }
}
const section = (name) => console.log(`- ${name}`);

(async () => {
  section('bundle');
  const dist = path.join(__dirname, '..', '..', 'dist');
  const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
  const scripts = [...html.matchAll(/(?:src|href)="[^"]*\/(assets\/[^"]+\.js)"/g)].map((m) => m[1]);
  const sizes = Object.fromEntries(scripts.map((s) => [s, fs.statSync(path.join(dist, s)).size]));
  const total = Object.values(sizes).reduce((a, b) => a + b, 0);
  console.log(`  scripts the first page loads: ${scripts.map((s) => `${s} ${(sizes[s] / 1024).toFixed(0)} kB`).join(', ')}`);
  check('the first page loads at most 1.2 MB of script (it was 3.8 MB before the screens were split off)', total <= 1_200_000, `${total} bytes`);
  const entry = fs.readFileSync(path.join(dist, scripts[0]), 'utf8');
  const assets = fs.readdirSync(path.join(dist, 'assets')).filter((f) => f.endsWith('.js'));
  const bigLazy = assets.filter((f) => !scripts.includes(`assets/${f}`) && fs.statSync(path.join(dist, 'assets', f)).size > 250_000);
  check('the big parts (drawing, Bible, zoo 3D) are separate files', bigLazy.length >= 3, `${bigLazy.length} big lazy files`);
  // text that only the zoo scene, the farm view and the Bible stories hold
  for (const [what, needle] of [['the Bible stories', 'Genesis'], ['the zoo screen', 'zoo-scroll'], ['the farm screen', 'farm-toasts']]) {
    check(`${what} is not in the first script`, !entry.includes(needle), needle);
  }

  const app = await open({ width: Number(w), height: Number(h) });
  const { page, context } = app;
  await page.addInitScript(() => {
    window.__lt = [];
    try { new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lt.push(Math.round(e.duration)); }).observe({ type: 'longtask', buffered: true }); } catch {}
  });
  const t0 = Date.now();
  await app.start();
  const startMs = Date.now() - t0;
  const lt = await page.evaluate(() => window.__lt.slice());
  section('start');
  check('the app is ready within 3 s on this machine', startMs < 3000, `${startMs} ms`);
  check('no task blocks the main thread for 400 ms or more while starting', Math.max(0, ...lt) < 400, lt.join(', '));

  await app.firstRun();
  await page.locator('.topbar .back').click();
  await app.waitScreen('profiles');
  await app.play('Toets', '4-5', 'normal');

  section('entering and leaving screens');
  const cdp = await context.newCDPSession(page);
  await cdp.send('HeapProfiler.enable');
  const snap = async () => {
    await cdp.send('HeapProfiler.collectGarbage');
    await cdp.send('HeapProfiler.collectGarbage');
    const c = await cdp.send('Memory.getDOMCounters');
    const heap = (await cdp.send('Runtime.getHeapUsage')).usedSize / 1048576;
    return { heap, nodes: c.nodes, listeners: c.jsEventListeners };
  };
  const go = async (hash) => { await page.evaluate((x) => { location.hash = x; }, hash); await page.waitForTimeout(140); };
  const games = ['first', 'sums', 'memory', 'search', 'chess', 'sort', 'build', 'colour', 'sketch', 'zooquiz'];
  const visit = async () => { for (const g of games) { await go(`/game/${g}`); await go('/map'); } await go('/farm'); await go('/map'); await go('/zoo'); await go('/map'); };
  await visit(); // the first round loads the code and fills the caches
  const a = await snap();
  for (let i = 0; i < 3; i++) await visit(); // 3 x 12 more screens
  const b = await snap();
  console.log(`  after the first round: heap ${a.heap.toFixed(1)} MB, ${a.nodes} nodes, ${a.listeners} listeners; after 36 more screens: heap ${b.heap.toFixed(1)} MB, ${b.nodes} nodes, ${b.listeners} listeners`);
  check('the heap does not grow (less than 6 MB over 36 screens)', b.heap - a.heap < 6, `${(b.heap - a.heap).toFixed(1)} MB`);
  check('the page does not grow (less than 150 nodes)', b.nodes - a.nodes < 150, `${b.nodes - a.nodes}`);
  check('no listeners pile up (less than 60)', b.listeners - a.listeners < 60, `${b.listeners - a.listeners}`);
  check('nothing was reported as an error', app.problems.length === 0, app.problems.slice(0, 3).join(' | '));

  await app.browser.close();
  console.log(failed ? `${failed} NOT OK, ${passed} ok` : `all ${passed} ok`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
