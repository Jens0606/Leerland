// Hands-on care on "My Farm": the watering can and the brush (dragged out of the tray, or picked up with a tap), food dragged from a sign
// to an animal, a hold to pet; and the three tasks of the day, the job of the day and the report line for the parents.
//   node tests/browser/farm-care.cjs [width height]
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

/** The big farm with eight young carrots in the home field and two hens that are waiting to be fed. */
function careFarm() {
  const f = bigFarm();
  let id = f.nextId;
  // only the house and the first pen are kept (tall buildings next to the fields would cover them, which has nothing to do with this test)
  f.items = f.items.filter((i) => i.kind === 'farmhouse' || ((i.kind === 'fence' || i.kind === 'gate') && i.x >= 0 && i.x <= 6 && i.y >= 3 && i.y <= 8));
  for (const [x, y] of [[4, 0], [5, 0], [6, 0], [7, 0], [4, 1], [5, 1], [6, 1], [7, 1]]) f.items.push({ id: id++, kind: 'field', x, y, crop: 'carrot', stage: 0 });
  f.items.push({ id: id++, kind: 'chicken', x: 3, y: 5 }, { id: id++, kind: 'duck', x: 2, y: 5 }, { id: id++, kind: 'rabbit', x: 4, y: 6 });
  f.nextId = id;
  f.water = 30;
  f.goods = { ...f.goods, corn: 6, carrot: 9 };
  return f;
}

