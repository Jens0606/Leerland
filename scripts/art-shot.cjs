// Used by art-preview.ts: makes the PNG files with a headless browser.
const { chromium } = require('playwright');
const fs = require('node:fs');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1000, height: 1000 } });
  for (const id of process.argv.slice(2)) {
    await page.setContent(`<body style="margin:0;background:#fff">${fs.readFileSync(`build/art/${id}.svg`, 'utf8')}</body>`);
    await page.screenshot({ path: `build/art/${id}.png`, clip: { x: 0, y: 0, width: 1000, height: 1000 } });
    await page.setViewportSize({ width: 1000, height: 600 });
    await page.goto('file://' + process.cwd() + `/build/art/${id}-steps.html`);
    await page.screenshot({ path: `build/art/${id}-steps.png`, fullPage: true });
    await page.setViewportSize({ width: 1000, height: 1000 });
  }
  await browser.close();
})();
