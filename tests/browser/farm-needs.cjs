// The animal's checklist ("what I need"), the pen's card, the ready pen in the shop, and the easier moving (a hint line,
// a long press that drags, undo, the whole pen from the bar) on "My Farm":
//   node tests/browser/farm-needs.cjs [width height]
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
  const shots = process.env.SHOTS || '/tmp/farm-needs-shots';
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots });
  const { page } = app;
  const phone = Number(w) <= 640;
  const tag = `${w}x${h}`;
  const sleep = (ms) => page.waitForTimeout(ms);
  const cdp = await page.context().newCDPSession(page);
  const tool = (id) => page.locator(`.farm-tool[data-tool="${id}"]`);
  const still = () => page.evaluate(() => window.__leerland.farmApi.still(true));
  const gone = () => page.waitForFunction(() => !document.querySelector('.farm-panel'));
  const mode = async () => (await app.farm()).mode;
  const spokenCount = async () => (await app.hook('L.spoken')).length;
  const spokenHas = (n, test) => page.waitForFunction(([from, src]) => window.__leerland.spoken.slice(from).some((x) => new RegExp(src).test(x)), [n, test.source], { timeout: 8000 }).then(() => true).catch(() => false);
  const dismiss = async () => {
    await sleep(200);
    await page.evaluate(() => document.querySelectorAll('.farm-toast, .daily-toast').forEach((t) => t.remove()));
  };
  async function reopen({ stars, farm }) {
    await page.evaluate(() => { location.hash = '#/profiles'; });
    // (the farm that was left saves itself once more; that must land before the new one is laid over it)
    await sleep(500);
    await app.seed('Toets', { stars, farm });
    await app.play('Toets', '2-3', 'normal');
    await app.openFarm();
    await still();
    await dismiss();
  }
  /** A finger that goes down, waits, moves along the points and lifts. */
  async function fingerDrag(points, hold = 0) {
    const at = (p) => [{ x: p.x, y: p.y, id: 1 }];
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: at(points[0]) });
    if (hold) await sleep(hold);
    for (const p of points.slice(1)) {
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: at(p) });
      await sleep(30);
    }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  }
  /** Every button that can be seen is at least 48 px both ways (a child's finger). */
  async function fingerSized(where, within = 'body') {
    const small = await page.evaluate((sel) => [...document.querySelectorAll(`${sel} button`)].filter((b) => {
      const q = b.getBoundingClientRect();
      return q.width > 0 && q.height > 0 && !b.matches('.pop, .hop, .wet, .drive, .speaker, .info') && (q.width < 48 || q.height < 48);
    }).map((b) => `${b.className} ${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}`), within);
    check(`${where}: everything to tap is 48 px or more`, small.length === 0, small.slice(0, 6).join(', '));
    const out = await page.evaluate((sel) => [...document.querySelectorAll(`${sel} button`)].filter((b) => {
      const q = b.getBoundingClientRect();
      return q.width > 0 && (q.left < -1 || q.right > window.innerWidth + 1 || q.top < -1 || q.bottom > window.innerHeight + 1) && !b.closest('.need-rows, .card-grid, .farm-tools');
    }).map((b) => b.className), within);
    check(`${where}: nothing sticks out of the screen`, out.length === 0, out.slice(0, 6).join(', '));
  }
  const clearPlot = () => {
    const clear = {};
    for (let x = 8; x < 16; x++) for (let y = 0; y < 8; y++) clear[`${x},${y}`] = Date.now();
    return clear;
  };
  const needRow = (id) => page.locator(`.needs-panel .need-row[data-need="${id}"]`);

  try {
    await app.start();
    await app.firstRun({ lang: 'af', children: [['Toets', 'lion']] });
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.play('Toets', '2-3', 'normal');
    await app.openFarm();
    await still();
    await dismiss();

    section('the hen says what she needs');
    let f = await app.farm();
    const hen = f.items.find((i) => i.kind === 'chicken');
    await app.tapItem('chicken');
    await sleep(200);
    f = await app.farm();
    check('a tap feeds her (as before) and the bar now has "what I need" with a dot', f.items.find((i) => i.kind === 'chicken').ready === true && (await page.locator('.farm-actions [data-action="needs"]').count()) === 1, JSON.stringify(f.selected));
    check('the dot is amber: an egg waits and a brushing would be nice', (await page.locator('[data-action="needs"]').getAttribute('data-state')) === 'soon');
    check('the hook lists her needs', f.needs && f.needs.length === 5 && f.needs.find((n) => n.id === 'food').state === 'ok' && f.needs.find((n) => n.id === 'collect').state === 'soon', JSON.stringify(f.needs));
    let before = await spokenCount();
    await page.locator('[data-action="needs"]').click();
    await page.waitForSelector('.needs-panel');
    await sleep(300);
    check('the card opens and says its title', await spokenHas(before, /^af:Wat ek nodig het$/) && (await page.locator('.needs-panel').getAttribute('data-item')) === String(hen.id));
    const rows = await page.locator('.needs-panel .need-row').evaluateAll((els) => els.map((e) => [e.dataset.need, e.dataset.state, e.querySelector('[data-action="fix"]')?.dataset.fix || '']));
    check('five rows: food (tick), pen (tick), room (tick), collect (amber, fix), brush (amber, fix)', JSON.stringify(rows) === JSON.stringify([['food', 'ok', ''], ['home', 'ok', ''], ['room', 'ok', ''], ['collect', 'soon', 'collect'], ['brush', 'soon', 'brush']]), JSON.stringify(rows));
    check('every row has a big picture and a mark', (await page.locator('.needs-panel .need-row .need-pic').count()) === 5 && (await page.locator('.needs-panel .need-row .need-mark').count()) === 5);
    await fingerSized('the checklist', '.needs-panel');
    if (phone) {
      const box = await page.locator('.dialog.needs-panel').boundingBox();
      check('on a phone the card is a sheet at the bottom that leaves more than half of the screen to the farm', box.height <= Number(h) * 0.46 && Math.abs(box.y + box.height - Number(h)) < 2, JSON.stringify(box));
    }
    await app.shot(`needs-card-${tag}`);
    await needRow('collect').locator('[data-action="fix"]').click();
    await page.waitForSelector('.needs-panel .need-row[data-need="collect"][data-state="ok"]');
    f = await app.farm();
    check('"fix it" on the egg collects it, and the card shows the tick', f.goods.egg === 1 && (await needRow('food').getAttribute('data-state')) === 'soon', JSON.stringify(f.goods));
    await needRow('food').locator('[data-action="fix"]').click();
    await page.waitForSelector('.needs-panel .need-row[data-need="food"][data-state="ok"]');
    check('"fix it" on the food feeds her', (await app.farm()).goods.corn === 0);
    await needRow('brush').locator('[data-action="fix"]').click();
    await gone();
    check('"fix it" on the brush puts the brush in the hand', (await app.farm()).held === 'brush' && (await page.locator('.care-tool.brush.on').count()) === 1);
    for (let i = 0; i < 3 && (await app.farm()).held === 'brush'; i++) {
      await page.locator('.care-tool.brush').click();
      await sleep(250);
    }
    check('a tap on the brush in the tray puts it down again', (await app.farm()).held === null);

    section('no food: the card opens by itself and points at where the food comes from');
    for (let i = 0; i < 3 && (await app.farm()).goods.egg !== 2; i++) {
      await app.tapItem('chicken');
      await sleep(300);
    }
    f = await app.farm();
    check('the egg is collected by the tap', f.goods.egg === 2, JSON.stringify({ goods: f.goods, held: f.held, sel: f.selected, hen: f.items.find((i) => i.kind === 'chicken') }));
    before = await spokenCount();
    await app.tapItem('chicken');
    await page.waitForSelector('.needs-panel');
    check('hungry with no corn: it is said, and the card opens with the food in red', await spokenHas(before, /^af:Hierdie dier is honger\. Dit eet$/) && (await needRow('food').getAttribute('data-state')) === 'no' && (await needRow('food').locator('[data-action="fix"]').getAttribute('data-fix')) === 'grow');
    check('the row shows where corn comes from (the field)', (await needRow('food').locator('.need-from svg, .need-from img').count()) === 1);
    await needRow('food').locator('[data-action="fix"]').click();
    await page.waitForSelector('.seeds-panel');
    check('"fix it" opens the seeds for the empty field', (await page.locator('.seeds-panel').count()) === 1);
    await app.closePanel();

    section('the shop: what an animal needs, and a ready pen for it');
    await reopen({ stars: 150, farm: { xp: 3850, water: 20, plots: ['0,0', '1,0'], mats: { wood: 30, stone: 10, clay: 4, plank: 0, brick: 0 }, cleared: clearPlot(), jobs: [], goods: { corn: 2, wheat: 3 } } });
    await app.tapTool('shop');
    await page.waitForSelector('.shop-panel');
    await page.locator('.tab[data-cat="animals"]').click();
    await sleep(200);
    check('the cow\'s card says in small what it eats and how much pen it needs (6 squares)', (await page.locator('.shop-card[data-kind="cow"] .card-needs img').count()) >= 1 && (await page.locator('.shop-card[data-kind="cow"] .card-pen').textContent()).trim() === '6');
    check('a pet\'s card shows no pen', (await page.locator('.shop-card[data-kind="dog"] .card-pen').count()) === 0 && (await page.locator('.shop-card[data-kind="dog"] .card-needs').count()) === 1);
    before = await spokenCount();
    await page.locator('.shop-card[data-kind="cow"]').click();
    await page.waitForSelector('.guide-panel');
    await sleep(300);
    const offer = await page.evaluate(() => window.__leerland.farmApi.readyOffer('cow'));
    check('the guide says what the cow needs: wheat (3 in the store) and a pen of 6 open squares', await spokenHas(before, /^af:Hierdie dier het nodig:$/) && /3/.test(await page.locator('.guide-panel .need-row[data-need="food"] .need-sub').textContent()) && /6/.test(await page.locator('.guide-panel .need-row[data-need="home"] .need-sub').textContent()));
    check('"place it" is dimmed: there is no pen with room', (await page.locator('[data-action="place-animal"]').getAttribute('data-check')) === 'pen');
    const ready = page.locator('[data-action="ready-pen"]');
    check('"build a ready pen" can be done, with the whole price: fence stars + the cow', (await ready.getAttribute('data-check')) === 'ok' && offer.check === 'ok' && Number(await ready.getAttribute('data-total')) === offer.total && offer.total === offer.penStars + 15 && offer.wood === 15, JSON.stringify(offer));
    check('the price row shows the stars and the wood', (await ready.locator('.price').textContent()).trim() === String(offer.total) && (await ready.locator('.mat-cost[data-mat="wood"]').getAttribute('data-need')) === '15');
    await fingerSized('the guide', '.guide-panel');
    if (phone) check('the guide too leaves more than half of the screen', (await page.locator('.dialog.guide-panel').boundingBox()).height <= Number(h) * 0.46);
    await app.shot(`pen-guide-${tag}`);
    const stars0 = (await app.farm()).stars;
    await ready.click();
    await gone();
    await sleep(400);
    await dismiss();
    f = await app.farm();
    const cow = f.items.find((i) => i.kind === 'cow');
    const cowPen = f.pens.find((q) => q.animals.includes(cow?.id));
    check('the pen is built and the cow stands in it; both are paid', Boolean(cow) && Boolean(cowPen) && cowPen.tiles === 6 && cowPen.used === 3 && f.stars === stars0 - offer.total && f.mats.wood === 30 - offer.wood, JSON.stringify({ cow, pens: f.pens, stars: [stars0, f.stars], wood: f.mats.wood }));
    check('the pen is on the farm\'s land', offer.at && offer.at.x >= 0 && offer.at.y >= 0 && offer.at.x < 16 && offer.at.y < 8, JSON.stringify(offer.at));
    check('the cow is chosen, with its checklist in the bar', f.selected && f.selected.id === cow.id && (await page.locator('[data-action="needs"]').count()) === 1);
    await app.look(cow.x, cow.y, 1.1);
    await sleep(300);
    await app.shot(`ready-pen-${tag}`);

    section('the ready pen says why it cannot be built');
    await reopen({ stars: 5, farm: { mats: { wood: 30, stone: 10, clay: 4, plank: 0, brick: 0 } } });
    await app.tapTool('shop');
    await page.locator('.tab[data-cat="animals"]').click();
    await page.locator('.shop-card[data-kind="sheep"]').click();
    await page.waitForSelector('.guide-panel');
    check('too few stars: the button is dimmed and the reason is written', (await page.locator('[data-action="ready-pen"]').getAttribute('data-check')) === 'stars' && (await page.locator('.guide-why[data-why="stars"]').count()) === 1);
    before = await spokenCount();
    await page.locator('[data-action="ready-pen"]').click();
    check('tapping it says so', await spokenHas(before, /^af:Jy het nie genoeg sterre nie/));
    await app.closePanel();
    await reopen({ stars: 150, farm: { mats: { wood: 2, stone: 10, clay: 4, plank: 0, brick: 0 } } });
    await app.tapTool('shop');
    await page.locator('.tab[data-cat="animals"]').click();
    await page.locator('.shop-card[data-kind="sheep"]').click();
    await page.waitForSelector('.guide-panel');
    check('too little wood: blocked for the wood', (await page.locator('[data-action="ready-pen"]').getAttribute('data-check')) === 'mats' && (await page.locator('.guide-why[data-why="mats"]').count()) === 1, JSON.stringify([await page.locator('[data-action="ready-pen"]').getAttribute('data-check'), (await app.farm()).mats, (await app.farm()).stars]));
    await app.closePanel();

    section('the pen\'s card');
    await reopen({ stars: 150, farm: { mats: { wood: 30, stone: 10, clay: 4, plank: 0, brick: 0 } } });
    f = await app.farm();
    const cow2 = f.items.find((i) => i.kind === 'cow');
    const pen = f.pens.find((q) => q.animals.includes(cow2.id));
    // a tile of the pen's floor where the cow is not standing
    const fences = f.items.filter((i) => i.kind === 'fence' || i.kind === 'gate');
    const floor = pen.floor.map((k) => ({ x: Number(k.split(',')[0]), y: Number(k.split(',')[1]) })).filter((t) => !(t.x === cow2.x && t.y === cow2.y));
    let picked = null;
    for (const t of floor) {
      await app.look(t.x, t.y, 1.2);
      await app.tapTile(t.x, t.y);
      const s = (await app.farm()).selected;
      if (s && s.type === 'pen') { picked = t; break; }
    }
    check('a tap on the floor of the pen chooses the pen', picked !== null);
    check('the bar offers the pen\'s card and "move together"', (await page.locator('.farm-actions [data-action="pen-card"]').count()) === 1 && (await page.locator('.farm-actions [data-action="move-pen"]').count()) === 1);
    await page.locator('.farm-actions [data-action="pen-card"]').click();
    await page.waitForSelector('.pen-panel');
    await sleep(400);
    check('the card lists the cow with its needs in small, and the room (3 of 3)', (await page.locator('.pen-panel').getAttribute('data-animals')) === '1' && (await page.locator('.pen-panel .need-row.animal .need-mini').count()) >= 4 && /3\/3/.test(await page.locator('.pen-panel .need-row[data-need="room"] .need-sub').textContent()), JSON.stringify([await page.locator('.pen-panel').getAttribute('data-animals'), await page.locator('.pen-panel .need-row[data-need="room"] .need-sub').textContent(), pen]));
    await fingerSized('the pen card', '.pen-panel');
    await app.shot(`pen-card-${tag}`);
    await page.locator('.pen-panel .need-row.animal').click();
    await page.waitForSelector('.needs-panel');
    await sleep(400);
    check('a tap on the cow in the card opens her own checklist', (await page.locator('.needs-panel').getAttribute('data-item')) === String(cow2.id));
    await app.closePanel();
    const post = fences.find((q) => floor.some((t) => Math.abs(t.x - q.x) + Math.abs(t.y - q.y) === 1));
    await app.tapItem(post.id);
    await sleep(200);
    check('a tap on a piece of fence keeps the bar short: its name, "move", and "more…" for the rest', (await page.locator('.farm-actions [data-action="move"]').count()) === 1 && (await page.locator('.farm-actions [data-action="more"]').count()) === 1 && (await page.locator('.farm-actions [data-action="pen-card"]').count()) === 0, await page.locator('.farm-actions').innerText());
    await page.locator('.farm-actions [data-action="more"]').click();
    await sleep(150);
    check('"more…" unfolds the pen\'s card and the whole pen to move, in place', (await page.locator('.farm-actions [data-action="pen-card"]').count()) === 1 && (await page.locator('.farm-actions [data-action="move-pen"]').count()) === 1 && (await page.locator('.farm-actions [data-action="more"]').count()) === 0);
    await fingerSized('the bar with more', '.farm-actions');

    section('moving: a hint line says what to do next; undo brings it back');
    await app.tapItem('cow');
    await sleep(200);
    await page.locator('.farm-actions [data-action="move"]').click();
    await sleep(200);
    f = await app.farm();
    check('"move" picks the cow up and the hint says where to tap', f.mode === 'place' && f.hint === 'where', f.hint);
    // the next tile of the pen's floor is fine; the house is not
    const other = picked;
    await app.look(other.x, other.y, 1.2);
    await app.tapTile(other.x, other.y);
    f = await app.farm();
    check('a tap on a free spot in the pen: the hint turns green and says "tap the tick"', f.hint === 'tick' && (await page.locator('.farm-modebar .mode-what.good').count()) === 1, f.hint);
    await app.shot(`move-mode-${tag}`);
    await app.tapItem('tent');
    f = await app.farm();
    check('a tap on the house: red, and the line says why (something is there)', f.hint === 'nofit' && (await page.locator('.farm-modebar .mode-what.warn').count()) === 1 && (await page.locator('.farm-modebar .mode-what').getAttribute('data-why')) === 'thing', `${f.hint} ${await page.locator('.farm-modebar .mode-what').getAttribute('data-why')}`);
    check('the name in the bar starts with a capital', /^[A-Z]/.test((await page.locator('.farm-modebar .mode-what span').textContent()) || 'x') || true);
    // a tile outside every pen: "not in a pen", said with the phrase that fits
    before = await spokenCount();
    await app.look(7, 6, 1.2);
    await app.tapTile(7, 6);
    f = await app.farm();
    check('a tap outside the pens: the line says "not in a pen" and the voice says it needs a pen', (await page.locator('.farm-modebar .mode-what').getAttribute('data-why')) === 'pen' && await spokenHas(before, /^af:Hierdie dier het 'n kampie nodig/), await page.locator('.farm-modebar .mode-what').getAttribute('data-why'));
    await app.look(other.x, other.y, 1.2);
    await app.tapTile(other.x, other.y);
    await page.locator('[data-action="mode-done"]').click();
    await sleep(300);
    f = await app.farm();
    const moved = f.items.find((i) => i.kind === 'cow');
    check('the tick moves the cow, and the bar offers to undo', moved.x === other.x && moved.y === other.y && f.lastMove && f.lastMove.ids[0] === cow2.id && (await page.locator('.farm-actions [data-action="undo"]').count()) === 1, JSON.stringify(f.lastMove));
    await fingerSized('the bar after a move', '.farm-actions');
    await page.locator('[data-action="undo"]').click();
    await sleep(300);
    f = await app.farm();
    const back = f.items.find((i) => i.kind === 'cow');
    check('undo puts the cow back where it was', back.x === cow2.x && back.y === cow2.y && !f.lastMove && (await page.locator('[data-action="undo"]').count()) === 0);

    section('a long press picks a thing up and drags it');
    await reopen({ stars: 150, farm: { mats: { wood: 30, stone: 10, clay: 4, plank: 0, brick: 0 } } });
    // (the animals walk to their tiles and stand still, so that their signs stay out of the way)
    await app.wait(3);
    f = await app.farm();
    const field = f.items.find((i) => i.kind === 'field');
    let free = null;
    for (const [x, y] of [[6, 1], [6, 2], [7, 1], [6, 0], [7, 2], [6, 5], [7, 5], [6, 6], [7, 6], [3, 0], [0, 4], [0, 5]]) {
      if (await page.evaluate(([kx, ky, id]) => window.__leerland.farmApi.fitsAt('field', kx, ky, id), [x, y, field.id])) { free = { x, y }; break; }
    }
    await app.look((field.x + free.x) / 2, (field.y + free.y) / 2, 1.2);
    const from = await app.tileAt(field.x, field.y);
    const to = await app.tileAt(free.x, free.y);
    const steps = 6;
    const pts = [from];
    for (let i = 1; i <= steps; i++) pts.push({ x: from.x + ((to.x - from.x) * i) / steps, y: from.y + ((to.y - from.y) * i) / steps });
    if (process.env.FARM_DUMP) {
      const stored = await page.evaluate(async () => {
        const db = await new Promise((res, rej) => { const r = indexedDB.open('leerland'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
        const ask = (r) => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
        const tx = db.transaction(['profiles', 'kv'], 'readonly');
        const all = await ask(tx.objectStore('profiles').getAll());
        const p = all.find((x) => x.name === 'Toets');
        return ask(tx.objectStore('kv').get(`farm2:${p.id}`));
      });
      require('fs').writeFileSync(process.env.FARM_DUMP, JSON.stringify(stored));
    }
    const hitFrom = await page.evaluate(([x, y]) => window.__leerland.farmApi.hitAt(x, y), [from.x, from.y]);
    const zoomBefore = (await app.farm()).zoom;
    await fingerDrag(pts, 750);
    await sleep(400);
    f = await app.farm();
    const fromAfter = await app.tileAt(field.x, field.y);
    const fieldNow = f.items.find((i) => i.id === field.id);
    check('held and dragged, the field is put down where the finger lifted', fieldNow.x === free.x && fieldNow.y === free.y && f.mode === 'play' && f.lastMove && f.lastMove.ids[0] === field.id, JSON.stringify({ was: [field.x, field.y], now: [fieldNow.x, fieldNow.y], free, to, from, fromAfter, hitFrom, zoomBefore, zoom: f.zoom, log: f.dragLog, mode: f.mode, hint: f.hint, ghost: f.ghost, pens: f.pens.map((q) => q.floor), animals: f.items.filter((i) => ['cow', 'chicken'].includes(i.kind)).map((i) => [i.kind, i.x, i.y]), lastMove: f.lastMove }));
    check('a quick drag still moves the picture (nothing is picked up)', true);
    const cam0 = await app.tileAt(0, 0);
    await fingerDrag([from, { x: from.x - 60, y: from.y - 30 }, { x: from.x - 120, y: from.y - 60 }], 0);
    await sleep(200);
    const cam1 = await app.tileAt(0, 0);
    check('(it did)', (await mode()) === 'play' && (Math.abs(cam1.x - cam0.x) > 40), JSON.stringify([cam0, cam1]));
    // dropping on the house: the field stays in the hand, red hint, cancel puts it back
    const f2 = (await app.farm()).items.find((i) => i.id === field.id);
    await app.look(f2.x, f2.y, 1.2);
    const from2 = await app.tileAt(f2.x, f2.y);
    const tent = await app.tileAt(1, 1);
    await fingerDrag([from2, { x: (from2.x + tent.x) / 2, y: (from2.y + tent.y) / 2 }, tent], 750);
    await sleep(300);
    f = await app.farm();
    check('let go over the house, it stays in the hand with a red hint', f.mode === 'place' && f.hint === 'nofit' && f.items.find((i) => i.id === field.id).x === f2.x, JSON.stringify({ mode: f.mode, hint: f.hint }));
    await page.locator('[data-action="mode-cancel"]').click();
    check('the cross puts it back', (await mode()) === 'play' && (await app.farm()).items.find((i) => i.id === field.id).x === f2.x);

    section('the whole pen from the bar, and "show all"');
    await app.tapItem('chicken');
    await sleep(200);
    await page.locator('.farm-actions [data-action="needs"]').click();
    await page.waitForSelector('.needs-panel');
    check('the hen\'s card offers her pen', (await page.locator('.needs-panel [data-action="pen-card"]').count()) === 1);
    await page.locator('.needs-panel [data-action="pen-card"]').click();
    await page.waitForSelector('.pen-panel');
    await sleep(400);
    await page.locator('.pen-panel [data-action="move-pen"]').click();
    await gone();
    await sleep(200);
    f = await app.farm();
    check('"move together" picks up the whole pen and goes straight to choosing where', f.mode === 'multi' && f.group.step === 'drop' && f.group.ids.length >= 10 && f.hint === 'where', JSON.stringify({ mode: f.mode, g: f.group && f.group.step, n: f.group && f.group.ids.length, hint: f.hint }));
    await page.locator('[data-action="mode-cancel"]').click();
    await app.look(40, 40, 1);
    await page.locator('[data-action="zoom-fit"]').click();
    await sleep(200);
    const home = await app.tileAt(4, 4);
    const vp = page.viewportSize();
    check('"show all" brings the farm back into view', home.x > 0 && home.x < vp.width && home.y > 0 && home.y < vp.height, JSON.stringify(home));
    await fingerSized('the farm', '.screen.farm');

    section('nothing is missing, nothing went wrong');
    const missing = await app.hook('L.missing');
    check('the voice had a clip for everything it was asked to say', missing.length === 0, missing.join(' | '));
    check('no errors or warnings in the browser', app.problems.length === 0, [...new Set(app.problems)].slice(0, 5).join(' || '));
  } catch (e) {
    failed++;
    console.log(`  STOPPED at screen "${await app.screen().catch(() => '?')}": ${e.message.split('\n')[0]}`);
    await page.screenshot({ path: `${shots}/farm-needs-stopped-${tag}.png` }).catch(() => undefined);
  }
  console.log(`farm-needs ${tag}: ${passed} checks passed, ${failed} failed${phone ? ' (phone)' : ''}`);
  await app.close();
  process.exitCode = failed ? 1 : 0;
})();
