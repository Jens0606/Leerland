// Draws the app icon (assets/icon.svg) at every size the website and the
// Android app need. Run by hand when the icon changes: node scripts/make-icons.cjs
// (needs Playwright with Chromium; the results are committed).
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const svg = fs.readFileSync('assets/icon.svg', 'utf8');
const res = 'android/app/src/main/res';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  async function shot(file, w, h, html, transparent = false) {
    await page.setViewportSize({ width: w, height: h });
    await page.setContent(`<body style="margin:0;width:${w}px;height:${h}px;overflow:hidden;background:${transparent ? 'transparent' : '#ff9d2e'}">${html}</body>`);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    await page.screenshot({ path: file, omitBackground: transparent });
  }
  const full = (size) => `<div style="width:${size}px;height:${size}px">${svg}</div>`;
  const round = (size) => `<div style="width:${size}px;height:${size}px;border-radius:50%;overflow:hidden">${svg}</div>`;
  const rounded = (size) => `<div style="width:${size}px;height:${size}px;border-radius:22%;overflow:hidden">${svg}</div>`;
  // Website
  await shot('public/icons/icon-192.png', 192, 192, rounded(192), true);
  await shot('public/icons/icon-512.png', 512, 512, rounded(512), true);
  await shot('public/icons/icon-maskable-512.png', 512, 512, full(512));
  await shot('public/icons/apple-touch-icon.png', 180, 180, full(180));
  // Android launcher icons
  const dens = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
  for (const [name, k] of Object.entries(dens)) {
    await shot(`${res}/mipmap-${name}/ic_launcher.png`, 48 * k, 48 * k, rounded(48 * k), true);
    await shot(`${res}/mipmap-${name}/ic_launcher_round.png`, 48 * k, 48 * k, round(48 * k), true);
    // The adaptive icon shows the middle two thirds of this picture.
    await shot(`${res}/mipmap-${name}/ic_launcher_foreground.png`, 108 * k, 108 * k, full(108 * k));
  }
  // Start-up screens: the icon in the middle of a plain warm background.
  const splash = (w, h) => {
    const s = Math.round(Math.min(w, h) * 0.42);
    return `<div style="width:${w}px;height:${h}px;display:flex;align-items:center;justify-content:center;background:#fff6dc"><div style="width:${s}px;height:${s}px;border-radius:22%;overflow:hidden">${svg}</div></div>`;
  };
  const sizes = { mdpi: [480, 320], hdpi: [800, 480], xhdpi: [1280, 720], xxhdpi: [1600, 960], xxxhdpi: [1920, 1280] };
  await shot(`${res}/drawable/splash.png`, 480, 320, splash(480, 320));
  for (const [name, [w, h]] of Object.entries(sizes)) {
    await shot(`${res}/drawable-land-${name}/splash.png`, w, h, splash(w, h));
    await shot(`${res}/drawable-port-${name}/splash.png`, h, w, splash(h, w));
  }
  await browser.close();
  console.log('icons written');
})();
