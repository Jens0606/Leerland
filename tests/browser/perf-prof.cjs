const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
  const p = await ctx.newPage(); const url = process.env.U;
  await p.goto(url); await p.waitForFunction(() => window.__leerland && window.__leerland.ready); await p.waitForTimeout(4000);
  const p2 = await ctx.newPage(); const c = await ctx.newCDPSession(p2);
  await c.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await c.send('Profiler.enable'); await c.send('Profiler.setSamplingInterval', { interval: 500 }); await c.send('Profiler.start');
  await p2.goto(url); await p2.waitForFunction(() => window.__leerland && window.__leerland.ready); await p2.waitForTimeout(1500);
  const { profile } = await c.send('Profiler.stop');
  const self = new Map(); const byId = new Map(profile.nodes.map((n) => [n.id, n]));
  const dt = profile.timeDeltas; profile.samples.forEach((id, i) => { const n = byId.get(id); const k = `${n.callFrame.functionName || '(anon)'} ${n.callFrame.url.split('/').pop()}:${n.callFrame.lineNumber}`; self.set(k, (self.get(k) || 0) + dt[i] / 1000); });
  const tot = [...self.values()].reduce((a, x) => a + x, 0);
  console.log('total sampled ms', Math.round(tot));
  for (const [k, v] of [...self.entries()].sort((a, b) => b[1] - a[1]).slice(0, 18)) console.log(Math.round(v).toString().padStart(6), k);
  await b.close();
})();
