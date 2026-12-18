// Audit tool: builds a many-kinds zoo and takes close-ups: node tests/browser/zoo-polish-audit.cjs W H [rowsIdx]
const fs = require('fs');
const { open } = require('./lib.cjs');
const [w = '1280', h = '800', which = 'all'] = process.argv.slice(2);
const ROWS = [
  ['savanna', ['african-lion', 'plains-zebra', 'giraffe', 'african-elephant', 'cheetah', 'warthog', 'ostrich', 'springbok'], 11, 9],
  ['polar', ['polar-bear', 'emperor-penguin', 'emperor-penguin', 'arctic-fox', 'walrus', 'snowy-owl', 'reindeer'], 11, 9],
  ['jungle', ['western-gorilla', 'bengal-tiger', 'jaguar', 'bornean-orangutan', 'poison-dart-frog', 'red-eyed-tree-frog', 'three-toed-sloth', 'binturong'], 11, 9],
  ['aviary', ['scarlet-macaw', 'bald-eagle', 'toco-toucan', 'indian-peafowl', 'hummingbird', 'harpy-eagle', 'african-grey-parrot'], 11, 9],
  ['reptile', ['cape-dwarf-chameleon', 'komodo-dragon', 'green-iguana', 'king-cobra', 'bearded-dragon'], 11, 9],
  ['aquarium', ['clownfish', 'moon-jellyfish', 'blue-tang', 'common-octopus', 'seahorse', 'sea-star', 'green-sea-turtle'], 11, 9],
  ['paddock', ['triceratops', 'stegosaurus', 'diplodocus', 'smilodon'], 12, 10],
  ['forest', ['tyrannosaurus-rex', 'brachiosaurus', 'ankylosaurus', 'compsognathus', 'red-fox', 'giant-panda', 'red-panda', 'european-hedgehog'], 12, 10],
  ['wetland', ['hippo', 'nile-crocodile', 'greater-flamingo', 'chinese-giant-salamander', 'axolotl', 'capybara', 'shoebill', 'small-clawed-otter'], 12, 10],
  ['paddock', ['african-elephant', 'plains-zebra', 'red-kangaroo', 'emu', 'american-bison', 'pallas-cat'], 12, 10],
];
const dir = process.env.SHOTS || '/tmp/zpol'; fs.mkdirSync(dir, { recursive: true });
(async () => {
  const app = await open({ width: +w, height: +h, touch: true, shots: null });
  const { page } = app; const sleep = (ms) => page.waitForTimeout(ms);
  try {
    await app.start(); await app.firstRun({ lang: process.env.LANG_ || 'af', children: [['Toets', 'lion']] });
    await page.evaluate(() => { location.hash = '#/profiles'; });
    await app.play('Toets', '2-3', 'normal');
    await page.locator('[data-island="zoo"]').click(); await app.waitScreen('zoo');
    await page.waitForFunction(() => window.__leerland.zoo && window.__leerland.zooApi); await sleep(400);
    await page.locator('[data-action="fp-skip"]').click({ timeout: 1500 }).catch(() => {});
    for (let i = 0; i < 8 && (await page.locator('.zoo-banner:not([hidden]) [data-action="hint-ok"]').count()); i++) { await page.locator('[data-action="hint-ok"]').click(); await sleep(100); }
    await page.evaluate(() => { const A = window.__leerland.zooApi; const r = A.raw(); r.dollars = 90000000; r.bestStars = 5; r.stars = 5; A.load(r); });
    for (let bx = -1; bx <= 20; bx++) for (const by of [-1, 0, 1]) await page.evaluate(([x, y]) => window.__leerland.zooApi.act('buyLand', x, y), [bx, by]);
    const rows = which === 'all' ? ROWS : ROWS.filter((_, i) => which.split(',').includes(String(i)));
    await page.evaluate((r) => { window.__POLISH_ROWS = r; }, rows);
    const res = await page.evaluate(fs.readFileSync(`${__dirname}/zoo-polish-build.js`, 'utf8'));
    console.log('log', JSON.stringify(res.log).slice(0, 1500));
    await page.evaluate(() => window.__leerland.zooApi.still(true));
    await page.evaluate(() => { try { window.__leerland.zooApi.step(20); } catch (e) {} });
    await page.evaluate(() => window.__leerland.zooApi.clock(11 * 60));
    await page.evaluate(() => { const A = window.__leerland.zooApi; for (let i = 0; i < 25; i++) A.guests(undefined, {}); });
    await page.evaluate(() => window.__leerland.zooApi.still(false));
    await page.evaluate(([x, y]) => window.__leerland.zooApi.camera(x, y, 1.0), [res.views[2][1], res.views[2][2]]);
    await sleep(15000);
    const info = await page.evaluate(() => ({ z: window.__zoo3d && window.__zoo3d(), n: window.__leerland.zoo().animals.length, g: window.__leerland.zoo().visitors.length }));
    console.log('state', JSON.stringify({ n: info.n, guests: info.g, q: info.z && info.z.info, perf: info.z && info.z.perf }));
    const ms = await page.evaluate(() => window.__leerland.zooApi.bench(30));
    console.log('paintFrame ms (3D on):', ms.toFixed(1));
    const ms2 = await page.evaluate(() => { const t = []; for (let i = 0; i < 3; i++) t.push(window.__leerland.zooApi.bench(30)); return t; });
    console.log('again', ms2.map((x) => x.toFixed(1)).join(' '));
    await page.screenshot({ path: `${dir}/zpol-perf-${w}.png` });
  } catch (e) { console.log('STOPPED', e.message); await page.screenshot({ path: `${dir}/zpol-stopped.png` }).catch(() => {}); }
  console.log(app.problems.filter((p) => !/voice/i.test(p)).slice(0, 8).join('\n'));
  await app.browser.close();
})();
