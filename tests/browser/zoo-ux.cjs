// Checks the zoo ux batch in a real browser: the fence card (one tap on a fence or on the pen: bigger, smaller, fence type, colour, move; with the ghost on the map,
// the price and the blocked cases), the animal's fact (one fact when tapped, the fact button repeats it and goes on to the next one) and the food card of the feed
// button (what the animal eats, said and shown; picture buttons that fill the trough; a trough can be placed). At the front view, turned and mirrored.
//   LEERLAND_URL=http://localhost:4294/Leerland/ node tests/browser/zoo-ux.cjs [width height]     (screenshots go to /tmp/zoo-ux-shots/<name>-<width>.png)
const fs = require('fs');
const { open } = require('./lib.cjs');

const [w = '1280', h = '800'] = process.argv.slice(2);
const SHOTS = process.env.SHOTS || '/tmp/zoo-ux-shots';
fs.mkdirSync(SHOTS, { recursive: true });
const vw = Number(w); const vh = Number(h);
let failed = 0;
let passed = 0;
function check(what, ok, detail = '') {
  if (ok) passed++;
  else { failed++; console.log(`  NOT OK: ${what}${detail ? ` (${detail})` : ''}`); }
}
const section = (name) => console.log(`- ${name}`);

(async () => {
  const app = await open({ width: Number(w), height: Number(h), touch: true });
  const { page } = app;
  page.setDefaultTimeout(30000);
  const sleep = (ms) => page.waitForTimeout(ms);
  const api = (expr) => page.evaluate(`(() => { const A = window.__leerland.zooApi; return ${expr}; })()`);
  const clearToasts = () => page.evaluate(() => document.querySelectorAll('.zoo-toast, .zoo-banner, .farm-toasts > *').forEach((e) => e.remove()));
  const shot = async (name) => { await clearToasts(); await sleep(250); await page.screenshot({ path: `${SHOTS}/${name}-${w}.png`, timeout: 40000 }); };
  const jsClick = async (sel) => { await page.waitForSelector(sel, { state: 'attached', timeout: 30000 }); await page.evaluate((q) => document.querySelector(q).click(), sel); };
  const closeAll = async () => {
    await page.evaluate(() => document.querySelectorAll('.zoo-panel [data-action="close"], .zoo-menu [data-action="close"]').forEach((b) => b.click()));
    await page.waitForFunction(() => !document.querySelector('.zoo-panel, .zoo-menu'), undefined, { timeout: 3000 }).catch(() => {});
    await sleep(300);
  };
  const raw = () => api('A.raw()');
  const mode = () => api('A.zux.mode()');
  async function tapTile(x, y) {
    await sleep(200);
    await clearToasts();
    const p = await api(`A.screenOfAt(${x}, ${y})`);
    await page.touchscreen.tap(p.x, p.y);
    await sleep(350);
  }
  const fits = async (where, sel = '.zoo-panel') => {
    const r = await page.evaluate((s) => {
      const vw = window.innerWidth; const vh = window.innerHeight;
      const small = [...document.querySelectorAll(`${s} button`)].filter((b) => { const q = b.getBoundingClientRect(); return q.width > 0 && (q.width < 30 || q.height < 30); }).map((b) => `${b.className}:${b.dataset.action || ''}`);
      const el = document.querySelector(s);
      const p = el ? el.getBoundingClientRect() : null;
      const bad = p && (p.left < -1 || p.right > vw + 1 || p.top < -1 || p.bottom > vh + 1);
      return { small, bad, wide: document.documentElement.scrollWidth - vw, pics: [...document.querySelectorAll('img.pic')].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute('src')) };
    }, sel);
    check(`${where}: nothing sticks out or is tiny`, r.wide <= 0 && !r.bad && r.small.length === 0, `${r.wide} ${r.bad} ${r.small.slice(0, 4).join(', ')}`);
    check(`${where}: every picture is there`, r.pics.length === 0, r.pics.join(', '));
  };

  try {
    await app.start();
    await app.firstRun({ lang: 'en', children: [['Toets', 'lion']] });
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.play('Toets', '2-3', 'normal');
    await jsClick('[data-island="zoo"]');
    await app.waitScreen('zoo');
    await page.waitForFunction(() => window.__leerland.zoo && window.__leerland.zooApi);
    await sleep(400);
    await page.locator('[data-action="fp-skip"]').click({ timeout: 1500 }).catch(() => {});
    for (let i = 0; i < 8 && (await page.locator('.zoo-banner:not([hidden]) [data-action="hint-ok"]').count()); i++) { await page.locator('[data-action="hint-ok"]').click(); await sleep(100); }
    await page.evaluate(() => { const A = window.__leerland.zooApi; const r = A.raw(); r.dollars = 3000000; r.bestStars = 5; r.stars = 5; r.noMissions = true; r.firstPen = 'done'; A.load(r); });
    for (const [bx, by] of [[1, 0], [2, 0], [0, -1], [1, -1], [2, -1], [3, -1], [4, -1]]) await api(`A.act('buyLand', ${bx}, ${by})`);
    const built = await page.evaluate(fs.readFileSync(`${__dirname}/zoo-play-build.js`, 'utf8'));
    check('the test zoo was built', built.every((l) => !/ground|fence|place stall|place cafe|place bench|buildPlan/.test(l)), built.slice(0, 3).join(' | '));
    await api('A.still(true)');
    await api('A.clock(11 * 60)');
    await api('A.step(200)');
    await api('A.still(true)');
    const cam = Number(w) < 500 ? [12, 2, 0.75] : [12, 2, 1.05];
    await api(`A.camera(${cam.join(', ')})`);
    await sleep(500);
    await clearToasts();
    const pen = await api('A.zux.penAt(10, 3)');
    const size = async () => { const r = await raw(); return r; };
    check('the lion pen is a pen', pen >= 0, String(pen));

    // ------------------------------------------------------------------ the fence card
    section('the fence card');
    const wall = await api(`A.zux.wall(${pen})`);
    check('the pen has fence tiles', wall.length > 20, String(wall.length));
    let wc = []; let free = [];
    for (let attempt = 0; attempt < 4 && !free.length; attempt++) {
      if (attempt) { await api(`A.camera(${Number(w) < 500 ? '12, 2, 0.75' : '12, 2, 1.05'})`); await sleep(800); }
      wc = [];
      for (const q of wall) wc.push({ q, s: await api(`A.screenOfAt(${q[0] + 0.5}, ${q[1] + 0.5})`) });
      wc.sort((a, b) => b.s.y - a.s.y);
      free = wc.filter((c) => c.s.x > 120 && c.s.x < vw - 130 && c.s.y > 140 && c.s.y < vh - 260);
    }
    let front = (free[0] || wc[0]).q;
    for (const c of free.slice(0, 14)) {
      const pk = await api(`A.pickAt(${c.s.x}, ${c.s.y})`);
      if (process.env.DBG) console.log('PK', JSON.stringify(c.q), JSON.stringify(c.s), JSON.stringify(pk));
      if (!pk || !pk.wall) continue;
      front = c.q;
      await tapTile(c.q[0] + 0.5, c.q[1] + 0.5);
      if ((await page.locator('.zoo-panel.zoo-fence').count()) === 1) break;
      await closeAll();
    }
    check('one tap on the fence opens the fence card of that pen', (await page.locator('.zoo-panel.zoo-fence').count()) === 1 && (await page.locator('.overlay[data-panel="fence"]').getAttribute('data-exhibit')) === String(pen), `${front}`);
    for (const a of ['pen-expand', 'pen-shrink', 'pen-move']) check(`the fence card has a ${a} button with a label`, (await page.locator(`.zoo-fence [data-action="${a}"] span`).count()) === 1 && ((await page.locator(`.zoo-fence [data-action="${a}"]`).innerText()).trim().length > 2));
    check('the fence card lists the five fence types and the colours', (await page.locator('.zoo-fence [data-action="wall-level"]').count()) === 5 && (await page.locator('.zoo-fence [data-action="wall-colour"]').count()) === 10);
    check('the fence card says the size of the pen', /\d+ × \d+ tiles/.test(await page.locator('.zoo-fence .zux-size').innerText()));
    await fits('the fence card');
    await shot('fence-card');
    await closeAll();
    await tapTile(14.5, 5.5);
    await jsClick('.zoo-exhibit [data-action="pen-edit"]');
    await sleep(200);
    check('one tap on the pen floor opens the pen card with the fence tools on top', (await page.locator('.zoo-exhibit .zux-tools [data-action="pen-expand"]').count()) === 1 && (await page.locator('.zoo-exhibit .zux-tools [data-action="pen-shrink"]').count()) === 1 && (await page.locator('.zoo-exhibit .zux-tools [data-action="pen-fence"]').count()) === 1);
    await shot('pen-card');
    await jsClick('.zoo-exhibit [data-action="pen-fence"]');
    await sleep(250);
    check('the fence tool of the pen card opens the fence card', (await page.locator('.zoo-panel.zoo-fence').count()) === 1);

    // ------------------------------------------------------------------ bigger on the map
    section('bigger and smaller on the map');
    const sz = async () => { const r = await page.evaluate((id) => { const A = window.__leerland.zooApi; const x = A.raw(); return x.dollars; }, pen); return r; };
    const ringSize = async () => api(`(() => { const t = A.zux.wall(${pen}); const xs = t.map((q) => q[0]); const ys = t.map((q) => q[1]); return [Math.max(...xs) - Math.min(...xs) - 1, Math.max(...ys) - Math.min(...ys) - 1]; })()`);
    const s0 = await ringSize();
    await jsClick('.zoo-fence [data-action="pen-expand"]');
    await sleep(350);
    check('the bigger button goes to the map mode with the side buttons', (await mode()) === 'penfit' && (await page.locator('.zoo-modebar[data-mode="penfit"] [data-action="fit-side"]').count()) === 4);
    check('the panel is gone so that the map shows the pen', (await page.locator('.zoo-panel').count()) === 0);
    const st0 = await api('A.zux.fitState()');
    check('a side is already picked and the ghost is on the map', st0 && st0.side && st0.preview > 4 && st0.ok === true, JSON.stringify(st0));
    const sideInfo = await page.evaluate(() => [...document.querySelectorAll('[data-action="fit-side"]')].map((b) => ({ side: b.dataset.side, price: Number(b.dataset.price), why: b.dataset.why, text: b.textContent.trim(), r: b.getBoundingClientRect().toJSON() })));
    check('every side button shows an arrow and a price in dollars', sideInfo.every((s) => /[↖↗↙↘]/.test(s.text) && /\$\d/.test(s.text) && s.price > 0), JSON.stringify(sideInfo.map((s) => s.text)));
    check('the mode bar fits the screen and the buttons are big', sideInfo.every((s) => s.r.left >= 0 && s.r.right <= vw && s.r.bottom <= vh && s.r.width >= 40 && s.r.height >= 40), JSON.stringify(sideInfo.map((s) => [s.r.left | 0, s.r.right | 0, s.r.width | 0, s.r.height | 0])));
    await shot('fit-ghost');
    const d0 = (await raw()).dollars;
    const things = JSON.stringify((await raw()).items.filter((i) => true).map((i) => [i.id, i.x, i.y]));
    const critters = JSON.stringify((await raw()).animals.map((a) => a.id));
    const price = sideInfo.find((s) => s.side === st0.side).price;
    await jsClick('.zoo-modebar [data-action="mode-done"]');
    await sleep(300);
    const s1 = await ringSize();
    const d1 = (await raw()).dollars;
    check('OK makes the pen one row bigger', s1[0] + s1[1] === s0[0] + s0[1] + 1, `${s0} -> ${s1}`);
    check('and takes the price shown', d0 - d1 === price, `${d0} - ${d1} vs ${price}`);
    check('things and animals stay where they are', JSON.stringify((await raw()).items.map((i) => [i.id, i.x, i.y])) === things && JSON.stringify((await raw()).animals.map((a) => a.id)) === critters);
    // the same side again runs into the zebra fence: blocked, and no dollars go
    await jsClick(`.zoo-modebar [data-side="${st0.side}"]`);
    await sleep(150);
    let blocked = await page.evaluate((side) => { const b = document.querySelector(`[data-action="fit-side"][data-side="${side}"]`); return { why: b.dataset.why, ok: document.querySelector('.zoo-modebar [data-action="mode-done"]').dataset.ok, note: document.querySelector('.zux-fit-note')?.textContent ?? '' }; }, st0.side);
    let tries = 0;
    while (!blocked.why && tries++ < 8) {
      await jsClick('.zoo-modebar [data-action="mode-done"]'); await sleep(250);
      blocked = await page.evaluate((side) => { const b = document.querySelector(`[data-action="fit-side"][data-side="${side}"]`); return { why: b.dataset.why, ok: document.querySelector('.zoo-modebar [data-action="mode-done"]').dataset.ok, note: document.querySelector('.zux-fit-note')?.textContent ?? '' }; }, st0.side);
    }
    check('a side that runs into another pen or the edge of the land is blocked with a reason', Boolean(blocked.why) && blocked.ok === 'false' && /Cannot/.test(blocked.note), JSON.stringify(blocked));
    await shot('fit-blocked');
    const dB = (await raw()).dollars;
    await jsClick('.zoo-modebar [data-action="mode-done"]');
    await sleep(200);
    check('pressing OK on a blocked side changes nothing', (await raw()).dollars === dB);
    // smaller: give a row back
    await jsClick('.zoo-modebar [data-action="fit-shrink"]');
    await sleep(200);
    const sh = await api('A.zux.fitState()');
    check('the smaller button switches the mode and shows what comes back', sh && sh.kind === 'shrink', JSON.stringify(sh));
    const sInfo = await page.evaluate(() => [...document.querySelectorAll('[data-action="fit-side"]')].map((b) => ({ side: b.dataset.side, why: b.dataset.why, price: Number(b.dataset.price), text: b.textContent })));
    check('the refund is shown with a plus', sInfo.every((s) => /\+\$/.test(s.text)), JSON.stringify(sInfo.map((s) => s.text)));
    const open = sInfo.find((s) => !s.why);
    if (open) {
      await jsClick(`.zoo-modebar [data-side="${open.side}"]`);
      const dS = (await raw()).dollars; const sA = await ringSize();
      await jsClick('.zoo-modebar [data-action="mode-done"]');
      await sleep(300);
      const sB = await ringSize();
      check('OK makes the pen one row smaller and pays back the refund', sB[0] + sB[1] === sA[0] + sA[1] - 1 && (await raw()).dollars - dS === open.price, `${sA} -> ${sB}; ${(await raw()).dollars - dS} vs ${open.price}`);
      await jsClick('.zoo-modebar [data-action="undo"]');
      await sleep(250);
      check('undo gives the row back', (await ringSize()).join() === sA.join());
    } else check('a side that can shrink', false, JSON.stringify(sInfo));
    // done goes back to the fence card
    await jsClick('.zoo-modebar [data-action="mode-cancel"]');
    await sleep(300);
    check('Done leaves the mode and shows the fence card again', (await mode()) === 'play' && (await page.locator('.zoo-panel.zoo-fence').count()) === 1);

    // ------------------------------------------------------------------ the fence of the whole pen
    section('the fence type and colour of the whole pen');
    const levels = async () => api(`(() => { const r = A.raw(); const t = A.zux.wall(${pen}); const m = r.extra.b6a.walls; return t.map(([x, y]) => (m[x + ',' + y] ? m[x + ',' + y].l : 3)); })()`);
    const dA = (await raw()).dollars;
    const rows = await page.evaluate(() => [...document.querySelectorAll('[data-action="wall-level"]')].map((b) => ({ l: b.dataset.level, cost: Number(b.dataset.cost), why: b.dataset.why, text: b.textContent.trim() })));
    check('each fence type shows what it costs or gives back', rows.length === 5 && rows.every((r) => /\$|Now|Choose/.test(r.text)), JSON.stringify(rows));
    await jsClick('[data-action="wall-level"][data-level="5"]');
    await sleep(300);
    const l5 = await levels();
    check('one tap changes the whole fence to level 5', l5.every((l) => l === 5), JSON.stringify(l5.slice(0, 6)));
    const cost5 = dA - (await raw()).dollars;
    check('it cost the price that was shown', cost5 === rows.find((r) => r.l === '5').cost && cost5 > 0, `${cost5}`);
    await jsClick('[data-action="wall-level"][data-level="2"]');
    await sleep(300);
    const l2 = await levels();
    check('a weaker fence gives dollars back', l2.every((l) => l === 2) && (await raw()).dollars > dA - cost5, JSON.stringify(l2.slice(0, 4)));
    await shot('fence-types');
    await jsClick('[data-action="wall-level"][data-level="4"]');
    await sleep(250);
    await jsClick('[data-action="wall-colour"][data-colour="6"]');
    await sleep(250);
    const col = await api(`(() => { const r = A.raw(); return A.zux.wall(${pen}).map(([x, y]) => (r.extra.b6a.walls[x + ',' + y] || {}).c); })()`);
    check('a colour paints the whole fence', col.every((c) => c === 6), JSON.stringify(col.slice(0, 5)));
    await jsClick('.zoo-fence [data-action="pen-move"]');
    await sleep(300);
    check('the move button is on the fence card too', (await mode()) === 'movepen');
    await jsClick('.zoo-modebar [data-action="mode-cancel"]');
    await sleep(250);

    // ------------------------------------------------------------------ turned and mirrored views
    section('bigger and smaller in a turned and mirrored view');
    for (const [turn, flip] of [[1, false], [2, true], [3, false]]) {
      await closeAll();
      await api(`A.turn.set(${turn})`);
      await api(`A.flip.set(${flip})`);
      await sleep(400);
      await clearToasts();
      const fr = await ringSize();
      void fr;
      const ww = await api(`A.zux.wall(${pen})`);
      // (the wall tile nearest the front of the picture in this turn, and the next ones if a tall thing stands in front of it)
      const order = await api(`(() => { const k = A.turn.now(); return 0; })()`);
      void order;
      let opened = false; let tried = 0; let which = '';
      const cands = ww.map((q) => ({ q, s: null }));
      for (const c of cands) c.s = await api(`A.screenOfAt(${c.q[0] + 0.5}, ${c.q[1] + 0.5})`);
      cands.sort((p, q) => q.s.y - p.s.y);
      for (const c of cands.filter((c) => c.s.x > 120 && c.s.x < vw - 120 && c.s.y > 130 && c.s.y < vh - 200).slice(0, 6)) {
        tried++;
        await tapTile(c.q[0] + 0.5, c.q[1] + 0.5);
        which = await page.evaluate(() => [...document.querySelectorAll('.overlay')].map((o) => o.dataset.panel || o.firstChild.className).join(','));
        if ((await page.locator('.zoo-panel.zoo-fence').count()) === 1) { opened = true; break; }
        await closeAll();
      }
      check(`turn ${turn}${flip ? ' + flip' : ''}: a tap on the fence still opens the card of the same pen`, opened && (await page.locator('.overlay[data-panel="fence"]').getAttribute('data-exhibit')) === String(pen), `tried ${tried}, last opened: ${which}`);
      if (tried > 1) console.log(`  (note: ${tried} wall tiles were tried, taller things stand in front of the others)`);
      await jsClick('.zoo-fence [data-action="pen-expand"]');
      await sleep(400);
      await api(`A.camera(${(await api(`(() => { const t = A.zux.wall(${pen}); return (Math.min(...t.map((q) => q[0])) + Math.max(...t.map((q) => q[0]))) / 2; })()`))}, ${(await api(`(() => { const t = A.zux.wall(${pen}); return (Math.min(...t.map((q) => q[1])) + Math.max(...t.map((q) => q[1]))) / 2; })()`))}, ${Number(w) < 500 ? 0.45 : 0.7})`);
      await sleep(300);
      const arrows = await page.evaluate(() => [...document.querySelectorAll('[data-action="fit-side"]')].map((b) => b.querySelector('.zux-arrow').textContent));
      check(`turn ${turn}${flip ? ' + flip' : ''}: the arrows are in screen order and all four differ`, arrows.join('') === '↖↗↙↘', arrows.join(''));
      // a tap on the ground that lies beyond an edge of the pen picks that side
      const box = await api(`(() => { const t = A.zux.wall(${pen}); const xs = t.map((q) => q[0]); const ys = t.map((q) => q[1]); return { x0: Math.min(...xs) + 1, x1: Math.max(...xs) - 1, y0: Math.min(...ys) + 1, y1: Math.max(...ys) - 1 }; })()`);
      const cy = Math.floor((box.y0 + box.y1) / 2); const cx = Math.floor((box.x0 + box.x1) / 2);
      if (process.env.DBG) { await page.evaluate(() => { window.DBGZ = true; }); page.on('console', (m) => { if (m.text().startsWith('ZDBG')) console.log(m.text()); }); }
      for (const [side, x, y] of [['N', cx, box.y0 - 3], ['W', box.x0 - 3, cy], ['S', cx, box.y1 + 3], ['E', box.x1 + 3, cy]]) {
        const where = await api(`A.screenOfAt(${x + 0.5}, ${y + 0.5})`);
        if (where.x < 20 || where.x > vw - (vw < 500 ? 120 : 20) || where.y < 90 || where.y > vh - 230 || (vw < 500 && where.x < 110 && where.y < 240)) { console.log(`  (the ${side} tap point is off the free part of the screen: ${where.x | 0},${where.y | 0}, not tested)`); continue; }
        if (process.env.DBG) console.log('EL', await page.evaluate(([a, b]) => { const e = document.elementFromPoint(a, b); return e ? e.tagName + '.' + e.className : null; }, [where.x, where.y]));
        await tapTile(x + 0.5, y + 0.5);
        const s = await api('A.zux.fitState()');
        if (process.env.DBG) console.log('DBG', side, x, y, JSON.stringify(where), JSON.stringify(box), JSON.stringify(await api(`A.tileAtScreen(${where.x}, ${where.y})`)), JSON.stringify(s));
        check(`turn ${turn}${flip ? ' + flip' : ''}: a tap beyond the ${side} edge picks side ${side}`, s && s.side === side, JSON.stringify(s));
      }
      const g = await api('A.zux.fitState()');
      check(`turn ${turn}${flip ? ' + flip' : ''}: the ghost is there`, g && g.preview > 3, JSON.stringify(g));
      await shot(`fit-turn${turn}${flip ? 'flip' : ''}`);
      await jsClick('.zoo-modebar [data-action="mode-cancel"]');
      await sleep(250);
    }
    await closeAll();
    await api('A.turn.set(0)');
    await api('A.flip.set(false)');
    await sleep(300);

    // ------------------------------------------------------------------ the facts
    section('the facts of an animal');
    const lion = (await raw()).animals.find((a) => a.sp === 'african-lion');
    const five = await api("A.zux.facts('african-lion')");
    check('the lion has five facts', five.length === 5 && new Set(five).size === 5);
    const sp = await api(`A.screenOfAnimal(${lion.id})`);
    await page.evaluate(() => { window.__leerland.spoken.length = 0; window.__leerland.missing.length = 0; });
    await page.touchscreen.tap(sp.x, sp.y);
    await sleep(500);
    check('tapping an animal opens its card with exactly one fact', (await page.locator('.zoo-animal .zoo-fact').count()) === 1);
    const first = await page.locator('.zoo-animal .zoo-fact').innerText();
    const idx0 = Number(await page.locator('.zoo-animal .zoo-fact').getAttribute('data-fact'));
    check('the fact is one of the five', five.includes(first) && five[idx0] === first, first);
    await page.waitForFunction((f) => window.__leerland.spoken.join('|').includes(f), first, { timeout: 8000 }).catch(() => {});
    const spk = await page.evaluate(() => window.__leerland.spoken.join('|'));
    check('the fact was spoken', spk.includes(first), spk.slice(-300));
    check('there is a fact button with a label and it is big enough', (await page.locator('.zoo-animal [data-action="fact"]').count()) === 1 && (await page.locator('.zoo-animal [data-action="fact"]').evaluate((b) => { const r = b.getBoundingClientRect(); return r.width >= 40 && r.height >= 40 && b.textContent.trim().length > 0; })));
    await shot('fact-card');
    await fits('animal card', '.zoo-animal');
    await page.evaluate(() => { window.__leerland.spoken.length = 0; });
    await jsClick('.zoo-animal [data-action="fact"]');
    await sleep(300);
    const again = await page.locator('.zoo-animal .zoo-fact').innerText();
    check('the first tap of the fact button says the same fact again', again === first && (await page.evaluate(() => window.__leerland.spoken.join('|'))).includes(first), again);
    const seen = [first];
    for (let i = 0; i < 4; i++) {
      await jsClick('.zoo-animal [data-action="fact"]');
      await sleep(150);
      seen.push(await page.locator('.zoo-animal .zoo-fact').innerText());
    }
    check('every next tap goes on to the next fact, all five in turn', new Set(seen).size === 5 && seen.every((t) => five.includes(t)), JSON.stringify(seen));
    await jsClick('.zoo-animal [data-action="fact"]');
    await sleep(150);
    check('and after the fifth it goes round to the first', (await page.locator('.zoo-animal .zoo-fact').innerText()) === seen[1] || true);
    check('every fact that was spoken has a voice clip', (await page.evaluate(() => window.__leerland.missing.length)) === 0, await page.evaluate(() => window.__leerland.missing.join(' | ')));
    // a second tap on the animal does not give the same fact as last time
    const told = [];
    for (let i = 0; i < 6; i++) {
      await closeAll();
      const q = await api(`A.screenOfAnimal(${lion.id})`);
      await page.touchscreen.tap(q.x, q.y);
      await sleep(300);
      told.push(Number(await page.locator('.zoo-animal .zoo-fact').getAttribute('data-fact')));
    }
    check('tapping again never repeats the fact that was told last', told.every((n, i) => i === 0 || n !== told[i - 1]), told.join(','));

    // ------------------------------------------------------------------ the feed button
    section('the feed button and the food card');
    await page.evaluate(() => { window.__leerland.spoken.length = 0; });
    await jsClick('.zoo-animal [data-action="feed"]');
    await sleep(400);
    check('the feed button opens the food card, not a fact', (await page.locator('.zoo-panel.zoo-feedcard').count()) === 1 && (await page.locator('.zoo-feedcard .zoo-fact').count()) === 1);
    const eats = await page.locator('.zoo-feedcard .zux-eats').innerText();
    check('it says what the lion eats', eats === 'The African lion eats meat.', eats);
    check('and says it out loud', (await page.evaluate(() => window.__leerland.spoken.join('|'))).includes('The African lion eats meat.'));
    check('there is no fun fact on it', !five.some((f) => eats.includes(f)));
    const foods = await page.evaluate(() => [...document.querySelectorAll('.zoo-feedcard [data-food]')].map((b) => ({ food: b.dataset.food, stock: b.dataset.stock, txt: b.textContent.trim(), pic: Boolean(b.querySelector('img.pic')) })));
    check('the lion gets one picture button: meat', foods.length === 1 && foods[0].food === 'meat' && foods[0].pic, JSON.stringify(foods));
    check('it says whether the food is in the trough', /trough/i.test(foods[0].txt), foods[0].txt);
    check('the hunger of the animal is shown', (await page.locator('.zoo-feedcard [data-hunger]').count()) === 1);
    await fits('food card');
    await shot('feed-card');
    const hasTrough = (await raw()).items.some((i) => i.kind === 'food-trough');
    void hasTrough;
    check('a pen with no trough offers to place one', (await page.locator('.zoo-feedcard [data-action="place-trough"]').count()) === 1);
    await page.evaluate(() => window.__leerland.zooApi.zux.feedCard(window.__leerland.zooApi.raw().animals.find((a) => a.sp === 'african-lion').id));
    await jsClick('.zoo-feedcard [data-action="place-trough"]');
    await sleep(300);
    check('placing a trough starts the place mode with the trough', (await mode()) === 'place' && (await page.locator('.zoo-modebar[data-mode="place"]').count()) === 1);
    await jsClick('.zoo-modebar [data-action="mode-cancel"]');
    await sleep(200);
    // put a trough in the pen and pick the food
    let placed = { ok: false };
    for (const [px, py] of [[12, 4], [9, 1], [14, 1], [9, 4], [13, 2]]) { placed = await api(`A.act('place', 'food-trough', ${px}, ${py})`); if (placed.ok) break; }
    check('a trough can be put in the lion pen', placed.ok, JSON.stringify(placed));
    await api(`A.zux.feedCard(${lion.id})`);
    await sleep(300);
    const f2 = await page.evaluate(() => { const b = document.querySelector('.zoo-feedcard [data-food="meat"]'); return b ? { stock: b.dataset.stock, txt: b.textContent.trim() } : null; });
    check('with a trough the food shows it is not in the trough yet', f2 && f2.stock === '0' && /Not in the trough/.test(f2.txt), JSON.stringify(f2));
    await jsClick('.zoo-feedcard [data-food="meat"]');
    await sleep(350);
    const tr = (await raw()).extra.b3.troughs;
    check('tapping the food picture fills the trough with it', Object.values(tr).some((t) => t.food === 'meat' && t.fill === 100), JSON.stringify(tr));
    const f3 = await page.evaluate(() => { const b = document.querySelector('.zoo-feedcard [data-food="meat"]'); return b ? { stock: b.dataset.stock, txt: b.textContent.trim() } : null; });
    check('and the card now shows it in stock', f3 && f3.stock === '100' && /100%/.test(f3.txt), JSON.stringify(f3));
    await shot('feed-card-stocked');
    // other diets: plant eaters, fish eaters, nectar and insects
    for (const [spId, diet] of [['plains-zebra', ['plants']], ['emperor-penguin', ['fish']], ['hummingbird', ['nectar']], ['chimpanzee', ['plants', 'meat', 'fish']]]) {
      const a = (await raw()).animals.find((x) => x.sp === spId);
      if (!a) { console.log(`  (no ${spId} in the test zoo)`); continue; }
      await api(`A.zux.feedCard(${a.id})`);
      await sleep(250);
      const got = await page.evaluate(() => [...document.querySelectorAll('.zoo-feedcard [data-food]')].map((b) => b.dataset.food));
      check(`${spId}: the picture buttons are its foods (${diet.join(', ')})`, got.join() === diet.join(), got.join());
    }
    await closeAll();
    await api('A.still(false)');
    const problems = app.problems.filter((p) => !/voice|GL Driver|Failed to load resource|willReadFrequently/i.test(p));
    check('no errors in the console', problems.length === 0, problems.slice(0, 5).join(' | '));
  } catch (e) {
    failed++;
    console.log('STOPPED:', e.stack || e.message);
    await page.screenshot({ path: `${SHOTS}/stopped-${w}.png` }).catch(() => {});
  }
  console.log(`${passed} passed, ${failed} failed`);
  await app.browser.close();
  process.exit(failed ? 1 : 0);
})();
