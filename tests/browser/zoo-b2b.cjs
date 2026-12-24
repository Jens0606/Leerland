// Checks the second batch of zoo additions in a real browser: the flip view (the whole picture mirrored left to right: hit tests, placing,
// brushes, text that stays readable, saved per zoo), the weather and seasons you can see (rain, snow, autumn, summer, light mode, frame cost),
// and the meerkat's wardrobe (buying, trophies, saved, shown on the meerkat).
//   node tests/browser/zoo-b2b.cjs [width height]     (screenshots go to /tmp/zb2b-<name>-<width>.png when SHOTS=1)
const fs = require('fs');
const { open } = require('./lib.cjs');

const [w = '1280', h = '800'] = process.argv.slice(2);
let failed = 0;
let passed = 0;
function check(what, ok, detail = '') {
  if (ok) passed++;
  else { failed++; console.log(`  NOT OK: ${what}${detail ? ` (${detail})` : ''}`); }
}
const section = (name) => console.log(`- ${name}`);

// the weather of a zoo day, the same arithmetic as src/zoo/day.ts (checked against what the game says)
const mix = (a, b) => { let n = Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263); n = Math.imul(n ^ (n >>> 13), 1274126177); return (n ^ (n >>> 16)) >>> 0; };
const seasonOf = (day) => Math.floor((day - 1) / 10) % 4;
function weatherOf(seed, day) {
  const r = (mix(seed, day * 31 + 5) % 100) / 100;
  const s = seasonOf(day);
  if (s === 0) return r < 0.5 ? 'sun' : r < 0.7 ? 'petals' : r < 0.85 ? 'cloud' : 'rain';
  if (s === 1) return r < 0.7 ? 'sun' : r < 0.85 ? 'cloud' : 'rain';
  if (s === 2) return r < 0.4 ? 'sun' : r < 0.7 ? 'leaves' : r < 0.85 ? 'cloud' : 'rain';
  return r < 0.35 ? 'sun' : r < 0.6 ? 'cloud' : r < 0.8 ? 'snow' : 'rain';
}

