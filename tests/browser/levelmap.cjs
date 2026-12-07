// Checks the map of a hundred levels of an activity in a real browser:
//   node tests/browser/levelmap.cjs [width height]     (needs the built site to be served, see lib.cjs)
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
  const shots = process.env.SHOTS ? `build/shots/levelmap-${w}x${h}` : undefined;
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots });
  const { page } = app;
  const { toProfiles } = kit(app, check);
  try {
    await app.start({ maps: true });
    await page.evaluate(() => { localStorage.removeItem('leerland-unlock-all'); localStorage.setItem('leerland-lessons', 'off'); });
    await app.firstRun({ lang: 'en', children: [['Toets', 'lion']] });

    section('the start screen no longer asks for a difficulty');
    await toProfiles();
    await page.locator('.profile-card', { hasText: 'Toets' }).click();
    await app.waitScreen('start');
    check('no difficulty row', (await page.locator('[data-challenge]').count()) === 0);
    await page.locator('[data-age="6-8"]').click();
    await page.locator('.btn.play').click();
    await app.waitScreen('map');

    section('an activity opens on its map');
    await page.locator('[data-island="thinking"]').click();
    await app.waitScreen('island');
    await page.locator('[data-game="odd"]').click();
    await app.waitScreen('game');
    await page.waitForSelector('.level-node');
    const m = await page.evaluate(() => {
      const sc = document.querySelector('.level-scroll').getBoundingClientRect();
      const here = document.querySelector('.level-node.here').getBoundingClientRect();
      const nodes = [...document.querySelectorAll('.level-node')];
      return {
        count: nodes.length,
        prizes: nodes.filter((n) => n.dataset.prize).map((n) => Number(n.dataset.level)).sort((a, b) => a - b).join(','),
        settings: [...document.querySelectorAll('.level-pick')].map((e) => `${e.dataset.challenge}${e.dataset.locked === '1' ? ':locked' : ''}`).join(' '),
        hereLevel: document.querySelector('.level-node.here').dataset.level,
        hereVisible: here.top >= sc.top - 1 && here.bottom <= sc.bottom + 1,
        wide: document.documentElement.scrollWidth - innerWidth,
        small: nodes.filter((n) => n.getBoundingClientRect().width < 36).length,
        info: document.querySelector('.map-info').textContent,
        play: document.querySelector('.map-play').textContent,
        ahead: nodes.filter((n) => n.dataset.state === 'ahead').length,
      };
    });
    check('a hundred levels', m.count === 100, String(m.count));
    check('a sticker place at every tenth', m.prizes === '10,20,30,40,50,60,70,80,90,100', m.prizes);
    check('five settings, only the first open', m.settings === 'gentle normal:locked hard:locked veryhard:locked extreme:locked', m.settings);
    check('the child stands at level 1', m.hereLevel === '1' && /Level 1 of 100/.test(m.info) && /Play level 1/.test(m.play), `${m.hereLevel} ${m.info} ${m.play}`);
    check('and the map is scrolled to them', m.hereVisible);
    check('99 levels ahead', m.ahead === 99, String(m.ahead));
    check('nothing sticks out sideways, no tiny dots', m.wide <= 0 && m.small === 0, `${m.wide} ${m.small}`);
    await app.shot('map-1');
    await page.locator('[data-challenge="normal"]').click();
    check('a locked setting cannot be chosen', (await page.locator('[data-challenge="normal"].on').count()) === 0);
    await page.locator('.level-node[data-level="2"]').click();
    check('a level not reached yet does not open', (await app.screen()) === 'game' && (await page.locator('.level-node').count()) === 100);

    section('play level 1: the next level opens only with two stars');
    await page.locator('.map-play').click();
    await page.waitForFunction(() => window.__leerland.q && window.__leerland.q.index === 0);
    const t1 = await app.hook('L.q.exact');
    await app.playRound({ wrongAt: [0, 1, 2, 3, 4, 5] });
    const bad = await page.evaluate(() => ({ line: document.querySelector('.level-line')?.dataset, next: !!document.querySelector('[data-action="next"]'), stars: document.querySelector('.results').dataset.stars }));
    check('a poor round does not pass the level', bad.line && bad.line.passed === '0' && !bad.next, JSON.stringify(bad));
    await page.locator('[data-action="again"]').click();
    await page.waitForFunction(() => window.__leerland.q && window.__leerland.q.index === 0 && !window.__leerland.q.finished);
    await app.playRound();
    const good = await page.evaluate(() => ({ line: document.querySelector('.level-line')?.dataset, next: !!document.querySelector('[data-action="next"]'), text: document.querySelector('.level-line')?.textContent }));
    check('a good round passes it and offers Next', good.line.passed === '1' && good.line.next === '2' && good.next, JSON.stringify(good));
    await app.shot('passed-1');

    section('Next is a very little harder');
    await page.locator('[data-action="next"]').click();
    await page.waitForFunction(() => window.__leerland.q && window.__leerland.q.index === 0 && !window.__leerland.q.finished);
    const t2 = await app.hook('L.q.exact');
    check('level 2 is harder than level 1, but only a very little', t2 > t1 && t2 - t1 < 0.2, `${t1} ${t2}`);

    section('the map remembers where the child is');
    await app.hook('L.back()');
    await app.waitScreen('game');
    await page.waitForSelector('.level-node');
    const m2 = await page.evaluate(() => ({ here: document.querySelector('.level-node.here')?.dataset.level, passed: document.querySelectorAll('.level-node.passed').length, info: document.querySelector('.map-info').textContent }));
    check('standing at level 2 with one passed', m2.here === '2' && m2.passed === 1 && /Level 2 of 100/.test(m2.info), JSON.stringify(m2));
    // a passed level can be played again
    await page.locator('.level-node[data-level="1"]').click();
    await page.waitForFunction(() => window.__leerland.q && window.__leerland.q.index === 0 && !window.__leerland.q.finished);
    const tAgain = await app.hook('L.q.exact');
    check('an old level is played as hard as it was', Math.abs(tAgain - t1) < 0.01, `${tAgain} ${t1}`);
    await app.hook('L.back()');
    await app.waitScreen('game');

    section('the progress is stored, and the second setting opens after level 50');
    const seed = () => page.evaluate(async () => {
      const req = indexedDB.open('leerland');
      const db = await new Promise((r) => (req.onsuccess = () => r(req.result)));
      const tx = db.transaction('kv', 'readwrite');
      const st = tx.objectStore('kv');
      const keys = await new Promise((r) => { const q = st.getAllKeys(); q.onsuccess = () => r(q.result); });
      let changed = 0;
      for (const k of keys) {
        const v = await new Promise((r) => { const q = st.get(k); q.onsuccess = () => r(q.result); });
        if (v && typeof v === 'object') for (const g of Object.values(v)) if (g && g.reached && g.reached.gentle) { g.reached.gentle = 50; changed++; st.put(v, k); }
      }
      await new Promise((r) => (tx.oncomplete = r));
      db.close();
      return changed;
    });
    check('the level is in the stored data and was changed', (await seed()) >= 1);
    await app.hook('L.back()');
    await app.waitScreen('island');
    await page.locator('[data-game="odd"]').click();
    await app.waitScreen('game');
    await page.waitForSelector('.level-node');
    const m3 = await page.evaluate(() => ({ here: document.querySelector('.level-node.here')?.dataset.level, passed: document.querySelectorAll('.level-node.passed').length, locked: document.querySelectorAll('.level-pick.locked').length, scrolled: (() => { const sc = document.querySelector('.level-scroll').getBoundingClientRect(); const r = document.querySelector('.level-node.here').getBoundingClientRect(); return r.top >= sc.top - 1 && r.bottom <= sc.bottom + 1; })() }));
    check('at level 50: 49 passed, still four settings locked, map scrolled up to them', m3.here === '50' && m3.passed === 49 && m3.locked === 4 && m3.scrolled, JSON.stringify(m3));
    await app.shot('map-50');
    await page.locator('.map-play').click();
    await page.waitForFunction(() => window.__leerland.q && window.__leerland.q.index === 0);
    const t50 = await app.hook('L.q.exact');
    await app.playRound();
    check('level 50 passed', (await page.locator('.level-line[data-passed="1"]').count()) === 1);
    await app.hook('L.back()');
    await app.waitScreen('game');
    await page.waitForSelector('.level-node');
    const m4 = await page.evaluate(() => ({ locked: document.querySelectorAll('.level-pick.locked').length, sticker: document.querySelector('.level-node[data-level="50"]').dataset.prize, stickerSvg: !!document.querySelector('.level-node[data-level="50"] svg.sticker') }));
    check('the second setting is open now', m4.locked === 3, JSON.stringify(m4));
    check('and the sticker of level 50 is on the map', m4.sticker === 'won' && m4.stickerSvg, JSON.stringify(m4));
    await page.locator('[data-challenge="normal"]').click();
    await page.waitForSelector('.level-node.here[data-level="1"]');
    check('the second setting has a map of its own, from level 1', (await page.locator('.level-node.passed').count()) === 0);
    await app.shot('map-normal');
    await page.locator('.map-play').click();
    await page.waitForFunction(() => window.__leerland.q && window.__leerland.q.index === 0);
    const tn1 = await app.hook('L.q.exact');
    check('the new setting starts where the old one ended, and a little above level 50', tn1 > t50, `${tn1} ${t50}`);
    await app.hook('L.back()');
    await app.waitScreen('game');
    await page.waitForSelector('.level-node');
    check('the setting is remembered', (await page.locator('.level-pick.on').getAttribute('data-challenge')) === 'normal');
  } catch (e) {
    check('no crash', false, e.stack || String(e));
  }
  check('no errors in the console', app.problems.length === 0, app.problems.join(' | '));
  await app.browser.close();
  console.log(`levelmap ${w}x${h}: ${passed} checks passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
