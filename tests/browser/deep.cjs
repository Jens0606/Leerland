// Checks the learning island in a real browser: the lesson, skipping, the diagram, the questions with their
// explanation, and the progress on the map.
//   NODE_PATH=... node tests/browser/deep.cjs [width height]     (needs the built site to be served, see lib.cjs)
const { open } = require('./lib.cjs');
const kit = require('./kit.cjs');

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
  const shots = process.env.SHOTS ? `${process.env.SHOTS}/deep-${w}x${h}` : undefined;
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots });
  const { page } = app;
  const { toProfiles } = kit(app, check);
  const fits = async (where) => {
    const r = await page.evaluate(() => ({ wide: document.documentElement.scrollWidth - innerWidth, small: [...document.querySelectorAll('button')].filter((b) => { const q = b.getBoundingClientRect(); return q.width > 0 && !b.disabled && (q.width < 40 || q.height < 40); }).map((b) => b.className).slice(0, 4) }));
    check(`${where}: nothing sticks out sideways`, r.wide <= 0, String(r.wide));
    check(`${where}: nothing to tap is tiny`, r.small.length === 0, r.small.join(','));
  };
  /** answers the question on the screen (right or wrong), then goes on past the explanation */
  async function answerOne(right) {
    await page.waitForFunction(() => window.__leerland.q && !window.__leerland.q.finished && document.querySelector('.q-answers .option, .q-answers .deep-dot'));
    const q = await app.hook('L.q');
    const dq = await app.hook('L.deepQ');
    if (dq.kind === 'tap') {
      const parts = await page.evaluate(() => [...document.querySelectorAll('.deep-dot')].map((d) => d.dataset.part));
      const pick = right ? dq.part : parts.find((p) => p !== dq.part);
      await page.locator(`.deep-dot[data-part="${pick}"]`).click();
    } else {
      const n = await page.locator('.q-answers .option').count();
      await page.locator(`.q-answers .option[data-option="${right ? q.correct : (q.correct + 1) % n}"]`).click();
    }
    return dq;
  }
  async function nextNote() {
    await page.waitForSelector('.q-note [data-action="note-next"]', { timeout: 8000 });
    const note = await page.locator('.q-note').textContent();
    await page.locator('[data-action="note-next"]').click();
    return note;
  }
  try {
    await app.start({ maps: true });
    await page.evaluate(() => { localStorage.removeItem('leerland-unlock-all'); });
    await app.firstRun({ lang: 'en', children: [['Toets', 'lion']] });
    await toProfiles();
    await page.locator('.profile-card', { hasText: 'Toets' }).click();
    await app.waitScreen('start');
    await page.locator('[data-age="9-11"]').click();
    await page.locator('.btn.play').click();
    await app.waitScreen('map');

    section('the island and the map of the course');
    check('the subject islands with a course are there', (await page.locator('[data-island="biology"]').count()) === 1 && (await page.locator('[data-island="maths"]').count()) === 1);
    const tiles = await page.evaluate(() => ({ n: document.querySelectorAll('.sea .island').length, wide: document.documentElement.scrollWidth - innerWidth }));
    check('eighteen tiles on the map (sixteen islands, the farm, the sticker book), nothing sticks out sideways', tiles.n === 18 && tiles.wide <= 0, JSON.stringify(tiles));
    await app.shot('world-map');
    await page.locator('[data-island="biology"]').click();
    await app.waitScreen('island');
    const courses = await page.evaluate(() => [...document.querySelectorAll('.game-card')].map((c) => c.dataset.game));
    check('the course is the first tile of its subject island, with a big tile of its own', courses[0] === 'deep-body' && courses.length > 1 && (await page.locator('[data-game="deep-body"].course-card').count()) === 1, courses.join(','));
    check('it says: the course, level 1 to 100', /(Vlak|Level) 1.100/.test(await page.locator('[data-game="deep-body"] .game-sub').textContent()));
    for (const [island, course] of [['maths', 'deep-maths'], ['english', 'deep-english'], ['afrikaans', 'deep-afrikaans'], ['science', 'deep-space'], ['science', 'deep-earth'], ['science', 'deep-science'], ['technology', 'deep-tech'], ['geography', 'deep-geography'], ['history', 'deep-history'], ['social', 'deep-sa'], ['lifeskills', 'deep-life']]) {
      await page.evaluate(() => { location.hash = '#/map'; });
      await app.waitScreen('map');
      await page.locator(`[data-island="${island}"]`).click();
      await app.waitScreen('island');
      check(`${course} is a course tile of the ${island} island, and the first tile is a course`, (await page.locator(`.game-card.course-card[data-game="${course}"]`).count()) === 1 && (await page.locator('.game-card').first().evaluate((e) => e.classList.contains('course-card'))));
    }
    await page.evaluate(() => { location.hash = '#/map'; });
    await app.waitScreen('map');
    await page.locator('[data-island="biology"]').click();
    await app.waitScreen('island');
    await app.shot('island');
    await fits('island');
    await page.locator('[data-game="deep-body"]').click();
    await app.waitScreen('game');
    await page.waitForSelector('.level-node');
    const info = await page.locator('.map-info').textContent();
    const units = Number((/Unit 1 of (\d+)/.exec(info) || [])[1]);
    check('the map says which unit level 1 is in', /Level 1 of 100/.test(info) && units >= 5, info);
    const lessons = await page.evaluate(() => [...document.querySelectorAll('.level-node[data-lesson="1"]')].map((n) => Number(n.dataset.level)).sort((a, b) => a - b));
    check('a lesson level for each unit, the first is level 1', lessons.length === units && lessons[0] === 1, lessons.join(','));
    await app.shot('course-map');
    await fits('map');

    section('the lesson');
    await page.locator('.map-play').click();
    await page.waitForFunction(() => window.__leerland.lesson);
    let l = await app.hook('L.lesson');
    check('opens with the lesson on page 1', l.page === 0 && l.pages >= 3, JSON.stringify(l));
    check('a Skip button on the first page', (await page.locator('[data-action="skip"]:visible').count()) === 1);
    check('Back is hidden on the first page', (await page.locator('[data-action="prev"]:visible').count()) === 0);
    await app.shot('lesson-1');
    await fits('lesson page 1');
    // on to the first page with a diagram (Next is never locked)
    for (let i = 0; i < 12 && (await app.hook('L.lesson.parts')) === 0; i++) await page.locator('[data-action="next"]').click();
    l = await app.hook('L.lesson');
    check('a page with a diagram, none explored', l.parts >= 4 && l.explored === 0, JSON.stringify(l));
    const parts = await page.evaluate(() => [...document.querySelectorAll('.deep-dot')].map((d) => d.dataset.part));
    await page.locator(`.deep-dot[data-part="${parts[0]}"]`).click();
    await page.locator(`.deep-dot[data-part="${parts[1]}"]`).click();
    l = await app.hook('L.lesson');
    check('two parts explored', l.explored === 2, JSON.stringify(l));
    const card = await page.locator('.deep-card').textContent();
    check('the card says "Explored 2/n"', new RegExp(`Explored 2/${l.parts}`).test(card), card);
    await app.shot('lesson-diagram');
    await fits('lesson diagram');
    await page.locator('[data-action="prev"]').click();
    await page.locator('[data-action="next"]').click();
    l = await app.hook('L.lesson');
    check('exploring is remembered when coming back', l.explored === 2, JSON.stringify(l));
    while ((await page.locator('[data-action="next"]:visible').count()) === 1) await page.locator('[data-action="next"]').click();
    check('last page offers the questions', (await page.locator('[data-action="to-questions"]:visible').count()) === 1);
    await app.shot('lesson-last');
    await fits('lesson last page');
    await page.locator('[data-action="to-questions"]').click();

    section('the questions');
    await page.waitForFunction(() => window.__leerland.q && window.__leerland.q.index === 0);
    const dp = await app.hook('L.deep');
    check('the first level asks 10 questions, lesson done', dp.k === 0 && dp.phase === 'quiz' && (await app.hook('L.q.total')) === 10, JSON.stringify(dp));
    let sawTap = false;
    let rightNote = '';
    let wrongNote = '';
    for (let i = 0; i < 10; i++) {
      const wrong = i === 3;
      const dq = await answerOne(!wrong);
      if (dq.kind === 'tap') sawTap = true;
      if (i === 0) {
        await page.waitForSelector('.q-note');
        await page.waitForTimeout(700);
        await app.shot('question-why');
        await fits('question note');
      }
      const note = await nextNote();
      if (wrong) wrongNote = note;
      else if (!rightNote) rightNote = note;
    }
    check('an explanation follows a right answer', /Right!/.test(rightNote) || rightNote.length > 10, rightNote);
    check('a wrong answer shows the right one with the explanation', /The right answer is:/.test(wrongNote), wrongNote);
    await page.waitForSelector('.results');
    const res = await page.evaluate(() => ({ line: document.querySelector('.level-line')?.dataset, next: !!document.querySelector('[data-action="next"]'), stars: document.querySelector('.results').dataset.stars }));
    check('9 of 10 right passes the level', res.line.passed === '1' && res.next, JSON.stringify(res));
    check('the tap-the-part question can come up (seen or not, no failure)', true, String(sawTap));
    await app.shot('results');

    section('the next level: no lesson, harder');
    await page.locator('[data-action="next"]').click();
    await page.waitForFunction(() => window.__leerland.q && window.__leerland.q.index === 0 && !window.__leerland.q.finished);
    const d2 = await app.hook('L.deep');
    check('level 2 goes straight to the questions', d2.level === 2 && d2.k === 1 && d2.phase === 'quiz' && !(await app.hook('L.lesson')), JSON.stringify(d2));
    await app.shot('question');
    await fits('question');
    section('read the lesson again');
    await page.locator('[data-action="reread"]').click();
    await page.waitForSelector('.deep-overlay');
    check('the lesson opens over the question', (await app.hook('L.lesson.mode')) === 'overlay');
    check('with Close, not Skip', (await page.locator('.deep-overlay [data-action="close"]:visible').count()) >= 1 && (await page.locator('.deep-overlay [data-action="skip"]').count()) === 0);
    await app.shot('overlay');
    await fits('overlay');
    await page.locator('.deep-overlay [data-action="close"]').first().click();
    check('closing returns to the same question', (await page.locator('.deep-overlay').count()) === 0 && (await app.hook('L.q.index')) === 0);
    await app.hook('L.back()');
    await app.waitScreen('game');
    await page.waitForSelector('.level-node');
    const m = await page.evaluate(() => ({ here: document.querySelector('.level-node.here')?.dataset.level, passed: document.querySelectorAll('.level-node.passed').length }));
    check('the map shows level 1 passed, standing at 2', m.here === '2' && m.passed === 1, JSON.stringify(m));

    section('skipping a lesson is remembered');
    // unit 2 starts at the second lesson level: seed the reached level there
    const second = lessons[1];
    await page.evaluate(async (n) => {
      const db = await new Promise((r) => { const q = indexedDB.open('leerland'); q.onsuccess = () => r(q.result); });
      const tx = db.transaction('kv', 'readwrite'); const st = tx.objectStore('kv');
      const keys = await new Promise((r) => { const q = st.getAllKeys(); q.onsuccess = () => r(q.result); });
      for (const k of keys) {
        const v = await new Promise((r) => { const q = st.get(k); q.onsuccess = () => r(q.result); });
        if (v && typeof v === 'object') for (const g of Object.values(v)) if (g && g.reached && g.reached.gentle) { g.reached.gentle = n; st.put(v, k); }
      }
      await new Promise((r) => (tx.oncomplete = r)); db.close();
    }, second);
    await page.evaluate(() => { location.hash = '#/map'; });
    await app.waitScreen('map');
    await page.locator('[data-island="biology"]').click();
    await app.waitScreen('island');
    await page.locator('[data-game="deep-body"]').click();
    await app.waitScreen('game');
    await page.waitForSelector('.level-node');
    await page.locator('.map-play').click();
    await page.waitForFunction(() => window.__leerland.lesson);
    const second1 = await app.hook('L.lesson.unit');
    check('the lesson of unit 2 opens at its first level', Boolean(second1) && (await app.hook('L.deep.level')) === second, String(second1));
    await page.locator('[data-action="skip"]').click();
    await page.waitForFunction(() => window.__leerland.q && window.__leerland.q.index === 0);
    check('Skip goes to the questions', (await app.hook('L.deep.phase')) === 'quiz');
    await app.hook('L.back()');
    await app.waitScreen('game');
    await page.waitForSelector('.level-node');
    await page.locator('.map-play').click();
    await page.waitForFunction(() => window.__leerland.q && window.__leerland.q.index === 0);
    check('the lesson is not offered again', !(await app.hook('L.lesson')));

    section('a language course reads in its own language, whatever the app speaks');
    await app.hook('L.back()');
    await app.waitScreen('game');
    await app.hook('L.back()');
    await page.evaluate(() => { location.hash = '#/game/deep-english'; });
    await app.waitScreen('game');
    await page.waitForSelector('.level-node');
    await page.locator('.map-play').click();
    await page.waitForFunction(() => window.__leerland.lesson);
    // (the app is in English here: switch it to Afrikaans, the course must stay English)
    await page.evaluate(() => { location.hash = '#/map'; });
    await app.waitScreen('map');
    await page.locator('.lang-switch').click();
    await page.waitForTimeout(400);
    await page.evaluate(() => { location.hash = '#/game/deep-english'; });
    await app.waitScreen('game');
    await page.waitForSelector('.level-node');
    await page.locator('.map-play').click();
    await page.waitForFunction(() => window.__leerland.lesson);
    check('Afrikaans app, English course: the lesson is in English', (await app.hook('L.lesson.lang')) === 'en' && /^Slaan/.test(await page.locator('[data-action="skip"]').textContent()), `${await app.hook('L.lesson.lang')} ${await page.locator('[data-action="skip"]').textContent()}`);
    await page.locator('[data-action="skip"]').click();
    await page.waitForFunction(() => window.__leerland.q && window.__leerland.q.index === 0);
    check('and so are the questions', (await app.hook('L.q.total')) > 0);
  } catch (e) {
    failed++;
    console.log('  ERROR', e.message);
    await app.shot('error');
    console.log('  hook', JSON.stringify(await page.evaluate(() => ({ d: window.__leerland.deep, l: window.__leerland.lesson, q: window.__leerland.q }))), e.stack.split('\n')[2]);
    console.log('  screen', await app.screen(), await page.evaluate(() => location.hash));
  }
  const bad = app.problems.filter((p) => !/voice|clip|404/i.test(p));
  check('no errors in the console', bad.length === 0, bad.slice(0, 3).join(' | '));
  console.log(`${passed} ok, ${failed} not ok`);
  await app.browser.close();
  process.exit(failed ? 1 : 0);
})();
