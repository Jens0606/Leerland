// Checks the areas of the big islands in a real browser: the chips, the grid that shows one area at a time, every game
// reachable, the choice remembered, and the course tile above the chips:
//   node tests/browser/areas.cjs [width height]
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
  const shots = process.env.SHOTS ? `build/shots/areas-${w}x${h}` : undefined;
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots });
  const { page } = app;
  const toIsland = async (island) => {
    await page.evaluate((i) => { location.hash = `#/island/${i}`; }, island);
    await page.waitForFunction((i) => location.hash === `#/island/${i}` && document.getElementById('app').dataset.screen === 'island', island);
    await page.waitForTimeout(200);
  };
  const shown = () => page.evaluate(() => [...document.querySelectorAll('.game-card')].filter((c) => !c.hidden).map((c) => c.dataset.game));
  const chips = () => page.evaluate(() => [...document.querySelectorAll('[data-action="area"]')].map((c) => ({ id: c.dataset.area, on: c.classList.contains('on'), n: Number(c.querySelector('.area-count').textContent), text: c.querySelector('.area-name').textContent })));
  /** Nothing sticks out sideways, and every chip and tile is big enough for a finger. */
  async function layout(where) {
    const r = await page.evaluate(() => {
      const wide = document.documentElement.scrollWidth - window.innerWidth;
      const small = [...document.querySelectorAll('.island-filter .btn, .game-card:not([hidden])')].filter((b) => {
        const q = b.getBoundingClientRect();
        return q.width > 0 && (q.width < 48 || q.height < 48);
      }).map((b) => `${b.className} ${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}`);
      return { wide, small };
    });
    check(`${where}: fits the width of the screen`, r.wide <= 0, `${r.wide}px too wide`);
    check(`${where}: chips and tiles are at least 48px`, r.small.length === 0, r.small.slice(0, 4).join(', '));
  }

  try {
    await app.start({ areas: true });
    await app.firstRun({ lang: 'af', children: [['Toets', 'lion']] });
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.play('Toets', '2-3', 'normal');

    section('the Maths island: four areas, a few games at a time, the course above');
    await toIsland('maths');
    let cs = await chips();
    check('four area chips', cs.length === 4, cs.map((c) => c.id).join(','));
    check('the first area is open', cs[0].on && cs.slice(1).every((c) => !c.on));
    check('the chips say what is in them, with a count', cs.every((c) => c.text.length > 2 && c.n >= 2), JSON.stringify(cs));
    let s = await shown();
    check('the grid shows the games of that area and the course (at most nine tiles)', s.length <= 9 && s.includes('deep-maths') && s.includes('count') && !s.includes('clock'), s.join(' '));
    check('the course tile stands above the chips', await page.evaluate(() => {
      const c = document.querySelector('.course-card').getBoundingClientRect();
      const f = document.querySelector('.island-filter').getBoundingClientRect();
      return c.bottom <= f.top + 1;
    }));
    check('no "More" area is needed: every game of the island has an area', !cs.some((c) => c.id === 'more'));
    const all = new Set();
    for (const c of cs) {
      await page.locator(`[data-action="area"][data-area="${c.id}"]`).click();
      await page.waitForTimeout(150);
      const now = await shown();
      check(`area ${c.id} shows ${c.n} games and the course`, now.length === c.n + 1, now.join(' '));
      for (const g of now) all.add(g);
    }
    check('together the areas hold every game of the island', all.size === (await page.locator('.game-card').count()), `${all.size}`);
    await layout('maths');
    await app.shot('maths-areas');

    section('a tile of another area opens its game; the area is remembered');
    await page.locator('[data-action="area"][data-area="measure"]').click();
    await page.locator('[data-game="clock"]').click();
    await app.waitScreen('game');
    await page.locator('.topbar .btn').first().click();
    await app.waitScreen('island');
    cs = await chips();
    check('back on the island the same area is open', cs.find((c) => c.id === 'measure').on, JSON.stringify(cs));
    await page.evaluate(() => { location.hash = '#/map'; });
    await app.waitScreen('map');
    await toIsland('maths');
    cs = await chips();
    check('and it is still open after a visit to the map', cs.find((c) => c.id === 'measure').on, JSON.stringify(cs));
    check('the stars of a game are shown on its tile', (await page.locator('[data-game="clock"] .star').count()) === 3);

    section('the Thinking island: areas and the subject chips share one row');
    await toIsland('thinking');
    cs = await chips();
    check('four area chips', cs.length === 4, cs.map((c) => c.id).join(','));
    const rows = await page.evaluate(() => new Set([...document.querySelectorAll('.island-filter')].map((e) => e.className)).size);
    check('one row of chips', rows === 1 && (await page.locator('.island-filter').count()) === 1);
    const subjects = await page.locator('[data-action="filter"]').evaluateAll((b) => b.map((x) => x.dataset.subject));
    check('the subject chips are there too (no "All" with areas)', subjects.length >= 2 && !subjects.includes(''), subjects.join(','));
    await page.locator('[data-action="filter"][data-subject="maths"]').click();
    s = await shown();
    check('a subject chip narrows the island to that subject', s.length >= 1 && s.every((g) => g === 'puzzles'), s.join(' '));
    check('and no area chip is on then', !(await chips()).some((c) => c.on));
    await page.locator('[data-action="area"][data-area="logic"]').click();
    s = await shown();
    check('an area chip shows its games again', s.includes('logic') && s.includes('chess') && !s.includes('memory'), s.join(' '));
    await layout('thinking');
    await app.shot('thinking-areas');

    section('Reading and English have areas; a small island has none');
    for (const [island, n] of [['reading', 3], ['english', 3]]) {
      await toIsland(island);
      cs = await chips();
      check(`${island}: ${n} areas`, cs.length === n, cs.map((c) => `${c.id}:${c.n}`).join(','));
      check(`${island}: at most eight tiles at once`, (await shown()).length <= 9);
      await layout(island);
      await app.shot(`${island}-areas`);
    }
    for (const island of ['science', 'biology', 'together', 'arts']) {
      await toIsland(island);
      check(`${island}: no chips`, (await chips()).length === 0 && (await page.locator('[data-action="area"]').count()) === 0);
    }

    section('the story picker: fifty stories on a few shelves');
    await page.evaluate(() => { location.hash = '#/game/hear'; });
    await page.waitForSelector('.tale-card', { state: 'attached' });
    await page.waitForTimeout(300);
    cs = await chips();
    const cards = await page.locator('.tale-card').count();
    check('the stories to hear are many, on five shelves', cards >= 40 && cs.length === 5, `${cards} stories, ${cs.map((c) => `${c.id}:${c.n}`).join(',')}`);
    check('the shelves together hold every story', cs.reduce((n, c) => n + c.n, 0) === cards);
    check('the written stories are the first shelf, and it is open (the next story to do is there)', cs[0].id === 'stories' && cs[0].on, JSON.stringify(cs));
    let visible = await page.locator('.tale-card:visible').count();
    check('only that shelf is shown', visible === cs[0].n, `${visible}`);
    await page.locator('[data-action="area"][data-area="present"]').click();
    visible = await page.locator('.tale-card:visible').count();
    check('another shelf shows its stories', visible === cs.find((c) => c.id === 'present').n, `${visible}`);
    await page.locator('.tale-card:visible').first().click();
    await page.waitForSelector('.tale', { timeout: 10000 });
    await page.locator('.topbar .btn').first().click();
    await page.waitForSelector('.tale-card', { state: 'attached' });
    await page.waitForTimeout(300);
    check('back from a story the same shelf is open', (await chips()).find((c) => c.id === 'present').on);
    await layout('stories');
    await app.shot('stories-shelves');
    await page.evaluate(() => { location.hash = '#/game/read'; });
    await page.waitForSelector('.tale-card', { state: 'attached' });
    await page.waitForTimeout(300);
    cs = await chips();
    check('the texts to read have shelves of their own', cs.length >= 2 && cs[0].id === 'stories', cs.map((c) => `${c.id}:${c.n}`).join(','));

    section('a child of Grade 1 (fewer games) still gets areas where there are many');
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.play('Toets', '1', 'gentle');
    await toIsland('maths');
    cs = await chips();
    check('Maths for Grade 1 has areas', cs.length >= 3, cs.map((c) => `${c.id}:${c.n}`).join(','));
    const sum = cs.reduce((n, c) => n + c.n, 0);
    check('their counts add up to the games on the island', sum === (await page.locator('.game-card:not(.course-card)').count()), String(sum));
    await toIsland('english');
    check('English for Grade 1 (five games) has no chips', (await chips()).length === 0);
  } catch (e) {
    failed++;
    console.log(`  CRASH: ${e.message}`);
  }
  for (const p of app.problems) console.log(`  problem: ${p}`);
  console.log(`${passed} ok, ${failed} failed${app.problems.length ? `, ${app.problems.length} page problems` : ''}`);
  await app.browser.close();
  process.exit(failed || app.problems.length ? 1 : 0);
})();
