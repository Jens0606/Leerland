// Checks that the voice files made by scripts/make-voice.py hold a clip for
// every phrase the app can say. A missing clip would be silence for a child
// who cannot read, so the build stops instead.
import { readFileSync, statSync } from 'node:fs';

const phrases = JSON.parse(readFileSync('build/phrases.json', 'utf8'));
let bad = 0;
for (const [lang, list] of Object.entries(phrases)) {
  const { voice, clips } = JSON.parse(readFileSync(`public/voice/${lang}.json`, 'utf8'));
  const size = statSync(`public/voice/${lang}.bin`).size;
  for (const p of list) {
    const c = clips[p.key];
    if (!c) { console.error(`${lang}: no clip for "${p.key}"`); bad++; continue; }
    if (c[0] + c[1] > size || c[1] < 200 || c[2] < 60) { console.error(`${lang}: broken clip for "${p.key}"`, c); bad++; }
  }
  console.log(`${lang}: ${list.length} phrases, ${Object.keys(clips).length} clips, voice ${voice}, ${(size / 1e6).toFixed(1)} MB`);
}
if (bad) { console.error(`${bad} problems`); process.exit(1); }