(async () => {
  const app = await open({ width: Number(w), height: Number(h), touch: true });
  const { page } = app;
  page.setDefaultTimeout(30000);
  const sleep = (ms) => page.waitForTimeout(ms);
  const shotPath = (name) => `/tmp/zb2b-${name}-${w}.png`;
  const shot = (name) => (process.env.SHOTS ? page.screenshot({ path: shotPath(name), timeout: 40000 }) : Promise.resolve());
  const zoo = () => app.hook('L.zoo()');
  const api = (expr) => page.evaluate(`(() => { const A = window.__leerland.zooApi; return ${expr}; })()`);
  const at = (x, y) => api(`A.screenOf(${x}, ${y})`);
  // (areas) the dock's tools sit in five rows, one open at a time: a tool's row is opened before it is tapped (the tap itself is as before)
  const AREA_OF = { build: 'build', path: 'build', fence: 'build', move: 'build', erase: 'build', rotate: 'build', undo: 'build', redo: 'build', animals: 'animals', book: 'animals', album: 'animals', staff: 'care', price: 'care', mood: 'care', goals: 'zoo', level: 'zoo', name: 'zoo', land: 'zoo', wardrobe: 'zoo', camera: 'more', gfx: 'more' };
  const openArea = async (a) => { await page.evaluate((x) => { const A = window.__leerland.zooApi; if (A && A.needs) A.needs.area(x); }, a); await page.waitForTimeout(120); };
  const tool = (id) => { const loc = page.locator(`.zoo-tool[data-tool="${id}"]`); return new Proxy(loc, { get(t, k) { if (k === 'click' && AREA_OF[id]) return async (o) => { await openArea(AREA_OF[id]); return loc.click(o); }; const v = t[k]; return typeof v === 'function' ? v.bind(t) : v; } }); };
  const gone = () => page.waitForFunction(() => !document.querySelector('.zoo-panel'));
  const clearToasts = () => page.evaluate(() => document.querySelectorAll('.zoo-toast, .zoo-banner').forEach((e) => e.remove()));
  const closeAll = async () => { await page.evaluate(() => document.querySelectorAll('.zoo-panel [data-action="close"], .zoo-menu [data-action="close"]').forEach((b) => b.click())); await sleep(200); };
  async function tapTile(x, y) {
    await sleep(250);
    await clearToasts();
    const p = await at(x, y);
    await page.touchscreen.tap(p.x, p.y);
    await sleep(150);
  }
  async function dragTiles(a, b) {
    await sleep(250);
    await clearToasts();
    const p = await at(a[0], a[1]);
    const q = await at(b[0], b[1]);
    await page.mouse.move(p.x, p.y);
    await page.mouse.down();
    for (let i = 1; i <= 8; i++) await page.mouse.move(p.x + ((q.x - p.x) * i) / 8, p.y + ((q.y - p.y) * i) / 8);
    await page.mouse.up();
    await sleep(200);
  }
  // (the dock is built again every second or so, and a big zoo draws slowly: a click that goes straight to the button is steadier than one that waits for it to stand still)
  const jsClick = async (sel) => { await page.waitForSelector(sel, { state: 'attached', timeout: 30000 }); await page.evaluate((q) => document.querySelector(q).click(), sel); };
  async function menu(cat) {
    await closeAll();
    await page.evaluate(() => document.querySelector('[data-action="mode-cancel"]')?.click());
    await sleep(100);
    await jsClick('.zoo-tool[data-tool="build"]');
    await page.waitForSelector('.zoo-menu');
    await jsClick(`.zoo-tab[data-cat="${cat}"]`);
    await sleep(250);
  }
  const fits = async (where) => {
    const r = await page.evaluate(() => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const small = [...document.querySelectorAll('button')].filter((b) => !b.closest('.farm-toasts')).filter((b) => { const q = b.getBoundingClientRect(); return q.width > 0 && (q.width < 40 || q.height < 40); }).map((b) => `${b.className} ${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}`);
      const panel = document.querySelector('.zoo-panel');
      const p = panel ? panel.getBoundingClientRect() : null;
      const bad = p && (p.left < -1 || p.right > vw + 1 || p.top < -1 || p.bottom > vh + 1);
      const flip = document.querySelector('[data-action="flip"]');
      const f = flip ? flip.getBoundingClientRect() : null;
      return { small, bad, wide: document.documentElement.scrollWidth - vw, pics: [...document.querySelectorAll('img.pic')].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src')), flipIn: !f || (f.left >= 0 && f.right <= vw && f.top >= 0 && f.bottom <= vh) };
    });
    check(`${where}: nothing sticks out or is tiny`, r.wide <= 0 && !r.bad && r.small.length === 0 && r.flipIn, `${r.wide} ${r.bad} ${r.small.slice(0, 4).join(', ')} flipIn ${r.flipIn}`);
    check(`${where}: every picture is there`, r.pics.length === 0, r.pics.join(', '));
  };
  const setDay = (d, minute = 12 * 60) => page.evaluate(([day, m]) => { const A = window.__leerland.zooApi; const r = A.raw(); r.day = day; A.load(r); A.clock(m); }, [d, minute]);
  const bench = async (n = 12) => { const a = []; for (let i = 0; i < 3; i++) a.push(await api(`A.bench(${n})`)); a.sort((x, y) => x - y); return a[1]; };
  /** the colours of the canvas: mean brightness, how much is whitish, how much is orange or red */
  const colours = () => page.evaluate(() => {
    const c = document.querySelector('.zoo-canvas');
    const g = c.getContext('2d');
    const { data } = g.getImageData(0, 0, c.width, c.height);
    let n = 0, lum = 0, white = 0, warm = 0, sr = 0, sg = 0;
    for (let i = 0; i < data.length; i += 16) {
      const r = data[i], gg = data[i + 1], b = data[i + 2];
      n++;
      lum += (r + gg + b) / 3;
      if (r > 190 && gg > 190 && b > 190) white++;
      sr += r; sg += gg;
      if (r > 170 && r > gg * 1.25 && gg > b * 1.0 && b < 120) warm++;
    }
    return { lum: lum / n, white: white / n, warm: warm / n, redness: sr / sg };
  });

  try {
    await app.start();
    await app.firstRun({ lang: 'af', children: [['Toets', 'lion']] });
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.play('Toets', '2-3', 'normal');
    await jsClick('[data-island="zoo"]');
    await app.waitScreen('zoo');
    await page.waitForFunction(() => window.__leerland.zoo && window.__leerland.zooApi);
    await sleep(400);
    await page.locator('[data-action="fp-skip"]').click({ timeout: 1500 }).catch(() => {});
    for (let i = 0; i < 8 && (await page.locator('.zoo-banner:not([hidden]) [data-action="hint-ok"]').count()); i++) { await page.locator('[data-action="hint-ok"]').click(); await sleep(100); }
    await page.evaluate(() => { const A = window.__leerland.zooApi; const r = A.raw(); r.dollars = 3000000; r.bestStars = 5; r.stars = 5; A.load(r); });
    for (const [bx, by] of [[1, 0], [2, 0], [0, -1], [1, -1], [2, -1], [3, -1], [4, -1]]) await api(`A.act('buyLand', ${bx}, ${by})`);
    const built = await page.evaluate(fs.readFileSync(`${__dirname}/zoo-play-build.js`, 'utf8'));
    check('the test zoo was built', built.every((l) => !/ground|fence|place stall|place cafe|place bench|buildPlan/.test(l)), built.slice(0, 3).join(' | '));
    await api('A.still(true)');
    await api('A.clock(12 * 60)');
    await api('A.step(300)');
    await api('A.camera(14, 4, 0.9)');
    await sleep(500);
    await clearToasts();

    // ------------------------------------------------------------------ flip view
    section('flip view: the button');
    // (areas) the flip button is in the camera column, folded behind the Camera button: unfolded for this test
    await api('A.needs.camera(true)');
    await sleep(200);
    const flipBtn = page.locator('[data-action="flip"]');
    check('there is a flip button with a picture and a word', (await flipBtn.count()) === 1 && (await flipBtn.locator('img').count()) === 1 && (await flipBtn.innerText()).trim().length >= 3, await flipBtn.innerText());
    check('it is a decent size to tap', await flipBtn.evaluate((b) => { const r = b.getBoundingClientRect(); return r.width >= 40 && r.height >= 40; }));
    check('it starts unflipped', !(await api('A.flip.on()')) && (await flipBtn.getAttribute('aria-pressed')) === 'false');
    await fits('the zoo');
    const raw0 = await api('A.raw()');
    const bench1 = raw0.items.filter((i) => i.kind === 'bench');
    check('the zoo has benches, a gate and pens to test with', bench1.length >= 1 && raw0.items.some((i) => i.kind === 'cafe'));

    const canvasBox = () => page.evaluate(() => { const r = document.querySelector('.zoo-canvas').getBoundingClientRect(); return { l: r.left, t: r.top, w: r.width, h: r.height }; });
    const cb = await canvasBox();
    const testTiles = [[11, 8], [8, 8], [21, 8], [14, 2], [5, 9], [11, -1]];
    const before = {};
    for (const [x, y] of testTiles) before[`${x},${y}`] = await at(x, y);
    const pickBefore = {};
    for (const [x, y] of testTiles) { const p = before[`${x},${y}`]; pickBefore[`${x},${y}`] = await api(`A.pickAt(${p.x}, ${p.y})`); }

    section('flip view: mirrored, with hit tests that agree');
    await jsClick('[data-action="flip"]');
    await sleep(500);
    check('the button is pressed and the zoo remembers it', (await flipBtn.getAttribute('aria-pressed')) === 'true' && (await api('A.flip.on() && A.flip.shown()')) && (await api('A.raw().extra.flip')) === true);
    await clearToasts();
    let mirroredOk = true;
    let detail = '';
    for (const [x, y] of testTiles) {
      const a = before[`${x},${y}`];
      const b = await at(x, y);
      const ex = cb.l + (cb.w - (a.x - cb.l));
      if (Math.abs(b.x - ex) > 1 || Math.abs(b.y - a.y) > 1) { mirroredOk = false; detail += ` ${x},${y}: ${Math.round(a.x)}->${Math.round(b.x)} want ${Math.round(ex)}`; }
    }
    check('every tile stands where its mirror image was', mirroredOk, detail);
    let sameHits = true;
    detail = '';
    for (const [x, y] of testTiles) {
      const b = await at(x, y);
      const pk = await api(`A.pickAt(${b.x}, ${b.y})`);
      if (JSON.stringify(pk) !== JSON.stringify(pickBefore[`${x},${y}`])) { sameHits = false; detail += ` ${x},${y}: ${JSON.stringify(pickBefore[`${x},${y}`])} vs ${JSON.stringify(pk)}`; }
      const tl = await api(`A.tileAtScreen(${b.x}, ${b.y})`);
      if (Math.floor(tl.x) !== x || Math.floor(tl.y) !== y) { sameHits = false; detail += ` tile ${x},${y} -> ${tl.x.toFixed(2)},${tl.y.toFixed(2)}`; }
    }
    check('tapping a thing in the mirror picks the same thing, and the tile under the finger is the right one', sameHits, detail);
    await shot('flip-overview');

    // a real tap on a bench in the mirror opens its card
    {
      const bn = bench1[0];
      await api(`A.camera(${bn.x}, ${bn.y}, 1.4)`);
      await sleep(300);
      await tapTile(bn.x, bn.y);
      check('a real tap on a bench in the mirror opens its card', (await page.locator('.zoo-panel').count()) === 1);
      await closeAll();
    }

    // placing a bench by the build menu, tapping where the mirrored picture shows the tile
    section('flip view: placing, rotating, brushes');
    const benches = async () => (await api('A.raw()')).items.filter((i) => i.kind === 'bench');
    const placeBench = async (candidates) => {
      const n0 = (await benches()).length;
      await menu('comfort');
      await jsClick('.zoo-card[data-kind="bench"]');
      await gone();
      let hit = null;
      for (const [x, y] of candidates) {
        await api(`A.camera(${x}, ${y}, 1.2)`);
        await sleep(250);
        await tapTile(x, y);
        await page.evaluate(() => document.querySelector('[data-action="mode-done"]')?.click());
        await sleep(200);
        const after = await benches();
        if (after.length > n0) { hit = after.find((b) => !seenBenches.has(b.id)); break; }
      }
      await page.evaluate(() => document.querySelector('[data-action="mode-cancel"]')?.click());
      await sleep(150);
      for (const b of await benches()) seenBenches.add(b.id);
      return hit ? { x: hit.x, y: hit.y, want: candidates.find(([cx, cy]) => cx === hit.x && cy === hit.y) ?? null } : null;
    };
    const seenBenches = new Set(bench1.map((b) => b.id));
    const flippedHit = await placeBench([[3, 9], [14, 10], [20, 10], [24, 10]]);
    check('a bench tapped in the mirror lands exactly on the tile that was tapped', Boolean(flippedHit && flippedHit.want), JSON.stringify(flippedHit));
    // rotating a building in the mirror: the stall is turned (the data says so) and drawn again without trouble
    {
      const st = (await api('A.raw()')).items.find((q) => q.kind === 'stall-drinks' || q.kind === 'stall-icecream');
      await api(`A.camera(${st.x}, ${st.y}, 1.4)`);
      await sleep(300);
      await tapTile(st.x, st.y);
      await closeAll();
      await jsClick('.zoo-tool[data-tool="rotate"]');
      await sleep(400);
      const st2 = (await api('A.raw()')).items.find((q) => q.id === st.id);
      await shot('flip-rotated');
      check('rotating a thing in the mirror turns it, or says it has no room', Boolean(st2) && (Boolean(st2.f) !== Boolean(st.f) || (await page.locator('.zoo-toast').count()) > 0), JSON.stringify([st.f, st2 && st2.f]));
      await clearToasts();
    }
    // a path brush dragged in the mirror
    {
      await api('A.camera(16, 10, 1.1)');
      await sleep(300);
      const pathsBefore = Object.keys((await api('A.raw()')).paths).filter((k) => k.endsWith(',11')).length;
      await menu('paths');
      await jsClick('.zoo-card[data-kind="stone"]');
      await gone();
      await dragTiles([12, 11], [18, 11]);
      await page.evaluate(() => document.querySelector('[data-action="mode-done"]')?.click());
      await page.evaluate(() => document.querySelector('[data-action="mode-cancel"]')?.click());
      await sleep(200);
      const pathsAfter = Object.keys((await api('A.raw()')).paths).filter((k) => k.endsWith(',11'));
      check('a path dragged in the mirror covers the tiles under the finger', pathsAfter.length - pathsBefore >= 6 && ['12,11', '15,11', '18,11'].every((k) => pathsAfter.includes(k)), pathsAfter.join(' '));
    }

    section('flip view: text stays readable');
    {
      // every text the zoo draws straight on the screen has a normal (not mirrored) transform; text baked into a picture (the signs of the
      // buildings) is baked mirrored, so that the mirrored picture reads right
      await page.evaluate(() => {
        window.__txt = [];
        for (const name of ['fillText', 'strokeText']) {
          const orig = CanvasRenderingContext2D.prototype[name];
          CanvasRenderingContext2D.prototype[name] = function (...a) {
            const m = this.getTransform();
            if (window.__txt.length < 2000) window.__txt.push({ main: this.canvas.classList.contains('zoo-canvas'), a: m.a, text: String(a[0]) });
            return orig.apply(this, a);
          };
        }
      });
      const readTexts = async (where) => {
        await page.evaluate(() => { window.__txt.length = 0; });
        // a named animal label (zoomed in), a guest's words, and the price tags of the land for sale
        await api('A.camera(11, 2, 1.8)');
        await page.evaluate(() => { const A = window.__leerland.zooApi; const r = A.raw(); const a = r.animals[0]; if (a) { a.name = 'Simba'; A.load(r); } });
        await sleep(500);
        if (await tool('land').count()) { await jsClick('.zoo-tool[data-tool="land"]'); await sleep(300); await api('A.camera(14, 4, 0.7)'); await sleep(300); await page.evaluate(() => document.querySelector('[data-action="mode-cancel"]')?.click()); }
        await api('A.camera(24, 9, 1.4)');
        await sleep(600);
        const t = await page.evaluate(() => window.__txt.slice());
        return { main: t.filter((x) => x.main), baked: t.filter((x) => !x.main) };
      };
      const f = await readTexts('flipped');
      check('flipped: text drawn on the screen is not mirrored', f.main.length > 0 && f.main.every((x) => x.a > 0), `${f.main.length} texts, mirrored: ${f.main.filter((x) => x.a <= 0).map((x) => x.text).slice(0, 4).join(',')}`);
      await jsClick('[data-action="flip"]');
      await sleep(600);
      const u = await readTexts('plain');
      check('plain: text drawn on the screen is normal', u.main.length > 0 && u.main.every((x) => x.a > 0));
      check('flipped: signs on buildings are baked mirrored (so they read right), plain: not', f.baked.length === 0 || f.baked.every((x) => x.a < 0), `${f.baked.length} baked, wrong: ${f.baked.filter((x) => x.a >= 0).map((x) => x.text).slice(0, 4).join(',')}`);
      check('plain signs are baked the normal way', u.baked.length === 0 || u.baked.every((x) => x.a > 0), `${u.baked.length} baked`);
      await jsClick('[data-action="flip"]');
      await sleep(600);
    }

    section('flip view: stays saved with the zoo, and night, shadows and the entrance follow');
    await api('A.clock(21 * 60)');
    await api('A.camera(6, 10, 1.3)');
    await sleep(500);
    await shot('flip-night-entrance');
    await api('A.clock(10 * 60)');
    await api('A.camera(14, 4, 0.85)');
    await sleep(500);
    await shot('flip-pens');
    await api('A.save()');
    await page.evaluate(() => { location.hash = '#/map'; });
    await sleep(600);
    await jsClick('[data-island="zoo"]');
    await app.waitScreen('zoo');
    await page.waitForFunction(() => window.__leerland.zoo && window.__leerland.zooApi);
    await sleep(500);
    check('after leaving and coming back the zoo is still flipped', (await api('A.flip.on() && A.flip.shown()')) && (await page.locator('[data-action="flip"]').getAttribute('aria-pressed')) === 'true');
    await api('A.camera(14, 4, 0.9)');
    await sleep(300);
    const flippedAt = await at(11, 8);
    await jsClick('[data-action="flip"]');
    await sleep(300);
    check('and it flips back', !(await api('A.flip.on()')) && !(await api('A.flip.shown()')));
    {
      // (the camera starts again when the zoo is opened again, so this compares the two views from one camera: mirror images about the middle of the canvas)
      const b = await at(11, 8);
      check('back to normal the tiles are where they mirror to', Math.abs(b.x + flippedAt.x - 2 * (cb.l + cb.w / 2)) < 1.5 && Math.abs(b.y - flippedAt.y) < 1.5, JSON.stringify([b, flippedAt, cb]));
    }
    await jsClick('[data-action="flip"]');
    await sleep(300);

    // ------------------------------------------------------------------ weather and seasons
    section('weather and seasons you can see');
    const seed = (await api('A.raw()')).seed;
    const dayOf = (pick) => { for (let d = 1; d < 400; d++) if (pick(d)) return d; throw new Error('no such day'); };
    const rainDay = dayOf((d) => seasonOf(d) === 1 && weatherOf(seed, d) === 'rain');
    const cloudDay = dayOf((d) => seasonOf(d) === 1 && weatherOf(seed, d) === 'cloud');
    const sunDay = dayOf((d) => seasonOf(d) === 1 && weatherOf(seed, d) === 'sun');
    const snowDay = dayOf((d) => weatherOf(seed, d) === 'snow');
    const leafDay = dayOf((d) => weatherOf(seed, d) === 'leaves');
    const springDay = dayOf((d) => seasonOf(d) === 0 && weatherOf(seed, d) === 'sun');
    const winterSun = dayOf((d) => seasonOf(d) === 3 && weatherOf(seed, d) === 'sun');
    await jsClick('[data-action="flip"]'); // (the weather is looked at in the plain view; the mirror was checked above)
    await sleep(300);
    const view = async (day) => { await setDay(day, 12 * 60); await api('A.camera(14, 4, 0.9)'); await sleep(700); };
    // the game agrees with the arithmetic of this test
    await setDay(rainDay);
    check('the day of rain is rain for the game too', (await zoo()).weather === 'rain' && (await zoo()).season === 1);
    const stats = {};
    const cost = {};
    for (const [name, day] of [['cloud', cloudDay], ['sun', sunDay], ['rain', rainDay], ['snow', snowDay], ['autumn', leafDay], ['spring', springDay], ['winter', winterSun]]) {
      await view(day);
      stats[name] = { ...(await colours()), ...(await api('A.weatherDrawn()')) };
      cost[name] = await bench();
      await shot(`weather-${name}`);
    }
    console.log('  frame ms (normal):', JSON.stringify(Object.fromEntries(Object.entries(cost).map(([k, v]) => [k, Math.round(v * 10) / 10]))));
    console.log('  drawn:', JSON.stringify(Object.fromEntries(Object.entries(stats).map(([k, v]) => [k, `${v.ground}/${v.flakes}/${v.specks}`]))));
    check('rain is darker than a sunny summer day', stats.rain.lum < stats.sun.lum - 8, `${stats.rain.lum.toFixed(1)} vs ${stats.sun.lum.toFixed(1)}`);
    check('rain has drops falling and puddles on the ground', stats.rain.specks >= 20 && stats.rain.ground >= 2, JSON.stringify(stats.rain));
    check('snow lies on the ground and falls', stats.snow.white > stats.winter.white + 0.05 && stats.snow.specks >= 20, `${stats.snow.white.toFixed(3)} vs ${stats.winter.white.toFixed(3)} ${stats.snow.specks}`);
    check('autumn: leaves lie on the grass and the trees are orange', stats.autumn.ground >= 5 && stats.autumn.redness > stats.sun.redness + 0.03, `${stats.autumn.redness.toFixed(3)} vs ${stats.sun.redness.toFixed(3)} ground ${stats.autumn.ground}`);
    check('summer: flowers on the grass, and a sunny glow', stats.sun.ground >= 5, JSON.stringify(stats.sun));
    check('spring: blossoms on the grass', stats.spring.ground >= 2, JSON.stringify(stats.spring));
    // (the test zoo has no polar pen: every tile that is not a path turns to snow, then the arctic pens show their flakes)
    {
      const r0 = await api('A.raw()');
      const r1 = JSON.parse(JSON.stringify(r0));
      for (let x = -4; x < 40; x++) for (let y = -12; y < 30; y++) if (!r1.paths[`${x},${y}`]) r1.ground[`${x},${y}`] = 'snow';
      await api(`A.load(${JSON.stringify(r1)})`);
      await view(sunDay);
      stats.sun.flakes = (await api('A.weatherDrawn()')).flakes;
      await view(springDay);
      stats.spring.flakes = (await api('A.weatherDrawn()')).flakes;
      await shot('snow-pen');
      await api(`A.load(${JSON.stringify(r0)})`);
      await view(sunDay);
    }
    check('the arctic pen has snow in any weather', stats.sun.flakes > 0 && stats.spring.flakes > 0, `${stats.sun.flakes} ${stats.spring.flakes}`);
    check('the particles stay capped', Object.values(stats).every((s) => s.specks <= 70 && s.flakes <= 36 && s.ground <= 110), JSON.stringify(stats));
    // the light level draws less
    await jsClick('[data-action="gfx"]');
    await sleep(300);
    const lite = {};
    const liteCost = {};
    for (const [name, day] of [['cloud', cloudDay], ['rain', rainDay], ['snow', snowDay], ['autumn', leafDay]]) {
      await view(day);
      lite[name] = await api('A.weatherDrawn()');
      liteCost[name] = await bench();
    }
    await view(rainDay);
    await shot('weather-rain-light');
    console.log('  frame ms (light):', JSON.stringify(Object.fromEntries(Object.entries(liteCost).map(([k, v]) => [k, Math.round(v * 10) / 10]))));
    check('light graphics: fewer specks, nothing on the ground, no pen snow', Object.values(lite).every((s) => s.ground === 0 && s.flakes === 0 && s.specks <= 26), JSON.stringify(lite));
    // (software drawing varies a few ms from run to run, so the check is that light is never clearly slower)
    check('light graphics are no slower than normal', Object.keys(liteCost).every((k) => liteCost[k] <= cost[k] * 1.15 + 1.5), JSON.stringify([liteCost, cost]));
    await jsClick('[data-action="gfx"]');
    await sleep(300);
    // the pen of a polar animal in snow, close up; and guests with umbrellas in the rain
    await view(rainDay);
    await api('A.guests(undefined, {})');
    await api('A.still(false)');
    await sleep(2500);
    await api('A.still(true)');
    await api('A.camera(8, 9, 1.4)');
    await sleep(400);
    await shot('rain-guests');
    await view(leafDay);
    await api('A.camera(11, 2, 1.5)');
    await sleep(400);
    await shot('autumn-closeup');
    await view(sunDay);
    await api('A.camera(11, 2, 1.5)');
    await sleep(400);
    await shot('summer-closeup');

    // ------------------------------------------------------------------ the meerkat's wardrobe
    section("the meerkat's wardrobe");
    await jsClick('[data-action="flip"]'); // back to plain
    await sleep(200);
    await view(sunDay);
    await api('A.camera(14, 4, 0.9)');
    await page.evaluate(() => { const A = window.__leerland.zooApi; A.guide.set(true); });
    await sleep(500);
    const guideHash = () => page.evaluate(() => { const c = document.querySelector('.zoo-guide-art'); const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let hsh = 0; for (let i = 0; i < d.length; i += 4) hsh = (Math.imul(hsh, 31) + d[i] + d[i + 1] * 3 + d[i + 2] * 7 + d[i + 3]) | 0; return hsh; });
    // (the big test zoo has already won some trophies: start the wardrobe from a zoo with none, so what is locked is locked)
    {
      const r = await api('A.raw()');
      r.stickers = r.stickers.filter((x) => !x.startsWith('trophy-'));
      r.extra.bought = [];
      r.extra.dress = { scarf: 'red' };
      await api(`A.load(${JSON.stringify(r)})`);
      await api('A.guide.set(true)');
      await sleep(400);
    }
    const plainHash = await guideHash();
    const wb = page.locator('[data-action="wardrobe"]');
    check('there is a wardrobe button by the meerkat, big enough to tap', (await wb.count()) === 1 && (await wb.evaluate((b) => { const r = b.getBoundingClientRect(); return r.width >= 40 && r.height >= 40 && r.left >= 0 && r.right <= window.innerWidth; })));
    await jsClick('[data-action="wardrobe"]');
    await page.waitForSelector('.zoo-wardrobe-panel');
    await sleep(300);
    const nGarments = await page.locator('.wr-item[data-garment]:not(.wr-none)').count();
    check('the wardrobe shows every garment with a picture, in four groups', nGarments === 21 && (await page.locator('.wr-slot').count()) === 4 && (await page.locator('.wr-item canvas.wr-thumb').count()) >= 21);
    check('a locked garment says how to get it (a trophy, goals or a price)', (await page.locator('.wr-item[data-garment="grad"] .wr-state').innerText()).length > 5 && (await page.locator('.wr-item[data-garment="cap"] .wr-state').innerText()).includes('$'));
    console.log('  states:', JSON.stringify(await page.evaluate(() => Object.fromEntries([...document.querySelectorAll('.wr-item[data-garment]')].map((e) => [e.dataset.garment, e.dataset.state])))), JSON.stringify((await api('A.raw()')).stickers.filter((x) => x.startsWith('trophy-'))));
    await fits('the wardrobe');
    await shot('wardrobe');
    // a locked garment: tapping it says why
    await page.locator('.wr-item[data-garment="grad"]').click();
    await sleep(200);
    check('tapping a locked garment only says what to win', (await page.locator('.zoo-toast').count()) >= 1 && (await api('A.raw()')).extra.dress.hat === undefined);
    await clearToasts();
    // buying a cap
    const dollars0 = (await api('A.raw()')).dollars;
    await page.locator('.wr-item[data-garment="cap"]').click();
    await sleep(300);
    let raw = await api('A.raw()');
    check('buying a cap costs its price, and puts it on', dollars0 - raw.dollars === 20 && raw.extra.dress.hat === 'cap' && raw.extra.bought.includes('cap'), `${dollars0 - raw.dollars} ${JSON.stringify(raw.extra.dress)}`);
    check('the cap shows as worn', (await page.locator('.wr-item[data-garment="cap"]').getAttribute('data-state')) === 'worn');
    // a trophy unlocks the crown
    await page.evaluate(() => { const A = window.__leerland.zooApi; const r = A.raw(); r.stickers.push('trophy-star-5', 'trophy-first-pen'); A.load(r); });
    await closeAll();
    await jsClick('[data-action="wardrobe"]');
    await page.waitForSelector('.zoo-wardrobe-panel');
    await sleep(300);
    check('a trophy opens its garments (crown, top hat)', (await page.locator('.wr-item[data-garment="crown"]').getAttribute('data-state')) === 'owned' && (await page.locator('.wr-item[data-garment="top"]').getAttribute('data-state')) === 'owned');
    await page.locator('.wr-item[data-garment="crown"]').click();
    await page.locator('.wr-item[data-garment="sun"]').click();
    await page.locator('.wr-item[data-garment="bow"]').click();
    await sleep(300);
    raw = await api('A.raw()');
    check('one garment in each slot at a time, and the choice is kept', raw.extra.dress.hat === 'crown' && raw.extra.dress.glasses === 'sun' && raw.extra.dress.charm === 'bow' && raw.extra.dress.scarf === 'red', JSON.stringify(raw.extra.dress));
    const previewHash = () => page.evaluate(() => { const c = document.querySelector('.wr-preview'); const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let hsh = 0; for (let i = 0; i < d.length; i += 4) hsh = (Math.imul(hsh, 31) + d[i] + d[i + 1] * 3 + d[i + 2] * 7 + d[i + 3]) | 0; return hsh; });
    const dressedPreview = await previewHash();
    await shot('wardrobe-dressed');
    await closeAll();
    await sleep(500);
    const dressedHash = await guideHash();
    check('the meerkat on the screen is dressed now', dressedHash !== plainHash);
    // (a clipped picture of the meerkat for the screenshots)
    if (process.env.SHOTS) {
      const r = await page.locator('.zoo-guide-btn').boundingBox();
      if (r) await page.screenshot({ path: shotPath('meerkat-dressed'), clip: { x: Math.max(0, r.x - 40), y: Math.max(0, r.y - 20), width: Math.min(r.width + 80, Number(w)), height: r.height + 30 } });
    }
    // saved: leave and come back
    await api('A.save()');
    await page.evaluate(() => { location.hash = '#/map'; });
    await sleep(600);
    await jsClick('[data-island="zoo"]');
    await app.waitScreen('zoo');
    await page.waitForFunction(() => window.__leerland.zoo && window.__leerland.zooApi);
    await sleep(600);
    raw = await api('A.raw()');
    check('after coming back the meerkat is still dressed', raw.extra.dress.hat === 'crown' && raw.extra.bought.includes('cap') && raw.extra.bought.includes('sun'));
    await jsClick('[data-action="wardrobe"]');
    await page.waitForSelector('.zoo-wardrobe-panel');
    await sleep(300);
    check('and the wardrobe shows the same picture', (await previewHash()) === dressedPreview);
    // taking things off
    await page.locator('.wr-slot[data-slot="hat"] .wr-none').click();
    await sleep(200);
    check('"none" takes a garment off', (await api('A.raw()')).extra.dress.hat === '');
    await closeAll();
    // the same panel in the price panel's guide row
    await jsClick('.zoo-tool[data-tool="price"]');
    await page.waitForSelector('.zoo-price-panel');
    check('the gate panel has the wardrobe button and a dressed meerkat', (await page.locator('[data-action="wardrobe-row"]').count()) === 1 && (await page.locator('.zoo-guide-row canvas').count()) === 1);
    await fits('the gate panel');
    await closeAll();
  } catch (e) {
    failed++;
    console.log('STOPPED:', e.stack || e.message);
  }
  const problems = app.problems.filter((p) => !/voice|GL Driver|Failed to load resource|willReadFrequently/i.test(p));
  check('no errors in the console', problems.length === 0, problems.slice(0, 5).join(' | '));
  console.log(`${passed} passed, ${failed} failed`);
  await app.browser.close();
  process.exit(failed ? 1 : 0);
})();
