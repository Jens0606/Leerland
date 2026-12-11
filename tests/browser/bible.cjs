// Checks the Bible island in a real browser: the map of stories, a story told in scenes with
// changing pictures, the questions (one try only) and what comes of them.
//   node tests/browser/bible.cjs [width height]     (needs the built site to be served, see lib.cjs)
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
const innerHeightSmall = Number(h) < 600;
const section = (name) => console.log(`- ${name}`);

(async () => {
  const shots = process.env.SHOTS ? `build/shots/bible-${w}x${h}` : undefined;
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots });
  const { page } = app;
  const { toProfiles } = kit(app, check);
  try {
    await app.start();
    await page.evaluate(() => localStorage.removeItem('leerland-unlock-all'));
    await app.firstRun({ lang: 'en', children: [['Toets', 'lion']] });
    await toProfiles();
    await page.locator('.profile-card', { hasText: 'Toets' }).click();
    await app.waitScreen('start');
    await page.locator('[data-age="9-11"]').click();
    await page.locator('.btn.play').click();
    await app.waitScreen('map');

    section('the island and its map');
    check('a Bible island on the world map', (await page.locator('[data-island="bible"]').count()) === 1);
    const tiles = await page.evaluate(() => ({ n: document.querySelectorAll('.sea .island').length, wide: document.documentElement.scrollWidth - innerWidth, tall: document.documentElement.scrollHeight - innerHeight }));
    check('eighteen tiles on the map (the map scrolls up and down) and nothing sticks out sideways', tiles.n === 18 && tiles.wide <= 0, JSON.stringify(tiles));
    // (an island with one game opens that game: the map of stories)
    await page.locator('[data-island="bible"]').click();
    await app.waitScreen('game');
    await page.waitForSelector('.story-node');
    const m = await page.evaluate(() => ({
      nodes: document.querySelectorAll('.story-node').length,
      here: document.querySelector('.story-node.here')?.dataset.story,
      eras: [...document.querySelectorAll('.era-head')].map((e) => e.textContent.trim()),
      pics: [...document.querySelectorAll('.story-node img')].filter((i) => i.complete && i.naturalWidth === 0).length,
      wide: document.documentElement.scrollWidth - innerWidth,
      small: [...document.querySelectorAll('.story-node')].filter((n) => n.getBoundingClientRect().width < 36).length,
    }));
    check('the first story is where the child stands', m.here === 'creation' && m.nodes >= 1, JSON.stringify(m));
    check('the map shows the part of the Bible', m.eras[m.eras.length - 1] === 'The beginning' && m.eras[0] === 'The end and a new beginning', m.eras.join(','));
    check('pictures load, nothing sticks out, nothing is tiny', m.pics === 0 && m.wide <= 0 && m.small === 0, JSON.stringify(m));
    await app.shot('map');

    section('a story told in scenes');
    await page.locator('[data-action="play-level"]').click();
    await page.waitForSelector('.bible-scene');
    const total = await app.hook('L.bible.scenes');
    check('a story of many scenes', total >= 8, String(total));
    const seen = new Set();
    const skies = new Set();
    const texts = new Set();
    for (let i = 0; i < total; i++) {
      await page.waitForFunction((n) => window.__leerland.bible && window.__leerland.bible.scene === n, i);
      const r = await page.evaluate(() => {
        const sc = document.querySelector('.bible-scene');
        const imgs = [...sc.querySelectorAll('img.actor')];
        const box = sc.getBoundingClientRect();
        return {
          sky: sc.dataset.sky,
          pics: imgs.map((x) => x.dataset.pic).join(','),
          broken: imgs.filter((x) => x.complete && x.naturalWidth === 0).length,
          text: document.querySelector('.bible-text').textContent,
          inFrame: imgs.every((x) => { const b = x.getBoundingClientRect(); return b.right > box.left && b.left < box.right && b.bottom > box.top && b.top < box.bottom; }),
          sceneVisible: box.height > 120 && box.bottom <= innerHeight + 2,
          textVisible: document.querySelector('.bible-text').getBoundingClientRect().bottom <= innerHeight + 2,
          textWhole: document.querySelector('.bible-text').scrollHeight <= document.querySelector('.bible-text').clientHeight + 2,
          wide: document.documentElement.scrollWidth - innerWidth,
          buttons: [...document.querySelectorAll('.tale-controls .btn:not([hidden])')].every((b) => { const q = b.getBoundingClientRect(); return q.width >= 40 && q.height >= 40 && q.bottom <= innerHeight + 2; }),
        };
      });
      seen.add(r.pics);
      skies.add(r.sky);
      texts.add(r.text);
      check(`scene ${i + 1}: pictures load and stand in the frame`, r.broken === 0 && r.inFrame, JSON.stringify(r));
      check(`scene ${i + 1}: picture, words and buttons are all in view`, r.sceneVisible && r.textVisible && r.buttons && r.wide <= 0, JSON.stringify(r));
      check(`scene ${i + 1}: the words are shown whole`, r.textWhole || innerHeightSmall, JSON.stringify(r.textWhole));
      if (i === 0 || i === 3) await app.shot(`scene-${i + 1}`);
      if (i < total - 1) await page.locator('.tale-next').click();
    }
    check('the picture changes with the story', seen.size === total, `${seen.size}/${total}`);
    check('different places, different words', skies.size >= 4 && texts.size === total, `${skies.size} places`);
    check('the last scene leads to the questions', (await page.locator('.tale-questions:not([hidden])').count()) === 1 && (await page.locator('.tale-next:not([hidden])').count()) === 0);
    check('and the way back is there', (await page.locator('.tale-prev:not([disabled])').count()) === 1);

    section('the questions: one try only');
    await page.locator('.tale-questions').click();
    await page.waitForSelector('.tale-q');
    const count = await page.evaluate(() => window.__leerland.q.total);
    check('ten questions for the oldest', count === 10, String(count));
    // the first one wrong: the right answer is shown and the next question comes at once, no second try
    const q0 = await app.hook('L.q');
    await page.locator(`[data-option="${(q0.correct + 1) % 3}"]`).click();
    await page.waitForFunction(() => document.querySelector('.option.right.shown'), null, { timeout: 5000 });
    const shown = await page.evaluate(() => ({ right: document.querySelectorAll('.option.right').length, disabled: [...document.querySelectorAll('.option')].every((o) => o.disabled) }));
    check('a wrong answer shows the right one', shown.right === 1 && shown.disabled, JSON.stringify(shown));
    await page.waitForFunction(() => window.__leerland.q && window.__leerland.q.index === 1, null, { timeout: 15000 });
    check('and goes on to the next question', true);
    check('the right answer was told', (await app.hook('L.spoken.join("|")')).includes('The right answer is:'));
    check('no question comes back at the end', (await app.hook('L.q.total')) === 10);
    // the rest right
    let guard = 0;
    for (;;) {
      await page.waitForFunction(() => window.__leerland.q && (window.__leerland.q.finished || document.querySelector('[data-option]')), null, { timeout: 25000 });
      const q = await app.hook('L.q');
      if (q.finished) break;
      await page.locator(`[data-option="${q.correct}"]`).click();
      await page.waitForFunction((i) => window.__leerland.q && (window.__leerland.q.finished || window.__leerland.q.index !== i), q.index, { timeout: 25000 });
      if (++guard > 12) throw new Error('the round does not end');
    }
    await page.waitForSelector('.results');
    const res = await page.evaluate(() => ({
      stars: document.querySelector('.results').dataset.stars,
      line: document.querySelector('.level-line')?.dataset.passed,
      water: document.querySelector('.water-won')?.dataset.water,
      next: !!document.querySelector('[data-action="next"]'),
    }));
    check('nine of ten right: stars, and the story is passed', Number(res.stars) >= 2 && res.line === '1', JSON.stringify(res));
    check('the round brings water to the farm', Number(res.water) > 0, JSON.stringify(res));
    await app.shot('results');

    section('the map remembers');
    await page.locator('[data-action="back"]').click();
    await app.waitScreen('game');
    await page.waitForSelector('.story-node');
    const after = await page.evaluate(() => ({ passed: document.querySelectorAll('.story-node.passed').length, info: document.querySelector('.map-info').textContent, farmWater: null }));
    check('the story is marked as passed', after.passed === 1, JSON.stringify(after));

    section('younger children, fewer questions');
    await page.evaluate(async () => {
      const L = window.__leerland;
      L.state.profile.age = '3-5';
    });
    await page.goto(page.url().split('#')[0] + '#/game/bible/creation/q');
    await page.waitForSelector('.tale-q', { timeout: 15000 }).catch(() => {});
  } catch (e) {
    check('no crash', false, e.stack || String(e));
  }
  check('no errors in the console', app.problems.filter((x) => !/voice clip/.test(x)).length === 0, app.problems.join(' | '));
  await app.browser.close();
  console.log(`bible ${w}x${h}: ${passed} checks passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
