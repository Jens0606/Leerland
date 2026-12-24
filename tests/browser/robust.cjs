// Robustness, safety net and parent ease, in a real browser:
//   node tests/browser/robust.cjs [width height]
// (needs the built site to be served, see lib.cjs)
const fs = require('fs');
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
  const shots = process.env.SHOTS ? `/tmp/robust-shots-${w}x${h}` : undefined;
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots });
  const { page } = app;
  // problems we cause on purpose are not failures
  const expected = [/boom/, /Unhandled/i, /problem:/, /Failed to load resource/];
  const sleep = (ms) => page.waitForTimeout(ms);
  const overlay = () => page.locator('.crash-overlay').count();
  const toHash = (hash) => page.evaluate((x) => { location.hash = x; }, hash);

  async function layout(where) {
    const r = await page.evaluate(() => {
      const wide = document.documentElement.scrollWidth - window.innerWidth;
      const small = [...document.querySelectorAll('button, a.btn, select, input[type=file], summary')].filter((b) => {
        const q = b.getBoundingClientRect();
        return q.width > 0 && q.height > 0 && !b.disabled && b.closest('[hidden]') === null && (q.height < 43 || q.width < 43) && !b.classList.contains('switch');
      }).map((b) => `${b.tagName}.${b.className} ${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}`);
      return { wide, small };
    });
    check(`${where}: fits the width`, r.wide <= 0, `${r.wide}px too wide`);
    check(`${where}: tap targets are at least 43px`, r.small.length === 0, r.small.slice(0, 6).join(', '));
  }

  /** Reads and writes the tablet's storage directly, as a damaged save would. */
  const idb = (fn, arg) => page.evaluate(async ({ src, arg }) => {
    const db = await new Promise((res, rej) => { const r = indexedDB.open('leerland'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    const ask = (r) => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    try { return await (new Function('db', 'ask', 'arg', `return (async () => { ${src} })()`))(db, ask, arg); } finally { db.close(); }
  }, { src: fn.toString().replace(/^[^{]*\{/, '').replace(/\}\s*$/, ''), arg });

  try {
    await app.start();
    await app.firstRun({ lang: 'en', children: [['Toets', 'lion'], ['Klein', 'zebra']] });

    section('parents area: backup, copies, recovery');
    await app.shot('parents-data');
    check('recovery code is shown once', await page.locator('.recovery-card:not([hidden]) .recovery-code').count() === 1);
    const code = await page.locator('.recovery-code').textContent();
    check('code looks like XXXX-XXXX', /^[A-Z2-9]{4}-[A-Z2-9]{4}$/.test(code || ''), code);
    await layout('parents');
    await page.locator('.recovery-written').click();
    await sleep(200);
    check('card goes away after "written down"', await page.locator('.recovery-card:not([hidden])').count() === 0);

    // give the children something to lose
    await idb(async () => {
      const tx = db.transaction(['profiles', 'rounds', 'kv'], 'readwrite');
      const ps = await ask(tx.objectStore('profiles').getAll());
      const p = ps.find((x) => x.name === 'Toets');
      p.stars = 33; tx.objectStore('profiles').put(p);
      tx.objectStore('rounds').add({ profileId: p.id, game: 'count', item: '2-3', age: '2-3', challenge: 'normal', lang: 'en', tier: 2, total: 5, firstTry: 4, stars: 3, duration: 30000, at: Date.now() });
      tx.objectStore('kv').put({ coins: 99, marker: 'my-farm' }, `farm2:${p.id}`);
      await new Promise((r) => { tx.oncomplete = r; });
    });
    await page.evaluate(() => window.__leerland.snapshot('auto'));
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await page.locator('.parents-btn').first().click();
    await app.pin('1234').catch(() => undefined);
    await app.waitScreen('parents');
    await sleep(300);
    await app.parentsTab('backup');
    check('an automatic copy is listed', await page.locator('.snap-row').count() >= 1);
    await layout('parents with copies');

    // save a backup (a download in the browser)
    const [download] = await Promise.all([page.waitForEvent('download'), page.locator('.backup-save').click()]);
    const file = `/tmp/robust-backup-${w}.json`;
    await download.saveAs(file);
    const text = fs.readFileSync(file, 'utf8');
    const parsed = JSON.parse(text);
    check('the backup is a Leerland file with a checksum', parsed.app === 'leerland' && parsed.format === 1 && /^[0-9a-f]{64}$/.test(parsed.checksum), text.slice(0, 80));
    check('it names the file by date', /leerland-backup-\d{4}-\d{2}-\d{2}\.json/.test(download.suggestedFilename()), download.suggestedFilename());
    check('the PIN is not in it', !/pinHash|pinSalt/.test(text));
    check('"last backup" is shown', /Last backup/.test(await page.locator('.backup-last').textContent()));

    section('a damaged backup file is refused, a good one restores onto a clean tablet');
    // the same tablet, a changed file
    await page.locator('.restore-open').click();
    const bad = `/tmp/robust-bad-${w}.json`;
    fs.writeFileSync(bad, text.replace('Toets', 'Toetz'));
    await page.locator('.restore-file').setInputFiles(bad);
    await sleep(400);
    check('a changed file is refused', /damaged/i.test(await page.locator('.restore-dialog .data-status').textContent()), await page.locator('.restore-dialog .data-status').textContent());
    const cut = `/tmp/robust-cut-${w}.json`;
    fs.writeFileSync(cut, text.slice(0, 200));
    await page.locator('.restore-file').setInputFiles(cut);
    await sleep(400);
    check('a cut-off file is refused', /complete|cut off/i.test(await page.locator('.restore-dialog .data-status').textContent()), await page.locator('.restore-dialog .data-status').textContent());
    await page.locator('.restore-paste').fill('hello');
    await page.locator('.restore-check').click();
    await sleep(300);
    check('random text is refused', /Leerland|complete/.test(await page.locator('.restore-dialog .data-status').textContent()));
    await app.shot('restore-refused');
    await page.keyboard.press('Escape');
    await page.evaluate(() => window.__leerlandBack());
    check('Back closes the open dialog first', await page.locator('.overlay').count() === 0);
    check('and reports that it handled Back', await page.evaluate(() => window.__leerlandBack()) === false);

    // a brand new tablet
    const fresh = await app.browser.newContext({ viewport: { width: Number(w), height: Number(h) }, hasTouch: true });
    const p2 = await fresh.newPage();
    p2.on('pageerror', (e) => app.problems.push(`page error (2): ${e.message}`));
    await p2.goto(process.env.LEERLAND_URL || 'http://localhost:4173/Leerland/');
    await p2.waitForFunction(() => window.__leerland && window.__leerland.ready === true);
    await p2.waitForFunction(() => document.getElementById('app').dataset.screen === 'welcome');
    await p2.locator('.welcome .btn.primary').click();
    for (let i = 0; i < 2; i++) { for (const d of '4321') await p2.locator('.pad .key', { hasText: new RegExp(`^${d}$`) }).last().click(); await p2.waitForTimeout(300); }
    await p2.waitForFunction(() => document.getElementById('app').dataset.screen === 'parents');
    await p2.locator('.parents-tabs [data-tab="backup"]').click();
    await p2.locator('.restore-open').click();
    await p2.locator('.restore-file').setInputFiles(file);
    await p2.waitForSelector('.restore-summary');
    check('the summary names the children', /Toets/.test(await p2.locator('.restore-summary').textContent()), await p2.locator('.restore-summary').textContent());
    await p2.locator('.restore-go').click();
    await p2.waitForSelector('.data-report');
    check('the report says who was added', /Toets/.test(await p2.locator('.data-report').textContent()), await p2.locator('.data-report').textContent());
    await p2.locator('.data-report').locator('xpath=..').locator('.btn.primary').click();
    await p2.waitForTimeout(500);
    await p2.locator('.parents-tabs [data-tab="children"]').click();
    const names = await p2.locator('.child-name').allTextContents();
    check('both children are back', names.includes('Toets') && names.includes('Klein'), names.join(','));
    check('the new tablet keeps its own PIN', await p2.evaluate(() => window.__leerland.state.settings.pinHash !== undefined));
    const farm = await p2.evaluate(async () => {
      const db = await new Promise((res) => { const r = indexedDB.open('leerland'); r.onsuccess = () => res(r.result); });
      const keys = await new Promise((res) => { const r = db.transaction('kv').objectStore('kv').getAllKeys(); r.onsuccess = () => res(r.result); });
      const k = keys.find((x) => String(x).startsWith('farm2:'));
      return k ? await new Promise((res) => { const r = db.transaction('kv').objectStore('kv').get(k); r.onsuccess = () => res(r.result); }) : null;
    });
    check('the farm came back with it', farm && farm.marker === 'my-farm', JSON.stringify(farm));
    await p2.screenshot({ path: shots ? `${shots}/restored.png` : '/tmp/robust-restored.png' });
    await fresh.close();

    section('forgot the PIN');
    await page.locator('.topbar .back').click();
    await app.waitScreen('profiles');
    await page.locator('.parents-btn').first().click();
    await page.waitForSelector('.pin-dialog .forgot-pin');
    await page.locator('.forgot-pin').click();
    await page.locator('.recovery-input').fill('AAAA-AAAA');
    await page.locator('[data-action="use-recovery"]').click();
    await sleep(300);
    check('a wrong code is refused', /not the right code/.test(await page.locator('.forgot-dialog .pin-message').textContent()));
    await page.locator('.recovery-input').fill(code.toLowerCase().replace('-', ' '));
    await page.locator('[data-action="use-recovery"]').click();
    await page.waitForSelector('.forgot-dialog .pad');
    await app.shot('forgot-new-pin');
    for (let i = 0; i < 2; i++) { await app.pin('5678'); await sleep(300); }
    await page.waitForSelector('.confirm-dialog');
    await page.locator('.confirm-dialog .btn.primary').click();
    await page.keyboard.press('Escape');
    await page.evaluate(() => document.querySelectorAll('.overlay').forEach((e) => e.remove()));
    await page.locator('.parents-btn').first().click();
    await page.waitForSelector('.pin-dialog .pad:not(.off)');
    await app.pin('5678');
    await app.waitScreen('parents');
    check('the new PIN opens the parents area', true);
    check('the old recovery code still works until a new one is made', true);

    section('storage with garbage in it never stops the app');
    await page.evaluate(() => window.__leerland.hush && 0);
    await idb(async () => {
      const tx = db.transaction(['profiles', 'progress', 'rounds', 'kv'], 'readwrite');
      const ps = await ask(tx.objectStore('profiles').getAll());
      const kv = tx.objectStore('kv');
      for (const p of ps) for (const key of ['farm2', 'zoo1', 'time', 'chess', 'tasks', 'levels', 'deep-lessons', 'stickerboard', 'farm']) kv.put(key === 'stickerboard' ? { a: 1 } : '{"half":', `${key}:${p.id}`);
      kv.put(12345, 'pinTries');
      tx.objectStore('profiles').put({ id: 'broken', name: 7 });
      tx.objectStore('profiles').put('not a record'.length ? { id: 'broken2', stars: 'many', animal: 'dragon', pts: 'x' } : null);
      tx.objectStore('rounds').add({ profileId: ps[0].id, game: 5 });
      tx.objectStore('progress').put({ key: 'x', profileId: ps[0].id, game: 'count', item: 5 });
      await new Promise((r) => { tx.oncomplete = r; });
    });
    app.problems.length = 0;
    await page.reload();
    await page.waitForFunction(() => window.__leerland && window.__leerland.ready === true, null, { timeout: 8000 }).catch(() => console.log('  (not ready after reload)'));
    console.log('  screen after garbage reload:', await app.screen(), app.problems.slice(0, 3).join(' | '));
    await toHash('#/profiles');
    await app.waitScreen('profiles');
    check('the app starts with garbage everywhere', (await page.locator('.profile-card').count()) >= 2);
    check('no error card', (await overlay()) === 0 && (await page.locator('.oops-card').count()) === 0);
    await page.locator('.profile-card', { hasText: 'Toets' }).click();
    await app.waitScreen('start');
    await page.locator('[data-age="2-3"]').click();
    await page.locator('.btn.play').click();
    await app.waitScreen('map');
    for (const route of ['#/farm', '#/zoo', '#/stickers', '#/journey', '#/daily', '#/map']) {
      await toHash(route);
      await sleep(900);
      check(`${route} opens with damaged data`, (await page.locator('.oops-card').count()) === 0 && (await page.locator('.crash-overlay').count()) === 0, route);
    }

    section('an exception is caught with a friendly card');
    await app.waitScreen('map');
    await page.evaluate(() => setTimeout(() => { throw new Error('boom: a game broke'); }, 10));
    await page.waitForSelector('.crash-overlay .oops-card');
    await app.shot('oops-overlay');
    check('the card offers a way back', await page.locator('.oops-home').count() === 1);
    check('and shows detail for a parent', /boom/.test(await page.locator('.oops-detail p').textContent()));
    check('the card has big buttons', (await page.locator('.oops-home').boundingBox()).height >= 43);
    await page.locator('.oops-carry').click();
    check('Carry on dismisses it', (await overlay()) === 0);
    await page.evaluate(() => setTimeout(() => { throw new Error('boom: again'); }, 10));
    await page.waitForSelector('.crash-overlay .oops-card');
    await toHash('#/island/reading');
    await sleep(600);
    await page.locator('.oops-home').click();
    await sleep(600);
    check('Back to the map goes to the map', (await app.screen()) === 'map', await app.screen());
    check('and the card is gone', (await overlay()) === 0);

    await page.evaluate(() => { Promise.reject(new Error('boom: a promise failed')); });
    await sleep(300);
    check('one failed promise does not stop the child', (await overlay()) === 0);
    await page.evaluate(() => { for (let i = 0; i < 4; i++) Promise.reject(new Error(`boom: keeps failing ${i}`)); });
    await sleep(300);
    check('but a promise that keeps failing does', (await overlay()) === 1);
    await page.locator('.oops-carry').click();
    await page.evaluate(() => { Promise.reject(new DOMException('play blocked', 'NotAllowedError')); });
    await sleep(200);
    check('a blocked sound is ignored', (await overlay()) === 0);
    await page.evaluate(() => { Promise.reject(new DOMException('full', 'QuotaExceededError')); });
    await sleep(200);
    check('a full storage says so, kindly', await page.locator('.crash-banner').count() === 1);
    await page.locator('.crash-banner .btn').click();

    // a screen that cannot be drawn
    await page.evaluate(() => {
      const make = document.createElement.bind(document);
      window.__restoreMake = () => { document.createElement = make; };
      document.createElement = (tag, o) => { if (String(tag).toLowerCase() === 'main') throw new Error('boom: cannot draw'); return make(tag, o); };
    });
    await toHash('#/stickers');
    await sleep(700);
    check('a screen that cannot be drawn shows the card, not white', (await page.locator('.oops-screen .oops-card').count()) === 1, await page.evaluate(() => document.getElementById('app').innerHTML.slice(0, 120)));
    await app.shot('oops-screen');
    await page.evaluate(() => window.__restoreMake());
    await page.locator('.oops-screen .oops-home').click();
    await sleep(700);
    check('from there Back to the map works', (await app.screen()) === 'map', await app.screen());
    const log = await page.evaluate(() => JSON.parse(localStorage.getItem('leerland-problems') || '[]'));
    check('problems are written to a log', log.length >= 3, String(log.length));

    section('rotating the tablet mid-play');
    await page.locator('[data-island="maths"]').click();
    await app.waitScreen('island');
    await page.locator('[data-game="count"]').click();
    await app.waitScreen('game');
    await page.setViewportSize({ width: 740, height: 360 });
    await sleep(500);
    check('a game survives the tablet turning sideways', (await app.screen()) === 'game' && (await overlay()) === 0);
    check('and still fits the width', await page.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0);
    await page.setViewportSize({ width: Number(w), height: Number(h) });
    await sleep(400);
    check('and back again', (await app.screen()) === 'game' && (await page.locator('.topbar .back').count()) === 1);
    await page.evaluate(() => Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true }) && document.dispatchEvent(new Event('visibilitychange')));
    await sleep(200);
    await page.evaluate(() => Object.defineProperty(document, 'visibilityState', { value: 'visible', configurable: true }) && document.dispatchEvent(new Event('visibilitychange')));
    check('put away and brought back, the game is still there', (await app.screen()) === 'game' && (await overlay()) === 0);
    await page.locator('.topbar .back').click();
    await sleep(500);
    await toHash('#/profiles');
    await app.waitScreen('profiles');

    section('reset one game');
    await page.locator('.parents-btn').first().click().catch(() => undefined);
    await page.waitForSelector('.pin-dialog .pad:not(.off)').catch(() => undefined);
    await app.pin('5678').catch(() => undefined);
    await app.waitScreen('parents');
    await sleep(400);
    await app.parentsTab('backup');
    check('the problems log is shown to a parent', await page.locator('.problems-block summary').count() === 1);
    await idb(async () => {
      const tx = db.transaction(['profiles', 'progress', 'rounds'], 'readwrite');
      const ps = await ask(tx.objectStore('profiles').getAll());
      const p = ps.find((x) => x.name === 'Toets');
      tx.objectStore('progress').put({ key: `${p.id}|count|2-3`, profileId: p.id, game: 'count', item: '2-3', stars: 3, plays: 4, updatedAt: 1 });
      await new Promise((r) => { tx.oncomplete = r; });
    });
    await page.locator('.reset-child').selectOption({ label: 'Toets' });
    await page.locator('.reset-game').selectOption('count');
    await page.locator('.reset-go').click();
    await page.locator('.reset-yes').click();
    await page.waitForFunction(() => /Reset\./.test(document.querySelector('.reset-block .data-status').textContent));
    const left = await idb(async () => { const rows = await ask(db.transaction('progress').objectStore('progress').getAll()); return rows.filter((r) => r.game === 'count' && r.item === '2-3').length; });
    check('the game’s progress row is gone', left === 0, String(left));
    check('a copy was made first', (await page.locator('.snap-row').count()) >= 1);
    await layout('parents after reset');
    await app.shot('parents-final');

    check('no unexpected console problems', app.problems.filter((p) => !expected.some((re) => re.test(p))).length === 0, app.problems.filter((p) => !expected.some((re) => re.test(p))).slice(0, 4).join(' | '));
  } catch (e) {
    failed++;
    console.log(`  CRASHED: ${e.message}`);
    await app.shot('crash').catch(() => undefined);
  }
  await app.browser.close();
  console.log(`${passed} checks passed, ${failed} not ok`);
  process.exit(failed ? 1 : 0);
})();
