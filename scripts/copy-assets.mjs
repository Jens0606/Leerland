// Copies the pictures the app uses out of the Noto Emoji set (Apache-2.0)
// into public/pics/, one small SVG file per picture, so that the app never
// needs the internet to show them.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const set = JSON.parse(readFileSync(join('node_modules', '@iconify-json', 'noto', 'icons.json'), 'utf8'));
const source = readFileSync(join('src', 'content', 'words.ts'), 'utf8');
const names = new Set([...source.matchAll(/W\('[^']+', '([^']+)'/g)].map((m) => m[1]));
const extra = source.split('EXTRA_PICS')[1].split(']')[0];
for (const m of extra.matchAll(/'([^']+)'/g)) names.add(m[1]);

// Files that name their pictures in data tables: every quoted word in them
// that is a picture of the set is copied (the unit tests check that none is missing).
const TABLES = [join('src', 'farm', 'catalogue.ts'), join('src', 'zoo', 'catalogue.ts'), join('src', 'zoo', 'view.ts'), join('src', 'zoo', 'view-b1.ts'), join('src', 'zoo', 'view-b2.ts'), join('src', 'zoo', 'view-b3.ts'), join('src', 'zoo', 'view-b4.ts'), join('src', 'zoo', 'view-b5.ts'), join('src', 'zoo', 'view-b7a.ts'), join('src', 'zoo', 'view-b7b.ts'), join('src', 'zoo', 'view-zux.ts'), join('src', 'zoo', 'b5-quiz.ts'), join('src', 'zoo', 'diet.ts'), join('src', 'zoo', 'needspreview.ts'), join('src', 'zoo', 'dailyzoo.ts'), join('src', 'zoo', 'trophies.ts'), join('src', 'zoo', 'quiz.ts'), join('src', 'farm', 'mine-data.ts'), join('src', 'farm', 'mine-view.ts'), join('src', 'content', 'seek.ts'), join('src', 'content', 'knowledge.ts'), join('src', 'content', 'colouring.ts'), join('src', 'draw', 'tools.ts'), join('src', 'draw', 'views.ts'), join('src', 'games', 'registry.ts'), join('src', 'games', 'index.ts'), join('src', 'levels.ts'), join('src', 'wallet.ts'), join('src', 'content', 'stickers.ts'), join('src', 'ui', 'map.ts'), join('src', 'ui', 'profile-edit.ts'), join('src', 'ui', 'stickers.ts'), join('src', 'ui', 'daily.ts'), join('src', 'ui', 'subjects.ts'), join('src', 'content', 'offline-tasks.ts'), join('src', 'marks', 'subjects.ts'), join('src', 'ui', 'offline-tasks.ts'), join('src', 'ui', 'reportcard.ts'), join('src', 'ui', 'lost.ts'), join('src', 'zoo', 'view-needs.ts'), join('src', 'zoo', 'needs.ts')];
// (the Bible stories and the question topics name their pictures in files of their own)
for (const dir of [join('src', 'zoo'), join('src', 'content', 'bible'), join('src', 'bible'), join('src', 'content', 'know'), join('src', 'games', 'puzzle'), join('src', 'games', 'cursive'), join('src', 'games', 'chess'), join('src', 'content', 'deep'), join('src', 'deep')]) {
  if (existsSync(dir)) for (const f of readdirSync(dir)) if (f.endsWith('.ts')) TABLES.push(join(dir, f));
}
for (const file of TABLES.filter((f) => existsSync(f))) {
  for (const m of readFileSync(file, 'utf8').matchAll(/['"]([a-z0-9-]+)['"]/g)) {
    if (set.icons[m[1]] || set.aliases?.[m[1]]) names.add(m[1]);
  }
}

// The colouring pages list their pictures as words in one string, W('lion tiger ...').
const colouring = join('src', 'content', 'colouring.ts');
if (existsSync(colouring)) {
  for (const m of readFileSync(colouring, 'utf8').matchAll(/W\('([^']+)'\)/g)) {
    for (const word of m[1].trim().split(/\s+/)) names.add(word);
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
// The app's own drawings (scripts/own-pics.mjs) sit next to the emoji.
const OWN = join('src', 'pics');
for (const f of readdirSync(OWN)) if (f.endsWith('.svg')) writeFileSync(join(out, f), readFileSync(join(OWN, f)));
if (missing.length) {
  console.error('Pictures missing from the set: ' + missing.join(', '));
  process.exit(1);
}
console.log(`${names.size} pictures copied to public/pics/`);

// The small pictures of the detailed colouring pages (see scripts/art-thumbs.ts).
import { execSync } from 'node:child_process';
execSync('npx vite-node scripts/art-thumbs.ts', { stdio: 'inherit' });
