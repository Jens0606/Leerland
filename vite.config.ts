import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import { rmSync } from 'node:fs';
import { join } from 'node:path';

// GitHub Pages serves the site from https://<user>.github.io/Leerland/.
// `vite build --mode app` builds the Android app instead (served at / inside
// the app, no service worker: everything is already inside the app).
export default defineConfig(({ mode }) => {
  const app = mode === 'app';
  const base = app ? '/' : (process.env.BASE_PATH ?? '/Leerland/');
  // LEERLAND_WEB_LITE=1: the website keeps the main voice (af/en) but leaves out the voice packs of the
  // lesson units and Bible stories (together far more than GitHub Pages' size limit of about 1 GB).
  // The app then simply does not speak those texts (see src/voice/player.ts: a missing pack is skipped).
  const lite = !app && process.env.LEERLAND_WEB_LITE === '1';
  const outDir = app ? 'dist-app' : 'dist';
  return {
    base,
    build: { target: 'es2022', outDir },
    define: {
      // Shown in the parents' area, and compared with the newest release.
      'import.meta.env.VITE_BUILD': JSON.stringify(
        (process.env.GITHUB_RUN_NUMBER ? `1.0.${process.env.GITHUB_RUN_NUMBER}` : 'dev') +
          ` · ${new Date().toISOString().slice(0, 10)}` +
          (process.env.GITHUB_SHA ? ` · ${process.env.GITHUB_SHA.slice(0, 7)}` : ''),
      ),
    },
    plugins: app ? [] : [
      ...(lite ? [{
        name: 'leerland-web-lite',
        apply: 'build' as const,
        enforce: 'post' as const,
        closeBundle() {
          for (const pack of ['bible', 'deep']) rmSync(join(outDir, 'voice', pack), { recursive: true, force: true });
          console.log('Leerland web lite: voice packs of the Bible stories and the lesson units left out.');
        },
      }] : []),
      VitePWA({
        registerType: 'autoUpdate',
        injectRegister: 'auto',
        manifest: {
          name: 'Leerland',
          short_name: 'Leerland',
          description: 'Speel en leer in Afrikaans en Engels. Everything stays on the device.',
          lang: 'af',
          start_url: base,
          scope: base,
          display: 'standalone',
          orientation: 'any',
          background_color: '#fff6dc',
          theme_color: '#f6a821',
          icons: [
            { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
            { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
            { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
          ],
        },
        workbox: {
          // The app shell (code, styles, pictures, fonts) is precached. The voice (voice/**: the
          // main af/en packs are 100 MB each, plus one pack per Bible story and per lesson unit)
          // is NOT precached: it is kept by the runtime caches below, the first time it is heard.
          globPatterns: ['**/*.{js,css,html,svg,png,webmanifest,woff2,json,glb}'],
          globIgnores: ['voice/**', 'art-thumbs/**'],
          maximumFileSizeToCacheInBytes: 5_000_000,
          runtimeCaching: [
            // The main voice of each language (af.bin/en.bin + index): fetched whole by src/voice/player.ts
            // (no range requests), kept for good so that the PWA speaks offline after first use.
            { urlPattern: ({ url }: { url: URL }) => /\/voice\/[a-z]{2}\.(bin|json)$/.test(url.pathname), handler: 'CacheFirst', options: { cacheName: 'voice-main', cacheableResponse: { statuses: [200] } } },
            { urlPattern: ({ url }: { url: URL }) => url.pathname.includes('/voice/bible/'), handler: 'CacheFirst', options: { cacheName: 'bible-voice', cacheableResponse: { statuses: [200] }, expiration: { maxEntries: 400 } } },
            { urlPattern: ({ url }: { url: URL }) => url.pathname.includes('/voice/deep/'), handler: 'CacheFirst', options: { cacheName: 'deep-voice', cacheableResponse: { statuses: [200] }, expiration: { maxEntries: 400 } } },
          ],
        },
      }),
    ],
    test: { environment: 'node', testTimeout: 60000, hookTimeout: 60000 },
  } as any;
});
