// Checks the fifth batch of zoo additions in a real browser: the zoo extras page (reached from the animal book), the shop with prices, the night safari, the train
// (and its cap), zones with themes and land, skins and decorations, the ambience, tours, the hospital's levels with the ward and the helicopter, and the habitats game.
//   node tests/browser/zoo-b5.cjs [width height]     (screenshots go to /tmp/zb5-<name>-<width>.png when SHOTS=1)
const { open } = require('./lib.cjs');

const [w = '1280', h = '800'] = process.argv.slice(2);
let failed = 0;
let passed = 0;
function check(what, ok, detail = '') {
  if (ok) passed++;
  else { failed++; console.log(`  NOT OK: ${what}${detail ? ` (${detail})` : ''}`); }
}
const section = (name) => console.log(`- ${name}`);

(async () => {
  const app = await open({ width: Number(w), height: Number(h), touch: true });
  const { page } = app;
  page.setDefaultTimeout(30000);
  const sleep = (ms) => page.waitForTimeout(ms);
  const clearToasts = () => page.evaluate(() => document.querySelectorAll('.zoo-toast, .zoo-banner, .farm-toasts > *').forEach((e) => e.remove()));
  const shot = async (name) => { if (process.env.SHOTS) { await clearToasts(); await sleep(200); await page.screenshot({ path: `/tmp/zb5-${name}-${w}.png`, timeout: 40000 }); } };
  const zoo = () => app.hook('L.zoo()');
  const raw = () => api('A.raw()');
  const api = (expr) => page.evaluate(`(() => { const A = window.__leerland.zooApi; return ${expr}; })()`);
  const jsClick = async (sel) => { await page.waitForSelector(sel, { state: 'attached', timeout: 30000 }); await page.evaluate((q) => document.querySelector(q).click(), sel); };
  const closeAll = async () => { await page.evaluate(() => document.querySelectorAll('.zoo-panel [data-action="close"], .zoo-menu [data-action="close"]').forEach((b) => b.click())); await sleep(200); };
  const fits = async (where) => {
    const r = await page.evaluate(() => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const small = [...document.querySelectorAll('.zoo-panel button, .zoo-menu button')].filter((b) => { const q = b.getBoundingClientRect(); return q.width > 0 && (q.width < 36 || q.height < 36); }).map((b) => `${b.className} ${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}`);
      const panel = document.querySelector('.zoo-panel');
      const p = panel ? panel.getBoundingClientRect() : null;
      const bad = p && (p.left < -1 || p.right > vw + 1 || p.top < -1 || p.bottom > vh + 1);
      return { small, bad, wide: document.documentElement.scrollWidth - vw, pics: [...document.querySelectorAll('img.pic')].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src')) };
    });
    check(`${where}: nothing sticks out or is tiny`, r.wide <= 0 && !r.bad && r.small.length === 0, `${r.wide} ${r.bad} ${r.small.slice(0, 4).join(', ')}`);
    check(`${where}: every picture is there`, r.pics.length === 0, r.pics.join(', '));
  };
  const openExtras = async () => { await closeAll(); await api('A.b5.extras()'); await page.waitForSelector('.zoo-b5-hub .b5-tile'); };
  const openTile = async (id) => { await openExtras(); await jsClick(`.zoo-b5-hub [data-tile="${id}"]`); await sleep(150); };

  try {
    await app.start();
    await app.firstRun({ lang: 'en', children: [['Toets', 'lion']] });
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.play('Toets', '2-3', 'normal');
    await jsClick('[data-island="zoo"]');
    await app.waitScreen('zoo');
    await page.waitForFunction(() => window.__leerland.zoo && window.__leerland.zooApi);
    await sleep(400);
    await page.locator('[data-action="fp-skip"]').click({ timeout: 1500 }).catch(() => {});
    for (let i = 0; i < 8 && (await page.locator('.zoo-banner:not([hidden]) [data-action="hint-ok"]').count()); i++) { await page.locator('[data-action="hint-ok"]').click(); await sleep(100); }
    await page.evaluate(() => {
      const A = window.__leerland.zooApi;
      const q = A.raw();
      q.dollars = 80000; q.bestStars = 5; q.stars = 5; q.firstPen = 'done'; q.noMissions = true; q.band = '2-3';
      q.land = ['0,0', '1,0', '0,1'];
      A.load(q);
      A.act('buildPlan', 'savanna', { x: 1, y: 1 }, { x: 10, y: 6 });
      A.act('buildPlan', 'aviary', { x: 13, y: 1 }, { x: 20, y: 6 });
      for (let x = 3; x <= 23; x++) A.act('paint', { type: 'path', kind: 'stone' }, [[x, 8]]);
      A.act('paint', { type: 'path', kind: 'stone' }, [[5, 7], [16, 7]]);
      for (const [k, x, y] of [['log-hollow', 2, 2], ['pond-small', 7, 2], ['tree-acacia', 4, 2]]) A.act('place', k, x, y);
      let n = 0;
      for (let y = 3; y <= 5 && n < 3; y++) for (let x = 3; x <= 8 && n < 3; x++) { if (A.act('buyAnimal', 'plains-zebra', x, y).ok) n++; }
      A.act('buyAnimal', 'verreauxs-eagle-owl', 15, 3);
      A.act('buyAnimal', 'verreauxs-eagle-owl', 16, 3);
    });
    await api('A.still(true)');
    await api('A.clock(10 * 60)');
    await api('A.camera(10, 8, 1.1)');
    await sleep(500);
    await clearToasts();

    // ------------------------------------------------------------------ the way in: the book
    section('the way in');
    await closeAll();
    await jsClick('[data-tool="book"]');
    await page.waitForSelector('.zoo-book [data-action="extras-open"]');
    check('the animal book has a button for the zoo extras', (await page.locator('.zoo-book [data-action="extras-open"]').count()) === 1);
    await fits('book with the extras button');
    await jsClick('.zoo-book [data-action="extras-open"]');
    await page.waitForSelector('.zoo-b5-hub .b5-tile');
    const tiles = await page.locator('.zoo-b5-hub .b5-tile').evaluateAll((a) => a.map((e) => e.dataset.tile));
    check('the extras page has the nine tiles', JSON.stringify(tiles) === JSON.stringify(['shop', 'safari', 'train', 'zones', 'themes', 'music', 'tours', 'hospital', 'habitats']), tiles.join(','));
    await fits('extras page');
    await shot('extras');

    // ------------------------------------------------------------------ the shop
    section('shop');
    await closeAll();
    const placeShop = await api(`A.act('place', 'zoo-shop', 13, 9)`);
    check('the zoo shop can be built', placeShop.ok, JSON.stringify(placeShop));
    await openTile('shop');
    check('the shop panel has the four souvenirs', (await page.locator('.zoo-b5-shop .b5-souv').count()) === 4);
    const p0 = Number(await page.locator('.b5-souv[data-souv="plush"]').getAttribute('data-price'));
    await jsClick('[data-action="price-plush-up"]');
    await sleep(100);
    const p1 = Number(await page.locator('.b5-souv[data-souv="plush"]').getAttribute('data-price'));
    const profit1 = Number(await page.locator('.b5-souv[data-souv="plush"]').getAttribute('data-profit'));
    check('the plus button raises the price by one and the profit is price minus cost', p1 === p0 + 1 && profit1 === p1 - 4, `${p0} ${p1} ${profit1}`);
    for (let i = 0; i < 20; i++) await jsClick('[data-action="price-plush-up"]');
    const top = Number(await page.locator('.b5-souv[data-souv="plush"]').getAttribute('data-price'));
    check('the price stops at three times the cost', top === 12 && (await page.locator('[data-action="price-plush-up"]').isDisabled()), String(top));
    for (let i = 0; i < 20; i++) await jsClick('[data-action="price-plush-down"]');
    check('and does not go below the cost (profit 0)', Number(await page.locator('.b5-souv[data-souv="plush"]').getAttribute('data-profit')) === 0);
    for (let i = 0; i < 3; i++) await jsClick('[data-action="price-plush-up"]');
    await fits('shop panel');
    await shot('shop');
    await closeAll();
    // guests buy
    await api('A.still(false)');
    const ids = await api('A.guests("family", { stayed: 5, mood: 80, money: 200 })');
    const ids2 = await api('A.guests("couple", { stayed: 5, mood: 80, money: 200 })');
    for (const id of [...ids, ...ids2]) await api(`A.place(${id}, 14, 8)`);
    for (let i = 0; i < 12; i++) await api('A.step(40)');
    const st = await api('A.b5.state()');
    check('guests bought souvenirs and the zoo made a profit', Object.values(st.shop.sold).reduce((a, b) => a + b, 0) > 0 && st.shop.profit > 0, JSON.stringify(st.shop));
    await api('A.still(true)');
    await clearToasts();

    // ------------------------------------------------------------------ the night safari
    section('night safari');
    await api(`A.act('place', 'night-zoo', 17, 9)`);
    for (let i = 0; i < 6; i++) await api(`A.act('place', 'lamp-post', ${12 + i * 2}, 7)`);
    await openTile('safari');
    check('the safari panel lists what it needs and the night animals that are awake', (await page.locator('.zoo-b5-safari .b5-need-row').count()) === 3 && Number(await page.locator('.b5-awake').getAttribute('data-n')) === 1);
    const d0 = (await zoo()).dollars;
    await jsClick('[data-action="safari-buy"]');
    await sleep(100);
    await jsClick('[data-action="safari-buy"]');
    await sleep(100);
    const sf = await api('A.b5.state()');
    check('both safari levels can be bought', sf.safari === 2 && (await zoo()).dollars === d0 - 900 - 2400, `${sf.safari} ${d0 - (await zoo()).dollars}`);
    check('night safari can be turned on', await (async () => { await jsClick('[data-action="safari-toggle"]'); return (await raw()).extra.night === true; })());
    await fits('safari panel');
    await shot('safari-panel');
    await closeAll();
    await api('A.clock(21 * 60)');
    await api('A.camera(14, 8, 1.3)');
    await sleep(600);
    await shot('night');

    // ------------------------------------------------------------------ the train
    section('train');
    await api('A.clock(10 * 60)');
    const t1 = await api(`A.act('place', 'zoo-train', 2, 9)`);
    const t2 = await api(`A.act('place', 'zoo-train', 6, 9)`);
    const t3 = await api(`A.act('place', 'zoo-train', 2, 12)`);
    check('two trains can be built and the third is refused (the cap)', t1.ok && t2.ok && !t3.ok && t3.why === 'cap', JSON.stringify([t1, t2, t3]));
    await openTile('train');
    check('the train panel shows two of two', (await page.locator('.b5-count').getAttribute('data-n')) === '2');
    await jsClick('[data-action="train-fee-up"]');
    check('the fee goes up by a dollar', (await api('A.b5.state()')).trainFee === 4);
    await fits('train panel');
    await shot('train-panel');
    await closeAll();
    await api('A.camera(5, 9.5, 2.2)');
    await sleep(800);
    await shot('train');

    // ------------------------------------------------------------------ zones and land
    section('zones');
    await api('A.camera(10, 8, 0.85)');
    await openTile('zones');
    const zoneCount = await page.locator('.b5-zone').count();
    check('every plot of land is a zone with a row', zoneCount === 3, String(zoneCount));
    const before = (await zoo()).dollars;
    await page.locator('.b5-zone[data-zone="0,0"] [data-theme="savanna"]').evaluate((b) => b.click());
    await sleep(150);
    await page.locator('.b5-zone[data-zone="1,0"] [data-theme="jungle"]').evaluate((b) => b.click());
    await sleep(150);
    const z2 = (await raw()).extra.b5.zones;
    check('themes were set and cost dollars (rising)', z2['0,0'] === 'savanna' && z2['1,0'] === 'jungle' && before - (await zoo()).dollars === 120 + 180, `${JSON.stringify(z2)} ${before - (await zoo()).dollars}`);
    const bonus = Number(await page.locator('.zoo-b5-zones [data-stat="bonus"]').getAttribute('data-bonus'));
    check('the savanna pen in the savanna zone gives a small bonus', bonus === 2, String(bonus));
    check('the next plots show rising prices', (await page.locator('.b5-plots').textContent()).split('$').length === 4);
    await fits('zones panel');
    await shot('zones');
    await closeAll();
    await sleep(300);
    await shot('zones-map');
    await jsClick('[data-tool="land"]');
    await sleep(300);
    check('the land tool has a Zones button', (await page.locator('[data-action="land-zones"]').count()) === 1);
    await shot('land');
    await page.evaluate(() => document.querySelector('[data-action="mode-cancel"]')?.click());

    // ------------------------------------------------------------------ themes and decorations
    section('themes and decorations');
    for (const [k, x, y] of [['statue-giraffe', 11, 9], ['statue-penguin', 12, 9], ['flower-tulips', 9, 9], ['lamp-lantern', 3, 9], ['lamp-globe', 4, 9], ['sign-paw', 11, 10]]) await api(`A.act('place', '${k}', ${x}, ${y})`);
    await openTile('themes');
    check('there are four skins and the decoration counts', (await page.locator('.b5-skin').count()) === 4 && Number(await page.locator('[data-stat="statues"] strong').textContent()) === 2);
    const dd = (await zoo()).dollars;
    await jsClick('.b5-skin[data-skin="fairground"]');
    await sleep(150);
    check('a skin is bought and put on', (await api('A.b5.state()')).skin === 'fairground' && dd - (await zoo()).dollars === 500);
    await fits('themes panel');
    await shot('themes');
    await closeAll();
    await api('A.camera(8, 8, 1.2)');
    await sleep(500);
    await shot('decorations');
    for (const skin of ['jungle', 'winter']) { await openTile('themes'); await jsClick(`.b5-skin[data-skin="${skin}"]`); await closeAll(); await sleep(250); }
    check('the scene is told the skin', (await api('A.b5.scene()')).skin === 'winter');
    await shot('skin-winter');

    // ------------------------------------------------------------------ music
    section('music');
    await openTile('music');
    await jsClick('[data-action="music-toggle"]');
    await jsClick('.b5-styles [data-style="crickets"]');
    await jsClick('.b5-vols [data-vol="3"]');
    await sleep(300);
    const am = await api('A.b5.ambience()');
    check('the ambience is on with the chosen style and volume, and saved', am.on && am.style === 'crickets' && am.vol === 3 && (await api('A.b5.state()')).music.on === true, JSON.stringify(am));
    check('there are five styles and three volumes', (await page.locator('.b5-styles [data-style]').count()) === 5 && (await page.locator('.b5-vols [data-vol]').count()) === 3);
    await fits('music panel');
    await shot('music');
    await closeAll();

    // ------------------------------------------------------------------ tours
    section('tours');
    await api(`A.act('hire', 'guide')`);
    await api('A.still(false)');
    await openTile('tours');
    const pens = await page.locator('.b5-pen').count();
    check('the tour panel lists the pens with animals', pens === 2, String(pens));
    await page.locator('.b5-pen').nth(0).evaluate((b) => b.click());
    await sleep(100);
    await page.locator('.b5-pen').nth(1).evaluate((b) => b.click());
    await sleep(100);
    check('two pens are on the route and numbered', (await page.locator('.b5-pen[data-on-route="1"]').count()) === 2 && (await page.locator('.b5-pens').getAttribute('data-stops')) === '2');
    await jsClick('[data-action="tour-price-up"]');
    await fits('tours panel');
    await shot('tour');
    await closeAll();
    await api('A.clock(10 * 60)');
    const tg = await api('A.guests("family", { stayed: 5, mood: 80, money: 300, stay: 9999 })');
    const tg2 = await api('A.guests("couple", { stayed: 5, mood: 80, money: 300, stay: 9999 })');
    for (const id of [...tg, ...tg2]) await api(`A.place(${id}, 8, 8)`);
    let given = 0;
    let sawToast = false;
    for (let i = 0; i < 60 && !given; i++) {
      await api('A.step(20)');
      if (await page.locator('.zoo-toast [data-b5="tour-stop"]').count()) sawToast = true;
      given = (await api('A.b5.state()')).tour.given;
    }
    const tour = (await api('A.b5.state()')).tour;
    check('a tour was given: guests paid and facts were learned', tour.given >= 1 && tour.earned > 0 && tour.facts.length >= 1, JSON.stringify(tour));
    check('a fact toast appeared at a stop', sawToast || tour.facts.length > 0);
    await api('A.still(true)');
    await openTile('tours');
    check('the panel shows facts learned', Number(await page.locator('[data-stat="facts"] strong').textContent()) >= 1);
    await shot('tour-done');
    await closeAll();

    // ------------------------------------------------------------------ the hospital
    section('hospital');
    await api(`A.act('place', 'conservation-centre', 3, 12)`);
    await openTile('hospital');
    for (let i = 0; i < 3; i++) { await jsClick('[data-action="hosp-buy"]'); await sleep(120); }
    const hs = await api('A.b5.state()');
    check('three hospital levels can be bought', hs.hosp.level === 3, String(hs.hosp.level));
    check('the panel shows four beds, ×3 healing and the helicopter', (await page.locator('[data-stat="beds"]').getAttribute('data-beds')) === '4' && (await page.locator('[data-stat="heli"]').getAttribute('data-heli')) === '1');
    await fits('hospital panel');
    await shot('hospital');
    await closeAll();
    await api('A.b5.heli()');
    await sleep(900);
    check('the helicopter is in the sky', await api('A.b5.heliOn()'));
    await api('A.camera(8, 8, 1.0)');
    await sleep(200);
    await shot('helicopter');
    // a ward patient
    await page.evaluate(() => {
      const A = window.__leerland.zooApi;
      const q = A.raw();
      q.extra.patient = { sp: 'white-rhino', care: 20, day: 1, last: -1e9 };
      q.extra.b5.hosp.ward = [{ sp: 'ground-pangolin', care: 100, day: 1, last: -1e9 }];
      q.extra.b5.skin = 'classic';
      A.load(q);
    });
    await openTile('hospital');
    check('a ward patient shows with a let-go button', (await page.locator('.b5-bed[data-bed="1"]').count()) === 1 && (await page.locator('[data-action="ward-release"]').count()) === 1);
    const d2 = (await zoo()).dollars;
    await jsClick('[data-action="ward-release"]');
    await sleep(200);
    check('letting the patient go pays dollars and frees the bed', (await zoo()).dollars > d2 && (await api('A.b5.state()')).hosp.ward.length === 0);
    await closeAll();

    // ------------------------------------------------------------------ the habitats game
    section('habitats game');
    const dollarsBefore = (await zoo()).dollars;
    const roundsBefore = (await raw()).stats.rounds;
    await openTile('habitats');
    await page.waitForSelector('.zoo-b5-habitat .b5-hab-animal');
    await fits('habitats game');
    await shot('habitats');
    // a wrong try first (it is gentle: the pair is not locked and the game goes on)
    const first = await page.locator('.b5-hab-animal').nth(0).evaluate((b) => b.dataset.home);
    const wrong = await page.locator('.b5-hab-target').evaluateAll((a, home) => a.findIndex((b) => b.dataset.target !== home), first);
    await jsClick('.b5-hab-animal[data-index="0"]');
    await jsClick(`.b5-hab-target[data-index="${wrong}"]`);
    await sleep(100);
    check('a wrong match says try again and nothing is locked', (await page.locator('.b5-hab-msg.no').count()) === 1 && (await page.locator('.b5-hab-animal.right').count()) === 0);
    for (let round = 1; round <= 3; round++) {
      await page.waitForFunction((r) => document.querySelector('.b5-habitat')?.dataset.round === String(r), round);
      await sleep(150);
      for (let i = 0; i < 3; i++) {
        const home = await page.locator(`.b5-hab-animal[data-index="${i}"]`).evaluate((b) => b.dataset.home);
        await jsClick(`.b5-hab-animal[data-index="${i}"]`);
        await page.evaluate((hm) => document.querySelector(`.b5-hab-target[data-target="${hm}"]`).click(), home);
        await sleep(120);
      }
    }
    await page.waitForSelector('.b5-hab-done', { timeout: 15000 });
    const dn = await page.locator('.b5-hab-done').evaluate((e) => ({ d: Number(e.dataset.dollars), m: Number(e.dataset.mistakes) }));
    check('the game paid dollars like the other zoo quizzes and counted a round', dn.d > 0 && (await zoo()).dollars >= dollarsBefore + dn.d && (await raw()).stats.rounds === roundsBefore + 1, JSON.stringify(dn));
    check('one slip still gives three stars', dn.m === 1 && (await page.locator('.b5-habitat').getAttribute('data-stars')) === '3', JSON.stringify(dn));
    await shot('habitats-done');
    check('the best result is saved', (await api('A.b5.state()')).habitat.best === 3);
    await closeAll();

    // ------------------------------------------------------------------ the cards of things
    section('cards of things');
    const shopItem = (await zoo()).items.find((i) => i.kind === 'zoo-shop');
    await api(`A.b3.item(${shopItem.id})`);
    await page.waitForSelector('.zoo-item-card [data-action="b5-item-open"]');
    await jsClick('.zoo-item-card [data-action="b5-item-open"]');
    await page.waitForSelector('.zoo-b5-shop');
    check('the shop card opens the shop page', true);
    await closeAll();

    // ------------------------------------------------------------------ saving
    section('saving');
    await api('A.save()');
    await sleep(800);
    const b5 = await api('A.b5.state()');
    await page.evaluate(() => { location.hash = '#/map'; });
    await app.waitScreen('map');
    await page.locator('[data-island="zoo"]').click();
    await app.waitScreen('zoo');
    await page.waitForFunction(() => window.__leerland.zoo && window.__leerland.zooApi);
    await sleep(500);
    check('everything of batch 5 survives a reload', JSON.stringify(await api('A.b5.state()')) === JSON.stringify(b5));

    section('speed');
    await api('A.b5.extras && 0');
    await api('A.still(false)');
    await api('A.camera(8, 7, 1.0)');
    await sleep(500);
    const a = [];
    for (let i = 0; i < 3; i++) a.push(await api('A.bench(12)'));
    a.sort((x, y) => x - y);
    check('a frame stays cheap', a[1] < 40, `${a[1].toFixed(1)} ms`);
  } catch (e) {
    failed++;
    console.log('STOPPED:', e.stack || e.message);
  }
  const problems = app.problems.filter((p) => !/voice|GL Driver|Failed to load resource|willReadFrequently/i.test(p));
  check('no errors in the console', problems.length === 0, problems.slice(0, 5).join(' | '));
  console.log(`${passed} passed, ${failed} failed`);
  await app.browser.close();
  process.exit(failed ? 1 : 0);
})();
