// Checks the third batch of zoo additions in a real browser: babies (born, named, sent or moved), growing up (the four stages, the age line, slower old animals),
// food (the picker, the trough, wrong food refused), toys (the shop tab, the "likes" hints), the card album with its facts and the sound game.
//   node tests/browser/zoo-b3.cjs [width height]     (screenshots go to /tmp/zb3-<name>-<width>.png when SHOTS=1)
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
  const shot = async (name) => { if (process.env.SHOTS) { await clearToasts(); await sleep(150); await page.screenshot({ path: `/tmp/zb3-${name}-${w}.png`, timeout: 40000 }); } };
  const zoo = () => app.hook('L.zoo()');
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
  async function menu(cat) {
    await closeAll();
    await page.evaluate(() => document.querySelector('[data-action="mode-cancel"]')?.click());
    await sleep(100);
    await jsClick('.zoo-tool[data-tool="build"]');
    await page.waitForSelector('.zoo-menu');
    await jsClick(`.zoo-tab[data-cat="${cat}"]`);
    await sleep(250);
  }
  const openCard = async (id) => { await closeAll(); await api(`A.b3.card(${id})`); await page.waitForSelector('.zoo-animal'); await sleep(200); };

  try {
    await app.start();
    await app.firstRun({ lang: 'af', children: [['Toets', 'lion']] });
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
      q.dollars = 50000; q.bestStars = 5; q.stars = 5; q.firstPen = 'done'; q.noMissions = true; q.band = '2-3';
      A.load(q);
      window.__dbg = []; window.__dbg.push(A.act('buildPlan', 'savanna', { x: 1, y: 1 }, { x: 10, y: 6 }));
      // a path to the gate (so that the keeper can come) and the things of a home
      for (let y = 7; y <= 7; y++) A.act('paint', { type: 'path', kind: 'stone' }, [[5, y]]);
      for (const [k, x, y] of [['log-hollow', 2, 2], ['pond-small', 7, 2], ['tree-acacia', 4, 2], ['scratch-post', 2, 5], ['food-trough', 7, 5]]) window.__dbg.push([k, A.act('place', k, x, y)]);
      let n = 0;
      for (let y = 3; y <= 5 && n < 2; y++) for (let x = 3; x <= 8 && n < 2; x++) { const r = A.act('buyAnimal', 'plains-zebra', x, y); window.__dbg.push(r); if (r.ok) n++; }
      { A.act('buyAnimal', 'african-lion', 9, 3); const li = A.raw().animals.find((a) => a.sp === 'african-lion'); if (li) A.act('sellAnimal', li.id); }
    });
    let z = await zoo();
    const zebras = z.animals.filter((a) => a.sp === 'plains-zebra');
    console.log(JSON.stringify(await page.evaluate(() => window.__dbg)).slice(0,900));
    check('the test pen has two zebras, a trough and a shelter', zebras.length === 2 && z.items.some((i) => i.kind === 'food-trough') && z.items.some((i) => i.kind === 'log-hollow'), JSON.stringify(zebras.length));
    await api('A.still(true)');
    await api('A.clock(10 * 60)');
    await api('A.camera(6, 5, 1.6)');
    await sleep(500);
    await clearToasts();

    // ------------------------------------------------------------------ the animal card: age, food, toys
    section('the animal card');
    await openCard(zebras[0].id);
    check('the card shows an age line with the stage', (await page.locator('.zoo-animal .b3-age[data-stage="adult"]').count()) === 1, await page.locator('.zoo-animal .b3-age').innerText().catch(() => ''));
    check('the four stages are side by side with the animal\'s own lit', (await page.locator('.zoo-animal .b3-stage').count()) === 4 && (await page.locator('.zoo-animal .b3-stage.now[data-stage="adult"]').count()) === 1);
    check('a hunger meter, what it eats and what it likes', (await page.locator('.zoo-animal .m-food').count()) === 1 && (await page.locator('.zoo-animal .b3-eats .b3-eat[data-food="plants"]').count()) === 1 && (await page.locator('.zoo-animal .b3-likes .b3-like').count()) >= 3);
    check('there is a baby watch line that says what is missing or coming', (await page.locator('.zoo-animal .b3-watch').count()) === 1);
    check('the card has buttons for food and moving', (await page.locator('.zoo-animal [data-action="food-pick"]').count()) === 1 && (await page.locator('.zoo-animal [data-action="move-animal"]').count()) === 1);
    await fits('the animal card');

    section('age stages');
    for (const [age, stage] of [[0, 'baby'], [4, 'juvenile'], [10, 'adult'], [55, 'elderly']]) {
      await api(`A.b3.setAge(${zebras[1].id}, ${age})`);
      await openCard(zebras[1].id);
      check(`age ${age} is a ${stage}`, (await page.locator(`.zoo-animal .b3-age[data-stage="${stage}"]`).count()) === 1);
      if (stage === 'elderly') check('a retired animal has the kind note', (await page.locator('.zoo-animal .b3-grows').innerText()).length > 10);
    }
    await api(`A.b3.setAge(${zebras[1].id}, 4)`);
    await openCard(zebras[1].id);
    await shot('ages');
    await closeAll();

    section('food: the picker');
    await openCard(zebras[0].id);
    await page.locator('.zoo-animal [data-action="more-actions"]').click().catch(() => {});
    await page.locator('.zoo-animal [data-action="food-pick"]').click();
    await page.waitForSelector('.zoo-food');
    check('the picker offers five foods', (await page.locator('.zoo-food .b3-food').count()) === 5);
        const money1 = (await zoo()).dollars;
    await page.locator('.zoo-food [data-food="meat"]').click();
    await sleep(150);
    check('meat is refused with a friendly hint that says what is right', /plan/i.test(await page.locator('.b3-food-msg').innerText()) && (await page.locator('.b3-food-msg.no').count()) === 1, await page.locator('.b3-food-msg').innerText());
    check('a refusal costs nothing and nothing closes', (await page.locator('.zoo-food').count()) === 1 && (await zoo()).dollars === money1);
    await fits('the food picker');
    await shot('feeding');
    await page.evaluate(() => { const A = window.__leerland.zooApi; const r = A.raw(); for (const a of r.animals) a.happy = 50; A.load(r); });
    const happy0 = (await zoo()).animals.find((a) => a.id === zebras[0].id).happy;
    await page.locator('.zoo-food [data-food="plants"]').click();
    await sleep(200);
    check('plants are accepted and cheer it up', (await page.locator('.b3-food-msg.yes').count()) === 1 && (await zoo()).animals.find((a) => a.id === zebras[0].id).happy > happy0);
    await page.waitForFunction(() => !document.querySelector('.zoo-food'));
    check('the picker comes back to the animal card', (await page.locator('.zoo-animal').count()) === 1);
    check('the right and wrong picks are counted', (await api('A.b3.state()')).fedWrong === 0 && (await api('A.b3.state()')).fedRight >= 1);
    await closeAll();

    section('food: the trough');
    const trough = (await zoo()).items.find((i) => i.kind === 'food-trough');
    await api(`A.b3.item(${trough.id})`);
    await page.waitForSelector('.zoo-item-card .b3-trough');
    check('an empty trough says so', (await page.locator('.b3-trough[data-fill="0"]').count()) === 1);
    await page.locator('.b3-trough [data-action="trough-fill"]').click();
    await page.waitForSelector('.zoo-food');
    await page.locator('.zoo-food [data-food="fish"]').click();
    await sleep(150);
    check('fish are refused for zebras', (await page.locator('.b3-food-msg.no').count()) === 1 && (await api('A.b3.state()')).troughs[String(trough.id)] === undefined);
    await page.locator('.zoo-food [data-food="plants"]').click();
    await sleep(200);
    check('plants fill the trough', (await api('A.b3.state()')).troughs[String(trough.id)]?.fill === 100);
    await page.waitForFunction(() => !document.querySelector('.zoo-food'));
    check('the trough card shows it full', (await page.locator('.b3-trough[data-fill="100"]').count()) === 1);
    await fits('the trough card');
    await shot('trough');
    await closeAll();
    // the animals nibble from it
    await api('A.step(40)');
    check('the animals nibbled from the trough', (await api('A.b3.state()')).troughs[String(trough.id)].fill < 100);

    section('toys: the shop');
    await menu('toys');
    check('there is a Play and food tab with the trough, new toys and old ones', (await page.locator('.zoo-card[data-kind="food-trough"]').count()) === 1 && (await page.locator('.zoo-card[data-kind="puzzle-feeder"]').count()) === 1 && (await page.locator('.zoo-card[data-kind="toy-mirror"]').count()) === 1 && (await page.locator('.zoo-card[data-kind="ball"]').count()) === 1 && (await page.locator('.zoo-card[data-kind="scratch-post"]').count()) === 1);
    check('toys show who loves them', (await page.locator('.zoo-card[data-kind="scratch-post"] .b3-toyhint').count()) === 1 && /♥/.test(await page.locator('.zoo-card[data-kind="scratch-post"] .b3-toyhint').innerText()));
    check('a note explains the toys', (await page.locator('.b3-toys-help').count()) === 1);
    await fits('the toys shop');
    await shot('toys');
    const t0 = (await zoo()).items.length;
    await closeAll();
    await page.evaluate(() => document.querySelector('[data-action="mode-cancel"]')?.click());

    // ------------------------------------------------------------------ babies
    section('babies');
    check('there are no young animals yet', (await zoo()).animals.every((a) => !a.baby));
    await api(`A.b3.setAge(${zebras[1].id}, 10)`);
    for (let i = 0; i < 4 && !(await zoo()).animals.some((a) => a.baby); i++) { await api('A.b3.cheer()'); await clearToasts(); await api('A.step(905)'); }
    z = await zoo();
    console.log(JSON.stringify({ an: z.animals.map((a) => [a.sp, a.age, Math.round(a.happy), Math.round(a.health), Math.round(a.food), a.baby]), day: z.day }));
    const baby = z.animals.find((a) => a.baby);
    check('two happy zebras with a shelter had a baby', Boolean(baby) && baby.sp === 'plains-zebra' && z.stats.babies >= 1, `babies ${z.stats.babies}`);
    await clearToasts();
    await api("A.preview('baby')");
    await page.waitForSelector('.zoo-toast .name-baby', { timeout: 4000 }).catch(() => {});
    check('a name button is on the toast of a new baby', (await page.locator('.zoo-toast .name-baby').count()) >= 1);
    await page.evaluate(() => document.querySelectorAll('.zoo-toast .name-baby')[0]?.click());
    await page.waitForSelector('.zoo-baby-name');
    check('the toast button opens the name picker', (await page.locator('.zoo-baby-name').count()) === 1);
    await closeAll();
    await api('A.b3.cheer()');
    await api(`A.look(${Math.floor(baby.x)}, ${Math.floor(baby.y)}, 2.4)`);
    await sleep(600);
    await clearToasts();
    await shot('baby');
    await api(`A.b3.name(${baby.id})`);
    await page.waitForSelector('.zoo-baby-name');
    check('the name picker has a text box, ideas and a later button', (await page.locator('.zoo-baby-name .zoo-name-input').count()) === 1 && (await page.locator('.zoo-baby-name .idea').count()) === 6 && (await page.locator('.zoo-baby-name [data-action="name-later"]').count()) === 1);
    await fits('the name picker');
    await shot('naming');
    await page.locator('.zoo-baby-name .idea').first().click();
    const idea = await page.locator('.zoo-baby-name .zoo-name-input').inputValue();
    check('an idea fills the text box', idea.length > 1);
    await page.locator('.zoo-baby-name [data-action="name-save"]').click();
    await sleep(300);
    z = await zoo();
    check('the baby has the name, and the zoo counts it', (await api('A.raw()')).animals.find((a) => a.id === baby.id).name === idea && (await api('A.raw()')).extra.stats.named >= 1, idea);
    await closeAll();
    await openCard(baby.id);
    check('the baby card says baby and when it grows', (await page.locator('.zoo-animal .b3-age[data-stage="baby"]').count()) === 1 && (await page.locator('.zoo-animal .b3-grows').innerText()).length > 5);
    check('a baby can be sent away or moved', (await page.locator('.zoo-animal [data-action="sell"]').count()) === 1 && (await page.locator('.zoo-animal [data-action="move-animal"]').count()) === 1);
    // (the More fold stays as it was left on the card before: open it only when it is closed)
    if (!(await page.locator('.zoo-animal [data-action="move-animal"]').isVisible())) await page.locator('.zoo-animal [data-action="more-actions"]').click();
    await page.locator('.zoo-animal [data-action="move-animal"]').click();
    await page.waitForSelector('.zoo-move');
    check('with one pen there is nowhere to move it, and it says so', /\w/.test(await page.locator('.b3-move-note').innerText()));
    await closeAll();
    // the cooldown: no second baby in a hurry
    const babies1 = (await zoo()).stats.babies;
    await api('A.b3.cheer()');
    await api('A.step(910)');
    check('the parents rest: no second baby the next day', (await zoo()).stats.babies === babies1);

    // ------------------------------------------------------------------ the album
    section('fact cards');
    await jsClick('.zoo-tool[data-tool="book"]');
    await page.waitForSelector('.zoo-book [data-action="cards-open"]');
    await jsClick('.zoo-book [data-action="cards-open"]');
    await page.waitForSelector('.zoo-cards');
    check('the album lists every kind, locked ones with a question mark', (await page.locator('.b3-tile').count()) >= 1);
    await page.locator('.b3-cards-head [data-filter="all"]').click();
    await sleep(200);
    check('with all shown there are many locked cards and a few open ones', (await page.locator('.b3-tile.locked').count()) > 100 && (await page.locator('.b3-tile.open').count()) === 2, `${await page.locator('.b3-tile.open').count()}`);
    check('progress counts the animals owned', (await page.locator('.b3-progress[data-have="2"]').count()) === 1);
    await fits('the card album');
    await shot('album');
    await page.locator('.b3-tile.locked').first().click();
    check('a locked card says how to get it', (await page.locator('.b3-card-hint').innerText()).length > 5);
    await page.locator('.b3-tile.open[data-sp="african-lion"]').click();
    await page.waitForSelector('.b3-card');
    check('a card shows three facts', (await page.locator('.b3-card .b3-fact').count()) === 3);
    check('and the new badge went away', (await api('A.b3.state()')).seen.includes('african-lion'));
    await fits('a card');
    await shot('card');
    await page.locator('[data-action="cards-back"]').click();
    await sleep(150);
    check('back in the album', (await page.locator('.b3-tile').count()) > 100);

    // ------------------------------------------------------------------ the sound game
    section('the sound game');
    const dollars0 = (await zoo()).dollars;
    await page.locator('[data-action="sounds-open"]').click();
    await page.waitForSelector('.zoo-sounds .b3-sound-word');
    await fits('the sound game');
    await shot('sounds');
    let right = 0;
    for (let r = 1; r <= 5; r++) {
      await page.waitForFunction((n) => document.querySelector('.b3-sound')?.dataset.round === String(n) || document.querySelector('.b3-sound')?.dataset.done === '1', r);
      const q = await page.evaluate(() => { const b = document.querySelector('.b3-sound'); return { sp: b.dataset.q, word: b.querySelector('.b3-sound-word').textContent, call: b.dataset.call }; });
      if (r === 1) check('the sound is written as a word, with a play button and three animals', q.word.length > 1 && (await page.locator('.b3-sound-opt').count()) === 3 && (await page.locator('[data-action="sound-play"]').count()) === 1, q.word);
      if (r === 2) { // a wrong answer first, then the right one
        const wrong = page.locator(`.b3-sound-opt:not([data-sp="${q.sp}"])`).first();
        await wrong.click();
        await sleep(100);
        check('a wrong answer is gently refused and the round goes on', (await page.locator('.b3-sound-msg.no').count()) === 1);
      }
      await page.locator(`.b3-sound-opt[data-sp="${q.sp}"]`).click();
      right++;
      await sleep(1250);
    }
    await page.waitForSelector('.b3-sound-done', { timeout: 15000 });
    z = await zoo();
    check('the game ends with stars and pays dollars like the other activities', (await page.locator('.b3-sound-done').count()) === 1 && z.dollars > dollars0 && z.stats.learned > 0, `${dollars0} -> ${z.dollars}`);
    check('the result is saved', (await api('A.b3.state()')).sounds.plays === 1);
    await shot('sounds-done');
    await closeAll();

    section('saved and loaded again');
    await api('A.save()');
    await sleep(800);
    const before = await api('A.b3.state()');
    await page.evaluate(() => { location.hash = '#/map'; });
    await app.waitScreen('map');
    await page.locator('[data-island="zoo"]').click();
    await app.waitScreen('zoo');
    await page.waitForFunction(() => window.__leerland.zoo && window.__leerland.zooApi);
    await sleep(500);
    const after = await api('A.b3.state()');
    check('the baby, its name, the trough and the album survive a reload', JSON.stringify(after.troughs) === JSON.stringify(before.troughs) && after.seen.length === before.seen.length && (await api('A.raw()')).animals.some((a) => a.name === idea));

    section('speed');
    await api('A.camera(6, 5, 1.0)');
    await sleep(500);
    const a = [];
    for (let i = 0; i < 3; i++) a.push(await api('A.bench(12)'));
    a.sort((x, y) => x - y);
    check('a frame stays cheap', a[1] < 40, `${a[1].toFixed(1)} ms`);
    void t0;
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
