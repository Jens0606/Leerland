// "Record your own voice" in the parents' area, in a real browser with a microphone that plays a file:
//   node tests/browser/own-voice.cjs [width height]
// (needs the built site to be served, see lib.cjs)
const fs = require('fs');
const os = require('os');
const path = require('path');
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

/** What the microphone hears: a second of a quiet room, half a second of a 300 Hz hum, and the room again. */
function micFile() {
  const rate = 48000;
  const n = rate * 3;
  const b = Buffer.alloc(44 + n * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(rate, 24); b.writeUInt32LE(rate * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) {
    const t = i / rate;
    const v = (Math.random() - 0.5) * 0.0015 + (t > 1 && t < 1.5 ? 0.2 * Math.sin(2 * Math.PI * 300 * t) : 0);
    b.writeInt16LE(Math.round(v * 32767), 44 + i * 2);
  }
  const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'mic-')), 'mic.wav');
  fs.writeFileSync(file, b);
  return file;
}

(async () => {
  const shots = process.env.SHOTS ? `build/shots/own-voice-${w}x${h}` : undefined;
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots,
    args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', `--use-file-for-fake-audio-capture=${micFile()}`] });
  const { page } = app;
  const line = () => page.locator('.own-line').innerText();
  const act = (a) => page.locator(`[data-action="${a}"]`);
  /** Taps Record and waits until the microphone is off again. */
  const recordOne = async () => {
    await act('own-record').click();
    await page.waitForFunction(() => document.querySelector('.own-rec.on'), null, { timeout: 5000 });
    await page.waitForFunction(() => !document.querySelector('.own-rec.on'), null, { timeout: 20000 });
  };
  const toVoice = async () => {
    await page.evaluate(() => { location.hash = '#/parents'; });
    await app.waitScreen('parents');
    if (await page.locator('.pin-card').count()) await app.pin('1234');
    await page.waitForSelector('.parents-tabs');
    await app.parentsTab('sound');
    await act('own-voice').click();
    await page.waitForSelector('.own-grid .own-tile');
  };
  async function layout(where) {
    const r = await page.evaluate(() => {
      const top = document.querySelector('.overlay') ?? document.querySelector('.own-voice');
      const small = [...top.querySelectorAll('.btn, summary')].filter((b) => {
        const q = b.getBoundingClientRect();
        return q.width > 0 && (q.width < 43.5 || q.height < 43.5);
      }).map((b) => `${b.className || b.tagName} ${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}`);
      const box = document.querySelector('.own-dialog');
      return { wide: document.documentElement.scrollWidth - innerWidth, small, inside: !box || box.scrollHeight <= box.clientHeight + 1,
        cut: [...top.querySelectorAll('.btn')].filter((b) => b.scrollWidth > b.clientWidth + 1).map((b) => b.textContent) };
    });
    check(`${where}: fits the width`, r.wide <= 0, `${r.wide}px`);
    check(`${where}: everything is big enough for a finger`, r.small.length === 0, r.small.join(' | '));
    check(`${where}: no word is cut off`, r.cut.length === 0, r.cut.join(' | '));
    check(`${where}: the recorder fits without scrolling`, r.inside);
  }
  const lastPlayed = () => page.evaluate(() => {
    const b = window.__leerland.voiceLast.recorded;
    if (!b) return null;
    // how much of it is the 300 Hz hum of the microphone file
    const d = b.getChannelData(0);
    let re = 0; let im = 0; let all = 0;
    for (let i = 0; i < d.length; i++) { const a = (2 * Math.PI * 300 * i) / b.sampleRate; re += d[i] * Math.cos(a); im += d[i] * Math.sin(a); all += d[i] * d[i]; }
    return { hum: (2 * (re * re + im * im)) / (d.length * all || 1), ms: Math.round(b.duration * 1000) };
  });

  try {
    await app.start();
    await app.firstRun({ lang: 'en', children: [['Toets', 'lion']] });

    section('it is behind the PIN');
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.waitScreen('profiles');
    await page.reload();
    await page.waitForFunction(() => window.__leerland && window.__leerland.ready === true);
    await page.evaluate(() => { location.hash = '#/voice'; });
    await app.waitScreen('parents');
    check('without the PIN there is no recorder', (await page.locator('.pin-card').count()) === 1 && (await page.locator('.own-grid').count()) === 0);
    await toVoice();

    section('the letters');
    check('the letter sounds come first', (await page.locator('.own-tile').count()) >= 20 && (await page.locator('[data-kind="sound"].on').count()) === 1);
    check('nothing is recorded yet, so there is nothing to save', await page.locator('.own-save').isDisabled());
    await layout('the letters');
    await app.shot('letters');
    for (const k of ['vowel', 'name', 'word']) {
      await page.locator(`.own-kinds [data-kind="${k}"]`).click();
      await layout(`the ${k} tiles`);
    }
    await page.locator('.own-langs [data-lang="af"]').click();
    check('Afrikaans has its own words', (await page.locator('.own-tile[data-file="kat"]').count()) + (await page.locator('.own-tile[data-file="by"]').count()) > 0);
    await layout('the Afrikaans words');
    await page.locator('.own-kinds [data-kind="sound"]').click();

    const letters = (await page.locator('.own-tile > span').allInnerTexts()).join(', ').split(', ').sort().join('');
    check('every letter has a tile, also one that shares its sound', letters === 'abcdefghijklmnopqrstuvwxyz', letters);
    section('recording a sound');
    await page.locator('.own-tile[data-file="sound-a"]').click();
    check('the recorder says what to say', /SOUND of a, as in/.test(await page.locator('.own-hint').innerText()), await page.locator('.own-hint').innerText());
    check('there is no own voice to play or delete yet', !(await act('own-hear').isVisible()) && !(await act('own-drop').isVisible()));
    await layout('the recorder');
    await app.shot('recorder');
    await act('own-record').click();
    await page.waitForFunction(() => /now/i.test(document.querySelector('.own-line').textContent), null, { timeout: 8000 });
    check('it says when to speak', true);
    await app.shot('listening');
    await page.waitForFunction(() => !document.querySelector('.own-rec.on'), null, { timeout: 20000 });
    check('it stops by itself, and keeps the sound', /Saved/.test(await line()), await line());
    await page.waitForTimeout(500);
    const heard = await lastPlayed();
    check('what is played back is what the microphone heard', heard && heard.hum > 0.7, JSON.stringify(heard));
    check('the quiet around it is cut off', heard && heard.ms > 350 && heard.ms < 900, JSON.stringify(heard));
    check('the microphone is off again', await page.evaluate(() => !document.querySelector('.own-meter') || document.querySelector('.own-meter').hidden));
    await layout('the recorder with a recording');
    await app.shot('recorded');
    await act('own-builtin').click();
    await page.waitForTimeout(500);
    const built = await lastPlayed();
    check('the built-in voice can still be heard, to compare', built && built.hum < 0.5, JSON.stringify(built));

    section('the next letter, and ending it by hand');
    await act('own-next').click();
    check('Next goes to the following letter', (await page.locator('.own-big').getAttribute('data-file')) === 'sound-b');
    await recordOne();
    check('that one is kept too', /Saved/.test(await line()), await line());
    await page.locator('.own-close').click();
    check('the tiles show what is recorded', (await page.locator('.own-tile.has').count()) === 2);
    await app.shot('tiles-with-ticks');

    section('the whole app uses it, also after a restart');
    await page.reload();
    await page.waitForFunction(() => window.__leerland && window.__leerland.ready === true);
    await page.locator('body').click({ position: { x: 3, y: 3 } });
    const key = await page.evaluate(async () => (await window.__leerland.ownRows()).af.find((r) => r.file === 'sound-a').keys[0]);
    await page.evaluate((k) => window.__leerland.say(`@af:${k}`), key);
    const after = await lastPlayed();
    check('a game that asks for the sound gets the parent’s voice', after && after.hum > 0.7, JSON.stringify(after));

    section('one file with everything');
    await toVoice();
    check('after a restart the screen goes on in the language of the last recording', (await page.locator('.own-langs [data-lang="af"].on').count()) === 1 && (await page.locator('.own-tile.has').count()) === 2);
    const [download] = await Promise.all([page.waitForEvent('download'), page.locator('.own-save').click()]);
    const file = path.join(os.tmpdir(), `own-voice-${process.pid}.zip`);
    await download.saveAs(file);
    check('the file has its name', download.suggestedFilename() === 'leerland-voice.zip', download.suggestedFilename());
    const listed = require('child_process').spawnSync('python3', ['-c', 'import sys,zipfile; z=zipfile.ZipFile(sys.argv[1]); assert z.testzip() is None; print(" ".join(z.namelist()))', file], { encoding: 'utf8' });
    check('any program can open it, and it holds the two sounds', listed.stdout.trim() === 'voice.json af/sound-a.wav af/sound-b.wav', listed.stdout + listed.stderr);
    check('the screen says it is saved', /Saved/.test(await page.locator('.own-voice .data-status').innerText()));
    await page.locator('.own-how summary').click();
    check('it says that GitHub is public', /public/.test(await page.locator('.own-how').innerText()));
    check('and leads to the right folder', (await act('own-github').getAttribute('href')) === 'https://github.com/Jens0606/Leerland/upload/main/voice-recordings');
    await layout('the steps for GitHub');
    await app.shot('github');

    section('deleting, and loading the file again');
    await page.locator('.own-tile[data-file="sound-a"]').click();
    await act('own-drop').click();
    await page.waitForFunction(() => /built-in voice is back/.test(document.querySelector('.own-line').textContent));
    await page.locator('.own-close').click();
    check('a deleted one is gone', (await page.locator('.own-tile.has').count()) === 1);
    await page.evaluate((k) => window.__leerland.say(`@af:${k}`), key);
    const back = await lastPlayed();
    check('and the built-in voice is back in the app', back && back.hum < 0.5, JSON.stringify(back));
    await page.locator('.own-other summary').click();
    await page.locator('.own-file').setInputFiles(file);
    await page.waitForFunction(() => /loaded: 1/.test(document.querySelector('.own-voice .data-status').textContent), null, { timeout: 8000 });
    check('the file brings it back', (await page.locator('.own-tile.has').count()) === 2);
    await page.locator('.own-file').setInputFiles({ name: 'photo.zip', mimeType: 'application/zip', buffer: Buffer.from('nonsense') });
    await page.waitForFunction(() => /not a file/.test(document.querySelector('.own-voice .data-status').textContent), null, { timeout: 8000 });
    check('a wrong file is refused', (await page.locator('.own-tile.has').count()) === 2);

    section('when it does not work');
    await page.locator('.own-tile[data-file="sound-d"]').click();
    await page.evaluate(() => {
      window.realMic = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
      navigator.mediaDevices.getUserMedia = () => Promise.reject(new DOMException('no', 'NotAllowedError'));
    });
    await act('own-record').click();
    await page.waitForFunction(() => /may not use the microphone/.test(document.querySelector('.own-line').textContent), null, { timeout: 8000 });
    check('no permission: it says where to give it', true);
    await layout('the recorder with a long message');
    await app.shot('denied');
    await page.evaluate(() => { navigator.mediaDevices.getUserMedia = async () => {
      // (a very soft room: a stream in which nothing at all happens is not something a real microphone gives)
      const c = (window.quietRoom = new AudioContext());
      await c.resume();
      const to = c.createMediaStreamDestination();
      const noise = c.createBuffer(1, c.sampleRate, c.sampleRate);
      noise.getChannelData(0).forEach((_, i, d) => { d[i] = (Math.random() - 0.5) * 0.002; });
      const src = c.createBufferSource();
      src.buffer = noise; src.loop = true; src.connect(to); src.start();
      return to.stream;
    }; });
    await act('own-record').click();
    await page.waitForFunction(() => /heard nothing/.test(document.querySelector('.own-line').textContent), null, { timeout: 15000 });
    check('silence is not kept', (await page.locator('.own-tile.has').count()) === 2);
    await page.evaluate(() => { navigator.mediaDevices.getUserMedia = async (o) => (window.lastStream = await window.realMic(o)); });
    await act('own-record').click();
    await page.waitForFunction(() => window.lastStream && document.querySelector('.own-rec.on'));
    await page.locator('.own-close').click();
    await page.waitForFunction(() => window.lastStream.getTracks().every((t) => t.readyState === 'ended'), null, { timeout: 5000 });
    check('closing in the middle switches the microphone off and keeps nothing', (await page.locator('.own-tile.has').count()) === 2 && (await page.locator('.own-dialog').count()) === 0);
    fs.rmSync(file, { force: true });
    check('no errors in the browser', app.problems.length === 0, app.problems.slice(0, 3).join(' | '));
  } catch (e) {
    failed++;
    console.log(`  the recorder said: ${await page.locator('.own-line').innerText().catch(() => '-')}`);
    console.log(`  STOPPED: ${e.stack.split('\n').slice(0, 6).join('\n')}`);
    await page.screenshot({ path: `${os.tmpdir()}/own-voice-stopped-${w}.png` }).catch(() => undefined);
  }
  await app.browser.close();
  console.log(`${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
