// Draws single pictures of 3D animals to PNG files (to LOOK at):
//   node tests/browser/zoo3d-pic.cjs outdir id,id,... [res=2] [azim=68] [pose=idle] [t=0.3] [elev=30]
// Writes outdir/<id>-r<res>-a<azim>.png (transparent) and prints the milliseconds a picture took.
const path = require('path');
const fs = require('fs');
const esbuild = require('esbuild');
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('/opt/node-tools/node_modules/playwright')); }
(async () => {
  const [dir = '/tmp/zq/pics', idsArg = 'african-lion', res = '2', azim = '68', pose = 'idle', t = '0.3', elev = '30'] = process.argv.slice(2);
  fs.mkdirSync(dir, { recursive: true });
  const built = await esbuild.build({ entryPoints: [path.join(__dirname, 'zoo3d-entry.ts')], bundle: true, write: false, format: 'iife', target: 'es2022' });
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const page = await (await browser.newContext()).newPage();
  const problems = [];
  page.on('pageerror', (e) => problems.push(e.message));
  page.on('console', (m) => { if ((m.type() === 'error' || m.type() === 'warning') && !/GPU stall/.test(m.text())) problems.push(m.text()); });
  await page.setContent('<html><body></body></html>');
  if (process.env.PREJS) await page.addScriptTag({ content: process.env.PREJS });
  await page.addScriptTag({ content: built.outputFiles[0].text });
  for (const id of idsArg.split(',')) {
    const [sid, pz] = id.split('@');
    const r = await page.evaluate(([i, o]) => window.z3.pic(i, o), [sid, { pose: pz || pose, t: +t, res: +res, azim: +azim, elev: +elev }]);
    if (!r) { console.log(id, 'no picture'); continue; }
    fs.writeFileSync(`${dir}/${id}-r${res}-a${azim}.png`, Buffer.from(r.url.split(',')[1], 'base64'));
    console.log(id, `${r.ms.toFixed(0)}ms`, `${Math.round(r.w * +res)}x${Math.round(r.h * +res)}px`, `${r.prims} prims`);
  }
  if (problems.length) console.log('PROBLEMS:', problems.slice(0, 5).join('\n'));
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
