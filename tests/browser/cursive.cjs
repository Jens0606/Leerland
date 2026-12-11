// Checks the handwriting games (cursive letters, join the letters, pattern pen) in a real browser:
//   node tests/browser/cursive.cjs [width height]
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

const GAMES = {
  cursive: { '6-8': [1, 6], '9-11': [3, 8] },
  joinwrite: { '6-8': [1, 5], '9-11': [3, 7] },
  penpattern: { '3-5': [1, 4], '6-8': [3, 7] },
};
const top = (game) => Math.max(...Object.values(GAMES[game]).map((b) => b[1]));

(async () => {
  const shots = process.env.SHOTS ? `build/shots/cursive-${w}x${h}` : undefined;
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots });
  const { page } = app;
  const sleep = (ms) => page.waitForTimeout(ms);
  const nextQuestion = (i) => page.waitForFunction((n) => window.__leerland.q && (window.__leerland.q.finished || window.__leerland.q.index !== n), i, { timeout: 25000 });

  async function layout(where) {
    const r = await page.evaluate(() => {
      const wide = document.documentElement.scrollWidth - window.innerWidth;
      const small = [...document.querySelectorAll('button, a.btn')].filter((b) => {
        const q = b.getBoundingClientRect();
        return q.width > 0 && !b.disabled && (q.width < 44 || q.height < 44);
      }).map((b) => `${b.className} ${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}`);
      const board = document.querySelector('.wb-board');
      const b = board ? board.getBoundingClientRect() : null;
      const bar = document.querySelector('.topbar').getBoundingClientRect();
      const pics = [...document.querySelectorAll('img.pic')].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src'));
      return {
        wide, small, pics,
        below: b ? Math.round(b.bottom - window.innerHeight) : 999,
        right: b ? Math.round(b.right - window.innerWidth) : 999,
        under: b ? Math.round(bar.bottom - b.top) : 0,
        boardW: b ? Math.round(b.width) : 0,
        boardH: b ? Math.round(b.height) : 0,
        buttons: [...document.querySelectorAll('.wb-buttons .btn')].map((e) => Math.round(e.getBoundingClientRect().bottom - window.innerHeight)),
      };
    });
    check(`${where}: the page is there`, r.boardW > 120 && r.boardH > 80, `${r.boardW}x${r.boardH}`);
    check(`${where}: fits the height of the screen`, r.below <= 0 && r.buttons.every((x) => x <= 0), `${r.below}px / ${r.buttons}`);
    check(`${where}: fits the width of the screen`, r.wide <= 0 && r.right <= 0, `${Math.max(r.wide, r.right)}px`);
    check(`${where}: nothing to tap is tiny`, r.small.length === 0, r.small.slice(0, 4).join(', '));
    check(`${where}: every picture is there`, r.pics.length === 0, r.pics.slice(0, 3).join(', '));
    check(`${where}: the page is not under the bar`, r.under <= 2, `${r.under}px`);
    return r;
  }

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
    await page.waitForSelector('.wb-board');
    await sleep(250);
    return app.hook('L.q');
  }

  /** where the board is on the screen: a function from page units to pixels */
  async function mapper() {
    const info = await app.hook('L.write');
    const box = await page.locator('.wb-board').boundingBox();
    const k = Math.min(box.width / info.width, box.height / info.height);
    const ox = box.x + (box.width - info.width * k) / 2;
    const oy = box.y + (box.height - info.height * k) / 2;
    return { info, at: (p) => ({ x: ox + p.x * k, y: oy + p.y * k }) };
  }

  /** the memory steps show the model for a while first: wait until the page can be written on */
  const ready = () => page.waitForFunction(() => window.__leerland.write && !window.__leerland.write.previewing, null, { timeout: 15000 });

  /** writes the stroke at `index` with the mouse; `how` changes the line */
  async function writeStroke(index, how = 'good') {
    const m = await mapper();
    let pts = m.info.strokes[index];
    if (how === 'reverse') pts = [...pts].reverse();
    if (how === 'wobble') pts = pts.map((p, i) => ({ x: p.x + Math.sin(i * 0.7) * 4, y: p.y + Math.cos(i * 0.5) * 4 }));
    if (how === 'scribble') pts = pts.map((p, i) => ({ x: p.x + ((i * 37) % 60) - 30, y: p.y + ((i * 53) % 60) - 30 }));
    const first = m.at(pts[0]);
    await page.mouse.move(first.x, first.y);
    await page.mouse.down();
    const step = Math.max(1, Math.floor(pts.length / 28));
    for (let i = 1; i < pts.length; i += step) {
      const q = m.at(pts[i]);
      await page.mouse.move(q.x, q.y);
    }
    const lastP = m.at(pts[pts.length - 1]);
    await page.mouse.move(lastP.x, lastP.y);
    await page.mouse.up();
  }
  async function writeAll(how = 'good') {
    const info = await app.hook('L.write');
    for (let i = 0; i < info.total; i++) {
      await writeStroke(i, how);
      await sleep(20);
    }
  }

  try {
    await app.start();
    await app.firstRun({ lang: 'af', children: [['Toets', 'lion']] });
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.waitScreen('profiles');

    section('the island shows the games for the right ages');
    const gamesOf = async (age) => {
      await app.play('Toets', age, 'normal');
      await page.evaluate(() => { location.hash = '#/island/reading'; });
      await page.waitForFunction(() => location.hash === '#/island/reading' && document.getElementById('app').dataset.screen === 'island');
      await sleep(200);
      const shown = (await page.locator('[data-game]').evaluateAll((els) => els.map((e) => e.dataset.game)));
      await page.evaluate(() => { location.hash = '#/profiles'; });
      await app.waitScreen('profiles');
      return shown;
    };
    for (const [age, want, not] of [['1', ['cursive', 'joinwrite', 'penpattern'], []], ['2-3', ['cursive', 'joinwrite', 'penpattern'], []], ['4-5', ['cursive', 'joinwrite'], ['penpattern']], ['6-7', ['cursive', 'joinwrite'], ['penpattern']]]) {
      const shown = await gamesOf(age);
      check(`${age}: has ${want.join(', ')}`, want.every((g) => shown.includes(g)), shown.join(' '));
      check(`${age}: has none of ${not.join(', ') || '-'}`, not.every((g) => !shown.includes(g)), shown.join(' '));
    }

    await app.play('Toets', '2-3', 'normal');
    section('every step: it fits, and the right writing is taken');
    for (const game of Object.keys(GAMES)) {
      for (let tier = 1; tier <= top(game); tier++) {
        const q = await openAt(game, tier);
        check(`${game} step ${tier}: opens at that step`, q.tier === tier && q.index === 0 && q.kind === 'custom', JSON.stringify(q));
        await layout(`${game} step ${tier}`);
        if (tier === 1 || tier === top(game) || (game === 'joinwrite' && tier === 7)) await app.shot(`${game}-${tier}`);
        await ready();
        const info = await app.hook('L.write');
        check(`${game} step ${tier}: the strokes are on the page`, info.total >= 1 && info.strokes.every((s) => s.length >= 2), `${info.total}`);
        // wait for the preview of the memory steps to be gone before writing
        await writeAll('good');
        const ok = await page.waitForFunction(() => window.__leerland.write.finished, null, { timeout: 5000 }).then(() => true).catch(() => false);
        check(`${game} step ${tier}: a neat copy is taken`, ok, JSON.stringify((await app.hook('L.write')).last));
        if (tier === 1) await app.shot(`${game}-${tier}-done`);
        await nextQuestion(0).then(() => null).catch(() => null);
      }
    }

    section('a wobbly line is taken, a line the wrong way round is asked for again, gently');
    {
      await openAt('cursive', 2);
      await writeStroke(0, 'wobble');
      let ok = await page.waitForFunction(() => window.__leerland.write.finished || window.__leerland.write.last, null, { timeout: 5000 }).then(() => true).catch(() => false);
      const last = (await app.hook('L.write')).last;
      check('a wobbly letter passes', ok && last && last.pass === true, JSON.stringify(last));
      await nextQuestion(0).catch(() => null);

      await openAt('cursive', 2);
      let before = (await app.hook('L.spoken')).length;
      await writeStroke(0, 'reverse');
      await page.waitForFunction(() => window.__leerland.write.last, null, { timeout: 5000 }).catch(() => null);
      const bad = (await app.hook('L.write')).last;
      check('the wrong way round does not pass, and says why', bad && bad.pass === false && bad.direction === false && bad.hint === 'direction', JSON.stringify(bad));
      await sleep(300);
      const said = (await app.hook('L.spoken')).slice(before).join('|');
      check('and the voice says to try again', /robeer|Amper|Kyk mooi/.test(said), said);
      check('the question stays', (await app.hook('L.q')).index === 0);
      check('the page is ready for another go (no ink left)', await page.waitForFunction(() => document.querySelectorAll('.wb-piece:not(.miss)').length === 0, null, { timeout: 3000 }).then(() => true).catch(() => false));
      await app.shot('after-a-miss');
      await writeStroke(0, 'scribble');
      await page.waitForSelector('.wb-board.revealed', { timeout: 6000 }).catch(() => null);
      check('after two goes that miss, the model is shown', (await page.locator('.wb-board.revealed').count()) === 1);
      check('and the writing is not given any more', (await page.locator('[data-action="wb-done"]').isDisabled()));
      await app.shot('revealed');
      await nextQuestion(0).catch(() => null);
    }

    section('pen and finger: a hand resting on the glass is ignored while the pen is down');
    {
      await openAt('cursive', 2);
      const m = await mapper();
      const pts = m.info.strokes[0];
      const res = await page.evaluate(async ({ pts, box }) => {
        const svg = document.querySelector('.wb-board');
        const r = svg.getBoundingClientRect();
        const k = Math.min(r.width / box.w, r.height / box.h);
        const ox = r.left + (r.width - box.w * k) / 2, oy = r.top + (r.height - box.h * k) / 2;
        const ev = (type, p, kind, id, extra = {}) => svg.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerType: kind, pointerId: id, isPrimary: true, clientX: ox + p.x * k, clientY: oy + p.y * k, pressure: 0.5, ...extra }));
        // the pen comes down at the start, the palm touches elsewhere, then both move
        ev('pointerdown', pts[0], 'pen', 11);
        ev('pointerdown', { x: pts[0].x + 80, y: pts[0].y + 40 }, 'touch', 12);
        for (let i = 1; i < 6; i++) {
          ev('pointermove', pts[i], 'pen', 11);
          ev('pointermove', { x: pts[0].x + 80 + i * 3, y: pts[0].y + 40 }, 'touch', 12);
        }
        const during = document.querySelectorAll('.wb-piece').length;
        const touchOnly = [...document.querySelectorAll('.wb-piece')].length;
        ev('pointerup', pts[5], 'pen', 11);
        ev('pointerup', { x: pts[0].x + 100, y: pts[0].y + 40 }, 'touch', 12);
        // the pen has just been lifted: a touch straight after is still the palm
        ev('pointerdown', { x: pts[0].x + 60, y: pts[0].y + 60 }, 'touch', 13);
        const afterPen = document.querySelectorAll('.wb-piece').length;
        ev('pointerup', { x: pts[0].x + 60, y: pts[0].y + 60 }, 'touch', 13);
        return { during, touchOnly, afterPen };
      }, { pts, box: { w: m.info.width, h: m.info.height } });
      check('only the pen writes while it is down', res.during === 1, JSON.stringify(res));
      check('a touch right after the pen is lifted is still ignored', res.afterPen === 1, JSON.stringify(res));
      await sleep(1000);
      const finger = await page.evaluate((p0) => {
        const svg = document.querySelector('.wb-board');
        const r = svg.getBoundingClientRect();
        svg.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, pointerType: 'touch', pointerId: 21, isPrimary: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 }));
        const n = document.querySelectorAll('.wb-piece').length;
        svg.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, cancelable: true, pointerType: 'touch', pointerId: 21, isPrimary: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 }));
        return n;
      }, pts[0]);
      check('a finger on its own writes (after the pen has gone)', finger === 2, String(finger));
      await page.locator('[data-action="wb-erase"]').click();
      check('the erase button wipes the ink', (await page.locator('.wb-piece:not(.done)').count()) === 0);
    }

    section('memory: the model is shown and taken away, and can be looked at again');
    {
      await openAt('cursive', 6);
      check('the model is shown first', (await app.hook('L.write')).previewing === true);
      await ready();
      check('then it is gone', (await page.locator('.wb-model-line').count()) === 0);
      await page.locator('[data-action="wb-eye"]').click();
      check('the eye shows it again', (await app.hook('L.write')).previewing === true);
      check('looking again costs some of the pay', (await app.hook('L.credit')) < 1);
      await ready();
    }

    section('a round gives stars and farm points');
    {
      await page.evaluate(() => { window.__leerland.q = null; location.hash = '#/game/penpattern'; });
      await page.waitForFunction(() => window.__leerland.q && window.__leerland.q.game === 'penpattern');
      for (let i = 0; i < 12; i++) {
        const q = await app.hook('L.q');
        if (q.finished) break;
        await page.waitForSelector('.wb-board');
        await sleep(200);
        await writeAll('good');
        await nextQuestion(q.index).catch(() => null);
        await sleep(200);
      }
      await page.waitForSelector('.result, .results, [data-stars]', { timeout: 15000 }).catch(() => null);
      const stars = await page.locator('[data-stars]').first().getAttribute('data-stars').catch(() => null);
      check('the round ends with stars', stars !== null && Number(stars) >= 1, String(stars));
      await app.shot('round-done');
    }

    const real = app.problems.filter((p) => !/voice could not be loaded/.test(p));
    check('no errors in the console', real.length === 0, real.slice(0, 3).join(' | '));
  } catch (e) {
    failed++;
    console.log('  CRASH:', e && e.stack ? e.stack.split('\n').slice(0, 6).join('\n') : e);
  }
  console.log(`${passed} checks passed, ${failed} failed`);
  await app.browser.close();
  process.exit(failed ? 1 : 0);
})();
