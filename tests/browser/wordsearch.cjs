// Checks the word search in a real browser:  node tests/browser/wordsearch.cjs [width height]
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
  const shots = process.env.SHOTS ? `build/shots/search-${w}x${h}` : undefined;
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots });
  const { page } = app;
  const { layout, openAt, toProfiles, sleep } = require('./kit.cjs')(app, check);
  const search = () => page.evaluate(() => window.__leerland.search);

  /** drags a finger from one cell to another */
  async function drag(from, to) {
    const a = await page.locator(`.ws-cell[data-r="${from[0]}"][data-c="${from[1]}"]`).boundingBox();
    const b = await page.locator(`.ws-cell[data-r="${to[0]}"][data-c="${to[1]}"]`).boundingBox();
    await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
    await page.mouse.down();
    await page.mouse.move((a.x + b.x) / 2 + a.width / 2, (a.y + b.y) / 2 + a.height / 2, { steps: 3 });
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 3 });
    await page.mouse.up();
    await sleep(120);
  }
  const ends = (p) => [[p.row, p.col], [p.row + p.dir[0] * (p.text.length - 1), p.col + p.dir[1] * (p.text.length - 1)]];

  try {
    await app.start();
    await app.firstRun({ lang: 'af', children: [['Toets', 'lion']] });
    await toProfiles();

    for (const [age, tiers] of [['1', [1, 2]], ['2-3', [2, 3, 5]], ['4-5', [4, 6, 7]], ['6-7', [4, 6, 7]]]) {
      section(`${age}: steps ${tiers.join(', ')}`);
      await app.play('Toets', age, 'normal');
      for (const tier of tiers) {
        const q = await openAt('search', tier);
        check(`step ${tier}: opens at that step`, q.tier === tier, JSON.stringify(q));
        const s = await search();
        check(`step ${tier}: the block has ${s.size * s.size} letters and ${s.words.length} words on the list`, (await page.locator('.ws-cell').count()) === s.size * s.size && (await page.locator('.ws-chip').count()) === s.words.length);
        await layout(`word search step ${tier}`);
        await app.shot(`search-${age}-${tier}`);
        const board = await page.locator('.ws-board').boundingBox();
        check(`step ${tier}: the block is big enough to touch (cells of 30 px or more)`, board.width / s.size >= 30, String(Math.round(board.width / s.size)));
        // a wrong drag does nothing
        await drag([0, 0], [0, 1]);
        check(`step ${tier}: letters that are no word are let go again`, (await page.locator('.ws-cell.found').count()) === 0 && (await page.locator('.ws-cell.pick').count()) === 0);
        if (tier === 1) check('the youngest see a picture with each word', (await page.locator('.ws-chip .pic').count()) === s.words.length);
        // the words, one by one (the first one backwards if the step allows it)
        for (let i = 0; i < s.words.length; i++) {
          const [a, b] = ends(s.words[i]);
          const back = i === 0 && tier >= 5;
          await drag(back ? b : a, back ? a : b);
          const now = await search();
          check(`step ${tier}: "${s.words[i].text}" is found${back ? ' (the other way round)' : ''}`, now.found.includes(s.words[i].text), now.found.join(','));
          if (i === s.words.length - 1) break;
        }
        check(`step ${tier}: every word found crosses it off the list`, (await page.locator('.ws-chip.done').count()) === s.words.length);
        // all found: the question is answered
        const done = await page.waitForFunction(() => window.__leerland.q && window.__leerland.q.index === 1, null, { timeout: 15000 }).then(() => true).catch(() => false);
        check(`step ${tier}: with every word found it goes on to the next puzzle`, done);
      }
      await toProfiles();
    }

    section('bonus words pay extra');
    {
      await app.play('Toets', '4-5', 'normal');
      await openAt('search', 5);
      const s = await search();
      check('hidden bonus words are in the block at this step', s.bonus.length >= 1);
      const [a, b] = ends(s.bonus[0]);
      await drag(a, b);
      const now = await search();
      check('a word that is not on the list but is in the block counts as a bonus word', now.bonusFound.includes(s.bonus[0].text) && (await page.locator('.ws-bonus').getAttribute('data-found')) === '1' && (await page.locator('.ws-cell.bonus').count()) === s.bonus[0].text.length);
      check('and it is not a word of the list', now.found.length === 0);
      // the same bonus word again is not counted twice
      await drag(a, b);
      check('the same bonus word is not counted twice', (await search()).bonusFound.length === 1);
      for (let i = 0; i < s.words.length; i++) {
        const [x, y] = ends(s.words[i]);
        await drag(x, y);
      }
      await page.waitForFunction(() => window.__leerland.q && window.__leerland.q.index === 1, null, { timeout: 15000 });
      // the second puzzle too, then the round is over
      const s2 = await search();
      for (const wd of s2.words) {
        const [x, y] = ends(wd);
        await drag(x, y);
      }
      await page.waitForSelector('.results', { timeout: 20000 });
      check('the panel at the end of the round shows the extra points', (await page.locator('.results .extra-pts').count()) === 1, await page.locator('.results').innerText());
    }

    const missing = await app.hook('L.missing');
    check('no voice clip was missing', !missing || missing.length === 0, (missing || []).join(' | '));
  } catch (e) {
    console.log(`  STOPPED at screen "${await page.evaluate(() => document.body.dataset.screen).catch(() => '?')}": ${e.message}`);
    failed++;
  } finally {
    console.log(`wordsearch ${w}x${h}: ${passed} checks passed, ${failed} failed`);
    await app.close();
    process.exit(failed ? 1 : 0);
  }
})();
