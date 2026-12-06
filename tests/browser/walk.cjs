// Walks through the whole app once at a given screen size and saves a
// picture of every screen:  node tests/browser/walk.cjs tablet 1280 800
const { open } = require('./lib.cjs');
const { bigFarm } = require('./farm-fixture.cjs');
const path = require('path');

const [name = 'tablet', w = '1280', h = '800'] = process.argv.slice(2);
const shots = path.join(process.env.SHOTS || 'build/shots', name);

(async () => {
  const app = await open({ width: Number(w), height: Number(h), shots });
  const { page } = app;
  try {
    await app.start();
    await app.firstRun({ children: [['Toets', 'lion'], ['Maatjie', 'giraffe']] });
    await app.shot('parents');
    await page.locator('.topbar .back').click();
    await app.waitScreen('profiles');
    await app.shot('profiles');

    // --- the youngest level ---
    await app.play('Toets', '3-5', 'gentle');
    await app.shot('map');
    await app.openGame('letters', 'letters');
    await app.shot('letters-picker');
    await page.locator('[data-item="b"]').click();
    await page.waitForFunction(() => window.__leerland.trace);
    await page.waitForTimeout(900);
    await app.shot('trace-demo');
    await page.waitForFunction(() => window.__leerland.trace.busy === false, null, { timeout: 20000 });
    await app.shot('trace-ready');
    await app.trace({ wobble: 3 });
    await page.waitForTimeout(250);
    await app.shot('trace-capital-done');
    await app.trace();
    await page.waitForSelector('.trace-stage .word-card.big');
    await app.shot('trace-word');
    await page.waitForSelector('.results');
    await page.waitForTimeout(1900);
    await app.shot('trace-results');
    await page.locator('[data-action="back"]').click();
    await page.waitForSelector('.tile-grid');
    await app.shot('letters-picker-after');
    await page.locator('.topbar .back').click();
    await app.waitScreen('island');
    await app.shot('island-letters');
    // the sound and spelling games
    for (const g of ['sounds', 'first', 'build']) {
      await page.locator(`[data-game="${g}"]`).click();
      await page.waitForSelector(g === 'sounds' ? '.sound-card' : g === 'first' ? '.pic-card' : '.tray .ltile');
      await page.waitForTimeout(500);
      await app.shot(g);
      if (g === 'build') {
        await page.locator(`.tray .ltile[data-letter="${(await app.built()).next}"]:not(.used)`).first().click();
        await page.waitForTimeout(400);
        await app.shot('build-one-letter');
      }
      await page.goBack();
      await app.waitScreen('island');
    }
    await page.locator('[data-game="write"]').click();
    await page.waitForFunction(() => window.__leerland.trace && window.__leerland.trace.kind === 'write');
    await app.trace();
    await page.waitForTimeout(600);
    await app.shot('write-word');
    await page.goBack();
    await app.waitScreen('island');
    await page.locator('.topbar .back').click();
    await app.waitScreen('map');

    await app.openGame('numbers', 'digits');
    await app.shot('digits-picker');
    await page.locator('[data-item="5"]').click();
    await page.waitForFunction(() => window.__leerland.trace && window.__leerland.trace.busy === false, null, { timeout: 20000 });
    await app.shot('digit-ready');
    await app.trace();
    await app.trace();
    await page.waitForSelector('.results');
    await page.waitForTimeout(1900);
    await app.shot('digit-results');
    await page.locator('[data-action="back"]').click();
    await page.waitForSelector('.tile-grid');
    await page.locator('.topbar .back').click();
    await app.waitScreen('island');
    await app.shot('island-numbers-3-5');
    await page.locator('[data-game="count"]').click();
    await app.waitScreen('game');
    await page.waitForSelector('.thing');
    await page.locator('.thing').first().click();
    await app.shot('count');
    await app.playRound({ wrongAt: [1] });
    await page.waitForTimeout(1900);
    await app.shot('count-results');
    await page.locator('[data-action="back"]').click();
    await app.waitScreen('island');
    await page.locator('.topbar .back').click();
    await app.waitScreen('map');
    await app.openGame('thinking', 'patterns');
    await page.waitForSelector('.pattern-row');
    await app.shot('patterns-3-5');
    await app.playRound();
    await page.waitForTimeout(1900);
    await app.shot('patterns-results');
    await page.locator('[data-action="back"]').click();
    await app.waitScreen('island');
    await page.locator('.topbar .back').click();
    await app.waitScreen('map');
    await app.shot('map-with-stars');
    await page.locator('.topbar .back').click();
    await app.waitScreen('profiles');

    // --- the oldest level, against the clock ---
    await app.play('Maatjie', '9-11', 'hard');
    await app.shot('map-9-11');
    await app.openGame('numbers', 'sums');
    await page.waitForSelector('.sum-line');
    await app.shot('sums-9-11');
    const sums = await app.playRound({ wrongAt: [2] });
    await page.waitForTimeout(1900);
    await app.shot('sums-results');
    await page.locator('[data-action="back"]').click();
    await app.waitScreen('island');
    await page.locator('.topbar .back').click();
    await app.waitScreen('map');
    await app.openGame('thinking', 'patterns');
    await page.waitForSelector('.pattern-row');
    await app.shot('patterns-9-11');
    await page.locator('.topbar .back').click();
    await app.waitScreen('island');
    await page.locator('.topbar .back').click();
    await app.waitScreen('map');
    await page.locator('.topbar .back').click();
    await app.waitScreen('profiles');

    // --- the middle level ---
    await app.play('Toets', '6-8', 'normal');
    await app.openGame('numbers', 'sums');
    await page.waitForSelector('.sum-line');
    await app.shot('sums-6-8');
    await page.locator('.topbar .back').click();
    await app.waitScreen('island');
    await page.locator('[data-game="count"]').click();
    await page.waitForSelector('.thing');
    await app.shot('count-6-8');
    await page.locator('.topbar .back').click();
    await app.waitScreen('island');
    await app.shot('island-numbers-6-8');
    await page.locator('[data-game="tables"]').click();
    await page.waitForSelector('.tile-grid.tables');
    await app.shot('tables-picker');
    // Every step of every number game, one picture each.
    const STEPS = { compare: 6, plus: 5, tables: 4, fractions: 8, clock: 8, money: 7, stories: 10, puzzles: 9 };
    for (const [g, steps] of Object.entries(STEPS)) {
      for (let step = 1; step <= steps; step++) {
        await page.evaluate(() => { location.hash = '#/island/numbers'; });
        await app.waitScreen('island');
        await page.evaluate(([game, t]) => {
          window.__leerland.tier = t;
          location.hash = game === 'tables' ? '#/game/tables/4' : `#/game/${game}`;
        }, [g, step]);
        await page.waitForFunction((game) => window.__leerland.q && window.__leerland.q.game === game, g);
        await page.evaluate(() => { window.__leerland.tier = 0; });
        await page.waitForTimeout(350);
        await app.shot(`${g}-step-${step}`);
      }
    }
    await page.evaluate(() => { location.hash = '#/island/numbers'; });
    await app.waitScreen('island');
    await page.locator('.topbar .back').click();
    await app.waitScreen('map');
    await app.openGame('letters', 'letters');
    await page.locator('[data-item="g"]').click();
    await page.waitForFunction(() => window.__leerland.trace && window.__leerland.trace.busy === false, null, { timeout: 20000 });
    await app.shot('trace-6-8');

    // --- the farm: new, and after many weeks of playing ---
    await page.goto(page.url().replace(/#.*/, '#/map'));
    await app.waitScreen('map');
    await app.shot('map-with-farm');
    await app.openFarm();
    await page.waitForTimeout(500);
    await app.shot('farm-new');
    await app.tapItem('field');
    await page.waitForSelector('.seeds-panel');
    await app.shot('farm-seeds');
    await app.closePanel();
    const who = await app.hook('L.state.profile.name');
    const level = await app.hook('[L.state.profile.age, L.state.profile.challenge]');
    await app.seed(who, { stars: 137, farm: bigFarm() });
    await app.play(who, level[0], level[1]);
    await app.openFarm();
    await page.waitForTimeout(500);
    await app.shot('farm-big');
    if (await page.locator('.farm-zoom').isVisible()) {
      await page.locator('.farm-zoom').click();
      await page.waitForTimeout(300);
      await app.shot('farm-big-far');
    }
    for (const tool of ['shop', 'jobs', 'orders', 'kitchen', 'store', 'album']) {
      await page.locator(`.farm-tool[data-tool="${tool}"]`).click();
      await page.waitForSelector('.farm-panel');
      await page.waitForTimeout(300);
      await app.shot(`farm-${tool}`);
      await app.closePanel();
    }
    await page.locator('.farm-tool[data-tool="move"]').click();
    await app.tapItem('cow');
    await page.waitForTimeout(300);
    await app.shot('farm-moving');
    await page.locator('[data-action="mode-done"]').click();

    // --- the parents' area asks for the PIN ---
    await page.goto(page.url().replace(/#.*/, '#/profiles'));
    await app.waitScreen('profiles');
    await page.locator('.parents-btn').click();
    await page.waitForSelector('.pin-dialog');
    await app.shot('pin-ask');
    await app.pin('1234');
    await app.waitScreen('parents');
    await page.locator('.child-row .btn').first().click();
    await page.waitForSelector('.edit-dialog');
    await app.shot('edit-existing');

    console.log(`${name}: walked through; score of the sums round: ${sums.finished}`);
    const spoken = await app.hook('L.spoken.slice(-12)');
    console.log('last spoken:', spoken.join(' | '));
    const missing = await app.hook('L.missing');
    if (missing.length) console.log('MISSING CLIPS:', missing.join(' | '));
  } catch (e) {
    await app.shot('FAILED');
    console.log(`${name}: FAILED at screen "${await app.screen()}": ${e.message.split('\n')[0]}`);
    process.exitCode = 1;
  }
  if (app.problems.length) console.log('problems:\n  ' + [...new Set(app.problems)].join('\n  '));
  await app.close();
})();
