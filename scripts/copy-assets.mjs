// Copies the pictures the app uses out of the Noto Emoji set (Apache-2.0)
// into public/pics/, one small SVG file per picture, so that the app never
// needs the internet to show them.
import { existsSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const set = JSON.parse(readFileSync(join('node_modules', '@iconify-json', 'noto', 'icons.json'), 'utf8'));
const source = readFileSync(join('src', 'content', 'words.ts'), 'utf8');
const names = new Set([...source.matchAll(/W\('[^']+', '([^']+)'/g)].map((m) => m[1]));
const extra = source.split('EXTRA_PICS')[1].split(']')[0];
for (const m of extra.matchAll(/'([^']+)'/g)) names.add(m[1]);

// Files that name their pictures in data tables: every quoted word in them
// that is a picture of the set is copied (the unit tests check that none is missing).
const TABLES = [join('src', 'farm', 'catalogue.ts'), join('src', 'content', 'seek.ts'), join('src', 'content', 'knowledge.ts'), join('src', 'levels.ts'), join('src', 'wallet.ts'), join('src', 'content', 'stickers.ts'), join('src', 'ui', 'map.ts'), join('src', 'ui', 'profile-edit.ts'), join('src', 'ui', 'stickers.ts')];
for (const file of TABLES.filter((f) => existsSync(f))) {
  for (const m of readFileSync(file, 'utf8').matchAll(/'([a-z0-9-]+)'/g)) {
    if (set.icons[m[1]] || set.aliases?.[m[1]]) names.add(m[1]);
  }
}

const out = join('public', 'pics');
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const missing = [];
for (const name of names) {
  const icon = set.icons[name] ?? set.icons[set.aliases?.[name]?.parent];
  if (!icon) { missing.push(name); continue; }
  const w = icon.width ?? set.width;
  const h = icon.height ?? set.height;
  writeFileSync(join(out, `${name}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${w} ${h}">${icon.body}</svg>`);
}
if (missing.length) {
  console.error('Pictures missing from the set: ' + missing.join(', '));
  process.exit(1);
}
console.log(`${names.size} pictures copied to public/pics/`);
