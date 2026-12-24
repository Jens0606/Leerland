// Checks the reworked zoo screen (restyle A): the top bar pills, the helper bubble, the shop drawer (tabs down its left side, lock levels,
// NEW marks, owned counters, drag or tap to place), the pins over the pens, and the green / orange / red placement buttons.
//   node tests/browser/zoo-ra.cjs [width height]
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

(async () => {
  const app = await open({ width: W, height: H, touch: true, shots: process.env.SHOTS });
  const { page } = app;
  const sleep = (ms) => page.waitForTimeout(ms);
  const api = (expr) => page.evaluate(`(() => { const A = window.__leerland.zooApi; return ${expr}; })()`);
  const zoo = () => app.hook('L.zoo()');
  const clean = () => page.evaluate(() => document.querySelectorAll('.zoo-toast, .farm-toasts > *').forEach((e) => e.remove()));
  // (the bars are drawn again every so often, so a button may be replaced between finding it and measuring it: try again)
  const box = async (sel) => {
    for (let i = 0; i < 4; i++) {
      const b = await page.locator(sel).first().boundingBox().catch(() => null);
      if (b) return b;
      await sleep(120);
    }
    return null;
  };
  const gone = () => page.waitForFunction(() => !document.querySelector('.zoo-panel'));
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
    await api('A.give(6000)');
    await api('A.clock(11 * 60)');

    console.log('- the top bar');
    check('the money pill has a coin and the dollars', (await page.locator('.dollar-chip .ra-coin').count()) === 1 && (await page.locator('.dollar-chip').getAttribute('data-dollars')) === '6600');
    check('the level pill has a star, a progress bar and the level', (await page.locator('.star-chip .ra-star').count()) === 1 && (await page.locator('.star-chip .ra-bar i').count()) === 1 && (await page.locator('.star-chip .ra-num').textContent()) === '1');
    check('the guests pill counts the happy guests', (await page.locator('.mood-chip .ra-num').count()) === 1 && /^\d+$/.test(await page.locator('.mood-chip .ra-num').textContent()));
    const bar = await page.evaluate(() => { const b = document.querySelector('.topbar').getBoundingClientRect(); const c = [...document.querySelectorAll('.topbar .zoo-chip')].map((e) => e.getBoundingClientRect()); return { w: b.width, right: Math.max(...c.map((q) => q.right)), left: Math.min(...c.map((q) => q.left)) }; });
    check('the pills fit in the bar', bar.right <= W + 1 && bar.left >= 0, JSON.stringify(bar));

    console.log('- the helper');
    const portrait = await box('.ra-helper .zoo-guide-btn');
    check('the meerkat portrait is at the top left, under the bar', portrait && portrait.x < 40 && portrait.y > 40 && portrait.y < 140 && portrait.width >= 44, JSON.stringify(portrait));
    check('the hint banner is the speech bubble beside the portrait', (await page.locator('.ra-speech .zoo-banner:not([hidden])').count()) === 1 || (await page.locator('.ra-speech .zoo-guide-bubble:not([hidden])').count()) === 1);
    const bub = await box('.ra-speech .zoo-banner:not([hidden]), .ra-speech .zoo-guide-bubble:not([hidden])');
    check('the bubble is right of the portrait and on the screen', bub && portrait && bub.x >= portrait.x + portrait.width - 2 && bub.x + bub.width <= W + 1, JSON.stringify([bub, portrait]));
    await page.evaluate(() => document.querySelectorAll('.zoo-banner').forEach((e) => { e.hidden = true; }));

    console.log('- the shop drawer');
    await page.evaluate((a) => { const A = window.__leerland.zooApi; if (A && A.needs) A.needs.area(a); }, 'animals'); await page.waitForTimeout(120);
    await page.locator('.zoo-tool[data-tool="animals"]').click();
    await page.waitForSelector('.zoo-menu');
    await sleep(500);
    const menu = await box('.zoo-menu');
    if (phone) check('on a phone the shop is a sheet from the bottom, full width', menu && Math.abs(menu.x) < 2 && Math.abs(menu.width - W) < 3 && Math.abs(menu.y + menu.height - H) < 3 && menu.height < H * 0.75, JSON.stringify(menu));
    else check('the shop is a drawer on the right, full height', menu && Math.abs(menu.x + menu.width - W) < 3 && Math.abs(menu.y) < 3 && menu.height >= H - 3 && menu.width < W * 0.5, JSON.stringify(menu));
    const tabs = await page.locator('.zoo-menu .zoo-tab').evaluateAll((els) => els.map((e) => { const q = e.getBoundingClientRect(); return { cat: e.dataset.cat, x: Math.round(q.left), y: Math.round(q.top), w: Math.round(q.width), h: Math.round(q.height) }; }));
    check('the tabs run down the left side of the drawer', tabs.length >= 10 && tabs.every((t, i) => i === 0 || (t.y > tabs[i - 1].y && Math.abs(t.x - tabs[0].x) <= 6)) && menu && tabs[0].x < menu.x + 20, JSON.stringify(tabs.slice(0, 3)));
    check('the first tabs are animals, enclosures, buildings and decorations', tabs.slice(0, 4).map((t) => t.cat).join() === 'animals,plans,fun,scenery', tabs.slice(0, 4).map((t) => t.cat).join());
    check('every tab is big enough to tap', tabs.every((t) => t.w >= 40 && t.h >= 40), JSON.stringify(tabs.filter((t) => t.w < 40 || t.h < 40)));
    check('the animals tab says how many kinds are owned', (await page.locator('.zoo-menu .ra-owned').count()) === 1 && (await page.locator('.zoo-menu .ra-owned').getAttribute('data-have')) === '0');
    const locked = await page.locator('.zoo-card[data-locked="1"] .ra-lock').first().evaluate((e) => ({ n: e.querySelector('b').textContent, lvl: e.dataset.level, card: e.closest('.zoo-card').querySelector('.price.locked').textContent }));
    check('a locked animal shows its level number on a lock, and its card is grey', Number(locked.n) >= 1 && locked.n === locked.lvl && (locked.card.includes(`★${locked.n}`) || /Level \d+|Vlak \d+/.test(locked.card)));
    const grey = await page.locator('.zoo-card[data-locked="1"]').first().evaluate((e) => getComputedStyle(e.querySelector('canvas')).filter);
    check('the picture of a locked card is greyed', /grayscale/.test(grey), grey);
    await page.locator('.zoo-tab[data-cat="habitat"]').click();
    await sleep(200);
    check('a card that opened with the new star has a NEW badge, and the owned counter counts kinds', (await page.locator('.zoo-card[data-new="1"] .ra-new').count()) >= 1 && (await page.locator('.zoo-menu .ra-owned').count()) === 1);
    await page.locator('.zoo-tab[data-cat="comfort"]').click();
    await sleep(200);
    await page.locator('.zoo-menu [data-action="close"]').click();
    await gone();
    // reopening: the cards that were seen lose the NEW badge
    await page.evaluate((a) => { const A = window.__leerland.zooApi; if (A && A.needs) A.needs.area(a); }, 'build'); await page.waitForTimeout(120);
    await page.locator('.zoo-tool[data-tool="build"]').click();
    await page.waitForSelector('.zoo-menu');
    await page.locator('.zoo-tab[data-cat="habitat"]').click();
    await sleep(200);
    check('cards that were looked at lose their NEW badge', (await page.locator('.zoo-card[data-new="1"]').count()) === 0);
    await page.locator('.zoo-menu [data-action="close"]').click();
    await gone();

    console.log('- placing: drag a card, then the three round buttons');
    await api('A.look(6, 6, 1.1)');
    await page.evaluate((a) => { const A = window.__leerland.zooApi; if (A && A.needs) A.needs.area(a); }, 'build'); await page.waitForTimeout(120);
    await page.locator('.zoo-tool[data-tool="build"]').click();
    await page.waitForSelector('.zoo-menu');
    await page.locator('.zoo-tab[data-cat="comfort"]').click();
    await sleep(300);
    const card = await box('.zoo-card[data-kind="bench"]');
    const menu2 = await box('.zoo-menu');
    let target = await api('A.screenOf(7, 7)');
    // (on a phone the sheet covers the lower part: let go above it)
    if (phone && menu2) target = { x: target.x, y: Math.min(target.y, menu2.y - 70) };
    await page.mouse.move(card.x + card.width / 2, card.y + card.height / 2);
    await page.mouse.down();
    const steps = 10;
    const sx = card.x + card.width / 2;
    const sy = card.y + card.height / 2;
    for (let i = 1; i <= steps; i++) await page.mouse.move(sx + ((target.x - sx) * i) / steps, sy + ((target.y - sy) * i) / steps);
    check('while dragging, a picture follows the finger and the drawer is gone', (await page.locator('.ra-dragchip').count()) === 1 && (await page.locator('.zoo-menu').count()) === 0);
    await page.mouse.up();
    await sleep(300);
    let z = await zoo();
    check('letting go starts the place mode for the card', z.placing === 'bench' && (await page.locator('.zoo-modebar[data-mode="place"]:not([hidden])').count()) === 1, String(z.placing));
    check('the drag chip is gone after the drop', (await page.locator('.ra-dragchip').count()) === 0);
    const yes = await box('[data-action="mode-done"]');
    const rot = await box('[data-action="rotate"]');
    const no = await box('[data-action="mode-cancel"]');
    const mid = (b) => b.x + b.width / 2;
    check('green confirm, orange rotate and red cancel are round, at least 44 px', [yes, rot, no].every((b) => b && b.width >= 44 && b.height >= 44 && Math.abs(b.width - b.height) < 2), JSON.stringify([yes, rot, no]));
    check('the three buttons sit at the bottom centre, in that order', yes && rot && no && mid(yes) < mid(rot) && mid(rot) < mid(no) && Math.abs((mid(yes) + mid(no)) / 2 - W / 2) < W * 0.2 && no.y + no.height > H - 130, JSON.stringify([yes, rot, no]));
    const cols = await page.evaluate(() => ['mode-done', 'rotate', 'mode-cancel'].map((a) => { const m = /rgb\((\d+), (\d+), (\d+)\)/.exec(getComputedStyle(document.querySelector(`[data-action="${a}"]`)).borderTopColor); return m ? m.slice(1).map(Number) : null; }));
    check('they are green, orange and red (by their rims)', cols.every(Boolean) && cols[0][1] > cols[0][0] + 30 && cols[1][0] > cols[1][1] + 40 && cols[1][1] > cols[1][2] + 40 && cols[2][0] > cols[2][1] + 60, JSON.stringify(cols));
    const was = (await zoo()).items.length;
    const f0 = (await zoo()).turned;
    await page.locator('[data-action="rotate"]').click();
    await sleep(150);
    check('the orange button turns the thing', (await zoo()).turned === !f0);
    await page.locator('[data-action="mode-cancel"]').click();
    await sleep(200);
    check('the red button puts the thing away and costs nothing', (await zoo()).items.length === was && (await zoo()).placing === null && (await zoo()).dollars === 6600);
    // the same again, with a tap on the card and a tap on the ground, then the green button
    await page.evaluate((a) => { const A = window.__leerland.zooApi; if (A && A.needs) A.needs.area(a); }, 'build'); await page.waitForTimeout(120);
    await page.locator('.zoo-tool[data-tool="build"]').click();
    await page.waitForSelector('.zoo-menu');
    await page.locator('.zoo-tab[data-cat="comfort"]').click();
    await page.locator('.zoo-card[data-kind="bench"]').click();
    await gone();
    const spot = await api('A.screenOf(8, 8)');
    await clean();
    await page.touchscreen.tap(spot.x, spot.y);
    await sleep(250);
    await page.locator('[data-action="mode-done"]').click();
    await sleep(250);
    z = await zoo();
    check('tapping a card still works: the green button places and pays', z.items.some((i) => i.kind === 'bench') && z.dollars < 6600, JSON.stringify(z.items.map((i) => i.kind)));
    await page.locator('[data-action="mode-cancel"]').click();
    await sleep(200);
    await page.evaluate((a) => { const A = window.__leerland.zooApi; if (A && A.needs) A.needs.area(a); }, 'build'); await page.waitForTimeout(120);
    await page.locator('.zoo-tool[data-tool="build"]').click();
    await page.waitForSelector('.zoo-menu');
    await page.locator('.zoo-tab[data-cat="comfort"]').click();
    await sleep(200);
    check('the owned counter and the card badge count the bench', (await page.locator('.zoo-menu .ra-owned').getAttribute('data-have')) === '1' && (await page.locator('.zoo-card[data-kind="bench"] .ra-have').textContent()) === '×1');
    await page.locator('.zoo-menu [data-action="close"]').click();
    await gone();

    console.log('- pins over the pens');
    await api(`A.act('buildPlan', 'forest', { x: 2, y: 1 }, { x: 7, y: 6 })`);
    await api(`A.act('buyAnimal', 'european-hedgehog', 4, 3)`);
    await api('A.look(5, 3, 1.1)');
    await sleep(300);
    check('no pin while the animals are fine', (await page.locator('.ra-pin:not([hidden])').count()) === 0);
    await api(`A.ra.need('food', 0)`);
    await sleep(300);
    let pins = await api('A.ra.pins()');
    check('a hungry pen gets a food pin', pins.length === 1 && pins[0].kind === 'food' && !pins[0].hidden, JSON.stringify([pins, (await zoo()).exhibits, (await zoo()).animals.map((a) => [a.x, a.y, a.food])]));
    check('the pin is big enough to tap and has a name', pins[0] && pins[0].w >= 44 && pins[0].h >= 44 && (await page.locator('.ra-pin[data-pin="food"]').getAttribute('aria-label')).length > 5);
    await api(`A.ra.need('clean', 0)`);
    await sleep(200);
    check('a dirty pen gets a broom pin', (await api('A.ra.pins()')).map((p) => p.kind).join() === 'clean');
    await api(`A.ra.need('sick', 0)`);
    await sleep(200);
    check('a sick animal gets a vet pin', (await api('A.ra.pins()')).map((p) => p.kind).join() === 'sick');
    await api(`A.ra.need('food', 0)`);
    await sleep(300);
    await clean();
    const pinBox = await box('.ra-pin[data-pin="food"]');
    await page.touchscreen.tap(pinBox.x + pinBox.width / 2, pinBox.y + pinBox.height / 3);
    await sleep(300);
    check('tapping the pin opens the pen card (with the feed button)', (await page.locator('.zoo-exhibit [data-action="feed-all"]').count()) === 1);
    await page.locator('.zoo-panel [data-action="feed-all"]').click();
    await page.locator('.zoo-panel [data-action="close"]').click();
    await gone();
    await sleep(300);
    check('after feeding, the pin goes', (await api('A.ra.pins()')).length === 0);
    await api(`A.ra.need('food', 0)`);
    await api('A.look(40, 40, 1.1)');
    await sleep(300);
    check('a pin whose pen is off the screen is hidden (nothing sticks out)', (await api('A.ra.pins()')).every((p) => p.hidden));
    await api(`A.ra.need('none')`);

    console.log('- drag an animal onto a pen');
    await api(phone ? 'A.look(5, 9, 0.9)' : 'A.look(5, 3, 1.1)');
    await page.evaluate((a) => { const A = window.__leerland.zooApi; if (A && A.needs) A.needs.area(a); }, 'animals'); await page.waitForTimeout(120);
    await page.locator('.zoo-tool[data-tool="animals"]').click();
    await page.waitForSelector('.zoo-menu');
    await page.locator('.zoo-menu .zoo-groups .btn[data-group="all"]').first().click();
    await sleep(300);
    const before = (await zoo()).animals.length;
    const ac = await box('.zoo-card[data-kind="european-hedgehog"]');
    const drop = await api('A.screenOf(5, 4)');
    const sheetTop = (await box('.zoo-menu')).y;
    check('the pen is above the sheet, where the animal is let go', !phone || drop.y < sheetTop - 20, `${drop.y} vs ${sheetTop}`);
    const ax = ac.x + ac.width / 2;
    const ay = ac.y + ac.height / 2;
    await page.mouse.move(ax, ay);
    await page.mouse.down();
    for (let i = 1; i <= 10; i++) await page.mouse.move(ax + ((drop.x - ax) * i) / 10, ay + ((drop.y - ay) * i) / 10);
    await page.mouse.up();
    await sleep(300);
    check('dropping an animal card on a pen buys it there', (await zoo()).animals.length === before + 1, `${before} -> ${(await zoo()).animals.length}; ${await page.evaluate(() => [...document.querySelectorAll('.zoo-toast')].map((e) => e.textContent).join('|'))}; mode ${(await zoo()).mode}; drop ${JSON.stringify(drop)} tile ${JSON.stringify(await api(`A.tileAtScreen(${drop.x}, ${drop.y})`))}`);
    await page.locator('[data-action="mode-cancel"]').click().catch(() => {});
    await sleep(200);

    console.log('- sizes');
    const small = await page.evaluate(() => [...document.querySelectorAll('button')].filter((b) => !b.closest('.farm-toasts') && b.getBoundingClientRect().width > 0).filter((b) => { const q = b.getBoundingClientRect(); return q.width < 40 || q.height < 40; }).map((b) => `${b.className} ${Math.round(b.getBoundingClientRect().width)}x${Math.round(b.getBoundingClientRect().height)}`));
    check('nothing to tap is tiny', small.length === 0, small.join(', '));
    const wide = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    check('nothing sticks out sideways', wide <= 0, String(wide));
    // (a frame of the zoo takes about as long as before: the pins add only a few style writes)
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
  console.log(`zoo restyle A ${w}x${h}: ${passed} checks passed, ${failed} failed`);
  await app.browser.close();
  process.exit(failed ? 1 : 0);
})();
