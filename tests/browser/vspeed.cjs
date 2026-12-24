// Checks the voice speed in a real browser:  node tests/browser/vspeed.cjs [width height]
// (needs the built site to be served, see lib.cjs, and the voice clips, which may be the stand-in voice)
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
  const shots = process.env.SHOTS ? `build/shots/vspeed-${w}x${h}` : undefined;
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots });
  const { page } = app;
  const { toProfiles } = kit(app, check);
  const sleep = (ms) => page.waitForTimeout(ms);
  const speed = () => app.hook('L.voiceSpeed()');
  const last = () => app.hook('({ speed: L.voiceLast.speed, rec: L.voiceLast.recordedMs, played: L.voiceLast.playedMs })');
  const playedCount = () => app.hook('L.played.length');
  /** rising zero crossings per second of the middle half of a clip (a measure of pitch for the stand-in's tones) */
  const pitch = (which) => app.hook(`(() => { const b = L.voiceLast.${which}; const x = b.getChannelData(0); const a = Math.floor(x.length * 0.25), e = Math.floor(x.length * 0.75); let n = 0; for (let i = a + 1; i < e; i++) if (x[i - 1] < 0 && x[i] >= 0) n++; return n / ((e - a) / b.sampleRate); })()`);
  const fits = async (where) => {
    const r = await page.evaluate(() => ({ wide: document.documentElement.scrollWidth - innerWidth, small: [...document.querySelectorAll('.voice-speed button')].filter((b) => { const q = b.getBoundingClientRect(); return q.width > 0 && (q.width < 40 || q.height < 40); }).length }));
    check(`${where}: nothing sticks out sideways`, r.wide <= 0, String(r.wide));
    check(`${where}: speed buttons are not tiny`, r.small === 0);
  };
  /** taps the sample button and waits until a clip really played; returns what it was like */
  async function sample(where) {
    const n = await playedCount();
    await page.locator('.edit-dialog .voice-sample, .parents .voice-sample').last().click();
    await page.waitForFunction((from) => window.__leerland.played.length > from, n, { timeout: 8000 });
    return last();
  }
  async function pickSpeed(s) {
    await page.locator(`.edit-dialog [data-speed="${s}"]`).click();
  }
  async function editChild(name) {
    await app.parentsTab('children');
    await page.locator('.child-row', { hasText: name }).locator('[data-action="edit"]').click();
    await page.waitForSelector('.edit-dialog .voice-speeds');
  }
  const saveEdit = async () => {
    await page.locator('.edit-dialog .btn.primary').click();
    await page.waitForSelector('.edit-dialog', { state: 'detached' });
  };

  try {
    await app.start({ maps: true });
    await page.evaluate(() => { localStorage.removeItem('leerland-unlock-all'); });
    await app.firstRun({ lang: 'en', children: [['Toets', 'lion'], ['Klein', 'zebra']] });

    section('the parents\' area');
    await app.parentsTab('sound');
    const six = await page.locator('.parents .voice-speeds [data-speed]').evaluateAll((b) => b.map((x) => x.dataset.speed));
    check('the global setting offers the six speeds', six.join(',') === '0.5,0.75,1,1.25,1.5,2', six.join(','));
    check('with no child playing the speed is 1 by default', (await speed()) === 1);
    await page.locator('.parents [data-speed="1.5"]').click();
    await sleep(200);
    check('choosing 1.5 as the global speed changes the speed in use', (await speed()) === 1.5, String(await speed()));
    let s = await sample('global');
    check('the sample plays at 1.5 and is shorter than the clip', s.speed === 1.5 && Math.abs(s.played - s.rec / 1.5) < s.rec * 0.05, JSON.stringify(s));
    await page.locator('.parents [data-speed="1"]').click();
    await sleep(200);

    await editChild('Toets');
    await app.shot('edit-toets');
    await fits('editor');
    check('the editor offers the six speeds', (await page.locator('.edit-dialog [data-speed]').count()) === 6);
    check('a new child of the middle band starts at 1', (await page.locator('.edit-dialog [data-speed].on').getAttribute('data-speed')) === '1');
    await pickSpeed(0.5);
    s = await sample('0.5');
    check('the sample plays at 0.5: twice as long', s.speed === 0.5 && Math.abs(s.played - s.rec * 2) < s.rec * 0.05, JSON.stringify(s));
    const hzRec = await pitch('recorded'), hzNow = await pitch('buffer');
    check('the pitch stays the same at 0.5', Math.abs(hzNow - hzRec) / hzRec < 0.04, `${hzRec} -> ${hzNow}`);
    await saveEdit();
    await editChild('Klein');
    await pickSpeed(2);
    s = await sample('2');
    check('the sample plays at 2: half as long', s.speed === 2 && Math.abs(s.played - s.rec / 2) < s.rec * 0.05, JSON.stringify(s));
    const hz2 = await pitch('buffer');
    check('the pitch stays the same at 2', Math.abs(hz2 - (await pitch('recorded'))) / hz2 < 0.04, String(hz2));
    await saveEdit();
    const saved = await app.hook('Object.fromEntries(L.state.profiles.map((p) => [p.name, p.voiceSpeed]))');
    check('each child has their own speed stored on the profile', saved.Toets === 0.5 && saved.Klein === 2, JSON.stringify(saved));
    await app.shot('parents');

    section('a child uses their own speed');
    await toProfiles();
    await page.locator('.profile-card', { hasText: 'Toets' }).click();
    await app.waitScreen('start');
    check('Toets talks at 0.5', (await speed()) === 0.5, String(await speed()));
    await page.locator('[data-age="4-5"]').click();
    await page.locator('.btn.play').click();
    await app.waitScreen('map');
    await page.locator('[data-island="biology"]').click();
    await app.waitScreen('island');
    await page.locator('[data-game="deep-body"]').click();
    await app.waitScreen('game');
    await page.waitForSelector('.level-node');

    async function readLesson(expected) {
      await page.locator('.map-play').click();
      await page.waitForFunction(() => window.__leerland.lesson);
      check(`the speed in use is ${expected}`, (await speed()) === expected);
      const n = await playedCount();
      const t0 = Date.now();
      await page.locator('[data-action="read"]').click();
      await page.waitForFunction((from) => window.__leerland.played.length > from, n, { timeout: 8000 });
      const l = await last();
      check(`the lesson page is read at ${expected}`, l.speed === expected && Math.abs(l.played - l.rec / expected) < l.rec * 0.05, JSON.stringify(l));
      await page.waitForFunction(() => window.__leerland.speaking(), undefined, { timeout: 4000 }).catch(() => undefined);
      await page.waitForFunction(() => !window.__leerland.speaking(), undefined, { timeout: l.played + 5000 });
      const took = Date.now() - t0;
      check(`the reading ends when the slowed clip ends (${l.played} ms), not before or long after`, took >= l.played * 0.8 && took < l.played + 2500, `${took} ms`);
      await app.shot(`lesson-${expected}`);
      await page.locator('[data-action="skip"], [data-action="close"]').first().click();
      await page.waitForFunction(() => !window.__leerland.lesson);
    }
    await readLesson(0.5);

    section('another child, another speed');
    await toProfiles();
    await page.locator('.profile-card', { hasText: 'Klein' }).click();
    await app.waitScreen('start');
    check('Klein talks at 2', (await speed()) === 2, String(await speed()));
    await page.locator('[data-age="4-5"]').click();
    await page.locator('.btn.play').click();
    await app.waitScreen('map');
    await page.locator('[data-island="biology"]').click();
    await app.waitScreen('island');
    await page.locator('[data-game="deep-body"]').click();
    await app.waitScreen('game');
    await page.waitForSelector('.level-node');
    await readLesson(2);

    check('no errors in the console', app.problems.filter((p) => !/clip|voice/i.test(p)).length === 0, app.problems.slice(0, 3).join(' | '));
  } catch (e) {
    failed++;
    console.log('  CRASH:', e.message);
  }
  console.log(`${passed} ok, ${failed} not ok`);
  await app.browser.close();
  process.exit(failed ? 1 : 0);
})();
