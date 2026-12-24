// Checks the parents' progress view, the play-time limit and the music in a real browser:
//   node tests/browser/parents.cjs [width height]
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
  const shots = process.env.SHOTS ? `build/shots/parents-${w}x${h}` : undefined;
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots });
  const { page } = app;
  const sleep = (ms) => page.waitForTimeout(ms);
  const spokenCount = async () => (await app.hook('L.spoken')).length;
  const spokenHas = (n, text) => page.waitForFunction(([from, t]) => window.__leerland.spoken.slice(from).some((x) => x.includes(t)), [n, text], { timeout: 8000 }).then(() => true).catch(() => false);
  const music = () => app.hook('L.music()');
  const clock = () => app.hook('L.clock()');
  const skip = (seconds) => page.evaluate((s) => window.__leerland.clockSkip(s), seconds);
  const toHash = (hash) => page.evaluate((x) => { location.hash = x; }, hash);

  /** Nothing sticks out of the screen sideways, and nothing to tap is tiny. */
  async function layout(where) {
    const r = await page.evaluate(() => {
      const wide = document.documentElement.scrollWidth - window.innerWidth;
      const small = [...document.querySelectorAll('button, a.btn')].filter((b) => {
        const q = b.getBoundingClientRect();
        return q.width > 0 && !b.disabled && (q.width < 40 || q.height < 40);
      }).map((b) => `${b.className} ${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}`);
      const out = [...document.querySelectorAll('#app *, .overlay *')].map((e) => e.getBoundingClientRect()).filter((q) => q.width > 0)
        .reduce((most, q) => Math.max(most, Math.round(q.right - window.innerWidth), Math.round(-q.left)), 0);
      const pics = [...document.querySelectorAll('img.pic')].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src'));
      return { wide, small, out, pics };
    });
    check(`${where}: fits the width of the screen`, r.wide <= 0 && r.out <= 1, `${Math.max(r.wide, r.out)}px too wide`);
    check(`${where}: nothing to tap is tiny`, r.small.length === 0, r.small.slice(0, 5).join(', '));
    check(`${where}: every picture is there`, r.pics.length === 0, r.pics.slice(0, 4).join(', '));
  }
  /** The whole screen can be seen without scrolling. */
  async function fitsHeight(where) {
    const tall = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
    check(`${where}: fits the height of the screen`, tall <= 1, `${tall}px too tall`);
  }

  /** Writes finished rounds straight into the tablet's storage, as if the child had played for days. */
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
      for (const r of rounds) tx.objectStore('rounds').add({ profileId: p.id, item: '6-8', age: '6-8', challenge: 'normal', lang: 'af', tier: 3, total: 7, stars: 2, duration: 120000, ...r });
      await new Promise((res) => { tx.oncomplete = res; });
      db.close();
    }, { name, rounds });
  }
  async function openParents(pin = '1234') {
    await page.locator('.parents-btn').first().click();
    await Promise.race([app.waitScreen('parents'), page.waitForSelector('.pin-dialog .pad:not(.off)', { timeout: 20000 })]);
    if ((await app.screen()) !== 'parents') {
      await app.pin(pin);
      await app.waitScreen('parents');
    }
  }
  const openProgress = async (name) => {
    await page.locator('.child-row', { hasText: name }).locator('[data-action="progress"]').click();
    await app.waitScreen('progress');
  };

  const openProgressOf = async (name) => {
    await page.locator('.topbar .back').click();
    await app.waitScreen('parents');
    await openProgress(name);
  };

  try {
    await app.start();
    await app.firstRun({ lang: 'af', children: [['Toets', 'lion'], ['Klein', 'zebra']] });

    section('the music plays on the map and the farm, and nowhere else');
    check('in the parents’ area it is quiet', (await music()).tune === null, JSON.stringify(await music()));
    await layout('the parents’ area');
    await app.shot('parents');
    await page.locator('.topbar .back').click();
    await app.waitScreen('profiles');
    await sleep(900);
    let m = await music();
    check('"who is playing" has the calm tune', m.enabled === true && m.tune === 'map', JSON.stringify(m));
    check('the sound is on', (await app.hook('L.audioState()')) === 'running', await app.hook('L.audioState()'));
    const notesBefore = m.notes;
    await sleep(1600);
    check('notes are really being played', (await music()).notes > notesBefore, `${notesBefore} → ${(await music()).notes}`);
    let before = await spokenCount();
    await page.locator('.hero .speaker').click();
    await page.waitForFunction(() => window.__leerland.music().ducked === true, null, { timeout: 4000 }).then(() => check('the music steps back while the voice speaks', true)).catch(() => check('the music steps back while the voice speaks', false));
    await page.waitForFunction(() => window.__leerland.music().ducked === false, null, { timeout: 8000 }).then(() => check('and comes forward again afterwards', true)).catch(() => check('and comes forward again afterwards', false));
    check('the voice was heard', (await spokenCount()) > before);
    await app.play('Toets', '2-3', 'normal');
    check('the map has the calm tune', (await music()).tune === 'map');
    await app.openFarm();
    await sleep(500);
    check('the farm has its own tune', (await music()).tune === 'farm', JSON.stringify(await music()));
    await page.goBack();
    await app.waitScreen('map');

    section('a round is played, and the clock counts the time');
    await app.openGame('maths', 'count');
    check('inside a game the music is quiet', (await music()).tune === null, JSON.stringify(await music()));
    const used0 = (await clock()).used;
    await app.playRound({ wrongAt: [1] });
    await sleep(5600);
    const c1 = await clock();
    check('the clock belongs to the child who is playing', c1.profile === (await app.hook('L.state.profile.id')) && c1.screen === 'game', JSON.stringify(c1));
    check('time in a game counts as play time', c1.used >= used0 + 5, `${used0} → ${c1.used}`);
    check('without a limit there is nothing to run out', c1.left === null && c1.up === false);
    await page.locator('.results [data-action="back"]').click();
    await app.waitScreen('island');
    await page.locator('.topbar .back').click();
    await app.waitScreen('map');

    section('the parents’ progress view');
    // weeks of play, written into the storage: counting goes well, plus and minus is still hard
    const now = Date.now();
    const day = 86400000;
    await seedRounds('Toets', [
      ...[5, 4, 3, 2, 1].map((d) => ({ game: 'compare', firstTry: 7, stars: 3, at: now - d * day })),
      ...[4, 3, 1].map((d) => ({ game: 'plus', firstTry: 2, stars: 1, at: now - d * day })),
      ...[6, 2].map((d) => ({ game: 'first', firstTry: 5, at: now - d * day })),
      { game: 'maze', firstTry: 3, total: 3, stars: 3, tier: 4, at: now - 2 * day },
      { game: 'letters', item: 'a', firstTry: 1, total: 1, stars: 3, at: now - 2 * day },
      { game: 'letters', item: 'b', firstTry: 1, total: 1, stars: 2, at: now - day },
    ]);
    await openParents();
    check('every child has a progress button', (await page.locator('.child-row [data-action="progress"]').count()) === 2);
    await openProgress('Toets');
    check('the child’s name and level are shown', (await page.locator('.child-head h2').textContent()) === 'Toets' && (await page.locator('.child-head p').textContent()).includes('2–3'));
    const facts = await page.locator('.fact').evaluateAll((els) => Object.fromEntries(els.map((e) => [e.dataset.fact, e.querySelector('strong').textContent])));
    check('all rounds are counted', facts.rounds === '14', JSON.stringify(facts));
    check('the days that were played are counted', Number(facts.days) >= 6, facts.days);
    const rows = await page.locator('.game-row').evaluateAll((els) => Object.fromEntries(els.map((e) => [e.dataset.game, { mood: e.dataset.mood, rounds: e.dataset.rounds, text: e.textContent }])));
    check('a game that goes well is marked so', rows.compare && rows.compare.mood === 'well', JSON.stringify(rows.compare));
    check('a game that is still hard is marked for practice', rows.plus && rows.plus.mood === 'practice', JSON.stringify(rows.plus));
    check('a game in between is "coming along"', rows.first && rows.first.mood === 'steady', JSON.stringify(rows.first));
    check('one round is too early to tell', rows.maze && rows.maze.mood === 'new' && rows.count && rows.count.mood === 'new', JSON.stringify([rows.maze, rows.count]));
    check('the step of difficulty is shown within the age level', rows.maze && /stap 4 \(4–6\)/.test(rows.maze.text), rows.maze && rows.maze.text);
    check('the letters that were written are counted', rows.letters && /2 verskillende/.test(rows.letters.text), rows.letters && rows.letters.text);
    check('the round played just now is there', rows.count && rows.count.rounds === '1' && /vandag/.test(rows.count.text), rows.count && rows.count.text);
    const strong = (await page.locator('.glance-line.well').getAttribute('data-strong')).split(',');
    check('"going well" names the games', strong.includes('compare') && !strong.includes('plus') && !strong.includes('count'), strong.join(' '));
    check('"could use practice" names the game', (await page.locator('.glance-line.practice').getAttribute('data-practise')) === 'plus');
    check('the islands come in the order of the map', (await page.locator('.island-report').evaluateAll((els) => els.map((e) => e.dataset.island).join(' '))) === 'reading maths thinking');
    check('the last seven days are drawn', (await page.locator('.week-day').count()) === 7 && (await page.locator('.week-day.today').count()) === 1);
    check('today’s play time is in the chart', Number(await page.locator('.time-today').getAttribute('data-used')) >= 5);
    check('by default there is no limit', (await page.locator('.limits .seg.on').getAttribute('data-limit')) === '0' && (await page.locator('.week-limit').count()) === 0);
    await layout('progress');
    await app.shot('progress');
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await app.shot('progress-games');
    await page.evaluate(() => window.scrollTo(0, 0));

    section('a parent sets a limit');
    const usedNow = (await clock()).used;
    await page.locator('.limits [data-limit="15"]').click();
    await page.waitForFunction(() => document.querySelector('.limits .seg.on').dataset.limit === '15');
    check('the limit is stored with the child', (await app.hook('L.state.profiles.find((p) => p.name === "Toets").limit')) === 15);
    check('the other child has no limit', (await app.hook('L.state.profiles.find((p) => p.name === "Klein").limit')) === undefined);
    const leftShown = Number(await page.locator('.time-today').getAttribute('data-left'));
    check('the time left today is shown', Math.abs(leftShown - (900 - usedNow)) <= 3 && /oor/.test(await page.locator('.time-today').textContent()), `${leftShown} of ${900 - usedNow}`);
    check('the limit is drawn in the chart', (await page.locator('.week-limit').count()) === 7);
    await sleep(5600);
    check('time in the parents’ area does not count', (await clock()).used <= usedNow + 1, `${usedNow} → ${(await clock()).used}`);
    await app.shot('limit');
    await page.locator('.topbar .back').click();
    await app.waitScreen('parents');
    await page.locator('.topbar .back').click();
    await app.waitScreen('map');

    section('two minutes before the end the child is told');
    let c = await clock();
    check('the clock knows the limit now', c.left !== null && c.left > 600, JSON.stringify(c));
    before = await spokenCount();
    await skip(c.left - 100);
    await page.waitForSelector('.time-soon', { timeout: 4000 }).then(() => check('a notice appears', true)).catch(() => check('a notice appears', false));
    check('and is spoken', await spokenHas(before, 'Nog twee minute'));
    await layout('the notice');
    await app.shot('time-soon');
    check('the child can go on playing', (await app.screen()) === 'map' && (await clock()).up === false);
    before = await spokenCount();
    await skip(20);
    await sleep(500);
    check('the notice comes only once', !(await app.hook('L.spoken')).slice(before).some((x) => x.includes('Nog twee minute')));

    section('time runs out during a round: the round may be finished');
    await app.openGame('maths', 'count');
    await page.waitForFunction(() => window.__leerland.q && !window.__leerland.q.finished && window.__leerland.q.game === 'count');
    await app.answer(true);
    await skip(200);
    await sleep(700);
    c = await clock();
    check('the time is up', c.up === true && c.left === 0, JSON.stringify(c));
    check('but the round is not cut off', (await app.screen()) === 'game' && (await page.locator('.timeup').count()) === 0);
    before = await spokenCount();
    const done = await app.playRound();
    check('the round is finished and its stars are given', done.finished === true && (await page.locator('.results').count()) === 1);
    await app.waitScreen('timeup').then(() => check('after the praise comes "see you tomorrow"', true)).catch(() => check('after the praise comes "see you tomorrow"', false));
    check('it is said aloud', await spokenHas(before, 'Die speeltyd is verby'));
    check('the music is quiet there', (await music()).tune === null);
    await layout('time is up');
    await fitsHeight('time is up');
    await app.shot('timeup');
    check('the stars of the round were kept', (await app.hook('Object.values(L.state.profile.pts || {}).reduce((a, b) => a + b, 0)')) >= 4);

    section('there is no way around it');
    await toHash('#/map');
    await sleep(600);
    check('the map leads back to "see you tomorrow"', (await app.screen()) === 'timeup');
    await toHash('#/farm');
    await sleep(600);
    check('so does the farm', (await app.screen()) === 'timeup');
    await toHash('#/game/count');
    await sleep(600);
    check('and a game', (await app.screen()) === 'timeup');
    await page.reload();
    await page.waitForFunction(() => window.__leerland && window.__leerland.ready === true);
    await sleep(400);
    check('closing and opening the app does not help either', (await app.screen()) === 'timeup', await app.screen());
    await page.locator('.timeup [data-action="home"]').click();
    await app.waitScreen('profiles');
    await app.play('Klein', '1', 'gentle');
    check('the other child can still play', (await app.screen()) === 'map' && (await clock()).left === null);
    await page.locator('.topbar .back').click();
    await app.waitScreen('profiles');
    await page.locator('.profile-card', { hasText: 'Toets' }).click();
    await app.waitScreen('timeup').then(() => check('the child whose time is up is told again', true)).catch(() => check('the child whose time is up is told again', false));

    section('a parent allows more time');
    await page.locator('.timeup [data-action="more-time"]').click();
    await page.waitForSelector('.pin-dialog .pad:not(.off)');
    check('more time is behind the PIN', (await page.locator('.more-time-dialog').count()) === 0);
    await app.pin('9999');
    await sleep(500);
    check('a wrong PIN gives nothing', (await page.locator('.more-time-dialog').count()) === 0 && (await app.screen()) === 'timeup');
    await page.waitForSelector('.pin-dialog .pad:not(.off)', { timeout: 20000 });
    await app.pin('1234');
    await page.waitForSelector('.more-time-dialog');
    await sleep(400);
    await layout('more time');
    await app.shot('more-time');
    await page.locator('.more-time-dialog [data-allow="15"]').click();
    await app.waitScreen('map');
    c = await clock();
    check('fifteen minutes more, counted from now', c.up === false && c.left > 880 && c.left <= 900, JSON.stringify(c));
    check('the music is back', (await music()).tune === 'map');
    before = await spokenCount();
    await skip(c.left - 60);
    check('near the new end the child is told again', await spokenHas(before, 'Nog twee minute'));
    await skip(100);
    await app.waitScreen('timeup').then(() => check('on the map the time-up screen comes at once', true)).catch(() => check('on the map the time-up screen comes at once', false));
    await page.locator('.timeup [data-action="more-time"]').click();
    await Promise.race([page.waitForSelector('.more-time-dialog'), page.waitForSelector('.pin-dialog .pad:not(.off)')]);
    if ((await page.locator('.more-time-dialog').count()) === 0) {
      await app.pin('1234');
      await page.waitForSelector('.more-time-dialog');
    }
    await page.locator('.more-time-dialog [data-allow="free"]').click();
    await app.waitScreen('map');
    c = await clock();
    check('"no limit today" lifts it for the day', c.up === false && c.left === null, JSON.stringify(c));
    await skip(3600);
    await sleep(400);
    check('and then nothing stops the child today', (await app.screen()) === 'map');

    section('the parents’ area shows it, and the limit can be taken away');
    await openParents();
    await openProgress('Toets');
    check('the lifted limit is mentioned', (await page.locator('.time-card .note').isVisible()) && /opgehef/.test(await page.locator('.time-card .note').textContent()));
    check('today’s long play shows in the chart', Number(await page.locator('.week-day.today').getAttribute('data-minutes')) >= 75, await page.locator('.week-day.today').getAttribute('data-minutes'));
    await layout('progress with a limit');
    await app.shot('progress-limit');
    await page.locator('.limits [data-limit="0"]').click();
    await page.waitForFunction(() => document.querySelector('.limits .seg.on').dataset.limit === '0');
    check('without a limit the note is gone', !(await page.locator('.time-card .note').isVisible()) && (await page.locator('.week-limit').count()) === 0);
    check('and stored', (await app.hook('L.state.profiles.find((p) => p.name === "Toets").limit')) === undefined);
    await openProgressOf('Klein');
    check('a child who has not played has an empty view', (await page.locator('.glance .empty').count()) === 1 && (await page.locator('.game-row').count()) === 0);
    await layout('empty progress');
    await page.locator('.topbar .back').click();
    await app.waitScreen('parents');

    section('the music can be switched off');
    await app.parentsTab('sound');
    await page.locator('[data-setting="music"]').click();
    await sleep(300);
    check('the switch is stored', (await app.hook('L.state.settings.music')) === false);
    await page.locator('.topbar .back').click();
    await app.waitScreen('map');
    await sleep(500);
    m = await music();
    check('then the map is quiet', m.enabled === false && m.tune === null, JSON.stringify(m));
    const quietNotes = m.notes;
    await sleep(1200);
    check('no more notes are played', (await music()).notes === quietNotes);
    await page.reload();
    await page.waitForFunction(() => window.__leerland && window.__leerland.ready === true);
    await sleep(300);
    check('it stays off after closing the app', (await app.hook('L.state.settings.music')) === false && (await music()).tune === null);
    await app.waitScreen('map');
    await openParents();
    await app.parentsTab('sound');
    await page.locator('[data-setting="music"]').click();
    await page.locator('.topbar .back').click();
    await app.waitScreen('map');
    await sleep(500);
    check('and plays again when switched on', (await music()).tune === 'map');

    section('the progress view is for parents only');
    await toHash('#/profiles');
    await app.waitScreen('profiles');
    const id = await app.hook('L.state.profiles[0].id');
    await page.reload();
    await page.waitForFunction(() => window.__leerland && window.__leerland.ready === true);
    await toHash(`#/progress/${id}`);
    await sleep(600);
    check('its address asks for the PIN', (await app.screen()) === 'parents' && (await page.locator('.pin-panel').count()) === 1 && (await page.locator('.game-row').count()) === 0, await app.screen());

    section('nothing is missing, nothing went wrong');
    check('no voice clip is missing', (await app.hook('L.missing')).length === 0, (await app.hook('L.missing')).slice(0, 5).join(' | '));
    check('no errors in the browser', app.problems.length === 0, app.problems.slice(0, 4).join(' | '));

  } catch (e) {
    failed++;
    console.log(`  STOPPED at screen "${await app.screen().catch(() => '?')}": ${String(e.message).split('\n')[0]}`);
    await page.screenshot({ path: `build/shots/parents-stopped-${w}x${h}.png` }).catch(() => undefined);
  }
  console.log(`parents ${w}x${h}: ${passed} checks passed, ${failed} failed`);
  await app.close();
  process.exit(failed ? 1 : 0);
})();
