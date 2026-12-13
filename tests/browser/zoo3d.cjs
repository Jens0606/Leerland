// Checks the 3D animals in a real browser: every species draws something at every pose, and with no WebGL the renderer says so
// (the game then keeps the 2D art). Run: node tests/browser/zoo3d.cjs [res=1]
const path = require('path');
const esbuild = require('esbuild');
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('/opt/node-tools/node_modules/playwright')); }

(async () => {
  const res = Number(process.argv[2] || 1);
  const built = await esbuild.build({ entryPoints: [path.join(__dirname, 'zoo3d-entry.ts')], bundle: true, write: false, format: 'iife', target: 'es2022' });
  const browser = await chromium.launch();
  const page = await (await browser.newContext({ viewport: { width: 800, height: 600 } })).newPage();
  const problems = [];
  page.on('pageerror', (e) => problems.push(e.message));
  await page.setContent('<html><body></body></html>');
  await page.addScriptTag({ content: built.outputFiles[0].text });
  let failed = 0;
  const check = (what, ok, detail = '') => { if (!ok) { failed++; console.log(`  NOT OK: ${what} ${detail}`); } };
  const r = await page.evaluate((rs) => window.z3all(rs), res);
  check('webgl available', !r.error, r.error);
  if (!r.error) {
    check(`every species draws at every pose (${r.n} pictures)`, r.bad.length === 0, r.bad.slice(0, 12).join('; '));
    console.log(`${r.n} pictures at res ${res}: ${(r.ms / r.n).toFixed(1)} ms each; most primitives ${r.maxPrims} (${r.worst})`);
  }
  check('no WebGL: the renderer reports none', await page.evaluate(() => window.z3fallback()));
  check('no page errors', problems.length === 0, problems.slice(0, 3).join('; '));
  await browser.close();
  console.log(failed ? `${failed} FAILED` : 'all ok');
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
