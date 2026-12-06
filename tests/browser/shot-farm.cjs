// A look at the farm: node tests/browser/shot-farm.cjs [width height]  (pictures go to $SHOTS_DIR)
const { open } = require('./lib.cjs');
const { bigFarm } = require('./farm-fixture.cjs');
const [w = '1280', h = '800'] = process.argv.slice(2);
(async () => {
  const app = await open({ width: Number(w), height: Number(h), touch: true, shots: process.env.SHOTS_DIR || '/tmp/farm-shots' });
  await app.start();
  await app.firstRun({ lang: 'af', children: [['Toets', 'lion']] });
  await app.page.evaluate(() => { location.hash = '#/profiles'; });
  await app.seed('Toets', { stars: 200, farm: bigFarm({ workers: true }) });
  await app.play('Toets', '6-8', 'normal');
  await app.openFarm();
  const spots = [['house', 3, 3, 1.1], ['pens', 4, 11, 0.9], ['big', 11, 12, 1.3], ['sheep', -4, 4, 1.6], ['buildings', 11, 3, 1.3], ['workers', 4, 9, 1.8], ['far', 0, 4, 0.4]];
  for (const [name, x, y, z] of spots) {
    await app.look(x, y, z);
    await app.wait(1.5);
    await app.shot(name);
  }
  console.log(app.problems.join('\n'));
  await app.close();
})().catch((e) => { console.error(e); process.exit(1); });
