// Checks the puzzle and concentration games of Thinking Island in a real browser:  node tests/browser/puzzle.cjs [width height]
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

// the steps of every game, by the old age bands (the steps of a grade band are halves of these: see rangeOf in lib.cjs)
const GAMES = {
  seqmem: { '3-5': [1, 3], '6-8': [2, 6], '9-11': [4, 8] },
  mirror: { '3-5': [1, 2], '6-8': [2, 6], '9-11': [5, 9] },
  sudoku: { '6-8': [1, 4], '9-11': [5, 8] },
  magic: { '6-8': [1, 5], '9-11': [4, 9] },
  timeline: { '6-8': [1, 5], '9-11': [4, 8] },
  deduce: { '6-8': [1, 4], '9-11': [3, 5] },
};
const only = (process.env.ONLY || '').split(',').filter(Boolean);
const names = () => Object.keys(GAMES).filter((g) => !only.length || only.includes(g));
const top = (game) => Math.max(...Object.values(GAMES[game]).map((b) => b[1]));

(async () => {
  const shots = process.env.SHOTS ? `build/shots/puzzle-${w}x${h}` : undefined;
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots });
  const { page } = app;
  const { layout, openAt, toProfiles, toIsland, gamesShown, sleep } = require('./kit.cjs')(app, check);
  const nextQuestion = (i) => page.waitForFunction((n) => window.__leerland.q && (window.__leerland.q.finished || window.__leerland.q.index !== n), i, { timeout: 30000 });
  const spokenCount = async () => (await app.hook('L.spoken')).length;

  /** Where the middle of a square of a mirror board is on the page. */
  async function mirrorPoint(x, y) {
    const box = await page.locator('.mi-board').boundingBox();
    const [bw, bh] = await page.evaluate(() => { const s = document.querySelector('.mi-board'); return [Number(s.dataset.w), Number(s.dataset.h)]; });
    return { x: box.x + ((3 + (x + 0.5) * 40) / (bw * 40 + 6)) * box.width, y: box.y + ((3 + (y + 0.5) * 40) / (bh * 40 + 6)) * box.height };
  }

  /** Answers the question on the screen, rightly, or with a mistake. */
  async function answer(right = true) {
    const q = await app.hook('L.q');
    const key = String(q.correct);
    const kind = key.slice(0, key.indexOf(':'));
    const rest = key.slice(key.indexOf(':') + 1);
    if (q.kind === 'choice') {
      const open = await page.locator('[data-option]:not([disabled])').evaluateAll((els) => els.map((e) => Number(e.dataset.option)));
      await page.locator(`[data-option="${right ? q.correct : open.find((i) => i !== q.correct)}"]`).click();
    } else if (kind === 'seq') {
      const [mode, list] = [rest.slice(0, rest.indexOf(':')), rest.slice(rest.indexOf(':') + 1)];
      if (mode === 'missing') {
        if (await page.locator('[data-action="look"]').isVisible()) await page.locator('[data-action="look"]').click();
        await page.waitForSelector('.sq-options:not([hidden])');
        const count = await page.locator('.sq-options [data-option]').count();
        await page.locator(`.sq-options [data-option="${right ? Number(list) : (Number(list) + 1) % count}"]`).click();
        return q;
      }
      await page.waitForSelector('.sq-board.ready', { timeout: 20000 });
      const order = list.split(',').map(Number);
      if (!right) {
        const n = await page.locator('.sq-tile').count();
        const wrong = [...Array(n).keys()].find((i) => i !== order[0]);
        await page.locator(`.sq-tile[data-i="${wrong}"]`).click();
        return q;
      }
      for (const i of order) await page.locator(`.sq-tile[data-i="${i}"]`).click();
    } else if (kind === 'mirror') {
      const wanted = rest.split(' ').map((c) => c.split(',').map(Number));
      const auto = (await page.locator('.mi-check').count()) === 0;
      if (!right) {
        const [gw, gh] = await page.evaluate(() => { const s = document.querySelector('.mi-board'); return [Number(s.dataset.w), Number(s.dataset.h)]; });
        const taken = await page.evaluate(() => [...document.querySelectorAll('.mi-mark.given')].map((m) => [Math.round((Number(m.getAttribute('x')) - 3) / 40), Math.round((Number(m.getAttribute('y')) - 3) / 40)]));
        let spot = null;
        for (let y = 0; y < gh && !spot; y++) for (let x = 0; x < gw && !spot; x++) if (![...wanted, ...taken].some((c) => c[0] === x && c[1] === y)) spot = [x, y];
        const p = await mirrorPoint(spot[0], spot[1]);
        await page.mouse.click(p.x, p.y);
        if (!auto) await page.locator('.mi-check').click();
        return q;
      }
      for (const [x, y] of wanted) {
        const p = await mirrorPoint(x, y);
        await page.mouse.click(p.x, p.y);
      }
      if (!auto) await page.locator('.mi-check').click();
    } else if (kind === 'sudoku') {
      const [sol, mask] = rest.split(':');
      const n = Math.sqrt(sol.length);
      let wrongDone = false;
      for (let i = 0; i < sol.length; i++) {
        if (mask[i] === '1') continue;
        let v = Number(sol[i]);
        if (!right && !wrongDone && mask.lastIndexOf('0') === i) { v = (v % n) + 1; wrongDone = true; }
        await page.locator(`.su-cell[data-r="${Math.floor(i / n)}"][data-c="${i % n}"]`).click();
        await page.locator(`.su-key[data-value="${v}"]`).click();
      }
    } else if (kind === 'magic') {
      const list = rest.slice(rest.indexOf(':') + 1).split(',');
      const cells = await page.locator('.ng-cell:not(.fixed)').count();
      for (let i = 0; i < cells; i++) {
        let value = list[i];
        if (!right && i === 0) value = String(Number(value) + 1);
        await page.locator('.ng-cell:not(.fixed)').nth(i).click();
        for (const d of value) await page.locator(`.ng-key[data-key="${d}"]`).click();
      }
      await page.locator('.ng-ok').click();
    } else if (kind === 'timeline') {
      const ids = rest.split(',');
      const inTray = await page.locator('.tl-tray .tl-card').evaluateAll((els) => els.map((e) => e.dataset.id));
      const order = right ? ids : [...ids].reverse().filter((id) => inTray.includes(id));
      for (const id of order) await page.locator(`.tl-card[data-id="${id}"]`).click();
    } else throw new Error(`do not know how to answer ${key}`);
    return q;
  }

  /** A whole round; `wrongAt` lists questions that are first answered wrongly. */
  async function playRound({ wrongAt = [] } = {}) {
    for (let guard = 0; guard < 30; guard++) {
      await page.waitForFunction(() => window.__leerland.q && (window.__leerland.q.finished || document.querySelector('[data-option], .sq-board, .mi-board, .su-grid, .ng-cell, .tl-card')));
      const q = await app.hook('L.q');
      if (q.finished) break;
      if (wrongAt.includes(q.index)) {
        await answer(false);
        await sleep(700);
      }
      await answer(true);
      await nextQuestion(q.index);
    }
    await page.waitForSelector('.results');
    return app.hook('L.q');
  }

  try {
    await app.start();
    await app.firstRun({ lang: 'af', children: [['Toets', 'lion']] });
    await toProfiles();

    section('the island has the games for the right ages');
    for (const age of GRADES) {
      await app.play('Toets', age, 'normal');
      await toIsland('thinking');
      const shown = await gamesShown();
      const want = Object.keys(GAMES).filter((g) => offered(Object.keys(GAMES[g]), age));
      check(`${age}: the puzzle games are there`, want.every((g) => shown.includes(g)), shown.join(' '));
      await layout(`the island for ${age}`);
      await toProfiles();
    }

    section('every step of every game: it fits, and the right answer goes on');
    await app.play('Toets', '2-3', 'normal');
    for (const game of names()) {
      for (let tier = 1; tier <= top(game); tier++) {
        for (let look = 0; look < (game === 'seqmem' ? 2 : 3); look++) {
          const q = await openAt(game, tier);
          check(`${game} step ${tier}: opens at that step`, q.tier === tier && q.index === 0, JSON.stringify(q));
          if (game === 'seqmem' && !String(q.correct).startsWith('seq:missing')) await page.waitForSelector('.sq-board.ready', { timeout: 20000 });
          await layout(`${game} step ${tier}`);
          // the little speaker of an option (read aloud) must not lie over the middle of it: a tap there is an answer
          const covered = await page.evaluate(() => [...document.querySelectorAll('[data-option]')].filter((o) => {
            const r = o.getBoundingClientRect();
            const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
            return r.width > 0 && hit && hit.closest('.opt-speak');
          }).length);
          check(`${game} step ${tier}: the middle of an answer is not covered by its speaker`, covered === 0, String(covered));
          if (look === 0) await app.shot(`${game}-${String(tier).padStart(2, '0')}`);
          if (String(q.correct).startsWith('seq:missing')) {
            await page.locator('[data-action="look"]').click();
            await page.waitForSelector('.sq-options:not([hidden])');
            await sleep(200);
            await layout(`${game} step ${tier}, after the eye`);
            await app.shot(`${game}-${String(tier).padStart(2, '0')}-gap`);
          }
          await answer(true);
          const ok = await nextQuestion(0).then(() => true).catch(() => false);
          check(`${game} step ${tier}: the right answer goes on to the next question`, ok);
        }
      }
    }

    section('a mistake gets a gentle second try; after two the answer is shown');
    for (const [game, tier] of [['seqmem', 2], ['mirror', 1], ['mirror', 3], ['sudoku', 2], ['magic', 2], ['timeline', 2], ['deduce', 2]].filter(([g]) => names().includes(g))) {
      await openAt(game, tier);
      const before = await spokenCount();
      await answer(false);
      await sleep(1600);
      const q = await app.hook('L.q');
      check(`${game}: still the same question after one mistake`, q.index === 0 && !q.finished);
      const said = await page.evaluate((n) => window.__leerland.spoken.slice(n), before);
      check(`${game}: says to try again`, said.some((x) => /Probeer|Amper|Kyk mooi en probeer/.test(x)), said.join(' | '));
      if (game === 'seqmem') await page.waitForSelector('.sq-board.ready', { timeout: 20000 });
      await answer(false);
      const moved = await nextQuestion(0).then(() => true).catch(() => false);
      check(`${game}: after the second mistake the answer is shown and it goes on`, moved);
    }

    section('the hint of the sudoku, and the mirror by dragging');
    {
      await openAt('sudoku', 3);
      const before = await page.locator('.su-cell.filled, .su-cell.hinted').count();
      await page.locator('[data-action="hint"]').click();
      check('the hint fills a square', (await page.locator('.su-cell.hinted').count()) === 1 && (await page.locator('.su-cell.hintline').count()) > 0);
      check('a hint costs a part of the points', (await app.hook('L.credit')) < 1, String(await app.hook('L.credit')));
      void before;
      // a hint all the way to the end finishes the puzzle
      for (let i = 0; i < 20 && (await page.locator('.su-cell:not(.fixed):empty').count()); i++) await page.locator('[data-action="hint"]').click();
      check('hints lead to the answer', await nextQuestion(0).then(() => true).catch(() => false));

      // some questions of the later steps are counting questions (a choice): open again until one has squares to fill
      let q = await openAt('mirror', 4);
      for (let again = 0; again < 30 && q.kind === 'choice'; again++) q = await openAt('mirror', 4);
      const wanted = String(q.correct).slice(7).split(' ').map((c) => c.split(',').map(Number));
      // drag over the squares in a row
      const rows = new Map();
      for (const [x, y] of wanted) rows.set(y, [...(rows.get(y) || []), x].sort((a, b) => a - b));
      for (const [y, xs] of rows) {
        let i = 0;
        while (i < xs.length) {
          let j = i;
          while (j + 1 < xs.length && xs[j + 1] === xs[j] + 1) j++;
          const a = await mirrorPoint(xs[i], y), b = await mirrorPoint(xs[j], y);
          await page.mouse.move(a.x, a.y);
          await page.mouse.down();
          await page.mouse.move((a.x + b.x) / 2, (a.y + b.y) / 2, { steps: 4 });
          await page.mouse.move(b.x, b.y, { steps: 4 });
          await page.mouse.up();
          i = j + 1;
        }
      }
      await page.locator('.mi-check').click();
      check('dragging over squares fills them', await nextQuestion(0).then(() => true).catch(() => false));
    }

    section('the timeline: a card dragged into a place, and swapped');
    {
      const q = await openAt('timeline', 2);
      const ids = String(q.correct).slice(9).split(',');
      // drag the first card of the tray to the last place
      const card = page.locator(`.tl-card[data-id="${ids[0]}"]`);
      const slot = page.locator(`.tl-slot[data-slot="${ids.length - 1}"]`);
      const a = await card.boundingBox(), b = await slot.boundingBox();
      await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
      await page.mouse.down();
      await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 8 });
      await page.mouse.up();
      check('the card is in the last place', (await page.locator(`.tl-slot[data-slot="${ids.length - 1}"] .tl-card[data-id="${ids[0]}"]`).count()) === 1);
      // a tap puts the others in the first free places, and a tap on a card in a place sends it back
      await page.locator(`.tl-slot[data-slot="${ids.length - 1}"] .tl-card`).click();
      check('a tap on a placed card sends it back', (await page.locator('.tl-tray .tl-card').count()) === ids.length);
      await app.shot('timeline-drag');
      // the whole line by touch
      for (const id of ids) await page.touchscreen.tap(...(await page.locator(`.tl-card[data-id="${id}"]`).boundingBox().then((r) => [r.x + r.width / 2, r.y + r.height / 2])));
      check('a finger puts them in order too', await nextQuestion(0).then(() => true).catch(() => false));
    }

    section('whole rounds, for each age');
    for (const age of ['1', '4-5']) {
      await toProfiles();
      await app.play('Toets', age, 'normal');
      for (const game of names().filter((g) => offered(Object.keys(GAMES[g]), age))) {
        await page.evaluate(() => { location.hash = '#/island/thinking'; });
        await app.waitScreen('island');
        await page.locator(`[data-game="${game}"]`).click();
        await app.waitScreen('game');
        const first = await app.hook('L.q');
        const [lo, hi] = rangeOf(GAMES[game], age);
        check(`${game} for ${age}: starts at a step of that age`, first && first.tier >= lo && first.tier <= hi, JSON.stringify(first));
        const q = await playRound();
        const stars = Number(await page.locator('.results').getAttribute('data-stars'));
        check(`${game} for ${age}: a round without mistakes earns three stars`, q.finished && stars === 3, `${stars} stars`);
        await layout(`${game} for ${age}: the results`);
      }
    }
    await toProfiles();
    await app.play('Toets', '4-5', 'hard');
    for (const game of ['seqmem', 'mirror', 'magic', 'timeline']) {
      await page.evaluate((g) => { window.__leerland.q = null; location.hash = `#/game/${g}`; }, game);
      await page.waitForFunction((g) => window.__leerland.q && window.__leerland.q.game === g, game);
      const q = await app.hook('L.q');
      check(`${game} at the challenge level runs against the clock`, q.timed === true && (await page.locator('.clock').isVisible()));
      await sleep(350);
      const done = await playRound();
      check(`${game} with the clock: the round ends with a score`, done.finished && (await page.locator('.results').count()) === 1);
    }

    section('nothing was said that has no clip');
    const missing = await app.hook('L.missing');
    check('every clip was there', missing.length === 0, missing.slice(0, 8).join(' | '));
    check('no errors in the browser', app.problems.length === 0, app.problems.slice(0, 4).join(' | '));
  } catch (e) {
    failed++;
    console.log(`  STOPPED at screen "${await app.screen().catch(() => '?')}": ${e.message.split('\n')[0]}`);
    await page.screenshot({ path: `build/shots/puzzle-stopped-${w}x${h}.png` }).catch(() => null);
  }
  await app.close();
  console.log(`puzzle ${w}x${h}: ${passed} checks passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
