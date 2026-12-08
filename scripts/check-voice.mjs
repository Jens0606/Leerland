// Checks that the voice files made by scripts/make-voice.py hold a clip for
// every phrase the app can say. A missing clip would be silence for a child
// who cannot read, so the build stops instead.
import { readFileSync, statSync } from 'node:fs';

const phrases = JSON.parse(readFileSync('build/phrases.json', 'utf8'));
let bad = 0;
let packs = 0;
let packBytes = 0;
for (const [id, list] of Object.entries(phrases)) {
  const [lang, pack] = id.split('@');
  const dir = pack ? `public/voice/${pack}` : 'public/voice';
  const { voice, clips } = JSON.parse(readFileSync(`${dir}/${lang}.json`, 'utf8'));
  const size = statSync(`${dir}/${lang}.bin`).size;
  if (pack) {
    packs++;
    packBytes += size;
    for (const p of list) {
      const c = clips[p.key];
      if (!c || c[0] + c[1] > size || c[1] < 200 || c[2] < 60) { console.error(`${id}: no good clip for "${p.key.slice(0, 50)}"`); bad++; }
    }
    continue;
  }
  for (const p of list) {
    const c = clips[p.key];
    if (!c) { console.error(`${lang}: no clip for "${p.key}"`); bad++; continue; }
    if (c[0] + c[1] > size || c[1] < 200 || c[2] < 60) { console.error(`${lang}: broken clip for "${p.key}"`, c); bad++; }
  }
  console.log(`${lang}: ${list.length} phrases, ${Object.keys(clips).length} clips, voice ${voice}, ${(size / 1e6).toFixed(1)} MB`);
}
if (packs) console.log(`${packs} story packs, ${(packBytes / 1e6).toFixed(1)} MB`);
if (bad) { console.error(`${bad} problems`); process.exit(1); }
