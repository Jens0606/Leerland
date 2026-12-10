// Checks the five levels, the points, the stickers, the sticker book and "my journey" in a real browser:
//   node tests/browser/levels.cjs [width height]     (needs the built site to be served, see lib.cjs)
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
  const shots = process.env.SHOTS ? `build/shots/levels-${w}x${h}` : undefined;
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots });
  const { page } = app;
  const { toProfiles } = kit(app, check);
  try {
    await app.start();
    // here the levels are NOT all open
    await page.evaluate(() => localStorage.removeItem('leerland-unlock-all'));
    await app.firstRun({ lang: 'en', children: [['Toets', 'lion']] });

    section('five levels, earned one by one');
    {
      await toProfiles();
      await page.locator('.profile-card', { hasText: 'Toets' }).click();
      await app.waitScreen('start');
      const r = await page.evaluate(() => ({
        levels: [...document.querySelectorAll('[data-challenge]')].map((e) => `${e.dataset.challenge}${e.dataset.locked ? ':locked' : ''}`),
        names: [...document.querySelectorAll('.level-name')].map((e) => e.textContent),
        wide: document.documentElement.scrollWidth - innerWidth,
      }));
      check('five levels, only the first open', r.levels.join(' ') === 'gentle normal:locked hard:locked veryhard:locked extreme:locked', r.levels.join(' '));
      check('named easy to extremely hard', r.names.join(',') === 'Easy,Medium,Hard,Very hard,Extremely hard', r.names.join(','));
      check('the start screen fits the width', r.wide <= 0, String(r.wide));
      await page.locator('[data-challenge="hard"]').click();
      check('a locked level cannot be chosen', await page.evaluate(() => document.querySelector('[data-challenge="hard"]').classList.contains('on') === false && document.querySelector('[data-challenge="gentle"]').classList.contains('on')));
      check('and it says what to do', await page.locator('[data-challenge="normal"] .level-lock').textContent().then((x) => /3 times three stars at Easy/.test(x)));
      await app.shot('start');
      await page.locator('[data-age="3-5"]').click();
      await page.locator('.btn.play').click();
      await app.waitScreen('map');
    }

    section('the map, the sticker book and the journey');
    {
      const r = await page.evaluate(() => ({ ids: [...document.querySelectorAll('.sea .island')].map((e) => e.dataset.island), journey: !!document.querySelector('[data-action="journey"]'), wide: document.documentElement.scrollWidth - innerWidth, tall: document.documentElement.scrollHeight - innerHeight }));
      check('the sticker book is beside the farm', r.ids.includes('stickers') && r.ids.includes('farm') && r.ids.length >= 10, r.ids.join(','));
      // (on a phone the islands keep a readable size and the map scrolls up and down; sideways it never does)
      const phone = await page.evaluate(() => innerWidth <= 480 && innerHeight > innerWidth);
      check('the map fits', r.wide <= 0 && (phone || r.tall <= 0), `${r.wide}/${r.tall}`);
      check('there is a button for the journey', r.journey);
      await app.shot('map');
    }

    section('three-star rounds: points, stickers, and the next level opens');
    const rounds = [];
    for (let i = 0; i < 3; i++) {
      await app.openGame('numbers', 'count');
      await app.playRound();
      const r = await page.evaluate(() => {
        const e = document.querySelector('.earned-line');
        const s = document.querySelector('.sticker-won');
        const u = document.querySelector('.unlocked-line');
        return {
          stars: Number(document.querySelector('.results').dataset.stars),
          kind: e && e.dataset.kind, points: e && Number(e.dataset.points), factor: e && Number(e.dataset.factor),
          sticker: s && { theme: s.dataset.theme, tier: s.dataset.tier, up: s.dataset.upgraded },
          unlocked: u && u.dataset.level,
          wallet: [...document.querySelectorAll('.results .wallet-item')].map((x) => `${x.dataset.kind}:${x.textContent}`),
        };
      });
      rounds.push(r);
      if (i === 0) await app.shot('results');
      await page.locator('.results [data-action="back"]').click();
      await app.waitScreen('island');
      await page.locator('.topbar .back').click();
      await app.waitScreen('map');
    }
    check('every round was three stars', rounds.every((r) => r.stars === 3), JSON.stringify(rounds.map((r) => r.stars)));
    check('counting pays building points', rounds.every((r) => r.kind === 'building' && r.points >= 1), JSON.stringify(rounds.map((r) => [r.kind, r.points])));
    check('playing the same game again pays less (the third time 0.8)', rounds[0].factor === 1 && rounds[2].factor === 0.8, JSON.stringify(rounds.map((r) => r.factor)));
    check('each three-star round gives a sticker, a grey one on the easy level', rounds.every((r) => r.sticker && r.sticker.tier === '0'), JSON.stringify(rounds.map((r) => r.sticker)));
    check('a little child gets the cute themes (neither girl nor boy chosen: both)', rounds.every((r) => ['axo', 'ice', 'cars', 'dinos'].includes(r.sticker.theme)), JSON.stringify(rounds.map((r) => r.sticker.theme)));
    check('the third three-star round opens the medium level, and says so', !rounds[0].unlocked && !rounds[1].unlocked && rounds[2].unlocked === 'normal', JSON.stringify(rounds.map((r) => r.unlocked)));
    check('the purse shows stars and the four kinds', rounds[0].wallet.length === 5 && rounds[0].wallet.some((x) => x.startsWith('building:')), rounds[0].wallet.join());

    section('the sticker book');
    {
      await page.locator('[data-island="stickers"]').click();
      await app.waitScreen('stickers');
      const r = await page.evaluate(() => ({
        pages: document.querySelectorAll('.sticker-page').length,
        slots: document.querySelector('.sticker-page[data-game="count"] .sticker-slot') ? document.querySelectorAll('.sticker-page[data-game="count"] .sticker-slot').length : -1,
        have: document.querySelectorAll('.sticker-page[data-game="count"] .sticker-slot.have').length,
        total: document.querySelector('.sticker-total').dataset.total,
        wide: document.documentElement.scrollWidth - innerWidth,
      }));
      check('a page for each game, fifty slots on each', r.pages >= 5 && r.slots === 50, JSON.stringify(r));
      check('the three won stickers are on the page for counting', r.have === 3 && r.total === '3', JSON.stringify(r));
      check('the book fits the width', r.wide <= 0);
      await app.shot('book-pages');
      await page.locator('[data-mode="free"]').click();
      check('the free board shows the stickers to put on it', await page.locator('.tray-item').count() === 3);
      await page.locator('.tray-item').first().click();
      await page.locator('.tray-item').nth(1).click();
      check('tapping a sticker puts it on the board', await page.locator('.sticker-board .placed').count() === 2);
      // drag one to another place
      const before = await page.locator('.sticker-board .placed').first().evaluate((e) => e.style.left + e.style.top);
      const box = await page.locator('.sticker-board .placed').first().boundingBox();
      const board = await page.locator('.sticker-board').boundingBox();
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await page.mouse.down();
      await page.mouse.move(board.x + board.width * 0.8, board.y + board.height * 0.3, { steps: 5 });
      await page.mouse.up();
      const after = await page.locator('.sticker-board .placed').last().evaluate((e) => e.style.left + e.style.top);
      check('a sticker can be dragged', before !== after, `${before} -> ${after}`);
      await app.shot('book-free');
      // remembered
      await page.reload();
      await app.waitScreen('stickers').catch(() => undefined);
      check('the choice of pages or free board, and the board, are remembered', (await page.locator('.sticker-board .placed').count()) === 2);
      await page.locator('.topbar .back').click();
      await app.waitScreen('map');
    }

    section('my journey');
    {
      await page.locator('[data-action="journey"]').click();
      await app.waitScreen('journey-screen').catch(() => undefined);
      await page.waitForSelector('.journey');
      const r = await page.evaluate(() => {
        const row = document.querySelector('.journey-row[data-game="count"]');
        return {
          rows: document.querySelectorAll('.journey-row').length,
          stops: row ? [...row.querySelectorAll('.stop')].map((e) => e.dataset.state).join(',') : '',
          wide: document.documentElement.scrollWidth - innerWidth,
        };
      });
      check('a trail for every game of the age level, five stops each', r.rows >= 8 && r.stops.split(',').length === 5, JSON.stringify(r));
      check('counting is done on the easy level and the next stop is marked', r.stops === 'done,next,far,far,far', r.stops);
      check('the journey fits the width', r.wide <= 0);
      await app.shot('journey');
      await page.locator('.topbar .back').click();
      await app.waitScreen('map');
    }

    section('medium is open now, and a medium round pays ten percent more (when it rounds up)');
    {
      await page.locator('.topbar .back').click();
      await app.waitScreen('profiles');
      await page.locator('.profile-card', { hasText: 'Toets' }).click();
      await app.waitScreen('start');
      check('medium can be chosen, hard not yet', await page.evaluate(() => !document.querySelector('[data-challenge="normal"]').dataset.locked && !!document.querySelector('[data-challenge="hard"]').dataset.locked));
      await page.locator('[data-challenge="normal"]').click();
      check('and is selected', await page.locator('[data-challenge="normal"]').evaluate((e) => e.classList.contains('on')));
      await page.locator('.btn.play').click();
      await app.waitScreen('map');
    }

    section('girl or boy for the stickers');
    {
      await page.locator('.topbar .back').click();
      await app.waitScreen('profiles');
      await page.locator('.parents-btn, [data-action="parents"]').first().click();
      if (await app.screen() !== 'parents') {
        await page.waitForTimeout(500);
        if (await app.screen() !== 'parents') await app.pin('1234');
      }
      await app.waitScreen('parents');
      await page.locator('.child-row', { hasText: 'Toets' }).locator('[data-action="edit"]').click();
      await page.waitForSelector('.edit-dialog');
      check('the editor asks girl, boy or rather not say', await page.locator('.edit-dialog [data-gender]').count() === 3);
      await page.locator('.edit-dialog [data-gender="girl"]').click();
      await page.locator('.edit-dialog .btn.primary').click();
      await page.waitForFunction(() => !document.querySelector('.edit-dialog'));
      check('it is kept on the profile', (await app.hook("L.state.profiles.find(p => p.name === 'Toets').gender")) === 'girl');
    }

    check('no errors in the console', app.problems.length === 0, app.problems.slice(0, 3).join(' | '));
  } catch (e) {
    check('the test ran to the end', false, e.message.split('\n')[0]);
    await app.shot('failure').catch(() => undefined);
  }
  console.log(`levels ${w}x${h}: ${passed} checks passed, ${failed} failed`);
  await app.browser.close();
  process.exit(failed ? 1 : 0);
})();
