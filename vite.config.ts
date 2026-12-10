import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

// GitHub Pages serves the site from https://<user>.github.io/Leerland/.
// `vite build --mode app` builds the Android app instead (served at / inside
// the app, no service worker: everything is already inside the app).
export default defineConfig(({ mode }) => {
  const app = mode === 'app';
  const base = app ? '/' : (process.env.BASE_PATH ?? '/Leerland/');
  return {
    base,
    build: { target: 'es2022', outDir: app ? 'dist-app' : 'dist' },
    define: {
      // Shown in the parents' area, and compared with the newest release.
      'import.meta.env.VITE_BUILD': JSON.stringify(
        (process.env.GITHUB_RUN_NUMBER ? `1.0.${process.env.GITHUB_RUN_NUMBER}` : 'dev') +
          ` · ${new Date().toISOString().slice(0, 10)}` +
          (process.env.GITHUB_SHA ? ` · ${process.env.GITHUB_SHA.slice(0, 7)}` : ''),
      ),
    },
    plugins: app ? [] : [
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
          // Pictures, fonts and the voice clips are all kept for offline use.
          globPatterns: ['**/*.{js,css,html,svg,png,webmanifest,woff2,json,bin}'],
          maximumFileSizeToCacheInBytes: 40_000_000,
          // The voice of the Bible stories is big: it is kept only for the stories that were heard.
          globIgnores: ['voice/bible/**', 'voice/deep/**'],
          runtimeCaching: [
            { urlPattern: ({ url }: { url: URL }) => url.pathname.includes('/voice/bible/'), handler: 'CacheFirst', options: { cacheName: 'bible-voice', expiration: { maxEntries: 400 } } },
            { urlPattern: ({ url }: { url: URL }) => url.pathname.includes('/voice/deep/'), handler: 'CacheFirst', options: { cacheName: 'deep-voice', expiration: { maxEntries: 400 } } },
          ],
        },
      }),
    ],
    test: { environment: 'node', testTimeout: 60000, hookTimeout: 60000 },
  } as any;
});
