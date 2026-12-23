// Plays Zoo Manager like a child would, and takes pictures along the way (to LOOK at):
//   node tests/browser/zoo-play.cjs [width height]     pictures go to $SHOTS (default build/zoo-play)
// A lion pair, a zebra herd, giraffes, penguins in an arctic exhibit, an aquarium, an aviary, paths, shops, staff.
const fs = require('fs');
const { open } = require('./lib.cjs');

const [w = '1280', h = '800'] = process.argv.slice(2);
const dir = process.env.SHOTS || 'build/zoo-play';
fs.mkdirSync(dir, { recursive: true });

(async () => {
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots: null });
  const { page } = app;
  const sleep = (ms) => page.waitForTimeout(ms);
  const api = (expr) => page.evaluate(`(() => { const A = window.__leerland.zooApi; return ${expr}; })()`);
  const zoo = () => app.hook('L.zoo()');
  let n = 0;
  const shot = async (name) => { await page.evaluate(() => document.querySelectorAll('.zoo-toast, .zoo-banner').forEach((e) => e.remove())); n++; await page.screenshot({ path: `${dir}/${w}-${String(n).padStart(2, '0')}-${name}.png` }); };
  const problems = [];
  try {
    await app.start();
    await app.firstRun({ lang: 'af', children: [['Toets', 'lion']] });
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.play('Toets', '2-3', 'normal');
    await page.locator('[data-island="zoo"]').click();
    await app.waitScreen('zoo');
    await page.waitForFunction(() => window.__leerland.zoo && window.__leerland.zooApi);
    await sleep(500);
    await shot('start');
    // dismiss hints
    await page.locator('[data-action="fp-skip"]').click({ timeout: 1500 }).catch(() => {});
    for (let i = 0; i < 8 && (await page.locator('.zoo-banner:not([hidden]) [data-action="hint-ok"]').count()); i++) { await page.locator('[data-action="hint-ok"]').click(); await sleep(100); }
    // a child with a lot of dollars and every star (what a long time of learning gives)
    await page.evaluate(() => { const A = window.__leerland.zooApi; const r = A.raw(); r.dollars = 3000000; r.bestStars = 5; r.stars = 5; A.load(r); });
    // the land: three blocks wide, two deep
    for (const [bx, by] of [[1, 0], [2, 0], [0, -1], [1, -1], [2, -1], [3, -1], [4, -1]]) await api(`A.act('buyLand', ${bx}, ${by})`);
    const script = fs.readFileSync(process.env.ZOO_SCRIPT || `${__dirname}/zoo-play-build.js`, 'utf8');
    const res = await page.evaluate(script);
    console.log('build:', JSON.stringify(res));
    if (process.env.ZOO_THEME) await page.evaluate((th) => { const A = window.__leerland.zooApi; const r = A.raw(); r.theme = th; A.load(r); }, process.env.ZOO_THEME);
    await api('A.still(true)');
    await api('A.camera(14, -2, 0.8)');
    await sleep(600);
    await shot('built-overview');
    await api('A.step(240)');
    await api('A.clock(12 * 60)');
    await api('A.camera(14, -2, 0.8)');
    await sleep(500);
    await shot('after-time');
    for (const [name, x, y, z] of JSON.parse(process.env.ZOO_VIEWS || '[["lions",11,2,1.7],["zebras",23,2,1.5],["giraffes",32,2,1.6],["penguins",23,-7,1.6],["aquarium",11,-7,1.6],["aviary",32,-7,1.8],["entrance",5,8,1.8],["shops",25,9,1.7]]')) {
      await api(`A.camera(${x}, ${y}, ${z})`);
      await sleep(400);
      await shot(name);
    }
    let cdp = null; if (process.env.ZOO_ONLY) { for (const zz of [0.9]) { await api(`A.camera(18, 2, ${zz})`); await api('A.bench(25)'); cdp = process.env.PROF ? await page.context().newCDPSession(page) : null; if (cdp) { await cdp.send('Profiler.enable'); await cdp.send('Profiler.start'); } await page.evaluate(() => { window.__prof = {}; }); console.log('zoom', zz, (await api('A.bench(15)')).toFixed(1), 'ms', JSON.stringify(await page.evaluate(() => Object.fromEntries(Object.entries(window.__prof).map(([k, v]) => [k, Math.round(v / 15 * 10) / 10]))))); } if (cdp) { const { profile } = await cdp.send('Profiler.stop'); const self = {}; const par = new Map(); profile.nodes.forEach((n) => (n.children || []).forEach((c) => par.set(c, n.id))); const dt = profile.timeDeltas; const idx = new Map(profile.nodes.map((n) => [n.id, n])); profile.samples.forEach((id, i) => { const n = idx.get(id); let q = n; if (['save', 'restore', 'drawImage'].includes(n.callFrame.functionName)) { q = idx.get(par.get(id)) || n; } const k = (q === n ? '' : n.callFrame.functionName + '<') + q.callFrame.functionName + ':' + n.callFrame.url.split('/').pop() + ':' + n.callFrame.lineNumber; self[k] = (self[k] || 0) + dt[i] / 1000; }); console.log(Object.entries(self).sort((a, b) => b[1] - a[1]).slice(0, 14).map(([k, v]) => v.toFixed(0) + 'ms ' + k).join('\n')); } await app.browser.close(); return; }
    // the menus, as a child would open them
    await api('A.camera(11, 2, 1.2)');
    const menuShot = async (cat, name) => {
      await page.locator('.zoo-tool[data-tool="build"]').click();
      await page.waitForSelector('.zoo-menu');
      await page.locator(`.zoo-tab[data-cat="${cat}"]`).click();
      await sleep(250);
      await shot(name);
      await page.keyboard.press('Escape');
      await page.evaluate(() => { document.querySelectorAll('.zoo-panel [data-action="close"], .zoo-menu [data-action="close"]').forEach((b) => b.click()); });
      await sleep(150);
    };
    for (const cat of ['plans', 'animals', 'fences', 'ground', 'paths', 'habitat', 'food', 'comfort', 'fun', 'scenery']) await menuShot(cat, `menu-${cat}`);
    // an animal card, a visitor card, an item card
    const z0 = await zoo();
    const tapAt = async (x, y) => { const p = await api(`A.screenOfAt(${x}, ${y})`); await page.touchscreen.tap(p.x, p.y); await sleep(400); };
    const lion = z0.animals.find((a) => a.sp === 'african-lion');
    await api(`A.camera(${lion.x}, ${lion.y}, 1.6)`); await sleep(300);
    await tapAt(lion.x, lion.y);
    await shot('card-lion');
    await page.evaluate(() => document.querySelectorAll('.zoo-panel [data-action="close"]').forEach((b) => b.click())); await sleep(200);
    // the new panels
    const closeAll = async () => { await page.evaluate(() => document.querySelectorAll('.zoo-panel [data-action="close"]').forEach((b) => b.click())); await sleep(200); };
    await page.locator('.star-chip').click(); await page.waitForSelector('.zoo-starpanel'); await sleep(250); await shot('starpanel'); await closeAll();
    await page.evaluate(() => { const A = window.__leerland.zooApi; if (A && A.needs) A.needs.area('zoo'); }); await sleep(120);
    await page.locator('.zoo-tool[data-tool="goals"]').click(); await page.waitForSelector('.zoo-stats'); await sleep(250); await shot('goals');
    await page.locator('.tab[data-tab="records"]').click(); await sleep(200); await shot('records');
    await page.locator('.tab[data-tab="numbers"]').click(); await sleep(200); await shot('numbers'); await closeAll();
    await page.locator('.zoo-name-chip').click(); await page.waitForSelector('.zoo-name'); await sleep(250); await shot('name'); await closeAll();
    const arena = z0.items.find((i) => i.kind === 'show-arena');
    if (arena) { await api(`A.camera(${arena.x + 2}, ${arena.y + 2}, 1.4)`); await sleep(300); await tapAt(arena.x + 1, arena.y + 1); await shot('card-arena'); await closeAll(); }
    // the weather and the light, for a few days
    for (const want of ['rain', 'snow', 'petals', 'leaves']) {
      const day = await page.evaluate((w) => { const A = window.__leerland.zooApi; const r = A.raw(); for (let d = 1; d < 80; d++) { r.day = d; A.load(r); if (window.__leerland.zoo().weather === w) return d; } return 0; }, want);
      await api('A.clock(11 * 60)'); await api('A.camera(14, -2, 0.8)'); await sleep(500);
      await shot(`weather-${want}-day${day}`);
    }
    await api('A.clock(18 * 60 + 20)'); await sleep(400); await shot('dusk');
    await api('A.clock(21 * 60)'); await sleep(400); await shot('night');
    await api('A.clock(12 * 60)');
    try {
      await page.locator('.zoo-tool[data-tool="photo"]').click({ timeout: 3000 }); await sleep(300); await shot('photo-mode');
      await page.locator('[data-action="shutter"]').click(); await page.waitForSelector('.zoo-photo-img'); await sleep(300); await shot('photo-result'); await closeAll();
      await page.locator('[data-action="photo-done"]').click(); await sleep(150);
    } catch { /* the photo tool lives elsewhere now */ }
    // a crowd: many animals and the most guests the zoo allows, then what a frame costs
    await page.evaluate(() => { const A = window.__leerland.zooApi; const r = A.raw(); let id = r.nextId + 1; const extra = []; for (let i = 0; i < 140; i++) { const a = r.animals[i % r.animals.length]; extra.push({ ...a, id: id++, x: a.x + ((i * 7) % 5) * 0.1, y: a.y + ((i * 3) % 5) * 0.1 }); } r.animals.push(...extra); r.price = 0; r.nextId = id; A.load(r); A.step(150); A.clock(12 * 60); });
    await api('A.camera(18, 2, 0.9)'); await sleep(500);
    await shot('crowd');
    for (const zz of [0.45, 0.9, 1.5]) { await api(`A.camera(18, 2, ${zz})`); console.log('zoom', zz, (await api('A.bench(15)')).toFixed(1), 'ms', JSON.stringify(await page.evaluate(() => window.__prof))); }
    await api('A.camera(18, 2, 0.9)');
    const bench = await api('A.bench(20)');
    const z = await zoo();
    console.log(`frame cost ${bench.toFixed(1)} ms with ${z.visitors} guests, ${z.animals.length} animals, ${z.items.length} things`);
  } catch (e) {
    console.log('STOPPED:', e.message);
    await shot('stopped').catch(() => {});
  }
  console.log(app.problems.filter((p) => !/voice/i.test(p)).slice(0, 10).join('\n'));
  await app.browser.close();
})();
