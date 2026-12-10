// Checks the chess game in a real browser:  node tests/browser/chess.cjs [width height]
// (needs the built site to be served, see lib.cjs)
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

(async () => {
  const shots = process.env.SHOTS ? `build/shots/chess-${w}x${h}` : undefined;
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots });
  const { page } = app;
  // NOWORKER=1 tries the fallback that thinks in small pieces on the main thread
  if (process.env.NOWORKER) await page.addInitScript(() => { delete window.Worker; });
  const sleep = (ms) => page.waitForTimeout(ms);
  const chess = () => app.hook('L.chess');
  const waitFor = (fn, arg, timeout = 15000) => page.waitForFunction(fn, arg, { timeout }).then(() => true).catch(() => false);

  async function layout(where) {
    const r = await page.evaluate(() => {
      const wide = document.documentElement.scrollWidth - window.innerWidth;
      const small = [...document.querySelectorAll('button')].filter((b) => {
        const q = b.getBoundingClientRect();
        return q.width > 0 && !b.disabled && (q.width < 44 || q.height < 44);
      }).map((b) => `${b.className} ${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}`);
      const svg = document.querySelector('svg.chess-svg');
      const q = svg ? svg.getBoundingClientRect() : null;
      const out = q ? q.right > window.innerWidth + 1 || q.left < -1 || q.bottom > window.innerHeight + 1 : false;
      const pics = [...document.querySelectorAll('img.pic')].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src'));
      return { wide, small, out, size: q ? Math.round(q.width) : 0, pics };
    });
    check(`${where}: no sideways scroll`, r.wide <= 0, `${r.wide}px`);
    check(`${where}: every button is at least 44px`, r.small.length === 0, r.small.slice(0, 4).join(', '));
    check(`${where}: the board fits the screen`, !r.out, `size ${r.size}`);
    check(`${where}: every picture is there`, r.pics.length === 0, r.pics.join(','));
    return r;
  }

  /** Where the middle of a square is on the screen. */
  async function at(sq, bottom) {
    const box = await page.locator('svg.chess-svg').boundingBox();
    const f = sq.charCodeAt(0) - 97;
    const r = Number(sq[1]) - 1;
    const col = bottom === 'w' ? f : 7 - f;
    const row = bottom === 'w' ? 7 - r : r;
    return { x: box.x + ((col + 0.5) * box.width) / 8, y: box.y + ((row + 0.5) * box.height) / 8 };
  }
  async function tap(sq, bottom) {
    const p = await at(sq, bottom);
    await page.mouse.click(p.x, p.y);
  }
  async function move(from, to, bottom, promo) {
    await tap(from, bottom);
    await tap(to, bottom);
    if (promo) {
      await page.waitForSelector('.chess-promote');
      await page.locator(`.chess-promote [data-promo="${{ q: 5, r: 4, b: 3, n: 2 }[promo]}"]`).click();
    }
  }
  async function drag(from, to, bottom) {
    const a = await at(from, bottom);
    const b = await at(to, bottom);
    await page.mouse.move(a.x, a.y);
    await page.mouse.down();
    await page.mouse.move((a.x + b.x) / 2, (a.y + b.y) / 2, { steps: 4 });
    await page.mouse.move(b.x, b.y, { steps: 4 });
    await page.mouse.up();
  }
  const toGame = async () => {
    await page.evaluate(() => { location.hash = '#/map'; });
    await app.waitScreen('map');
    await page.evaluate(() => { location.hash = '#/game/chess'; });
    await page.waitForSelector('.chess-menu');
  };

  try {
    await app.start();
    await app.firstRun({ lang: 'en', children: [['Toets', 'lion']] });
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.waitScreen('profiles');
    await app.play('Toets', '6-8', 'normal');
    await page.evaluate(() => { location.hash = '#/island/thinking'; });
    await app.waitScreen('island');
    check('chess is a game on Thinking Island', (await page.locator('[data-game="chess"]').count()) === 1);
    await page.locator('[data-game="chess"]').click();
    await page.waitForSelector('.chess-menu');
    await app.shot('menu');
    await layout('menu');
    check('three ways in', (await page.locator('.chess-mode').count()) === 3);

    section('how to play');
    await page.locator('.chess-mode.learn').click();
    await page.waitForSelector('.chess-learn svg.chess-svg');
    for (let card = 0; card < 7; card++) {
      const c = await chess();
      check(`card ${card + 1} is showing`, c && c.view === 'learn' && c.card === card, JSON.stringify(c));
      await layout(`learn card ${card + 1}`);
      if (card < 6) {
        // try the piece: pick it, see dots, move it
        const kind = (await chess()).piece;
        const pieceSq = await page.evaluate((k) => {
          const g = [...document.querySelectorAll('.chess-learn g.cp')].find((x) => Number(x.dataset.piece) === k);
          const sq = Number(g.dataset.sq);
          return String.fromCharCode(97 + (sq & 7)) + ((sq >> 4) + 1);
        }, kind);
        await tap(pieceSq, 'w');
        const dots = await page.locator('.chess-learn .target').count();
        check(`card ${card + 1}: shows where the piece may go`, dots >= 3, String(dots));
        if (card === 0 || card === 3) await app.shot(`learn-${card + 1}`);
        const target = await page.evaluate(() => Number(document.querySelector('.chess-learn .target').dataset.target));
        await tap(String.fromCharCode(97 + (target & 7)) + ((target >> 4) + 1), 'w');
        const moved = await page.evaluate((t) => !!document.querySelector(`.chess-learn g.cp[data-sq="${t}"]`), target);
        check(`card ${card + 1}: the piece moves`, moved);
      }
      await page.locator('[data-action="next"]').click();
      await sleep(100);
    }
    await page.waitForSelector('.chess-menu');

    section('play a bot');
    await page.locator('.chess-mode.play').click();
    await page.waitForSelector('.chess-bots');
    check('eight bots', (await page.locator('.chess-bot').count()) === 8);
    await sleep(600);
    await app.shot('setup');
    await layout('setup');
    await page.locator('.chess-bot[data-level="1"]').click();
    await page.locator('.chess-colour[data-colour="white"]').click();
    await page.locator('[data-action="start"]').click();
    await page.waitForSelector('svg.chess-svg');
    await sleep(300);
    await layout('game');
    await app.shot('game-start');
    let c = await chess();
    check('white to move, the board has white at the bottom', c.turn === 'w' && c.bottom === 'w' && c.mode, JSON.stringify(c));
    check(process.env.NOWORKER ? 'without workers the fallback is used' : 'the worker is used', c.mode === (process.env.NOWORKER ? 'chunked' : 'worker'), c.mode);
    await tap('e2', 'w');
    check('a piece shows its legal moves', (await page.locator('.target').count()) === 2);
    await app.shot('game-selected');
    await tap('e4', 'w');
    check('the bot answers', await waitFor(() => window.__leerland.chess && window.__leerland.chess.moves === 2 && !window.__leerland.chess.busy));
    await drag('d2', 'd4', 'w');
    check('a piece can be dragged', await waitFor(() => window.__leerland.chess && window.__leerland.chess.moves >= 3));
    await waitFor(() => window.__leerland.chess && window.__leerland.chess.moves === 4 && !window.__leerland.chess.busy);
    await page.locator('.chess-tool', { hasText: 'Hint' }).click();
    check('a hint draws an arrow', await waitFor(() => !!document.querySelector('.hint-arrow')));
    c = await chess();
    check('the hint was counted', c.hints === 1);
    await page.locator('.chess-tool', { hasText: 'Take back' }).click();
    c = await chess();
    check('take back goes two moves', c.moves === 2 && c.turn === 'w', JSON.stringify(c));
    await page.locator('.chess-tool', { hasText: 'Turn board' }).click();
    c = await chess();
    check('the board turns round', c.bottom === 'b');
    await page.locator('.chess-tool', { hasText: 'Turn board' }).click();
    await app.shot('game-after');
    await page.locator('.chess-tool', { hasText: 'Give up' }).click();
    await page.locator('.confirm-dialog .btn.primary').click();
    await page.waitForSelector('.chess-end');
    check('giving up after two moves pays nothing and is gentle', (await page.locator('.chess-end .results').count()) === 0);
    await app.shot('game-resigned');
    await page.locator('.chess-end [data-action="back"], .chess-end .btn.round').first().click();
    await page.waitForSelector('.chess-bots');

    section('a game that is won pays stars');
    await page.evaluate(() => { window.__leerland.chessStart = '6k1/5ppp/8/8/8/8/5PPP/R3K3 w - - 0 1'; });
    await page.locator('.chess-bot[data-level="5"]').click();
    await page.locator('.chess-colour[data-colour="black"]').click();
    await page.locator('[data-action="start"]').click();
    await page.waitForSelector('svg.chess-svg');
    check('black plays with black at the bottom', await waitFor(() => window.__leerland.chess && window.__leerland.chess.bottom === 'b' && !window.__leerland.chess.busy));
    await page.evaluate(() => { window.__leerland.chessStart = ''; });
    await app.shot('game-black');
    await layout('game as black');
    // a quick win from a prepared position, played as white
    await toGame();
    await page.locator('.chess-mode.play').click();
    await page.evaluate(() => { window.__leerland.chessStart = '6k1/5ppp/8/8/8/8/5PPP/R3K3 w - - 0 1'; });
    await page.locator('.chess-bot[data-level="1"]').click();
    await page.locator('.chess-colour[data-colour="white"]').click();
    await page.locator('[data-action="start"]').click();
    await page.waitForSelector('svg.chess-svg');
    await move('a1', 'a8', 'w');
    await page.waitForSelector('.chess-end .results', { timeout: 15000 });
    c = await chess();
    check('checkmate is a win', c.result === 'won', JSON.stringify(c));
    check('a game of one move is worth one star only', c.stars === 1, String(c.stars));
    await app.shot('game-won');
    await layout('end of game');
    await page.evaluate(() => { window.__leerland.chessStart = ''; });

    section('challenges');
    await toGame();
    await page.locator('.chess-mode.puzzles').click();
    await page.waitForSelector('.chess-pack');
    check('nine packs', (await page.locator('.chess-pack').count()) === 9);
    await app.shot('packs');
    await layout('packs');
    await page.locator('.chess-pack[data-pack="m1"]').click();
    await page.waitForSelector('.chess-puz');
    check('forty puzzles in the first pack', (await page.locator('.chess-puz').count()) === 40);
    await app.shot('pack');
    await layout('pack');
    await page.locator('.chess-puz[data-puzzle="m1-01"]').click();
    await page.waitForSelector('svg.chess-svg');
    await sleep(200);
    await layout('puzzle');
    await app.shot('puzzle');
    c = await chess();
    const line = c.line;
    const bottom = c.bottom;
    // a wrong move first
    const wrong = await page.evaluate(() => {
      const c = window.__leerland.chess;
      return c.fen;
    });
    check('puzzle fen is shown', typeof wrong === 'string');
    const first = line[0];
    // try the king or any other piece: find a piece that is not the one in the solution
    const other = await page.evaluate(([from, side]) => {
      const gs = [...document.querySelectorAll('g.cp')].filter((g) => (side === 'w' ? Number(g.dataset.piece) > 0 : Number(g.dataset.piece) < 0));
      const g = gs.find((x) => String.fromCharCode(97 + (Number(x.dataset.sq) & 7)) + (((Number(x.dataset.sq) >> 4) + 1)) !== from && Math.abs(Number(x.dataset.piece)) === 6);
      return g ? String.fromCharCode(97 + (Number(g.dataset.sq) & 7)) + (((Number(g.dataset.sq) >> 4) + 1)) : null;
    }, [first.slice(0, 2), bottom]);
    if (other) {
      await tap(other, bottom);
      const t = await page.evaluate(() => Number(document.querySelector('.target')?.dataset.target ?? -1));
      if (t >= 0) {
        await tap(String.fromCharCode(97 + (t & 7)) + ((t >> 4) + 1), bottom);
        await sleep(200);
        c = await chess();
        check('a wrong move is a miss, gently', c.misses === 1 && !c.solved, JSON.stringify(c));
        check('the feedback is gentle', /Almost/.test(await page.locator('.chess-feedback').textContent()));
        await sleep(800);
      }
    }
    await move(first.slice(0, 2), first.slice(2, 4), bottom, first[4]);
    await page.waitForSelector('.chess-solved:not([hidden])', { timeout: 10000 });
    c = await chess();
    check('the right move solves it', c.solved === true, JSON.stringify(c));
    await app.shot('puzzle-solved');
    await layout('puzzle solved');
    await page.locator('.chess-solved .primary').click();
    await page.waitForSelector('svg.chess-svg');
    c = await chess();
    check('next puzzle opens', c.id === 'm1-02', c.id);
    // a mate in two, played through
    await toGame();
    await page.locator('.chess-mode.puzzles').click();
    await page.locator('.chess-pack[data-pack="m2"]').click();
    await page.locator('.chess-puz[data-puzzle="m2-01"]').click();
    await page.waitForSelector('svg.chess-svg');
    c = await chess();
    await move(c.line[0].slice(0, 2), c.line[0].slice(2, 4), c.bottom, c.line[0][4]);
    check('the opponent answers and it goes on', await waitFor(() => window.__leerland.chess && window.__leerland.chess.left === 1), JSON.stringify(await chess()));
    await sleep(900);
    await move(c.line[2].slice(0, 2), c.line[2].slice(2, 4), c.bottom, c.line[2][4]);
    await page.waitForSelector('.chess-solved:not([hidden])', { timeout: 10000 });
    check('the second move solves the mate in two', (await chess()).solved === true);

    section('progress is kept');
    await toGame();
    await page.locator('.chess-mode.puzzles').click();
    await page.waitForSelector('.chess-pack');
    check('solved puzzles are counted', Number(await page.locator('.chess-pack[data-pack="m1"]').getAttribute('data-done')) >= 1);

    check('no errors in the console', app.problems.filter((p) => !/favicon|manifest|404|voice/.test(p)).length === 0, app.problems.slice(0, 3).join(' | '));
  } catch (e) {
    failed++;
    console.log('  FAILED:', e.message);
    await app.shot('failure').catch(() => undefined);
  }
  await app.browser.close();
  console.log(`${w}x${h}: ${passed} checks passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
