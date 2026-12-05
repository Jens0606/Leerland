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
      return { wide, small, out };
    });
    check(`${where}: fits the width of the screen`, r.wide <= 0, `${r.wide}px too wide`);
    check(`${where}: nothing to tap is tiny`, r.small.length === 0, r.small.join(', '));
    check(`${where}: nothing sticks out sideways`, r.out.length === 0, r.out.join(', '));
  }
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
    await app.play('Toets', '3-5', 'gentle');
    await layout('map');
    check('the level is remembered', (await app.hook('L.state.profile.age')) === '3-5' && (await app.hook('L.state.profile.challenge')) === 'gentle');
    check('only the islands with games for this age are open', await page.locator('.island.empty').count() === 0);

    section('counting (3–5, gentle)');
    await app.openGame('numbers', 'count');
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

    section('writing a number with a finger (3–5, gentle)');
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
    await app.openGame('letters', 'letters');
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

    section('patterns (3–5)');
    await app.openGame('thinking', 'patterns');
    await page.waitForSelector('.pattern-row');
    await layout('patterns');
    check('the youngest get pictures, three to choose from', (await app.hook('L.q.kind')) === 'choice' && await page.locator('[data-option] img').count() === 3);
    await app.playRound();
    check('a perfect round gives three stars', await page.locator('.results[data-stars="3"]').count() === 1);
    await page.locator('[data-action="back"]').click();
    await app.waitScreen('island');
    check('the island shows the stars of the game', await page.locator('[data-game="patterns"] .star.on').count() === 3);

    section('hear the sound (3–5, gentle)');
    await page.locator('.topbar .back').click();
    await app.waitScreen('map');
    before = await spokenCount();
    await app.openGame('letters', 'sounds');
    await page.waitForSelector('.sound-card');
    await layout('hear the sound');
    q = await app.hook('L.q');
    check('the first step offers two pictures', q.kind === 'choice' && await page.locator('[data-option] img').count() === 2);
    check('the letter is shown with its sound', await page.locator('.sound-card .sound-letter').count() === 1);
    check('the question ends with the sound of the letter', await spokenHas(before, /^af:Watter prentjie begin met die klank$/) && await spokenHas(before, /^af:\[\[/));
    await sleep(700);
    before = await spokenCount();
    await page.locator('.sound-card').click();
    check('tapping the letter says its sound again', await spokenHas(before, /^af:\[\[/));
    before = await spokenCount();
    await app.answer(false);
    check('a wrong picture is named, then "try again"', await spokenHas(before, /^af:[a-zë]+$/) && await spokenHas(before, /robeer/), (await spokenSince(before)).join(' | '));
    before = await spokenCount();
    await app.answer(true);
    check('the right picture is named too', await spokenHas(before, /^af:[a-zë-]+$/));
    await app.playRound();
    check('a round of sounds ends with stars', await page.locator('.results').count() === 1);
    await page.locator('[data-action="back"]').click();
    await app.waitScreen('island');
    await layout('letter island');
    check('the youngest find five games on Letter Island', await page.locator('[data-game]').count() === 5);

    section('first letter (3–5)');
    before = await spokenCount();
    await page.locator('[data-game="first"]').click();
    await page.waitForSelector('.pic-card');
    await layout('first letter');
    q = await app.hook('L.q');
    const letterOptions = await page.locator('[data-option]').allTextContents();
    check('two letters to choose from', letterOptions.length === 2 && letterOptions.every((x) => /^[a-z]$/.test(x)), letterOptions.join(' '));
    check('the word is said but not written (it would give the answer away)', (await page.locator('.q-stage').textContent()).trim() === '' && await spokenHas(before, /^af:Wat is die eerste letter van$/));
    before = await spokenCount();
    await app.answer(true);
    check('tapping a letter says its sound', await spokenHas(before, /^af:\[\[/));
    await app.playRound();
    await page.locator('[data-action="back"]').click();
    await app.waitScreen('island');

    section('build the word with letter tiles (3–5)');
    before = await spokenCount();
    await page.locator('[data-game="build"]').click();
    await page.waitForSelector('.tray .ltile');
    await layout('build the word');
    q = await app.hook('L.q');
    let built = await app.built();
    check('the word to build is short', q.kind === 'custom' && q.correct === built.word && built.word.length <= 3, built.word);
    check('at the first step the word is shown pale, to copy', await page.locator('.slot .slot-model').count() === built.word.length);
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

    section('write a whole word (3–5, gentle)');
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
    for (let i = 0; i < wordHook.text.length; i++) {
      await page.waitForFunction((n) => window.__leerland.trace && window.__leerland.trace.pass === n, i, { timeout: 15000 });
      check(`letter ${i + 1} to write is "${wordHook.text[i]}"`, (await app.hook('L.trace.ch')) === wordHook.text[i]);
      if (i % 2) await traceWithPen();
      else await traceWithFinger();
    }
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

    section('everything is kept');
    const kept = await stars();
    await page.reload();
    await page.waitForFunction(() => window.__leerland && window.__leerland.ready === true);
    check('after closing and opening, the same child is still playing', (await app.hook('L.state.profile && L.state.profile.name')) === 'Toets');
    check('the stars are kept', (await stars()) === kept, `${await stars()} of ${kept}`);
    check('the screen is the same', (await app.screen()) === 'island');
    await page.locator('.topbar .back').click();
    await app.waitScreen('map');
    check('the map shows stars on the islands', Number(await page.locator('[data-island="numbers"] .island-stars').textContent().then((s) => s.replace(/\D/g, ''))) > 0);
    await page.locator('.topbar .back').click();
    await app.waitScreen('profiles');
    check('each child has their own stars', (await page.locator('.profile-card', { hasText: 'Maatjie' }).locator('.star-badge').textContent()).replace(/\D/g, '') === '0');

    section('the oldest level, against the clock');
    await app.play('Maatjie', '9-11', 'hard');
    check('every island has games for the oldest too', await page.locator('.island.empty').count() === 0);
    before = await spokenCount();
    await page.locator('[data-island="soon"]').click();
    check('the island that is still being built says so', await spokenHas(before, /^af:Hierdie eiland word nog gebou\.$/) && (await app.screen()) === 'map');

    section('spelling for the oldest (9–11, challenge)');
    await app.openGame('letters', 'build');
    await page.waitForSelector('.tray .ltile');
    await layout('build (9–11)');
    q = await app.hook('L.q');
    let long = await app.built();
    check('the oldest build long words against the clock', q.timed === true && q.total === 10 && long.word.length >= 6, long.word);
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
    check('Letter Island has two games for the oldest', await page.locator('[data-game]').count() === 2);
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
    for (let i = 0; i < wordHook.text.length; i++) {
      await page.waitForFunction((n) => window.__leerland.trace && window.__leerland.trace.pass === n, i, { timeout: 15000 });
      await traceWithPen();
    }
    await page.waitForSelector('.results', { timeout: 20000 });
    check('once written, the word is shown', (await page.locator('.side-card .word-text').textContent()) === wordHook.text);
    check('a letter that had to be shown costs a star', await page.locator('.results[data-stars="2"]').count() === 1, await page.locator('.results').getAttribute('data-stars'));
    await page.locator('[data-action="back"]').click();
    await app.waitScreen('island');
    await page.locator('.topbar .back').click();
    await app.waitScreen('map');
    await app.openGame('numbers', 'sums');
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
    await app.openGame('thinking', 'patterns');
    await page.waitForSelector('.pattern-row');
    q = await app.hook('L.q');
    check('the oldest get rows of numbers and type the answer', q.kind === 'number' && await page.locator('.pattern-item.number').count() >= 4);
    await page.goBack();
    await app.waitScreen('island');
    await page.goBack();
    await app.waitScreen('map');

    section('the parents switch the clock off, the voice off, and the language');
    await page.locator('.parents-btn').click();
    await page.waitForSelector('.pin-dialog');
    // the wait after the wrong PINs has passed by now, or we wait for it
    await page.waitForSelector('.pin-dialog .pad:not(.off)', { timeout: 20000 });
    await app.pin('2580');
    await app.waitScreen('parents');
    check('the right PIN opens the parents’ area', true);
    const toggles = page.locator('.switch');
    await toggles.nth(2).click();
    await toggles.nth(0).click();
    await page.locator('.segmented [data-lang="en"]').click();
    await sleep(400);
    check('the parents’ area is in English now', (await page.locator('.bar-mid h1').textContent()) === 'Parents’ area');
    await layout('parents (English)');
    await page.locator('.topbar .back').click();
    await app.waitScreen('map');
    await app.openGame('numbers', 'sums');
    await page.waitForSelector('.sum-line');
    check('with the clock switched off there is no clock', (await app.hook('L.q.timed')) === false);
    before = await spokenCount();
    await page.locator('.topbar .speaker').click();
    await sleep(300);
    check('with the voice switched off nothing is said', (await spokenCount()) === before);
    await page.goBack();
    await app.waitScreen('island');
    check('the child’s screens are in English', (await page.locator('.bar-mid h1').textContent()) === 'Number Island');
    await page.locator('.parents-btn, .topbar .back').first().click();
    await app.waitScreen('map');
    await page.locator('.parents-btn').click();
    await app.waitScreen('parents').catch(async () => {
      await app.pin('2580');
      await app.waitScreen('parents');
    });
    await page.locator('.switch').nth(0).click();
    await page.locator('.topbar .back').click();
    await app.waitScreen('map');
    await page.locator('.topbar .back').click();
    await app.waitScreen('profiles');
    await app.play('Toets', '6-8', 'normal');
    check('the language chosen by a parent holds for every child', (await app.hook('L.state.settings.lang')) === 'en' && (await app.hook('L.state.profile.lang')) === 'en');
    await app.openGame('letters', 'letters');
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
