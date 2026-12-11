// Checks the games of Thinking Island in a real browser:  node tests/browser/thinking.cjs [width height]
// (needs the built site to be served, see lib.cjs)
const { open, GRADES, rangeOf } = require('./lib.cjs');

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

// the steps of every game, and the ages they belong to
const GAMES = {
  find: { '3-5': [1, 4], '6-8': [3, 6], '9-11': [5, 6] },
  seek: { '3-5': [1, 3], '6-8': [2, 5], '9-11': [4, 7] },
  odd: { '3-5': [1, 3], '6-8': [3, 6], '9-11': [6, 9] },
  sort: { '3-5': [1, 3], '6-8': [2, 6], '9-11': [6, 9] },
  memory: { '3-5': [1, 3], '6-8': [2, 5], '9-11': [4, 7] },
  shapes: { '3-5': [1, 4], '6-8': [3, 8], '9-11': [7, 12] },
  maze: { '3-5': [1, 3], '6-8': [3, 6], '9-11': [5, 9] },
  logic: { '3-5': [1, 2], '6-8': [2, 6], '9-11': [5, 10] },
  robot: { '3-5': [1, 2], '6-8': [2, 5], '9-11': [4, 8] },
};
const top = (game) => Math.max(...Object.values(GAMES[game]).map((b) => b[1]));

