// Draws the 3D animals on a contact sheet:
//   node tests/browser/zoo3d-sheet.cjs out.png [ids,comma,separated | family:bigcat] [pose=idle] [res=4] [cols=4] [cell=420] [t=0.3]
const path = require('path');
const esbuild = require('esbuild');
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('/opt/node-tools/node_modules/playwright')); }

(async () => {
  const [out = '/tmp/zoo3d-sheet.png', idsArg = 'african-lion', pose = 'idle', res = '4', cols = '4', cell = '420', t = '0.3'] = process.argv.slice(2);
  const built = await esbuild.build({ entryPoints: [path.join(__dirname, 'zoo3d-entry.ts')], bundle: true, write: false, format: 'iife', target: 'es2022' });
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const page = await (await browser.newContext({ viewport: { width: 1600, height: 1200 } })).newPage();
  const problems = [];
  page.on('pageerror', (e) => problems.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') problems.push(m.text()); });
  await page.setContent('<html><body style="margin:0"><canvas id="c"></canvas></body></html>');
  await page.addScriptTag({ content: built.outputFiles[0].text });
  let ids = idsArg.split(',');
  if (idsArg.startsWith('shape:')) ids = await page.evaluate((sh) => window.z3.species().filter((id) => window.z3.shapeOf(id) === sh), idsArg.slice(6));
  const r = await page.evaluate(([ids, o]) => window.z3.sheet(document.getElementById('c'), ids, o), [ids, { res: +res, pose, t: +t, cols: +cols, cell: +cell, bg: '#9cc06a' }]);
  console.log(JSON.stringify(r).slice(0, 600));
  await page.locator('#c').screenshot({ path: out });
  if (problems.length) console.log('PROBLEMS:\n' + problems.slice(0, 8).join('\n'));
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
