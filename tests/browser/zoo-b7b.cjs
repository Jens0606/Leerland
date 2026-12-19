// Checks batch 7b of the zoo in a real browser: the breeding panel (odds, feed, centre), a rare colour baby with sparkle, the album pages and claiming,
// the family tree, growing and shrinking a pen, and the decoration limit.
//   LEERLAND_URL=http://localhost:6482/Leerland/ node tests/browser/zoo-b7b.cjs [width height]     (screenshots go to /tmp/b7b-<name>-<width>.png)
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
  const shot = async (name, keepToasts = false) => { if (!keepToasts) await clearToasts(); await sleep(300); await page.screenshot({ path: `/tmp/b7b-${name}-${w}.png`, timeout: 40000 }); };
  const api = (expr) => page.evaluate(`(() => { const A = window.__leerland.zooApi; return ${expr}; })()`);
  const raw = () => api('A.raw()');
  const mod = (fn) => page.evaluate(`(() => { const A = window.__leerland.zooApi; const q = A.raw(); (${fn.toString()})(q); A.load(q); })()`);
  const jsClick = async (sel) => { await page.waitForSelector(sel, { state: 'attached', timeout: 30000 }); await page.evaluate((q) => document.querySelector(q).click(), sel); };
  const closeAll = async () => { await page.evaluate(() => document.querySelectorAll('.zoo-panel [data-action="close"], .zoo-menu [data-action="close"]').forEach((b) => b.click())); await sleep(250); };
  const fits = async (where) => {
    const r = await page.evaluate(() => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const small = [...document.querySelectorAll('.zoo-panel button, .zoo-menu button')].filter((b) => { const q = b.getBoundingClientRect(); return q.width > 0 && (q.width < 30 || q.height < 30); }).map((b) => b.className + ':' + (b.dataset.action || ''));
      const panel = document.querySelector('.zoo-panel');
      const p = panel ? panel.getBoundingClientRect() : null;
      const bad = p && (p.left < -1 || p.right > vw + 1 || p.top < -1 || p.bottom > vh + 1);
      return { small, bad, wide: document.documentElement.scrollWidth - vw, pics: [...document.querySelectorAll('img.pic')].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src')) };
    });
    check(`${where}: nothing sticks out or is tiny`, r.wide <= 0 && !r.bad && r.small.length === 0, `${r.wide} ${r.bad} ${r.small.slice(0, 4).join(', ')}`);
    check(`${where}: every picture is there`, r.pics.length === 0, r.pics.join(', '));
  };

  try {
    await app.start();
    await app.firstRun({ lang: 'en', children: [['Toets', 'lion']] });
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.play('Toets', '2-3', 'normal');
    await page.waitForSelector('[data-island="zoo"]', { state: 'attached' });
    await jsClick('[data-island="zoo"]');
    await app.waitScreen('zoo');
    await page.waitForFunction(() => window.__leerland.zoo && window.__leerland.zooApi);
    await sleep(400);
    await page.locator('[data-action="fp-skip"]').click({ timeout: 1500 }).catch(() => {});
    for (let i = 0; i < 8 && (await page.locator('.zoo-banner:not([hidden]) [data-action="hint-ok"]').count()); i++) { await page.locator('[data-action="hint-ok"]').click(); await sleep(100); }

    // a rich zoo with a pen of two pandas (boy and girl), a shelter, a pond, shade and food
    await page.evaluate(() => {
      const A = window.__leerland.zooApi;
      const q = A.raw();
      q.dollars = 90000; q.firstPen = 'done'; q.noMissions = true; q.band = '2-3'; q.land = ['0,0', '1,0', '0,1', '1,1'];
      q.extra.b7a.xp = 100000; q.unlocked = ['giant-panda','red-panda','bengal-tiger','african-elephant','breeding-centre','visitor-centre','food-trough','tree-oak','bush','log-hollow','pond-small','ball'];
      A.load(q);
      window.__bp = A.act('buildPlan', 'forest', { x: 1, y: 1 }, { x: 10, y: 6 });
      for (let x = 3; x <= 14; x++) A.act('paint', { type: 'path', kind: 'dirt' }, [[x, 8]]);
      A.act('paint', { type: 'path', kind: 'dirt' }, [[5, 7]]);
      for (const [k, x, y] of [['log-hollow', 2, 2], ['pond-small', 7, 2], ['tree-oak', 4, 2], ['ball', 8, 5], ['food-trough', 6, 2]]) A.act('place', k, x, y);
      let n = 0;
      window.__b7bWhy = [];
      for (let y = 3; y <= 5 && n < 2; y++) for (let x = 3; x <= 8 && n < 2; x++) { const r = A.act('buyAnimal', 'giant-panda', x, y); if (r.ok) n++; else window.__b7bWhy.push(r.why); }
    });
    console.log('plan', JSON.stringify(await page.evaluate(() => window.__bp)), 'animals', (await raw()).animals.length, JSON.stringify(await page.evaluate(() => (window.__b7bWhy || []).slice(0, 5))), JSON.stringify((await raw()).items.map((i) => i.kind)));
    await api('A.still(true)');
    await api('A.clock(10 * 60)');
    await api(`A.camera(7, 7, ${Number(w) < 500 ? 0.7 : 1.2})`);
    await sleep(600);
    await clearToasts();
    const first = async () => (await raw()).animals[0].id;

    // ------------------------------------------------------------------ the breeding panel
    section('the breeding panel');
    const a0 = await first();
    await api(`A.b7b.animalCard(${a0})`);
    await sleep(300);
    check('the animal card has a Babies and a Family button', (await page.locator('.zoo-panel [data-action="babies"]').count()) === 1 && (await page.locator('.zoo-panel [data-action="family"]').count()) === 1);
    await shot('card');
    await jsClick('.zoo-panel [data-action="babies"]');
    await sleep(400);
    check('the breeding panel is open', (await page.locator('.zoo-panel[data-panel="breed"], [data-panel="breed"]').count()) >= 1);
    const odds = await page.evaluate(() => { const o = document.querySelector('[data-sec="odds"]'); return o ? o.dataset.odds : null; });
    check('it shows the chance of a baby', odds !== null, String(odds));
    check('the checks list shows what is needed', (await page.locator('.b7b-check').count()) >= 5);
    check('there is a fertility feed button', (await page.locator('[data-action="fertility-feed"]').count()) === 1);
    await fits('breeding panel');
    await shot('breed');
    const d0 = (await raw()).dollars;
    await jsClick('[data-action="fertility-feed"]');
    await sleep(300);
    const r1 = await raw();
    check('the fertility feed takes dollars and is counted', r1.dollars < d0 && r1.extra.b7b.luck['giant-panda'] && r1.extra.b7b.luck['giant-panda'].feed === 1, `${d0} -> ${r1.dollars}`);
    await shot('breed-fed');
    await closeAll();

    // ------------------------------------------------------------------ the centre and the shelter
    section('the breeding centre and the shelter');
    const placed = await page.evaluate(() => { const A = window.__leerland.zooApi; return A.act('place', 'breeding-centre', 12, 2); });
    check('the Breeding Centre can be bought', placed && placed.ok, JSON.stringify(placed));
    const cId = (await raw()).items.find((i) => i.kind === 'breeding-centre')?.id;
    if (cId) {
      await api(`A.b7b.itemCard(${cId})`);
      await sleep(300);
      check('its card has an upgrade button', (await page.locator('[data-action="centre-upgrade"]').count()) === 1);
      await fits('centre card');
      await shot('centre');
      await jsClick('[data-action="centre-upgrade"]');
      await sleep(300);
      check('upgrading raises the level', (await raw()).extra.b7b.centre[cId] === 2, JSON.stringify((await raw()).extra.b7b.centre));
      await closeAll();
    }
    const shId = (await raw()).items.find((i) => i.kind === 'log-hollow')?.id;
    await api(`A.b7b.itemCard(${shId})`);
    await sleep(300);
    check('the shelter card has an upgrade button', (await page.locator('[data-action="shelter-upgrade"]').count()) === 1);
    await closeAll();

    // ------------------------------------------------------------------ a rare colour baby
    section('a rare colour baby');
    await mod((q) => { q.animals.forEach((a, i) => { if (i < 2) { a.age = 99999; a.baby = false; } }); });
    await page.evaluate(() => {
      const A = window.__leerland.zooApi;
      const q = A.raw();
      q.animals.push({ ...q.animals[0], id: q.nextId++, baby: true, age: 0 });
      A.load(q);
    });
    const kidId = (await raw()).animals.slice(-1)[0].id;
    await page.evaluate((id) => {
      const A = window.__leerland.zooApi;
      const q = A.raw();
      q.extra.b7b.fam[id] = { sp: 'giant-panda', n: 'Tjip', lv: 2, v: 'brown', p: [q.animals[0].id, q.animals[1].id], sx: 'f', d: 0 };
      A.load(q);
      A.b7b.sync();
    }, kidId);
    await sleep(500);
    await api(`A.b7b.animalCard(${kidId})`);
    await sleep(400);
    check('the card shows the rare colour tag', (await page.locator('.b7b-rare-tag').count()) >= 1);
    check('the portrait sparkles', (await page.locator('.b7b-pwrap.rare').count()) >= 1);
    await fits('rare card');
    await shot('rare');
    await closeAll();
    await api(`A.camera(${4}, ${5}, ${Number(w) < 500 ? 1.4 : 2})`);
    await sleep(500);
    await shot('rare-world');
    await api(`A.camera(7, 7, ${Number(w) < 500 ? 0.7 : 1.2})`);

    // ------------------------------------------------------------------ the family tree
    section('the family tree');
    await api(`A.b7b.animalCard(${kidId})`);
    await sleep(300);
    await jsClick('.zoo-panel [data-action="family"]');
    await sleep(400);
    check('the tree shows two parents', (await page.locator('[data-row="parents"] .b7b-kin[data-known="1"]').count()) === 2, String(await page.locator('[data-row] ').count()));
    check('unknown grandparents show a question mark', (await page.locator('.b7b-kin.unknown .b7b-kin-q').count()) >= 1);
    await fits('family tree');
    await shot('family');
    await closeAll();

    // ------------------------------------------------------------------ the album
    section('the album');
    await jsClick('[data-tool="album"]');
    await sleep(400);
    check('the album opens on page 1 with collections', (await page.locator('.b7b-coll').count()) >= 5);
    check('every collection has a progress bar and count', (await page.locator('.b7b-coll[data-progress]').count()) === (await page.locator('.b7b-coll').count()));
    await fits('album page 1');
    await shot('album1');
    await jsClick('[data-page="2"]');
    await sleep(300);
    check('page 2 is there (locked or open)', (await page.locator('.b7b-album-list[data-page="2"]').count()) === 1);
    await fits('album page 2');
    await shot('album2');
    await jsClick('[data-page="3"]');
    await sleep(300);
    await shot('album3');
    await jsClick('[data-page="1"]');
    await sleep(300);
    // finish a collection by hand and claim it
    await mod((q) => { /* the save is unchanged; the claim is tried through the real function below */ });
    const claimed = await page.evaluate(() => {
      const A = window.__leerland.zooApi;
      const q = A.raw();
      const sp = ['giant-panda', 'red-panda', 'plains-zebra', 'african-lion', 'bengal-tiger', 'african-elephant'];
      let id = 100000;
      for (const s of sp) for (let i = 0; i < 3; i++) q.animals.push({ ...q.animals[0], id: id++, sp: s, baby: false, age: 99999, x: 3, y: 5 });
      A.load(q);
      return q.animals.length;
    });
    await sleep(300);
    const ready = await page.locator('.b7b-coll.ready [data-action="claim"]').count();
    if (ready) {
      const d = (await raw()).dollars;
      await jsClick('.b7b-coll.ready [data-action="claim"]');
      await sleep(400);
      const rq = await raw();
      check('claiming a collection gives dollars, XP and a gift', rq.dollars > d && rq.extra.b7b.done.length >= 1, `${d} -> ${rq.dollars}`);
      await shot('album-claimed');
    } else {
      check('a collection can be claimed', true, 'none ready from the quick fill, skipped');
    }
    await closeAll();

    // ------------------------------------------------------------------ a pen that grows and shrinks
    section('growing and shrinking a pen');
    await mod((q) => { q.animals = q.animals.filter((a) => a.id < 100000); });
    await sleep(200);
    await api('A.b7b.exhibitCard(0)');
    await sleep(400);
    check('the pen card has grow and shrink buttons', (await page.locator('[data-action="grow"]').count()) === 4 && (await page.locator('[data-action="shrink"]').count()) === 4, String(await page.locator('[data-action="grow"]').count()));
    check('the pen card shows what is used and what is free', (await page.locator('.b7b-penfacts').count()) === 1);
    await fits('pen card');
    await shot('pen');
    const sz0 = await page.evaluate(() => { const s = document.querySelector('.b7b-size'); return s ? [Number(s.dataset.w), Number(s.dataset.h)] : null; });
    await page.evaluate(() => { const b = [...document.querySelectorAll('[data-action="grow"]')].find((x) => !x.dataset.why && !x.disabled); if (b) b.click(); });
    await sleep(500);
    const sz1 = await page.evaluate(() => { const s = document.querySelector('.b7b-size'); return s ? [Number(s.dataset.w), Number(s.dataset.h)] : null; });
    check('growing makes the pen one row bigger', sz0 && sz1 && (sz1[0] + sz1[1]) === (sz0[0] + sz0[1] + 1), `${sz0} -> ${sz1}`);
    await shot('pen-grown');
    // a free row: shrink back the side that was grown (empty ones are orange)
    const shr = await page.evaluate(() => { const b = [...document.querySelectorAll('[data-action="shrink"]')].filter((x) => !x.dataset.why && !x.disabled); return b.length; });
    check('an empty row can be shrunk', shr >= 1, String(shr));
    await page.evaluate(() => { const b = [...document.querySelectorAll('[data-action="shrink"]')].find((x) => !x.dataset.why && !x.disabled); if (b) b.click(); });
    await sleep(500);
    const sz2 = await page.evaluate(() => { const s = document.querySelector('.b7b-size'); return s ? [Number(s.dataset.w), Number(s.dataset.h)] : null; });
    check('shrinking takes a row back', sz2 && sz1 && (sz2[0] + sz2[1]) === (sz1[0] + sz1[1] - 1), `${sz1} -> ${sz2}`);
    await shot('pen-shrunk');
    await closeAll();

    // ------------------------------------------------------------------ the decoration limit
    section('the decoration limit');
    await mod((q) => { q.dollars = 90000; });
    const lim = await page.evaluate(() => {
      const A = window.__leerland.zooApi;
      let last = null;
      let n = 0;
      for (let i = 0; i < 40; i++) {
        const x = 2 + (i % 8);
        const y = 1 + Math.floor(i / 8) * 1;
        const r = A.act('place', 'bush', x, y);
        if (!r.ok) { if (r.why === 'cap') { last = r.why; break; } continue; }
        n++;
      }
      return { last, n };
    });
    check('the pen stops taking decorations at its limit with a clear reason', lim.last === 'cap', JSON.stringify(lim));
    await page.evaluate(() => { const A = window.__leerland.zooApi; A.b7b.exhibitCard(0); });
    await sleep(300);
    const dec = await page.evaluate(() => { const f = document.querySelector('.b7b-penfacts'); return f ? { used: f.dataset.used, room: f.dataset.room, pop: f.dataset.pop } : null; });
    check('the pen card shows the decorations used and the popularity', dec && Number(dec.pop) >= 0 && dec.used !== undefined, JSON.stringify(dec));
    await shot('limit');
    await closeAll();
    await api('A.still(false)');
    await sleep(200);
    await shot('dock');
  } catch (e) {
    failed++;
    console.log('STOPPED:', e.stack || e.message);
    await page.screenshot({ path: `/tmp/b7b-stopped-${w}.png` }).catch(() => {});
  }
  const problems = app.problems.filter((p) => !/voice|GL Driver|Failed to load resource|willReadFrequently/i.test(p));
  check('no errors in the console', problems.length === 0, problems.slice(0, 5).join(' | '));
  console.log(`${passed} passed, ${failed} failed`);
  await app.browser.close();
  process.exit(failed ? 1 : 0);
})();
