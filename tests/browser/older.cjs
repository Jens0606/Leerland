// Checks the two games for the older children on Letter Island in a real browser:  node tests/browser/older.cjs [width height]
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
  const shots = process.env.SHOTS ? `build/shots/older-${w}x${h}` : undefined;
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots });
  const { page } = app;
  const sleep = (ms) => page.waitForTimeout(ms);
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
    await page.evaluate(() => { location.hash = '#/map'; });
    await app.waitScreen('map');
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
  const toProfiles = async () => {
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.waitScreen('profiles');
  };

  try {
    await app.start();
    await app.firstRun({ lang: 'en', children: [['Toets', 'lion']] });
    for (const age of ['3-5', '6-8', '9-11']) {
      await toProfiles();
      await app.play('Toets', age, 'gentle');
      section(`what do they share? (${age})`);
      const tiers = age === '3-5' ? [1, 2] : age === '6-8' ? [1, 3, 5] : [3, 5, 7];
      for (const tier of tiers) {
        const q = await openAt('common', tier);
        check(`${age}/${tier}: it is the right game`, q.game === 'common' && q.kind === 'custom');
        const info = await page.evaluate(() => ({ blocks: document.querySelectorAll('.tray .ltile').length, pics: document.querySelectorAll('.common-pics .pic-card').length, word: document.querySelector('.slots').dataset.word, slots: document.querySelectorAll('.slots .slot').length }));
        check(`${age}/${tier}: three pictures`, info.pics === 3);
        check(`${age}/${tier}: at least ten letter blocks`, info.blocks >= 10, String(info.blocks));
        check(`${age}/${tier}: a box for every letter of the word`, info.slots === info.word.length);
        await layout(`common ${age}/${tier}`);
        if (tier === tiers[0]) await app.shot(`common-${age}`);
      }
      // a hint puts the next letter in and takes 30% off; a second takes it to 40% left
      await openAt('common', age === '3-5' ? 1 : 3);
      const word = await page.evaluate(() => document.querySelector('.slots').dataset.word);
      check(`${age}: no hint yet, the whole price`, (await app.hook('L.credit')) === 1);
      await page.locator('[data-action="hint"]').click();
      check(`${age}: a hint puts the first letter in its box`, (await page.locator('.slot.hinted').first().textContent()) === word[0]);
      check(`${age}: a hint takes 30% off`, (await app.hook('L.credit')) === 0.7 && (await page.locator('.common-price').textContent()).includes('30'));
      if (word.length > 2) {
        await page.locator('[data-action="hint"]').click();
        check(`${age}: the second hint takes 30% more`, (await app.hook('L.credit')) === 0.4);
      }
      // a wrong block is refused, the right ones finish the word
      const wrong = await page.evaluate(() => { const w = document.querySelector('.slots').dataset.word; const filled = document.querySelectorAll('.slot.filled').length; const next = w[filled]; const t = [...document.querySelectorAll('.tray .ltile:not(.used)')].find((b) => b.dataset.letter !== next); return t ? t.dataset.letter : null; });
      if (wrong) {
        const before = await page.locator('.slot.filled').count();
        await page.locator(`.tray .ltile[data-letter="${wrong}"]:not(.used)`).first().click();
        check(`${age}: a wrong block does not fill a box`, (await page.locator('.slot.filled').count()) === before);
      }
      await app.buildWord();
      await page.waitForFunction(() => window.__leerland.q.index >= 1 || window.__leerland.q.finished, null, { timeout: 15000 });
      check(`${age}: the word completed, on to the next question`, true);
      await page.evaluate(() => { location.hash = '#/map'; });
      await app.waitScreen('map');
      // a whole round
      await page.evaluate(() => { window.__leerland.q = null; location.hash = '#/game/common'; });
      await page.waitForFunction(() => window.__leerland.q && window.__leerland.q.game === 'common');
      await app.playRound();
      check(`${age}: a perfect round gives three stars`, await page.locator('.results[data-stars="3"]').count() === 1);

      if (age === '3-5') continue;
      section(`write it yourself (${age})`);
      for (const tier of age === '6-8' ? [1, 3] : [3, 5, 7]) {
        await openAt('freehand', tier);
        await page.waitForSelector('svg.free-board');
        const hasPic = await page.locator('.free-prompt img').count();
        check(`${age}/${tier}: ${tier <= 4 ? 'a picture' : 'no picture, only the voice'}`, tier <= 4 ? hasPic === 1 : hasPic === 0);
        await layout(`free ${age}/${tier}`);
        if (tier === 3) await app.shot(`free-${age}`);
        // a wrong word is read and the wrong letters are shown
        await app.writeFree(false);
        await page.waitForSelector('.free-read-letter');
        check(`${age}/${tier}: the tablet says what it read, with the wrong letters marked`, (await page.locator('.free-read-letter.bad').count()) >= 1);
        check(`${age}/${tier}: a wrong word is not accepted`, (await app.hook('L.freehand.judged.right')) === false);
        await page.locator('[data-action="free-erase"]').click().catch(() => {});
        await app.writeFree(true);
        await page.waitForFunction(() => window.__leerland.q.index >= 1 || window.__leerland.q.finished, null, { timeout: 15000 });
        check(`${age}/${tier}: the right word, written freehand, is accepted`, true);
      }
      await page.evaluate(() => { location.hash = '#/map'; });
      await app.waitScreen('map');
      await page.evaluate(() => { window.__leerland.q = null; location.hash = '#/game/freehand'; });
      await page.waitForFunction(() => window.__leerland.q && window.__leerland.q.game === 'freehand');
      await app.playRound();
      check(`${age}: a round of writing it yourself gives stars`, await page.locator('.results[data-stars]').count() === 1 && Number(await page.locator('.results').getAttribute('data-stars')) >= 2, await page.locator('.results').getAttribute('data-stars'));
    }
    section('nothing is missing');
    const missing = await app.hook('L.missing');
    check('no voice clip is missing', missing.length === 0, missing.slice(0, 4).join(' | '));
  } catch (e) {
    failed++;
    console.log(`  CRASH: ${e.stack || e}`);
  }
  check('nothing went wrong in the page', app.problems.length === 0, app.problems.slice(0, 3).join(' | '));
  console.log(`older ${w}x${h}: ${passed} checks passed, ${failed} failed`);
  await app.browser.close();
  process.exit(failed ? 1 : 0);
})();
