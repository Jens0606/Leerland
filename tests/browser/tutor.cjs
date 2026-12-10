// Checks the tutor's lessons in a real browser:  node tests/browser/tutor.cjs [width height]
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
  const shots = process.env.SHOTS ? `build/shots/tutor-${w}x${h}` : undefined;
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots });
  const { page } = app;
  const problems = app.problems;
  try {
    await app.start();
    await app.firstRun({ lang: 'en' });
    // lessons on: this test is about them
    await page.evaluate(() => localStorage.removeItem('leerland-lessons'));
    await page.locator('.topbar .back, [data-action="back"]').first().click().catch(() => {});

    const fits = async (where) => {
      const r = await page.evaluate(() => {
        const box = document.querySelector('.lesson').getBoundingClientRect();
        const kids = [...document.querySelectorAll('.lesson *')].map((e) => e.getBoundingClientRect()).filter((q) => q.width > 0);
        const out = Math.max(0, ...kids.map((q) => Math.round(Math.max(q.right - window.innerWidth, -q.left, q.bottom - window.innerHeight, -q.top))));
        const small = [...document.querySelectorAll('.lesson button')].filter((b) => { const q = b.getBoundingClientRect(); return q.height < 40 || q.width < 40; }).length;
        return { out, small, over: document.documentElement.scrollHeight - window.innerHeight };
      });
      check(`the lesson fits the screen (${where})`, r.out <= 2 && r.over <= 2, JSON.stringify(r));
      check(`the lesson's buttons are big enough (${where})`, r.small === 0);
    };

    const ids = await page.evaluate(() => null);
    for (const age of ['3-5', '6-8', '9-11']) {
      section(`lessons at ${age}`);
      await page.goto(page.url().replace(/#.*$/, '') + '#/profiles');
      await app.play('Toets', age, 'gentle');
      const list = (await app.hook('L.games(L.state.profile.age)')) || [];
      check(`${age}: the list of games is known`, list.length > 5, String(list.length));
      // (the 'deep-*' courses have their own lesson viewer, not the tutor)
      for (const id of list.filter((g) => !g.startsWith('deep-'))) {
        await page.evaluate((g) => { location.hash = `#/game/${g}`; }, id);
        await app.waitScreen('game');
        const lesson = await page.locator('.lesson').count();
        check(`${age}/${id}: there is a lesson`, lesson === 1);
        if (!lesson) continue;
        const before = (await app.hook('L.spoken')).length;
        await page.waitForFunction((n) => window.__leerland.spoken.length > n, before, { timeout: 8000 }).catch(() => {});
        check(`${age}/${id}: the lesson is spoken`, (await app.hook('L.spoken')).length > before);
        check(`${age}/${id}: the lesson has words on screen`, (await page.locator('.lesson-text').textContent()).trim().length > 10);
        check(`${age}/${id}: a skip button is there`, await page.locator('[data-action="skip-lesson"]').isVisible());
        if (id === 'clock' || id === 'plus' || id === 'count') await fits(`${age}/${id}`);
        await page.locator('[data-action="skip-lesson"]').click();
        await page.waitForFunction(() => !document.querySelector('.lesson'), null, { timeout: 8000 }).catch(() => console.log('  stuck on', id, age));
        check(`${age}/${id}: skipping opens the game`, await page.locator('.lesson').count() === 0 && (await app.screen()) === 'game');
      }
      const missing = await app.hook('L.missing');
      check(`${age}: every lesson line has a voice clip`, missing.length === 0, missing.slice(0, 3).join(' | '));
    }

    section('a lesson goes on by itself and ends in the game');
    await page.evaluate(() => { location.hash = '#/game/sums'; });
    await page.waitForSelector('.lesson');
    check('the lesson starts at its first step', (await app.hook('L.lesson.step')) === 0);
    await page.waitForFunction(() => window.__leerland.lesson && window.__leerland.lesson.step >= 1, null, { timeout: 30000 });
    check('the lesson moved on to the next step by itself', (await app.hook('L.lesson.step')) >= 1);
    for (let i = 0; i < 6 && (await page.locator('.lesson').count()); i++) await page.locator('[data-action="lesson-next"]').click({ timeout: 1500 }).catch(() => {});
    await page.waitForFunction(() => !document.querySelector('.lesson'), null, { timeout: 8000 });
    check('after the last step the game opens', (await app.screen()) === 'game' && await page.locator('.q-body, .quiz').count() > 0);
    await page.goBack();

    section('the clock has a long lesson');
    await page.evaluate(() => { location.hash = '#/game/clock'; });
    await page.waitForSelector('.lesson');
    check('the clock lesson has at least six steps', (await app.hook('L.lesson.steps')) >= 6);
    check('a clock face is shown', await page.locator('.lesson .clock-face').count() === 1);
    await app.shot('clock-lesson');
    await page.locator('.lesson [data-action="lesson-next"]').click();
    await page.locator('.lesson [data-action="lesson-next"]').click();
    const time = async () => page.locator('.lesson .clock-face').getAttribute('data-time');
    check('step three shows the hour', (await time()) === '3:00', await time());
    await page.locator('.lesson [data-action="lesson-next"]').click();
    check('step four shows half past', /3:30/.test(await time()), await time());

    section('leaving a lesson with the back button');
    await page.locator('.lesson-back .back').click();
    await page.waitForFunction(() => !document.querySelector('.lesson'), null, { timeout: 8000 });
    check('back leaves the lesson', (await app.screen()) !== 'game');
    check('no lesson is left running', (await app.hook('L.lesson')) === undefined);

    section('a game with a list gives its lesson on the list only');
    await page.evaluate(() => { location.hash = '#/game/tables'; });
    await page.waitForSelector('.lesson');
    await page.locator('[data-action="skip-lesson"]').click();
    await page.waitForSelector('.tile', { timeout: 8000 });
    await page.locator('.tile').first().click();
    await page.waitForFunction(() => window.__leerland.q, null, { timeout: 8000 });
    check('choosing a table goes straight to the questions', await page.locator('.lesson').count() === 0);
  } catch (e) {
    failed++;
    console.log(`  CRASH: ${e.stack || e}`);
  }
  check('nothing went wrong in the page', problems.length === 0, problems.slice(0, 3).join(' | '));
  console.log(`${w}x${h}: ${passed} checks passed, ${failed} failed`);
  await app.browser.close();
  process.exit(failed ? 1 : 0);
})();
