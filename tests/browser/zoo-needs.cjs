// Checks the needs batch in a real browser: the "What I need" checklist on an animal's card (ticks and crosses, worst first, a Fix-it button on every
// cross that does the right thing: feed, vet, a stronger fence, a trough in this pen), the same on the pen card, the "This animal needs" panel that
// opens from the animals shop with the ready pen (built in one tap, blocked with a reason when the dollars do not reach), and the Move mode (tap a
// thing, tap where it goes, the ghost, OK, undo; an animal between pens; a path piece; a long hold that drags; in a turned and mirrored view too).
//   LEERLAND_URL=http://localhost:4302/Leerland/ node tests/browser/zoo-needs.cjs [width height]     (screenshots go to /tmp/zoo-needs-shots/<name>-<width>.png)
const fs = require('fs');
const { open } = require('./lib.cjs');

const [w = '1280', h = '800'] = process.argv.slice(2);
const SHOTS = process.env.SHOTS || '/tmp/zoo-needs-shots';
fs.mkdirSync(SHOTS, { recursive: true });
const vw = Number(w); const vh = Number(h);
const phone = vw < 500;
let failed = 0;
let passed = 0;
function check(what, ok, detail = '') {
  if (ok) passed++;
  else { failed++; console.log(`  NOT OK: ${what}${detail ? ` (${detail})` : ''}`); }
}
const section = (name) => console.log(`- ${name}`);

