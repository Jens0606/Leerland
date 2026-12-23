// The new things on "My Farm": the zoo-family look (shop drawer, bar that fits), the signs over things that want
// something, things flying to the store, the first steps in pictures, and levels for the buildings.
//   node tests/browser/farm-polish.cjs [width height]
const { open } = require('./lib.cjs');
const { bigFarm } = require('./farm-fixture.cjs');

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
  const shots = process.env.SHOTS || 'build/shots';
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots });
  const { page } = app;
  const phone = Number(w) <= 640;
  const sleep = (ms) => page.waitForTimeout(ms);
  const tool = (id) => page.locator(`.farm-tool[data-tool="${id}"]`);
  const still = () => page.evaluate(() => window.__leerland.farmApi.still(true));
  const dismiss = async () => {
    await sleep(200);
    for (let i = 0; i < 6 && (await page.locator('.farm-toast').count()); i++) {
      await page.evaluate(() => document.querySelectorAll('.farm-toast').forEach((t) => t.click()));
      await sleep(250);
    }
  };
  const gone = () => page.waitForFunction(() => !document.querySelector('.farm-panel'));
  async function reopen({ stars, farm }) {
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.seed('Toets', { stars, farm });
    await app.play('Toets', '2-3', 'normal');
    await app.openFarm();
    await still();
    await dismiss();
  }
  const fit = () => page.evaluate(() => ({
    wide: document.documentElement.scrollWidth - window.innerWidth,
    tall: document.documentElement.scrollHeight - window.innerHeight,
    bar: document.querySelector('.topbar').getBoundingClientRect().height,
    canvas: document.querySelector('.farm-canvas').getBoundingClientRect().height,
    stuck: [...document.querySelectorAll('.topbar button, .topbar h1, .farm-mats button')].filter((b) => { const q = b.getBoundingClientRect(); return q.width > 0 && (q.left < -1 || q.right > window.innerWidth + 1); }).map((b) => b.className),
  }));

  try {
    await app.start();

    section('a new farm, in the family of the zoo');
    await app.firstRun({ lang: 'af', children: [['Toets', 'lion']] });
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.play('Toets', '2-3', 'normal');
    await app.openFarm();
    await still();
    await dismiss();
    let f = await app.farm();
    let r = await fit();
    check('the bar fits on the width and the picture keeps its room', r.wide <= 0 && r.stuck.length === 0 && r.canvas > (phone ? 300 : 380), JSON.stringify(r));
    check('the bar is not tall (one row, two at the most on a phone)', r.bar < (phone ? 110 : 100), String(r.bar));
    const dock = await page.locator('.farm-tools').boundingBox();
    check('the dock is a plank with room round it', dock.x > 1 && dock.x + dock.width < Number(w) - 1, JSON.stringify(dock));
    await app.shot('new');

    section('the signs over what wants something');
    check('the empty field and the hungry hen each have a sign', f.pins.length === 2 && f.pins.some((p) => p.kind === 'seed') && f.pins.some((p) => p.kind === 'hungry'), JSON.stringify(f.pins));
    const sizes = await page.evaluate(() => [...document.querySelectorAll('.farm-pin')].filter((b) => b.style.display !== 'none').map((b) => { const q = b.getBoundingClientRect(); return [Math.round(q.width), Math.round(q.height)]; }));
    check('every sign is a button a finger wide', sizes.length >= 1 && sizes.every(([sw, sh]) => sw >= 44 && sh >= 44), JSON.stringify(sizes));
    const pinBox = async (kind) => {
      await page.waitForFunction((k) => [...document.querySelectorAll(`.farm-pin[data-pin="${k}"]`)].some((b) => b.style.display !== 'none' && b.style.transform), kind);
      return page.locator(`.farm-pin[data-pin="${kind}"]`).first().boundingBox();
    };
    const tapPin = async (kind) => {
      const b = await pinBox(kind);
      await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
      await sleep(350);
    };
    // the first steps: planting is next, and its sign pulses
    check('the first steps are shown, in pictures, and planting comes first', (await page.locator('.farm-steps:not([hidden]) .farm-step').count()) === 5 && (await page.locator('.farm-step.now').getAttribute('data-step')) === 'plant');
    check('the sign of the next step pulses', (await page.locator('.farm-pin.pin-next').getAttribute('data-pin')) === 'seed');
    await tapPin('seed');
    check('a tap on the sign of the empty field asks what to plant', (await page.locator('.seeds-panel').count()) === 1);
    await page.locator('.shop-card[data-crop="carrot"]').click();
    await gone();
    f = await app.farm();
    check('the carrot is planted and the steps move on to watering', f.items.find((i) => i.kind === 'field').crop === 'carrot' && (await page.locator('.farm-step.now').getAttribute('data-step')) === 'water' && (await page.locator('.farm-step[data-step="plant"]').getAttribute('data-done')) === 'true', JSON.stringify(f.steps));
    await sleep(300);
    check('the sign over the field is now a drop with the number of waterings', (await page.locator('.farm-pin[data-pin="thirsty"] .pin-text').textContent()) === '2');
    await tapPin('thirsty');
    f = await app.farm();
    check('a tap on the drop waters the plant', f.water === 7 && f.items.find((i) => i.kind === 'field').thirst === 1, `${f.water}`);
    await tapPin('thirsty');
    check('and again, then it is ripe, with its own sign', (await app.farm()).items.find((i) => i.kind === 'field').thirst === 0 && (await page.locator('.farm-pin[data-pin="ripe"]').count()) === 1);
    check('the step "feed the hen" is next', (await page.locator('.farm-step.now').getAttribute('data-step')) === 'feed');
    const flown = (await app.farm()).flights.started;
    await tapPin('ripe');
    f = await app.farm();
    check('a tap on the ripe sign picks it', f.stats.harvests === 1 && f.goods.carrot === 2 && f.xp >= 2, JSON.stringify(f.goods));
    check('what was picked flies to the store, and a star to the level', f.flights.started >= flown + 2, JSON.stringify(f.flights));
    await sleep(1200);
    f = await app.farm();
    check('and it has landed', f.flights.landed === f.flights.started, JSON.stringify(f.flights));
    check('the sign of the picked field is a seed again', (await page.locator('.farm-pin[data-pin="seed"]').count()) === 1);
    await tapPin('hungry');
    f = await app.farm();
    check('a tap on the hungry hen feeds her (corn is gone, an egg is waiting)', f.goods.corn === 1 && f.items.find((i) => i.kind === 'chicken').ready === true);
    check('the egg has a sign, and the steps say "collect"', (await page.locator('.farm-pin[data-pin="ready"]').count()) === 1 && (await page.locator('.farm-step.now').getAttribute('data-step')) === 'collect');
    await tapPin('ready');
    f = await app.farm();
    check('the egg is collected', f.goods.egg === 1 && f.stats.produce === 1, JSON.stringify(f.goods));
    check('the steps, once a crop was picked and an egg collected, go away', (await page.locator('.farm-steps').getAttribute('hidden')) !== null && f.stepsShown === false, JSON.stringify(f.steps));
    await app.shot('after-first-steps');

    section('a tap beside the sign still works, and a drag over a sign moves the picture');
    const before = (await app.farm()).zoom;
    const c = await page.locator('.farm-canvas').boundingBox();
    const hen = await pinBox('seed');
    const cx = hen.x + hen.width / 2;
    const cy = hen.y + hen.height / 2;
    await page.mouse.move(cx, cy);
    await page.mouse.down();
    await page.mouse.move(cx - 60, cy + 30, { steps: 6 });
    await page.mouse.up();
    await sleep(200);
    check('a drag that starts on a sign does not plant anything', (await page.locator('.seeds-panel').count()) === 0);
    check('the zoom is as it was', (await app.farm()).zoom === before && c.width > 0);

    section('the shop is a drawer');
    await app.tapTool('shop');
    await page.waitForSelector('.shop-panel');
    await sleep(500);
    const d = await page.locator('.dialog.shop-panel').boundingBox();
    const vp = page.viewportSize();
    if (phone) check('on a phone it is a sheet from the bottom with a strip of tabs on its left', Math.abs(d.y + d.height - vp.height) < 2 && d.width >= vp.width - 2 && d.height < vp.height * 0.8, JSON.stringify(d));
    else check('on a wide screen it is a drawer on the right side, the full height', Math.abs(d.x + d.width - vp.width) < 2 && d.height >= vp.height - 2 && d.width < vp.width * 0.85, JSON.stringify(d));
    const tabs = await page.locator('.shop-panel .tab').evaluateAll((els) => els.map((e) => { const q = e.getBoundingClientRect(); return { x: q.x, y: q.y, w: q.width, h: q.height }; }));
    check('the four tabs stand in a column, each a finger high', tabs.length === 4 && tabs.every((q, i) => q.h >= 44 && (i === 0 || (q.y > tabs[i - 1].y && Math.abs(q.x - tabs[0].x) < 8))), JSON.stringify(tabs));
    check('the cards are tall enough and the farm can still be seen', (await page.locator('.shop-card').first().boundingBox()).height >= 100);
    await page.locator('.tab[data-cat="animals"]').click();
    await sleep(200);
    check('another tab shows its things', (await page.locator('.shop-card[data-kind="chicken"]').count()) === 1);
    await app.shot('shop-drawer');
    await page.locator('.shop-panel [data-action="close"]').click();
    await gone();

    section('buildings have levels');
    await reopen({ stars: 400, farm: bigFarm({ workers: true }) });
    f = await app.farm();
    check('a big farm shows its signs, but not more than there is room for', f.pins.length > 8 && f.pins.length <= 36, String(f.pins.length));
    check('the first steps are gone on a farm that has grown', f.stepsShown === false);
    await app.tapItem('barn');
    await page.waitForSelector('.store-panel .building-card');
    await sleep(200);
    check('the barn opens the store with its own card: level 1, five stars', (await page.locator('.building-card[data-kind="barn"]').getAttribute('data-lvl')) === '1' && (await page.locator('.building-card .pip').count()) === 5 && (await page.locator('.building-card .pip.on').count()) === 1);
    check('the card shows what the next level gives (+1 egg to +2)', (await page.locator('.building-card .bld-now').getAttribute('data-text')) === '+1' && (await page.locator('.building-card .bld-next').getAttribute('data-text')) === '+2');
    const up = page.locator('.building-card [data-action="upgrade-building"]');
    check('the level up button says it can be done', (await up.getAttribute('data-check')) === 'ok', await up.getAttribute('data-check'));
    await app.shot('barn-level');
    const stars0 = (await app.farm()).stars;
    const planks0 = (await app.farm()).mats.plank;
    await up.click();
    await page.waitForSelector('.building-card[data-lvl="2"]');
    f = await app.farm();
    const barn = f.items.find((i) => i.kind === 'barn');
    check('level 2: the barn has it, the points and planks were paid', barn.lvl === 2 && f.stars < stars0 && f.mats.plank < planks0, JSON.stringify({ lvl: barn.lvl, stars: [stars0, f.stars], plank: [planks0, f.mats.plank] }));
    check('the card now shows two stars', (await page.locator('.building-card .pip.on').count()) === 2);
    await page.locator('.farm-panel [data-action="close"]').click();
    await gone();
    await app.tapItem('windpump');
    await page.waitForSelector('.building-panel .building-card');
    check('a wind pump opens its own card, with a drop of water', (await page.locator('.building-card .bld-now img').count()) === 1 && (await page.locator('.building-card .bld-now').getAttribute('data-text')) === '+1');
    await page.locator('.farm-panel [data-action="close"]').click();
    await gone();
    // a barn at level 3 gives a third egg
    await app.seed('Toets', { farm: { items: (await app.farm()).items.map((i) => (i.kind === 'barn' ? { ...i, lvl: 3 } : i)) } });
    await app.play('Toets', '2-3', 'normal');
    await app.openFarm();
    await still();
    await dismiss();
    f = await app.farm();
    check('the level is kept when the farm is opened again', f.items.find((i) => i.kind === 'barn').lvl === 3);
    await app.tapItem('barn');
    await page.waitForSelector('.building-card[data-lvl="3"]');
    check('at level 3 the farm level allows the next one only at 21: the button shows a lock', (await page.locator('.building-card [data-action="upgrade-building"]').getAttribute('data-check')) === 'farm');
    await page.locator('.farm-panel [data-action="close"]').click();
    await gone();

    section('workers show their level as stars');
    await app.tapTool('workers');
    await page.waitForSelector('.workers-panel');
    check('each worker has five stars, one lit', (await page.locator('.team-member[data-job="lumberjack"] .pip').count()) === 5 && (await page.locator('.team-member[data-job="lumberjack"] .pip.on').count()) === 1);
    check('and the upgrade button is still there', (await page.locator('.team-member [data-action="upgrade"]').count()) === 4);
    await app.shot('workers');
    await page.locator('.farm-panel [data-action="close"]').click();
    await gone();

    section('placing: round buttons floating over the dock, the picture does not jump');
    const canvas0 = await page.locator('.farm-canvas').boundingBox();
    await app.tapTool('shop');
    await page.waitForSelector('.shop-panel');
    await page.locator('.tab[data-cat="plants"]').click();
    await page.locator('.shop-card[data-kind="field"]').click();
    await page.waitForSelector('.farm-modebar:not([hidden])');
    await sleep(300);
    const canvas1 = await page.locator('.farm-canvas').boundingBox();
    check('the picture keeps its size while something is being placed', Math.abs(canvas0.height - canvas1.height) < 2 && Math.abs(canvas0.width - canvas1.width) < 2, `${canvas0.height} -> ${canvas1.height}`);
    const ok = await page.locator('.mode-done').boundingBox();
    const no = await page.locator('.mode-cancel').boundingBox();
    check('the tick and the cross are big round buttons', ok.width >= 56 && Math.abs(ok.width - ok.height) < 2 && no.width >= 56 && Math.abs(no.width - no.height) < 2, JSON.stringify({ ok, no }));
    check('and they are on the screen, over the dock', ok.y + ok.height <= vp.height && no.y + no.height <= vp.height && ok.y > vp.height - 200);
    check('signs are hidden while placing', (await page.locator('.farm-pins').getAttribute('hidden')) !== null);
    await app.shot('placing');
    await page.locator('.mode-cancel').click();
    await sleep(200);
    check('cancelling brings the dock and the signs back, with the "build" row still out (the area remembers)', (await tool('shop').isVisible()) && (await app.farm()).drawer === 'build' && (await app.farm()).lastTool.build === 'shop' && (await page.locator('.farm-pins').getAttribute('hidden')) === null);
    check('the row of tools stands above the bar and the picture kept its size', (await page.locator('.farm-drawer').boundingBox()).y + 2 < (await page.locator('.farm-tabs').boundingBox()).y && Math.abs((await page.locator('.farm-canvas').boundingBox()).height - canvas0.height) < 2);
    await app.tapItem('field');
    await sleep(200);
    check('a tap on the farm folds the row again', (await app.farm()).drawer === null);
    if (await page.locator('.seeds-panel').count()) await app.closePanel();

    section('the water chip leads to the jobs');
    await page.locator('.water-chip').click();
    await page.waitForSelector('.jobs-panel');
    check('a tap on the water opens the jobs, where water is earned', (await page.locator('.jobs-panel [data-action="play"]').count()) === 1);
    await page.locator('.farm-panel [data-action="close"]').click();
    await gone();

    section('nothing is missing, nothing went wrong');
    const missing = await app.hook('L.missing');
    check('the voice had a clip for everything it was asked to say', missing.length === 0, missing.join(' | '));
    check('no errors or warnings in the browser', app.problems.length === 0, [...new Set(app.problems)].slice(0, 5).join(' || '));
  } catch (e) {
    failed++;
    console.log(`  STOPPED at screen "${await app.screen().catch(() => '?')}": ${e.message.split('\n')[0]}`);
    await page.screenshot({ path: `${shots}/farm-polish-stopped-${w}x${h}.png` }).catch(() => undefined);
  }
  console.log(`farm-polish ${w}x${h}: ${passed} checks passed, ${failed} failed`);
  await app.close();
  process.exitCode = failed ? 1 : 0;
})();
