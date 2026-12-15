// Draws the lion mesh to PNG files at several angles (to LOOK at):
//   node tests/browser/zoo-mesh-pic.cjs outdir id [res=2] [unit=40] [pose=idle] [t=0] [azims=68,0,90,180,270]
const path = require('path');
const fs = require('fs');
const esbuild = require('esbuild');
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('/opt/node-tools/node_modules/playwright')); }
(async () => {
  const [dir = '/tmp/lion-pics', id = 'african-lion', res = '2', unit = '40', pose = 'idle', t = '0', az = '68,0,90,180,270'] = process.argv.slice(2);
  fs.mkdirSync(dir, { recursive: true });
  const built = await esbuild.build({ entryPoints: [path.join(__dirname, 'zoo-mesh-entry.ts')], bundle: true, write: false, format: 'iife', target: 'es2022', logLevel: 'silent' });
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const page = await (await browser.newContext()).newPage();
  const problems = [];
  page.on('pageerror', (e) => problems.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') problems.push(m.text()); });
  await page.route('http://x.test/**', (rt) => {
    const u = new URL(rt.request().url());
    if (u.pathname.endsWith('.glb')) return rt.fulfill({ body: fs.readFileSync(path.join(__dirname, '../../public', u.pathname)), contentType: 'model/gltf-binary' });
    return rt.fulfill({ body: '<html><body></body></html>', contentType: 'text/html' });
  });
  await page.goto('http://x.test/');
  await page.addScriptTag({ content: built.outputFiles[0].text });
  for (const a of az.split(',')) {
    const r = await page.evaluate(([i, o]) => window.zm.pic(i, o), [id, { pose, t: +t, res: +res, azim: +a, elev: 30, unit: +unit }]);
    if (!r) { console.log(a, 'no picture'); continue; }
    fs.writeFileSync(`${dir}/${id}-${pose}-a${a}.png`, Buffer.from(r.url.split(',')[1], 'base64'));
    console.log(a, `${r.ms.toFixed(0)}ms`, r.w.toFixed(1), r.h.toFixed(1), r.cx.toFixed(3), r.cz.toFixed(3));
  }
  if (problems.length) console.log('PROBLEMS:', problems.slice(0, 5).join('\n'));
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