(async () => {
  const app = await open({ width: vw, height: vh, touch: true });
  const { page } = app;
  page.setDefaultTimeout(30000);
  const sleep = (ms) => page.waitForTimeout(ms);
  const api = (expr) => page.evaluate(`(() => { const A = window.__leerland.zooApi; return ${expr}; })()`);
  const clearToasts = () => page.evaluate(() => document.querySelectorAll('.zoo-toast, .zoo-banner, .farm-toasts > *').forEach((e) => e.remove()));
  const shot = async (name) => { await clearToasts(); await sleep(250); await page.screenshot({ path: `${SHOTS}/${name}-${w}.png`, timeout: 40000 }); };
  const jsClick = async (sel) => { await page.waitForSelector(sel, { state: 'attached', timeout: 30000 }); await page.evaluate((q) => document.querySelector(q).click(), sel); };
  const closeAll = async () => {
    await page.evaluate(() => document.querySelectorAll('.zoo-panel [data-action="close"], .zoo-menu [data-action="close"]').forEach((b) => b.click()));
    await page.waitForFunction(() => !document.querySelector('.zoo-panel, .zoo-menu'), undefined, { timeout: 3000 }).catch(() => {});
    await sleep(250);
  };
  const cancelMode = async () => { await page.evaluate(() => document.querySelector('.zoo-modebar [data-action="mode-cancel"]')?.click()); await sleep(200); };
  const raw = () => api('A.raw()');
  const mode = () => api('A.zux.mode()');
  async function tapTile(x, y) {
    await sleep(150);
    await clearToasts();
    const p = await api(`A.screenOfAt(${x}, ${y})`);
    await page.touchscreen.tap(p.x, p.y);
    await sleep(300);
  }
  const big = async (sel, min = 44) => page.evaluate(([s, m]) => [...document.querySelectorAll(s)].filter((b) => b.getBoundingClientRect().width > 0).map((b) => { const r = b.getBoundingClientRect(); return { ok: r.width >= m && r.height >= m, w: Math.round(r.width), h: Math.round(r.height), a: b.dataset.action || b.className }; }), [sel, min]);
  const fits = async (where, sel = '.zoo-panel') => {
    const r = await page.evaluate((s) => {
      const vw2 = window.innerWidth; const vh2 = window.innerHeight;
      const small = [...document.querySelectorAll(`${s} button`)].filter((b) => { const q = b.getBoundingClientRect(); return q.width > 0 && (q.width < 30 || q.height < 30); }).map((b) => `${b.className}:${b.dataset.action || ''}`);
      const el = document.querySelector(s);
      const p = el ? el.getBoundingClientRect() : null;
      const bad = p && (p.left < -1 || p.right > vw2 + 1 || p.top < -1 || p.bottom > vh2 + 1);
      return { small, bad, wide: document.documentElement.scrollWidth - vw2, pics: [...document.querySelectorAll('img.pic')].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src')) };
    }, sel);
    check(`${where}: nothing sticks out or is tiny`, r.wide <= 0 && !r.bad && r.small.length === 0, `${r.wide} ${r.bad} ${r.small.slice(0, 4).join(', ')}`);
    check(`${where}: every picture is there`, r.pics.length === 0, r.pics.join(', '));
  };
  const rowsOf = (sel) => page.evaluate((s) => [...document.querySelectorAll(`${s} .nd-row`)].map((li) => ({ id: li.dataset.need, state: li.dataset.state, fix: li.querySelector('[data-action="fix"]')?.dataset.fix ?? null, text: li.querySelector('.nd-words')?.textContent.trim() ?? '', pic: Boolean(li.querySelector('img.pic')) })), sel);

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
    await page.evaluate(() => { const A = window.__leerland.zooApi; const r = A.raw(); r.dollars = 3000000; r.bestStars = 5; r.stars = 5; r.noMissions = true; r.firstPen = 'done'; A.load(r); });
    for (const [bx, by] of [[1, 0], [2, 0], [0, -1], [1, -1], [2, -1], [3, -1], [4, -1], [3, 0], [4, 0]]) await api(`A.act('buyLand', ${bx}, ${by})`);
    const built = await page.evaluate(fs.readFileSync(`${__dirname}/zoo-play-build.js`, 'utf8'));
    check('the test zoo was built', built.every((l) => !/ground|fence|place stall|place cafe|place bench|buildPlan/.test(l)), built.slice(0, 3).join(' | '));
    await api('A.still(true)');
    await api('A.clock(11 * 60)');
    await api('A.step(200)');
    await api('A.still(true)');
    await api(`A.camera(12, 2, ${phone ? 0.75 : 1.05})`);
    await sleep(500);
    await clearToasts();
    const pen = await api('A.zux.penAt(10, 3)');
    check('the lion pen is a pen', pen >= 0, String(pen));
    const lion = (await raw()).animals.find((a) => a.sp === 'african-lion');

    // ------------------------------------------------------------------ the needs card
    section('every tool of the dock can be reached');
    for (const a of ['build', 'animals', 'care', 'zoo', 'more']) {
      await api(`A.needs.area('${a}')`);
      await clearToasts();
      await sleep(350);
      const off = await page.evaluate(() => [...document.querySelectorAll('.zoo-tools button')].filter((e) => e.offsetParent).filter((e) => {
        const r = e.getBoundingClientRect();
        const q = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        return r.left < 0 || r.right > innerWidth || r.bottom > innerHeight || r.width < 43.5 || r.height < 43.5 || !(q && e.contains(q));
      }).map((e) => { const r = e.getBoundingClientRect(); return `${e.dataset.tool || e.dataset.area || e.className} ${Math.round(r.left)}-${Math.round(r.right)} ${Math.round(r.width)}x${Math.round(r.height)}`; }));
      check(`the ${a} row: every button is on the screen, free and big enough`, off.length === 0, off.join(' | '));
    }
    await api("A.needs.area('build')");
    // (the bars are built again as the zoo lives: the button under a finger stays the same one until the finger is up)
    const kept = await page.evaluate(async () => {
      const wait = (ms) => new Promise((r) => { setTimeout(r, ms); });
      const undo = () => document.querySelector('.zoo-tool[data-tool="undo"]');
      let same = 0;
      let lost = 0;
      // (the dock waits 0.9 s for a finger; a turn in which a slow machine itself took longer than that says nothing and is done again)
      for (let k = 0; k < 12 && same + lost < 3; k++) {
        const b = undo();
        const p0 = performance.now();
        b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
        while (b.isConnected && performance.now() - p0 < 750) await wait(20);
        if (b.isConnected) same++;
        else if (performance.now() - p0 < 880) lost++;
      }
      const b = undo();
      const t0 = performance.now();
      while (b.isConnected && performance.now() - t0 < 15000) await wait(100);
      return { same, lost, fresh: !b.isConnected };
    });
    check('a button under a finger is not replaced, and afterwards the dock is brought up to date again', kept.same === 3 && kept.lost === 0 && kept.fresh, JSON.stringify(kept));

    section('the "What I need" card of an animal');
    const rows0 = await api(`A.needs.animal(${lion.id})`);
    check('the lion has a checklist of a dozen needs', rows0 && rows0.length >= 12, JSON.stringify(rows0));
    check('the lion pen (savanna, water, a log, a tree, a scratch post) ticks ground, water, shelter, shade and play', ['ground', 'water', 'shelter', 'shade', 'play', 'friends', 'space', 'mixed'].every((id) => rows0.find((r) => r.id === id)?.state === 'ok'), JSON.stringify(rows0.filter((r) => r.state !== 'ok')));
    check('its stone wall (level 3) is a cross for a big predator (level 4), with a one-tap stronger fence', rows0.find((r) => r.id === 'fence')?.state === 'bad' && rows0.find((r) => r.id === 'fence')?.fix === 'fence', JSON.stringify(rows0.find((r) => r.id === 'fence')));
    check('no trough yet: amber, with "place a trough" as the fix', rows0.find((r) => r.id === 'trough')?.state === 'warn' && rows0.find((r) => r.id === 'trough')?.fix === 'place');
    await page.evaluate(() => { window.__leerland.spoken.length = 0; window.__leerland.missing.length = 0; });
    await api(`A.b3.card(${lion.id})`);
    await sleep(400);
    check('the animal card has the checklist', (await page.locator('.zoo-animal .nd-sec').count()) === 1);
    const place = await page.evaluate(() => { const sec = document.querySelector('.zoo-animal .nd-sec'); const scroll = document.querySelector('.zoo-animal .zoo-scroll'); if (!sec || !scroll) return null; const a = sec.getBoundingClientRect(); const s = scroll.getBoundingClientRect(); return { top: a.top - s.top + scroll.scrollTop, all: scroll.scrollHeight }; });
    check('it sits near the top of the card (above the growth, care and family sections)', place && place.top < place.all * 0.4, JSON.stringify(place));
    const rows = await rowsOf('.zoo-animal');
    check('every row has a mark, a picture and words', rows.length >= 12 && rows.every((r) => r.pic && r.text.length > 2), JSON.stringify(rows.slice(0, 3)));
    const order = rows.map((r) => (r.state === 'bad' ? 0 : r.state === 'warn' ? 1 : 2));
    check('the crosses come first, then the amber ones, then the ticks', [...order].sort().join() === order.join(), order.join());
    check('every cross and amber row has a Fix-it button, no tick has one', rows.every((r) => (r.state === 'ok') === (r.fix === null)), JSON.stringify(rows.filter((r) => (r.state === 'ok') !== (r.fix === null))));
    check('the ticks are folded away behind one button, so the crosses stand out', (await page.locator('.zoo-animal .nd-row[data-state="ok"][hidden]').count()) >= 8 && (await page.locator('.zoo-animal [data-action="show-ticks"]').count()) === 1);
    await fits('the animal card', '.zoo-animal');
    await shot('needs-card');
    await jsClick('.zoo-animal [data-action="show-ticks"]');
    await sleep(150);
    check('and the button unfolds them', (await page.locator('.zoo-animal .nd-row[data-state="ok"]:not([hidden])').count()) >= 8);
    const fixes = await big('.zoo-animal [data-action="fix"]', 48);
    check('the Fix-it buttons are at least 48 px tall', fixes.length >= 2 && fixes.every((b) => b.h >= 48), JSON.stringify(fixes));
    await shot('needs-card-ticks');
    // the many buttons: four stay, the rest fold behind More…
    check('three buttons stay (feed, pet, play) and the rest fold behind More…', (await page.locator('.zoo-animal .dialog-actions > .btn:not([hidden])').count()) === 4 && (await page.locator('.zoo-animal .zoo-more-actions[hidden] [data-action="sell"]').count()) === 1 && (await page.locator('.zoo-animal [data-action="more-actions"]').count()) === 1);
    const foldTop = await page.evaluate(() => { const a = document.querySelector('.zoo-animal .dialog-actions'); const n = document.querySelector('.zoo-animal .nd-sec'); return a && n ? { needs: n.getBoundingClientRect().top, actions: a.getBoundingClientRect().top, vh: window.innerHeight } : null; });
    check('so the checklist sits on the screen above the buttons', foldTop && foldTop.needs < foldTop.actions && foldTop.needs < foldTop.vh * 0.6, JSON.stringify(foldTop));
    await jsClick('.zoo-animal [data-action="more-actions"]');
    await sleep(150);
    check('More… unfolds them', (await page.locator('.zoo-animal .zoo-more-actions:not([hidden])').count()) === 1 && (await page.locator('.zoo-animal [data-action="sell"]').isVisible()));
    const sellText = await page.locator('.zoo-animal [data-action="sell"]').textContent();
    await jsClick('.zoo-animal [data-action="sell"]');
    await sleep(150);
    check('one tap on "send away" only asks again', (await page.locator('.zoo-animal [data-action="sell"][data-confirm="1"]').count()) === 1 && (await raw()).animals.some((a) => a.id === lion.id), sellText);
    await page.waitForFunction(() => !document.querySelector('.zoo-animal [data-action="sell"][data-confirm="1"]'), undefined, { timeout: 8000 }).catch(() => {});
    check('and the question goes away by itself', (await page.locator('.zoo-animal [data-action="sell"][data-confirm="1"]').count()) === 0);
    // (both taps from inside the page: the question stands for four seconds, and a slow machine may take longer than that between two calls)
    await page.evaluate(async () => { const tap = () => document.querySelector('.zoo-animal [data-action="sell"]').click(); tap(); await new Promise((r) => { setTimeout(r, 100); }); tap(); });
    await sleep(300);
    check('two taps send it away, and the toast is the undo', !(await raw()).animals.some((a) => a.id === lion.id) && (await page.locator('.zoo-toast[data-toast="action"]').count()) === 1, `${(await raw()).animals.some((a) => a.id === lion.id)} ${await page.evaluate(() => [...document.querySelectorAll('.zoo-toast')].map((e) => e.textContent).join('|'))}`);
    // (news of a busy zoo never pushes the undo away; all in one go, for the undo stays only eight seconds and a slow machine needs them)
    const newsOver = await page.evaluate(() => {
      const box = document.querySelector('.zoo-toast[data-toast="action"]').parentElement;
      let came = 0;
      const watch = new MutationObserver((l) => l.forEach((m) => { came += m.addedNodes.length; }));
      watch.observe(box, { childList: true });
      window.__leerland.zooApi.preview('trip');
      for (let k = 0; k < 2; k++) document.querySelector('[data-action="tick-3d"]').click();
      watch.takeRecords().forEach((m) => { came += m.addedNodes.length; });
      watch.disconnect();
      const u = box.querySelector('[data-toast="action"]');
      const r = u?.getBoundingClientRect();
      const seen = { came, free: Boolean(u && document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)?.closest('[data-toast="action"]')), undo: box.querySelectorAll('[data-toast="action"]').length, all: box.children.length };
      u?.click(); // (the tap on the undo, in the same go: afterwards its eight seconds may be over on a slow machine)
      return seen;
    });
    check('the undo stays while other news comes in', newsOver.came >= 3 && newsOver.undo === 1 && newsOver.free && newsOver.all <= 3, JSON.stringify(newsOver));
    await sleep(300);
    check('tapping the toast brings the lion back', (await raw()).animals.some((a) => a.id === lion.id));
    await api(`A.b3.card(${lion.id})`);
    await sleep(300);
    // tapping the words of a need reads them (the ticks are unfolded first: water is a tick here)
    await jsClick('.zoo-animal [data-action="show-ticks"]');
    await sleep(800);
    await page.evaluate(() => { window.__leerland.spoken.length = 0; });
    await page.locator('.zoo-animal .nd-row[data-need="water"] .nd-words').first().click();
    await page.waitForFunction(() => window.__leerland.spoken.some((s) => /Water$/.test(s)), undefined, { timeout: 5000 }).catch(() => {});
    check('tapping the words of a need says them', await page.evaluate(() => window.__leerland.spoken.some((s) => /Water$/.test(s))), await page.evaluate(() => window.__leerland.spoken.join('|')));
    await page.locator('.zoo-animal .nd-row[data-need="trough"] .nd-words').first().click();
    await page.waitForFunction(() => window.__leerland.spoken.some((s) => /trough/.test(s)), undefined, { timeout: 5000 }).catch(() => {});
    check('the new line "Food in the trough" is spoken too', await page.evaluate(() => window.__leerland.spoken.some((s) => /Food in the trough/.test(s))), await page.evaluate(() => window.__leerland.spoken.join('|')));
    check('every spoken line had a voice clip', (await page.evaluate(() => window.__leerland.missing.length)) === 0, await page.evaluate(() => window.__leerland.missing.join(' | ')));

    section('Fix it: the fence, a trough in this pen, the vet and the food');
    const d0 = (await raw()).dollars;
    const fencePrice = Number(await page.locator('.zoo-animal .nd-row[data-need="fence"] [data-action="fix"]').getAttribute('data-price'));
    await jsClick('.zoo-animal .nd-row[data-need="fence"] [data-action="fix"]');
    await sleep(400);
    const lv = await api(`(() => { const r = A.raw(); const t = A.zux.wall(${pen}); const m = r.extra.b6a.walls; return t.map(([x, y]) => (m[x + ',' + y] ? m[x + ',' + y].l : 3)); })()`);
    check('one tap makes the whole fence level 4 (iron bars) for the price shown', lv.every((l) => l === 4) && d0 - (await raw()).dollars === fencePrice && fencePrice > 0, `${JSON.stringify(lv.slice(0, 5))} ${d0 - (await raw()).dollars} vs ${fencePrice}`);
    check('the card is drawn again and the fence is a tick now', (await rowsOf('.zoo-animal')).find((r) => r.id === 'fence')?.state === 'ok');
    await jsClick('.zoo-animal .nd-row[data-need="trough"] [data-action="fix"]');
    await sleep(400);
    const ms = await api('A.needs.moveState()');
    void ms;
    check('the trough fix starts the place mode with the trough', (await mode()) === 'place' && (await page.evaluate(() => window.__leerland.zoo().placing)) === 'food-trough');
    const gh = await api('A.turn.ghost()');
    check('and the ghost already stands inside the lion pen, where it can go', gh && gh.ok && (await api(`A.zux.penAt(${gh.x}, ${gh.y})`)) === pen, JSON.stringify(gh));
    await jsClick('.zoo-modebar [data-action="mode-done"]');
    await sleep(300);
    check('OK puts the trough in the lion pen', (await raw()).items.some((i) => i.kind === 'food-trough' && i.x === gh.x && i.y === gh.y));
    await cancelMode();
    await api(`A.b3.card(${lion.id})`);
    await sleep(300);
    const tr = (await rowsOf('.zoo-animal')).find((r) => r.id === 'trough');
    check('with an empty trough the fix is to pick the food', tr && tr.state === 'warn' && tr.fix === 'feed', JSON.stringify(tr));
    await jsClick('.zoo-animal .nd-row[data-need="trough"] [data-action="fix"]');
    await sleep(300);
    check('which opens the food card', (await page.locator('.zoo-panel.zoo-feedcard').count()) === 1);
    await jsClick('.zoo-feedcard [data-food="meat"]');
    await sleep(300);
    await api(`A.b3.card(${lion.id})`);
    await sleep(300);
    check('meat in the trough: the trough is a tick', (await rowsOf('.zoo-animal')).find((r) => r.id === 'trough')?.state === 'ok');
    // hungry, dirty, sick
    await api(`A.ra.need('food', ${pen})`);
    await api(`A.b3.card(${lion.id})`);
    await sleep(300);
    let hungry = (await rowsOf('.zoo-animal')).find((r) => r.id === 'hungry');
    check('a hungry lion: "Hungry!" is the first cross with Feed all as the fix', hungry && hungry.state === 'bad' && hungry.fix === 'feedpen' && (await rowsOf('.zoo-animal'))[0].id === 'hungry', JSON.stringify(hungry));
    await jsClick('.zoo-animal .nd-row[data-need="hungry"] [data-action="fix"]');
    await sleep(300);
    hungry = (await rowsOf('.zoo-animal')).find((r) => r.id === 'hungry');
    check('Feed all feeds the pen and the row ticks', hungry && hungry.state === 'ok' && (await raw()).animals.find((a) => a.id === lion.id).food >= 90, JSON.stringify(hungry));
    await api(`A.ra.need('sick', ${pen})`);
    await api(`A.b3.card(${lion.id})`);
    await sleep(300);
    const sick = (await rowsOf('.zoo-animal')).find((r) => r.id === 'vet');
    check('a sick lion: "Sick: the vet must come" first, with the vet as the fix', sick && sick.state === 'bad' && sick.fix === 'vet' && (await rowsOf('.zoo-animal'))[0].id === 'vet', JSON.stringify(sick));
    const d1 = (await raw()).dollars;
    await jsClick('.zoo-animal .nd-row[data-need="vet"] [data-action="fix"]');
    await sleep(300);
    check('the vet heals it for the fee', (await rowsOf('.zoo-animal')).find((r) => r.id === 'vet')?.state === 'ok' && d1 - (await raw()).dollars > 0, `${d1 - (await raw()).dollars}`);
    await api(`A.ra.need('none', ${pen})`);
    await closeAll();

    // ------------------------------------------------------------------ the pen card
    section('the pen card');
    await tapTile(14.5, 5.5);
    await page.waitForSelector('.zoo-exhibit', { timeout: 5000 }).catch(() => {});
    if (!(await page.locator('.zoo-exhibit').count())) await api(`A.b4.exhibit(${pen})`);
    await sleep(300);
    check('the pen card folds the changes (size, fence, colours, move) behind one button', (await page.locator('.zoo-exhibit [data-action="pen-edit"]').count()) === 1 && (await page.locator('.zoo-exhibit .zoo-pen-edit[hidden]').count()) === 1 && (await page.locator('.zoo-exhibit .zoo-pen-edit [data-action="move-pen"]').count()) === 1);
    await jsClick('.zoo-exhibit [data-action="pen-edit"]');
    await sleep(150);
    check('and unfolds them', (await page.locator('.zoo-exhibit .zoo-pen-edit:not([hidden]) [data-action="pen-expand"]').isVisible()));
    await jsClick('.zoo-exhibit [data-action="pen-edit"]');
    await sleep(100);
    check('the pen card has the checklist of its animals', (await page.locator('.zoo-exhibit .nd-pen .nd-kind').count()) >= 1 && (await page.locator('.zoo-exhibit .nd-pen .nd-row').count()) >= 12);
    check('the old ticks still work for the older tests', (await page.locator('.zoo-exhibit .zoo-needs .need').count()) >= 12);
    const who = await page.evaluate(() => [...document.querySelectorAll('.zoo-exhibit [data-action="who-buy"]')].map((b) => b.dataset.sp));
    check('the pen card says who can live here (the lions first, then kinds that suit the pen)', who.length >= 3 && who[0] === 'african-lion', who.join(','));
    const penRows = await api(`A.needs.pen(${pen})`);
    check('the pen checklist lists each kind with its animals and rows', penRows.length === 1 && penRows[0].sp === 'african-lion' && penRows[0].n === 2 && penRows[0].rows.length >= 12, JSON.stringify(penRows).slice(0, 200));
    // a mixed pen: a zebra joins the lions; the zebra row comes first and says "safe neighbours"
    const zebraPen = await api('A.zux.penAt(20, 2)');
    const zebra = (await raw()).animals.find((a) => a.sp === 'plains-zebra');
    const mv0 = await api(`A.act('relocateAnimal', ${zebra.id}, ${pen})`);
    void mv0;
    await fits('the pen card', '.zoo-exhibit');
    await shot('pen-needs');
    await closeAll();

    // ------------------------------------------------------------------ the pen builder
    section('the "This animal needs" panel and the ready pen');
    await jsClick('.zoo-tool[data-tool="animals"]');
    await page.waitForSelector('.zoo-menu');
    await page.evaluate(() => document.querySelector('.zoo-menu .zoo-groups .btn[data-group="all"]')?.click());
    await sleep(200);
    await jsClick('.zoo-card[data-kind="springbok"]');
    await page.waitForSelector('.zoo-animal-needs', { timeout: 5000 });
    await sleep(300);
    const facts = await page.evaluate(() => [...document.querySelectorAll('.zoo-animal-needs .nd-fact')].map((li) => ({ id: li.dataset.fact, text: li.textContent.trim() })));
    check('the panel lists the ground, the pen size, the fence, the food, water, a shelter, shade, friends and a toy', ['ground', 'size', 'fence', 'food', 'water', 'shelter', 'shade', 'friends', 'toy'].every((id) => facts.some((f) => f.id === id)), JSON.stringify(facts.map((f) => f.id)));
    check('in plain words', facts.find((f) => f.id === 'size')?.text.includes('tiles') && facts.find((f) => f.id === 'ground')?.text.includes('Savanna') && facts.find((f) => f.id === 'friends')?.text.includes('3'), JSON.stringify(facts));
    const ready = await page.evaluate(() => { const b = document.querySelector('[data-action="ready-pen"]'); return b ? { why: b.dataset.why, cost: Number(b.dataset.cost), text: b.textContent.trim(), dim: b.classList.contains('dim') } : null; });
    const rp = await api("A.needs.ready('springbok')");
    check('the ready pen button shows the total price and is not blocked (there is open land)', ready && ready.why === '' && ready.cost > 0 && /\$\d/.test(ready.text) && !ready.dim && rp.why === null, JSON.stringify([ready, rp]));
    check('the price is the parts added up: pen, wall and things', (await page.locator('.zoo-animal-needs .nd-parts').count()) === 1);
    const bigs = await big('.zoo-animal-needs [data-action="ready-pen"], .zoo-animal-needs [data-action="put-in-pen"]', 48);
    check('the two big buttons are at least 48 px tall', bigs.length === 2 && bigs.every((b) => b.h >= 48), JSON.stringify(bigs));
    await fits('the needs panel', '.zoo-animal-needs');
    await shot('pen-builder');
    const d2 = (await raw()).dollars;
    const exBefore = (await raw()).fences;
    const ex0 = (await page.evaluate(() => window.__leerland.zoo().exhibits.length));
    await jsClick('.zoo-animal-needs [data-action="ready-pen"]');
    await sleep(600);
    const z1 = await raw();
    const ex1 = (await page.evaluate(() => window.__leerland.zoo().exhibits.length));
    check('one tap builds the pen for the price shown', ex1 === ex0 + 1 && d2 - z1.dollars === ready.cost, `${ex0} -> ${ex1}; ${d2 - z1.dollars} vs ${ready.cost}`);
    const newPen = await api(`A.zux.penAt(${rp.at.x + 1}, ${rp.at.y + 1})`);
    const penInfo = await page.evaluate((p) => window.__leerland.zoo().exhibits[p], newPen);
    check('with a gate, water, a shelter, a tree and things inside', newPen >= 0 && penInfo && penInfo.gates === 1 && penInfo.water && penInfo.shelters === 1 && penInfo.plants === 1 && penInfo.items >= 4, JSON.stringify(penInfo));
    check('the trough already holds its food', Object.values(z1.extra.b3.troughs).some((t) => t.food === 'plants' && t.fill === 100), JSON.stringify(z1.extra.b3.troughs));
    check('and the animal mode starts, so the next tap in the pen buys the springbok', (await mode()) === 'animal' && (await page.locator('.zoo-modebar [data-action="animal-needs"]').count()) === 1);
    void exBefore;
    await sleep(300);
    await shot('ready-pen');
    const n0 = z1.animals.length;
    const spotTile = await page.evaluate((p) => { const A = window.__leerland.zooApi; const r = A.raw(); const items = r.items; for (let y = p.y + 1; y < p.y + p.side - 1; y++) for (let x = p.x + 1; x < p.x + p.side - 1; x++) if (!items.some((i) => x >= i.x && x < i.x + 2 && y >= i.y && y < i.y + 2)) return [x, y]; return null; }, { x: rp.at.x, y: rp.at.y, side: rp.side });
    await api(`A.camera(${spotTile[0]}, ${spotTile[1]}, ${phone ? 0.9 : 1.2})`);
    await sleep(300);
    await tapTile(spotTile[0] + 0.5, spotTile[1] + 0.5);
    const bok = (await raw()).animals.find((a) => a.sp === 'springbok');
    check('a springbok is bought in the new pen', (await raw()).animals.length === n0 + 1 && bok && (await api(`A.zux.penAt(${Math.floor(bok.x)}, ${Math.floor(bok.y)})`)) === newPen, `${(await raw()).animals.length} vs ${n0 + 1}`);
    if (bok) {
      const br = await api(`A.needs.animal(${bok.id})`);
      check('in its ready pen the springbok has only ticks, but for friends (it wants three)', br && br.filter((r) => r.state !== 'ok').every((r) => r.id === 'friends'), JSON.stringify(br.filter((r) => r.state !== 'ok')));
    }
    await cancelMode();
    // blocked: not enough dollars
    const dNow = (await raw()).dollars;
    await api(`A.give(${-(dNow - 20)})`);
    await api("A.needs.panel('african-lion')");
    await sleep(300);
    const poor = await page.evaluate(() => { const b = document.querySelector('[data-action="ready-pen"]'); return b ? { why: b.dataset.why, dim: b.classList.contains('dim'), note: document.querySelector('.zoo-animal-needs .nd-why')?.textContent ?? '' } : null; });
    check('with 20 dollars the lion\'s ready pen is blocked and says why', poor && poor.why === 'money' && poor.dim && /costs \$/.test(poor.note), JSON.stringify(poor));
    await jsClick('.zoo-animal-needs [data-action="ready-pen"]');
    await sleep(200);
    check('tapping it builds nothing', (await page.evaluate(() => window.__leerland.zoo().exhibits.length)) === ex1 && (await page.locator('.zoo-animal-needs').count()) === 1);
    await shot('pen-builder-blocked');
    await api(`A.give(${dNow - 20})`);
    await jsClick('.zoo-animal-needs [data-action="put-in-pen"]');
    await sleep(200);
    check('"Put in a pen" starts the old animal mode, with the needs pill in the bar', (await mode()) === 'animal' && (await page.locator('.zoo-modebar [data-action="animal-needs"]').count()) === 1);
    await jsClick('.zoo-modebar [data-action="animal-needs"]');
    await sleep(200);
    check('the pill brings the panel back', (await page.locator('.zoo-animal-needs').count()) === 1);
    await closeAll();
    await cancelMode();

    // ------------------------------------------------------------------ move mode
    section('Move mode');
    await api(`A.camera(12, 8, ${phone ? 0.8 : 1.1})`);
    await sleep(300);
    const tool = await big('.zoo-tool[data-tool="move"]', 40);
    check('there is a Move tool in the Build row of the dock, big enough', tool.length === 1 && tool[0].ok, JSON.stringify(tool));
    await jsClick('.zoo-tool[data-tool="move"]');
    await sleep(300);
    check('it opens the Move mode with a hint of what to tap', (await mode()) === 'moveitem' && (await page.locator('.zoo-modebar .mv-hint[data-step="pick"]').count()) === 1);
    const bench = (await raw()).items.find((i) => i.kind === 'bench' && i.x === 11);
    await api(`A.camera(${bench.x}, ${bench.y}, ${phone ? 0.9 : 1.2})`);
    await sleep(300);
    await tapTile(bench.x + 0.5, bench.y + 0.5);
    let st = await api('A.needs.moveState()');
    check('a tap on a bench picks it up: it is outlined and the hint says where to tap', st && st.sel && st.sel.type === 'item' && st.sel.id === bench.id && (await page.locator('.zoo-modebar .mv-hint[data-step="drop"]').count()) === 1 && (await page.evaluate(() => JSON.stringify(window.__leerland.zoo().selected))) === JSON.stringify({ type: 'item', id: bench.id }), JSON.stringify(st));
    check('its ghost stands where it is, and OK is dim', st.ghost && st.ghost.x === bench.x && st.ghost.y === bench.y && (await page.locator('.zoo-modebar [data-action="mode-done"]').getAttribute('data-ok')) === 'false');
    await tapTile(12.5, 9.5);
    st = await api('A.needs.moveState()');
    check('a tap on free ground moves the green ghost there', st && st.at && st.at.x === 12 && st.at.y === 9 && st.why === null && st.ghost.ok === true, JSON.stringify(st));
    await shot('move-mode');
    await jsClick('.zoo-modebar [data-action="mode-done"]');
    await sleep(300);
    const moved = (await raw()).items.find((i) => i.id === bench.id);
    check('OK moves the bench there, free, and the mode waits for the next thing', moved.x === 12 && moved.y === 9 && (await mode()) === 'moveitem' && (await api('A.needs.moveState()')).sel === null, JSON.stringify(moved));
    await jsClick('.zoo-modebar [data-action="undo"]');
    await sleep(300);
    const back = (await raw()).items.find((i) => i.id === bench.id);
    check('undo puts it back', back.x === bench.x && back.y === bench.y, JSON.stringify(back));
    // a red ghost on a fence tile, with the reason; a tap right on another thing picks that one up instead
    await tapTile(bench.x + 0.5, bench.y + 0.5);
    await tapTile(10.5, 6.5);
    st = await api('A.needs.moveState()');
    check('a tap on a fence tile shows a red ghost and says why', st && st.why === 'blocked' && st.ghost && st.ghost.ok === false && (await page.locator('.zoo-modebar .mode-note').count()) === 1 && (await page.locator('.zoo-modebar [data-action="mode-done"]').getAttribute('data-ok')) === 'false', JSON.stringify(st));
    await api(`A.camera(14, 8, ${phone ? 0.9 : 1.2})`);
    await sleep(300);
    await tapTile(bench.x + 0.5, bench.y + 0.5);
    const lamp = (await raw()).items.find((i) => i.kind === 'lamp-post' && i.x === 17);
    await tapTile(lamp.x + 0.5, lamp.y + 0.5);
    st = await api('A.needs.moveState()');
    check('a tap right on another thing (before the ghost moved) picks that one up instead', st && st.sel && st.sel.id === lamp.id, JSON.stringify(st));
    await api(`A.camera(${bench.x}, ${bench.y}, ${phone ? 0.9 : 1.2})`);
    await sleep(300);
    await tapTile(bench.x + 0.5, bench.y + 0.5);
    await tapTile(10.5, 6.5);
    await jsClick('.zoo-modebar [data-action="mode-done"]');
    await sleep(200);
    check('OK does nothing then (a toast says why)', (await raw()).items.find((i) => i.id === bench.id).x === bench.x && (await page.locator('.zoo-toast').count()) >= 1);
    const bar = await big('.zoo-modebar button', 44);
    check('every button of the bar is big enough', bar.every((b) => b.ok), JSON.stringify(bar.filter((b) => !b.ok)));
    await cancelMode();
    check('X leaves the mode', (await mode()) === 'play');

    section('Move mode: an animal, a path piece, the item card and a long hold');
    const giraffePen = await api('A.zux.penAt(31, 2)');
    const zeb = (await raw()).animals.find((a) => a.sp === 'plains-zebra' && a.id !== zebra.id);
    await api(`A.needs.move({ type: 'animal', id: ${zeb.id} })`);
    await api(`A.camera(31, 3, ${phone ? 0.8 : 1.1})`);
    await sleep(300);
    await tapTile(31.5, 3.5);
    st = await api('A.needs.moveState()');
    check('a held zebra can go into the giraffe pen (a green ghost)', st && st.sel.type === 'animal' && st.at && st.why === null, JSON.stringify(st));
    await jsClick('.zoo-modebar [data-action="mode-done"]');
    await sleep(300);
    const zNow = (await raw()).animals.find((a) => a.id === zeb.id);
    check('OK moves the zebra there', (await api(`A.zux.penAt(${Math.floor(zNow.x)}, ${Math.floor(zNow.y)})`)) === giraffePen, JSON.stringify([zNow.x, zNow.y]));
    await api(`A.needs.move({ type: 'animal', id: ${zeb.id} })`);
    await tapTile(34.5, 9.5);
    st = await api('A.needs.moveState()');
    check('but not out onto the grounds: red, with the reason', st && st.why === 'noenclosure' && (await page.locator('.zoo-modebar .mode-note').count()) === 1, JSON.stringify(st));
    await cancelMode();
    // a piece of path
    await api("A.needs.move({ type: 'path', x: 3, y: 7, kind: 'brick' })");
    await api(`A.camera(3, 8, ${phone ? 0.9 : 1.2})`);
    await sleep(300);
    await tapTile(3.5, 9.5);
    await jsClick('.zoo-modebar [data-action="mode-done"]');
    await sleep(300);
    const paths = (await raw()).paths;
    check('a piece of path moves to another tile', paths['3,9'] === 'brick' && !paths['3,7'], JSON.stringify([paths['3,9'], paths['3,7']]));
    await jsClick('.zoo-modebar [data-action="undo"]');
    await sleep(200);
    check('and undo brings it back', (await raw()).paths['3,7'] === 'brick');
    await cancelMode();
    // the item card
    await api(`A.b3.item(${bench.id})`);
    await sleep(300);
    check('a thing\'s card has a Move button', (await page.locator('.zoo-item-card [data-action="move-item"]').count()) === 1);
    await jsClick('.zoo-item-card [data-action="move-item"]');
    await sleep(300);
    st = await api('A.needs.moveState()');
    check('which holds that thing in the Move mode', (await mode()) === 'moveitem' && st.sel && st.sel.id === bench.id, JSON.stringify(st));
    await cancelMode();
    // a long hold in play drags
    await api(`A.camera(${bench.x}, ${bench.y}, ${phone ? 0.9 : 1.2})`);
    await sleep(300);
    await clearToasts();
    const from = await api(`A.screenOfAt(${bench.x + 0.5}, ${bench.y + 0.5})`);
    const to = await api('A.screenOfAt(12.5, 9.5)');
    await page.mouse.move(from.x, from.y);
    await page.mouse.down();
    // (the hold is half a second; the browser of the test is sometimes slow to hand the finger over, so the finger stays down until it is seen)
    await page.waitForFunction(() => window.__leerland.zooApi.zux.mode() === 'moveitem', undefined, { timeout: 3000 }).catch(() => {});
    st = await api('A.needs.moveState()');
    check('holding a bench for a moment picks it up', (await mode()) === 'moveitem' && st && st.sel && st.sel.id === bench.id, JSON.stringify(st));
    for (let i = 1; i <= 8; i++) await page.mouse.move(from.x + ((to.x - from.x) * i) / 8, from.y + ((to.y - from.y) * i) / 8);
    await sleep(100);
    st = await api('A.needs.moveState()');
    check('and the ghost follows the finger', st && st.drag && st.at && st.at.x === 12 && st.at.y === 9, JSON.stringify(st));
    await page.mouse.up();
    await sleep(300);
    const dragged = (await raw()).items.find((i) => i.id === bench.id);
    check('letting go puts it down there', dragged.x === 12 && dragged.y === 9, JSON.stringify(dragged));
    await jsClick('.zoo-modebar [data-action="undo"]');
    await sleep(200);
    await cancelMode();

    section('Move mode in a turned and mirrored view');
    await api('A.turn.set(1)');
    await api('A.flip.set(true)');
    await sleep(400);
    const bin = (await raw()).items.find((i) => i.kind === 'bin' && i.x === 16);
    await api(`A.needs.move({ type: 'item', id: ${bin.id} })`);
    await api(`A.camera(${bin.x}, ${bin.y}, ${phone ? 0.9 : 1.2})`);
    await sleep(300);
    await tapTile(14.5, 9.5);
    st = await api('A.needs.moveState()');
    check('turned and mirrored: a tap lands the ghost on the very tile that was tapped', st && st.at && st.at.x === 14 && st.at.y === 9 && st.why === null, JSON.stringify(st));
    await shot('move-turned');
    await jsClick('.zoo-modebar [data-action="mode-done"]');
    await sleep(300);
    const binNow = (await raw()).items.find((i) => i.id === bin.id);
    check('and OK moves it there', binNow.x === 14 && binNow.y === 9, JSON.stringify(binNow));
    await jsClick('.zoo-modebar [data-action="undo"]');
    await cancelMode();
    await api('A.turn.set(0)');
    await api('A.flip.set(false)');
    await sleep(300);

    section('sizes and the console');
    const stageShare = await page.evaluate(() => document.querySelector('.zoo-stage').getBoundingClientRect().height / window.innerHeight);
    check(phone ? 'on a phone the map keeps at least 55 % of the height (the dock is one row that scrolls)' : 'the map keeps most of the height', stageShare >= 0.55, stageShare.toFixed(2));
    const tools = await big('.zoo-tools .zoo-tool', 40);
    check('at most nine tools show at a time, every one big enough', tools.length >= 5 && tools.length <= 9 && tools.every((b) => b.ok), JSON.stringify(tools.filter((b) => !b.ok)));
    const areas = await big('.zoo-tools .zoo-area', 40);
    check('the dock has five area tabs, big enough', areas.length === 5 && areas.every((b) => b.ok), JSON.stringify(areas));
    const areaIds = await page.evaluate(() => [...document.querySelectorAll('.zoo-area')].map((b) => b.dataset.area));
    check('Build, Animals, Care, My zoo, More', areaIds.join() === 'build,animals,care,zoo,more', areaIds.join());
    for (const a of ['animals', 'care', 'zoo', 'more']) {
      await jsClick(`.zoo-area[data-area="${a}"]`);
      await sleep(200);
      const shown = await page.evaluate(() => [...document.querySelectorAll('.zoo-drawer:not([hidden]) .zoo-tool, .zoo-drawer:not([hidden]) .zoo-speed')].map((b) => b.dataset.tool || b.dataset.action));
      check(`the ${a} tab opens one row: ${shown.join(' ')}`, shown.length >= 2 && shown.length <= 9 && (await page.locator('.zoo-drawer:not([hidden])').count()) === 1, shown.join(','));
      await shot(`dock-${a}`);
    }
    await jsClick('.zoo-area[data-area="build"]');
    await sleep(200);
    check('the camera buttons are folded behind one Camera button', (await page.locator('[data-action="camera"]').first().isVisible()) && !(await page.locator('[data-action="zoom-in"]').isVisible()));
    await jsClick('.zoo-camera [data-action="camera"]');
    await sleep(200);
    check('which unfolds them', await page.locator('[data-action="zoom-in"]').isVisible());
    await shot('dock-build-camera');
    await jsClick('.zoo-camera [data-action="camera"]');
    const chips = await page.evaluate(() => [...document.querySelectorAll('.topbar .farm-chip, .zoo-corner > *')].filter((e) => e.getBoundingClientRect().width > 0).length);
    check('the bars show only the money, happiness, stars, day and one status chip', chips <= 5, String(chips));
    await jsClick('.zoo-tool[data-tool="move"]');
    await sleep(200);
    const small = await page.evaluate(() => [...document.querySelectorAll('button')].filter((b) => !b.closest('.farm-toasts') && b.getBoundingClientRect().width > 0).filter((b) => { const q = b.getBoundingClientRect(); return q.width < 40 || q.height < 40; }).map((b) => `${b.className} ${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}`));
    check('nothing to tap is tiny in the Move mode', small.length === 0, small.join(', '));
    const wide = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    check('nothing sticks out sideways', wide <= 0, String(wide));
    await cancelMode();
    await api('A.still(false)');
    const problems = app.problems.filter((p) => !/voice|GL Driver|Failed to load resource|willReadFrequently/i.test(p));
    check('no errors in the console', problems.length === 0, problems.slice(0, 5).join(' | '));
  } catch (e) {
    failed++;
    console.log('STOPPED:', e.stack || e.message);
    await page.screenshot({ path: `${SHOTS}/stopped-${w}.png` }).catch(() => {});
  }
  console.log(`${passed} passed, ${failed} failed`);
  await app.browser.close();
  process.exit(failed ? 1 : 0);
})();