(async () => {
  const shots = process.env.SHOTS ? `build/shots/thinking-${w}x${h}` : undefined;
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots });
  const { page, context } = app;
  const cdp = await context.newCDPSession(page);
  const sleep = (ms) => page.waitForTimeout(ms);
  const spokenCount = async () => (await app.hook('L.spoken')).length;
  const spokenHas = (n, test) => page.waitForFunction(([from, src]) => window.__leerland.spoken.slice(from).some((x) => new RegExp(src).test(x)), [n, test.source], { timeout: 8000 }).then(() => true).catch(() => false);
  const nextQuestion = (i) => page.waitForFunction((n) => window.__leerland.q && (window.__leerland.q.finished || window.__leerland.q.index !== n), i, { timeout: 25000 });

  /** A question and its answers are on the screen whole, nothing sticks out, nothing to tap is tiny. */
  async function layout(where) {
    const r = await page.evaluate(() => {
      const wide = document.documentElement.scrollWidth - window.innerWidth;
      const small = [...document.querySelectorAll('button, a.btn')].filter((b) => {
        const q = b.getBoundingClientRect();
        // (a thing that has been sorted lies small in its basket and is no longer tapped; an empty place in a program neither)
        return q.width > 0 && !b.disabled && !b.classList.contains('placed') && (q.width < 40 || q.height < 40);
      }).map((b) => `${b.className} ${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}`);
      const body = document.querySelector('.q-body');
      // (a picture that is shown enlarged in a little window is bigger than its window: the window counts)
      const boxes = body ? [...body.querySelectorAll('*')].filter((e) => !e.parentElement.closest('.zoomed')).map((e) => e.getBoundingClientRect()).filter((q) => q.width > 0) : [];
      const tall = Math.max(0, ...boxes.map((q) => Math.round(q.bottom - window.innerHeight)));
      const out = Math.max(0, ...boxes.map((q) => Math.round(Math.max(q.right - window.innerWidth, -q.left))));
      const pics = [...document.querySelectorAll('img.pic')].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src'));
      // the picture of the question and the answers do not lie on top of each other
      const stage = document.querySelector('.q-stage'), answers = document.querySelector('.q-answers');
      const a = stage && stage.firstElementChild ? stage.firstElementChild.getBoundingClientRect() : null;
      const b = answers && answers.firstElementChild ? answers.getBoundingClientRect() : null;
      const over = a && b && b.height > 0 ? Math.round(Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)) > 4 && Math.round(Math.min(a.right, b.right) - Math.max(a.left, b.left)) > 4 : false;
      const underBar = a ? Math.round(document.querySelector('.topbar').getBoundingClientRect().bottom - a.top) : 0;
      return { wide, small, tall, out, pics, over, underBar };
    });
    check(`${where}: fits the height of the screen`, r.tall <= 0, `${r.tall}px too tall`);
    check(`${where}: fits the width of the screen`, r.wide <= 0 && r.out <= 0, `${Math.max(r.wide, r.out)}px too wide`);
    check(`${where}: nothing to tap is tiny`, r.small.length === 0, r.small.slice(0, 5).join(', '));
    check(`${where}: every picture is there`, r.pics.length === 0, r.pics.slice(0, 4).join(', '));
    check(`${where}: the question and the answers do not cover each other`, !r.over && r.underBar <= 2, `${r.underBar}px under the bar`);
  }

  /** Opens a game at a given step of difficulty. */
  async function openAt(game, tier) {
    if ((await page.evaluate(() => location.hash)) === `#/game/${game}`) {
      await page.evaluate(() => { location.hash = '#/map'; });
      await app.waitScreen('map');
    }
    await page.evaluate(([t, g]) => {
      window.__leerland.tier = t;
      window.__leerland.q = null;
      location.hash = `#/game/${g}`;
    }, [tier, game]);
    await page.waitForFunction((g) => window.__leerland.q && window.__leerland.q.game === g && !window.__leerland.q.finished, game);
    await page.evaluate(() => { window.__leerland.tier = 0; });
    await sleep(350);
    return app.hook('L.q');
  }
  const gamesShown = () => page.locator('[data-game]').evaluateAll((els) => els.map((e) => e.dataset.game).join(' '));
  const toIsland = async () => {
    await page.evaluate(() => { location.hash = '#/island/thinking'; });
    await page.waitForFunction(() => location.hash === '#/island/thinking' && document.getElementById('app').dataset.screen === 'island');
    await sleep(200);
  };
  const toProfiles = async () => {
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.waitScreen('profiles');
  };

  try {
    await app.start();
    await app.firstRun({ lang: 'af', children: [['Toets', 'lion']] });
    await toProfiles();

    section('the island has its games for every age');
    for (const age of GRADES) {
      await app.play('Toets', age, 'normal');
      await toIsland();
      const shown = (await gamesShown()).split(' ');
      check(`${age}: all nine games are there`, ['find', 'seek', 'odd', 'sort', 'memory', 'shapes', 'maze', 'logic', 'robot'].every((g) => shown.includes(g)), shown.join(' '));
      await layout(`the island for ${age}`);
      if (age === '1') await app.shot('island');
      await toProfiles();
    }

    section('every step of every game: it fits, and the right answer is taken');
    await app.play('Toets', '2-3', 'normal');
    for (const game of Object.keys(GAMES)) {
      for (let tier = 1; tier <= top(game); tier++) {
        // some steps have more than one kind of question: look at a few
        const looks = ['memory', 'logic', 'sort', 'shapes'].includes(game) ? 3 : 2;
        for (let look = 0; look < looks; look++) {
          const q = await openAt(game, tier);
          check(`${game} step ${tier}: opens at that step`, q.tier === tier && q.index === 0, JSON.stringify(q));
          await layout(`${game} step ${tier}`);
          if (look === 0) await app.shot(`${game}-${String(tier).padStart(2, '0')}`);
          if (String(q.correct).startsWith('gone:')) {
            // the second half of "which one is gone?" has to fit too
            await page.locator('.mem-eye').click();
            await page.waitForSelector('.mem-options:not([hidden])');
            await sleep(200);
            await layout(`${game} step ${tier}, after the eye`);
            if (look === 0 || tier === top(game)) await app.shot(`${game}-${String(tier).padStart(2, '0')}-gone`);
          }
          await app.answer(true);
          const ok = await nextQuestion(0).then(() => true).catch(() => false);
          check(`${game} step ${tier}: the right answer goes on to the next question`, ok, String(q.correct).slice(0, 60));
        }
      }
    }

    section('a mistake is gentle, and after two the answer is shown');
    for (const game of ['find', 'seek', 'odd', 'shapes', 'logic']) {
      const q = await openAt(game, GAMES[game]['6-8'][0]);
      if (q.kind !== 'choice') continue;
      let n = await spokenCount();
      await app.answer(false);
      check(`${game}: a wrong answer is told to try again`, await spokenHas(n, /robeer|Amper|Kyk mooi/));
      check(`${game}: and the question stays`, (await app.hook('L.q')).index === 0);
      const wrong = (q.correct + 2) % (await page.locator('[data-option]').count());
      await page.locator(`[data-option="${wrong}"]`).click();
      await page.waitForSelector('.option.shown', { timeout: 5000 }).catch(() => null);
      check(`${game}: after two mistakes the right one is shown`, (await page.locator(`[data-option="${q.correct}"].shown`).count()) === 1);
      await nextQuestion(0);
      check(`${game}: and it goes on, with one more question at the end`, (await app.hook('L.q')).total === q.total + 1);
    }

    section('sorting');
    {
      const q = await openAt('sort', 2);
      const baskets = String(q.correct).split(':')[1].split(',').map(Number);
      check('there are things and two baskets', (await page.locator('.sort-item').count()) === baskets.length && (await page.locator('.basket').count()) === 2);
      check('the first thing is picked up already', (await page.locator('.sort-item.on').getAttribute('data-i')) === '0');
      let n = await spokenCount();
      await app.think(String(q.correct), false);
      check('the wrong basket: the thing stays on the tray', (await page.locator('.sort-tray .sort-item').count()) === baskets.length);
      check('and the voice says to try again', await spokenHas(n, /robeer|Amper|Kyk mooi/));
      // another thing can be chosen by tapping it
      await page.locator('.sort-item[data-i="2"]').click();
      check('a tap picks up another thing', (await page.locator('.sort-item.on').getAttribute('data-i')) === '2');
      await page.locator(`.basket[data-basket="${baskets[2]}"]`).click();
      check('the right basket takes it', (await page.locator(`.basket[data-basket="${baskets[2]}"] .sort-item.placed[data-i="2"]`).count()) === 1);
      check('and the next thing is picked up', (await page.locator('.sort-item.on').count()) === 1);
      await layout('sorting, one in the basket');
      await app.think(String(q.correct), false);
      await page.waitForSelector('.sort-item.shown', { timeout: 5000 }).catch(() => null);
      check('after two mistakes everything is put where it belongs', (await page.locator('.sort-tray .sort-item').count()) === 0 && (await page.locator('.basket .sort-item.placed').count()) === baskets.length);
      const sorted = await page.evaluate(() => [...document.querySelectorAll('.basket')].map((b) => [...b.querySelectorAll('.sort-item')].map((i) => Number(i.dataset.i))));
      check('each in its own basket', sorted.every((list, b) => list.every((i) => baskets[i] === b)));
      await nextQuestion(0);
      // an empty hand and a tap on a basket: it says its name
      const q2 = await app.hook('L.q');
      await app.think(String(q2.correct), true);
      await nextQuestion(q2.index);
    }
    for (const tier of [5, 9]) {
      const q = await openAt('sort', tier);
      check(`sorting step ${tier}: ${tier === 5 ? 'three' : 'two'} baskets`, (await page.locator('.basket').count()) === (tier === 5 ? 3 : 2));
      await app.think(String(q.correct), true);
      await layout(`sorting step ${tier}, all sorted`);
      check(`sorting step ${tier}: done when everything is in`, await nextQuestion(0).then(() => true).catch(() => false));
    }

    section('memory');
    {
      // a board of pairs (the game mixes two kinds: ask until one comes)
      let q = await openAt('memory', 3);
      for (let i = 0; i < 12 && !String(q.correct).startsWith('pairs:'); i++) q = await openAt('memory', 3);
      const cards = String(q.correct).split(':')[1].split(',').map(Number);
      check('four pairs lie face down', cards.length === 8 && (await page.locator('.mem-card.up').count()) === 0);
      await app.think(String(q.correct), false);
      check('two that differ are turned back', (await page.locator('.mem-card.up').count()) === 0);
      const first = cards.indexOf(cards[0], 1);
      await page.locator('.mem-card[data-i="0"]').click();
      check('a card that is tapped shows its picture', (await page.locator('.mem-card.up[data-i="0"]').count()) === 1);
      await page.locator(`.mem-card[data-i="${first}"]`).click();
      check('two of the same stay open', (await page.locator('.mem-card.matched').count()) === 2);
      await app.think(String(q.correct), true);
      check('all pairs found: on to the next board', await nextQuestion(0).then(() => true).catch(() => false));
      check('a few turns too many is not a mistake', (await app.hook('L.q')).total === q.total);

      // which one is gone?
      q = await openAt('memory', 3);
      for (let i = 0; i < 12 && !String(q.correct).startsWith('gone:'); i++) q = await openAt('memory', 3);
      const before = await page.locator('.mem-row .mem-pic').count();
      check('five pictures to look at, and an eye', before === 5 && (await page.locator('.mem-eye').isVisible()));
      check('the answers are not there yet', !(await page.locator('.mem-options').isVisible()));
      let n = await spokenCount();
      await page.locator('.mem-eye').click();
      await page.waitForSelector('.mem-options:not([hidden])');
      check('after the eye one is gone and a hole is left', (await page.locator('.mem-row .mem-pic:not(.hole)').count()) === 4 && (await page.locator('.mem-pic.hole').count()) === 1);
      check('the voice asks which one', await spokenHas(n, /Watter een is weg/));
      const left = await page.locator('.mem-row .mem-pic img').evaluateAll((els) => els.map((e) => e.getAttribute('src')));
      const offered = await page.locator('.mem-options img').evaluateAll((els) => els.map((e) => e.getAttribute('src')));
      check('none of the choices is still on the screen', offered.every((o) => !left.includes(o)), offered.join(' '));
      await app.think(String(q.correct), false);
      check('a wrong choice: try again', (await app.hook('L.q')).index === 0 && (await page.locator('.mem-options .option.wrong').count()) === 1);
      await app.think(String(q.correct), true);
      check('the right one goes on', await nextQuestion(0).then(() => true).catch(() => false));
    }

    section('the maze');
    {
      const q = await openAt('maze', 4);
      const way = String(q.correct).split(':')[1].split(' ').map((c) => c.split('.').map(Number));
      const box = await page.locator('.maze').boundingBox();
      const mw = Number(await page.locator('.maze').getAttribute('data-w')), mh = Number(await page.locator('.maze').getAttribute('data-h'));
      const at = ([x, y]) => ({ x: box.x + ((x + 0.5) * box.width) / mw, y: box.y + ((y + 0.5) * box.height) / mh });
      const head = () => page.locator('.maze').getAttribute('data-head');
      check('the maze is as wide as it is told, and big enough to draw in', box.width / mw >= 30 && Math.abs(box.width / mw - box.height / mh) < 1.5, `${Math.round(box.width / mw)}px squares`);
      check('the animal stands at the start', (await head()) === way[0].join('.'));
      // a finger draws the first part of the way
      const upTo = Math.min(way.length - 2, 4);
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ ...at(way[0]), id: 5 }] });
      for (let i = 1; i <= upTo; i++) {
        const a = at(way[i - 1]), b = at(way[i]);
        for (let k = 1; k <= 4; k++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: a.x + ((b.x - a.x) * k) / 4, y: a.y + ((b.y - a.y) * k) / 4, id: 5 }] });
      }
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      check('a finger draws the way and the animal follows', (await head()) === way[upTo].join('.'), `${await head()} / ${way[upTo].join('.')}`);
      // going back rubs the line out
      await page.mouse.click(at(way[upTo - 1]).x, at(way[upTo - 1]).y);
      check('a step back rubs the line out again', (await head()) === way[upTo - 1].join('.') && (await page.locator('.maze-trail').getAttribute('points')).trim().split(' ').length === upTo);
      // through a wall there is no way: find a neighbour that is closed
      const here = way[upTo - 1];
      const closed = await page.evaluate(([x, y, w2, h2]) => {
        // walls are drawn as lines; a wall between two squares is a line on their shared side
        const d = document.querySelector('.maze-walls').getAttribute('d');
        const east = d.includes(` M${(x + 1) * 10} ${y * 10} V${(y + 1) * 10}`);
        const south = d.includes(` M${x * 10} ${(y + 1) * 10} H${(x + 1) * 10}`);
        if (east && x + 1 < w2) return [x + 1, y];
        if (south && y + 1 < h2) return [x, y + 1];
        return null;
      }, [...here, mw, mh]);
      if (closed) {
        await page.mouse.click(at(closed).x, at(closed).y);
        check('a wall cannot be walked through', (await head()) === here.join('.'));
      }
      // the pen draws the rest
      const pen = (type, p, buttons) => cdp.send('Input.dispatchMouseEvent', { type, x: p.x, y: p.y, button: type === 'mouseMoved' ? 'none' : 'left', buttons, clickCount: type === 'mouseMoved' ? 0 : 1, pointerType: 'pen' });
      await pen('mouseMoved', at(way[upTo - 1]), 0);
      await pen('mousePressed', at(way[upTo - 1]), 1);
      for (let i = upTo; i < way.length; i++) {
        const a = at(way[i - 1]), b = at(way[i]);
        for (let k = 1; k <= 3; k++) await pen('mouseMoved', { x: a.x + ((b.x - a.x) * k) / 3, y: a.y + ((b.y - a.y) * k) / 3 }, 1);
      }
      await pen('mouseReleased', at(way[way.length - 1]), 0);
      check('the pen draws the rest, to the star', await nextQuestion(0).then(() => true).catch(() => false));
      check('a maze done without a long way round counts fully', (await app.hook('L.q')).total === q.total);
    }
    {
      const q = await openAt('maze', 7);
      const hasKey = (await page.locator('.maze-thing.key').count()) === 1;
      check('step 7 has a key to fetch', hasKey);
      await app.think(String(q.correct), true);
      check('with the key the maze is done', await nextQuestion(0).then(() => true).catch(() => false));
    }

    section('the robot');
    {
      let q = await openAt('robot', 2);
      check('four arrows, a rubber and a green button', (await page.locator('.rb-op').count()) === 4 && (await page.locator('.rb-erase').count()) === 1 && (await page.locator('.rb-go').count()) === 1);
      check('the green button waits for a program', await page.locator('.rb-go').isDisabled());
      await page.locator('.rb-op[data-op="U"]').click();
      await page.locator('.rb-op[data-op="R"]').click();
      check('tapped arrows line up in the program', (await page.locator('.rb-program').getAttribute('data-program')) === 'U,R');
      await page.locator('.rb-erase').click();
      check('the rubber takes the last one away', (await page.locator('.rb-program').getAttribute('data-program')) === 'U');
      await page.locator('.rb-erase').click();
      let n = await spokenCount();
      await app.think(String(q.correct), false);
      check('a program that does not get there: the voice says so', await spokenHas(n, /vasgeloop|nog nie by die ster/));
      await page.waitForFunction(() => !document.querySelector('.rb-panel.running') && !document.querySelector('.rb-robot.nope'));
      await sleep(1000);
      check('the question stays, and the arrows too, to be mended', (await app.hook('L.q')).index === 0 && (await page.locator('.rb-slot.full').count()) === 1);
      await app.think(String(q.correct), true);
      check('the right program brings the robot to the star', await nextQuestion(0).then(() => true).catch(() => false));

      q = await openAt('robot', 2);
      await app.think(String(q.correct), false);
      await sleep(1600);
      await app.think(String(q.correct), false);
      await page.waitForSelector('.rb-cell.way', { timeout: 8000 }).catch(() => null);
      check('after two tries the way and the program are shown', (await page.locator('.rb-cell.way').count()) >= 2 && (await page.locator('.rb-program').getAttribute('data-program')) === String(q.correct).split(':')[1]);
      await nextQuestion(0);

      q = await openAt('robot', 5);
      check('later the robot walks forward and turns', (await page.locator('.rb-op').count()) === 3 && (await page.locator('.rb-dir').isVisible()));
      await app.think(String(q.correct), true);
      check('and gets there', await nextQuestion(0).then(() => true).catch(() => false));

      q = await openAt('robot', 7);
      const program = String(q.correct).split(':')[1].split(',');
      check('step 7 needs arrows that are done several times', program.some((c) => /\d/.test(c)), program.join(' '));
      await page.locator('.rb-op[data-op="F"]').click();
      await page.locator('.rb-slot[data-slot="0"]').click();
      check('a tap on an arrow in the program does it twice', (await page.locator('.rb-program').getAttribute('data-program')) === 'F2' && (await page.locator('.rb-times').textContent()) === '×2');
      await layout('the robot, with a program');
      await app.think(String(q.correct), true);
      check('and that program gets there too', await nextQuestion(0).then(() => true).catch(() => false));

      q = await openAt('robot', 8);
      check('step 8 has a key', (await page.locator('.rb-key').count()) === 1);
      await app.think(String(q.correct), true);
      check('key first, then the star', await nextQuestion(0).then(() => true).catch(() => false));
    }

    section('whole rounds, for each age');
    for (const age of ['1', '4-5']) {
      await toProfiles();
      await app.play('Toets', age, 'normal');
      for (const game of Object.keys(GAMES)) {
        await page.evaluate(() => { location.hash = '#/island/thinking'; });
        await app.waitScreen('island');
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
    for (const game of ['maze', 'robot', 'memory', 'sort']) {
      await page.evaluate((g) => { window.__leerland.q = null; location.hash = `#/game/${g}`; }, game);
      await page.waitForFunction((g) => window.__leerland.q && window.__leerland.q.game === g, game);
      const q = await app.hook('L.q');
      check(`${game} at the challenge level runs against the clock`, q.timed === true && (await page.locator('.clock').isVisible()));
      await sleep(350); // the board is fitted to the screen a moment after it appears
      await layout(`${game} with the clock`);
      const done = await app.playRound();
      check(`${game} with the clock: the round ends with a score`, done.finished && (await page.locator('.results').count()) === 1);
    }

    section('nothing was said that has no clip');
    const missing = await app.hook('L.missing');
    check('every clip was there', missing.length === 0, missing.slice(0, 8).join(' | '));
    check('no errors in the browser', app.problems.length === 0, app.problems.slice(0, 4).join(' | '));
  } catch (e) {
    failed++;
    console.log(`  STOPPED at screen "${await app.screen().catch(() => '?')}": ${e.message.split('\n')[0]}`);
    await page.screenshot({ path: `build/shots/thinking-stopped-${w}x${h}.png` }).catch(() => null);
  }
  await app.close();
  console.log(`thinking ${w}x${h}: ${passed} checks passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
