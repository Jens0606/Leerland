// Checks batch 6b: ten new shops, turning every building to four facings, building levels 1-5, the entrance gate (levels, colours, name sign),
// and that the 3D animals are the default on a fresh save while 2D still works.
//   node tests/browser/zoo-b6b.cjs [width height]     (screenshots go to /tmp/b6b-<name>-<width>.png when SHOTS=1)
const { open } = require('./lib.cjs');

const [w = '1280', h = '800'] = process.argv.slice(2);
const W = Number(w);
const H = Number(h);
let failed = 0;
let passed = 0;
function check(what, ok, detail = '') {
  if (ok) passed++;
  else {
    failed++;
    console.log(`  NOT OK: ${what}${detail ? ` (${detail})` : ''}`);
  }
}

const SHOPS = ['shop-slushy', 'shop-icecream', 'shop-waffle', 'shop-hotdog', 'shop-candyfloss', 'shop-hotdrinks', 'shop-juice', 'shop-cupcake', 'shop-pretzel', 'shop-toys'];

(async () => {
  const app = await open({ width: W, height: H, touch: true, shots: process.env.SHOTS });
  const { page } = app;
  const sleep = (ms) => page.waitForTimeout(ms);
  const api = (expr) => page.evaluate(`(() => { const A = window.__leerland.zooApi; return ${expr}; })()`);
  const zoo = () => app.hook('L.zoo()');
  const clean = () => page.evaluate(() => { document.querySelectorAll('.zoo-toast, .farm-toasts > *').forEach((e) => e.remove()); document.querySelectorAll('.zoo-banner').forEach((e) => { e.hidden = true; }); });
  const shot = async (name) => { if (process.env.SHOTS) { await clean(); await sleep(250); await page.screenshot({ path: `/tmp/b6b-${name}-${w}.png`, timeout: 40000 }); } };
  const closePanel = async () => { await page.keyboard.press('Escape').catch(() => {}); await page.evaluate(() => document.querySelectorAll('.zoo-panel [data-action="close"], .zoo-panel .panel-close').forEach((b) => b.click())); await sleep(150); };
  try {
    await app.start();
    await app.firstRun({ lang: 'en', children: [['Toets', 'lion']] });
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.play('Toets', '2-3', 'normal');
    await page.locator('[data-island="zoo"]').click();
    await app.waitScreen('zoo');
    await page.waitForFunction(() => window.__leerland.zoo && window.__leerland.zooApi);
    await sleep(400);

    console.log('- 3D is the default');
    check('the 3D box is ticked on a fresh save', await page.locator('[data-action="tick-3d"]').isChecked());
    await page.locator('[data-action="tick-3d"]').evaluate((e) => e.click());
    await sleep(500);
    check('turning it off gives 2D', !(await page.locator('[data-action="tick-3d"]').isChecked()));
    await page.locator('[data-action="tick-3d"]').evaluate((e) => e.click());
    await sleep(300);
    check('and on again', await page.locator('[data-action="tick-3d"]').isChecked());

    await api('A.still(true)');
    await page.locator('[data-action="fp-skip"]').click({ timeout: 1500 }).catch(() => {});
    for (let i = 0; i < 8 && (await page.locator('.zoo-banner:not([hidden]) [data-action="hint-ok"]').count()); i++) { await page.locator('[data-action="hint-ok"]').click(); await sleep(100); }
    await page.locator('[data-action="mission-skip"]').click().catch(() => {});
    await api('A.give(60000)');
    await api('A.clock(11 * 60)');

    console.log('- the shops');
    const prices = await api(`${JSON.stringify(SHOPS)}.map((k) => A.itemPrice(k))`);
    check('all ten shops are for sale', prices.length === 10 && prices.every((p) => p > 0), JSON.stringify(prices));
    await page.evaluate(() => { const A = window.__leerland.zooApi; if (A && A.needs) A.needs.area('animals'); }); await page.waitForTimeout(120);
    await page.locator('.zoo-tool[data-tool="animals"]').click();
    await page.waitForSelector('.zoo-menu');
    await sleep(400);
    const found = new Set();
    for (const cat of ['food', 'shops']) {
      await page.locator(`.zoo-tab[data-cat="${cat}"]`).click();
      await sleep(250);
      for (const k of await page.evaluate(() => [...document.querySelectorAll('.zoo-menu .zoo-card[data-kind]')].map((e) => e.dataset.kind))) found.add(k);
    }
    const lockedShops = await page.evaluate(() => document.querySelectorAll('.zoo-menu .zoo-card[data-locked="1"]').length);
    console.log(`  (shop cards found in the Food and Shops tabs: ${SHOPS.filter((k) => found.has(k)).length}/10, some locked cards have no kind: ${lockedShops})`);
    check('at least most new shops show as cards in the Food and Shops tabs', SHOPS.filter((k) => found.has(k)).length >= 6, [...found].join());
    await shot('shop-drawer');
    await page.locator('.zoo-menu [data-action="close"]').click();
    await page.waitForFunction(() => !document.querySelector('.zoo-panel'));

    let at = [[8, 2], [11, 2], [1, 3], [5, 3], [2, 2]];
    const placed = [];
    for (const [i, k] of SHOPS.entries()) {
      for (const [x, y] of [[8 + (i % 5) * 2, 2 + Math.floor(i / 5) * 3], [3 + i, 6], [2 + i, 9]]) {
        const r = await api(`A.act('place', ${JSON.stringify(k)}, ${x}, ${y})`);
        if (r.ok) { placed.push(k); break; }
      }
    }
    check('shops can be placed', placed.length >= 8, `${placed.length}/10 placed`);
    await api('A.look(8, 5, 1)');
    await sleep(500);
    await shot('shops-in-zoo');

    console.log('- turning');
    const items = (await zoo()).items;
    const shop = items.find((i) => i.kind === 'shop-waffle') || items.find((i) => SHOPS.includes(i.kind));
    check('a shop is in the zoo', !!shop);
    const seen = [];
    for (let i = 0; i < 5; i++) {
      const cur = (await zoo()).items.find((x) => x.id === shop.id);
      seen.push(cur.r ?? 0);
      await api(`A.act('rotateItem', ${shop.id})`);
    }
    check('turning goes round four facings and back', JSON.stringify(seen) === '[0,3,2,1,0]', JSON.stringify(seen));
    const cur = (await zoo()).items.find((x) => x.id === shop.id);
    await api(`A.look(${cur.x + 1}, ${cur.y + 1}, 2)`);
    await sleep(400);
    await shot('turn-0');

    console.log('- levels');
    await api(`A.b3.item(${shop.id})`);
    await page.waitForSelector('.b6-levels');
    check('the card shows a level chip', /1/.test(await page.locator('.b6-levels .b6-chip').first().textContent()));
    check('and an upgrade button', (await page.locator('[data-action="upgrade-item"]').count()) === 1);
    await shot('level-panel');
    const before = await app.hook('L.zoo().dollars');
    await page.locator('[data-action="upgrade-item"]').evaluate((e) => e.click());
    await sleep(300);
    const after = await app.hook('L.zoo().dollars');
    const lv = (await zoo()).items.find((x) => x.id === shop.id).lv;
    check('upgrading makes it level 2 and costs money', lv === 2 && after < before, `lv ${lv}; ${before} -> ${after}`);
    if (H >= 700 && W <= 640) {
      const small = await page.evaluate(() => [...document.querySelectorAll('.zoo-panel button')].filter((b) => b.getBoundingClientRect().width > 0).filter((b) => { const q = b.getBoundingClientRect(); return q.width < 40 || q.height < 40; }).map((b) => `${b.className} ${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}`));
      check('card buttons are not tiny', small.length === 0, small.join(', '));
    }
    await closePanel();

    console.log('- the entrance gate');
    await page.locator('.zoo-tool[data-tool="price"]').first().evaluate((e) => e.click());
    await page.locator('[data-action="open-gate"]').evaluate((e) => e.click());
    await page.waitForSelector('.b6-gate .b6-chip');
    check('the entrance box shows a level and an upgrade button', (await page.locator('[data-action="upgrade-gate"]').count()) === 1);
    check('it has 8 colours and the zoo colours', (await page.locator('.b6-swatch').count()) === 9, String(await page.locator('.b6-swatch').count()));
    await shot('gate-panel');
    const g0 = (await api("A.raw()")).extra.b6b.gate;
    check('a fresh zoo starts with the level 1 gate', g0.lv === 1, JSON.stringify(g0));
    for (let n = 2; n <= 5; n++) {
      await page.locator('[data-action="upgrade-gate"]').evaluate((e) => e.click());
      await sleep(250);
      const g = (await api("A.raw()")).extra.b6b.gate;
      if (g.lv !== n) { check(`the gate reaches level ${n}`, false, JSON.stringify(g)); break; }
      if (n === 5) check('the gate reaches level 5', true);
      
      await sleep(150);
    }
    const sw = page.locator('.b6-swatch[data-pal="berry"]');
    if (await sw.count()) await sw.evaluate((e) => e.click());
    await sleep(250);
    check('choosing a colour is kept', (await api("A.raw()")).extra.b6b.gate.pal === 'berry', JSON.stringify((await api("A.raw()")).extra.b6b.gate));
    await page.locator('[data-action="gate-sign"]').evaluate((e) => e.click());
    await sleep(250);
    check('the name sign can be switched', (await api("A.raw()")).extra.b6b.gate.sign === false, JSON.stringify((await api("A.raw()")).extra.b6b.gate));
    await page.locator('[data-action="gate-sign"]').evaluate((e) => e.click());
    await sleep(250);
    await shot('gate-5');
    await closePanel();

    console.log('- 2D still works');
    await page.locator('[data-action="tick-3d"]').evaluate((e) => e.click());
    await sleep(500);
    const ms2 = await api('A.bench(10)');
    check('the 2D picture draws with the new buildings', ms2 < 150, String(ms2));
    await shot('two-d');
    await page.locator('[data-action="tick-3d"]').evaluate((e) => e.click());
    await sleep(300);

    console.log('- sizes');
    const small = await page.evaluate(() => [...document.querySelectorAll('button')].filter((b) => !b.closest('.farm-toasts') && b.getBoundingClientRect().width > 0).filter((b) => { const q = b.getBoundingClientRect(); return q.width < 40 || q.height < 40; }).map((b) => `${b.className} ${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}`));
    check('nothing to tap is tiny', small.length === 0, small.join(', '));
    const wide = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    check('nothing sticks out sideways', wide <= 0, String(wide));
    const ms = await api('A.bench(20)');
    console.log(`  (one picture takes ${Number(ms).toFixed(1)} ms in this browser)`);
    check('the picture is drawn in a fair time', ms < 120, String(ms));
  } catch (e) {
    console.log(`  STOPPED: ${String(e.message || e).split('\n')[0]}`);
    failed++;
  }
  if (app.problems.length) {
    const real = app.problems.filter((p) => !/favicon|manifest/i.test(p));
    check('no errors in the console', real.length === 0, real.slice(0, 3).join(' | '));
  }
  console.log(`zoo b6b ${w}x${h}: ${passed} checks passed, ${failed} failed`);
  await app.browser.close();
  process.exit(failed ? 1 : 0);
})();
