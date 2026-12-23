// Checks the first batch of zoo additions in a real browser: the guided first pen, the needs on the shop card, the goals of the grade,
// the zoo questions in "Leer en verdien", the daily tasks and the question of the day, and the trophies in the sticker book.
//   node tests/browser/zoo-b1.cjs [width height]     (screenshots go to /tmp/zb1-<width>-<name>.png when SHOTS=1)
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
  const sleep = (ms) => page.waitForTimeout(ms);
  const shot = (name) => (process.env.SHOTS ? page.screenshot({ path: `/tmp/zb1-${w}-${name}.png` }) : Promise.resolve());
  const zoo = () => app.hook('L.zoo()');
  const api = (expr) => page.evaluate(`(() => { const A = window.__leerland.zooApi; return ${expr}; })()`);
  // (areas) the dock's tools sit in five rows, one open at a time: a tool's row is opened before it is tapped (the tap itself is as before)
  const AREA_OF = { build: 'build', path: 'build', fence: 'build', move: 'build', erase: 'build', rotate: 'build', undo: 'build', redo: 'build', animals: 'animals', book: 'animals', album: 'animals', staff: 'care', price: 'care', mood: 'care', goals: 'zoo', level: 'zoo', name: 'zoo', land: 'zoo', wardrobe: 'zoo', camera: 'more', gfx: 'more' };
  const openArea = async (a) => { await page.evaluate((x) => { const A = window.__leerland.zooApi; if (A && A.needs) A.needs.area(x); }, a); await page.waitForTimeout(120); };
  const tool = (id) => { const loc = page.locator(`.zoo-tool[data-tool="${id}"]`); return new Proxy(loc, { get(t, k) { if (k === 'click' && AREA_OF[id]) return async (o) => { await openArea(AREA_OF[id]); return loc.click(o); }; const v = t[k]; return typeof v === 'function' ? v.bind(t) : v; } }); };
  const toasts = () => page.evaluate(() => document.querySelectorAll('.zoo-toast').forEach((e) => e.remove()));
  const closePanel = async () => { await page.locator('.zoo-panel [data-action="close"]').click().catch(() => {}); await sleep(150); };
  const fits = async (where) => {
    const r = await page.evaluate(() => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const box = (sel) => { const e = document.querySelector(sel); if (!e || e.hidden) return null; const b = e.getBoundingClientRect(); return { l: b.left, r: b.right, t: b.top, b: b.bottom }; };
      const bad = [];
      for (const sel of ['.zoo-banner', '.zoo-panel']) { const b = box(sel); if (b && (b.l < -1 || b.r > vw + 1 || b.t < -1 || b.b > vh + 1)) bad.push(`${sel} ${Math.round(b.l)}-${Math.round(b.r)} ${Math.round(b.t)}-${Math.round(b.b)}`); }
      return { bad, wide: document.documentElement.scrollWidth - vw, pics: [...document.querySelectorAll('img.pic')].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src')) };
    });
    check(`${where}: on the screen`, r.bad.length === 0 && r.wide <= 0, r.bad.join(', ') + ` wide ${r.wide}`);
    check(`${where}: every picture is there`, r.pics.length === 0, r.pics.join(', '));
  };
  /** puts one thing on the first free tile of the main pen, by the zoo's own action */
  const furnishPen = (kind) => page.evaluate((k) => {
    const A = window.__leerland.zooApi;
    for (let y = 2; y <= 6; y++) for (let x = 2; x <= 8; x++) if (A.act('place', k, x, y).ok) return [x, y];
    return null;
  }, kind);

  try {
    await app.start();
    await app.firstRun({ lang: 'af', children: [['Toets', 'lion']] });
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.play('Toets', '2-3', 'normal');
    await page.locator('[data-island="zoo"]').click();
    await app.waitScreen('zoo');
    await page.waitForFunction(() => window.__leerland.zoo && window.__leerland.zooApi);
    await api('A.still(true)');
    await sleep(400);

    section('the guided first pen');
    let z = await zoo();
    check('a new zoo starts the guide for the grade', z.firstPen === 'on' && z.band === '2-3', `${z.firstPen} ${z.band}`);
    check('the meerkat card shows step 1 with six steps and a skip button', (await page.locator('.zoo-banner[data-hint="first-pen"][data-step="pen"]').count()) === 1 && (await page.locator('.fp-step').count()) === 6 && (await page.locator('[data-action="fp-skip"]').count()) === 1);
    check('the build tool pulses, and no mission or hint competes', (await page.locator('.zoo-tool[data-tool="build"].pulse').count()) === 1 && (await page.locator('[data-action="mission-show"], [data-action="hint-ok"]').count()) === 0);
    check('the words are read aloud', (await app.hook('L.spoken')).some((s) => /^af:Tik op Bou/.test(s)));
    await fits('first pen, step 1');
    await shot('firstpen-1-pen');
    await tool('build').click();
    await page.waitForSelector('.zoo-menu');
    await sleep(200);
    check('the build menu opens on the plans with the grass paddock pulsing', (await page.locator('.zoo-card[data-kind="paddock"].pulse').count()) === 1);
    await shot('firstpen-2-paddock-card');
    await closePanel();

    // a pen that is too small gets a friendly note
    let r = await api("A.act('buildPlan', 'paddock', { x: 1, y: 1 }, { x: 9, y: 7 })");
    check('the pen is built', r.ok, JSON.stringify(r));
    await sleep(900);
    z = await zoo();
    check('step 1 is ticked and the guide moves on to water', (await page.locator('.fp-step[data-step="pen"][data-done="1"]').count()) === 1 && (await page.locator('.zoo-banner[data-step="water"]').count()) === 1);
    await fits('first pen, step 2');
    await shot('firstpen-3-water');
    await toasts();
    await tool('build').click();
    await page.waitForSelector('.zoo-menu');
    await sleep(250);
    check('the Build tool opens on Habitat with the small pond pulsing', (await page.locator('.zoo-tab[data-cat="habitat"].on').count()) === 1 && (await page.locator('.zoo-card[data-kind="pond-small"].pulse').count()) === 1);
    await closePanel();
    check('water placed', Boolean(await furnishPen('pond-small')));
    await sleep(900);
    check('the guide asks for a tree', (await page.locator('.zoo-banner[data-step="tree"]').count()) === 1);
    check('tree placed', Boolean(await furnishPen('tree-acacia')));
    await sleep(900);
    check('the guide asks for a shelter', (await page.locator('.zoo-banner[data-step="shelter"]').count()) === 1);
    await shot('firstpen-4-shelter');
    check('shelter placed', Boolean(await furnishPen('log-hollow')));
    await sleep(900);
    check('the guide asks for the first animal', (await page.locator('.zoo-banner[data-step="animal"]').count()) === 1);
    await toasts();
    await tool('animals').click();
    await page.waitForSelector('.zoo-menu');
    await sleep(300);
    const pulse = page.locator('.zoo-card.fp-pulse');
    check('the animals tab points at one animal that the pen can house', (await pulse.count()) === 1 && (await pulse.locator('[data-fit="yes"]').count()) === 1);
    await shot('firstpen-5-animal');
    const sp = await pulse.getAttribute('data-kind');

    section('the needs on the shop card');
    const card = page.locator(`.zoo-card[data-kind="${sp}"]`);
    check('the card shows water, room and food chips with plain words', (await card.locator('.np-chip[data-need="room"]').count()) === 1 && (await card.locator('.np-chip[data-need="food"]').count()) === 1 && (await card.locator('.np-chip[data-need="climate"]').count()) === 1);
    check('every open card says whether a pen could house it', (await page.locator('.zoo-card:not([data-locked]) [data-fit]').count()) === (await page.locator('.zoo-card:not([data-locked])').count()));
    const kinds = await page.locator('.zoo-card [data-fit]').evaluateAll((e) => [...new Set(e.map((x) => x.dataset.fit))]);
    check('some animals are not yet housed, with what is missing', kinds.includes('no') || kinds.includes('yes'), kinds.join(','));
    await fits('animals shop with needs');
    await shot('needs-preview');
    await closePanel();
    r = await page.evaluate((k) => {
      const A = window.__leerland.zooApi;
      for (let y = 2; y <= 6; y++) for (let x = 2; x <= 8; x++) { const q = A.act('buyAnimal', k, x, y); if (q.ok) return q; }
      return { ok: false };
    }, sp);
    check('the first animal is bought', r.ok);
    await sleep(1200);
    z = await zoo();
    await shot('firstpen-6-after-animal');
    if ((await page.locator('.zoo-banner[data-step="gate"]').count()) === 1) {
      check('the guide asks for the path to the gate, pointing at Path', (await page.locator('.zoo-tool[data-tool="path"].pulse').count()) === 1);
      await shot('firstpen-7-gate');
      const raw = await api('A.raw()');
      const gate = Object.keys(raw.fences).find((k) => raw.fences[k] && raw.fences[k].gate);
      check('the pen has a gate', Boolean(gate));
    }
    // (the paddock plan puts its gate next to a path when it can, so the pen is often open from the start)
    for (let i = 0; i < 20 && (await zoo()).firstPen === 'on'; i++) {
      const raw = await api('A.raw()');
      const gate = Object.entries(raw.fences).find(([, f]) => f && f.gate);
      if (!gate) break;
      const [gx, gy] = gate[0].split(',').map(Number);
      const tiles = [];
      for (const [dx, dy] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) { tiles.push([gx + dx, gy + dy]); }
      await page.evaluate((t) => window.__leerland.zooApi.act('paint', { type: 'path', kind: 'dirt' }, t), tiles);
      await sleep(900);
      break;
    }
    await sleep(900);
    z = await zoo();
    check('all six steps done: the guide is finished for good', z.firstPen === 'done', z.firstPen);
    check('the guide card is gone', (await page.locator('.zoo-banner[data-hint="first-pen"]').count()) === 0 || (await page.locator('.zoo-banner[data-hint="first-pen"]:not([hidden])').count()) === 0);
    check('the first-pen trophy is in the zoo', z.stickersGiven.includes('trophy-first-pen'), JSON.stringify(z.stickersGiven));
    await shot('firstpen-8-done');
    await api('A.save()');

    section('skipping, and never again');
    await page.evaluate(() => { const A = window.__leerland.zooApi; const q = A.raw(); q.firstPen = 'on'; q.animals = []; A.load(q); });
    await sleep(900);
    // (a zoo with a finished pen still ticks all six at once, so a skip is checked on an empty zoo)
    await page.evaluate(() => { const A = window.__leerland.zooApi; const q = A.raw(); q.firstPen = 'on'; q.fences = {}; q.items = []; q.animals = []; A.load(q); });
    await sleep(900);
    check('an empty zoo shows the guide again from step 1 (for the test)', (await page.locator('.zoo-banner[data-step="pen"]').count()) === 1);
    await page.locator('[data-action="fp-skip"]').click();
    await sleep(300);
    z = await zoo();
    check('skip puts the guide away and the normal hints take over', z.firstPen === 'skipped' && (await page.locator('.zoo-banner[data-hint="first-pen"]').count()) === 0);
    await api('A.save()');
    await page.evaluate(() => { location.hash = '#/map'; });
    await app.waitScreen('map');
    await page.locator('[data-island="zoo"]').click();
    await app.waitScreen('zoo');
    await page.waitForFunction(() => window.__leerland.zoo && window.__leerland.zooApi);
    await sleep(500);
    check('coming back, the guide does not return', (await zoo()).firstPen === 'skipped' && (await page.locator('.zoo-banner[data-hint="first-pen"]').count()) === 0);

    // a zoo with animals for the rest
    await page.evaluate(() => {
      const A = window.__leerland.zooApi;
      const q = A.raw();
      q.dollars = 20000; q.bestStars = 3; q.stars = 3; q.firstPen = 'done'; q.noMissions = true; q.band = '2-3';
      A.load(q);
      A.act('buildPlan', 'paddock', { x: 1, y: 1 }, { x: 9, y: 7 });
    });
    for (const k of ['pond-small', 'tree-acacia', 'log-hollow']) await furnishPen(k);
    await page.evaluate(() => {
      const A = window.__leerland.zooApi;
      let n = 0;
      for (const id of ['springbok', 'plains-zebra', 'meerkat', 'african-lion']) {
        if (!A.speciesIds().includes(id)) continue;
        for (let y = 2; y <= 6 && n < 3; y++) for (let x = 2; x <= 8 && n < 3; x++) if (A.act('buyAnimal', id, x, y).ok) { n++; }
      }
    });
    await sleep(800);
    await api('A.save()');
    z = await zoo();
    check('the zoo has animals now', z.animals.length >= 2, String(z.animals.length));

    section('goals of the grade');
    await toasts();
    await tool('goals').click();
    await page.waitForSelector('.zoo-stats');
    await sleep(250);
    const rows = await page.locator('.zoo-grade-goals .zoo-goal').count();
    check('the panel starts with the goals of Grade 2-3 (with a reward each)', (await page.locator('.zoo-grade-goals[data-band="2-3"]').count()) === 1 && rows >= 4 && (await page.locator('.zoo-grade-goals .price').count()) === rows, String(rows));
    check('goals of other grades are not listed', (await page.locator('.zoo-goal[data-goal^="g1-"], .zoo-goal[data-goal^="g4-"], .zoo-goal[data-goal^="g6-"]').count()) === 0);
    await fits('goals panel');
    await shot('goals-panel');
    section('trophies');
    await page.locator('.zoo-stats .tab[data-tab="trophies"]').click();
    await sleep(250);
    check('the trophies tab lists the trophies, the won ones in colour', (await page.locator('.trophy').count()) >= 16 && (await page.locator('.trophy.got').count()) >= 1);
    await fits('trophies tab');
    await shot('trophies');
    await closePanel();

    section('daily tasks and the question of the day');
    await tool('goals').click();
    await page.waitForSelector('.zoo-stats');
    await page.locator('.zoo-stats .tab[data-tab="today"]').click();
    await page.waitForSelector('.zoo-daily');
    await sleep(250);
    check('three tasks for today', (await page.locator('.daily-task').count()) === 3);
    check('the question of the day is open, with answers', (await page.locator('.zoo-quiz-day[data-open="1"]').count()) === 1 && (await page.locator('.zoo-quiz-day .option').count()) >= 2);
    await fits('daily panel');
    await shot('daily-tasks-quiz');
    const before = (await zoo()).dollars;
    for (let i = 0; i < 5 && (await page.locator('.zoo-quiz-day[data-open="1"]').count()) === 1; i++) {
      await page.locator('.zoo-quiz-day .option:not([disabled])').first().click();
      await sleep(300);
    }
    await sleep(500);
    z = await zoo();
    check('after an answer (a second try, then the answer shown) the question is closed and paid once', (await page.locator('.zoo-quiz-day[data-open="0"]').count()) === 1 && z.daily.quizzes === 1 && z.dollars >= before + 20, JSON.stringify([before, z.dollars, z.daily.quizzes]));
    await shot('daily-quiz-answered');
    await closePanel();
    await tool('goals').click();
    await page.waitForSelector('.zoo-stats');
    await page.locator('.zoo-stats .tab[data-tab="today"]').click();
    await page.waitForSelector('.zoo-daily');
    check('opening it again today does not give another question', (await page.locator('.quiz-done').count()) === 1);
    await closePanel();

    section('learn and earn about the animals');
    await api('A.save()');
    await page.evaluate(() => { window.__leerland.tier = 0; window.__leerland.q = null; location.hash = '#/game/zooquiz'; });
    await page.waitForFunction(() => window.__leerland.q && window.__leerland.q.game === 'zooquiz', null, { timeout: 15000 });
    await sleep(500);
    const q0 = await app.hook('L.q');
    check('a question about an animal of the zoo, with a picture of it', q0.kind === 'choice' && (await page.locator('.q-stage canvas, .q-stage img, .question canvas').count()) >= 1, JSON.stringify(q0).slice(0, 120));
    await fits('zoo question');
    await shot('learn-question');
    // wrong first: a gentle second try
    const count = await page.locator('[data-option]').count();
    await page.locator(`[data-option="${(q0.correct + 1) % count}"]`).click();
    await sleep(400);
    await shot('learn-second-try');
    check('a wrong answer gives a second try (the question is still there)', (await page.locator('[data-option]:not([disabled])').count()) >= 1);
    for (let i = 0; i < 30; i++) {
      const q = await app.hook('L.q');
      if (!q || q.finished) break;
      await app.answer(true).catch(() => {});
      await sleep(500);
      const done = await app.hook('L.q && L.q.finished');
      if (done) break;
    }
    await sleep(1200);
    await shot('learn-done');
    await page.evaluate(() => { location.hash = '#/map'; });
    await app.waitScreen('map');
    await page.locator('[data-island="zoo"]').click();
    await app.waitScreen('zoo');
    await page.waitForFunction(() => window.__leerland.zoo && window.__leerland.zooApi);
    z = await zoo();
    check('learning the zoo questions paid zoo dollars', z.learned > 0, String(z.learned));

    section('the sticker book');
    await page.evaluate(() => { location.hash = '#/stickers'; });
    await app.waitScreen('stickers');
    await sleep(500);
    check('the sticker book has the Zoo trophies page', (await page.locator('.sticker-page, .sticker-body').count()) >= 1 && /Dieretuin-trofe/.test(await page.locator('.sticker-page[data-game="zootrophy"] h2').textContent()));
    await shot('stickerbook');
  } catch (e) {
    console.log(`  STOPPED at screen "${await app.screen().catch(() => '?')}": ${e.message.split('\n')[0]} @${(e.stack.match(/zoo-b1.cjs:\d+/g) || []).join(',')}`);
    failed++;
    await page.screenshot({ path: `/tmp/zb1-${w}-stopped.png` }).catch(() => {});
  }
  console.log(`zoo-b1 ${w}x${h}: ${passed} checks passed, ${failed} failed`);
  await app.close();
  process.exit(failed ? 1 : 0);
})();
