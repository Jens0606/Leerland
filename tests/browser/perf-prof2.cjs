// CPU profile of one action: U=url node perf-prof2.cjs "<hash after login>"   (self time by function, CPU x4)
const { open } = require('./lib.cjs');
(async () => {
  const hash = process.argv[2] || '/game/colour';
  const app = await open({ width: 1280, height: 800 });
  const { page, context } = app;
  await app.start(); await app.firstRun();
  await page.evaluate(() => { location.hash = '#/profiles'; }); await app.waitScreen('profiles'); await app.play('Toets', process.env.AGE || '4-5', 'normal');
  const c = await context.newCDPSession(page);
  await c.send('Emulation.setCPUThrottlingRate', { rate: Number(process.env.CPU || 4) });
  await c.send('Profiler.enable'); await c.send('Profiler.setSamplingInterval', { interval: 1000 }); await c.send('Profiler.start');
  const t0 = Date.now();
  await page.evaluate((x) => { location.hash = '#' + x; }, hash);
  await page.waitForTimeout(Number(process.env.WAIT || 3000));
  const { profile } = await c.send('Profiler.stop');
  const self = new Map(); const byId = new Map(profile.nodes.map((n) => [n.id, n]));
  profile.samples.forEach((id, i) => { const n = byId.get(id); const k = `${n.callFrame.functionName || '(anon)'} ${n.callFrame.url.split('/').pop()}:${n.callFrame.lineNumber}`; self.set(k, (self.get(k) || 0) + profile.timeDeltas[i] / 1000); });
  for (const [k, v] of [...self.entries()].sort((a, b) => b[1] - a[1]).slice(0, 14)) console.log(Math.round(v).toString().padStart(7), k);
  await app.browser.close();
})();
