// Checks the games of English Island in a real browser:  node tests/browser/english.cjs [width height]
// (needs the built site to be served, see lib.cjs)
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

// the steps of every game by the old age bands (no entry: not made for that band; a grade band's steps are halves of them, see rangeOf in lib.cjs)
const GAMES = {
  listen: { '3-5': [1, 4], '6-8': [3, 6], '9-11': [5, 6] },
  name: { '3-5': [1, 3], '6-8': [2, 5], '9-11': [4, 5] },
  vocab: { '6-8': [1, 4], '9-11': [3, 7] },
  spell: { '6-8': [1, 4], '9-11': [4, 7] },
  sentence: { '6-8': [1, 3], '9-11': [3, 6] },
  gap: { '6-8': [1, 3], '9-11': [3, 6] },
};
// the games that need fluent reading start at Grade 2 (`minGrade`)
const NEEDS_READING = ['vocab', 'spell', 'sentence', 'gap'];
const at = (game, age) => offered(Object.keys(GAMES[game]), age) && !(age === '1' && NEEDS_READING.includes(game));
const top = (game) => Math.max(...Object.values(GAMES[game]).map((b) => b[1]));
const TRY_AGAIN = /robeer|Amper|Kyk mooi|Try|Almost|Look/;

(async () => {
  const shots = process.env.SHOTS ? `build/shots/english-${w}x${h}` : undefined;
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots });
  const { page } = app;
  const { layout, openAt, toProfiles, toIsland, gamesShown, sleep } = require('./kit.cjs')(app, check);
  const spokenCount = async () => (await app.hook('L.spoken')).length;
  const spokenSince = async (n) => (await app.hook('L.spoken')).slice(n);
  const spokenHas = (n, test) => page.waitForFunction(([from, src]) => window.__leerland.spoken.slice(from).some((x) => new RegExp(src).test(x)), [n, test.source], { timeout: 8000 }).then(() => true).catch(() => false);
  const nextQuestion = (i) => page.waitForFunction((n) => window.__leerland.q && (window.__leerland.q.finished || window.__leerland.q.index !== n), i, { timeout: 25000 });

  try {
    await app.start();
    await app.firstRun({ lang: 'af', children: [['Toets', 'lion']] });
    await toProfiles();

    section('the map has room for the new island');
    await app.play('Toets', '2-3', 'normal');
    {
      const r = await page.evaluate(() => {
        const boxes = [...document.querySelectorAll('.sea .island')].map((e) => ({ id: e.dataset.island, r: e.getBoundingClientRect(), sign: e.querySelector('.island-sign').getBoundingClientRect() }));
        const overlap = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2;
        const covered = [];
        for (const a of boxes) for (const b of boxes) if (a !== b && overlap(a.sign, b.sign)) covered.push(`${a.id}/${b.id}`);
        return {
          ids: boxes.map((b) => b.id),
          out: boxes.filter((b) => b.r.left < -1 || b.r.right > innerWidth + 1).map((b) => b.id),
          small: boxes.filter((b) => b.r.width < 110).map((b) => `${b.id} ${Math.round(b.r.width)}`),
          covered,
          wide: document.documentElement.scrollWidth - innerWidth,
          tall: document.documentElement.scrollHeight - innerHeight,
        };
      });
      check('all the islands and the farm are on the map', ['reading', 'maths', 'thinking', 'english', 'farm'].every((i) => r.ids.includes(i)), r.ids.join(' '));
      check('each is whole inside the width of the screen (the map scrolls up and down)', r.out.length === 0 && r.wide <= 0, `${r.out.join(' ')} wide ${r.wide}`);
      check('none is too small to tap', r.small.length === 0, r.small.join(', '));
      check('no name covers another', r.covered.length === 0, r.covered.join(' '));
      await app.shot('map');
      const n = await spokenCount();
      await page.locator('[data-island="english"]').click();
      await app.waitScreen('island');
      check('the island says its name', await spokenHas(n, /Engels/));
    }
    await toProfiles();

    section('the island has its games for every age');
    for (const age of GRADES) {
      await app.play('Toets', age, 'normal');
      await toIsland('english');
      // (the course and the language games of the Afrikaans and English islands are on this island too)
      const shown = (await gamesShown()).filter((g) => !['deep-english', 'language', 'words'].includes(g));
      // ('readaloud' is on the island at every age; it has its own test, readaloud.cjs)
      const want = [...Object.keys(GAMES).filter((g) => at(g, age)), 'readaloud'];
      check(`${age}: the games for that age are there`, want.every((g) => shown.includes(g)) && shown.length === want.length, shown.join(' '));
      await layout(`the island for ${age}`);
      if (age !== '2-3') await app.shot(`island-${age}`);
      await toProfiles();
    }

    section('every step of every game: it fits, and the right answer is taken');
    await app.play('Toets', '2-3', 'normal');
    for (const game of Object.keys(GAMES)) {
      for (let tier = 1; tier <= top(game); tier++) {
        const looks = game === 'vocab' || game === 'gap' ? 3 : 2;
        for (let look = 0; look < looks; look++) {
          const n = await spokenCount();
          const q = await openAt(game, tier);
          check(`${game} step ${tier}: opens at that step`, q.tier === tier && q.index === 0, JSON.stringify(q));
          await layout(`${game} step ${tier}`);
          if (look === 0) await app.shot(`${game}-${String(tier).padStart(2, '0')}`);
          // (what is asked for comes at the end of the question: hear it out)
          if (look === 0 && game === 'listen') await spokenHas(n, /^en:/);
          await app.answer(true);
          const ok = await nextQuestion(0).then(() => true).catch(() => false);
          check(`${game} step ${tier}: the right answer goes on to the next question`, ok, String(q.correct).slice(0, 60));
          if (look === 0 && game !== 'vocab') check(`${game} step ${tier}: English is spoken, though the app is in Afrikaans`, (await spokenSince(n)).some((x) => x.startsWith('en:')), (await spokenSince(n)).slice(0, 4).join(' | '));
        }
      }
    }

    section('listen and choose');
    {
      const q = await openAt('listen', 2);
      check('three pictures, and the headphones to hear it again', (await page.locator('[data-option]').count()) === 3 && (await page.locator('.hear-again').count()) === 1);
      let n = await spokenCount();
      await page.locator('.hear-again').click();
      check('the headphones say the word again, in English', await spokenHas(n, /^en:/));
      n = await spokenCount();
      await app.answer(false);
      check('a wrong picture says its own English word, and to try again', (await spokenHas(n, /^en:/)) && (await spokenHas(n, TRY_AGAIN)));
      check('and the question stays', (await app.hook('L.q')).index === 0);
      const wrong = (q.correct + 2) % 3;
      await page.locator(`[data-option="${wrong}"]`).click();
      await page.waitForSelector('.option.shown', { timeout: 5000 }).catch(() => null);
      check('after two mistakes the right one is shown', (await page.locator(`[data-option="${q.correct}"].shown`).count()) === 1);
      await nextQuestion(0);
      for (const [tier, what, sel] of [[4, 'coloured shapes', '.option.drawn svg'], [5, 'groups to count', '.option.drawn .heard-rows']]) {
        await openAt('listen', tier);
        check(`step ${tier}: four ${what}`, (await page.locator(sel).count()) === 4);
        await app.answer(true);
        await nextQuestion(0);
      }
    }

    section('what is it in English? (for those who cannot read yet)');
    {
      const q = await openAt('name', 2);
      const right = Number(String(q.correct).split(':')[1]);
      check('a picture, three cards with an ear, and a green button', (await page.locator('.name-stage .pic-card').count()) === 1 && (await page.locator('.ear-card').count()) === 3 && (await page.locator('.ear-ok').count()) === 1);
      check('the green button waits until a card is chosen', await page.locator('.ear-ok').isDisabled());
      check('no English word is written anywhere', (await page.locator('.q-answers').innerText()).replace(/[\s\d]/g, '') === '');
      let n = await spokenCount();
      const other = (right + 1) % 3;
      await page.locator(`.ear-card[data-i="${other}"]`).click();
      check('a card says its English word when it is tapped', await spokenHas(n, /^en:/));
      check('and is marked, without being judged yet', (await page.locator('.ear-card.on').count()) === 1 && (await app.hook('L.q')).index === 0 && (await page.locator('.ear-card.wrong').count()) === 0);
      check('now the green button can be tapped', await page.locator('.ear-ok').isEnabled());
      // listening to another card first is free
      await page.locator(`.ear-card[data-i="${right}"]`).click();
      await page.locator(`.ear-card[data-i="${other}"]`).click();
      check('only one card is chosen at a time', (await page.locator('.ear-card.on').count()) === 1);
      n = await spokenCount();
      await page.locator('.ear-ok').click();
      check('the wrong card: try again', await spokenHas(n, TRY_AGAIN));
      check('that card is put aside, and the button waits again', (await page.locator(`.ear-card[data-i="${other}"]`).isDisabled()) && (await page.locator('.ear-ok').isDisabled()));
      await layout('the ear cards, one put aside');
      await page.locator(`.ear-card[data-i="${right}"]`).click();
      await page.locator('.ear-ok').click();
      check('the right card: on to the next', await nextQuestion(0).then(() => true).catch(() => false));
      // two mistakes: the right card is shown
      const q2 = await app.hook('L.q');
      const r2 = Number(String(q2.correct).split(':')[1]);
      await app.think(String(q2.correct), false);
      const second = [0, 1, 2].find((i) => i !== r2 && i !== (r2 + 1) % 3);
      await page.locator(`.ear-card[data-i="${second}"]`).click();
      await page.locator('.ear-ok').click();
      await page.waitForSelector('.ear-card.shown', { timeout: 5000 }).catch(() => null);
      check('after two mistakes the right card is shown', (await page.locator(`.ear-card[data-i="${r2}"].shown`).count()) === 1);
      await nextQuestion(q2.index);

      const q4 = await openAt('name', 4);
      check('from step 4 the English words are written', q4.kind === 'choice' && (await page.locator('.word-options [data-option] > span:first-child').count()) === 3);
    }

    section('word power');
    {
      await openAt('vocab', 1);
      check('step 1: a picture, the Afrikaans word, and three English words', (await page.locator('.vocab-pic img').count()) === 1 && (await page.locator('.vocab-word[data-lang="af"]').count()) === 1 && (await page.locator('[data-option]').count()) === 3);
      const n = await spokenCount();
      await app.answer(true);
      check('the chosen word is said in English', await spokenHas(n, /^en:/));
      await nextQuestion(0);
      await openAt('vocab', 2);
      check('step 2: an English word, no picture, four Afrikaans words', (await page.locator('.vocab-pic').count()) === 0 && (await page.locator('.vocab-word[data-lang="en"]').count()) === 1 && (await page.locator('[data-option]').count()) === 4);
      const m = await spokenCount();
      await app.answer(true);
      check('the chosen word is said in Afrikaans', await spokenHas(m, /^af:/));
      await nextQuestion(0);
      await openAt('vocab', 6);
      check('step 6: the question is written in English', /^Which one/.test(await page.locator('.q-text').innerText()));
    }

    section('spell in English');
    {
      const n = await spokenCount();
      await openAt('spell', 3);
      const b = await app.built();
      check('the word to build is the English one', await spokenHas(n, new RegExp(`^en:${b.word}$`, 'i')), b.word);
      await app.wrongTile();
      check('a wrong letter does not go in', (await app.built()).filled === 0);
      await app.buildWord();
      check('the right letters build the word', (await app.built()).filled === b.word.length);
      await nextQuestion(0);
    }

    section('build the sentence');
    {
      let n = await spokenCount();
      const q = await openAt('sentence', 1);
      const words = String(q.correct).split(':')[1].split('|');
      check('there is a tile for every word', (await page.locator('.wtile').count()) === words.length);
      check('the sentence is heard in English', await spokenHas(n, /^en:.+[.?!]$/));
      check('the line is empty to begin with', (await page.locator('.sentence-line .sword').count()) === 0 && (await page.locator('.sentence-line .sgap').count()) === 1);
      n = await spokenCount();
      await app.think(String(q.correct), false);
      check('a word that does not come next stays on its tile', (await page.locator('.sentence-line .sword').count()) === 0 && (await page.locator('.wtile.used').count()) === 0);
      check('and the voice says to try again', await spokenHas(n, TRY_AGAIN));
      await app.think(String(q.correct), true);
      const line = (await page.locator('.sentence-line').innerText()).replace(/\s+/g, ' ').trim();
      check('the words make the sentence, with a capital letter and a full stop', /^[A-Z]/.test(line) && /[.?!]$/.test(line) && line.replace(/[.?!]$/, '').replace(/ $/, '').toLowerCase().split(' ').join('|') === words.join('|').toLowerCase(), line);
      await layout('the sentence, built');
      await nextQuestion(0);
      // two mistakes: the rest of the sentence is shown
      const q2 = await app.hook('L.q');
      await app.think(String(q2.correct), false);
      await app.think(String(q2.correct), false);
      await page.waitForSelector('.sword.shown', { timeout: 5000 }).catch(() => null);
      check('after two mistakes the sentence is shown', (await page.locator('.sentence-line .sword').count()) === String(q2.correct).split('|').length);
      await nextQuestion(q2.index);

      n = await spokenCount();
      await openAt('sentence', 4);
      check('step 4: the sentence is given in Afrikaans, written and spoken', (await page.locator('.sentence-af').count()) === 1 && (await spokenHas(n, /^af:.+[.?!]$/)));
      const q6 = await openAt('sentence', 6);
      const w6 = String(q6.correct).split(':')[1].split('|');
      check('step 6: one tile too many', (await page.locator('.wtile').count()) === w6.length + 1);
      await app.think(String(q6.correct), true);
      check('the word that does not belong is left over', (await page.locator('.wtile:not(.used)').count()) === 1);
      await nextQuestion(0);
    }

    section('which word fits?');
    {
      let n = await spokenCount();
      const q = await openAt('gap', 1);
      const answer = String(q.correct).split(':')[1];
      check('a sentence with a gap, and words to choose from', (await page.locator('.gap-text .gap-slot').count()) === 1 && (await page.locator('.gap-option').count()) >= 2 && (await page.locator('.gap-slot').innerText()).trim() === '');
      check('the sentence is read in English, with a pause', await spokenHas(n, /^en:.*\.\.\./));
      n = await spokenCount();
      await app.think(String(q.correct), false);
      check('a word that does not fit: try again, the gap stays open', (await spokenHas(n, TRY_AGAIN)) && (await page.locator('.gap-slot').innerText()).trim() === '');
      n = await spokenCount();
      await app.think(String(q.correct), true);
      check('the right word goes into the gap', (await page.locator('.gap-slot.filled').innerText()).trim() === answer);
      check('and the whole sentence is read', await spokenHas(n, new RegExp(`^en:.*${answer}`)));
      await nextQuestion(0);
    }

    section('whole rounds, for each age');
    for (const age of ['1', '4-5']) {
      await toProfiles();
      await app.play('Toets', age, 'normal');
      for (const game of Object.keys(GAMES).filter((g) => at(g, age))) {
        await toIsland('english');
        await page.locator(`[data-game="${game}"]`).click();
        await app.waitScreen('game');
        const first = await app.hook('L.q');
        const [lo, hi] = rangeOf(GAMES[game], age);
        check(`${game} for ${age}: starts at a step of that age`, first && first.tier >= lo && first.tier <= hi, JSON.stringify(first));
        const q = await app.playRound();
        const stars = Number(await page.locator('.results').getAttribute('data-stars'));
        check(`${game} for ${age}: a round without mistakes earns three stars`, q.finished && stars === 3, `${stars} stars`);
        await layout(`${game} for ${age}: the results`);
      }
    }
    await toProfiles();
    await app.play('Toets', '4-5', 'hard');
    for (const game of ['vocab', 'sentence', 'gap']) {
      await page.evaluate((g) => { window.__leerland.q = null; location.hash = `#/game/${g}`; }, game);
      await page.waitForFunction((g) => window.__leerland.q && window.__leerland.q.game === g, game);
      const q = await app.hook('L.q');
      check(`${game} at the challenge level runs against the clock`, q.timed === true && (await page.locator('.clock').isVisible()));
      await layout(`${game} with the clock`);
      const done = await app.playRound();
      check(`${game} with the clock: the round ends with a score`, done.finished && (await page.locator('.results').count()) === 1);
    }

    section('with the app in English');
    await toProfiles();
    await app.play('Toets', '2-3', 'normal');
    await page.locator('.lang-switch').click();
    await page.waitForFunction(() => document.documentElement.lang === 'en');
    {
      let n = await spokenCount();
      await openAt('name', 4);
      check('the question is asked in English', await spokenHas(n, /^en:What is this in English/));
      await app.answer(true);
      await nextQuestion(0);
      n = await spokenCount();
      await openAt('sentence', 4);
      check('a sentence to translate is still read in Afrikaans', await spokenHas(n, /^af:.+[.?!]$/));
      n = await spokenCount();
      const q = await openAt('vocab', 2);
      await app.answer(true);
      check('an Afrikaans answer is said by the Afrikaans voice', await spokenHas(n, /^af:/), JSON.stringify(q));
      await nextQuestion(0);
    }
    await page.evaluate(() => { location.hash = '#/map'; });
    await app.waitScreen('map');
    await page.locator('.lang-switch').click();
    await page.waitForFunction(() => document.documentElement.lang === 'af');

    section('the parents see the island in the progress view');
    await page.locator('.parents-btn').first().click();
    await Promise.race([app.waitScreen('parents'), page.waitForSelector('.pin-dialog .pad:not(.off)', { timeout: 20000 })]);
    if ((await app.screen()) !== 'parents') {
      await app.pin('1234');
      await app.waitScreen('parents');
    }
    await page.locator('.child-row', { hasText: 'Toets' }).locator('[data-action="progress"]').click();
    await app.waitScreen('progress');
    {
      const rows = await page.locator('.island-report[data-island="english"] .game-row').evaluateAll((els) => els.map((e) => `${e.dataset.game}:${e.dataset.rounds}`));
      check('every game that was played is listed under English Island', Object.keys(GAMES).every((g) => rows.some((r) => r.startsWith(`${g}:`) && Number(r.split(':')[1]) >= 1)), rows.join(' '));
      await app.shot('progress');
    }

    section('nothing was said that has no clip');
    const missing = await app.hook('L.missing');
    check('every clip was there', missing.length === 0, missing.slice(0, 8).join(' | '));
    check('no errors in the browser', app.problems.length === 0, app.problems.slice(0, 4).join(' | '));
  } catch (e) {
    failed++;
    console.log(`  STOPPED at screen "${await app.screen().catch(() => '?')}": ${e.message.split('\n')[0]}`);
    await page.screenshot({ path: `build/shots/english-stopped-${w}x${h}.png` }).catch(() => null);
  }
  await app.close();
  console.log(`english ${w}x${h}: ${passed} checks passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
