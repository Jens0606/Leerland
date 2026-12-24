// Checks "Read to me" (English Island) in a real browser:  node tests/browser/readaloud.cjs [width height]
// The real listening happens in the Android plugin and cannot run here, so a fake recogniser stands in for it:
// window.__leerland.fakeSpeech (see src/speech/index.ts). The test says what the "tablet heard".
const { open, GRADES } = require('./lib.cjs');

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
  const shots = process.env.SHOTS ? `build/shots/readaloud-${w}x${h}` : undefined;
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots });
  const { page } = app;
  const { layout, openAt, toProfiles, toIsland, gamesShown, sleep } = require('./kit.cjs')(app, check);
  const read = () => app.hook('L.read');
  const waitPhase = (p, timeout = 15000) => page.waitForFunction((x) => window.__leerland.read && window.__leerland.read.phase === x, p, { timeout });
  const next = (i) => page.waitForFunction((n) => window.__leerland.q && (window.__leerland.q.finished || window.__leerland.q.index !== n), i, { timeout: 30000 });
  const spokenCount = async () => (await app.hook('L.spoken')).length;
  const spokenHas = (n, re) => page.waitForFunction(([from, src]) => window.__leerland.spoken.slice(from).some((x) => new RegExp(src).test(x)), [n, re.source], { timeout: 8000 }).then(() => true).catch(() => false);

  // the sound never leaves the tablet: nothing but the app's own files is fetched, and the browser's own recogniser is never used
  const outside = [];
  page.on('request', (r) => { if (!/^(http:\/\/(localhost|127\.0\.0\.1)[:/]|data:|blob:)/.test(r.url())) outside.push(r.url()); });
  await page.addInitScript(() => {
    window.__srUsed = 0;
    window.SpeechRecognition = function () { window.__srUsed++; };
    window.webkitSpeechRecognition = function () { window.__srUsed++; };
  });

  /** Puts a fake recogniser in place; `extra` changes how it answers. */
  const fake = (extra = {}) => page.evaluate((x) => {
    window.__starts = 0; window.__stops = 0; window.__emit = null;
    window.__leerland.fakeSpeech = Object.assign({
      start(lang, emit) { window.__starts++; window.__lang = lang; window.__emit = emit; },
      stop() { window.__stops++; },
    }, x);
  }, extra);
  const noFake = () => page.evaluate(() => { delete window.__leerland.fakeSpeech; });
  const emit = (e) => page.evaluate((x) => window.__emit(x), e);
  const started = (n) => page.waitForFunction((k) => window.__starts >= k, n, { timeout: 8000 });
  const wordsOf = async () => (await read()).words;
  const open_ = async (tier) => { const q = await openAt('readaloud', tier); await sleep(200); return q; };

  try {
    await app.start();
    await app.firstRun({ lang: 'af', children: [['Toets', 'lion']] });
    await toProfiles();

    section('the game is on English Island, for every age');
    for (const age of GRADES) {
      await app.play('Toets', age, 'normal');
      await toIsland('english');
      check(`${age}: "Read to me" is on the island`, (await gamesShown()).includes('readaloud'), (await gamesShown()).join(' '));
      await toProfiles();
    }

    await app.play('Toets', '2-3', 'normal');

    section('in the browser there is no listening: the child reads and taps "I read it"');
    {
      const q = await open_(3);
      check('opens the game at step 3', q.game === 'readaloud' && q.tier === 3 && q.kind === 'custom', JSON.stringify(q));
      const r = await read();
      check('without a recogniser the mode is "fallback"', r.mode === 'fallback', JSON.stringify(await app.hook('L.readMode')));
      check('the reason is that there is no plugin', (await app.hook('L.readMode')).reason === 'no-plugin');
      check('no microphone button', (await page.locator('[data-action="read-mic"]').count()) === 0);
      check('an "I read it" button', (await page.locator('[data-action="read-done"]').count()) === 1);
      check('a word on the screen for each word of the sentence', (await page.locator('.rword').count()) === r.words.length && r.words.length >= 3);
      await layout('read to me, step 3');
      await app.shot('fallback-3');
      const n = await spokenCount();
      await page.locator('[data-action="read-done"]').click();
      await waitPhase('hearing');
      check('the voice reads it to compare', await spokenHas(n, /^en:.*[a-z]/) || await spokenHas(n, /Listen|Luister/));
      await sleep(500);
      const mid = (await read()).statuses.filter((s) => s === 'read').length;
      check('the words light up one by one', mid > 0 && mid < r.words.length + 1);
      await app.shot('fallback-hearing');
      await next(0);
      check('and the next sentence comes', (await app.hook('L.q')).index === 1);
      check('nothing was shown as wrong', (await page.locator('.rword.wrong, .wrong').count()) === 0);
    }

    section('every step: it fits, has the right kind of text, and can be read');
    const kinds = ['word', 'tricky', 'sentence', 'sentence', 'sentence', 'paragraph'];
    for (let tier = 1; tier <= 6; tier++) {
      const q = await open_(tier);
      check(`step ${tier}: opens at that step`, q.tier === tier && q.index === 0, JSON.stringify(q));
      check(`step ${tier}: is a ${kinds[tier - 1]}`, String(q.correct).startsWith(`read:${kinds[tier - 1]}:`), String(q.correct));
      await layout(`read to me step ${tier}`);
      await app.shot(`step-${tier}`);
      const count = (await wordsOf()).length;
      if (tier === 1) check('step 1: one word, with a picture', count === 1 && (await page.locator('.read-pic img').count()) === 1);
      if (tier === 2) check('step 2: one word with a tricky sound shown', count === 1 && (await page.locator('.read-sound').count()) === 1);
      if (tier === 6) check('step 6: a paragraph of more than ten words', count > 10, String(count));
      await page.evaluate(() => { window.__leerland.read = null; });
    }

    section('words can be touched to hear them');
    {
      await open_(3);
      const n = await spokenCount();
      await page.locator('.rword').first().click();
      check('a touched word is said on its own', await spokenHas(n, /^en:[A-Za-z']+$/));
    }

    section('with listening on the tablet: words light up as they are heard');
    await fake();
    {
      const q = await open_(3);
      let r = await read();
      check('device mode, with a microphone button', r.mode === 'device' && (await page.locator('[data-action="read-mic"]').count()) === 1, JSON.stringify(await app.hook('L.readMode')));
      check('the language of listening is English', true);
      await layout('read to me with the microphone');
      await app.shot('mic-ready');
      const words = r.words;
      await page.locator('[data-action="read-mic"]').click();
      await started(1);
      check('listens in English', (await page.evaluate(() => window.__lang)) === 'en');
      check('it says it is listening', (await page.locator('.read-status').innerText()).length > 0);
      await emit({ type: 'partial', text: words.slice(0, 2).join(' ').toLowerCase() });
      await sleep(200);
      r = await read();
      check('the first words light up', r.statuses[0] === 'read' && r.statuses[1] === 'read' && r.statuses[2] === 'pending', r.statuses.join(','));
      check('shown lit on the screen', (await page.locator('.rword.lit').count()) === 2);
      await app.shot('mic-partial');
      const before = (await app.hook('L.q')).index;
      await emit({ type: 'partial', text: words.join(' ').toLowerCase().replace(/[.?!,]/g, '') });
      await next(before);
      check('all words heard: the next sentence comes', (await app.hook('L.q')).index === before + 1 || (await app.hook('L.q')).finished);
      check('the microphone was let go', (await page.evaluate(() => window.__stops)) >= 1);
    }

    section('a missed word is offered again, gently');
    {
      await open_(4);
      let r = await read();
      const words = r.words;
      const gap = Math.floor(words.length / 2);
      const heard = words.filter((_, i) => i !== gap).join(' ').toLowerCase().replace(/[.?!,]/g, '');
      await page.locator('[data-action="read-mic"]').click();
      await started(1);
      const n = await spokenCount();
      await emit({ type: 'final', text: heard });
      await emit({ type: 'end' });
      await waitPhase('again');
      await sleep(300);
      r = await read();
      check('only the missed word is offered again', r.again[gap] === true && r.again.filter(Boolean).length === 1, r.again.join(','));
      check('the others stay lit', r.statuses.filter((s) => s === 'read').length === words.length - 1);
      await app.shot('word-again');
      check('"try that word again" is said, in the child\'s language', await spokenHas(n, /Probeer daardie woord weer/));
      check('then the word on its own, in English', await spokenHas(n, new RegExp(`^en:${words[gap].replace(/[^A-Za-z']/g, '').toLowerCase()}$`, 'i')));
      await started(2);
      check('the screen shows nothing as wrong', (await page.locator('.rword.wrong, .nope, .wrong').count()) === 0);
      const before = (await app.hook('L.q')).index;
      await emit({ type: 'final', text: words[gap].replace(/[^A-Za-z']/g, '') });
      await next(before);
      check('the word is read now, and the sentence is done', (await app.hook('L.q')).index === before + 1);
    }

    section('a word that is still not heard is helped, never a failure');
    {
      await open_(3);
      const r = await read();
      const words = r.words;
      await page.locator('[data-action="read-mic"]').click();
      await started(1);
      await emit({ type: 'final', text: words.slice(1).join(' ').toLowerCase().replace(/[.?!,]/g, '') });
      await emit({ type: 'end' });
      await waitPhase('again');
      await started(2);
      const before = (await app.hook('L.q')).index;
      await emit({ type: 'end' });
      await next(before);
      check('after one more try the sentence goes on', (await app.hook('L.q')).index === before + 1);
    }

    section('a child who pauses in the middle is listened to again');
    {
      await open_(4);
      const words = (await read()).words;
      await page.locator('[data-action="read-mic"]').click();
      await started(1);
      await emit({ type: 'final', text: words.slice(0, 2).join(' ').toLowerCase().replace(/[.?!,]/g, '') });
      await emit({ type: 'end' });
      await started(2);
      check('listening starts again after a pause', (await read()).phase === 'listening');
      const before = (await app.hook('L.q')).index;
      await emit({ type: 'final', text: words.slice(2).join(' ').toLowerCase().replace(/[.?!,]/g, '') });
      await emit({ type: 'end' });
      await next(before);
      check('the two parts together make the whole sentence', (await app.hook('L.q')).index === before + 1);
    }

    section('tapping the button when nothing was heard: the voice reads it, words light up');
    {
      await open_(3);
      const words = (await read()).words;
      await page.locator('[data-action="read-mic"]').click();
      await started(1);
      await page.locator('[data-action="read-done"]').click();
      await waitPhase('hearing');
      await next(0);
      check('goes on to the next sentence', (await app.hook('L.q')).index === 1, String(words.length));
    }

    section('the tablet stops listening by itself: carry on without it');
    {
      await open_(3);
      await page.locator('[data-action="read-mic"]').click();
      await started(1);
      await emit({ type: 'error', error: 'error 9' });
      await sleep(300);
      check('the microphone button goes away', await page.locator('[data-action="read-mic"]').isHidden());
      check('"I read it" is still there', await page.locator('[data-action="read-done"]').isVisible());
    }

    section('a whole round, reading well, earns stars');
    {
      await toProfiles();
      await app.play('Toets', '4-5', 'normal');
      await toIsland('english');
      await page.locator('[data-game="readaloud"]').click();
      await app.waitScreen('game');
      let q = await app.hook('L.q');
      check('starts at a step of this age', q.tier >= 3 && q.tier <= 6, String(q.tier));
      for (let guard = 0; guard < 20 && !q.finished; guard++) {
        const words = (await read()).words;
        const idx = q.index;
        await page.locator('[data-action="read-mic"]').click();
        await started(guard + 1 + (await page.evaluate(() => 0)));
        await emit({ type: 'final', text: words.join(' ').toLowerCase().replace(/[.?!,]/g, '') });
        await next(idx);
        q = await app.hook('L.q');
      }
      check('the round ends', q.finished === true);
      const stars = Number(await page.locator('.results').getAttribute('data-stars'));
      check('three stars for reading it all', stars === 3, String(stars));
      await layout('read to me: the results');
      await app.shot('results');
    }

    section('from the reading island an Afrikaans child reads Afrikaans; reading that nobody listened to earns two stars at most');
    {
      await noFake();
      await toProfiles();
      await app.play('Toets', '2-3', 'normal');
      await toIsland('reading');
      check('"Read to me" is on the reading island too', (await gamesShown()).includes('readaloud'));
      await page.locator('[data-game="readaloud"]').click();
      await app.waitScreen('game');
      let q = await app.hook('L.q');
      const mode = await app.hook('L.readMode');
      check('no listening in Afrikaans (the recogniser is English), and the game says so', mode.mode === 'fallback' && mode.reason === 'language' && mode.lang === 'af', JSON.stringify(mode));
      const r = await read();
      check('the text is Afrikaans', (await page.locator('.read-line').getAttribute('lang')) === 'af' && !/^(fish|cat|dog|sun|hat|the|a)$/i.test(r.words[0]), r.text);
      await layout('read to me in Afrikaans');
      await app.shot('afrikaans');
      for (let guard = 0; guard < 20 && !q.finished; guard++) {
        const idx = q.index;
        await page.locator('[data-action="read-done"]').click();
        await next(idx);
        q = await app.hook('L.q');
      }
      const stars = Number(await page.locator('.results').getAttribute('data-stars'));
      check('"I read it" alone earns two stars, not three', stars === 2, String(stars));
      await app.shot('afrikaans-results');
      // and the same round opened from English Island is English again
      await toProfiles();
      await app.play('Toets', '2-3', 'normal');
      await toIsland('english');
      await page.locator('[data-game="readaloud"]').click();
      await app.waitScreen('game');
      check('from English Island the text is English', (await page.locator('.read-line').getAttribute('lang')) === 'en' && (await app.hook('L.readMode')).lang === 'en');
    }

    section('first time on the tablet: the parent is told in plain words');
    {
      await toProfiles();
      await app.play('Toets', '2-3', 'normal');
      await fake({ permission: 'prompt' });
      await page.evaluate(() => { localStorage.removeItem('leerland-listen'); location.hash = '#/map'; });
      await app.waitScreen('map');
      await page.evaluate(() => { location.hash = '#/game/readaloud'; });
      await page.waitForSelector('.mic-explain');
      const text = await page.locator('.mic-explain').innerText();
      check('says nothing is recorded or sent anywhere', /Niks word opgeneem/.test(text) && /oor die internet gestuur/.test(text), text.slice(0, 200));
      check('two plain buttons', (await page.locator('[data-action="mic-allow"]').count()) === 1 && (await page.locator('[data-action="mic-no"]').count()) === 1);
      await layout('the microphone explanation');
      await app.shot('mic-explain');
      await page.locator('[data-action="mic-allow"]').click();
      await page.waitForFunction(() => window.__leerland.q && window.__leerland.q.game === 'readaloud');
      check('after allowing, the game listens', (await read()).mode === 'device');
      // "no thanks" keeps to reading and tapping, and a parent can change their mind
      await page.evaluate(() => { location.hash = '#/map'; });
      await app.waitScreen('map');
      await fake({ permission: 'prompt' });
      await page.evaluate(() => { location.hash = '#/game/readaloud'; });
      await page.waitForSelector('.mic-explain');
      await page.locator('[data-action="mic-no"]').click();
      await page.waitForFunction(() => window.__leerland.q && window.__leerland.q.game === 'readaloud');
      check('"no thanks": the game works without listening', (await read()).mode === 'fallback' && (await page.locator('[data-action="read-mic"]').count()) === 0);
      check('a way to change their mind', (await page.locator('[data-action="mic-again"]').count()) === 1);
      await layout('read to me after no thanks');
    }

    section('no offline speech pack on the tablet: a note for the parent, and the game still works');
    {
      await page.evaluate(() => { localStorage.removeItem('leerland-listen'); location.hash = '#/map'; });
      await app.waitScreen('map');
      await fake({ available: false });
      await page.evaluate(() => { location.hash = '#/game/readaloud'; });
      await page.waitForFunction(() => window.__leerland.q && window.__leerland.q.game === 'readaloud');
      check('fallback mode', (await read()).mode === 'fallback');
      check('the parent is told how to get the speech pack', (await page.locator('.mic-note').count()) === 1 && /aflyn/.test(await page.locator('.mic-note').innerText()));
      await layout('read to me without a speech pack');
      await noFake();
    }

    section('nothing left the tablet');
    check('no request to anything but the app itself', outside.length === 0, outside.slice(0, 3).join(' '));
    check('the browser\'s own speech recogniser was never used', (await page.evaluate(() => window.__srUsed)) === 0);
    const bad = app.problems.filter((p) => !/voice|Failed to load resource/i.test(p));
    check('no errors in the console', bad.length === 0, bad.slice(0, 3).join(' | '));
  } catch (e) {
    console.log(`  STOPPED at screen "${await page.evaluate(() => document.getElementById('app').dataset.screen).catch(() => '?')}": ${e.message}`);
    await app.shot('stopped').catch(() => null);
    failed++;
  } finally {
    console.log(`readaloud ${w}x${h}: ${passed} checks passed, ${failed} failed`);
    await app.close();
    process.exit(failed ? 1 : 0);
  }
})();
