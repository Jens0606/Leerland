// Renders pictures to PNG (lines only, as the colouring page shows them) and marks how many areas each has.
//   node scripts/complexity/render.cjs <outdir> [id,id,...|theme:reef|new] [px]
const { chromium } = require('playwright');
const { buildSync } = require('esbuild');
const fs = require('fs');
const path = require('path');
const out = process.argv[2] || '/tmp/draw-art';
const sel = process.argv[3] || 'new';
const px = Number(process.argv[4] || 900);
fs.mkdirSync(out, { recursive: true });
const code = buildSync({ entryPoints: [path.join(__dirname, 'entry.ts')], bundle: true, write: false, format: 'iife', target: 'es2020', platform: 'browser' }).outputFiles[0].text;
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: px, height: px } });
  await page.goto('about:blank');
  await page.addScriptTag({ content: code });
  const ids = await page.evaluate((sel) => CX.ARTS.filter((a) => sel === 'all' || (sel === 'new' ? a.id.startsWith('dense-') : sel.startsWith('theme:') ? CX.THEMES.find((t) => t.id === sel.slice(6)).items.includes(a) : sel.split(',').includes(a.id))).map((a) => a.id), sel);
  for (const id of ids) {
    const r = await page.evaluate(async ([id, px]) => {
      const a = CX.ARTS.find((x) => x.id === id);
      const box = a.size ?? 100;
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${box} ${box}" width="${px}" height="${px}"><rect width="100%" height="100%" fill="#fff"/>${CX.lessonSvg(a)}</svg>`;
      const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); await img.decode();
      const c = document.createElement('canvas'); c.width = c.height = px; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, px, px);
      const d = x.getImageData(0, 0, px, px);
      const reg = CX.labelLineArt(d.data, px, px, { speck: Math.round(CX.LINE_ART.speck * (px / 1536) ** 2) + 4 });
      // tint every area with a pastel so leaks and tiny cells show
      const o = x.createImageData(px, px); const pal = (n) => { const h = (n * 137.5) % 360; return [h, 60, 86]; };
      const hsl = (h, s, l) => { s /= 100; l /= 100; const k = (n) => (n + h / 30) % 12; const aa = s * Math.min(l, 1 - l); const f = (n) => l - aa * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1)); return [f(0) * 255, f(8) * 255, f(4) * 255]; };
      const cache = new Map();
      const sizes = new Int32Array(reg.count); for (const l of reg.label) sizes[l]++;
      let outside = reg.label[0];
      for (let i = 0; i < px * px; i++) {
        const l = reg.label[i]; let col = cache.get(l); if (!col) { col = l === outside ? [255, 255, 255] : hsl(...pal(l)); cache.set(l, col); }
        const dark = d.data[i * 4] < 110;
        o.data[i * 4] = dark ? 30 : col[0]; o.data[i * 4 + 1] = dark ? 30 : col[1]; o.data[i * 4 + 2] = dark ? 30 : col[2]; o.data[i * 4 + 3] = 255;
      }
      const big = sizes.filter((s) => s > px * px * 0.0004).length;
      const maxOther = Math.max(...[...sizes].filter((_, i) => i !== outside));
      const c2 = document.createElement('canvas'); c2.width = c2.height = px; c2.getContext('2d').putImageData(o, 0, 0);
      return { regions: reg.count, big, maxOther: Math.round((maxOther / (px * px)) * 1000) / 10, outsideShare: Math.round((sizes[outside] / (px * px)) * 1000) / 10, line: c.toDataURL('image/png'), tint: c2.toDataURL('image/png') };
    }, [id, px]);
    fs.writeFileSync(path.join(out, id + '.png'), Buffer.from(r.line.split(',')[1], 'base64'));
    fs.writeFileSync(path.join(out, id + '.tint.png'), Buffer.from(r.tint.split(',')[1], 'base64'));
    console.log(id.padEnd(30), 'regions', r.regions, 'big', r.big, 'largest non-outside area %', r.maxOther, 'outside %', r.outsideShare);
  }
  await browser.close();
})();
