// Checks the daily challenge, the streak, the parents' report by subject and the friendlier map in a real browser:
//   node tests/browser/daily.cjs [width height]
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
  const shots = process.env.SHOTS ? `build/shots/daily-${w}x${h}` : undefined;
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots });
  const { page, context } = app;
  await context.grantPermissions(['clipboard-read', 'clipboard-write']).catch(() => {});
  const sleep = (ms) => page.waitForTimeout(ms);
  const toHash = (hash) => page.evaluate((x) => { location.hash = x; }, hash);

  /** Nothing sticks out sideways, nothing to tap is smaller than 44 px (the round back buttons and chips included), every picture is there. */
  async function layout(where) {
    const r = await page.evaluate(() => {
      const wide = document.documentElement.scrollWidth - window.innerWidth;
      const small = [...document.querySelectorAll('button, a.btn')].filter((b) => {
        const q = b.getBoundingClientRect();
        return q.width > 0 && !b.disabled && !b.closest('[hidden]') && (q.width < 44 || q.height < 44);
      }).map((b) => `${b.className} ${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}`);
      const pics = [...document.querySelectorAll('img.pic')].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src'));
      const over = wide > 0 ? [...document.querySelectorAll('#app *')].filter((e) => e.getBoundingClientRect().right > window.innerWidth + 1).map((e) => `${e.tagName}.${e.className}`).slice(0, 4) : [];
      return { wide, small, pics, over };
    });
    check(`${where}: fits the width of the screen`, r.wide <= 0, `${r.wide}px too wide: ${r.over.join(' ')}`);
    check(`${where}: nothing to tap is under 44 px`, r.small.length === 0, r.small.slice(0, 5).join(', '));
    check(`${where}: every picture is there`, r.pics.length === 0, r.pics.slice(0, 4).join(', '));
  }

  /** Writes finished rounds into the storage, as if the child had played on those days (daysAgo 0 is today). */
  async function seedRounds(name, rounds) {
    await page.evaluate(async ({ name, rounds }) => {
      const db = await new Promise((res, rej) => {
        const r = indexedDB.open('leerland');
        r.onsuccess = () => res(r.result);
        r.onerror = () => rej(r.error);
      });
      const ask = (r) => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
      const tx = db.transaction(['profiles', 'rounds'], 'readwrite');
      const p = (await ask(tx.objectStore('profiles').getAll())).find((x) => x.name === name);
      for (const { daysAgo, ...r } of rounds) {
        const d = new Date();
        d.setDate(d.getDate() - daysAgo);
        d.setHours(10, 0, 0, 0);
        tx.objectStore('rounds').add({ profileId: p.id, item: '6-8', age: '6-8', challenge: 'normal', lang: 'en', tier: 3, total: 7, firstTry: 5, stars: 2, duration: 120000, at: d.getTime(), ...r });
      }
      await new Promise((res) => { tx.oncomplete = res; });
      db.close();
    }, { name, rounds });
  }

  /** Answers every question of the round that is open, right. */
  async function playRound() {
    for (let i = 0; i < 12; i++) {
      const q = await app.hook('L.q');
      if (!q || q.finished) break;
      await app.answer(true);
      await page.waitForFunction((n) => !window.__leerland.q || window.__leerland.q.finished || window.__leerland.q.index !== n, q.index, { timeout: 25000 });
    }
    await page.waitForSelector('.results', { timeout: 15000 });
  }

  try {
    await app.start({ maps: true });
    await app.firstRun({ lang: 'en', children: [['Toets', 'lion'], ['Maatjie', 'zebra']] });

    // ----- the map: nothing to continue yet, the daily challenge is there -----
    section('the map shows the daily challenge, and "carry on" once something was played');
    await toHash('/profiles');
    await app.waitScreen('profiles');
    await page.locator('.profile-card', { hasText: 'Toets' }).click();
    await app.waitScreen('start');
    await page.locator('[data-age="6-8"]').click();
    await page.locator('.btn.play').click();
    await app.waitScreen('map');
    await sleep(500);
    check('the daily challenge button is on the map', (await page.locator('[data-action="daily"]').count()) === 1);
    check('no streak yet', (await page.locator('[data-action="daily"]').getAttribute('data-streak')) === '0');
    check('nothing to carry on with yet', (await page.locator('[data-action="continue"]').count()) === 0);
    await layout('the map');
    await app.shot('map');

    // ----- three days in a row, one of them forgiven -----
    section('the streak: a missed day is forgiven once');
    await seedRounds('Toets', [
      { daysAgo: 3, game: 'daily', total: 5, firstTry: 4, stars: 2 },
      { daysAgo: 1, game: 'daily', total: 5, firstTry: 5, stars: 3 },
      // some games for the report by subject
      { daysAgo: 2, game: 'sums', firstTry: 6 }, { daysAgo: 3, game: 'sums', firstTry: 7 }, { daysAgo: 1, game: 'plus', firstTry: 2 },
      { daysAgo: 1, game: 'plus', firstTry: 2 }, { daysAgo: 6, game: 'plus', firstTry: 3 }, { daysAgo: 1, game: 'find', firstTry: 6, total: 7 },
      { daysAgo: 2, game: 'tables', item: '7', firstTry: 2 }, { daysAgo: 1, game: 'tables', item: '7', firstTry: 3 }, { daysAgo: 1, game: 'science', firstTry: 6 },
    ]);
    await toHash('/map');
    await sleep(300);
    await page.evaluate(() => { location.hash = '/profiles'; });
    await app.waitScreen('profiles');
    await page.locator('.profile-card', { hasText: 'Toets' }).click();
    await app.waitScreen('start');
    await page.locator('.btn.play').click();
    await app.waitScreen('map');
    await sleep(400);
    const btn = page.locator('[data-action="daily"]');
    check('the streak is 2 (the day missed was forgiven)', (await btn.getAttribute('data-streak')) === '2', await btn.getAttribute('data-streak'));
    check('"carry on" offers the last game played', (await page.locator('[data-action="continue"]').count()) === 1);
    await app.shot('map-streak');
    await btn.click();
    await app.waitScreen('daily');
    await sleep(300);
    check('five questions are planned', (await page.locator('.daily-chip').count()) === 5, String(await page.locator('.daily-chip').count()));
    check('the calendar marks the days done', (await page.locator('.cal-day.done').count()) === 2, String(await page.locator('.cal-day.done').count()));
    check('and the day that was forgiven', (await page.locator('.cal-day.frozen').count()) === 1, String(await page.locator('.cal-day.frozen').count()));
    check('the same plan comes back the next time', await (async () => {
      const a = await page.locator('.daily-chip').evaluateAll((e) => e.map((x) => x.dataset.game).join());
      await toHash('/map'); await sleep(300); await page.locator('[data-action="daily"]').click(); await app.waitScreen('daily'); await sleep(200);
      return a === (await page.locator('.daily-chip').evaluateAll((e) => e.map((x) => x.dataset.game).join()));
    })());
    await layout('the daily challenge');
    await app.shot('daily');

    section('the challenge: five questions, once a day, with a sticker for three days in a row');
    const stars0 = await app.hook('L.state.profile.stars');
    await page.locator('[data-action="start-daily"]').click();
    await page.waitForFunction(() => window.__leerland.q && window.__leerland.q.game === 'daily');
    check('a round of five questions', (await app.hook('L.q.total')) === 5);
    check('without a clock', (await app.hook('L.q.timed')) === false);
    await playRound();
    await sleep(500);
    check('the round ends with stars', (await page.locator('.results').getAttribute('data-stars')) !== null);
    check('day 3 of the streak wins a sticker', (await page.locator('.sticker-won').count()) === 1);
    check('and extra stars (paid with the round)', (await app.hook('L.state.profile.stars')) >= stars0 + 2, `${stars0} -> ${await app.hook('L.state.profile.stars')}`);
    check('the sticker is of the daily collection', (await app.hook('(L.state.profile.stickers.daily || []).length')) >= 1);
    check('the buttons at the end say what they do', (await page.locator('.results .result-act small').count()) >= 2);
    await app.shot('daily-results');
    await layout('the result of the daily challenge');
    await page.locator('[data-action="back"]').click();
    await app.waitScreen('daily');
    await sleep(300);
    check('done today: no start button, a thank you', (await page.locator('[data-action="start-daily"]').count()) === 0 && (await page.locator('.daily-done').count()) === 1);
    check('the streak is now 3', (await page.locator('.streak-badge').getAttribute('data-streak')) === '3');
    check('today is marked in the calendar', (await page.locator('.cal-day.today.done').count()) === 1);
    check('the ladder shows the first sticker won', (await page.locator('.ladder-step.won[data-days="3"]').count()) === 1);
    await app.shot('daily-done');
    await toHash('/daily/play');
    await app.waitScreen('daily');
    await sleep(300);
    check('a second round on the same day is not possible', (await page.locator('.daily-done').count()) === 1 && !(await app.hook('L.q')));
    await toHash('/stickers');
    await app.waitScreen('stickers');
    check('the sticker book has the streak page', (await page.locator('.sticker-page[data-game="daily"]').count()) === 1);

    // ----- the island filter -----
    section('a big island can be narrowed down to one subject');
    await toHash('/island/world');
    await app.waitScreen('island');
    const all = await page.locator('.game-card:visible').count();
    check('chips for the subjects are there', (await page.locator('[data-action="filter"]').count()) >= 3);
    await page.locator('[data-action="filter"][data-subject="social"]').click();
    const some = await page.locator('.game-card:visible').count();
    check('only the games of that subject stay', some > 0 && some < all, `${some} of ${all}`);
    check('and they are all of that subject', (await page.locator('.game-card:visible').evaluateAll((e) => e.every((x) => x.dataset.subject === 'social'))) === true);
    await page.locator('[data-action="filter"][data-subject=""]').click();
    check('"All" shows everything again', (await page.locator('.game-card:visible').count()) === all);
    await layout('the world island');
    await app.shot('world-filter');

    // ----- the parents' report by subject -----
    await toHash('/map');
    await app.waitScreen('map');
    section('the parents see the games grouped into subjects');
    await page.locator('.parents-btn').first().click();
    await Promise.race([app.waitScreen('parents'), page.waitForSelector('.pin-dialog .pad:not(.off)', { timeout: 20000 })]);
    if ((await app.screen()) !== 'parents') {
      await app.pin('1234');
      await app.waitScreen('parents');
    }
    await page.locator('.child-row', { hasText: 'Toets' }).locator('[data-action="progress"]').click();
    await app.waitScreen('progress');
    await sleep(500);
    const card = page.locator('.subjects-card');
    check('the card by subject is there', (await card.count()) === 1);
    const maths = card.locator('[data-subject="maths"]');
    check('maths: the rounds of sums, plus and tables', (await maths.getAttribute('data-rounds')) === '7', await maths.getAttribute('data-rounds'));
    check('science and thinking are there too', (await card.locator('[data-subject="science"]').count()) === 1 && (await card.locator('[data-subject="thinking"]').count()) === 1);
    check('nothing for the subjects that were not played', (await card.locator('[data-subject="bible"]').count()) === 0);
    const text = await maths.innerText();
    check('it says the strongest and the weakest game', /Strongest: Sums/.test(text) && /To practise: Plus and minus/.test(text), text.replace(/\n/g, ' | '));
    check('it shows the last 7 and 30 days', /Last 7 days: \d+% right/.test(text) && /Last 30 days: \d+% right/.test(text));
    check('it suggests the tables that went worst', /Practise the 7 times tables together/.test(text), text.replace(/\n/g, ' | '));
    check('the daily challenge is not counted as a subject', (await card.locator('[data-subject="daily"]').count()) === 0);
    await card.scrollIntoViewIfNeeded();
    await app.shot('subjects');
    await page.locator('.copy-summary').click();
    await sleep(300);
    const copied = await page.evaluate(() => navigator.clipboard.readText()).catch(() => '');
    const shown = await page.locator('.summary-text').inputValue();
    check('the summary can be copied', /Leerland summary for Toets/.test(copied || shown) && /MATHS/.test(copied || shown), (copied || shown).slice(0, 80));
    check('a note says it was copied (or the text is shown to select)', ((await page.locator('.copy-note').innerText()).length > 0));
    await page.locator('.caps-note summary').click();
    check('the CAPS note opens', await page.locator('.caps-note p').isVisible());
    await layout('the report by subject');
    await page.locator('.topbar .back').click();
    await app.waitScreen('parents');
    check('no network was needed', app.problems.filter((p) => !/voice/.test(p)).length === 0, app.problems.slice(0, 3).join(' / '));
  } catch (e) {
    failed++;
    console.log(`  CRASH: ${e.stack || e}`);
  }
  console.log(`\n${passed} passed, ${failed} failed`);
  await app.browser.close();
  process.exit(failed ? 1 : 0);
})();
