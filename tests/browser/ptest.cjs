// Checks the parent's test profile in a real browser: made from the parents' area, plays like a child
// (all levels open), the test tools give currency on the farm so that something unaffordable can be bought,
// a child never gets the tools, and the test rounds stay out of a child's report:
//   node tests/browser/ptest.cjs [width height]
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
  const shots = process.env.SHOTS ? `build/shots/ptest-${w}x${h}` : undefined;
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots });
  const { page } = app;
  const sleep = (ms) => page.waitForTimeout(ms);
  const toHash = (hash) => page.evaluate((x) => { location.hash = x; }, hash);
  const PIN = '1234';

  /** Nothing sticks out sideways and nothing to tap is tiny. */
  async function layout(where) {
    const r = await page.evaluate(() => {
      const wide = document.documentElement.scrollWidth - window.innerWidth;
      const small = [...document.querySelectorAll('.overlay button, .parents button, .farm-tools button')].filter((b) => {
        const q = b.getBoundingClientRect();
        return q.width > 0 && !b.disabled && (q.width < 36 || q.height < 36);
      }).map((b) => `${b.className} ${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}`);
      const out = [...document.querySelectorAll('.overlay .dialog, .overlay .dialog *')].map((e) => e.getBoundingClientRect()).filter((q) => q.width > 0)
        .reduce((most, q) => Math.max(most, Math.round(q.right - window.innerWidth), Math.round(-q.left)), 0);
      return { wide, small, out };
    });
    check(`${where}: nothing sticks out sideways`, r.wide <= 1 && r.out <= 1, JSON.stringify(r));
    check(`${where}: nothing to tap is tiny`, r.small.length === 0, r.small.slice(0, 3).join(' | '));
  }
  /** The PIN pad may or may not be asked for (the parents' area stays open a while after the PIN). */
  async function pinIfAsked() {
    await sleep(400);
    if (await page.locator('.pin-dialog .pad').count()) {
      await app.pin(PIN);
      await page.waitForFunction(() => !document.querySelector('.pin-dialog'));
    }
  }
  async function playOneRound() {
    await toHash('#/game/sums');
    await app.waitScreen('game');
    await app.playRound();
    await page.waitForFunction(() => window.__leerland.q && window.__leerland.q.finished);
    await sleep(400);
  }
  const purse = () => app.hook('(() => { const p = L.state.profile; return { stars: p.stars - p.spent, plant: (p.pts?.plant ?? 0) - (p.used?.plant ?? 0), building: (p.pts?.building ?? 0) - (p.used?.building ?? 0), decor: (p.pts?.decor ?? 0) - (p.used?.decor ?? 0), animal: (p.pts?.animal ?? 0) - (p.used?.animal ?? 0) }; })()');
  const total = (x) => x.stars + x.plant + x.building + x.decor + x.animal;

  try {
    await app.start();
    // the old automatic-test switch must not be what opens things here
    await page.evaluate(() => localStorage.removeItem('leerland-unlock-all'));
    await app.firstRun({ children: [['Kind', 'lion']] });
    const childId = await app.hook("L.state.profiles.find((p) => p.name === 'Kind').id");

    section('making the test profile from the parents\' area');
    check('there is no test profile yet, and one tap offers to make it', (await page.locator('.add-test').count()) === 1 && (await page.locator('.test-badge').count()) === 0);
    await app.shot('parents-before');
    await page.locator('.add-test').click();
    await page.waitForSelector('.test-card .test-badge');
    await layout('parents with the test profile');
    await app.shot('parents-test');
    check('it has a clear TEST badge and the parent\'s name', (await page.locator('.test-card .test-badge').innerText()).length > 0 && /toets|test/i.test(await page.locator('.test-card .child-name').innerText()));
    check('it is not in the list of children and has no report button', (await page.locator('.child-list .child-row').count()) === 1 && (await page.locator('.test-card [data-action="progress"]').count()) === 0);
    check('"unlock everything" is on for it', (await page.locator('[data-setting="unlock-all"]').getAttribute('aria-checked')) === 'true');
    check('the one tap is gone (only one test profile)', (await page.locator('.add-test').count()) === 0);

    section('a child: no unlocking, no tools');
    await toHash('#/profiles');
    await app.waitScreen('profiles');
    check('the test profile card is marked TEST', (await page.locator('.profile-card[data-test] .test-badge').count()) === 1);
    await page.locator(`.profile-card[data-profile="${childId}"]`).click();
    await app.waitScreen('start');
    const lockedForChild = await page.locator('.level-card[data-locked="1"]').count();
    check('the child still has levels locked (the switch is not global)', lockedForChild > 0, String(lockedForChild));
    await page.locator('.level-card[data-challenge]').first().click();
    await page.locator('.btn.play').click();
    await app.waitScreen('map');
    check('no test tools on the child\'s map', (await page.locator('.test-tools-btn').count()) === 0);
    await playOneRound();
    await toHash('#/map');
    await app.waitScreen('map');
    await app.openFarm();
    check('no test tools on the child\'s farm', (await page.locator('.test-tools-btn').count()) === 0);

    section('the test profile plays like a child with everything open');
    await toHash('#/profiles');
    await app.waitScreen('profiles');
    await page.locator('.profile-card[data-test]').click();
    await app.waitScreen('start');
    check('every setting is open', (await page.locator('.level-card[data-locked="1"]').count()) === 0);
    await page.locator('[data-age="9-11"]').click();
    await page.locator('.level-card[data-challenge]').last().click();
    check('the last setting can be chosen', (await page.locator('.level-card.on[data-challenge]').count()) === 1 && (await page.locator('.level-card[data-challenge]').last().getAttribute('class')).includes('on'));
    await page.locator('.btn.play').click();
    await app.waitScreen('map');
    check('the test tools button is on the map', (await page.locator('.test-tools-btn').count()) === 1);
    await app.shot('map-test');
    await layout('the map');
    await playOneRound();
    await playOneRound();

    section('the farm and the test tools');
    await toHash('#/map');
    await app.waitScreen('map');
    await app.openFarm();
    check('the Test tools button is on the farm', (await page.locator('.test-tools-btn').count()) === 1);
    // dismiss any welcome pop-up
    await page.evaluate(() => document.querySelectorAll('.farm-toast').forEach((t) => t.click()));
    await page.evaluate(() => window.__leerland.farmApi.still(true));
    const before = await purse();
    // something that cannot be afforded
    let target = null;
    await page.locator('.farm-tool[data-tool="shop"]').click();
    await page.waitForSelector('.shop-panel');
    for (const cat of ['plants', 'animals', 'buildings', 'fun']) {
      await page.locator(`.tab[data-cat="${cat}"]`).click();
      await sleep(150);
      const card = await page.evaluate(() => {
        const c = [...document.querySelectorAll('.shop-card[data-kind]')].find((x) => x.dataset.check === 'stars');
        return c ? c.dataset.kind : null;
      });
      if (card) { target = { cat, id: card }; break; }
    }
    check('the shop has something that costs more than the test profile has', Boolean(target), JSON.stringify(before));
    await page.locator('.farm-panel [data-action="close"]').click();
    await page.waitForFunction(() => !document.querySelector('.farm-panel'));

    await page.locator('.test-tools-btn').click();
    await pinIfAsked();
    await page.waitForSelector('.test-dialog');
    await layout('the test tools');
    await app.shot('test-tools');
    await page.locator('.test-amount').fill('50');
    await page.locator('[data-action="set-water"]').click();
    await sleep(300);
    await page.locator('[data-action="add-stars"]').click();
    await sleep(300);
    check('set water and add stars work', (await app.farm()).water === 50 && (await purse()).stars === before.stars + 50, JSON.stringify({ water: (await app.farm()).water, purse: await purse() }));
    await page.locator('[data-action="give-lot"]').click();
    await sleep(500);
    const lot = await purse();
    check('"give me a lot" adds a thousand of everything', lot.stars >= before.stars + 1050 && lot.plant >= 1000 && lot.building >= 1000 && lot.decor >= 1000 && lot.animal >= 1000, JSON.stringify(lot));
    // a mine item through the chooser
    await page.locator('[data-pick="mine"]').selectOption({ index: 3 });
    await page.locator('.test-amount').fill('7');
    await page.locator('[data-action="set-mine"]').click();
    await sleep(300);
    check('a mine item can be set', (await page.locator('[data-row="mine"] .test-now').innerText()).includes('7'));
    await layout('the test tools after changes');
    await page.locator('[data-action="close-tools"]').click();
    await page.waitForFunction(() => !document.querySelector('.test-dialog'));
    await app.waitScreen('farm');
    await page.waitForFunction(() => window.__leerland.farmApi && window.__leerland.farm);
    await page.evaluate(() => window.__leerland.farmApi.still(true));
    await sleep(300);
    check('the farm shows the new water', (await app.farm()).water >= 1050);

    section('buying what was unaffordable');
    if (target) {
      await page.locator('.farm-tool[data-tool="shop"]').click();
      await page.waitForSelector('.shop-panel');
      await page.locator(`.tab[data-cat="${target.cat}"]`).click();
      await sleep(150);
      const check2 = await page.locator(`.shop-card[data-kind="${target.id}"]`).getAttribute('data-check');
      check('it can be bought now', check2 === 'ok', check2);
      const items0 = (await app.farm()).items.length;
      const money0 = total(await purse());
      await page.locator(`.shop-card[data-kind="${target.id}"]`).click();
      await page.waitForFunction(() => !document.querySelector('.farm-panel'));
      let bought = false;
      for (let x = 0; x < 8 && !bought; x++) for (let y = 0; y < 8 && !bought; y++) {
        if ((await app.farm()).placing !== target.id) { bought = true; break; }
        await app.look(x, y, 1);
        await app.tapTile(x, y, 150);
        if ((await page.locator('[data-action="mode-done"]').count()) && (await page.locator('[data-action="mode-done"]').getAttribute('data-ok')) === 'true') {
          await page.locator('[data-action="mode-done"]').click();
          await sleep(350);
          bought = true;
        }
      }
      const items1 = (await app.farm()).items.length;
      const money1 = total(await purse());
      check('it stands on the farm and was paid for', items1 > items0 && money1 < money0, JSON.stringify({ items0, items1, money0, money1 }));
      await app.shot('farm-bought');
    }

    section('resetting the test farm');
    await page.locator('.test-tools-btn').click();
    await pinIfAsked();
    await page.waitForSelector('.test-dialog');
    await page.locator('[data-action="reset-farm"]').click();
    await page.locator('.confirm-dialog .btn.danger, .confirm-dialog button.danger').click();
    await sleep(400);
    await page.locator('[data-action="close-tools"]').click();
    await page.waitForFunction(() => !document.querySelector('.test-dialog'));
    await app.waitScreen('farm');
    await page.waitForFunction(() => window.__leerland.farmApi && window.__leerland.farm);
    await sleep(300);
    const reset = await app.farm();
    check('the farm starts again (water back to a handful)', reset.water < 100, String(reset.water));

    section('the child\'s report leaves the test rounds out');
    await toHash('#/parents');
    await sleep(500);
    await pinIfAsked();
    await app.waitScreen('parents');
    await page.locator(`.child-row[data-profile="${childId}"] [data-action="progress"]`).click();
    await app.waitScreen('progress');
    const rounds = await page.locator('[data-fact="rounds"] strong').innerText();
    check('the child\'s report counts only the child\'s one round (the test profile played two)', rounds === '1', rounds);
    await layout('the report');
    await app.shot('report');
    const testId = await app.hook('L.state.profiles.find((p) => p.test).id');
    await toHash(`#/progress/${testId}`);
    await sleep(500);
    check('the test profile has no report', (await app.screen()) === 'parents');

    section('deleting and re-creating the test profile');
    await page.locator('[data-action="remove-test"]').click();
    await page.locator('.confirm-dialog button.danger').click();
    await page.waitForSelector('.add-test');
    check('it can be deleted and made again', (await app.hook('L.state.profiles.filter((p) => p.test).length')) === 0);
    await page.locator('.add-test').click();
    await page.waitForSelector('.test-card .test-badge');
    check('re-created', (await app.hook('L.state.profiles.filter((p) => p.test).length')) === 1);

    section('after reopening the app the PIN is needed again');
    await toHash('#/profiles');
    await page.reload();
    await page.waitForFunction(() => window.__leerland && window.__leerland.ready === true);
    await app.waitScreen('profiles');
    await page.locator('.profile-card[data-test]').click();
    await app.waitScreen('start');
    await page.locator('.btn.play').click();
    await app.waitScreen('map');
    await page.locator('.test-tools-btn').click();
    await sleep(400);
    check('the PIN pad comes before the tools', (await page.locator('.pin-dialog .pad').count()) > 0 && (await page.locator('.test-dialog').count()) === 0);

    section('nothing went wrong');
    check('no errors in the browser', app.problems.length === 0, app.problems.slice(0, 4).join(' | '));
  } catch (e) {
    failed++;
    console.log(`  STOPPED at screen "${await app.screen().catch(() => '?')}": ${String(e.message).split('\n')[0]}`);
    await page.screenshot({ path: `build/shots/ptest-stopped-${w}x${h}.png` }).catch(() => undefined);
  }
  console.log(`ptest ${w}x${h}: ${passed} checks passed, ${failed} failed`);
  await app.close();
  process.exit(failed ? 1 : 0);
})();
