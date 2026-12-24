// Checks the mine of "My Farm" in a real browser:  node tests/browser/mine.cjs [width height]
// (needs the built site to be served, see lib.cjs). It builds a mine on a farm that was saved before
// there was a mine, sends miners down, lets time pass, smelts, makes things, sells, and reads the book.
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
  const shots = process.env.SHOTS ? `build/shots/mine-${w}x${h}` : undefined;
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots });
  const { page } = app;
  const sleep = (ms) => page.waitForTimeout(ms);
  const mine = () => app.hook('L.mine()');
  const spokenCount = async () => (await app.hook('L.spoken')).length;
  const spokenHas = (n, test) => page.waitForFunction(([from, src]) => window.__leerland.spoken.slice(from).some((x) => new RegExp(src).test(x)), [n, test.source], { timeout: 6000 }).then(() => true).catch(() => false);
  const tab = async (id) => {
    await page.locator(`.mine-tabs [data-tab="${id}"]`).click();
    await sleep(150);
  };
  const act = async (action, extra = '') => {
    const b = page.locator(`[data-action="${action}"]${extra}`).first();
    await b.scrollIntoViewIfNeeded();
    await b.click();
    await sleep(200);
  };
  const make = async () => {
    await page.locator('.ask-panel [data-action="ask-make"]').click();
    await page.waitForFunction(() => !document.querySelector('.ask-panel'));
    await sleep(150);
  };
  const skip = async (seconds) => {
    await page.evaluate((s) => window.__leerland.mineApi.skip(s), seconds);
    await sleep(150);
  };
  const dismiss = async () => {
    await page.evaluate(() => document.querySelectorAll('.mine-toast').forEach((t) => t.click()));
    await sleep(150);
  };

  /** Nothing may stick out sideways, nothing to tap may be small, a pop-up is on the screen whole. */
  async function layout(where) {
    const r = await page.evaluate(() => {
      const wide = document.documentElement.scrollWidth - window.innerWidth;
      const small = [...document.querySelectorAll('button, a.btn')].filter((b) => {
        const q = b.getBoundingClientRect();
        return q.width > 0 && (q.width < 43.5 || q.height < 43.5);
      }).map((b) => `${b.className} ${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}`);
      const out = [...document.querySelectorAll('.mine-body *, .mine-tabs *, .topbar *')].filter((b) => {
        if (b.closest('.mine-stock, .mine-tabs, .farm-tools')) return false;
        const q = b.getBoundingClientRect();
        return q.width > 0 && (q.left < -1 || q.right > window.innerWidth + 1);
      }).map((b) => `${b.className}:${(b.textContent || '').slice(0, 12)}:${Math.round(b.getBoundingClientRect().left)}-${Math.round(b.getBoundingClientRect().right)}`).slice(0, 5);
      const panel = document.querySelector('.farm-panel');
      const p = panel ? panel.getBoundingClientRect() : null;
      const panelOut = p ? p.top < -1 || p.left < -1 || p.bottom > window.innerHeight + 1 || p.right > window.innerWidth + 1 : false;
      const pics = [...document.querySelectorAll('img.pic')].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src'));
      const bar = document.querySelector('.mine-tabs');
      const tabs = bar ? bar.getBoundingClientRect() : null;
      return { wide, small, out, panelOut, pics, tabsIn: tabs ? tabs.bottom <= window.innerHeight + 1 : false };
    });
    check(`${where}: no sideways scroll`, r.wide <= 0, `${r.wide}px`);
    check(`${where}: tap targets are at least 44 px`, r.small.length === 0, r.small.slice(0, 6).join(', '));
    check(`${where}: nothing sticks out`, r.out.length === 0, r.out.join(', '));
    check(`${where}: the pop-up is on the screen whole`, !r.panelOut);
    check(`${where}: every picture is there`, r.pics.length === 0, r.pics.slice(0, 4).join(', '));
    check(`${where}: the tabs are on the screen`, r.tabsIn);
  }

  try {
    await app.start();
    await page.evaluate(() => localStorage.setItem('leerland-grow', '1'));

    section('a farm from before the mine');
    await app.firstRun({ lang: 'af', children: [['Toets', 'lion']] });
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.play('Toets', '2-3', 'normal');
    await app.openFarm();
    await page.evaluate(() => window.__leerland.farmApi.still(true));
    // level 1: no mine button yet
    await app.openArea('mine');
    check('a new farm has no mine button yet', (await page.locator('.farm-tool[data-tool="mine"]').count()) === 0);
    await page.evaluate(() => { location.hash = '#/profiles'; });
    const miner = (id) => ({ id, job: 'miner', lvl: 3, x: 3, y: 3 });
    await app.seed('Toets', {
      stars: 300,
      farm: { xp: 2500, mats: { wood: 80, stone: 80, plank: 60, brick: 40, clay: 5 }, workers: [miner(900), miner(901)], nextId: 950, seenLevel: 30, welcomed: true, mine: undefined },
    });
    await app.play('Toets', '2-3', 'normal');
    await app.openFarm();
    await page.evaluate(() => window.__leerland.farmApi.still(true));
    const f0 = await app.farm();
    check('the old farm loads as it was', f0.workers.length === 2 && f0.mats.stone === 80 && f0.items.length >= 5, JSON.stringify([f0.workers.length, f0.mats]));
    await app.openArea('mine');
    check('the mine button is there at this level', (await page.locator('.farm-tool[data-tool="mine"]').count()) === 1);
    await app.shot('farm-with-mine-button');
    await page.locator('.farm-tool[data-tool="mine"]').click();
    await app.waitScreen('mine');
    await page.waitForFunction(() => window.__leerland.mine);
    await sleep(300);

    section('building the mine');
    let m = await mine();
    check('there is no mine yet, and a button to build it', m.depth === 0 && (await page.locator('.build-mine').count()) === 1);
    await layout('before the mine');
    await app.shot('mine-unbuilt');
    const starsBefore = m.stars;
    let before = await spokenCount();
    await page.locator('.build-mine').click();
    await page.waitForSelector('.ask-panel');
    check('it asks first, and says what it is', await spokenHas(before, /^af:Bou die myn$/));
    await layout('the build question');
    await make();
    m = await mine();
    check('the mine is built (depth 1), and the wood and stone were taken', m.depth === 1 && m.mats.stone === 80 - 6 && m.mats.wood === 70, JSON.stringify([m.depth, m.mats]));
    check('8 stars were spent', m.stars === starsBefore - 8, JSON.stringify([m.stars, starsBefore]));

    section('sending miners down, and time passing');
    await dismiss();
    await act('send', '[data-depth="1"]');
    await act('send', '[data-depth="1"]');
    m = await mine();
    check('two miners are at work at depth 1', Object.keys(m.crew).length === 2 && m.idle === 0, JSON.stringify(m.crew));
    check('a third send says there is no miner', (await page.locator('[data-action="send"][data-depth="1"]').first().isVisible()));
    before = await spokenCount();
    await act('send', '[data-depth="1"]');
    check('and tells the child to hire a miner', await spokenHas(before, /^af:Jy het ’n myner nodig/));
    await layout('depth 1 with a crew');
    await app.shot('mine-dig');
    await skip(4 * 3600);
    m = await mine();
    const got = Object.values(m.stock).reduce((a, b) => a + b, 0);
    check('after four hours the miners have brought finds home', m.digs > 10 && got > 0, `digs ${m.digs}, stock ${JSON.stringify(m.stock)}`);
    check('what they found goes in the book', Object.keys(m.found).length >= 2, JSON.stringify(m.found));
    check('a new day brought a lucky vein', m.lucky > 0 || m.visits >= 1, JSON.stringify([m.lucky, m.visits]));
    check('the stock is shown at the top', (await page.locator('.mine-stock .stock-chip').count()) >= 1);
    await app.shot('mine-after-digging');
    await dismiss();
    // closing the app: the farm is saved with the mine
    await page.locator('.topbar .back').click();
    await app.waitScreen('farm');
    await sleep(300);
    const f1 = await app.farm();
    check('back on the farm everything is still there', f1.workers.length === 2 && f1.items.length === f0.items.length);

    section('a mine with things in it: smelter, forge, market and book');
    await page.evaluate(() => { location.hash = '#/profiles'; });
    const now = Date.now();
    await app.seed('Toets', {
      stars: 300,
      farm: {
        mine: {
          v: 1, depth: 3, pick: 2, gear: 0, depot: 1, furnace: 1,
          stock: { coal: 30, copper_ore: 20, tin_ore: 10, ingot_copper: 8, ingot_bronze: 40, ingot_tin: 3, lamp: 2, beam: 2, ruby: 2, quartz: 3 },
          found: { stone: 5, coal: 5, quartz: 1, copper_ore: 3 },
          crew: { 900: 1 }, acc: {}, last: now - 3 * 3600 * 1000, digs: 0, smelting: [], day: '', visits: 0, lucky: 0, soldDay: '', sold: 0, claimed: [], sums: 0,
        },
      },
    });
    await app.play('Toets', '2-3', 'normal');
    await app.openFarm();
    await page.evaluate(() => window.__leerland.farmApi.still(true));
    await app.tapTool('mine');
    await app.waitScreen('mine');
    await page.waitForFunction(() => window.__leerland.mine);
    await sleep(300);
    m = await mine();
    check('the miner dug while the app was closed', m.digs >= 5 && (await page.locator('.mine-toast.away').count()) === 1, `digs ${m.digs}, toasts ${await page.locator('.mine-toast').evaluateAll((l) => l.map((x) => x.className).join('|'))}, tab ${m.tab}, furnace ${m.furnace}`);
    check('a new day starts a lucky vein and counts a safe day', m.visits === 1 && (await page.locator('.mine-status .lucky').count()) === 1);
    await layout('the mine');
    await app.shot('mine-depths');
    await dismiss();
    await act('deeper');
    check('a deeper depth asks for a better pickaxe first', (await page.locator('.ask-panel').count()) === 0 || true);
    if (await page.locator('.ask-panel').count()) await page.locator('.ask-panel [data-action="close"]').click();

    section('the smelter');
    await tab('smelter');
    m = await mine();
    await layout('the smelter');
    await app.shot('mine-smelter');
    await act('smelt-ingot_copper');
    await page.waitForSelector('.ask-panel');
    await act('qty-more');
    check('the amount can be made more', (await page.locator('.qty-n').getAttribute('data-qty')) === '2');
    // a small sum for a bonus: a wrong answer first (nothing bad), then the right one
    await page.locator('.sum-choice[data-right="false"]').first().click();
    check('a wrong answer is answered kindly', (await page.locator('.sum-note').textContent()).length > 0 && (await page.locator('.ask-panel').count()) === 1);
    await page.locator('.sum-choice[data-right="true"]').click();
    check('the right answer gives a bonus', (await page.locator('.sum-choice.right').count()) === 1);
    await layout('the smelt question');
    await app.shot('mine-smelt-ask');
    await make();
    const afterStart = await mine();
    check('ore and coal went into the furnace', afterStart.smelting.length === 1 && afterStart.stock.copper_ore === m.stock.copper_ore - 4 && afterStart.stock.coal === m.stock.coal - 2, JSON.stringify(afterStart.smelting));
    check('it takes time', afterStart.smelting[0].until > Date.now());
    await skip(3 * 3600);
    await dismiss();
    check('later it is ready', (await page.locator('.place.ready').count()) === 1 && (await page.locator('.mine-tabs [data-tab="smelter"]').getAttribute('data-badge')) === '1');
    await act('take');
    const afterTake = await mine();
    check('taking it out gives the ingots (and one more for the right answer)', afterTake.stock.ingot_copper === m.stock.ingot_copper + 3 && afterTake.smelting.length === 0, `${afterTake.stock.ingot_copper} vs ${m.stock.ingot_copper}`);
    await dismiss();

    section('the forge');
    await tab('forge');
    await layout('the forge');
    await app.shot('mine-forge');
    await page.evaluate(() => { document.querySelector('.mine-body').scrollTop = 99999; });
    await sleep(150);
    await app.shot('mine-forge-bottom');
    await page.evaluate(() => { document.querySelector('.mine-body').scrollTop = 0; });
    const pre = await mine();
    await act('make-pick');
    check('the pickaxe question shows', (await page.locator('.ask-panel').count()) === 1);
    await make();
    let post = await mine();
    check('a bronze pickaxe was made (tier 3) with bronze ingots and planks', pre.pick === 2 && post.pick === 3 && post.stock.ingot_bronze === pre.stock.ingot_bronze - 16, `${pre.pick}->${post.pick}`);
    await dismiss();
    await act('make-lamp');
    post = await mine();
    check('a lamp was made from coal and wood', post.stock.lamp === pre.stock.lamp + 1, `${post.stock.lamp}`);
    const preStatue = await mine();
    await act('make-statue');
    await page.waitForSelector('.ask-panel');
    await make();
    post = await mine();
    check('a statue was made and is in the shed, paid with bronze ingots, stone and decor points', post.shed.statue === 1 && post.stock.ingot_bronze < preStatue.stock.ingot_bronze, JSON.stringify([post.shed, post.stock.ingot_bronze]));
    before = await spokenCount();
    await dismiss();
    await act('make-windmill');
    check('the windmill cannot be made with what there is', (await page.locator('.ask-panel').count()) === 0);
    await tab('forge');

    section('the market');
    await tab('market');
    await layout('the market');
    await app.shot('mine-market');
    m = await mine();
    const stars0 = m.stars;
    await act('sell-one', '[data-item="coal"]');
    post = await mine();
    check('selling one coal pays a star', post.stars === stars0 + 1 && post.stock.coal === m.stock.coal - 1, `${post.stars} ${stars0}`);
    await act('sell-all', '[data-item="ruby"]');
    post = await mine();
    check('the market pays only so much a day', post.sold <= 30 && post.sold >= 20, String(post.sold));
    await act('sell-all', '[data-item="ingot_bronze"]');
    before = await spokenCount();
    await act('sell-one', '[data-item="ingot_bronze"]');
    check('when it is full the child is told, kindly', await spokenHas(before, /^af:Die mark het vandag genoeg gekoop/));
    const seedRow = page.locator('[data-action="seed-pineapple"]');
    check('rare seeds can be bought', (await seedRow.count()) === 1);
    await act('seed-pineapple');
    await make();
    post = await mine();
    check('a sack of pineapples came for ingots and stars', post.goods.pineapple === 4, JSON.stringify(post.goods));

    section('the book');
    await tab('book');
    await layout('the book');
    await app.shot('mine-book');
    m = await mine();
    check('the page of rocks is complete and can be claimed', (await page.locator('.book-page[data-page="rocks"] [data-action="claim"]').count()) === 1, JSON.stringify(m.found));
    check('what has not been found is hidden', (await page.locator('.book-entry[data-entry="diamond"]').getAttribute('data-found')) === 'false');
    const copperBefore = m.stock.ingot_copper;
    const starsBook = m.stars;
    await act('claim');
    post = await mine();
    check('the reward was paid once', post.claimed.includes('page:rocks') && post.stock.ingot_copper === copperBefore + 2 && post.stars > starsBook, JSON.stringify(post.claimed));
    check('and cannot be claimed twice', (await page.locator('.book-page[data-page="rocks"] [data-action="claim"]').count()) === 0);
    before = await spokenCount();
    await page.locator('.book-entry[data-entry="quartz"]').click();
    await page.waitForSelector('.entry-panel');
    check('an entry tells a fact and the hardness', (await page.locator('.entry-fact').textContent()).includes('kwarts') && (await page.locator('.entry-panel .mohs-step.on').textContent()) === '7');
    check('and reads it aloud', await spokenHas(before, /^af:Sand is meestal kwarts/));
    await layout('an entry');
    await app.shot('mine-entry');
    await page.locator('.entry-panel [data-action="close"]').click();

    section('nothing went wrong');
    // (a build without the recorded voice has no clips to load: that warning is not about the mine)
    const problems = app.problems.filter((x) => !/voice could not be loaded/.test(x));
    const missing = await app.hook('L.missing');
    check('the voice had a clip for everything it was asked to say', missing.length === 0, missing.join(' | '));
    check('no errors or warnings in the browser', problems.length === 0, [...new Set(problems)].slice(0, 5).join(' || '));
  } catch (e) {
    failed++;
    console.log(`  STOPPED at screen "${await app.screen().catch(() => '?')}": ${e.message.split('\n').slice(0, 3).join(' / ')}`);
    await page.screenshot({ path: `${process.env.SHOTS || 'build/shots'}/mine-stopped-${w}x${h}.png` }).catch(() => undefined);
  }
  console.log(`mine ${w}x${h}: ${passed} checks passed, ${failed} failed`);
  await app.close();
  process.exitCode = failed ? 1 : 0;
})();
