// Checks quick mental maths, story sums, measure it and graphs in a real browser:  node tests/browser/maths-extras.cjs [width height]
// (needs the built site to be served, see lib.cjs; LEERLAND_LANG=en checks it in English)
const { open, GRADES, rangeOf, offered } = require('./lib.cjs');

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

const GAMES = {
  wordsum: { '6-8': [1, 3], '9-11': [3, 5] },
  measureit: { '6-8': [1, 4], '9-11': [3, 5] },
  graphs: { '3-5': [1, 1], '6-8': [1, 3], '9-11': [3, 5] },
};
// (the tables are by the old age bands; a grade band's steps are halves of them, see rangeOf in lib.cjs)
const FULL = ['bonds', 'addsub', 'times', 'double', 'round', 'part', 'mix'];
const DRILLS = { '1': ['bonds', 'addsub', 'double'], '2-3': FULL, '4-5': FULL, '6-7': FULL };
// word sums need reading: from Grade 2 (`minGrade`)
const at = (game, age) => offered(Object.keys(GAMES[game]), age) && !(age === '1' && game === 'wordsum');

(async () => {
  const shots = process.env.SHOTS ? `build/shots/maths-extras-${w}x${h}` : undefined;
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots });
  const { page } = app;
  const { layout, openAt, toProfiles, toIsland, gamesShown, sleep } = require('./kit.cjs')(app, check);
  const nextQuestion = (i) => page.waitForFunction((n) => window.__leerland.q && (window.__leerland.q.finished || window.__leerland.q.index !== n), i, { timeout: 25000 });

  async function openDrill(type, tier) {
    await page.evaluate(() => { location.hash = '#/map'; });
    await app.waitScreen('map');
    await page.evaluate(([t, ty]) => {
      window.__leerland.tier = t;
      window.__leerland.q = null;
      location.hash = `#/game/drill/${ty}`;
    }, [tier, type]);
    await page.waitForFunction(() => window.__leerland.q && window.__leerland.q.game === 'drill' && !window.__leerland.q.finished);
    await page.evaluate(() => { window.__leerland.tier = 0; });
    await sleep(300);
    return app.hook('L.q');
  }

  try {
    await app.start();
    await app.firstRun({ lang: process.env.LEERLAND_LANG || 'af', children: [['Toets', 'lion']] });
    await toProfiles();

    section('the games are on the number island for the right ages');
    for (const age of GRADES) {
      await app.play('Toets', age, 'normal');
      await toIsland('maths');
      const shown = await gamesShown();
      check(`${age}: the drill is there`, shown.includes('drill'), shown.join(' '));
      for (const g of Object.keys(GAMES)) check(`${age}: ${g} ${at(g, age) ? 'is' : 'is not'} there`, shown.includes(g) === at(g, age), shown.join(' '));
      await layout(`the number island for ${age}`);
      await toProfiles();
    }

    section('the drills to choose from');
    for (const age of ['1', '2-3']) {
      await app.play('Toets', age, 'normal');
      await page.evaluate(() => { location.hash = '#/game/drill'; });
      await page.waitForSelector('.picker-drill .tile');
      const items = await page.locator('.picker-drill .tile').evaluateAll((els) => els.map((e) => e.dataset.item));
      check(`${age}: the kinds of drill`, JSON.stringify(items) === JSON.stringify(DRILLS[age]), items.join(' '));
      const small = await page.locator('.picker-drill .tile').evaluateAll((els) => els.filter((e) => e.getBoundingClientRect().height < 44 || e.getBoundingClientRect().width < 44).length);
      check(`${age}: the tiles are big enough to tap`, small === 0);
      const wide = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      check(`${age}: no sideways scroll`, wide <= 0, String(wide));
      if (age === '2-3') await app.shot('drill-picker');
      await toProfiles();
    }

    section('a drill: friendly clock, a score, every kind and step fits');
    await app.play('Toets', '4-5', 'normal');
    for (const type of DRILLS['4-5']) {
      for (const tier of [3, 5]) {
        const q = await openDrill(type, tier);
        check(`drill ${type} step ${tier}: opens at that step`, q.tier === tier && q.index === 0 && q.kind === 'number' && !q.timed, JSON.stringify(q));
        await layout(`drill ${type} step ${tier}`);
        check(`drill ${type} step ${tier}: the stopwatch shows`, await page.locator('.drill-clock b').isVisible());
        if (tier === 5) await app.shot(`drill-${type}`);
        await app.answer(true);
        check(`drill ${type} step ${tier}: the right answer goes on`, await nextQuestion(0).then(() => true).catch(() => false));
      }
    }

    section('a whole round of ten keeps the best score for the kind of drill');
    {
      let q = await openDrill('bonds', 3);
      check('ten questions', q.total === 10, String(q.total));
      let n = 0;
      while (!q.finished && n < 14) {
        await app.answer(true);
        await nextQuestion(q.index);
        q = await app.hook('L.q');
        n++;
      }
      await page.waitForSelector('.results', { timeout: 8000 });
      const score = Number(await page.locator('[data-score]').first().getAttribute('data-score'));
      check('a score at the end', score >= 100, String(score));
      check('and a new best, the first time', (await page.locator('.new-best').count()) === 1);
      check('three stars for ten right at the first try', (await page.locator('.results').getAttribute('data-stars')) === '3');
      check('points and water are paid as for any game', (await page.locator('.earned-line').count()) === 1 && (await page.locator('.water-won').count()) === 1);
      await app.shot('drill-results');
      await page.evaluate(() => { location.hash = '#/game/drill'; });
      await page.waitForSelector('.picker-drill .tile');
      const best = await page.locator('.picker-drill .tile[data-item="bonds"] .drill-best').textContent();
      check('the picker shows the best score of that kind only', new RegExp(`${score}`).test(best) && (await page.locator('.picker-drill .tile[data-item="times"] .drill-best').count()) === 0, best);
    }

    section('being slow is not punished: a mistake is gentle, and after two the answer is shown');
    {
      const q = await openDrill('times', 3);
      const n = (await app.hook('L.spoken')).length;
      await app.answer(false);
      await sleep(400);
      check('the question stays after one mistake', (await app.hook('L.q')).index === 0);
      await page.locator('.answer-box.wrong').count();
      await sleep(900);
      await app.answer(false);
      await page.waitForSelector('.answer-box.shown', { timeout: 5000 });
      check('after two mistakes the answer is shown', (await page.locator('.answer-box.shown').textContent()) === String(q.correct));
      await nextQuestion(0);
      check('and it goes on, with one more at the end', (await app.hook('L.q')).total === q.total + 1);
      void n;
    }

    section('story sums, measure it and graphs: every step fits, and the right answer goes on');
    await toProfiles();
    for (const age of ['2-3', '4-5']) {
      await app.play('Toets', age, 'normal');
      for (const game of Object.keys(GAMES)) {
        if (!at(game, age)) continue;
        const [lo, hi] = rangeOf(GAMES[game], age);
        for (let tier = lo; tier <= hi; tier++) {
          for (let look = 0; look < 3; look++) {
            const q = await openAt(game, tier);
            check(`${age} ${game} step ${tier}: opens at that step`, q.tier === tier && q.index === 0, JSON.stringify(q));
            await layout(`${age} ${game} step ${tier}`);
            if (look === 0) await app.shot(`${game}-${age}-${tier}`);
            await app.answer(true);
            check(`${age} ${game} step ${tier}: the right answer goes on`, await nextQuestion(0).then(() => true).catch(() => false), String(q.correct));
          }
        }
      }
      await toProfiles();
    }

    section('story sums: after two mistakes a bar model shows how it works out');
    {
      await toProfiles();
      await app.play('Toets', '4-5', 'normal');
      for (const tier of [3, 5]) {
        const q = await openAt('wordsum', tier);
        await app.answer(false);
        await sleep(500);
        check(`step ${tier}: one mistake shows no hint yet`, (await page.locator('.bar-hint').count()) === 0);
        await page.waitForFunction(() => !document.querySelector('.answer-box.wrong') || true);
        await sleep(700);
        await app.answer(false);
        await page.waitForSelector('.bar-hint svg.bar-model', { timeout: 5000 });
        const rows = await page.locator('.bar-hint').getAttribute('data-bars');
        check(`step ${tier}: the bar model is drawn`, (await page.locator('.bar-model rect.bar-part').count()) >= 2 && Number(rows) >= 1);
        check(`step ${tier}: and the answer is shown`, (await page.locator('.answer-box.shown').textContent()) === String(q.correct));
        await layout(`word sum bar model, step ${tier}`);
        await app.shot(`wordsum-bars-${tier}`);
        await nextQuestion(0);
      }
    }

    section('a round of story sums, measuring and graphs is paid like any other');
    for (const game of ['wordsum', 'measureit', 'graphs']) {
      let q = await openAt(game, 3);
      let n = 0;
      while (!q.finished && n < 14) {
        await app.answer(true);
        await nextQuestion(q.index);
        q = await app.hook('L.q');
        n++;
      }
      await page.waitForSelector('.results', { timeout: 8000 });
      check(`${game}: stars, points and water at the end`, (await page.locator('.earned-line').count()) === 1 && (await page.locator('.water-won').count()) === 1);
    }

  } catch (e) {
    failed++;
    console.log(`  CRASH: ${e && e.stack ? e.stack : e}`);
  }
  // (the recorded voice is not part of the preview build)
  const problems = app.problems.filter((p) => !/voice could not be loaded/.test(p));
  if (problems.length) {
    failed++;
    console.log('  problems:', problems.slice(0, 5).join(' | '));
  }
  await app.browser.close();
  console.log(`${passed} checks passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
