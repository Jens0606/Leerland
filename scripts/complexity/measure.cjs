// Measures how complex every colouring picture is (closed colourable regions, as the app finds them).
//   node scripts/complexity/measure.cjs [out.json]      (needs playwright, see tests/browser/lib.cjs)
const { chromium } = require('playwright');
const { buildSync } = require('esbuild');
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '../..');
const out = buildSync({ entryPoints: [path.join(__dirname, 'entry.ts')], bundle: true, write: false, format: 'iife', target: 'es2020', platform: 'browser' }).outputFiles[0].text;
const only = process.env.ONLY ? new Set(process.env.ONLY.split(',')) : null;
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('about:blank');
  await page.addScriptTag({ content: out });
  // simple pictures (emoji set): the same as ColourPage.load, SIZE 480
  const pics = fs.readdirSync(path.join(root, 'public/pics')).filter((f) => f.endsWith('.svg')).map((f) => f.slice(0, -4));
  const res = { pics: {}, arts: {}, lessons: {} };
  const names = await page.evaluate(() => ({ pages: CX.ALL_PAGES, arts: CX.ARTS.map((a) => a.id), lessons: CX.LESSONS.map((a) => a.id) }));
  const px = Number(process.env.PX || 1024);
  const arts = await page.evaluate(async ([ids, px]) => {
    const r = {};
    for (const a of CX.ARTS) {
      if (ids && !ids.includes(a.id)) continue;
      const box = a.size ?? 100;
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${box} ${box}" width="${px}" height="${px}">${CX.lessonSvg(a)}</svg>`;
      const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); await img.decode();
      const c = document.createElement('canvas'); c.width = c.height = px; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, px, px);
      const d = x.getImageData(0, 0, px, px);
      const reg = CX.labelLineArt(d.data, px, px, { speck: Math.round(CX.LINE_ART.speck * (px / 1536) ** 2) + 4 });
      // regions that are real (not the outside): count areas of at least 0.05% of the page
      const sizes = new Int32Array(reg.count); for (const l of reg.label) sizes[l]++;
      let big = 0; for (const s of sizes) if (s >= px * px * 0.0004) big++;
      r[a.id] = { regions: reg.count, big, theme: CX.THEMES.find((t) => t.items.includes(a))?.id, paths: a.steps.reduce((n, s) => n + s.length, 0) };
    }
    return r;
  }, [only ? [...only] : null, px]);
  res.arts = arts;
  res.lessons = await page.evaluate(async (px) => {
    const r = {};
    for (const a of CX.LESSONS) {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${px}" height="${px}">${CX.lessonSvg(a)}</svg>`;
      const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); await img.decode();
      const c = document.createElement('canvas'); c.width = c.height = px; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, px, px);
      const d = x.getImageData(0, 0, px, px);
      r[a.id] = { regions: CX.labelLineArt(d.data, px, px, { speck: Math.round(CX.LINE_ART.speck * (px / 1536) ** 2) + 4 }).count, level: a.level, steps: a.steps.length };
    }
    return r;
  }, px);
  if (!only) {
    const p2 = page;
    res.pics = {};
    for (const name of pics) {
      const svgText = fs.readFileSync(path.join(root, 'public/pics', name + '.svg'), 'utf8');
      res.pics[name] = await p2.evaluate(async (svgText) => {
        const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgText); await img.decode();
        const S = 480; const c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, S, S);
        const d = x.getImageData(0, 0, S, S); return CX.findRegions(d.data, S, S).count;
      }, svgText);
    }
  }
  fs.writeFileSync(process.argv[2] || path.join(root, 'build', 'complexity.json'), JSON.stringify({ names, ...res }, null, 1));
  await browser.close();
})();
