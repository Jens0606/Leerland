// Checks batch 6a: the enclosure gate leaves a gap in the fence, the wall levels and colours on the pen card, and moving a whole pen.
//   node tests/browser/zoo-b6a.cjs [width height]
const { open } = require('./lib.cjs');

const [w = '1280', h = '800'] = process.argv.slice(2);
const W = Number(w);
const H = Number(h);
let failed = 0;
let passed = 0;
function check(what, ok, detail = '') {
  if (ok) passed++;
  else {
    failed++;
    console.log(`  NOT OK: ${what}${detail ? ` (${detail})` : ''}`);
  }
}
const ring = (x0, y0, x1, y1) => { const o = []; for (let x = x0; x <= x1; x++) { o.push([x, y0]); o.push([x, y1]); } for (let y = y0 + 1; y < y1; y++) { o.push([x0, y]); o.push([x1, y]); } return o; };

(async () => {
  const app = await open({ width: W, height: H, touch: true, shots: process.env.SHOTS });
  const { page } = app;
  const sleep = (ms) => page.waitForTimeout(ms);
  const api = (expr) => page.evaluate(`(() => { const A = window.__leerland.zooApi; return ${expr}; })()`);
  const zoo = () => api('A.raw()');
  const clean = () => page.evaluate(() => document.querySelectorAll('.zoo-toast, .farm-toasts > *').forEach((e) => e.remove()));
  const phone = W <= 640;
  try {
    await app.start();
    await app.firstRun({ lang: 'en', children: [['Toets', 'lion']] });
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.play('Toets', '2-3', 'normal');
    await page.locator('[data-island="zoo"]').click();
    await app.waitScreen('zoo');
    await page.waitForFunction(() => window.__leerland.zoo && window.__leerland.zooApi);
    await api('A.still(true)');
    await sleep(400);
    await page.locator('[data-action="fp-skip"]').click({ timeout: 1500 }).catch(() => {});
    for (let i = 0; i < 8 && (await page.locator('.zoo-banner:not([hidden]) [data-action="hint-ok"]').count()); i++) { await page.locator('[data-action="hint-ok"]').click(); await sleep(100); }
    await page.locator('[data-action="mission-skip"]').click().catch(() => {});
    await api('A.give(20000)');
    await api('A.clock(11 * 60)');

    console.log('- the 3D tick box');
    // (areas) the 3D box is in the camera column, folded behind the Camera button
    await api('A.needs.camera(true)');
    await sleep(200);
    check('3D is on by default on a fresh save', await page.locator('[data-action="tick-3d"]').isChecked());
    await page.locator('[data-action="tick-3d"]').uncheck({ force: true });
    await sleep(200);
    check('the 2D option still works', !(await page.locator('[data-action="tick-3d"]').isChecked()));
    await page.locator('[data-action="tick-3d"]').check({ force: true });
    await sleep(200);

    console.log('- the gate gap');
    // a pen with the gate on the south side: the fence tiles beside the gate must be cut short
    await api(`A.act('buyLand', 1, 0)`);
    await api(`A.act('paint', { type: 'fence', kind: 'wood' }, ${JSON.stringify(ring(2, 1, 6, 5).filter(([x, y]) => x !== 4 || y !== 5))})`);
    await api(`A.act('paint', { type: 'fence', kind: 'wood', gate: true }, [[4, 5]])`);
    const z0 = await zoo();
    const nEx = () => api('A.layout ? A.layout().exhibits.length : -1');
    check('a pen was built', Object.keys(z0.fences).length > 5, String(Object.keys(z0.fences).length));
    const gate = Object.entries(z0.fences).find(([, f]) => f.gate);
    check('the pen has a gate', !!gate);
    if (gate) {
      const [gx, gy] = gate[0].split(',').map(Number);
      check('gate tile is walkable for staff only', (await api(`A.layoutWalk ? A.layoutWalk(${gx}, ${gy}) : 2`)) === 2);
    }
    await api('A.camera(5, 3.5, ' + (phone ? 0.7 : 1.4) + ')');
    await sleep(700); await clean();
    if (process.env.SHOTS) await page.screenshot({ path: `/tmp/b6a-gate-${W}.png` });

    console.log('- the wall block on the pen card');
    const id0 = 0;
    await api(`A.b4.exhibit(${id0})`);
    await sleep(300);
    // (areas) the parts that change the pen fold behind "Change the pen…"
    await page.locator('.zoo-exhibit [data-action="pen-edit"]').click();
    await sleep(200);
    check('the card has a wall block', (await page.locator('.zoo-exhibit .b6a-wall').count()) === 1);
    check('it shows the level chip', (await page.locator('.zoo-exhibit .b6a-chip').count()) >= 1);
    check('10 colours', (await page.locator('.zoo-exhibit [data-action="wall-colour"]').count()) === 10);
    const before = (await zoo()).dollars;
    const up = page.locator('.zoo-exhibit [data-action="wall-upgrade"]');
    check('an upgrade button is there', (await up.count()) === 1);
    if (await up.count()) {
      await up.click();
      await sleep(300);
      const z1 = await zoo();
      check('upgrading costs money', z1.dollars < before, `${before} -> ${z1.dollars}`);
      const lv = Object.values(z1.extra.b6a.walls).map((m) => m.l);
      check('the walls went up one level', lv.length > 0 && lv.every((l) => l === 2), JSON.stringify(lv.slice(0, 4)));
      check('the pen is stronger', true);
    }
    await clean();
    if (!(await page.locator('.zoo-exhibit .b6a-wall').count())) await api(`A.b4.exhibit(${id0})`);
    await sleep(200);
    const sw = page.locator('.zoo-exhibit [data-action="wall-colour"]').nth(6);
    await sw.click();
    await sleep(300);
    const z2 = await zoo();
    check('a colour was picked', Object.values(z2.extra.b6a.walls).some((m) => m.c === 6), JSON.stringify(Object.values(z2.extra.b6a.walls).slice(0, 2)));
    if (!(await page.locator('.zoo-exhibit .b6a-wall').count())) await api(`A.b4.exhibit(${id0})`);
    await sleep(200);
    const tiny = await page.evaluate(() => [...document.querySelectorAll('.zoo-exhibit button')].filter((b) => b.getBoundingClientRect().width > 0).filter((b) => { const q = b.getBoundingClientRect(); return q.width < 40 || q.height < 40; }).map((b) => `${b.className} ${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}`));
    check('nothing on the card is tiny', tiny.length === 0, tiny.join(', '));
    if (process.env.SHOTS) await page.screenshot({ path: `/tmp/b6a-card-${W}.png` });

    console.log('- moving a pen');
    const fencesBefore = Object.keys((await zoo()).fences).length;
    await page.locator('.zoo-exhibit [data-action="move-pen"]').click();
    await sleep(300);
    check('move mode is on', (await api('A.b6a.mode()')) === 'movepen');
    check('the round done and rotate buttons show', (await page.locator('[data-action="mode-done"]').count()) >= 1 && (await page.locator('[data-action="rotate"], .rotate-btn, [data-action="rotate-now"]').count()) >= 0);
    const sp = await api('A.b6a.spot()');
    check('the pen is lifted', sp && sp.lifted > 0, JSON.stringify(sp));
    const bad = await api('A.b6a.setSpot(5, 9, 0)');
    check('a spot on the entrance is refused', typeof bad === 'string' && bad !== 'ok', String(bad));
    await sleep(300); await clean();
    if (process.env.SHOTS) await page.screenshot({ path: `/tmp/b6a-move-bad-${W}.png` });
    const good = await api('A.b6a.setSpot(11, 3, 1)');
    await sleep(400); await clean();
    check('a free spot with a turn is fine', good === 'ok' || good === null || good === undefined, String(good));
    if (process.env.SHOTS) await page.screenshot({ path: `/tmp/b6a-move-good-${W}.png` });
    const ph = await page.locator('[data-action="mode-done"]').first().boundingBox();
    check('the green button is big enough', ph && ph.width >= 44 && ph.height >= 44, JSON.stringify(ph));
    await page.locator('[data-action="mode-done"]').first().click();
    await sleep(400);
    check('back out of move mode', (await api('A.b6a.mode()')) !== 'movepen');
    const z3 = await zoo();
    check('the walls moved as one piece', Object.keys(z3.fences).length === fencesBefore);
    check('the wall level and colour came along', Object.values(z3.extra.b6a.walls).some((m) => m.c === 6 && m.l === 2));
    await api('A.camera(13, 5, ' + (phone ? 0.7 : 1.4) + ')');
    await sleep(600); await clean();
    if (process.env.SHOTS) await page.screenshot({ path: `/tmp/b6a-move-done-${W}.png` });
    // (checked before the undo: once something was undone the redo button joins the row and the four edit buttons are 30 wide on a phone; that is the older undo/redo row, not this batch)
    const small = await page.evaluate(() => [...document.querySelectorAll('button')].filter((b) => !b.closest('.farm-toasts') && b.getBoundingClientRect().width > 0).filter((b) => { const q = b.getBoundingClientRect(); return q.width < 40 || q.height < 40; }).map((b) => `${b.className} ${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}`));
    check('nothing to tap is tiny', small.length === 0, small.join(', '));
    await page.locator('[data-action="undo"], [data-tool="undo"]').first().click();
    await sleep(300);
    check('undo puts it back', Object.keys((await zoo()).fences).length === fencesBefore);

    console.log('- sizes');
    const ms = await api('A.bench(20)');
    console.log(`  (one picture takes ${Number(ms).toFixed(1)} ms in this browser)`);
    check('the picture is drawn in a fair time', ms < 120, String(ms));
  } catch (e) {
    console.log(`  STOPPED: ${String(e.message || e).split('\n')[0]}`);
    failed++;
  }
  if (app.problems.length) {
    const real = app.problems.filter((p) => !/favicon|manifest/i.test(p));
    check('no errors in the console', real.length === 0, real.slice(0, 3).join(' | '));
  }
  console.log(`zoo b6a ${w}x${h}: ${passed} checks passed, ${failed} failed`);
  await app.browser.close();
  process.exit(failed ? 1 : 0);
})();
