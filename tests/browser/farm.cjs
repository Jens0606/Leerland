// Checks "My Farm" in a real browser:  node tests/browser/farm.cjs [width height]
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
  const sleep = (ms) => page.waitForTimeout(ms);
  const spokenCount = async () => (await app.hook('L.spoken')).length;
  const spokenHas = (n, test) => page.waitForFunction(([from, src]) => window.__leerland.spoken.slice(from).some((x) => new RegExp(src).test(x)), [n, test.source], { timeout: 8000 }).then(() => true).catch(() => false);
  const item = async (kind) => (await app.farm()).items.find((i) => i.kind === kind);
  const tool = (id) => page.locator(`.farm-tool[data-tool="${id}"]`);
  const openTool = async (id) => {
    await tool(id).click();
    await page.waitForSelector('.farm-panel');
    await sleep(150);
  };
  const spots = () => page.locator('.spot').count();
  /** Taps the free place at these tiles (or the first free place). */
  const tapSpot = async (x, y) => {
    const sel = x === undefined ? '.spot' : `.spot[data-x="${x}"][data-y="${y}"]`;
    await page.locator(sel).first().click();
    await sleep(200);
  };

  /** Nothing may stick out sideways, nothing to tap may be tiny, and a pop-up must be on the screen whole. */
  async function layout(where) {
    const r = await page.evaluate(() => {
      const wide = document.documentElement.scrollWidth - window.innerWidth;
      const tall = document.documentElement.scrollHeight - window.innerHeight;
      const inWorld = (b) => Boolean(b.closest('.farm-wrap'));
      const small = [...document.querySelectorAll('button, a.btn')].filter((b) => {
        const q = b.getBoundingClientRect();
        // (a thing that is just bouncing is measured when it stands still)
        return q.width > 0 && !b.matches('.pop, .hop, .wet, .drive') && (q.width < 40 || q.height < 40);
      }).map((b) => `${b.className} ${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}`);
      // The land itself may be bigger than the screen (it is pushed around); everything else must be on it.
      const out = [...document.querySelectorAll('button, a.btn, h1, h2')].filter((b) => {
        if (inWorld(b)) return false;
        const scroller = b.closest('.card-grid, .rows, .album-body, .farm-tools');
        const q = b.getBoundingClientRect();
        if (q.width === 0) return false;
        if (q.left < -1 || q.right > window.innerWidth + 1) return true;
        return !scroller && (q.top < -1 || q.bottom > window.innerHeight + 1);
      }).map((b) => b.className || b.tagName);
      const panel = document.querySelector('.farm-panel');
      const p = panel ? panel.getBoundingClientRect() : null;
      const panelOut = p ? p.top < -1 || p.left < -1 || p.bottom > window.innerHeight + 1 || p.right > window.innerWidth + 1 : false;
      const pics = [...document.querySelectorAll('img.pic')].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src'));
      return { wide, tall, small, out, panelOut, pics };
    });
    check(`${where}: fits the screen`, r.wide <= 0 && r.tall <= 0, `${r.wide}px too wide, ${r.tall}px too tall`);
    check(`${where}: nothing to tap is tiny`, r.small.length === 0, r.small.slice(0, 6).join(', '));
    check(`${where}: nothing sticks out`, r.out.length === 0, r.out.slice(0, 6).join(', '));
    check(`${where}: the pop-up is on the screen whole`, !r.panelOut);
    check(`${where}: every picture is there`, r.pics.length === 0, r.pics.slice(0, 4).join(', '));
  }

  try {
    await app.start();

    section('the farm is on the map');
    await app.firstRun({ lang: 'af', children: [['Toets', 'lion'], ['Maatjie', 'zebra']] });
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.play('Toets', '6-8', 'normal');
    const tile = page.locator('[data-island="farm"]');
    check('the map shows the farm, with the water that is waiting', (await tile.count()) === 1 && (await tile.getAttribute('data-water')) === '8');
    let before = await spokenCount();
    await app.openFarm();
    check('the first visit explains what to do', await spokenHas(before, /^af:Tik op die akker om iets te plant\.$/));
    let f = await app.farm();
    check('a new farm: a tent, a field and a chicken on one piece of land', f.items.map((i) => i.kind).sort().join(' ') === 'chicken field tent' && f.plots.length === 1 && f.level === 1 && f.stars === 0);
    check('the field asks to be tapped', await page.locator('.fitem.k-field.hint').count() === 1);
    check('the bar shows the level, the water and the stars', (await page.locator('.level-chip').getAttribute('data-level')) === '1' && (await page.locator('.water-chip').getAttribute('data-water')) === '8');
    check('there are no orders and no kitchen yet', (await tool('orders').count()) === 0 && (await tool('kitchen').count()) === 0);
    await layout('the farm');

    section('planting, watering and harvesting');
    before = await spokenCount();
    await app.tapItem('field');
    await page.waitForSelector('.seeds-panel');
    check('tapping the empty field asks what to plant', await spokenHas(before, /^af:Wat wil jy plant\?$/));
    check('only carrots and corn at the start', (await page.locator('.shop-card[data-crop][data-check="ok"]').evaluateAll((els) => els.map((e) => e.dataset.crop).join(' '))) === 'carrot corn');
    await layout('choosing seeds');
    before = await spokenCount();
    await page.locator('.shop-card[data-crop="wheat"]').click();
    check('a crop for later says so, and nothing is planted', await spokenHas(before, /^af:Dit kom later, wanneer jou plaas gegroei het\.$/) && (await page.locator('.seeds-panel').count()) === 1 && !(await item('field')).crop);
    before = await spokenCount();
    await page.locator('.shop-card[data-crop="carrot"]').click();
    await page.waitForFunction(() => !document.querySelector('.farm-panel'));
    check('the carrot is planted and named', (await item('field')).crop === 'carrot' && await spokenHas(before, /^af:wortel$/));
    check('the field shows how thirsty it is', (await page.locator('.fitem.k-field').getAttribute('data-state')) === 'growing' && (await page.locator('.fitem.k-field .thirst').getAttribute('data-thirst')) === '2');
    await app.tapItem('field');
    await sleep(250);
    check('one tap gives one drop of water', (await app.farm()).water === 7 && (await item('field')).thirst === 1);
    before = await spokenCount();
    await app.tapItem('field');
    await sleep(250);
    check('after enough water it is ripe', (await item('field')).thirst === 0 && (await page.locator('.fitem.k-field').getAttribute('data-state')) === 'ripe' && await spokenHas(before, /^af:Dit is ryp! Tik om te oes\.$/));
    await app.tapItem('field');
    await sleep(250);
    f = await app.farm();
    check('harvesting puts the carrots in the store and gives farm points', f.goods.carrot === 2 && f.xp === 2 && f.stats.harvests === 1 && !(await item('field')).crop && f.water === 6);

    section('the chicken');
    await app.tapItem('chicken');
    await sleep(250);
    check('the chicken eats corn', (await app.farm()).goods.corn === 1 && (await item('chicken')).ready === true && (await page.locator('.fitem.k-chicken .bubble').count()) === 1);
    await app.tapItem('chicken');
    await sleep(250);
    f = await app.farm();
    check('and gives an egg', f.goods.egg === 1 && !(await item('chicken')).ready && f.stats.produce === 1);
    await app.tapItem('chicken');
    await sleep(200);
    await app.tapItem('chicken');
    await sleep(200);
    before = await spokenCount();
    await app.tapItem('chicken');
    check('with no corn left it says what the chicken eats', await spokenHas(before, /^af:Hierdie dier is honger\. Dit eet$/) && await spokenHas(before, /^af:mielie$/) && (await app.farm()).goods.corn === 0);

    section('the store');
    await openTool('store');
    check('the store shows what the farm has', (await page.locator('.good-card[data-good="carrot"]').getAttribute('data-count')) === '2' && (await page.locator('.good-card[data-good="egg"]').getAttribute('data-count')) === '2' && (await page.locator('.good-card[data-good="corn"]').count()) === 0);
    await layout('the store');
    await app.closePanel();

    section('the water runs out: only the games bring more');
    for (const crop of ['corn', 'corn']) {
      await app.tapItem('field');
      await page.locator(`.shop-card[data-crop="${crop}"]`).click();
      await page.waitForFunction(() => !document.querySelector('.farm-panel'));
      for (let i = 0; i < 4; i++) {
        await app.tapItem('field');
        await sleep(200);
      }
    }
    f = await app.farm();
    check('two harvests of corn use up the water', f.water === 0 && f.goods.corn === 6 && f.stats.harvests === 3);
    await app.tapItem('field');
    await page.locator('.shop-card[data-crop="carrot"]').click();
    await page.waitForFunction(() => !document.querySelector('.farm-panel'));
    before = await spokenCount();
    await app.tapItem('field');
    await page.waitForSelector('.no-water');
    check('without water the farm says how to get more', await spokenHas(before, /^af:Die water is op\. Speel 'n speletjie om nog water te verdien\.$/) && (await item('field')).thirst === 2);
    await layout('no water');
    await page.locator('.no-water [data-action="play"]').click();
    await app.waitScreen('map');
    check('and its button goes to the games', (await app.screen()) === 'map' && (await tile.getAttribute('data-water')) === '0');

    section('a round of a game brings water and moves the jobs on');
    await app.seed('Toets', { farm: { jobs: [
      { id: 900, type: 'games', goal: 1, done: 0, games: [], water: 3, xp: 6 },
      { id: 901, type: 'stars', goal: 30, done: 0, water: 30, xp: 60 },
      { id: 902, type: 'island', island: 'letters', goal: 2, done: 0, water: 6, xp: 12 },
    ] } });
    await app.play('Toets', '6-8', 'normal');
    await app.openGame('numbers', 'count');
    await app.playRound();
    const won = Number(await page.locator('.results').getAttribute('data-stars'));
    const drops = Number(await page.locator('.water-won').getAttribute('data-water'));
    check('the results show the water for the farm', drops === 2 + won, `${drops} drops for ${won} stars`);
    await layout('the results with water');
    await page.locator('.water-won').click();
    await app.waitScreen('farm');
    await page.waitForFunction(() => window.__leerland.farm && window.__leerland.farm().tile > 0);
    check('a tap on the water goes to the farm', (await app.farm()).water === drops);
    await page.locator('.topbar .back').click();
    await app.waitScreen('island');
    check('back from there leads to the other games, not into the finished one', (await app.screen()) === 'island');
    await page.locator('.topbar .back').click();
    await app.waitScreen('map');
    check('the map shows the new water', (await tile.getAttribute('data-water')) === String(drops));
    await app.openFarm();
    f = await app.farm();
    check('the farm has the water, the stars and farm points for the round', f.water === drops && f.stars === won && f.xp === 12 + 2 * won && f.stats.rounds === 1, JSON.stringify({ water: f.water, stars: f.stars, xp: f.xp }));
    check('the jobs moved on', f.jobs.find((j) => j.id === 900).done === 1 && f.jobs.find((j) => j.id === 901).done === won && f.jobs.find((j) => j.id === 902).done === 0);
    check('a finished job shows on the button', (await tool('jobs').getAttribute('data-badge')) === '1');
    await openTool('jobs');
    check('three jobs are listed', (await page.locator('.row.job').count()) === 3);
    await layout('the jobs');
    before = await spokenCount();
    await page.locator('.row.job[data-job="island"] [data-action="claim"]').click();
    check('a job that is not finished says so', await spokenHas(before, /^af:Hierdie taak is nog nie klaar nie\.$/) && (await app.farm()).water === drops);
    before = await spokenCount();
    await page.locator('.row.job[data-job="games"] [data-action="claim"]').click();
    await sleep(300);
    f = await app.farm();
    check('a finished job pays water and farm points, and a new job comes', f.water === drops + 3 && f.xp === 12 + 2 * won + 6 && f.stats.jobs === 1 && f.jobs.length === 3 && !f.jobs.some((j) => j.id === 900) && await spokenHas(before, /^af:Taak klaar! Hier is jou beloning\.$/));
    check('the first job wins a medal', (await page.locator('.farm-toast.medal-won').count()) >= 1);
    await page.locator('.farm-panel [data-action="play"]').click();
    await app.waitScreen('map');
    check('the jobs lead to the games', (await app.screen()) === 'map');

    section('the shop');
    await app.seed('Toets', { stars: 70, farm: { xp: 79, water: 9 } }); // level 3
    await app.play('Toets', '6-8', 'normal');
    before = await spokenCount();
    await app.openFarm();
    check('a farm that has grown says so and shows what is new', (await page.locator('.farm-toast.level-up [data-new-level="3"]').count()) === 1 && await spokenHas(before, /^af:Jou plaas het gegroei! Daar is nuwe goed in die winkel\.$/));
    await page.locator('.farm-toast').first().click();
    await page.evaluate(() => document.querySelectorAll('.farm-toast').forEach((t) => t.click()));
    f = await app.farm();
    check('level three, with seventy stars', f.level === 3 && f.stars === 70);
    check('orders start at level two', (await tool('orders').count()) === 1);
    await openTool('shop');
    check('the shop opens at the plants', (await page.locator('.shop-panel').getAttribute('data-cat')) === 'plants' && (await page.locator('.shop-card[data-kind="field"]').getAttribute('data-check')) === 'ok');
    await layout('the shop');
    before = await spokenCount();
    await page.locator('.shop-card[data-kind="orangetree"]').click();
    check('something for a later level says so', await spokenHas(before, /^af:lemoenboom$/) && await spokenHas(before, /^af:Dit kom later, wanneer jou plaas gegroei het\.$/) && (await app.farm()).mode === 'play');
    await page.locator('.tab[data-cat="animals"]').click();
    await sleep(200);
    check('the animals: chicken and duck can be bought, the cow not yet', (await page.locator('.shop-card[data-kind="chicken"]').getAttribute('data-check')) === 'ok' && (await page.locator('.shop-card[data-kind="duck"]').getAttribute('data-check')) === 'ok' && (await page.locator('.shop-card[data-kind="cow"]').getAttribute('data-check')) === 'level');
    await layout('the shop, animals');
    before = await spokenCount();
    await page.locator('.shop-card[data-kind="duck"]').click();
    await page.waitForFunction(() => !document.querySelector('.farm-panel'));
    f = await app.farm();
    check('choosing an animal asks where to put it', f.mode === 'place' && f.placing === 'duck' && await spokenHas(before, /^af:eend$/) && await spokenHas(before, /^af:Tik waar dit moet staan\.$/));
    check('the free places on the land are shown', (await spots()) === 6, `${await spots()} places`);
    check('the buttons at the bottom make way', (await tool('shop').isVisible()) === false && (await page.locator('.farm-modebar').isVisible()));
    await layout('choosing a place');
    await tapSpot(11, 5);
    f = await app.farm();
    check('the duck stands there and is paid for', Boolean(f.items.find((i) => i.kind === 'duck' && i.x === 11 && i.y === 5)) && f.stars === 70 - 10 && f.mode === 'play' && f.xp === 79 + 5);
    await openTool('shop');
    await page.locator('.tab[data-cat="buildings"]').click();
    await sleep(200);
    before = await spokenCount();
    await page.locator('.shop-card[data-kind="well"] .info').click();
    check('the little speaker says what a building is for', await spokenHas(before, /^af:put$/) && await spokenHas(before, /^af:Gee na elke rondte ekstra water\.$/) && (await app.farm()).mode === 'play');
    await page.locator('.shop-card[data-kind="well"]').click();
    await page.waitForFunction(() => !document.querySelector('.farm-panel'));
    await tapSpot(8, 5);
    f = await app.farm();
    check('the well is bought', Boolean(f.items.find((i) => i.kind === 'well')) && f.stars === 60 - 16);
    await openTool('shop');
    await page.locator('.tab[data-cat="buildings"]').click();
    await sleep(200);
    before = await spokenCount();
    await page.locator('.shop-card[data-kind="well"]').click();
    check('there is only one well', (await page.locator('.shop-card[data-kind="well"]').getAttribute('data-check')) === 'have' && await spokenHas(before, /^af:Jy het dit al\.$/));
    await page.locator('.tab[data-cat="fun"]').click();
    await sleep(200);
    await layout('the shop, fun');
    await page.locator('.shop-card[data-kind="fence"]').click();
    await page.waitForFunction(() => !document.querySelector('.farm-panel'));
    await tapSpot(9, 5);
    check('small things can be put down one after the other', (await app.farm()).mode === 'place');
    await tapSpot(10, 4);
    await tapSpot(11, 4);
    f = await app.farm();
    check('three fences, two stars each', f.items.filter((i) => i.kind === 'fence').length === 3 && f.stars === 44 - 6 && f.mode === 'place');
    await page.locator('[data-action="mode-done"]').click();
    check('the tick ends the placing', (await app.farm()).mode === 'play' && (await tool('shop').isVisible()));
    await openTool('shop');
    await page.locator('.tab[data-cat="fun"]').click();
    await sleep(200);
    await page.locator('.shop-card[data-kind="tulip"]').click();
    await page.waitForFunction(() => !document.querySelector('.farm-panel'));
    check('one free place is left', (await spots()) === 1);
    await tapSpot(11, 3);
    f = await app.farm();
    check('with the last place taken the placing ends by itself', f.mode === 'play' && f.stars === 38 - 3 && Boolean(f.items.find((i) => i.kind === 'tulip')));
    await openTool('shop');
    await page.locator('.tab[data-cat="animals"]').click();
    await sleep(200);
    before = await spokenCount();
    await page.locator('.shop-card[data-kind="chicken"]').click();
    check('when the land is full the shop says so', await spokenHas(before, /^af:Daar is nie plek nie\. Koop eers meer grond\.$/) && (await app.farm()).mode === 'play');
    await app.closePanel();

    section('more land');
    check('the land next to the farm is for sale', (await page.locator('.plot.sale').count()) === 4 && (await page.locator('.plot.sale').first().getAttribute('data-price')) === '11');
    before = await spokenCount();
    await page.locator('.plot.sale[data-plot="8"]').click();
    await page.waitForSelector('.land-panel');
    check('tapping it asks first', await spokenHas(before, /^af:Wil jy hierdie grond koop\?$/) && (await app.farm()).plots.length === 1);
    await layout('buying land');
    before = await spokenCount();
    await page.locator('[data-action="buy-land"]').click();
    await page.waitForFunction(() => !document.querySelector('.farm-panel'));
    f = await app.farm();
    check('the farm is bigger and the stars are paid', f.plots.join(' ') === '7 8' && f.stars === 35 - 11 && await spokenHas(before, /^af:Jou plaas is nou groter!$/));
    before = await spokenCount();
    await page.locator('.plot.sale').first().click();
    check('the next piece needs a higher level, and says so', await spokenHas(before, /^af:Dit kom later, wanneer jou plaas gegroei het\.$/) && (await page.locator('.farm-panel').count()) === 0 && (await page.locator('.plot.sale .land-sign.locked').count()) > 0);

    section('moving things and putting them away');
    before = await spokenCount();
    await tool('move').click();
    check('the hand explains how to move', (await app.farm()).mode === 'move' && await spokenHas(before, /^af:Tik op iets, en dan op 'n oop plek\.$/));
    await app.tapItem('duck');
    await sleep(200);
    check('a tapped thing is picked up and the free places show', (await page.locator('.fitem.k-duck.picked').count()) === 1 && (await spots()) === 12 + 1, `${await spots()} places`);
    await layout('moving');
    await tapSpot(13, 4);
    check('it moves to the new land', Boolean((await app.farm()).items.find((i) => i.kind === 'duck' && i.x === 13 && i.y === 4)) && (await app.farm()).mode === 'move');
    await page.locator('.fitem.k-fence').first().click();
    await sleep(200);
    await page.locator('[data-action="put-away"]').click();
    await sleep(200);
    f = await app.farm();
    check('a thing can be put away', f.shed.fence === 1 && f.items.filter((i) => i.kind === 'fence').length === 2);
    await app.tapItem('tent');
    await sleep(200);
    check('the house cannot be put away', (await page.locator('[data-action="put-away"]').count()) === 0);
    await page.locator('[data-action="mode-done"]').click();
    await openTool('shop');
    await page.locator('.tab[data-cat="fun"]').click();
    await sleep(200);
    check('what was put away waits in the shop, for nothing', (await page.locator('.shop-card[data-stored="fence"]').count()) === 1);
    await page.locator('.shop-card[data-stored="fence"]').click();
    await page.waitForFunction(() => !document.querySelector('.farm-panel'));
    await tapSpot(15, 5);
    f = await app.farm();
    check('and comes back without costing stars', f.items.filter((i) => i.kind === 'fence').length === 3 && !f.shed.fence && f.stars === 24 && f.mode === 'play');

    section('a bigger house');
    before = await spokenCount();
    await app.tapItem('tent');
    await page.waitForSelector('.house-panel');
    check('tapping the tent offers a hut', (await page.locator('[data-action="bigger"]').getAttribute('data-check')) === 'ok' && await spokenHas(before, /^af:tent$/));
    await layout('the house');
    await page.locator('[data-action="bigger"]').click();
    await page.waitForFunction(() => !document.querySelector('.farm-panel'));
    f = await app.farm();
    check('the hut is built where the tent stood', Boolean(f.items.find((i) => i.kind === 'hut' && i.x === 8 && i.y === 3)) && !f.items.some((i) => i.kind === 'tent') && f.stars === 24 - 15);
    await app.tapItem('hut');
    await page.waitForSelector('.house-panel');
    before = await spokenCount();
    await page.locator('[data-action="bigger"]').click();
    check('the next house comes later', await spokenHas(before, /^af:Dit kom later, wanneer jou plaas gegroei het\.$/) && Boolean(await item('hut')));
    await app.closePanel();
    await openTool('shop');
    before = await spokenCount();
    await page.locator('.shop-card[data-kind="appletree"]').click();
    check('too few stars: the shop says to play', await spokenHas(before, /^af:Jy het nie genoeg sterre nie\. Speel 'n speletjie om sterre te verdien\.$/) && (await app.farm()).mode === 'play');
    await app.closePanel();

    section('orders');
    await openTool('orders');
    check('three orders wait', (await page.locator('.row.order').count()) === 3);
    await layout('the orders');
    await app.closePanel();
    await page.evaluate(() => { location.hash = '#/map'; });
    await app.waitScreen('map');
    await app.seed('Toets', { stars: 137, farm: { ...bigFarm(), orders: [{ id: 800, wants: [{ good: 'carrot', count: 2 }, { good: 'egg', count: 1 }], xp: 9 }, { id: 801, wants: [{ good: 'watermelon', count: 2 }], xp: 12 }] } });
    await app.play('Toets', '6-8', 'normal');
    await app.openFarm();
    f = await app.farm();
    check('a big farm: level twenty, seven pieces of land', f.level === 20 && f.plots.length === 7 && f.orders.length === 3);
    check('an order that can be filled shows on the button', Number(await tool('orders').getAttribute('data-badge')) >= 1);
    await layout('a big farm');
    await openTool('orders');
    before = await spokenCount();
    await page.locator('.row.order[data-order="801"] [data-action="deliver"]').click();
    check('an order that is not complete says so', await spokenHas(before, /^af:Jy het nog nie alles vir hierdie bestelling nie\.$/) && (await app.farm()).stats.orders === 12);
    before = await spokenCount();
    await page.locator('.row.order[data-order="801"] .want').first().click();
    check('tapping a picture in an order says what it is', await spokenHas(before, /^af:waatlemoen$/));
    before = await spokenCount();
    await page.locator('.row.order[data-order="800"] [data-action="deliver"]').click();
    await sleep(300);
    const g = await app.farm();
    check('a full order is delivered for farm points, and a new one comes', g.goods.carrot === 7 && g.goods.egg === 4 && g.xp === f.xp + 9 && g.stats.orders === 13 && g.orders.length === 3 && !g.orders.some((o) => o.id === 800) && g.water === f.water && await spokenHas(before, /^af:Dankie! Die bestelling is afgelewer\.$/));
    await app.closePanel();

    section('the kitchen');
    await openTool('kitchen');
    await layout('the kitchen');
    before = await spokenCount();
    await page.locator('.row.recipe[data-recipe="popcorn"] [data-action="cook"]').click();
    await sleep(300);
    f = await app.farm();
    check('popcorn is made from corn', f.goods.popcorn === 1 && f.goods.corn === 4 && f.stats.cooked === 10 && await spokenHas(before, /^af:springmielies$/) && await spokenHas(before, /^af:Dit is klaar!$/));
    before = await spokenCount();
    await page.locator('.row.recipe[data-recipe="juice"] [data-action="cook"]').click();
    check('without the goods nothing is cooked', await spokenHas(before, /^af:Jy het nog nie alles hiervoor nie\.$/) && !(await app.farm()).goods.juice);
    await app.closePanel();
    await app.tapItem('oven');
    await page.waitForSelector('.kitchen-panel');
    check('the oven opens the kitchen too', (await page.locator('.kitchen-panel').count()) === 1);
    await app.closePanel();
    await app.tapItem('truck');
    await page.waitForSelector('.orders-panel');
    check('and the truck the orders', (await page.locator('.orders-panel').count()) === 1);
    await app.closePanel();

    section('the tractor, the trees and the pets');
    await app.tapItem('tractor');
    await sleep(400);
    f = await app.farm();
    check('the tractor harvests what is ripe and waters the rest', f.goods.corn === 4 + 4 && f.goods.apple === 4 + 3 && f.stats.harvests === 132 && f.water < 14, JSON.stringify({ corn: f.goods.corn, apple: f.goods.apple, harvests: f.stats.harvests, water: f.water }));
    before = await spokenCount();
    const xpBefore = f.xp;
    await app.tapItem('dog');
    check('a pet eats a treat and gives farm points', await spokenHas(before, /^af:Lekker!$/) && (await app.farm()).xp > xpBefore && (await app.farm()).goods.egg === 3);
    await app.tapItem('duck');
    await sleep(250);
    check('the duck has a feather ready, and the barn doubles it', (await app.farm()).goods.feather === 2);
    before = await spokenCount();
    await app.tapItem('scarecrow');
    check('other things say their name', await spokenHas(before, /^af:voëlverskrikker$/));

    section('near and far');
    const zoom = page.locator('.farm-zoom');
    if (await zoom.isVisible()) {
      const near = (await app.farm()).tile;
      await zoom.click();
      await sleep(300);
      f = await app.farm();
      check('the magnifying glass shows more of the farm', f.near === false && f.tile < near, `${near} -> ${f.tile}`);
      await layout('the farm from afar');
      if (Number(w) >= 1200) check('on the tablet the whole farm fits', await page.evaluate(() => { const x = document.querySelector('.farm-wrap'); return x.scrollWidth <= x.clientWidth + 1 && x.scrollHeight <= x.clientHeight + 1; }));
      await zoom.click();
      await sleep(300);
      check('and back to close by', (await app.farm()).near === true && (await app.farm()).tile === near);
    } else {
      check('the whole farm fits, so there is no magnifying glass', (await app.farm()).tile >= 44);
    }
    check('things on the farm are big enough to tap', (await app.farm()).tile >= 44);
    const middle = await page.evaluate(() => {
      const wrap = document.querySelector('.farm-wrap').getBoundingClientRect();
      const home = document.querySelector('.fitem.cat-buildings.k-farmhouse').getBoundingClientRect();
      return home.right > wrap.left && home.left < wrap.right && home.bottom > wrap.top && home.top < wrap.bottom;
    });
    check('the house is in view', middle);

    section('the album');
    await openTool('album');
    const got = Number(await page.locator('.album-count').getAttribute('data-got'));
    const all = Number(await page.locator('.album-count').getAttribute('data-all'));
    check('the album counts what has been collected', got === (await app.farm()).owned.length && all > 70 && got < all, `${got} of ${all}`);
    check('it shows what is still to come as a shadow', (await page.locator('.album-cell.not').count()) === all - got && (await page.locator('.album-cell.got').count()) === got);
    check('and the medals', (await page.locator('.medal.won').count()) >= 20 && (await page.locator('.medal:not(.won)').count()) > 5);
    await layout('the album');
    before = await spokenCount();
    await page.locator('.album-cell.not').first().click();
    check('a shadow says what it will be', await spokenHas(before, /^af:Dit kom later, wanneer jou plaas gegroei het\.$/));
    await app.closePanel();
    await page.locator('.level-chip').click();
    await page.waitForSelector('.album-panel');
    check('the level in the bar opens the album too', (await page.locator('.album-panel').count()) === 1);
    await app.closePanel();

    section('everything is kept, and every child has their own farm');
    const kept = await app.farm();
    await page.reload();
    await page.waitForFunction(() => window.__leerland && window.__leerland.ready === true);
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.play('Toets', '6-8', 'normal');
    await app.openFarm();
    f = await app.farm();
    check('after closing the app the farm is as it was', f.xp === kept.xp && f.water === kept.water && f.items.length === kept.items.length && JSON.stringify(f.goods) === JSON.stringify(kept.goods) && f.stars === kept.stars);
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.play('Maatjie', '3-5', 'gentle');
    check('the other child sees their own water on the map', (await tile.getAttribute('data-water')) === '8');
    await app.openFarm();
    f = await app.farm();
    check('the other child starts a farm of their own', f.level === 1 && f.items.length === 3 && f.stars === 0 && f.plots.length === 1);
    await layout('the farm of a little one');
    check('the back button goes to the map', await (async () => { await page.locator('.topbar .back').click(); await app.waitScreen('map'); return true; })());

    section('nothing is missing, nothing went wrong');
    const missing = await app.hook('L.missing');
    check('the voice had a clip for everything it was asked to say', missing.length === 0, missing.join(' | '));
    check('no errors or warnings in the browser', app.problems.length === 0, [...new Set(app.problems)].slice(0, 5).join(' || '));
  } catch (e) {
    failed++;
    console.log(`  STOPPED at screen "${await app.screen().catch(() => '?')}": ${e.message.split('\n')[0]}`);
    await page.screenshot({ path: (process.env.SHOTS || 'build/shots') + `/farm-stopped-${w}x${h}.png` }).catch(() => undefined);
  }
  console.log(`farm ${w}x${h}: ${passed} checks passed, ${failed} failed`);
  await app.close();
  process.exitCode = failed ? 1 : 0;
})();