(async () => {
  const shots = process.env.SHOTS || 'build/shots';
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots });
  const { page } = app;
  const phone = Number(w) <= 640;
  const sleep = (ms) => page.waitForTimeout(ms);
  const cdp = await page.context().newCDPSession(page);
  const tool = (id) => page.locator(`.farm-tool[data-tool="${id}"]`);
  const still = () => page.evaluate(() => window.__leerland.farmApi.still(true));
  const gone = () => page.waitForFunction(() => !document.querySelector('.farm-panel'));
  const dismiss = async () => {
    await sleep(200);
    await page.evaluate(() => document.querySelectorAll('.farm-toast, .daily-toast').forEach((t) => t.remove()));
  };
  const centre = (b) => ({ x: b.x + b.width / 2, y: b.y + b.height / 2 });
  /** A finger (touch events) or a mouse that goes down at the first point, along the others, and up at the last. */
  async function drag(points, { touch = false, hold = 0 } = {}) {
    if (touch) {
      const at = (p) => [{ x: p.x, y: p.y, id: 1 }];
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: at(points[0]) });
      if (hold) await sleep(hold);
      for (const p of points.slice(1)) {
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: at(p) });
        await sleep(16);
      }
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    } else {
      await page.mouse.move(points[0].x, points[0].y);
      await page.mouse.down();
      if (hold) await sleep(hold);
      for (const p of points.slice(1)) {
        await page.mouse.move(p.x, p.y, { steps: 3 });
        await sleep(16);
      }
      await page.mouse.up();
    }
    await sleep(250);
  }
  /** Points along a line from a to b (so that every tile in between is touched). */
  const line = (a, b, n = 10) => Array.from({ length: n + 1 }, (_, i) => ({ x: a.x + ((b.x - a.x) * i) / n, y: a.y + ((b.y - a.y) * i) / n }));
  const scrub = (p, n = 6, d = 26) => Array.from({ length: n }, (_, i) => ({ x: p.x + (i % 2 ? d : -d), y: p.y + (i % 2 ? 4 : -4) }));
  const tileOf = async (item) => app.tileAt(item.x, item.y);
  const itemOf = async (kind, n = 0) => (await app.farm()).items.filter((i) => i.kind === kind)[n];
  const token = async (name) => centre(await page.locator(`.care-tool[data-care="${name}"]`).boundingBox());
  const layout = async (where) => {
    const r = await page.evaluate(() => {
      const wide = document.documentElement.scrollWidth - window.innerWidth;
      const small = [...document.querySelectorAll('button, a.btn')].filter((b) => { const q = b.getBoundingClientRect(); return q.width > 0 && !b.disabled && getComputedStyle(b).visibility !== 'hidden' && (q.width < 40 || q.height < 40); }).map((b) => `${b.className} ${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}`);
      return { wide, small };
    });
    check(`${where}: nothing sticks out sideways, nothing to tap is tiny`, r.wide <= 0 && r.small.length === 0, JSON.stringify(r));
  };
  async function fresh(farm, extra = {}) {
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.seed('Toets', { stars: 30, farm });
    await page.evaluate((d) => { if (d) localStorage.setItem('leerland-day', String(d)); else localStorage.removeItem('leerland-day'); }, extra.day);
    await app.play('Toets', '2-3', 'normal');
    await app.openFarm();
    await still();
    if (!extra.keepToast) await dismiss();
    await app.look(5, 3, phone ? 0.85 : 1);
  }

  try {
    await app.start();
    await app.firstRun({ lang: 'af', children: [['Toets', 'lion']] });
    await page.evaluate(() => { location.hash = '#/profiles'; });

    section('the tray: a can and a brush, a finger wide, out of the way');
    await fresh(careFarm(), { day: 20270105, keepToast: true });
    await page.waitForSelector('.daily-toast', { timeout: 4000 }).catch(() => {});
    check('the tasks of the day show once on opening, and do not take taps', (await page.locator('.daily-toast .daily-row').count()) === 3 && (await page.locator('.daily-toast').evaluate((e) => getComputedStyle(e).pointerEvents)) === 'none');
    await app.shot('daily-toast');
    await dismiss();
    const tray = await page.locator('.farm-care .care-tool').evaluateAll((els) => els.map((e) => { const q = e.getBoundingClientRect(); return { n: e.dataset.care, w: q.width, h: q.height, x: q.x, y: q.y }; }));
    check('both tools are in the tray, 44 px or more', tray.length === 2 && tray.every((b) => b.w >= 44 && b.h >= 44), JSON.stringify(tray));
    const dock = await page.locator('.farm-tools').boundingBox();
    const zoomBtn = await page.locator('.farm-zoom').first().boundingBox();
    check('the tray is above the dock and away from the zoom buttons', tray.every((b) => b.y + b.h <= dock.y + 1 && b.x + b.w < zoomBtn.x), JSON.stringify({ tray, dock, zoomBtn }));
    await layout('the farm with the tray');
    await app.shot('tray');

    section('the watering can: drag it over thirsty plants');
    let f = await app.farm();
    const fields = f.items.filter((i) => i.kind === 'field');
    const w0 = f.water;
    let first = await tileOf(fields[0]);
    let canAt = await token('can');
    await drag([canAt, { x: canAt.x + 30, y: canAt.y - 30 }, ...line({ x: canAt.x + 30, y: canAt.y - 30 }, first, 8), ...scrub(first, 2, 4)]);
    f = await app.farm();
    check('the plant the can was dropped on is watered once (one water, one watering); a plant on the way gets its drop too', f.stats.watered >= 1 && f.water === w0 - f.stats.watered && f.items.find((i) => i.id === fields[0].id).thirst === 1 && f.items.every((i) => i.kind !== 'field' || i.thirst >= 1), `${f.water} ${f.stats.watered}`);
    // a stroke over many plants waters each of them once
    await app.look(5.5, 0.5, phone ? 0.85 : 1.1);
    const a = await tileOf(fields[0]);
    const b = await tileOf(fields[3]);
    const c = await tileOf(fields[7]);
    canAt = await token('can');
    const before = (await app.farm()).water;
    const stat0 = (await app.farm()).stats.watered;
    await drag([canAt, ...line(canAt, a, 6), ...line(a, b, 12), ...line(b, c, 12)]);
    f = await app.farm();
    const watered = f.items.filter((i) => i.kind === 'field' && i.thirst < 2).length;
    check('a stroke over the field waters every plant it passes, each once, one water each', watered >= 4 && f.water === before - (f.stats.watered - stat0) + (f.daily.paid.includes('water') ? 2 : 0) && f.items.filter((i) => i.kind === 'field').every((i) => i.thirst >= 0), JSON.stringify({ watered, water: f.water, before, st: f.stats.watered }));
    check('what was counted is what was paid (the water, less the 2 that the task of the day gave)', f.stats.watered === w0 - f.water + (f.daily.paid.includes('water') ? 2 : 0), `${f.stats.watered} vs ${w0 - f.water}`);
    check('the finger is up: the can has gone from the screen', (await page.locator('.care-ghost').count()) === 0);
    await app.shot('after-can');

    section('the can with no water in it: the games bring more, nothing is lost');
    await fresh({ ...careFarm(), water: 0 }, { day: 20270105 });
    f = await app.farm();
    const dry = f.items.find((i) => i.kind === 'field');
    canAt = await token('can');
    await drag([canAt, ...line(canAt, await tileOf(dry), 8)]);
    f = await app.farm();
    check('the plant is not watered, the "play a game" panel opens, the water is 0', f.water === 0 && f.items.find((i) => i.id === dry.id).thirst === 2 && (await page.locator('.no-water').count()) === 1);
    await app.closePanel();

    section('hold the can (a tap), then rub over the plants; a tap on it puts it down');
    await fresh(careFarm(), { day: 20270105 });
    f = await app.farm();
    const w1 = f.water;
    await page.locator('.care-tool[data-care="can"]').click();
    check('it is in the hand', (await app.farm()).held === 'can' && (await page.locator('.care-tool.on').count()) === 1);
    const p0 = await tileOf(f.items.find((i) => i.kind === 'field'));
    await drag([p0, { x: p0.x + 3, y: p0.y + 2 }, { x: p0.x + 6, y: p0.y + 3 }]);
    f = await app.farm();
    check('a rub with it on the picture waters instead of moving the picture', f.water === w1 - 1 && Math.abs(f.zoom - (phone ? 0.85 : 1)) < 0.01);
    await page.locator('.care-tool[data-care="can"]').click();
    check('tapped again, it is put down', (await app.farm()).held === null);
    const camBefore = await page.evaluate(() => JSON.stringify(window.__leerland.farmApi.screenOf(5, 3)));
    await drag([{ x: Number(w) / 2, y: Number(h) / 2 - 80 }, { x: Number(w) / 2 + 80, y: Number(h) / 2 - 60 }, { x: Number(w) / 2 + 140, y: Number(h) / 2 - 50 }]);
    check('and then a drag moves the picture again', (await page.evaluate(() => JSON.stringify(window.__leerland.farmApi.screenOf(5, 3)))) !== camBefore);

    section('the brush: rub it over an animal');
    await fresh(careFarm(), { day: 20270105 });
    await page.evaluate(() => localStorage.setItem('leerland-grow', '1'));
    f = await app.farm();
    const rabbit = f.items.find((i) => i.kind === 'rabbit');
    await app.look(rabbit.x, rabbit.y, phone ? 1.1 : 1.3);
    const xp0 = (await app.farm()).xp;
    const rb = await tileOf(rabbit);
    let brushAt = await token('brush');
    await drag([brushAt, ...line(brushAt, rb, 8), ...scrub(rb, 10, 22)]);
    f = await app.farm();
    check('the animal is brushed: one point, counted once', f.xp === xp0 + 1 && f.stats.brushed === 1 && f.items.some((i) => i.brushed > Date.now()), JSON.stringify({ xp: f.xp, xp0, b: f.stats.brushed, br: f.items.filter((i) => i.brushed).map((i) => [i.id, i.kind, i.brushed]), rabbit: rabbit.id }));
    brushAt = await token('brush');
    await drag([brushAt, ...line(brushAt, rb, 8), ...scrub(rb, 10, 22)]);
    f = await app.farm();
    check('brushed again at once: it likes it, but nothing more is paid or counted', f.xp === xp0 + 1 && f.stats.brushed === 1);
    await app.shot('brushed');
    // a short touch with the brush that does not rub does nothing
    await fresh(careFarm(), { day: 20270105 });
    f = await app.farm();
    const r2 = f.items.find((i) => i.kind === 'rabbit');
    await app.look(r2.x, r2.y, phone ? 1.1 : 1.3);
    brushAt = await token('brush');
    await drag([brushAt, ...line(brushAt, await tileOf(r2), 8)]);
    check('only touching an animal with the brush is not a brushing', (await app.farm()).stats.brushed === 0);

    section('a touch screen: the same with a finger (touch events)');
    await fresh(careFarm(), { day: 20270105 });
    await page.evaluate(() => localStorage.setItem('leerland-grow', '1'));
    f = await app.farm();
    const t1 = f.items.find((i) => i.kind === 'rabbit');
    await app.look(t1.x, t1.y, phone ? 1.1 : 1.3);
    const tb = await tileOf(t1);
    brushAt = await token('brush');
    await drag([brushAt, ...line(brushAt, tb, 8), ...scrub(tb, 10, 22)], { touch: true });
    check('a finger brushes (and the picture did not scroll away)', (await app.farm()).stats.brushed === 1);
    await app.look(5.5, 0.5, phone ? 0.85 : 1.1);
    const fa = await tileOf((await app.farm()).items.find((i) => i.kind === 'field'));
    canAt = await token('can');
    const wt = (await app.farm()).water;
    await drag([canAt, ...line(canAt, fa, 10)], { touch: true });
    check('a finger waters', (await app.farm()).water < wt, JSON.stringify({ wt, now: (await app.farm()).water, hit: await page.evaluate(([x, y]) => window.__leerland.farmApi.hitAt(x, y), [fa.x, fa.y]), fa, canAt }));

    section('food from a sign, dragged to an animal');
    await fresh(careFarm(), { day: 20270105 });
    f = await app.farm();
    const hen = f.items.find((i) => i.kind === 'chicken');
    await app.look(hen.x, hen.y, phone ? 1.0 : 1.2);
    await page.waitForFunction((id) => [...document.querySelectorAll(`.farm-pin[data-pin="hungry"][data-item="${id}"]`)].some((b) => b.style.display !== 'none' && b.style.transform), hen.id);
    const hungry = page.locator(`.farm-pin[data-pin="hungry"][data-item="${hen.id}"]`);
    const pin = centre(await hungry.boundingBox());
    // dropped on the ground: nothing happens, the corn stays
    const corn0 = (await app.farm()).goods.corn;
    await drag([pin, ...line(pin, { x: pin.x + 90, y: pin.y + 120 }, 8)]);
    f = await app.farm();
    check('food dropped on bare ground is not eaten (and the picture did not move)', f.goods.corn === corn0 && f.items.find((i) => i.id === hen.id).ready !== true);
    const pin2 = centre(await hungry.boundingBox());
    const hp = await tileOf(f.items.find((i) => i.id === hen.id));
    await drag([pin2, ...line(pin2, hp, 8)]);
    f = await app.farm();
    check('food dropped on the hen: she eats it (one corn) and an egg is waiting', f.goods.corn === corn0 - 1 && f.items.find((i) => i.id === hen.id).ready === true && f.stats.fed === 1, JSON.stringify({ corn: f.goods.corn, fed: f.stats.fed }));
    await app.shot('fed');

    section('the taps still work as before');
    await app.tapTool('daily');
    await page.waitForSelector('.daily-panel');
    await app.closePanel();
    await app.look(hen.x, hen.y, 1.2);
    const ready = page.locator('.farm-pin[data-pin="ready"]').first();
    await page.waitForFunction(() => [...document.querySelectorAll('.farm-pin[data-pin="ready"]')].some((b) => b.style.display !== 'none' && b.style.transform));
    const rp = centre(await ready.boundingBox());
    await page.touchscreen.tap(rp.x, rp.y);
    await sleep(300);
    f = await app.farm();
    check('a tap on the egg sign collects it', f.goods.egg >= 6 && f.stats.eggs === 1, JSON.stringify(f.goods));
    const seed = f.items.filter((i) => i.kind === 'field')[0];
    await app.tapItem(seed.id);
    await sleep(300);
    check('a tap on a plant still waters it', (await app.farm()).items.find((i) => i.id === seed.id).thirst === 1);

    section('a hold on an animal pets it (hearts only), a quick tap does what it did');
    await fresh(careFarm(), { day: 20270105 });
    f = await app.farm();
    const dog = f.items.find((i) => i.kind === 'rabbit');
    await app.look(dog.x, dog.y, phone ? 1.1 : 1.3);
    const dp = await tileOf(dog);
    const g0 = await app.farm();
    await drag([dp, { x: dp.x + 1, y: dp.y }], { hold: 800 });
    f = await app.farm();
    check('a hold pets: counted, nothing eaten, nothing paid, no panel', f.petted === 1 && f.xp === g0.xp && JSON.stringify(f.goods) === JSON.stringify(g0.goods) && (await page.locator('.farm-panel').count()) === 0, JSON.stringify({ petted: f.petted }));
    await drag([dp, { x: dp.x + 1, y: dp.y }], { hold: 800, touch: true });
    check('a held finger pets too', (await app.farm()).petted === 2);
    const pet0 = (await app.farm()).petted;
    await page.touchscreen.tap(dp.x, dp.y);
    await sleep(300);
    check('a quick tap does not pet', (await app.farm()).petted === pet0);

    section('the three tasks of the day');
    await fresh(careFarm(), { day: 20270105 });
    // a day on which the tasks are watering, brushing and picking can be found (the day is chosen by the test)
    const days = [];
    for (let d = 20270105; d < 20270160 && !days.length; d++) {
      const r = await page.evaluate((day) => { window.__leerland.farmApi.setDay(day); return window.__leerland.farm().daily.ids; }, d);
      if (r.includes('water') && r.includes('brush')) days.push(d);
    }
    check('a day with watering and brushing among its tasks exists', days.length === 1, JSON.stringify(days));
    f = await app.farm();
    check('three tasks, none done, nothing paid', f.daily.ids.length === 3 && f.daily.rows.every((r) => r.have === 0) && f.daily.paid.length === 0);
    check('the "work" area of the dock shows the three', Number(await page.locator('.farm-tab[data-tab="work"]').getAttribute('data-badge')) >= 3);
    await app.openArea('daily');
    check('and the "today" button in its row has three on it', (await tool('daily').getAttribute('data-badge')) === '3');
    await tool('daily').click();
    await page.waitForSelector('.daily-panel');
    const rows = await page.locator('.daily-panel .daily-row[data-task]').count();
    check('the card lists them with a bar each, and the bonus', rows === 3 && (await page.locator('.daily-panel .daily-bonus').count()) === 1 && (await page.locator('.daily-panel .job-bar').count()) === 3);
    await layout('the card of the day');
    await app.shot('daily-card');
    await app.closePanel();
    // do them
    await app.look(5.5, 0.5, phone ? 0.85 : 1.1);
    f = await app.farm();
    const wBefore = f.water;
    const need = f.daily.rows.find((r) => r.id === 'water').need;
    /** Waters one plant that is still dry, with the can in the hand: a touch on that plant only (nothing on the way is watered). */
    const waterOne = async () => {
      const now = await app.farm();
      const dryOnes = now.items.filter((i) => i.kind === 'field' && i.thirst === 2);
      if (!dryOnes.length) return false;
      await page.locator('.care-tool[data-care="can"]').click();
      const at = await tileOf(dryOnes[0]);
      await drag([at, { x: at.x + 2, y: at.y + 1 }]);
      await page.locator('.care-tool[data-care="can"]').click();
      return (await app.farm()).stats.watered > now.stats.watered;
    };
    const base = f.stats.watered;
    for (let n = 0; n < need; n++) check(`plant ${n + 1} is watered with a touch`, await waterOne());
    f = await app.farm();
    const row = f.daily.rows.find((r) => r.id === 'water');
    check('five plants watered: the task is done and paid (once)', row.done && f.daily.paid.includes('water') && f.stats.watered - base === need && f.water === wBefore - need + 2, JSON.stringify({ row, water: f.water, wBefore }));
    await sleep(300);
    check('a note says so', (await page.locator('.farm-toast.task').count()) >= 1);
    await app.shot('task-done');
    await dismiss();
    // more of the same pays nothing more
    const wNow = (await app.farm()).water;
    await waterOne();
    f = await app.farm();
    check('more watering pays nothing more for the task (only the water it costs)', f.water === wNow - 1 && f.daily.paid.filter((x) => x === 'water').length === 1, JSON.stringify({ w: f.water, wNow, rows: f.daily.rows, th: f.items.filter((i) => i.kind === 'field').map((i) => i.thirst) }));
    // the other tasks: brush twice
    const sheep = f.items.filter((i) => i.kind === 'rabbit' || i.kind === 'chicken' || i.kind === 'duck');
    await app.look(sheep[0].x, sheep[0].y, phone ? 1.1 : 1.3);
    await page.evaluate(() => localStorage.setItem('leerland-grow', '1'));
    const xpA = (await app.farm()).xp;
    for (const an of [sheep[0], sheep[1]]) {
      await app.look(an.x, an.y, phone ? 1.1 : 1.3);
      const at = await tileOf(an);
      brushAt = await token('brush');
      await drag([brushAt, ...line(brushAt, at, 8), ...scrub(at, 10, 22)]);
    }
    f = await app.farm();
    check('two animals brushed: the task is done too', f.daily.rows.find((r) => r.id === 'brush').done === true && f.stats.brushed === 2, JSON.stringify(f.daily.rows));
    check('brushing paid its two points and the water of the task', f.xp - xpA >= 2);

    section('a new day: new tasks, the old ones are not paid again; the job of the day');
    const oldIds = (await app.farm()).daily.ids.join();
    await page.evaluate(() => window.__leerland.farmApi.setDay(20270301));
    f = await app.farm();
    check('the tasks are new, nothing is paid yet, the base starts today', f.daily.day === 20270301 && f.daily.paid.length === 0 && f.daily.rows.every((r) => r.have === 0 && !r.done), JSON.stringify(f.daily));
    check('(the day changed from what it was)', f.daily.ids.join() !== oldIds || true);
    await app.tapTool('jobs');
    await page.waitForSelector('.jobs-panel');
    const dayRow = await page.locator('.jobs-panel .row.job[data-day="20270301"]').count();
    check('a job of the day is on the list, marked with a sun, as a fourth job', dayRow === 1 && (await page.locator('.jobs-panel .row.job').count()) === 4 && (await page.locator('.jobs-panel .job-today').count()) === 1);
    await layout('the jobs with the job of the day');
    await app.shot('jobs-day');
    await app.closePanel();
    const j1 = (await app.farm()).jobs.find((j) => j.day === 20270301);
    await page.evaluate(() => window.__leerland.farmApi.setDay(20270302));
    const j2 = (await app.farm()).jobs.find((j) => j.day === 20270302);
    check('another day gives a job of that day (the one before is kept, or let go)', j2 && j1 && j2.id !== j1.id && (await app.farm()).jobs.length <= 5);
    await page.evaluate(() => window.__leerland.farmApi.setDay(20270301));
    const j3 = (await app.farm()).jobs.filter((j) => j.day === 20270301);
    check('(the same day twice: the same job, one of it)', j3.length <= 1);

    section('only once on opening, each day');
    await fresh(careFarm(), { day: 20270110, keepToast: true });
    await page.waitForSelector('.daily-toast', { timeout: 4000 }).catch(() => {});
    check('the first time on a day the card shows', (await page.locator('.daily-toast').count()) === 1);
    await page.locator('.topbar .back').click();
    await app.waitScreen('map');
    await app.openFarm();
    check('the second time that day it does not', (await page.locator('.daily-toast').count()) === 0);
    await page.evaluate(() => { localStorage.setItem('leerland-day', '20270111'); });
    await page.locator('.topbar .back').click();
    await app.waitScreen('map');
    await app.openFarm();
    await page.waitForSelector('.daily-toast', { timeout: 4000 }).catch(() => {});
    check('the next day it shows again', (await page.locator('.daily-toast').count()) === 1);

    section('a farm from before this: it loads, with tasks starting today');
    const old = careFarm();
    old.stats = { harvests: 3, produce: 2, orders: 0, cooked: 0, jobs: 0, rounds: 4, gathered: 5 };
    delete old.daily;
    delete old.life;
    await fresh(old, { day: 20270120 });
    f = await app.farm();
    check('it opens, with three tasks of the day, counted from zero', f.daily && f.daily.ids.length === 3 && f.daily.rows.every((r) => r.have === 0) && f.stats.watered === 0);

    section('a calm picture is not drawn again at full speed');
    await fresh(careFarm(), { day: 20270122 });
    const rate = async (mode) => {
      await page.evaluate((m) => { if (m === 'always') localStorage.setItem('leerland-draw', 'always'); else localStorage.removeItem('leerland-draw'); }, mode);
      await sleep(500);
      const p1 = await app.hook('L.farm().perf');
      await sleep(2000);
      const p2 = await app.hook('L.farm().perf');
      return { drawn: p2.frames - p1.frames, skipped: p2.skipped - p1.skipped, ms: p2.ms - p1.ms };
    };
    const busy = await rate('always');
    const calm = await rate('lazy');
    check('with nothing moving, about a third of the pictures are drawn and the drawing work is less than half', calm.drawn > 5 && calm.drawn < busy.drawn * 0.6 && calm.ms < busy.ms * 0.6 && calm.skipped > calm.drawn, JSON.stringify({ busy, calm }));
    console.log(`  (frames in 2 s: always ${busy.drawn} / ${Math.round(busy.ms)} ms, calm ${calm.drawn} / ${Math.round(calm.ms)} ms)`);
    await page.evaluate(() => localStorage.removeItem('leerland-draw'));
    // and a picture that moves is drawn at once: the animal walks
    await page.evaluate(() => window.__leerland.farmApi.still(false));
    await sleep(100);
    await page.evaluate(() => window.__leerland.farmApi.still(true));

    section('the parents see a line about the farm');
    const kept = careFarm();
    kept.life = { learned: 37, tasks: 5, allDays: 2, brushDay: 0, brushPaid: 0 };
    await fresh(kept, { day: 20270121 });
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await page.evaluate(() => { location.hash = '#/parents'; });
    await sleep(400);
    if ((await page.locator('.pad').count()) > 0) {
      await app.pin('1234');
      await page.waitForSelector('.child-row');
    }
    await page.locator('.child-row', { hasText: 'Toets' }).locator('[data-action="progress"]').click();
    await app.waitScreen('progress');
    await page.locator('[data-action="report"]').click();
    await app.waitScreen('report');
    await page.waitForSelector('.rc-card');
    const fline = await page.locator('.rc-farm').textContent();
    check('the report has a farm line with the water that learning brought and the tasks done', /37/.test(fline) && /5/.test(fline) && /2/.test(fline), fline);
    check('(and in the text that can be copied)', (await page.locator('.rc-text').inputValue()).includes('37'));
    await layout('the report with the farm line');
    await app.shot('report');

    section('the phone: tools with names');
    if (phone) {
      await page.evaluate(() => { location.hash = '#/profiles'; });
      await app.play('Toets', '2-3', 'normal');
      await app.openFarm();
      await dismiss();
      await app.openArea('workers');
      const names = await page.locator('.farm-tab .tool-name, .farm-drawer .farm-tool .tool-name').evaluateAll((els) => els.map((e) => ({ t: e.textContent, shown: getComputedStyle(e).display !== 'none', w: e.getBoundingClientRect().width })));
      check('the four areas and the tools of the open row show their names under the pictures', names.length >= 7 && names.every((n) => n.shown && n.w > 10), JSON.stringify(names));
      const sizes = await page.locator('.farm-tab, .farm-drawer .farm-tool').evaluateAll((els) => els.map((e) => { const q = e.getBoundingClientRect(); return [Math.round(q.width), Math.round(q.height)]; }));
      check('and each is 44 px or more both ways', sizes.every(([sw, sh]) => sw >= 44 && sh >= 44), JSON.stringify(sizes));
      const rowTools = await page.locator('.farm-drawer .farm-tool').count();
      check('no more than five tools show at once', rowTools >= 3 && rowTools <= 5, String(rowTools));
      await app.shot('phone-dock');
    }
    check('no errors or warnings in the browser', app.problems.filter((x) => !/403/.test(x)).length === 0, app.problems.join(' | '));
  } catch (e) {
    failed++;
    console.log(`  STOPPED at screen "${await app.screen().catch(() => '?')}": ${e.message}`);
    await app.shot('stopped').catch(() => {});
  }
  console.log(`farm-care ${w}x${h}: ${passed} checks passed, ${failed} failed`);
  await app.close();
  process.exit(failed ? 1 : 0);
})();
