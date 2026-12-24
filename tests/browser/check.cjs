// Checks how the app behaves, in a real browser:  node tests/browser/check.cjs [width height]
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
  const app = await open({ width: Number(w), height: Number(h), touch: true });
  const { page, context } = app;
  const cdp = await context.newCDPSession(page);
  const sleep = (ms) => page.waitForTimeout(ms);
  const stars = () => app.hook('L.state.profile && L.state.profile.stars');
  const spokenSince = async (n) => (await app.hook('L.spoken')).slice(n);
  const spokenCount = async () => (await app.hook('L.spoken')).length;
  /** Nothing may stick out of the screen sideways, and nothing to tap may be tiny. */
  async function layout(where) {
    const r = await page.evaluate(() => {
      const wide = document.documentElement.scrollWidth - window.innerWidth;
      const small = [...document.querySelectorAll('button, a.btn')].filter((b) => {
        const q = b.getBoundingClientRect();
        return q.width > 0 && !b.classList.contains('colour') && (q.width < 40 || q.height < 40);
      }).map((b) => `${b.className} ${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}`);
      const out = [...document.querySelectorAll('button, a.btn, h1, h2')].filter((b) => {
        const q = b.getBoundingClientRect();
        return q.width > 0 && (q.left < -1 || q.right > window.innerWidth + 1);
      }).map((b) => b.className || b.tagName);
      // A question and its answers are on the screen together, without scrolling.
      const body = document.querySelector('.q-body');
      const tall = body ? Math.max(0, ...[...body.querySelectorAll('*')].map((e) => Math.round(e.getBoundingClientRect().bottom - window.innerHeight))) : 0;
      return { wide, small, out, tall, quiz: Boolean(body) };
    });
    if (r.quiz) check(`${where}: the question and its answers fit on the screen`, r.tall <= 0, `${r.tall}px too tall`);
    check(`${where}: fits the width of the screen`, r.wide <= 0, `${r.wide}px too wide`);
    check(`${where}: nothing to tap is tiny`, r.small.length === 0, r.small.join(', '));
    check(`${where}: nothing sticks out sideways`, r.out.length === 0, r.out.join(', '));
  }

  /** Opens a question game at a given step of difficulty (0 = the step the child is at). */
  async function openAt(game, tier, path = `/game/${game}`) {
    // The same address again would not open anything, so leave first.
    if ((await page.evaluate(() => location.hash)) === `#${path}`) {
      await page.evaluate(() => { location.hash = '#/map'; });
      await app.waitScreen('map');
    }
    await page.evaluate(([t, hash]) => {
      window.__leerland.tier = t;
      window.__leerland.q = null;
      location.hash = `#${hash}`;
    }, [tier, path]);
    await page.waitForFunction((g) => window.__leerland.q && window.__leerland.q.game === g && !window.__leerland.q.finished, game);
    await page.evaluate(() => { window.__leerland.tier = 0; });
    await sleep(250);
    return app.hook('L.q');
  }
  const toIsland = async (island) => {
    await page.evaluate((i) => { location.hash = `#/island/${i}`; }, island);
    await page.waitForFunction((i) => location.hash === `#/island/${i}` && document.getElementById('app').dataset.screen === 'island', island);
    await sleep(200);
  };
  const gamesShown = () => page.locator('[data-game]').evaluateAll((els) => els.map((e) => e.dataset.game).join(' '));
  const nextQuestion = (i) => page.waitForFunction((n) => window.__leerland.q && (window.__leerland.q.finished || window.__leerland.q.index !== n), i, { timeout: 15000 });
  const strokesOnScreen = () => app.hook('L.trace.path()');
  async function waitTraceReady() {
    await page.waitForFunction(() => window.__leerland.trace && window.__leerland.trace.busy === false && !window.__leerland.trace.done, null, { timeout: 25000 });
  }
  /** Writes with a finger (touch) along the strokes on the screen. */
  async function traceWithFinger() {
    await waitTraceReady();
    for (const s of await strokesOnScreen()) {
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: s[0].x, y: s[0].y, id: 1 }] });
      for (let i = 1; i < s.length; i += 2) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: s[i].x, y: s[i].y, id: 1 }] });
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: s[s.length - 1].x, y: s[s.length - 1].y, id: 1 }] });
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    }
  }
  /** Writes with a pen along the strokes on the screen. */
  async function traceWithPen() {
    await waitTraceReady();
    const pen = (type, q, buttons) => cdp.send('Input.dispatchMouseEvent', { type, x: q.x, y: q.y, button: type === 'mouseMoved' ? 'none' : 'left', buttons, clickCount: type === 'mouseMoved' ? 0 : 1, pointerType: 'pen' });
    for (const s of await strokesOnScreen()) {
      await pen('mouseMoved', s[0], 0);
      await pen('mousePressed', s[0], 1);
      for (let i = 1; i < s.length; i += 2) await pen('mouseMoved', s[i], 1);
      await pen('mouseMoved', s[s.length - 1], 1);
      await pen('mouseReleased', s[s.length - 1], 0);
    }
  }

  const spokenHas = (n, test) => page.waitForFunction(([from, src]) => window.__leerland.spoken.slice(from).some((x) => new RegExp(src).test(x)), [n, test.source], { timeout: 8000 }).then(() => true).catch(() => false);
  const centre = async (locator) => {
    const b = await locator.boundingBox();
    return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
  };
  /** Drags with a finger from one place to another. */
  async function fingerDrag(from, to) {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: from.x, y: from.y, id: 3 }] });
    for (let i = 1; i <= 8; i++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: from.x + ((to.x - from.x) * i) / 8, y: from.y + ((to.y - from.y) * i) / 8, id: 3 }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  }
  /** Taps with the pen. */
  async function penTap(at) {
    const pen = (type, buttons) => cdp.send('Input.dispatchMouseEvent', { type, x: at.x, y: at.y, button: type === 'mouseMoved' ? 'none' : 'left', buttons, clickCount: type === 'mouseMoved' ? 0 : 1, pointerType: 'pen' });
    await pen('mouseMoved', 0);
    await pen('mousePressed', 1);
    await pen('mouseReleased', 0);
  }
  const filled = () => page.locator('.slot.filled').count();
  const nextTile = async () => page.locator(`.tray .ltile[data-letter="${(await app.built()).next}"]:not(.used)`).first();

  try {
    await app.start();

    section('first start');
    check('starts with the welcome screen', (await app.screen()) === 'welcome');
    await page.goto(page.url().replace(/#.*$/, '') + '#/map');
    await sleep(300);
    check('no other screen can be reached before the PIN is chosen', (await app.screen()) === 'welcome');
    await layout('welcome');
    await page.locator('[data-lang="af"]').click();
    await page.locator('.welcome .btn.primary').click();
    await app.pin('1234');
    await sleep(300);
    await app.pin('4321');
    await sleep(300);
    check('two different PINs are refused', (await page.locator('.pin-message').textContent()).includes('verskil'));
    await app.pin('2580');
    await sleep(300);
    await app.pin('2580');
    await app.waitScreen('parents');
    check('the PIN itself is not stored', !JSON.stringify(await app.hook('L.state.settings')).includes('2580'));
    await page.locator('.add-child').click();
    check('a child cannot be saved without a name', await page.locator('.edit-dialog .btn.primary').isDisabled());
    await layout('new child');
    await page.locator('.edit-dialog .btn.plain', { hasText: 'Kanselleer' }).click();
    await app.addChild('Toets', 'lion');
    await app.addChild('Maatjie', 'zebra');
    await layout('parents');
    await page.locator('.topbar .back').click();
    await app.waitScreen('profiles');
    await layout('profiles');

    section('the parents’ area is locked');
    await page.locator('.parents-btn').click();
    await page.waitForSelector('.pin-dialog');
    check('leaving the parents’ area locks it again', true);
    for (let i = 0; i < 3; i++) {
      await app.pin('0000');
      await sleep(350);
    }
    const message = await page.locator('.pin-message').textContent();
    check('three wrong PINs mean a wait', /Wag \d+ sekondes/.test(message), message);
    check('the number pad is off during the wait', await page.locator('.pin-dialog .pad.off').count() === 1);
    await page.locator('.pin-dialog .btn.plain').click();
    await page.goto(page.url().replace(/#.*$/, '') + '#/parents');
    await sleep(400);
    check('the parents’ address asks for the PIN too', await page.locator('.pin-panel').count() === 1 && await page.locator('.child-row').count() === 0);
    await page.goBack();
    await app.waitScreen('profiles');

    section('choosing a level');
    await app.play('Toets', '1', 'gentle');
    await layout('map');
    check('the level is remembered', (await app.hook('L.state.profile.age')) === '1' && (await app.hook('L.state.profile.challenge')) === 'gentle');
    check('only the islands with games for this age are open', await page.locator('.island.empty').count() === 0);

    section('counting (Grade 1, gentle)');
    await app.openGame('maths', 'count');
    await page.waitForSelector('.thing');
    await layout('count');
    let q = await app.hook('L.q');
    check('no clock for the youngest', q.timed === false && await page.locator('.clock:not([hidden])').count() === 0);
    check('a round for the youngest has five questions', q.total === 5);
    let before = await spokenCount();
    await page.locator('.thing').first().click();
    await sleep(200);
    check('tapping a thing counts it out loud', (await spokenSince(before)).includes('af:1'));
    check('the counted thing gets its number', (await page.locator('.thing-number').first().textContent()) === '1');
    before = await spokenCount();
    await app.answer(false);
    await sleep(500);
    check('a wrong answer gets a gentle "try again"', (await spokenSince(before)).some((s) => /Probeer|probeer/.test(s)));
    check('the wrong choice is switched off', await page.locator('.option.wrong:disabled').count() === 1);
    check('no red cross anywhere', (await page.locator('.q-body').textContent()).includes('✗') === false);
    const second = (q.correct + 2) % (await page.locator('[data-option]').count());
    await page.locator(`[data-option="${second}"]`).click();
    await sleep(300);
    check('after two tries the answer is shown', await page.locator('.option.right.shown').count() === 1);
    await page.waitForFunction((i) => window.__leerland.q.index !== i, q.index, { timeout: 12000 });
    q = await app.hook('L.q');
    check('the missed question comes back at the end', q.total === 6);
    const done = await app.playRound();
    check('the round ends', done.finished === true);
    await sleep(1800);
    await layout('results');
    check('stars are earned', (await stars()) >= 1);
    const afterCount = await stars();
    await page.locator('[data-action="again"]').click();
    await page.waitForSelector('.thing');
    check('"again" starts a new round', (await app.hook('L.q.index')) === 0);
    await page.goBack();
    await app.waitScreen('island');
    check('the tablet’s Back button leaves a game', true);
    await layout('island');

    section('writing a number with a finger (Grade 1, gentle)');
    await page.locator('[data-game="digits"]').click();
    await page.waitForSelector('.tile-grid');
    await layout('number picker');
    before = await spokenCount();
    await page.locator('[data-item="4"]').click();
    await page.waitForFunction(() => window.__leerland.trace);
    const demoShown = await page.waitForSelector('.board.demo', { timeout: 3000 }).then(() => true).catch(() => false);
    check('the gentle level starts with "watch first"', (await app.hook('L.trace.mode')) === 'guided' && demoShown);
    await waitTraceReady();
    await layout('writing');
    const said = await spokenSince(before);
    check('the number is named, then the instructions follow', said[0] === 'af:4' && said.includes('af:Kyk eers hoe dit gemaak word.') && said.includes('af:Trek die syfer na.'), said.join(' | '));
    // a scribble far from the line does nothing
    const box = await page.locator('.board').boundingBox();
    for (let i = 0; i < 3; i++) {
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: box.x + 30, y: box.y + box.height - 30, id: 1 }] });
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: box.x + 60, y: box.y + box.height - 40, id: 1 }] });
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await sleep(120);
    }
    check('scribbling beside the number writes nothing', (await app.hook('L.trace.stroke')) === 0);
    check('after three misses the way is shown', await page.locator('.board.hint').count() === 1);
    check('"start at the green dot" is said', (await app.hook('L.spoken')).includes('af:Begin by die groen kol.'));
    await traceWithFinger();
    await page.waitForFunction(() => window.__leerland.trace && window.__leerland.trace.pass === 1, null, { timeout: 8000 });
    check('the first number is written with a finger', true);
    await traceWithFinger();
    await page.waitForSelector('.results', { timeout: 15000 });
    check('writing earns stars', (await stars()) > afterCount);
    check('there is a "next" button to the next number', await page.locator('[data-action="next"]').count() === 1);
    await sleep(1500);
    await layout('writing results');
    await page.locator('[data-action="next"]').click();
    await page.waitForFunction(() => window.__leerland.trace && window.__leerland.trace.item === '5');
    check('"next" opens the next number', true);
    await page.goBack();
    await page.waitForSelector('.tile-grid');
    check('Back from the next number returns to the list', await page.locator('.tile-grid.digits').count() === 1);
    check('the list shows the stars of the number written', await page.locator('[data-item="4"] .star.on').count() >= 1);
    await page.goBack();
    await app.waitScreen('island');
    await page.goBack();
    await app.waitScreen('map');

    section('writing a letter with the pen while a hand rests on the glass');
    await app.openGame('reading', 'letters');
    await layout('letter picker');
    await page.locator('[data-item="i"]').click();
    await waitTraceReady();
    const board = await page.locator('.board').boundingBox();
    // the hand comes down first and stays
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: board.x + board.width - 40, y: board.y + board.height - 40, id: 7 }] });
    await traceWithPen();
    await page.waitForFunction(() => window.__leerland.trace && window.__leerland.trace.pass === 1, null, { timeout: 8000 });
    check('the pen writes although a hand rests on the screen', true);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    before = await spokenCount();
    await traceWithPen();
    await page.waitForSelector('.trace-stage .word-card.big', { timeout: 8000 });
    await page.waitForSelector('.results', { timeout: 15000 });
    const letterSaid = await spokenSince(before);
    check('the letter ends with its sound, its sound again and its word', letterSaid.join('|').includes('af:[[ˈə]]|af:[[ˈə]]|af:inkvis'), letterSaid.join(' | '));
    check('the small letter with its dot is written with the pen', true);
    await page.goBack();
    await page.waitForSelector('.tile-grid');
    await page.goBack();
    await app.waitScreen('island');
    await page.goBack();
    await app.waitScreen('map');

    section('patterns (Grade 1)');
    await app.hook('(L.figures = 0)');
    await app.openGame('maths', 'patterns');
    await page.waitForSelector('.pattern-row');
    await layout('patterns');
    check('the youngest get pictures, three to choose from', (await app.hook('L.q.kind')) === 'choice' && await page.locator('[data-option] img').count() === 3);
    await app.playRound();
    check('a perfect round gives three stars', await page.locator('.results[data-stars="3"]').count() === 1);
    await page.locator('[data-action="back"]').click();
    await app.waitScreen('island');
    check('the island shows the stars of the game', await page.locator('[data-game="patterns"] .star.on').count() === 3);

    section('patterns with a turning figure (Grade 1)');
    await app.hook('(L.figures = 1)');
    await page.locator('[data-game="patterns"]').click();
    await app.waitScreen('game');
    await page.waitForSelector('.pattern-row.figures');
    await layout('turning figure');
    check('the figure is shown turned, with four to choose from', await page.locator('.pattern-row.figures svg.pattern-figure').count() >= 4 && await page.locator('[data-option] svg.pattern-figure').count() === 4);
    const figs = await page.locator('.pattern-row.figures svg.pattern-figure').evaluateAll((e) => e.map((x) => x.dataset.pose));
    check('the poses differ from one step to the next', new Set(figs).size > 1, figs.join(' '));
    await app.playRound();
    check('a round of figures gives three stars', await page.locator('.results[data-stars="3"]').count() === 1);
    await app.hook('(L.figures = undefined)');
    await page.locator('[data-action="back"]').click();
    await app.waitScreen('island');

    section('last letter (Grade 1, gentle)');
    await page.locator('.topbar .back').click();
    await app.waitScreen('map');
    before = await spokenCount();
    await app.openGame('reading', 'last');
    await page.waitForSelector('.pic-card');
    await layout('last letter');
    q = await app.hook('L.q');
    check('the first step offers two letters', q.kind === 'choice' && await page.locator('[data-option]').count() === 2);
    check('the picture is shown without its word', (await page.locator('.q-stage').textContent()).trim() === '');
    check('the question asks for the last letter', await spokenHas(before, /^af:Wat is die laaste letter van$/));
    before = await spokenCount();
    await app.answer(false);
    check('a wrong letter says "try again"', await spokenHas(before, /robeer/), (await spokenSince(before)).join(' | '));
    await app.answer(true);
    await app.playRound();
    check('a round of last letters ends with stars', await page.locator('.results').count() === 1);
    await page.locator('[data-action="back"]').click();
    await app.waitScreen('island');
    await layout('letter island');
    check('Grade 1 finds thirteen games on the Reading and Writing island (the old 3–5 and 6–8 games together)', await page.locator('[data-game]').count() === 13);

    section('first letter (Grade 1)');
    before = await spokenCount();
    await page.locator('[data-game="first"]').click();
    await page.waitForSelector('.pic-card');
    await layout('first letter');
    q = await app.hook('L.q');
    const letterOptions = await page.locator('[data-option]').allTextContents();
    check('three letters to choose from (Grade 1 starts at step 2: the lower half of the old 6–8 steps)', letterOptions.length === 3 && letterOptions.every((x) => /^[a-z]$/.test(x)), letterOptions.join(' '));
    check('the word is said but not written (it would give the answer away)', (await page.locator('.q-stage').textContent()).trim() === '' && await spokenHas(before, /^af:Wat is die eerste letter van$/));
    before = await spokenCount();
    await app.answer(true);
    check('tapping a letter says its sound', await spokenHas(before, /^af:\[\[/));
    await app.playRound();
    await page.locator('[data-action="back"]').click();
    await app.waitScreen('island');

    section('build the word with letter tiles (Grade 1)');
    before = await spokenCount();
    await page.locator('[data-game="build"]').click();
    await page.waitForSelector('.tray .ltile');
    await layout('build the word');
    q = await app.hook('L.q');
    let built = await app.built();
    check('the word to build is short', q.kind === 'custom' && q.correct === built.word && built.word.length <= 4, built.word);
    check('at step 2 the word is not shown pale (only step 1, which no grade starts at, copies it)', await page.locator('.slot .slot-model').count() === 0);
    const tileLetters = (await page.locator('.tray .ltile').allTextContents()).sort().join('');
    check('the tiles are the letters of the word, mixed', tileLetters === built.word.split('').sort().join('') && (await page.locator('.tray .ltile').allTextContents()).join('') !== built.word, tileLetters);
    check('the word is said', await spokenHas(before, /^af:Bou die woord$/) && await spokenHas(before, new RegExp(`^af:${built.word}$`)));
    await sleep(600);
    before = await spokenCount();
    await app.wrongTile();
    await sleep(300);
    check('a tile that does not come next goes back, with a gentle "try again"', (await filled()) === 0 && await page.locator('.ltile.nope').count() === 1 && await spokenHas(before, /robeer/));
    // a finger taps the first letter
    before = await spokenCount();
    await page.touchscreen.tap(...Object.values(await centre(await nextTile())));
    await page.waitForFunction(() => document.querySelectorAll('.slot.filled').length === 1);
    check('a tap with a finger places the letter, and its sound is said', await spokenHas(before, /^af:\[\[/));
    // a finger drags the next one somewhere that is not the word: it just goes back
    let tile = await nextTile();
    let from = await centre(tile);
    await fingerDrag(from, { x: from.x + 90, y: from.y - 30 });
    await sleep(200);
    check('a tile dragged beside the word goes back and nothing is lost', (await filled()) === 1 && (await tile.evaluate((e) => e.style.transform)) === '' && (await app.hook('L.q.total')) === q.total);
    if (built.word.length === 3) {
      // ...and dragged onto the word it is placed
      await fingerDrag(from, await centre(page.locator('.slots')));
      await page.waitForFunction(() => document.querySelectorAll('.slot.filled').length === 2);
      check('a tile dragged onto the word is placed', true);
    }
    // (a longer word: a finger taps the middle letters, so that only the last one is left for the pen)
    while ((await filled()) < built.word.length - 1) {
      const have = await filled();
      await page.touchscreen.tap(...Object.values(await centre(await nextTile())));
      await page.waitForFunction((n) => document.querySelectorAll('.slot.filled').length > n, have);
    }
    // the pen finishes the word while a hand rests on another tile
    before = await spokenCount();
    tile = await nextTile();
    await penTap(await centre(tile));
    await page.waitForFunction((n) => document.querySelectorAll('.slot.filled').length === n, built.word.length);
    check('the pen places the last letter', true);
    check('the finished word is sounded out and said', await spokenHas(before, new RegExp(`^af:${built.word}$`)) && (await spokenSince(before)).filter((x) => /^af:\[\[/.test(x)).length >= built.word.length, (await spokenSince(before)).join(' | '));
    await page.waitForFunction((i) => window.__leerland.q.index !== i, q.index, { timeout: 15000 });
    // two mistakes: the word is shown and comes back later
    q = await app.hook('L.q');
    await page.waitForSelector('.tray:not(.off) .ltile');
    await app.wrongTile();
    await sleep(700);
    await app.wrongTile();
    await sleep(300);
    built = await app.built();
    check('after two mistakes the word is shown', await page.locator('.slot.shown').count() === built.word.length && await page.locator('.tray.off').count() === 1);
    await page.waitForFunction((i) => window.__leerland.q.index !== i, q.index, { timeout: 15000 });
    check('...and a word comes back at the end', (await app.hook('L.q.total')) === q.total + 1);
    await app.playRound();
    check('building words earns stars', await page.locator('.results').count() === 1);
    await sleep(1200);
    await layout('build results');
    await page.locator('[data-action="back"]').click();
    await app.waitScreen('island');

    section('write a whole word (Grade 1, gentle)');
    before = await spokenCount();
    const starsBeforeWord = await stars();
    await page.locator('[data-game="write"]').click();
    await page.waitForFunction(() => window.__leerland.trace && window.__leerland.trace.kind === 'write');
    let wordHook = await app.hook('({ mode: L.trace.mode, text: L.trace.text, item: L.trace.item, passes: L.trace.passes })');
    check('the youngest get a short word, and are shown how', wordHook.mode === 'guided' && wordHook.text.length <= 3 && wordHook.passes === wordHook.text.length, JSON.stringify(wordHook));
    check('the word has its own address, so that Back leaves the game', page.url().endsWith(`#/game/write/${wordHook.item}`));
    await waitTraceReady();
    await layout('write the word');
    check('the picture and the word are shown, and the word is said', (await page.locator('.side-card .word-text').textContent()) === wordHook.text && await spokenHas(before, /^af:Skryf die woord$/) && await spokenHas(before, new RegExp(`^af:${wordHook.text}$`)));
    before = await spokenCount();
    check('the whole word stands on the page at once', (await page.locator('.board .ghost path').count()) >= wordHook.text.length && (await app.hook('L.trace.passes')) === wordHook.text.length);
    check('the strokes are numbered, and the first letter comes first', (await page.locator('.board .mark-num').count()) >= wordHook.text.length && (await app.hook('L.trace.ch')) === wordHook.text[0]);
    await traceWithFinger();
    await page.waitForSelector('.results', { timeout: 20000 });
    const wordSaid = await spokenSince(before);
    check('each letter is followed by its sound, and the word is said at the end', wordSaid.filter((x) => /^af:\[\[/.test(x)).length >= wordHook.text.length && wordSaid.includes(`af:${wordHook.text}`), wordSaid.join(' | '));
    check('writing a word earns stars', (await stars()) > starsBeforeWord);
    await sleep(1500);
    await layout('word results');
    await page.locator('[data-action="next"]').click();
    await page.waitForFunction((old) => window.__leerland.trace && window.__leerland.trace.kind === 'write' && window.__leerland.trace.item !== old, wordHook.item, { timeout: 8000 });
    check('"next" brings another word', true);
    await page.goBack();
    await app.waitScreen('island');
    check('Back from the next word returns to the island', true);
    check('the island shows the stars for writing words', await page.locator('[data-game="write"] .star.on').count() >= 1);
    await page.locator('.topbar .back').click();
    await app.waitScreen('map');
    await page.locator('[data-island="thinking"]').click();
    await app.waitScreen('island');

    section('more or less (Grade 1, gentle)');
    await toIsland('maths');
    check('the Mathematics island has the course and fourteen games for Grade 1', (await gamesShown()) === 'deep-maths digits count compare plus patterns sums tables fractions clock money drill measureit graphs puzzles measure shapes3d', await gamesShown());
    await layout('number island (Grade 1)');
    before = await spokenCount();
    await page.locator('[data-game="compare"]').click();
    await page.waitForFunction(() => window.__leerland.q && window.__leerland.q.game === 'compare');
    await sleep(300);
    await layout('more or less');
    q = await app.hook('L.q');
    const sides = await page.locator('.q-answers .option.drawn .thing-rows').evaluateAll((els) => els.map((e) => [Number(e.dataset.count), e.querySelectorAll('img').length]));
    check('two groups of things are shown, as many as they say', sides.length === 2 && sides.every(([n, shown]) => n === shown && n >= 1 && n <= 10), JSON.stringify(sides));
    const askText = await page.locator('.q-text').textContent();
    check('the question is "which side has more?" or "fewer?" (Grade 1 starts at step 2), said out loud', /^Watter kant het (meer|minder)\?$/.test(askText) && await spokenHas(before, new RegExp('^af:' + askText.replace('?', '\\?') + '$')), askText);
    check('the side asked for is the right one', askText.includes('meer') ? sides[q.correct][0] > sides[1 - q.correct][0] : sides[q.correct][0] < sides[1 - q.correct][0]);
    before = await spokenCount();
    await app.answer(false);
    await sleep(400);
    check('the side with fewer gets a gentle "try again"', (await spokenSince(before)).some((x) => /robeer/.test(x)));
    await app.answer(true);
    await nextQuestion(q.index);
    let roundDone = await app.playRound();
    check('the round of "more or less" ends with stars', roundDone.finished === true && await page.locator('.results').count() === 1);

    section('plus and minus with pictures (Grade 1, gentle)');
    await toIsland('maths');
    const starsBeforePlus = await stars();
    before = await spokenCount();
    await page.locator('[data-game="plus"]').click();
    await page.waitForFunction(() => window.__leerland.q && window.__leerland.q.game === 'plus');
    await sleep(300);
    await layout('plus and minus');
    const sumParts = await page.locator('.sum-line .sum-part').allTextContents();
    check('the youngest start with adding up to ten', sumParts[1] === '+' && Number(sumParts[0]) + Number(sumParts[2]) <= 10 && sumParts[4] === '?', sumParts.join(' '));
    check('there is a thing for every one in the sum', await page.locator('.plus-field .thing').count() === Number(sumParts[0]) + Number(sumParts[2]));
    check('the sum is said with "plus" and "how many together"', await spokenHas(before, /^af:plus$/) && await spokenHas(before, /^af:Hoeveel is dit saam\?$/) && await spokenHas(before, new RegExp(`^af:${sumParts[0]}$`)));
    await sleep(1200);
    before = await spokenCount();
    await page.locator('.plus-field .thing').first().click();
    await page.locator('.plus-field .thing').nth(1).click();
    await sleep(300);
    check('tapping the things counts them: one, two', (await spokenSince(before)).includes('af:1') && (await spokenSince(before)).includes('af:2'));
    roundDone = await app.playRound();
    await sleep(1500);
    check('the round of sums with pictures ends, with stars', roundDone.finished === true && (await stars()) > starsBeforePlus);
    await openAt('plus', 3);
    const minus = await page.locator('.sum-line .sum-part').allTextContents();
    check('taking away shows the ones that go away as pale', minus[1] === '−' && await page.locator('.plus-field .thing.gone').count() === Number(minus[2]) && await page.locator('.plus-field .thing').count() === Number(minus[0]), minus.join(' '));
    check('the pale ones cannot be counted', await page.locator('.plus-field .thing.gone:not(:disabled)').count() === 0);
    await layout('taking away');
    await toIsland('thinking');

    section('everything is kept');
    const kept = await stars();
    await page.reload();
    await page.waitForFunction(() => window.__leerland && window.__leerland.ready === true);
    check('after closing and opening, the same child is still playing', (await app.hook('L.state.profile && L.state.profile.name')) === 'Toets');
    check('the stars are kept', (await stars()) === kept, `${await stars()} of ${kept}`);
    check('the screen is the same', (await app.screen()) === 'island');
    await page.locator('.topbar .back').click();
    await app.waitScreen('map');
    check('the map shows stars on the islands', Number(await page.locator('[data-island="maths"] .island-stars').textContent().then((s) => s.replace(/\D/g, ''))) > 0);
    await page.locator('.topbar .back').click();
    await app.waitScreen('profiles');
    check('each child has their own stars', (await page.locator('.profile-card', { hasText: 'Maatjie' }).locator('.star-badge').textContent()).replace(/\D/g, '') === '0');

    section('the oldest level, against the clock');
    await app.play('Maatjie', '4-5', 'hard');
    check('every island has games for the oldest too', await page.locator('.island.empty').count() === 0);

    section('spelling for the oldest (Grades 4–5, challenge)');
    await app.openGame('reading', 'build');
    await page.waitForSelector('.tray .ltile');
    await layout('build (9–11)');
    q = await app.hook('L.q');
    let long = await app.built();
    check('the oldest build long words against the clock', q.timed === true && q.total === 10 && long.word.length >= 5, long.word);
    check('there are letters among the tiles that do not belong', await page.locator('.tray .ltile').count() > long.word.length);
    check('nothing is shown in the boxes', await page.locator('.slot-model').count() === 0);
    await app.buildWord();
    await page.waitForFunction(() => window.__leerland.q.index === 1, null, { timeout: 15000 });
    check('a word built quickly scores', Number(await page.locator('.q-score').textContent()) >= 10);
    await page.waitForSelector('.tray:not(.off) .ltile');
    before = await spokenCount();
    await sleep(900);
    check('the oldest hear each new word too', (await spokenSince(before)).length > 0 || (await app.hook('L.spoken')).slice(-1)[0] === `af:${(await app.built()).word}`);
    await page.goBack();
    await app.waitScreen('island');
    check('the Reading and Writing island has ten games for the oldest', await page.locator('[data-game]').count() === 10);
    await page.locator('[data-game="write"]').click();
    await page.waitForFunction(() => window.__leerland.trace && window.__leerland.trace.kind === 'write');
    await waitTraceReady();
    wordHook = await app.hook('({ mode: L.trace.mode, text: L.trace.text, item: L.trace.item })');
    check('at the challenge level the word is written from memory', wordHook.mode === 'memory' && wordHook.text.length >= 6, JSON.stringify(wordHook));
    check('...so the word is not shown, only its picture', await page.locator('.side-card .word-text').count() === 0 && (await page.locator('.pass-chips').textContent()).trim() === '');
    check('...and neither is the letter', await page.locator('.board .ghost').evaluate((e) => getComputedStyle(e).display) === 'none' && await page.locator('.board .guide').evaluate((e) => getComputedStyle(e).display) === 'none');
    check('there is no "show me" button', await page.locator('[data-action="demo"]').isHidden());
    await layout('write from memory');
    const memBoard = await page.locator('.board').boundingBox();
    for (let i = 0; i < 3; i++) {
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: memBoard.x + 24, y: memBoard.y + memBoard.height - 24, id: 1 }] });
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: memBoard.x + 50, y: memBoard.y + memBoard.height - 30, id: 1 }] });
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await sleep(120);
    }
    check('after three misses the letter is shown after all', await page.locator('.board.hint').count() === 1 && await page.locator('.board .guide').evaluate((e) => getComputedStyle(e).display) !== 'none');
    await traceWithPen();
    await page.waitForSelector('.results', { timeout: 20000 });
    check('once written, the word is shown', (await page.locator('.side-card .word-text').textContent()) === wordHook.text);
    check('a letter that had to be shown costs a star', await page.locator('.results[data-stars="2"]').count() === 1, await page.locator('.results').getAttribute('data-stars'));
    await page.locator('[data-action="back"]').click();
    await app.waitScreen('island');
    await page.locator('.topbar .back').click();
    await app.waitScreen('map');
    await app.openGame('maths', 'sums');
    await page.waitForSelector('.sum-line');
    await layout('sums');
    q = await app.hook('L.q');
    check('the clock runs at the challenge level', q.timed === true && await page.locator('.clock:not([hidden])').count() === 1);
    check('the oldest get ten questions', q.total === 10);
    check('sums for 9–11 at the challenge level start high', q.tier >= 8, `step ${q.tier}`);
    check('the answer is typed on the number pad', q.kind === 'number' && await page.locator('.q-answers .pad .key').count() === 12);
    await app.answer(true);
    await page.waitForFunction(() => window.__leerland.q.index === 1);
    const score1 = Number(await page.locator('.q-score').textContent());
    check('a quick right answer scores more than ten', score1 > 10 && score1 <= 15, String(score1));
    // let the clock run out on the second question
    const secondQ = await app.hook('L.q');
    await page.waitForFunction((i) => window.__leerland.q.index !== i || window.__leerland.q.finished, secondQ.index, { timeout: 60000 });
    check('when the time is up the answer is shown and the game goes on', (await app.hook('L.spoken')).includes('af:Die tyd is om.'));
    const result = await app.playRound();
    check('the timed round ends', result.finished);
    await sleep(600);
    check('the score and the best score are shown', await page.locator('.score-line [data-score]').count() === 1);
    check('a first score is a new record', await page.locator('.new-best').count() === 1);
    const firstScore = Number(await page.locator('.score-line [data-score]').textContent());
    await page.locator('[data-action="back"]').click();
    await app.waitScreen('island');
    await page.locator('.topbar .back').click();
    await app.waitScreen('map');
    await app.hook('(L.figures = 0)');
    await app.openGame('maths', 'patterns');
    await page.waitForSelector('.pattern-row');
    q = await app.hook('L.q');
    check('the oldest get rows of numbers and type the answer', q.kind === 'number' && await page.locator('.pattern-item.number').count() >= 4);
    await page.goBack();
    await app.waitScreen('island');
    await page.goBack();
    await app.waitScreen('map');

    section('times tables against the clock (Grades 4–5, challenge)');
    await toIsland('maths');
    check('the Mathematics island has the course and fourteen games for the oldest', (await gamesShown()) === 'deep-maths patterns sums tables fractions clock money stories drill wordsum measureit graphs puzzles measure shapes3d', await gamesShown());
    await layout('number island (9–11)');
    await page.locator('[data-game="tables"]').click();
    await page.waitForSelector('.tile-grid.tables');
    await layout('times tables to choose from');
    check('the oldest choose from all the tables, and "all mixed"', (await page.locator('.tile-grid.tables .tile').evaluateAll((els) => els.map((e) => e.dataset.item).join(' '))) === '2 3 4 5 6 7 8 9 10 11 12 mix');
    await page.locator('[data-item="7"]').click();
    await page.waitForFunction(() => window.__leerland.q && window.__leerland.q.game === 'tables');
    await sleep(300);
    q = await app.hook('L.q');
    const seven = await page.locator('.sum-line .sum-part').allTextContents();
    check('the sums are of the table that was chosen, against the clock', q.timed === true && seven.includes('7') && seven.includes('×'), seven.join(' '));
    await layout('times table');
    roundDone = await app.playRound();
    await sleep(600);
    check('the round ends with a score', roundDone.finished === true && await page.locator('.score-line [data-score]').count() === 1);
    await page.locator('[data-action="again"]').click();
    await page.waitForFunction(() => window.__leerland.q && window.__leerland.q.index === 0 && !window.__leerland.q.finished);
    check('"again" stays with the same table', (await page.evaluate(() => location.hash)) === '#/game/tables/7' && (await page.locator('.sum-line').textContent()).includes('7'));
    await page.goBack();
    await page.waitForSelector('.tile-grid.tables');
    check('Back from a table returns to the list of tables, which shows its stars', await page.locator('[data-item="7"] .star.on').count() >= 1 && await page.locator('[data-item="8"] .star.on').count() === 0);
    await openAt('tables', 0, '/game/tables/mix');
    check('"all mixed" asks sums without dots to count', await page.locator('.dot-rows').count() === 0 && await page.locator('.sum-line').count() === 1);
    await page.evaluate(() => { location.hash = '#/map'; });
    await app.waitScreen('map');

    section('the parents switch the clock off, the voice off, and the language');
    await page.locator('.parents-btn').click();
    await page.waitForSelector('.pin-dialog');
    // the wait after the wrong PINs has passed by now, or we wait for it
    await page.waitForSelector('.pin-dialog .pad:not(.off)', { timeout: 20000 });
    await app.pin('2580');
    await app.waitScreen('parents');
    check('the right PIN opens the parents’ area', true);
    await app.parentsTab('sound');
    const toggles = page.locator('.switch');
    // (the switch for the clock, found by its label: the app is still in Afrikaans here)
    await page.locator('.setting', { hasText: 'Horlosie' }).locator('.switch').click();
    await toggles.nth(0).click();
    await page.locator('.segmented [data-lang="en"]').click();
    await sleep(400);
    check('the parents’ area is in English now', (await page.locator('.bar-mid h1').textContent()) === 'Parents’ area');
    await layout('parents (English)');
    await page.locator('.topbar .back').click();
    await app.waitScreen('map');
    await app.openGame('maths', 'sums');
    await page.waitForSelector('.sum-line');
    check('with the clock switched off there is no clock', (await app.hook('L.q.timed')) === false);
    before = await spokenCount();
    await page.locator('.topbar .speaker').click();
    await sleep(300);
    check('with the voice switched off nothing is said', (await spokenCount()) === before);
    await page.goBack();
    await app.waitScreen('island');
    check('the child’s screens are in English', (await page.locator('.bar-mid h1').textContent()) === 'Mathematics');
    await page.locator('.parents-btn, .topbar .back').first().click();
    await app.waitScreen('map');
    await page.locator('.parents-btn').click();
    await app.waitScreen('parents').catch(async () => {
      await app.pin('2580');
      await app.waitScreen('parents');
    });
    await app.parentsTab('sound');
    await page.locator('.switch').nth(0).click();
    await page.locator('.topbar .back').click();
    await app.waitScreen('map');
    await page.locator('.topbar .back').click();
    await app.waitScreen('profiles');
    await app.play('Toets', '2-3', 'normal');
    check('the language chosen by a parent holds for every child', (await app.hook('L.state.settings.lang')) === 'en' && (await app.hook('L.state.profile.lang')) === 'en');
    await app.openGame('reading', 'letters');
    before = await spokenCount();
    await page.locator('[data-item="b"]').click();
    await waitTraceReady();
    check('6–8 "just right" starts with the dotted line, without the demonstration', (await app.hook('L.trace.mode')) === 'dotted');
    check('the English word for b is "ball"', (await page.locator('.side-card .word-text').textContent()) === 'ball');
    await sleep(2500);
    const en = await spokenSince(before);
    check('the English voice says the sound and the instruction', en.includes('en:[[bˈə]]') && en.includes('en:Trace the letter.'), en.join(' | '));
    await page.goBack();
    await page.waitForSelector('.tile-grid');
    await page.goBack();
    await app.waitScreen('island');
    before = await spokenCount();
    await page.locator('[data-game="build"]').click();
    await page.waitForSelector('.tray .ltile');
    check('in English, English words are built', await spokenHas(before, /^en:Build the word$/) && await spokenHas(before, new RegExp(`^en:${(await app.built()).word}$`)), (await app.built()).word);
    check('6–8 "just right" builds without the word to copy', await page.locator('.slot-model').count() === 0);
    await sleep(1500);
    before = await spokenCount();
    await (await nextTile()).click();
    await page.waitForFunction(() => document.querySelectorAll('.slot.filled').length === 1);
    await sleep(500);
    check('longer words are not sounded out letter by letter (the sounds would not add up)', !(await spokenSince(before)).some((x) => x.includes('[[')), (await spokenSince(before)).join(' | '));
    await page.goBack();
    await app.waitScreen('island');

    section('the Mathematics island for Grades 2–3, in English');
    await toIsland('maths');
    check('the Mathematics island has the course and eighteen games at 6–8', (await gamesShown()) === 'deep-maths digits count compare plus patterns sums tables fractions clock money stories drill wordsum measureit graphs puzzles measure shapes3d', await gamesShown());
    await layout('number island (6–8)');
    check('every game card has its picture', await page.evaluate(() => [...document.querySelectorAll('.game-card img')].every((i) => i.complete && i.naturalWidth > 0)));

    section('times tables (Grades 2–3)');
    await page.locator('[data-game="tables"]').click();
    await page.waitForSelector('.tile-grid.tables');
    check('five tables to start with', (await page.locator('.tile-grid.tables .tile').evaluateAll((els) => els.map((e) => e.dataset.item).join(' '))) === '2 3 4 5 10');
    before = await spokenCount();
    await openAt('tables', 1, '/game/tables/3');
    check('the table starts at "1 × 3" with a row of three dots', (await page.locator('.sum-line').textContent()) === '1×3=?' && await page.locator('.dot-row').count() === 1 && await page.locator('.dot-rows .counter').count() === 3);
    check('and is said: "1 times 3"', await spokenHas(before, /^en:1$/) && await spokenHas(before, /^en:times$/) && await spokenHas(before, /^en:3$/));
    await layout('times table with dots');
    q = await app.answer(true);
    await nextQuestion(q.index);
    await sleep(200);
    check('then "2 × 3" with two rows', (await page.locator('.sum-line').textContent()) === '2×3=?' && await page.locator('.dot-row').count() === 2);
    await openAt('tables', 4, '/game/tables/10');
    await layout('times table typed');
    check('later the answer is typed on the number keys', (await app.hook('L.q.kind')) === 'number');

    section('fractions');
    before = await spokenCount();
    q = await openAt('fractions', 1);
    await layout('fractions: which part is coloured in');
    check('a shape with a part coloured in, and the question out loud', await page.locator('.q-stage .frac-shape.big').count() === 1 && await spokenHas(before, /^en:Which fraction is coloured in\?$/));
    const shown = await page.locator('.q-stage .frac-shape').getAttribute('data-frac');
    const fracs = await page.locator('.q-answers .frac').evaluateAll((els) => els.map((e) => e.dataset.frac));
    check('the fraction that is shown is the right answer', fracs[q.correct] === shown && new Set(fracs).size === fracs.length, `${shown} of ${fracs}`);
    check('as many parts are coloured as the fraction says', await page.locator('.q-stage .frac-shape').evaluate((el) => {
      const [n, d] = el.dataset.frac.split('/').map(Number);
      const parts = [...el.children];
      return parts.length === d && parts.filter((x) => x.getAttribute('fill') === '#f6a623').length === n;
    }));
    await sleep(1500);
    before = await spokenCount();
    await app.answer(false);
    await sleep(600);
    const NAMES = { '1/2': 'one half', '1/4': 'one quarter', '3/4': 'three quarters', '1/3': 'one third', '2/3': 'two thirds' };
    check('a fraction that is tapped is named', (await spokenSince(before)).includes(`en:${NAMES[fracs[(q.correct + 1) % fracs.length]]}`), (await spokenSince(before)).join(' | '));
    await openAt('fractions', 3);
    await layout('fractions: which picture shows it');
    check('four drawings to choose from', await page.locator('.q-answers .option.drawn .frac-shape').count() === 4 && await page.locator('.q-stage .frac.big').count() === 1);
    q = await openAt('fractions', 4);
    await layout('fractions: a part of a group');
    const ofLine = await page.locator('.frac-line').textContent();
    const groups = await page.locator('.frac-groups .thing-rows').evaluateAll((els) => els.map((e) => e.querySelectorAll('img').length));
    const fracOf = (await page.locator('.frac-line .frac').getAttribute('data-frac')).split('/').map(Number);
    check('the things stand in as many equal groups as the fraction has parts', groups.length === fracOf[1] && new Set(groups).size === 1 && ofLine.includes('of'), `${ofLine} ${groups}`);
    check('the right answer is that many groups', (await page.locator(`[data-option="${q.correct}"]`).textContent()) === String(groups[0] * fracOf[0]));
    await openAt('fractions', 5);
    await layout('fractions: which is bigger');
    check('two fractions with their bars', await page.locator('.q-answers .frac-with-bar').count() === 2);
    await openAt('fractions', 6);
    await layout('fractions: just as big');
    await openAt('fractions', 8);
    await layout('fractions: adding');
    await openAt('fractions', 7);
    await layout('fractions: of a number');
    check('a fraction of a number is typed', (await app.hook('L.q.kind')) === 'number');

    section('the clock');
    before = await spokenCount();
    q = await openAt('clock', 1);
    await layout('clock: full hours');
    const hands = await page.locator('.q-stage .clock-face').evaluate((el) => {
      const turn = (name) => {
        const l = el.querySelector(name);
        const deg = (Math.atan2(Number(l.getAttribute('x2')) - 60, 60 - Number(l.getAttribute('y2'))) * 180) / Math.PI;
        return Math.round((deg + 360) % 360);
      };
      return { time: el.dataset.time, hour: turn('.hand-hour'), minute: turn('.hand-minute'), numbers: el.querySelectorAll('text').length };
    });
    const hour = Number(hands.time.split(':')[0]);
    check('the clock shows a full hour: the long hand up, the short hand on the number', hands.time.endsWith(':00') && hands.minute === 0 && hands.hour === (hour * 30) % 360 && hands.numbers === 12, JSON.stringify(hands));
    check('the question is "What time is it?"', await spokenHas(before, /^en:What time is it\?$/));
    const times = await page.locator('.q-answers .option').allTextContents();
    check('the answers are full hours, the right one among them', times.length === 3 && times.every((x) => /^\d+ o'clock$/.test(x)) && times[q.correct] === `${hour} o'clock`, times.join(', '));
    await sleep(1500);
    before = await spokenCount();
    await app.answer(false);
    await sleep(500);
    check('a time that is tapped is said', (await spokenSince(before)).includes(`en:${times[(q.correct + 1) % 3]}`), (await spokenSince(before)).join(' | '));
    q = await openAt('clock', 3);
    await layout('clock: quarters');
    const quarter = await page.locator('.q-stage .clock-face').getAttribute('data-time');
    const saidTime = (await page.locator('.q-answers .option').allTextContents())[q.correct];
    const [qh, qm] = quarter.split(':').map(Number);
    check('quarter past, half past and quarter to are named rightly', saidTime === (qm === 15 ? `quarter past ${qh}` : qm === 30 ? `half past ${qh}` : `quarter to ${(qh % 12) + 1}`), `${quarter} → ${saidTime}`);
    before = await spokenCount();
    q = await openAt('clock', 4);
    await layout('clock: which clock');
    const label = await page.locator('.time-label').textContent();
    check('a time in words and four clocks to choose from', await page.locator('.q-answers .option.drawn .clock-face').count() === 4 && await spokenHas(before, /^en:Which clock shows$/) && await spokenHas(before, new RegExp(`^en:${label}$`)), label);
    await openAt('clock', 5);
    await layout('clock: five minutes');
    check('later the time is read to five minutes', (await page.locator('.q-answers .option').allTextContents()).every((x) => /^\d{1,2}:\d[05]$/.test(x)));
    await openAt('clock', 6);
    await layout('clock: 24 hours');
    check('and from the 24-hour clock', /^\d\d:\d\d$/.test(await page.locator('.time-label').textContent()));
    await openAt('clock', 7);
    await layout('clock: later');
    await openAt('clock', 8);
    await layout('clock: minutes between');

    section('money');
    before = await spokenCount();
    q = await openAt('money', 1);
    await layout('money: coins');
    const coins = await page.locator('.money-table .money').evaluateAll((els) => els.map((e) => Number(e.dataset.money)));
    const total = coins.reduce((a, b) => a + b, 0);
    check('rand coins on the table, and the right answer is their total', coins.length >= 2 && coins.every((c) => [100, 200, 500].includes(c)) && (await page.locator(`[data-option="${q.correct}"]`).textContent()) === `R${total / 100}`, `${coins} → ${total}`);
    check('the question is "How much money is this?"', await spokenHas(before, /^en:How much money is this\?$/));
    await openAt('money', 4);
    await layout('money: cents');
    check('amounts with cents are written with a point in English', (await page.locator('.q-answers .option').allTextContents()).every((x) => /^(R\d+(\.\d\d)?|\d+c)$/.test(x)));
    before = await spokenCount();
    q = await openAt('money', 3);
    await layout('money: paying');
    const price = Number(String(q.correct).split(':')[1]);
    check('something for sale with its price, said out loud', (await page.locator('.price-tag').textContent()) === `R${price / 100}` && await spokenHas(before, /^en:It costs$/) && await spokenHas(before, /^en:rand$/) && await spokenHas(before, /^en:Pay exactly the right amount\.$/));
    check('nothing can be paid before a coin is put down', await page.locator('.pay-ok:disabled').count() === 1);
    await page.locator('.pay-tray .pay-piece[data-money="200"]').click();
    await page.locator('.pay-tray .pay-piece[data-money="100"]').click();
    check('tapping coins puts them down and adds them up', await page.locator('.pay-pile .pay-piece').count() === 2 && (await page.locator('.pay-total').textContent()) === 'R3');
    await page.locator('.pay-pile .pay-piece[data-paid="200"]').click();
    check('tapping a coin that was put down takes it back', await page.locator('.pay-pile .pay-piece').count() === 1 && (await page.locator('.pay-total').textContent()) === 'R1');
    await layout('money: coins put down');
    await page.locator('.pay-pile .pay-piece').click();
    await sleep(1200);
    before = await spokenCount();
    await app.answer(false);
    await sleep(500);
    check('paying too much gets a gentle "try again"', (await spokenSince(before)).some((x) => /Try again|another go|try again/.test(x)) && !(await app.hook('L.q.finished')));
    await page.locator('.pay-pile .pay-piece').first().waitFor();
    while (await page.locator('.pay-pile .pay-piece').count()) await page.locator('.pay-pile .pay-piece').first().click();
    await app.answer(false);
    await page.waitForSelector('.pay-pile.shown');
    check('after two tries the right coins are shown', Number(await page.locator('.pay-pile').getAttribute('data-total')) === price && await page.locator('.pay-tray.off').count() === 1);
    await nextQuestion(q.index);
    q = await app.hook('L.q');
    await app.answer(true);
    await page.waitForSelector('.pay-pile.right');
    check('the right amount is accepted', true);
    await nextQuestion(q.index);
    roundDone = await app.playRound();
    check('a whole round at the shop ends', roundDone.finished === true);
    await openAt('money', 5);
    await layout('money: change');
    check('change is typed in rand', (await app.hook('L.q.kind')) === 'number' && (await page.locator('.shop-pays .money').count()) === 1);
    q = await openAt('money', 6);
    await layout('money: paying with cents');
    check('with cents the total is no longer shown, and there are cent coins', await page.locator('.pay-total[hidden]').count() === 1 && await page.locator('.pay-tray .pay-piece[data-money="10"]').count() === 1);
    await app.answer(true);
    await page.waitForSelector('.pay-pile.right');
    check('an amount with cents can be paid', true);
    await openAt('money', 7);
    await layout('money: prices together');

    section('word sums');
    before = await spokenCount();
    q = await openAt('stories', 1);
    await layout('word sums');
    const story = await page.locator('.story-text').textContent();
    const inStory = (story.match(/\d+/g) || []).map(Number);
    check('a little story with two numbers that add up to the answer', /\?$/.test(story) && inStory.length === 2 && inStory[0] + inStory[1] === q.correct && q.kind === 'number', story);
    await page.waitForFunction((n) => window.__leerland.spoken.slice(n).some((x) => /\?$/.test(x)), before, { timeout: 20000 }).catch(() => {});
    await sleep(300);
    const told = (await spokenSince(before)).filter((x) => x.startsWith('en:')).map((x) => x.slice(3));
    check('the story is read out, piece by piece, with its numbers', told.includes(String(inStory[0])) && told.includes(String(inStory[1])) && told.some((x) => /^(The \w+ has|There are)$/.test(x)) && told.some((x) => /\?$/.test(x)), told.join(' | '));
    check('what is read is what is written', story.replace(/[.,]/g, '').split(' ').join(' ') === told.slice(told.findIndex((x) => /^(The \w+ has|There are)$/.test(x))).join(' ').replace(/[.,]/g, ''), `${story} / ${told.join(' ')}`);
    roundDone = await app.playRound();
    check('a round of word sums ends', roundDone.finished === true);
    await openAt('stories', 6);
    await layout('word sums: sharing');
    await openAt('stories', 10);
    await layout('word sums: the longest story');

    section('number puzzles');
    before = await spokenCount();
    q = await openAt('puzzles', 1);
    await layout('puzzles: which two make ten');
    const [pi, pj] = String(q.correct).split(':')[1].split(',').map(Number);
    const tiles = await page.locator('.pair-tray .ntile').evaluateAll((els) => els.map((e) => Number(e.dataset.n)));
    check('four number tiles, of which two make ten', tiles.length === 4 && tiles[pi] + tiles[pj] === 10 && (await page.locator('.pair-number').textContent()) === '10' && await spokenHas(before, /^en:Which two together make$/), tiles.join(' '));
    await page.locator(`.ntile[data-i="${pi}"]`).click();
    check('a tile that is tapped is held', await page.locator('.ntile.on').count() === 1);
    await page.locator(`.ntile[data-i="${pi}"]`).click();
    check('tapping it again lets it go', await page.locator('.ntile.on').count() === 0);
    await sleep(1200);
    before = await spokenCount();
    await app.answer(false);
    await sleep(700);
    check('two that do not make ten are let go, with a gentle "try again"', await page.locator('.ntile.on').count() === 0 && (await spokenSince(before)).some((x) => /Try again|another go|try again/.test(x)));
    before = await spokenCount();
    await app.answer(true);
    await sleep(600);
    check('the right two are said back as a sum', await page.locator('.ntile.right').count() === 2 && await spokenHas(before, /^en:plus$/) && await spokenHas(before, /^en:is equal to$/) && await spokenHas(before, /^en:10$/));
    await nextQuestion(q.index);
    roundDone = await app.playRound();
    check('a round of number pairs ends', roundDone.finished === true);
    await openAt('puzzles', 2);
    await layout('puzzles: pyramid');
    check('a pyramid of three bricks with one to find', await page.locator('.pyramid .brick').count() === 3 && await page.locator('.pyramid .brick.hole').count() === 1);
    await openAt('puzzles', 5);
    await layout('puzzles: the machine');
    check('the machine shows three examples and asks a fourth', await page.locator('.machine-row').count() === 4 && await page.locator('.machine-out.hole').count() === 1);
    await openAt('puzzles', 6);
    await layout('puzzles: which two multiplied');
    await openAt('puzzles', 7);
    await layout('puzzles: a bigger pyramid');
    q = await openAt('puzzles', 9);
    await layout('puzzles: the magic square');
    const cells = await page.locator('.magic .brick').allTextContents();
    check('a magic square with its sum, five numbers and one to find', cells.length === 9 && cells.filter((x) => /^\d+$/.test(x)).length === 5 && cells.filter((x) => x === '?').length === 1 && (await page.locator('.magic-sum').textContent()) === `= ${3 * Number(cells[4])}`, cells.join(','));

    section('more or less, the signs');
    q = await openAt('compare', 6);
    await layout('more or less: signs');
    check('three signs to choose from', (await page.locator('.q-answers .option').allTextContents()).join('') === '<=>');
    await openAt('compare', 5);
    await layout('more or less: three numbers');
    await openAt('plus', 5);
    await layout('plus and minus to twenty');

    section('the other number games can be played to the end');
    for (const g of ['fractions', 'clock', 'compare']) {
      await openAt(g, 0);
      roundDone = await app.playRound();
      check(`a round of ${g} ends`, roundDone.finished === true);
    }
    await sleep(1500);
    await toIsland('maths');
    check('the island shows the stars of the number games', await page.locator('[data-game="money"] .star.on').count() >= 1 && await page.locator('[data-game="puzzles"] .star.on').count() >= 1 && await page.locator('[data-game="tables"] .game-count').count() === 1);
    await toIsland('reading');
    await page.locator('[data-game="letters"]').click();
    await page.waitForSelector('.tile-grid');

    section('put away, the app is quiet');
    await page.locator('[data-item="b"]').click();
    await waitTraceReady();
    await page.locator('.trace-title .speaker').click();
    await sleep(150);
    check('the sound is on while the voice speaks', (await app.hook('L.audioState()')) === 'running');
    // The Home button: the page is hidden.
    await page.evaluate(() => {
      Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' });
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await sleep(300);
    check('put away, the sound output is switched off', (await app.hook('L.audioState()')) === 'suspended');
    await page.evaluate(() => {
      Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'visible' });
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await sleep(300);
    check('back again, the sound is on', (await app.hook('L.audioState()')) === 'running');
    before = await spokenCount();
    await page.locator('.trace-title .speaker').click();
    await sleep(500);
    const afterReturn = await app.hook('L.played');
    check('and the voice speaks again', (await spokenSince(before)).length > 0 && afterReturn.length > 0);
    await page.goBack();
    await page.waitForSelector('.tile-grid');

    section('nothing is missing, nothing went wrong');
    const missing = await app.hook('L.missing');
    check('the voice had a clip for everything it was asked to say', missing.length === 0, missing.join(' | '));
    check('no errors or warnings in the browser', app.problems.length === 0, [...new Set(app.problems)].slice(0, 5).join(' || '));

    section('works without the internet (the website)');
    await page.waitForFunction(() => navigator.serviceWorker && navigator.serviceWorker.controller !== null, null, { timeout: 15000 }).catch(() => undefined);
    await sleep(1500);
    await context.setOffline(true);
    await page.reload().catch(() => undefined);
    const offlineOk = await page.waitForFunction(() => window.__leerland && window.__leerland.ready === true, null, { timeout: 15000 }).then(() => true).catch(() => false);
    check('the website opens without the internet', offlineOk);
    if (offlineOk) {
      await page.waitForSelector('.tile-grid');
      await page.locator('[data-item="c"]').click();
      await waitTraceReady();
      check('pictures load without the internet', await page.evaluate(() => [...document.querySelectorAll('img.pic')].every((i) => i.complete && i.naturalWidth > 0)));
      before = await spokenCount();
      await page.locator('.trace-title .speaker').click();
      await sleep(600);
      check('the voice works without the internet', (await spokenSince(before)).length > 0 && (await app.hook('L.missing')).length === 0);
    }
    await context.setOffline(false);
    void firstScore;
  } catch (e) {
    failed++;
    console.log(`  STOPPED at screen "${await app.screen().catch(() => '?')}": ${e.message.split('\n')[0]}`);
    await page.screenshot({ path: (process.env.SHOTS || 'build/shots') + `/check-stopped-${w}x${h}.png` }).catch(() => undefined);
  }
  console.log(`${w}x${h}: ${passed} checks passed, ${failed} failed`);
  await app.close();
  process.exitCode = failed ? 1 : 0;
})();
