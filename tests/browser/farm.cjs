// Checks "My Farm" (the angled world on a canvas) in a real browser:
//   node tests/browser/farm.cjs [width height]
// (needs the built site to be served, see lib.cjs)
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
  const app = await open({ width: Number(w), height: Number(h), touch: true });
  const { page } = app;
  const shots = process.env.SHOTS || 'build/shots';
  const sleep = (ms) => page.waitForTimeout(ms);
  const spokenCount = async () => (await app.hook('L.spoken')).length;
  const spokenHas = (n, test) => page.waitForFunction(([from, src]) => window.__leerland.spoken.slice(from).some((x) => new RegExp(src).test(x)), [n, test.source], { timeout: 8000 }).then(() => true).catch(() => false);
  const item = async (kind) => (await app.farm()).items.find((i) => i.kind === kind);
  const tool = (id) => page.locator(`.farm-tool[data-tool="${id}"]`);
  const openTool = async (id) => {
    await app.tapTool(id);
    await page.waitForSelector('.farm-panel');
    await sleep(150);
  };
  const still = (on = true) => page.evaluate((o) => window.__leerland.farmApi.still(o), on);
  const gone = () => page.waitForFunction(() => !document.querySelector('.farm-panel'));
  const mode = async () => (await app.farm()).mode;
  /** Opens the farm again with a farm laid over the stored one. */
  async function reopen({ stars, farm, keepToasts = false }) {
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.seed('Toets', { stars, farm });
    await app.play('Toets', '2-3', 'normal');
    await app.openFarm();
    await still();
    if (!keepToasts) await dismiss();
  }
  /** Level-up and medal pop-ups would be in the way of the taps. */
  async function dismiss() {
    await sleep(200);
    for (let i = 0; i < 6 && (await page.locator('.farm-toast').count()); i++) {
      await page.evaluate(() => document.querySelectorAll('.farm-toast').forEach((t) => t.click()));
      await sleep(250);
    }
  }
  /** The shop: open a tab and choose a card. */
  async function choose(cat, id) {
    await openTool('shop');
    await page.locator(`.tab[data-cat="${cat}"]`).click();
    await sleep(150);
    await page.locator(`.shop-card[data-kind="${id}"]`).click();
  }

  /** Nothing may stick out sideways, nothing to tap may be tiny, and a pop-up must be on the screen whole. */
  async function layout(where) {
    const r = await page.evaluate(() => {
      const wide = document.documentElement.scrollWidth - window.innerWidth;
      const tall = document.documentElement.scrollHeight - window.innerHeight;
      const small = [...document.querySelectorAll('button, a.btn')].filter((b) => {
        const q = b.getBoundingClientRect();
        return q.width > 0 && !b.matches('.pop, .hop, .wet, .drive') && (q.width < 40 || q.height < 40);
      }).map((b) => `${b.className} ${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}`);
      const out = [...document.querySelectorAll('button, a.btn, h1, h2')].filter((b) => {
        const scroller = b.closest('.card-grid, .rows, .album-body, .farm-tools, .store-body, .farm-mats');
        const q = b.getBoundingClientRect();
        if (q.width === 0) return false;
        if (q.left < -1 || q.right > window.innerWidth + 1) return !scroller;
        return !scroller && (q.top < -1 || q.bottom > window.innerHeight + 1);
      }).map((b) => b.className || b.tagName);
      const panel = document.querySelector('.farm-panel');
      const p = panel ? panel.getBoundingClientRect() : null;
      const panelOut = p ? p.top < -1 || p.left < -1 || p.bottom > window.innerHeight + 1 || p.right > window.innerWidth + 1 : false;
      const pics = [...document.querySelectorAll('img.pic')].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src'));
      const cv = document.querySelector('.farm-canvas');
      const c = cv ? cv.getBoundingClientRect() : null;
      return { wide, tall, small, out, panelOut, pics, canvas: c ? [Math.round(c.width), Math.round(c.height)] : null };
    });
    check(`${where}: fits the screen`, r.wide <= 0 && r.tall <= 0, `${r.wide}px too wide, ${r.tall}px too tall`);
    check(`${where}: nothing to tap is tiny`, r.small.length === 0, r.small.slice(0, 6).join(', '));
    check(`${where}: nothing sticks out`, r.out.length === 0, r.out.slice(0, 6).join(', '));
    check(`${where}: the pop-up is on the screen whole`, !r.panelOut);
    check(`${where}: every picture is there`, r.pics.length === 0, r.pics.slice(0, 4).join(', '));
    check(`${where}: the picture of the farm has room`, Boolean(r.canvas) && r.canvas[0] >= 200 && r.canvas[1] >= 120, String(r.canvas));
  }

  try {
    await app.start();

    section('a new farm');
    await app.firstRun({ lang: 'af', children: [['Toets', 'lion'], ['Maatjie', 'zebra']] });
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.play('Toets', '2-3', 'normal');
    const tile = page.locator('[data-island="farm"]');
    check('the map shows the farm, with the water that is waiting', (await tile.count()) === 1 && (await tile.getAttribute('data-water')) === '8');
    let before = await spokenCount();
    await app.openFarm();
    await still();
    check('the first visit explains what to do', await spokenHas(before, /^af:Tik op die boom of klip om te werk\.$/));
    let f = await app.farm();
    const kinds = f.items.map((i) => i.kind);
    check('a tent, a field and a chicken in a pen, on one piece of land', kinds.includes('tent') && kinds.includes('field') && kinds.includes('chicken') && kinds.includes('gate') && f.plots.length === 1 && f.level === 1 && f.stars === 0, kinds.join(','));
    check('the pen holds the chicken', f.pens.length === 1 && f.pens[0].used === 1 && f.pens[0].capacity >= 3, JSON.stringify(f.pens));
    check('some wood to start with', f.mats.wood === 8);
    check('the bar shows the level, the water and the stars', (await page.locator('.level-chip').getAttribute('data-level')) === '1' && (await page.locator('.water-chip').getAttribute('data-water')) === '8');
    check('the dock has four areas: build, work, things and the album', (await page.locator('.farm-tab').count()) === 4 && (await page.locator('.farm-tab[data-tab="build"]').getAttribute('data-tools')) === 'shop pen move');
    check('and no row of tools is out yet', (await page.locator('.farm-drawer').isHidden()) && (await app.farm()).drawer === null);
    await page.locator('.stash-chip').click();
    await sleep(200);
    check('a tap on the store chip opens its pocket, with the materials and the four kinds of points', (await page.locator('.farm-stash').isVisible()) && (await page.locator('.farm-stash .mat-chip[data-mat="wood"]').getAttribute('data-count')) === '8' && (await page.locator('.farm-stash .wallet-item[data-kind]').count()) === 4, (await page.locator('.farm-stash').innerHTML()).slice(0, 200));
    check('the chip itself shows the wood', (await page.locator('.stash-chip .stash-wood').textContent()).trim() === '8');
    await page.locator('.stash-chip').click();
    await sleep(150);
    check('a second tap folds the pocket', await page.locator('.farm-stash').isHidden());
    await app.openArea('orders');
    check('there are no orders yet', (await tool('orders').count()) === 0 && (await tool('workers').count()) === 1 && (await app.farm()).drawer === 'work');
    check('"things" holds only the store at this level (no kitchen yet), so a tap on it opens the store at once', (await page.locator('.farm-tab[data-tab="things"]').getAttribute('data-tools')) === 'store');
    await page.locator('.farm-tab[data-tab="things"]').click();
    await page.waitForSelector('.store-panel');
    check('(the store is open, and the row of the other area is folded)', (await page.locator('.store-panel').count()) === 1 && (await app.farm()).drawer === null);
    await app.closePanel();
    await app.openArea('jobs');
    await app.openArea('shop');
    check('opening another area closes the first', (await app.farm()).drawer === 'build' && (await page.locator('.farm-tab.on').count()) === 1 && (await tool('shop').count()) === 1 && (await tool('jobs').count()) === 0);
    await page.locator('.farm-tab[data-tab="build"]').click();
    await sleep(150);
    check('a tap on the open area folds its row', (await app.farm()).drawer === null);
    check('the land next to the farm is for sale', f.forSale.length === 4 && f.landPrice === 10, `${f.forSale} ${f.landPrice}`);
    await layout('the farm');
    await app.shot('farm-new');

    section('planting, watering and harvesting');
    before = await spokenCount();
    await app.tapItem('field');
    await page.waitForSelector('.seeds-panel');
    check('tapping the empty field asks what to plant', await spokenHas(before, /^af:Wat wil jy plant\?$/));
    check('only carrots and corn at the start', (await page.locator('.shop-card[data-crop][data-check="ok"]').evaluateAll((els) => els.map((e) => e.dataset.crop).join(' '))) === 'carrot corn');
    await layout('choosing seeds');
    await page.locator('.shop-card[data-crop="carrot"]').click();
    await gone();
    check('the carrot is planted', (await item('field')).crop === 'carrot' && (await item('field')).thirst === 2);
    await app.tapItem('field');
    check('one tap gives one drop of water', (await app.farm()).water === 7 && (await item('field')).thirst === 1);
    await app.tapItem('field');
    check('after enough water it is ripe', (await item('field')).thirst === 0);
    await app.tapItem('field');
    f = await app.farm();
    check('harvesting puts the carrots in the store and gives farm points', f.goods.carrot === 2 && f.xp === 2 && f.stats.harvests === 1 && !(await item('field')).crop && f.water === 6, JSON.stringify({ goods: f.goods, xp: f.xp, water: f.water }));

    section('the chicken');
    await app.tapItem('chicken');
    check('the chicken eats corn', (await app.farm()).goods.corn === 1 && (await item('chicken')).ready === true);
    await app.tapItem('chicken');
    f = await app.farm();
    check('and gives an egg', f.goods.egg === 1 && !(await item('chicken')).ready && f.stats.produce === 1);

    section('chopping with your own hands');
    await dismiss();
    const treeAt = await page.evaluate(() => window.__leerland.farmApi.nodeNear(4, 4, 'tree'));
    check('there are trees to be found', Boolean(treeAt));
    const wood0 = (await app.farm()).mats.wood;
    for (let i = 0; i < 3; i++) {
      await app.look(treeAt.x, treeAt.y, 1.1);
      await app.tapTile(treeAt.x, treeAt.y, 150);
    }
    f = await app.farm();
    check('three taps fell a tree, and it gives two pieces of wood', f.mats.wood === wood0 + 2 && f.stats.gathered === 2, `${wood0} -> ${f.mats.wood}`);
    const next = await page.evaluate(([x, y]) => window.__leerland.farmApi.nodeNear(x, y, 'tree'), [treeAt.x, treeAt.y]);
    check('the tree is gone', next && (next.x !== treeAt.x || next.y !== treeAt.y));
    check('and the wood shows on the store chip in the bar', (await page.locator('.stash-chip .stash-wood').textContent()).trim() === String(wood0 + 2));

    section('the water runs out: only the games bring more');
    let xpBase = 0;
    await reopen({ stars: 0, farm: { water: 0 } });
    await app.tapItem('field');
    await page.locator('.shop-card[data-crop="carrot"]').click();
    await gone();
    before = await spokenCount();
    await app.tapItem('field');
    await page.waitForSelector('.no-water');
    check('without water the farm says how to get more', await spokenHas(before, /^af:Die water is op\. Speel 'n speletjie om nog water te verdien\.$/) && (await item('field')).thirst === 2);
    await layout('no water');
    xpBase = (await app.farm()).xp;
    await page.locator('.no-water [data-action="play"]').click();
    await app.waitScreen('map');
    check('and its button goes to the games', (await tile.getAttribute('data-water')) === '0');

    section('a round of a game brings water and moves the jobs on');
    await app.seed('Toets', { farm: { jobs: [
      { id: 900, type: 'games', goal: 1, done: 0, games: [], water: 3, xp: 6 },
      { id: 901, type: 'stars', goal: 30, done: 0, water: 30, xp: 60 },
      { id: 902, type: 'island', island: 'reading', goal: 2, done: 0, water: 6, xp: 12 },
    ] } });
    await app.play('Toets', '2-3', 'normal');
    await app.openGame('maths', 'count');
    await app.playRound();
    const won = Number(await page.locator('.results').getAttribute('data-stars'));
    const drops = Number(await page.locator('.water-won').getAttribute('data-water'));
    check('the results show the water for the farm', drops === 2 + won, `${drops} drops for ${won} stars`);
    await page.locator('.water-won').click();
    await app.waitScreen('farm');
    await page.waitForFunction(() => window.__leerland.farm && window.__leerland.farmApi);
    check('a tap on the water goes to the farm', (await app.farm()).water === drops);
    await page.locator('.topbar .back').click();
    await app.waitScreen('island');
    await page.locator('.topbar .back').click();
    await app.waitScreen('map');
    check('the map shows the new water', (await tile.getAttribute('data-water')) === String(drops));
    await app.openFarm();
    await still();
    f = await app.farm();
    check('the farm has the water, the stars and farm points for the round', f.water === drops && f.xp === xpBase + 2 * won && f.stats.rounds === 1, JSON.stringify({ water: f.water, stars: f.stars, xp: f.xp }));
    check('the jobs moved on', f.jobs.find((j) => j.id === 900).done === 1 && f.jobs.find((j) => j.id === 901).done === won && f.jobs.find((j) => j.id === 902).done === 0);
    check('a finished job shows on the "work" area', Number(await page.locator('.farm-tab[data-tab="work"]').getAttribute('data-badge')) >= f.jobs.filter((j) => j.done >= j.goal).length && f.jobs.find((j) => j.id === 900).done >= 1);
    await app.openArea('jobs');
    check('and on the jobs button in its row', Number(await tool('jobs').getAttribute('data-badge')) === f.jobs.filter((j) => j.done >= j.goal).length);
    await openTool('jobs');
    check('three jobs are listed, and the job of the day as a fourth', (await page.locator('.row.job[data-day=""]').count()) === 3 && (await page.locator('.row.job').count()) === 4);
    await layout('the jobs');
    before = await spokenCount();
    await page.locator('.row.job[data-day=""][data-job="island"] [data-action="claim"]').click();
    check('a job that is not finished says so', await spokenHas(before, /^af:Hierdie taak is nog nie klaar nie\.$/) && (await app.farm()).water === drops);
    await page.locator('.row.job[data-day=""][data-job="games"] [data-action="claim"]').click();
    await sleep(300);
    f = await app.farm();
    check('a finished job pays water and farm points, and a new job comes', f.water === drops + 3 && f.xp === xpBase + 2 * won + 6 && f.stats.jobs === 1 && f.jobs.filter((j) => j.day === undefined).length === 3 && !f.jobs.some((j) => j.id === 900));
    await page.locator('.farm-panel [data-action="play"]').click();
    await app.waitScreen('map');

    section('more land, a pen of your own, and an animal in it');
    // the next piece of land has been cleared of wild things, so that a pen can be drawn on it
    const clear = {};
    for (let x = 8; x < 16; x++) for (let y = 0; y < 8; y++) clear[`${x},${y}`] = Date.now();
    await reopen({ stars: 150, farm: { xp: 3850, water: 20, mats: { wood: 30, stone: 10, clay: 4, plank: 0, brick: 0 }, cleared: clear, jobs: [] } });
    f = await app.farm();
    check('level twenty, one piece of land, and stars to spend', f.level === 20 && f.plots.length === 1 && f.stars === 150);
    await app.look(11, 3, 0.8);
    before = await spokenCount();
    await app.tapTile(11, 3, 300);
    const offer = await page.locator('.farm-actions [data-action="buy-land"]').count();
    check('tapping the land for sale selects it, and the bar offers to buy', offer === 1 && (await page.locator('[data-action="buy-land"]').getAttribute('data-price')) === '10' && await spokenHas(before, /^af:Hierdie grond is te koop\.$/), `${offer} ${JSON.stringify((await app.farm()).selected)} ${await page.locator('.farm-actions').innerHTML()}`);
    await layout('land selected');
    await page.locator('[data-action="buy-land"]').click();
    await page.waitForSelector('.land-panel');
    check('buying asks first', await spokenHas(before, /^af:Wil jy hierdie grond koop\?$/) && (await app.farm()).plots.length === 1);
    await layout('buying land');
    await page.locator('[data-action="buy-land-yes"]').click();
    await gone();
    f = await app.farm();
    check('the farm is bigger, the stars are paid, and the next piece costs more', f.plots.length === 2 && f.stars === 140 && f.landPrice === 15, JSON.stringify({ plots: f.plots, stars: f.stars, price: f.landPrice }));

    // an animal needs a pen: the shop first shows what it needs
    before = await spokenCount();
    await choose('animals', 'cow');
    await page.waitForSelector('.guide-panel');
    check('a cow: the shop first shows what it needs, and offers a ready pen', await spokenHas(before, /^af:Hierdie dier het nodig:$/) && (await page.locator('.guide-panel[data-kind="cow"] [data-action="ready-pen"]').count()) === 1);
    before = await spokenCount();
    await page.locator('[data-action="place-animal"]').click();
    check('without a pen to stand in, "place it" says that it needs a pen', await spokenHas(before, /^af:Hierdie dier het 'n kampie nodig\. Bou eers 'n heining met 'n hek\.$/) && (await mode()) === 'play' && !(await app.farm()).items.some((i) => i.kind === 'cow'));
    await app.closePanel();

    // the pen: a ring of fence drawn with one finger, a gate in the front
    await dismiss();
    await app.tapTool('pen');
    check('the pen button starts drawing', (await mode()) === 'pen' && (await page.locator('.farm-modebar').isVisible()));
    await app.look(11, 3, 0.7);
    const a = await app.tileAt(9, 1);
    const b = await app.tileAt(13, 5);
    await page.mouse.move(a.x, a.y);
    await page.mouse.down();
    await page.mouse.move((a.x + b.x) / 2, (a.y + b.y) / 2, { steps: 6 });
    await page.mouse.move(b.x, b.y, { steps: 6 });
    await sleep(100);
    await page.mouse.up();
    await sleep(150);
    check('the cost is shown', (await page.locator('.farm-modebar .mat-cost[data-mat="wood"]').count()) === 1 && (await page.locator('.farm-modebar .price').count()) === 1);
    check('and the tick lights up', (await page.locator('[data-action="mode-done"]').getAttribute('data-ok')) === 'true');
    await layout('drawing a pen');
    await app.shot('farm-pen-drawing');
    await page.locator('[data-action="mode-done"]').click();
    await sleep(300);
    f = await app.farm();
    check('the pen is built, with one gate more', f.items.filter((i) => i.kind === 'gate').length === 2 && f.items.filter((i) => i.kind === 'fence').length === 13 + 15, `${f.items.filter((i) => i.kind === 'fence').length} fences`);
    check('the stars and the wood are paid', f.stars === 140 - 4 && f.mats.wood === 30 - 17, JSON.stringify({ stars: f.stars, wood: f.mats.wood }));
    check('a second pen, with room for animals', f.pens.length === 2 && f.pens.some((q) => q.capacity >= 4 && q.used === 0), JSON.stringify(f.pens));

    check('with wood and points left the pen tool stays on for the next pen', (await mode()) === 'pen');
    await page.locator('[data-action="mode-cancel"]').click();
    check('the cross ends it', (await mode()) === 'play');
    await choose('animals', 'cow');
    await page.waitForSelector('.guide-panel');
    await page.locator('[data-action="place-animal"]').click();
    await gone();
    check('with a pen the cow can be placed', (await mode()) === 'place' && (await app.farm()).placing === 'cow');
    await app.look(11, 3, 1);
    await app.tapTile(11, 3);
    check('in the pen the tick lights up', (await page.locator('[data-action="mode-done"]').getAttribute('data-ok')) === 'true');
    await page.locator('[data-action="mode-done"]').click();
    await sleep(300);
    f = await app.farm();
    check('the cow stands in the pen and is paid for', f.items.some((i) => i.kind === 'cow') && f.stars === 136 - 15 && f.pens.some((q) => q.used === 3), JSON.stringify({ stars: f.stars, pens: f.pens }));
    await app.shot('farm-cow-in-pen');
    await app.tapItem('cow');
    f = await app.farm();
    check('tapping the cow selects it, and the bar offers to move it', (await page.locator('.farm-actions [data-action="move"]').count()) === 1 && f.selected && f.selected.type === 'item');
    // (a hungry cow with no wheat in the store shows her checklist, see farm-needs.cjs)
    check('the hungry cow shows what she needs', (await page.locator('.needs-panel').count()) === 1);
    await app.closePanel();

    section('moving and putting away');
    await page.locator('.farm-actions [data-action="move"]').click();
    check('moving picks it up', (await mode()) === 'place' && (await app.farm()).placing === 'cow');
    await page.locator('[data-action="mode-cancel"]').click();
    check('cancelling leaves it where it was', Boolean(await item('cow')) && (await mode()) === 'play');
    await app.tapItem('cow');
    if (await page.locator('.needs-panel').count()) await app.closePanel();
    await page.locator('.farm-actions [data-action="put-away"]').click();
    await sleep(300);
    f = await app.farm();
    check('an animal can be put away, and waits in the shed', !f.items.some((i) => i.kind === 'cow') && f.shed.cow === 1);
    check('the chicken is still in its pen', Boolean(await item('chicken')));
    // (a side piece: a corner post can come out without opening the pen)
    const post = (await app.farm()).items.find((i) => i.kind === 'fence' && i.x === 1 && i.y === 5);
    await app.tapItem(post.id);
    check('a piece of fence that keeps an animal in cannot be put away', (await page.locator('[data-action="put-away"]').count()) === 0 || (await page.locator('[data-action="put-away"]').isDisabled()));
    await app.tapItem('tent');
    check('the house cannot be put away', (await page.locator('[data-action="put-away"]').count()) === 0);
    await app.closePanel();

    section('moving several things together');
    await app.tapTool('move');
    check('the move button starts picking things up', (await mode()) === 'multi' && (await app.farm()).group.step === 'pick' && (await page.locator('[data-action="mode-done"]').getAttribute('data-ok')) === 'false');
    await layout('picking things to move');
    const hen = await item('chicken');
    const henAt = { x: hen.x, y: hen.y };
    await app.tapItem('chicken');
    f = await app.farm();
    check('tapping the chicken picks it up; the tick lights up', f.group.ids.length === 1 && (await page.locator('[data-action="mode-done"]').getAttribute('data-ok')) === 'true');
    await app.tapItem('chicken');
    check('tapping it again puts it down', (await app.farm()).group.ids.length === 0);
    await app.tapItem('chicken');
    await page.locator('[data-action="whole-pen"]').click();
    f = await app.farm();
    check('"the whole pen" picks the fence, the gate and the chicken', f.group.ids.length >= 10 && f.group.ids.includes(hen.id), `${f.group.ids.length}`);
    await app.tapItem('tent');
    check('the house cannot be picked up', !(await app.farm()).group.ids.includes((await item('tent')).id));
    await page.locator('[data-action="mode-done"]').click();
    check('the tick moves on to choosing the place', (await app.farm()).group.step === 'drop');
    await app.tapItem('tent');
    check('on top of the house it does not fit', (await app.farm()).group.ok === false && (await page.locator('[data-action="mode-done"]').getAttribute('data-ok')) === 'false');
    let found = null;
    outer: for (let y = 0; y < 16; y += 2) {
      for (let x = 0; x < 16; x += 2) {
        await app.look(x, y, 1);
        await app.tapTile(x, y);
        if ((await app.farm()).group.ok === true) { found = { x, y }; break outer; }
      }
    }
    check('somewhere on the land the whole pen fits', found !== null);
    if (found) {
      await page.locator('[data-action="mode-done"]').click();
      await sleep(300);
      f = await app.farm();
      const now = f.items.find((i) => i.id === hen.id);
      check('the pen and the chicken moved together, and the chicken is still inside a pen', (await mode()) === 'play' && (now.x !== henAt.x || now.y !== henAt.y) && f.pens.some((q) => q.animals.includes(hen.id)), JSON.stringify({ henAt, now: { x: now.x, y: now.y } }));
    } else await page.locator('[data-action="mode-cancel"]').click();
    check('back to playing', (await mode()) === 'play');

    section('a worker for the farm');
    await openTool('workers');
    check('four workers can be hired; the first two now', (await page.locator('.shop-card[data-worker]').count()) === 4 && (await page.locator('.shop-card[data-worker="lumberjack"]').getAttribute('data-check')) === 'ok' && (await page.locator('.shop-card[data-worker="miner"]').getAttribute('data-check')) === 'ok');
    await layout('the workers');
    await page.locator('.shop-card[data-worker="lumberjack"]').click();
    await page.waitForSelector('.hire-panel');
    await layout('hiring');
    const wood1 = (await app.farm()).mats.wood;
    before = await spokenCount();
    await page.locator('[data-action="hire-yes"]').click();
    await gone();
    f = await app.farm();
    check('the lumberjack is hired and paid for', f.workers.length === 1 && f.workers[0].job === 'lumberjack' && f.stars === 121 - 12 && await spokenHas(before, /^af:Jou nuwe werker is aan die werk!$/), JSON.stringify({ workers: f.workers.length, stars: f.stars }));
    await app.wait(150);
    f = await app.farm();
    check('he walks to the trees, chops and brings the wood', f.mats.wood > wood1 && f.stats.gathered > 0, JSON.stringify({ wood: f.mats.wood, was: wood1, reason: f.workers[0].reason }));

    await openTool('workers');
    check('the team shows each worker with a level and a button to make them better', (await page.locator('.team-member[data-job="lumberjack"][data-lvl="1"]').count()) === 1 && (await page.locator('.team-member [data-action="upgrade"]').count()) === 1);
    await layout('the team');
    await app.closePanel();

    section('the store, the workshop and the materials');
    await reopen({ stars: 137, farm: { ...bigFarm(), orders: [{ id: 800, wants: [{ good: 'carrot', count: 2 }, { good: 'egg', count: 1 }], xp: 9 }, { id: 801, wants: [{ good: 'watermelon', count: 5 }], xp: 12 }], jobs: [] } });
    f = await app.farm();
    check('a big farm: level twenty, nine pieces of land, many pens', f.level === 20 && f.plots.length === 9 && f.pens.length >= 5, JSON.stringify({ plots: f.plots.length, pens: f.pens.length }));
    check('there is a lot on it', f.items.length > 60);
    await app.look(2, 4, 0.5);
    await app.wait(8);
    await layout('a big farm');
    await app.shot('farm-big');
    await openTool('store');
    check('the store shows the materials and the goods', (await page.locator('.card-grid.mats [data-mat]').count()) >= 4 && (await page.locator('.good-card[data-good="carrot"]').getAttribute('data-count')) === '9');
    await layout('the store');
    let m = (await app.farm()).mats;
    await page.locator('[data-action="craft-sawmill"]').click();
    await sleep(300);
    f = await app.farm();
    check('the sawmill turns two wood into a plank', f.mats.plank === m.plank + 1 && f.mats.wood === m.wood - 2, JSON.stringify(f.mats));
    m = f.mats;
    await page.locator('[data-action="craft-kiln"]').click();
    await sleep(300);
    f = await app.farm();
    check('the kiln turns two clay into a brick', f.mats.brick === m.brick + 1 && f.mats.clay === m.clay - 2, JSON.stringify(f.mats));
    await app.closePanel();

    section('orders');
    check('an order that can be filled shows on the "work" area', Number(await page.locator('.farm-tab[data-tab="work"]').getAttribute('data-badge')) >= 1);
    await app.openArea('orders');
    check('and on the orders button', Number(await tool('orders').getAttribute('data-badge')) >= 1);
    await openTool('orders');
    check('three orders wait', (await page.locator('.row.order').count()) === 3);
    await layout('the orders');
    before = await spokenCount();
    await page.locator('.row.order[data-order="801"] [data-action="deliver"]').click();
    check('an order that is not complete says so', await spokenHas(before, /^af:Jy het nog nie alles vir hierdie bestelling nie\.$/) && (await app.farm()).stats.orders === 12);
    before = await spokenCount();
    await page.locator('.row.order[data-order="801"] .want').first().click();
    check('tapping a picture in an order says what it is', await spokenHas(before, /^af:waatlemoen$/));
    const xp0 = (await app.farm()).xp;
    before = await spokenCount();
    await page.locator('.row.order[data-order="800"] [data-action="deliver"]').click();
    await sleep(300);
    f = await app.farm();
    check('a full order is delivered for farm points, and a new one comes', f.goods.carrot === 7 && f.goods.egg === 4 && f.xp === xp0 + 9 && f.stats.orders === 13 && f.orders.length === 3 && !f.orders.some((o) => o.id === 800) && await spokenHas(before, /^af:Dankie! Die bestelling is afgelewer\.$/));
    await app.closePanel();

    section('the kitchen');
    await openTool('kitchen');
    await layout('the kitchen');
    before = await spokenCount();
    const corn0 = (await app.farm()).goods.corn;
    await page.locator('.row.recipe[data-recipe="popcorn"] [data-action="cook"]').click();
    await sleep(300);
    f = await app.farm();
    check('popcorn is made from corn', f.goods.popcorn === 1 && f.goods.corn < corn0 && f.stats.cooked === 10 && await spokenHas(before, /^af:Dit is klaar!$/));
    await app.closePanel();
    await app.tapItem('oven');
    await page.waitForSelector('.kitchen-panel');
    check('the oven opens the kitchen too', (await page.locator('.kitchen-panel').count()) === 1);
    await app.closePanel();
    await app.tapItem('truck');
    await page.waitForSelector('.orders-panel');
    check('and the truck the orders', (await page.locator('.orders-panel').count()) === 1);
    await app.closePanel();
    await app.tapItem('storehouse');
    await page.waitForSelector('.store-panel');
    check('the storehouse opens the store', (await page.locator('.store-panel').count()) === 1);
    await app.closePanel();

    section('the tractor, the pets and the other animals');
    await app.tapItem('tractor');
    f = await app.farm();
    check('the tractor harvests what is ripe and waters the rest', f.stats.harvests > 130, JSON.stringify(f.stats));
    before = await spokenCount();
    const xp1 = f.xp;
    await app.tapItem('dog');
    check('a pet eats a treat and gives farm points', await spokenHas(before, /^af:Lekker!$/) && (await app.farm()).xp > xp1);
    await app.tapItem('duck');
    check('the duck has a feather ready, and the barn doubles it', (await app.farm()).goods.feather === 2);
    before = await spokenCount();
    await app.tapItem('scarecrow');
    check('other things say their name', await spokenHas(before, /^af:voëlverskrikker$/));
    await app.tapItem('lion');
    check('a big animal can be tapped like the small ones', (await app.farm()).selected?.type === 'item');
    if (await page.locator('.needs-panel').count()) await app.closePanel();

    section('workers');
    await reopen({ stars: 0, farm: { ...bigFarm({ workers: true }), workers: bigFarm({ workers: true }).workers } });
    f = await app.farm();
    check('four kinds of workers are on the farm', f.workers.length === 4 && ['lumberjack', 'miner', 'herder', 'gardener'].every((j) => f.workers.some((q) => q.job === j)));
    const gathered = f.stats.gathered;
    await app.wait(240);
    f = await app.farm();
    check('they keep working: wood and stone come in', f.stats.gathered > gathered, JSON.stringify({ gathered: f.stats.gathered, was: gathered }));
    await app.look(2, 4, 1);

    section('near, far and moving about');
    await app.look(0, 0, 1);
    const z1 = (await app.farm()).zoom;
    await page.locator('[data-action="zoom-out"]').click();
    await sleep(200);
    check('the minus shows more of the farm', (await app.farm()).zoom < z1, `${z1} -> ${(await app.farm()).zoom}`);
    await page.locator('[data-action="zoom-in"]').click();
    await page.locator('[data-action="zoom-in"]').click();
    await sleep(200);
    check('the plus shows it closer', (await app.farm()).zoom > z1 * 0.9);
    const c = await page.locator('.farm-canvas').boundingBox();
    const zb = (await app.farm()).zoom;
    await page.mouse.move(c.x + c.width / 2, c.y + c.height / 2);
    await page.mouse.wheel(0, 300);
    await sleep(200);
    check('the wheel zooms too', (await app.farm()).zoom < zb);
    const cdp = await page.context().newCDPSession(page);
    const mid = { x: Math.round(c.x + c.width / 2), y: Math.round(c.y + c.height / 2) };
    const z2 = (await app.farm()).zoom;
    const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map((p, id) => ({ x: p[0], y: p[1], id })) });
    await touch('touchStart', [[mid.x - 40, mid.y], [mid.x + 40, mid.y]]);
    for (let i = 1; i <= 8; i++) await touch('touchMove', [[mid.x - 40 - i * 12, mid.y], [mid.x + 40 + i * 12, mid.y]]);
    await touch('touchEnd', []);
    await sleep(250);
    check('two fingers pulled apart zoom in', (await app.farm()).zoom > z2 * 1.3, `${z2} -> ${(await app.farm()).zoom}`);
    const p0 = await app.tileAt(0, 0);
    await touch('touchStart', [[mid.x, mid.y]]);
    for (let i = 1; i <= 6; i++) await touch('touchMove', [[mid.x - i * 15, mid.y - i * 8]]);
    await touch('touchEnd', []);
    await sleep(250);
    const p1 = await app.tileAt(0, 0);
    check('one finger drags the land', p1.x < p0.x - 40 && p1.y < p0.y - 20, `${JSON.stringify(p0)} -> ${JSON.stringify(p1)}`);
    check('a drag does not act on what it started on', (await mode()) === 'play');
    await app.look(0, 0, 0.35);
    await sleep(200);
    await layout('the farm from far away');
    await app.shot('farm-far');

    section('the album');
    await openTool('album');
    const got = Number(await page.locator('.album-count').getAttribute('data-got'));
    const all = Number(await page.locator('.album-count').getAttribute('data-all'));
    check('the album counts what has been collected', got === (await app.farm()).owned.length && all > 70 && got < all, `${got} of ${all}`);
    // the album has a page for each kind of thing, and one for the medals
    check('it opens on the plants, with five pages to choose from', (await page.locator('.album-panel').getAttribute('data-page')) === 'plants' && (await page.locator('.album-tabs .tab').count()) === 5);
    let notCells = 0;
    let gotCells = 0;
    for (const pg of ['plants', 'animals', 'buildings', 'fun']) {
      await page.locator(`.album-tabs .tab[data-page="${pg}"]`).click();
      await sleep(150);
      notCells += await page.locator('.album-cell.not').count();
      gotCells += await page.locator('.album-cell.got').count();
    }
    check('over its pages it shows what is still to come as a shadow', notCells === all - got && gotCells === got, `${notCells} shadows, ${gotCells} got`);
    await page.locator('.album-tabs .tab[data-page="medals"]').click();
    await sleep(150);
    check('and the medals on their own page', (await page.locator('.medal.won').count()) >= 20 && (await page.locator('.medal:not(.won)').count()) > 5 && (await page.locator('.album-cell').count()) === 0);
    await layout('the album');
    await page.locator('.album-tabs .tab[data-page="plants"]').click();
    await sleep(150);
    before = await spokenCount();
    await page.locator('.album-cell.not').first().click();
    check('a shadow says what it will be', await spokenHas(before, /^af:Dit kom later, wanneer jou plaas gegroei het\.$/));
    await app.closePanel();
    await page.locator('.level-chip').click();
    await page.waitForSelector('.album-panel');
    check('the level in the bar opens the album too', (await page.locator('.album-panel').count()) === 1);
    await app.closePanel();

    section('away from the farm, the workers go on');
    await reopen({ stars: 0, farm: { ...bigFarm({ workers: true }), seen: Date.now() - 3 * 3600 * 1000 }, keepToasts: true });
    check('coming back says what the workers brought', (await page.locator('.farm-toast.away').count()) === 1, String(await page.locator('.farm-toast').count()));
    f = await app.farm();
    check('the wood and stone are in the store', Boolean(f.away) && (f.away.wood > 0 || f.away.stone > 0 || f.away.clay > 0), JSON.stringify(f.away));
    await page.evaluate(() => document.querySelectorAll('.farm-toast').forEach((t) => t.click()));

    section('everything is kept, and every child has their own farm');
    await app.tapItem('field');
    await page.evaluate(() => window.__leerland.farmApi.save());
    const kept = await app.farm();
    await page.reload();
    await page.waitForFunction(() => window.__leerland && window.__leerland.ready === true);
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.play('Toets', '2-3', 'normal');
    await app.openFarm();
    f = await app.farm();
    check('after closing the app the farm is as it was', Math.abs(f.water - kept.water) <= 2 && f.items.length === kept.items.length && f.plots.length === kept.plots.length && f.workers.length === kept.workers.length && f.stars === kept.stars, JSON.stringify({ a: [f.xp, f.water, f.items.length], b: [kept.xp, kept.water, kept.items.length] }));
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.play('Maatjie', '1', 'gentle');
    check('the other child sees their own water on the map', (await tile.getAttribute('data-water')) === '8');
    await app.openFarm();
    f = await app.farm();
    check('the other child starts a farm of their own', f.level === 1 && f.stars === 0 && f.plots.length === 1 && f.workers.length === 0 && f.mats.wood === 8);
    await layout('the farm of a little one');
    await page.locator('.topbar .back').click();
    await app.waitScreen('map');
    check('the back button goes to the map', (await app.screen()) === 'map');

    section('nothing is missing, nothing went wrong');
    const missing = await app.hook('L.missing');
    check('the voice had a clip for everything it was asked to say', missing.length === 0, missing.join(' | '));
    check('no errors or warnings in the browser', app.problems.length === 0, [...new Set(app.problems)].slice(0, 5).join(' || '));
  } catch (e) {
    failed++;
    console.log(`  STOPPED at screen "${await app.screen().catch(() => '?')}": ${e.message.split('\n')[0]}`);
    await page.screenshot({ path: `${shots}/farm-stopped-${w}x${h}.png` }).catch(() => undefined);
  }
  console.log(`farm ${w}x${h}: ${passed} checks passed, ${failed} failed`);
  await app.close();
  process.exitCode = failed ? 1 : 0;
})();
