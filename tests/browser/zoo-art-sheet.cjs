// Draws the sheets of the zoo art into PNG pictures (deviceScaleFactor 2) in $ZOO_SHOTS (default /tmp/zoo-art-shots):
//   node tests/browser/zoo-art-sheet.cjs [sheet ...]      (no names: every sheet)
// Needs playwright (found in NODE_PATH, or /opt/node-tools) and esbuild (from node_modules).
const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('/opt/node-tools/node_modules/playwright')); }

const out = process.env.ZOO_SHOTS || '/tmp/zoo-art-shots';
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const built = await esbuild.build({ entryPoints: [path.join(__dirname, 'zoo-art-entry.ts')], bundle: true, write: false, format: 'iife', target: 'es2022' });
  const code = built.outputFiles[0].text;
  const browser = await chromium.launch();
  const page = await (await browser.newContext({ deviceScaleFactor: 2, viewport: { width: 1400, height: 900 } })).newPage();
  const problems = [];
  page.on('pageerror', (e) => problems.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') problems.push(m.text()); });
  await page.setContent('<html><body style="margin:0;background:#789"><canvas id="c"></canvas></body></html>');
  await page.addScriptTag({ content: code });
  if (process.env.ZOO_IDS) await page.evaluate((v) => { window.zooIds = v.split(','); }, process.env.ZOO_IDS);
  const all = await page.evaluate(() => window.zooArt.names());
  const want = process.argv.slice(2);
  const names = want.length ? all.filter((n) => want.some((w) => n === w || n.startsWith(w))) : all;
  let n = 0;
  for (const name of names) {
    await page.evaluate((nm) => window.zooArt.render(nm, document.getElementById('c')), name);
    n++;
    const file = path.join(out, `${String(n).padStart(2, '0')}-${name}.png`);
    await page.locator('#c').screenshot({ path: file });
    console.log(file);
  }
  if (problems.length) console.log('PROBLEMS:\n' + problems.join('\n'));
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
