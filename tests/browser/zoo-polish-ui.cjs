// UI audit: node tests/browser/zoo-polish-ui.cjs W H [af|en]  -> screenshots /tmp/zpol/ui-W-*.png and a layout report
const fs = require('fs');
const { open } = require('./lib.cjs');
const [w = '360', h = '740', lang = 'af'] = process.argv.slice(2);
const dir = process.env.SHOTS || '/tmp/zpol'; fs.mkdirSync(dir, { recursive: true });
const CHECK = `(() => {
  const out = [];
  const vis = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth; };
  const nm = (e) => (e.dataset.action || e.dataset.kind || e.className || e.tagName).toString().slice(0, 40) + ' "' + (e.textContent || '').trim().slice(0, 18) + '"';
  for (const e of document.querySelectorAll('button, [role=button], [data-action]')) {
    if (!vis(e)) continue;
    const r = e.getBoundingClientRect();
    if (Math.min(r.width, r.height) < 40) out.push('small ' + Math.round(r.width) + 'x' + Math.round(r.height) + ' ' + nm(e));
    if (r.right > innerWidth + 1 || r.left < -1) out.push('offscreen-x ' + nm(e));
  }
  for (const e of document.querySelectorAll('#app *')) {
    if (!vis(e) || e.children.length > 3) continue;
    if (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflow !== 'visible' && (e.textContent || '').trim()) out.push('text-overflow ' + nm(e));
  }
  return out;
})()`;
(async () => {
  const app = await open({ width: +w, height: +h, touch: true, shots: null });
  const { page } = app; const sleep = (ms) => page.waitForTimeout(ms);
  const report = [];
  const shot = async (name) => { await page.screenshot({ path: `${dir}/ui-${w}-${name}.png` }); const r = await page.evaluate(CHECK); report.push(`## ${name}\n` + [...new Set(r)].slice(0, 25).join('\n')); };
  try {
    await app.start(); await app.firstRun({ lang, children: [['Toets', 'lion']] });
    await page.evaluate(() => { location.hash = '#/profiles'; }); await app.play('Toets', '2-3', 'normal');
    await page.locator('[data-island="zoo"]').click(); await app.waitScreen('zoo');
    await page.waitForFunction(() => window.__leerland.zoo && window.__leerland.zooApi); await sleep(500);
    await shot('0-first');
    await page.locator('[data-action="fp-skip"]').click({ timeout: 1500 }).catch(() => {});
    for (let i = 0; i < 8 && (await page.locator('.zoo-banner:not([hidden]) [data-action="hint-ok"]').count()); i++) { await page.locator('[data-action="hint-ok"]').click(); await sleep(100); }
    await page.evaluate(() => { const A = window.__leerland.zooApi; const r = A.raw(); r.dollars = 9000000; r.bestStars = 5; r.stars = 5; A.load(r); });
    for (let bx = 0; bx <= 3; bx++) await page.evaluate((x) => window.__leerland.zooApi.act('buyLand', x, -1), bx);
    await page.evaluate(() => { window.__POLISH_ROWS = [['savanna', ['african-lion', 'plains-zebra', 'giraffe'], 9, 8], ['aviary', ['scarlet-macaw', 'bald-eagle'], 9, 8]]; });
    const res = await page.evaluate(fs.readFileSync(`${__dirname}/zoo-polish-build.js`, 'utf8'));
    report.push('build log ' + JSON.stringify(res.log));
    await page.evaluate(([x, y]) => window.__leerland.zooApi.camera(x, y, 1.3), [res.views[0][1] + 5, res.views[0][2]]);
    await sleep(1500);
    await page.evaluate(() => { document.querySelectorAll('.zoo-aotd').forEach((e) => e.remove()); });
    await page.locator('[data-action="mission-skip"]').click({ timeout: 1000 }).catch(() => {}); await sleep(300);
    await shot('1-map');
    {
      const a0 = await page.evaluate(() => { const z = window.__leerland.zoo(); const a = z.animals.find((q) => q.species === 'giraffe') || z.animals[0]; return a; });
      const ap = await page.evaluate(([x, y]) => window.__leerland.zooApi.screenOfAt(x, y), [a0.x, a0.y]);
      await page.evaluate(() => document.querySelectorAll('.zoo-toast').forEach((e) => e.remove()));
      await page.touchscreen.tap(ap.x, ap.y);
      await sleep(120); await shot('3-card-early');
      await sleep(3000); await shot('3-card-late');
      await page.locator('.zoo-animal [data-action="close"]').click({ timeout: 1500 }).catch(() => {}); await sleep(400);
    }
    const n = await page.locator('.zoo-tools button').count();
    report.push('dock buttons: ' + n);
    for (let i = 0; i < n; i++) {
      const loc = page.locator('.zoo-tools button').nth(i);
      const label = ((await loc.textContent()) || '').trim().slice(0, 14).replace(/\W+/g, '_') || 'b' + i;
      if (!(await loc.isVisible())) continue;
      await page.evaluate(() => document.querySelectorAll('.zoo-toast, .sticker-won').forEach((e) => e.remove())); try { await loc.click({ timeout: 1500, force: true }); } catch { report.push('could not click ' + label); continue; }
      await sleep(700);
      await shot(`2-${String(i).padStart(2, '0')}-${label}`);
      for (const sel of ['[data-action="close"]', '[data-action="mode-cancel"]', '[data-action="book-back"]', '.dialog .close', '.zoo-menu .close', '[data-action="menu-close"]']) { const c = page.locator(sel).first(); if (await c.count() && await c.isVisible()) { await c.click({ timeout: 800 }).catch(() => {}); break; } }
      await page.keyboard.press('Escape').catch(() => {}); await sleep(300);
    }
  } catch (e) { report.push('STOPPED ' + e.message); await page.screenshot({ path: `${dir}/ui-${w}-stopped.png` }).catch(() => {}); }
  report.push('problems: ' + app.problems.filter((p) => !/voice/i.test(p)).slice(0, 6).join(' | '));
  console.log(report.join('\n'));
  await app.browser.close();
})();
