// Checks the games about the world (the World Island: science, South Africa, life skills, animals, earth, history, cultures, music) in a real browser:  node tests/browser/world.cjs [width height]
const { open } = require('./lib.cjs');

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
  science: { '3-5': [1, 2], '6-8': [1, 4], '9-11': [2, 5] },
  sa: { '6-8': [1, 4], '9-11': [2, 5] },
  life: { '3-5': [1, 2], '6-8': [1, 4], '9-11': [2, 5] },
  animals: { '3-5': [1, 2], '6-8': [1, 4], '9-11': [2, 5] },
  earth: { '3-5': [1, 2], '6-8': [1, 4], '9-11': [2, 5] },
  history: { '6-8': [1, 4], '9-11': [2, 5] },
  culture: { '6-8': [1, 4], '9-11': [2, 5] },
  music: { '3-5': [1, 2], '6-8': [1, 4], '9-11': [2, 5] },
  language: { '6-8': [1, 4], '9-11': [2, 5] },
  words: { '6-8': [1, 4], '9-11': [2, 5] },
  zulu: { '6-8': [1, 4], '9-11': [2, 5] },
  measure: { '6-8': [1, 4], '9-11': [2, 5] },
  shapes3d: { '3-5': [1, 2], '6-8': [1, 4], '9-11': [2, 5] },
  art: { '3-5': [1, 2], '6-8': [1, 4], '9-11': [2, 5] },
  maps: { '6-8': [1, 4], '9-11': [2, 5] },
};

(async () => {
  const shots = process.env.SHOTS ? `build/shots/know-${w}x${h}` : undefined;
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots });
  const { page } = app;
  const { layout, openAt, toProfiles, toIsland, gamesShown, sleep } = require('./kit.cjs')(app, check);
  const nextQuestion = (i) => page.waitForFunction((n) => window.__leerland.q && (window.__leerland.q.finished || window.__leerland.q.index !== n), i, { timeout: 25000 });

  try {
    await app.start();
    await app.firstRun({ lang: 'af', children: [['Toets', 'lion']] });
    await toProfiles();

    section('the games are on the island of their subject, for the right ages');
    // (the island of each game; the language games are on the English island too)
    const HOME = { science: 'science', sa: 'social', life: 'lifeskills', animals: 'biology', earth: 'science', history: 'history', culture: 'social', music: 'arts', language: 'afrikaans', words: 'afrikaans', zulu: 'zulu', measure: 'maths', shapes3d: 'maths', art: 'arts', maps: 'geography' };
    for (const age of ['3-5', '6-8', '9-11']) {
      await app.play('Toets', age, 'normal');
      for (const island of [...new Set(Object.values(HOME)), 'english']) {
        const want = Object.keys(GAMES).filter((g) => GAMES[g][age] && (HOME[g] === island || (island === 'english' && ['language', 'words'].includes(g))));
        if (want.length === 0) continue;
        await toIsland(island);
        const shown = await gamesShown();
        check(`${age}: the games of the ${island} island are there`, want.every((g) => shown.includes(g)), shown.join(' '));
        check(`${age}: no game of another age on the ${island} island`, !(age === '3-5' && ['sa', 'history', 'culture', 'language', 'words', 'zulu', 'measure', 'maps'].some((g) => shown.includes(g))), shown.join(' '));
        await layout(`the ${island} island for ${age}`);
      }
      await toProfiles();
    }

    section('every step of every game: it fits, and the right answer goes on');
    await app.play('Toets', '6-8', 'normal');
    for (const game of Object.keys(GAMES)) {
      const top = Math.max(...Object.values(GAMES[game]).map((b) => b[1]));
      for (let tier = 1; tier <= top; tier++) {
        for (let look = 0; look < 2; look++) {
          const q = await openAt(game, tier);
          check(`${game} step ${tier}: opens at that step`, q.tier === tier && q.index === 0, JSON.stringify(q));
          await layout(`${game} step ${tier}`);
          if (look === 0) await app.shot(`${game}-${tier}`);
          const options = await page.locator('[data-option]').count();
          check(`${game} step ${tier}: ${tier === 1 ? 'three' : 'four'} answers`, options === (tier === 1 || tier === 3 ? 3 : 4) || (tier >= 4 && options === 4), String(options));
          await app.answer(true);
          const ok = await nextQuestion(0).then(() => true).catch(() => false);
          check(`${game} step ${tier}: the right answer goes on to the next question`, ok);
        }
      }
    }

    section('a wrong answer says to try again; the right one is shown after two');
    {
      const q = await openAt('science', 2);
      await app.answer(false);
      check('the question stays', (await app.hook('L.q')).index === 0);
      const wrong = await page.evaluate((c) => [...document.querySelectorAll('[data-option]')].find((e) => Number(e.dataset.option) !== Number(c) && !e.disabled)?.dataset.option, q.correct);
      await page.locator(`[data-option="${wrong}"]`).click();
      await page.waitForSelector('.option.shown', { timeout: 5000 }).catch(() => null);
      check('after two mistakes the right one is shown', (await page.locator(`[data-option="${q.correct}"].shown`).count()) === 1);
    }

    section('no question twice in a round');
    {
      await openAt('earth', 4);
      const asked = new Set();
      let same = 0;
      for (let i = 0; i < 6; i++) {
        const text = await page.locator('.know-stage .q-text').innerText();
        if (asked.has(text)) same++;
        asked.add(text);
        await app.answer(true);
        await nextQuestion(i);
      }
      check('six different questions', same === 0 && asked.size === 6, [...asked].join(' | '));
    }

    const missing = await app.hook('L.missing');
    check('no voice clip was missing', !missing || missing.length === 0, (missing || []).join(' | '));
  } catch (e) {
    console.log(`  STOPPED at screen "${await page.evaluate(() => document.body.dataset.screen).catch(() => '?')}": ${e.message}`);
    failed++;
  } finally {
    console.log(`know ${w}x${h}: ${passed} checks passed, ${failed} failed`);
    await app.close();
    process.exit(failed ? 1 : 0);
  }
})();
