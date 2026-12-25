// Checks "read the answers aloud" in a real browser (with the stand-in voice, see the day brief): the options are read
// in order and light up, a tap during the reading answers at once, the speaker of an option reads it again, the
// parents' setting works, and the lessons' options are read too.
//   NODE_PATH=... node tests/browser/readopts.cjs [width height]     (needs the built site to be served, see lib.cjs)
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
  const shots = process.env.SHOTS ? `${process.env.SHOTS}/readopts-${w}x${h}` : undefined;
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots });
  const { page } = app;
  const { openAt, toProfiles, layout } = kit(app, check);
  const sleep = (ms) => page.waitForTimeout(ms);

  /** writes down, in the page, which option lit up (in the order they did) */
  const watch = () => page.evaluate(() => {
    window.__seq = [];
    window.__obs?.disconnect();
    window.__obs = new MutationObserver((list) => {
      for (const m of list) {
        const el = m.target;
        if (el.classList && el.classList.contains('option') && el.classList.contains('reading') && !(m.oldValue || '').split(' ').includes('reading')) window.__seq.push(Number(el.dataset.option));
      }
    });
    window.__obs.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'], attributeOldValue: true });
  });
  const seq = () => page.evaluate(() => window.__seq);
  const lit = () => page.evaluate(() => [...document.querySelectorAll('.option.reading')].map((e) => Number(e.dataset.option)));
  const played = () => page.evaluate(() => window.__leerland.played.slice());
  /** waits until the voice has been quiet for a while (between two options nothing is lit for 400 ms) */
  const settle = async (ms = 12000) => {
    const end = Date.now() + ms;
    let quiet = 0;
    while (Date.now() < end) {
      quiet = (await page.locator('.option.reading').count()) === 0 ? quiet + 1 : 0;
      if (quiet >= 9) return;
      await sleep(100);
    }
    throw new Error('the reading did not end');
  };
  /** opens a game at the first step that asks with options that have clips, and reports the options */
  async function choiceGame(game, { reads = true, tiers = [5] } = {}) {
    for (const tier of tiers) {
      await watch();
      const q = await openAt(game, tier);
      if (q.kind !== 'choice' || (await page.locator('.q-answers .option').count()) < 3) continue;
      if (!reads || (await page.waitForSelector('.option.reading', { timeout: 6000 }).then(() => true, () => false))) return q;
    }
    throw new Error(`no question with options that are read in ${game}`);
  }
  /** a game with word options for the older children: Vocabulary */
  const OLDER = { game: 'vocab', tiers: [2, 3, 1, 4, 5, 2, 3] };

  try {
    await app.start();
    await app.firstRun({ lang: 'en', children: [['Jonk', 'lion'], ['Ouer', 'zebra']] });

    section('the parents’ setting');
    await app.parentsTab('sound');
    const modes = await page.evaluate(() => [...document.querySelectorAll('.read-answers .seg')].map((b) => b.dataset.readMode + (b.classList.contains('on') ? '*' : '')));
    check('Always / Grades 1–3 only / Off, with Grades 1–3 chosen at first', modes.join() === 'always,young*,off', modes.join());
    await layout('the parents’ area');
    await app.shot('parents');

    await toProfiles();
    await page.locator('.profile-card', { hasText: 'Jonk' }).click();
    await app.waitScreen('start');
    await page.locator('[data-age="2-3"]').click();
    await page.locator('[data-challenge="gentle"]').click();
    await page.locator('.btn.play').click();
    await app.waitScreen('map');

    section('options are read in order and light up');
    let q = await choiceGame('compare');
    const n = await page.locator('.q-answers .option').count();
    await app.shot('reading');
    await layout('a question being read');
    check('every option has a speaker (a big enough one)', (await page.locator('.q-answers .option .opt-speak').count()) === n);
    const box = await page.locator('.q-answers .option .opt-speak').first().boundingBox();
    check('the speaker is easy to hit', box && box.width >= 36 && box.height >= 36, JSON.stringify(box));
    await settle();
    check('they lit up one after the other, in order', JSON.stringify(await seq()) === JSON.stringify([...Array(n).keys()]), JSON.stringify(await seq()));
    const clips = await app.hook('L.played.slice(-' + n + ')');
    const texts = await page.locator('.q-answers .option').evaluateAll((els) => els.map((e) => e.textContent.trim()));
    check('the voice read them in that order after the question', JSON.stringify(clips) === JSON.stringify(texts.map((x) => `en:${x}`)), `${clips.join('|')} vs ${texts.join('|')}`);
    check('nothing was answered by the reading', (await page.locator('.option.right, .option.wrong').count()) === 0 && !(await app.hook('L.q.finished')));

    section('the speaker reads one option again, without answering');
    const before = (await played()).length;
    await page.locator('.q-answers .option').nth(1).locator('.opt-speak').click();
    await page.waitForSelector('.option.reading');
    check('the option that is read lights up', JSON.stringify(await lit()) === '[1]', JSON.stringify(await lit()));
    await settle();
    const after = await played();
    check('one clip was said', after.length === before + 1, `${before} → ${after.length}`);
    check('it is not an answer', (await page.locator('.option.right, .option.wrong').count()) === 0 && !(await app.hook('L.q.finished')) && !(await page.locator('.q-answers .option').nth(1).isDisabled()));
    await sleep(1200);
    check('the reading does not start again', (await page.locator('.option.reading').count()) === 0);

    section('a tap during the reading answers at once');
    q = await choiceGame('compare');
    await page.waitForSelector('.option.reading', { timeout: 9000 });
    const start = Date.now();
    await page.locator(`.q-answers .option[data-option="${q.correct}"]`).click({ force: true });
    await page.waitForSelector('.option.right');
    check('the answer counts straight away', Date.now() - start < 1500, `${Date.now() - start} ms`);
    check('the reading stopped', (await page.locator('.option.reading').count()) === 0);
    await sleep(1500);
    check('and does not go on', (await page.locator('.option.reading').count()) === 0 && (await seq()).length <= 2, JSON.stringify(await seq()));

    section('a wrong answer during the reading stops it too, the next question is read again');
    q = await choiceGame('compare');
    await page.waitForSelector('.option.reading', { timeout: 9000 });
    const wrong = (q.correct + 1) % n;
    await page.locator(`.q-answers .option[data-option="${wrong}"]`).click({ force: true });
    await sleep(300);
    check('nothing lit after the mistake', (await page.locator('.option.reading').count()) === 0);
    await page.locator(`.q-answers .option[data-option="${q.correct}"]`).click();
    const next = await page.waitForSelector('.option.reading', { timeout: 20000 }).then(() => true, () => false);
    check('the next question reads its options', next);

    section('leaving the screen cancels the reading');
    await watch();
    await choiceGame('compare');
    await page.waitForSelector('.option.reading', { timeout: 9000 });
    await page.evaluate(() => { location.hash = '#/map'; });
    await app.waitScreen('map');
    const mark = (await played()).length;
    await sleep(2500);
    check('nothing more is said after leaving', (await played()).length === mark, `${mark} → ${(await played()).length}`);
    check('no error', app.problems.filter((p) => !/voice clip|Failed to load resource/.test(p)).length === 0, app.problems.join(' | ').slice(0, 300));

    section('the questions of a lesson course: the options are read too');
    await page.evaluate(() => { localStorage.removeItem('leerland-maps'); location.hash = '#/map'; });
    await app.waitScreen('map');
    await page.locator('[data-island="biology"]').click();
    await app.waitScreen('island');
    await page.locator('[data-game="deep-body"]').click();
    await app.waitScreen('game');
    await page.locator('.map-play').click();
    await page.waitForFunction(() => window.__leerland.lesson);
    await page.locator('[data-action="skip"]').click();
    await watch();
    // (some questions of a course are "tap the part": wrong answer, on to the next, until one has options)
    for (let i = 0; i < 12; i++) {
      await page.waitForFunction(() => window.__leerland.q && document.querySelector('.q-answers .option, .q-answers .deep-dot'), undefined, { timeout: 15000 });
      const choices = (await page.locator('.q-answers .option').count()) > 0;
      // (a question that names its own answer is not read: see the section on giving the answer away)
      if (choices && (await page.waitForSelector('.option.has-read', { timeout: 4000 }).then(() => true, () => false))) break;
      await page.locator(choices ? '.q-answers .option' : '.q-answers .deep-dot').first().click();
      await page.waitForSelector('[data-action="note-next"]', { timeout: 15000 });
      await page.evaluate(() => { window.__seq = []; });
      await page.locator('[data-action="note-next"]').click();
    }
    await page.waitForSelector('.option.reading', { timeout: 15000 });
    await app.shot('lesson-question');
    await layout('a lesson question being read');
    const dn = await page.locator('.q-answers .option').count();
    await settle(40000);
    const dseq = await seq();
    check('every option of the question was read in order', JSON.stringify(dseq) === JSON.stringify([...Array(dn).keys()]), JSON.stringify(dseq));
    const dclips = await app.hook('L.played.slice(-' + dn + ')');
    const dtexts = await page.locator('.q-answers .option').evaluateAll((els) => els.map((e) => e.textContent.trim()));
    check('with the voice of the unit (a clip for each)', JSON.stringify(dclips) === JSON.stringify(dtexts.map((x) => `en:${x}`)), `${dclips.join('|')} vs ${dtexts.join('|')}`);
    check('no clip was missing', (await app.hook('L.missing ? L.missing.length : 0')) === 0);

    section('switched off by the parents');
    await page.evaluate(() => { location.hash = '#/parents'; });
    // (after a long sweep the parents' unlock has run out: the PIN pad is asked for, on the screen or in a dialog)
    await page.waitForSelector('.parents-tabs, .pin-panel, .pin-dialog .pad:not(.off)');
    if ((await page.locator('.parents-tabs').count()) === 0) {
      await app.pin('1234');
      await page.waitForSelector('.parents-tabs');
    }
    await app.parentsTab('sound');
    await page.waitForSelector('[data-read-mode]');
    await page.locator('[data-read-mode="off"]').click();
    check('the choice is shown', (await page.locator('[data-read-mode="off"].on').count()) === 1);
    // (with the maps of levels off, a child still goes through the start screen, where the tests choose a grade)
    await page.evaluate(() => { localStorage.setItem('leerland-maps', 'off'); });
    await toProfiles();
    await page.locator('.profile-card', { hasText: 'Jonk' }).click();
    await app.waitScreen('start');
    await page.locator('.btn.play').click();
    await app.waitScreen('map');
    await choiceGame('compare', { reads: false });
    await sleep(2500);
    check('no option is read and there are no speakers', (await seq()).length === 0 && (await page.locator('.opt-speak').count()) === 0, JSON.stringify(await seq()));

    section('Always: older children are read to as well');
    await page.evaluate(() => { location.hash = '#/parents'; });
    await app.waitScreen('parents');
    await app.parentsTab('sound');
    await page.locator('[data-read-mode="always"]').click();
    await toProfiles();
    await page.locator('.profile-card', { hasText: 'Ouer' }).click();
    await app.waitScreen('start');
    await page.locator('[data-age="4-5"]').click();
    await page.locator('.btn.play').click();
    await app.waitScreen('map');
    await choiceGame(OLDER.game, OLDER);
    check('an eleven-year-old is read to when the parents say Always', true);
    await settle();

    section('Grades 1–3 only: older children are not read to');
    await page.evaluate(() => { location.hash = '#/parents'; });
    await app.waitScreen('parents');
    await app.parentsTab('sound');
    await page.locator('[data-read-mode="young"]').click();
    await toProfiles();
    await page.locator('.profile-card', { hasText: 'Ouer' }).click();
    await app.waitScreen('start');
    await page.locator('.btn.play').click();
    await app.waitScreen('map');
    await choiceGame(OLDER.game, { reads: false, tiers: OLDER.tiers });
    await sleep(2500);
    check('nothing is read, no speakers', (await seq()).length === 0 && (await page.locator('.opt-speak').count()) === 0);
    section('Grade 1: a lesson page is read out as soon as it opens; Grades 2-3 read it themselves');
    const openLesson = async (child, grade) => {
      const maps = (v) => page.evaluate((x) => { if (x) localStorage.removeItem('leerland-maps'); else localStorage.setItem('leerland-maps', 'off'); }, v);
      await maps(false);
      await toProfiles();
      await page.locator('.profile-card', { hasText: child }).click();
      await app.waitScreen('start');
      await page.locator(`[data-age="${grade}"]`).click();
      await page.locator('.btn.play').click();
      await app.waitScreen('map');
      await maps(true);
      await page.locator('[data-island="maths"]').click();
      await app.waitScreen('island');
      const n = (await played()).length;
      await page.locator('[data-game="deep-maths"]').click();
      await app.waitScreen('game');
      // (Grade 1 opens the first lesson straight away; the others have a map with a Play button)
      await page.waitForSelector('.map-play, .deep-lesson');
      if (await page.locator('.map-play').count()) await page.locator('.map-play').click();
      await page.waitForFunction(() => window.__leerland.lesson);
      return n;
    };
    // (the page text is a long clip; Grades 2-3 only hear a short one, the course name)
    let n0 = await openLesson('Jonk', '1');
    await sleep(2500);
    const g1 = (await played()).slice(n0);
    check('a Grade 1 child hears the lesson page without tapping anything', g1.some((x) => x.length > 30), JSON.stringify(g1));
    await page.locator('[data-action="skip"], [data-action="close"]').first().click();
    await page.waitForFunction(() => !window.__leerland.lesson);
    n0 = await openLesson('Jonk', '2-3');
    await sleep(2500);
    const g23 = (await played()).slice(n0);
    check('a Grade 2-3 child has to tap the speaker for the page (it says only the title)', !g23.some((x) => x.length > 30) && (await page.locator('[data-action="read"]').count()) === 1, `${JSON.stringify(g23)} vs ${JSON.stringify(g1)}`);
    check('no error in the console', app.problems.filter((p) => !/voice clip|Failed to load resource/.test(p)).length === 0, app.problems.join(' | ').slice(0, 300));
    // (last: it plays through every course, which takes a while and leaves the lessons seen)
    section('every game with speakers: no speaker covers the middle of its option or more than ~15% of it, and the middle taps the option');
    // Looks at every option that has a speaker, on the screen now. Returns what is wrong with them.
    const speakerProblems = () => page.evaluate(() => {
      const bad = [];
      let seen = 0;
      for (const o of document.querySelectorAll('.option')) {
        const s = o.querySelector(':scope > .opt-speak');
        if (!s) continue;
        const r = o.getBoundingClientRect(), q = s.getBoundingClientRect();
        if (r.width === 0 || q.width === 0) continue;
        seen++;
        // (an option that is lit up is a little bigger; the measure is the same)
        const ix = Math.max(0, Math.min(r.right, q.right) - Math.max(r.left, q.left));
        const iy = Math.max(0, Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top));
        const share = (ix * iy) / (r.width * r.height);
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        const centre = cx >= q.left && cx <= q.right && cy >= q.top && cy <= q.bottom;
        const top = document.elementFromPoint(cx, cy);
        const hit = Boolean(top) && top.closest('.option') === o && !top.closest('.opt-speak');
        if (centre || share > 0.15 || !hit || q.width < 28 - 0.5) bad.push(`${Math.round(r.width)}x${Math.round(r.height)} speaker ${Math.round(q.width)}px, ${Math.round(share * 100)}% of it${centre ? ', on the middle' : ''}${hit ? '' : ', middle does not tap the option'}`);
      }
      return { bad, seen };
    });
    const asGrade = async (grade) => {
      await toProfiles();
      await page.locator('.profile-card', { hasText: 'Jonk' }).click();
      await app.waitScreen('start');
      await page.locator(`[data-age="${grade}"]`).click();
      await page.locator('.btn.play').click();
      await app.waitScreen('map');
    };
    const gameIds = async () => {
      const ids = new Set();
      for (const isl of ['reading', 'afrikaans', 'english', 'zulu', 'maths', 'science', 'biology', 'technology', 'geography', 'history', 'social', 'lifeskills', 'arts', 'thinking', 'bible', 'together']) {
        await page.evaluate((i) => { location.hash = `#/island/${i}`; }, isl);
        await page.waitForFunction((i) => document.getElementById('app').dataset.screen === 'island', isl).catch(() => undefined);
        await sleep(150);
        for (const g of await page.locator('[data-game]').evaluateAll((e) => e.map((x) => x.dataset.game))) ids.add(g);
      }
      return [...ids];
    };
    page.setDefaultTimeout(4000);
    for (const grade of process.env.NO_SWEEP ? [] : ['1', '2-3']) {
      await page.evaluate(() => { localStorage.setItem('leerland-maps', 'off'); });
      await asGrade(grade);
      const ids = (await gameIds()).slice(0, Number(process.env.SWEEP_N || 9999));
      const failures = [];
      let looked = 0, withSpeakers = 0;
      for (const g of ids) {
        let got = false;
        for (const tier of g.startsWith('deep-') ? [] : [1, 4]) {
          try {
            await openAt(g, tier);
          } catch { break; } // (not a game of questions)
          for (let step = 0; step < 2; step++) {
            // (a game with no voice for its options gets no speakers: nothing to look at, and the next game)
            if (!(await page.waitForSelector('.q-answers .option .opt-speak', { timeout: step ? 3000 : 1300 }).then(() => true, () => false))) break;
            await sleep(150);
            const r = await speakerProblems();
            looked += r.seen;
            if (r.seen) got = true;
            for (const b of r.bad) failures.push(`${g}@${tier}: ${b}`);
            const cur = await app.hook('L.q');
            if (!cur || cur.kind !== 'choice' || cur.finished) break;
            await page.evaluate(() => { window.__qi = window.__leerland.q.index; });
            await page.locator(`.q-answers .option[data-option="${cur.correct}"]`).click({ force: true }).catch(() => undefined);
            await page.waitForFunction(() => window.__leerland.q && window.__leerland.q.index !== window.__qi, undefined, { timeout: 3000 }).catch(() => undefined);
          }
          // (no speakers on the first step says nothing about the later ones: "Tap the boat" names its answer and is not read)
        }
        if (got) withSpeakers++;
      }
      check(`Grade ${grade}: ${looked} options of ${withSpeakers} games checked, speakers are clear of the answers`, failures.length === 0, [...new Set(failures)].slice(0, 6).join(' | '));
      check(`Grade ${grade}: the sweep really reached many games`, withSpeakers >= 15, `${withSpeakers} games`);
      // the lessons: every course, the first question with options
      const deep = ids.filter((g) => g.startsWith('deep-'));
      const dfail = [];
      let dseen = 0;
      for (const g of deep) {
        try {
          await page.evaluate((id) => { window.__leerland.q = null; location.hash = `#/game/${id}`; }, g);
          await page.waitForSelector('.map-play, .deep-lesson, .q-answers', { timeout: 4000 });
          if (await page.locator('.map-play').count()) await page.locator('.map-play').click();
          await page.waitForFunction(() => window.__leerland.lesson || window.__leerland.q, undefined, { timeout: 4000 });
          if (await page.evaluate(() => Boolean(window.__leerland.lesson))) await page.locator('[data-action="skip"], [data-action="close"]').first().click();
          for (let i = 0; i < 4; i++) {
            await page.waitForFunction(() => window.__leerland.q && document.querySelector('.q-answers .option, .q-answers .deep-dot'), undefined, { timeout: 4000 });
            if ((await page.locator('.q-answers .option').count()) > 0) {
              await page.waitForSelector('.q-answers .option .opt-speak', { timeout: 1500 }).catch(() => undefined);
              const r = await speakerProblems();
              dseen += r.seen;
              for (const b of r.bad) dfail.push(`${g}: ${b}`);
              break;
            }
            await page.locator('.q-answers .deep-dot').first().click();
            await page.waitForSelector('[data-action="note-next"]', { timeout: 4000 });
            await page.locator('[data-action="note-next"]').click();
          }
        } catch { /* a course that does not open here */ }
      }
      check(`Grade ${grade}: ${dseen} options of the lesson courses, speakers are clear of the answers`, dfail.length === 0, [...new Set(dfail)].slice(0, 6).join(' | '));
    }
    page.setDefaultTimeout(30000);

  } catch (e) {
    failed++;
    console.log('  CRASH:', e.stack || e);
    if (shots) await page.screenshot({ path: `${shots}/crash.png` }).catch(() => undefined);
  }
  await app.browser.close();
  console.log(`readopts ${w}x${h}: ${passed} checks passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
