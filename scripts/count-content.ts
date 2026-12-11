// Counts what is in the app (islands, games, lesson units, questions ...). Run: npm run -s count
// The numbers in README.md and docs/README-for-parents.md come from here.
import { readdirSync } from 'node:fs';
import { ISLANDS } from '../src/games/registry';
import { COURSE_META } from '../src/content/deep/meta';
import { loadDeep } from '../src/content/deep/lazy';
import { STORIES } from '../src/content/bible';
import { TALES } from '../src/content/tales';
import { TASKS } from '../src/content/offline-tasks';

const deep = await loadDeep();
let units = 0, pages = 0, asks = 0;
const rows: string[] = [];
for (const c of deep.courses) {
  const a = c.units.reduce((n, u) => n + u.asks.length, 0);
  const p = c.units.reduce((n, u) => n + u.pages.length, 0);
  units += c.units.length; pages += p; asks += a;
  rows.push(`  ${c.id.padEnd(10)} ${String(c.units.length).padStart(4)} units ${String(p).padStart(5)} pages ${String(a).padStart(6)} questions`);
}
const langs = readdirSync('src/content/deep').length;
console.log(`islands: ${ISLANDS.length}`);
console.log(`lesson courses: ${deep.courses.length} of ${COURSE_META.length}`);
console.log(rows.join('\n'));
console.log(`lesson units: ${units}, pages: ${pages}, questions: ${asks} (files in src/content/deep: ${langs})`);
console.log(`Bible stories: ${STORIES.length}`);
console.log(`picture stories (tales): ${TALES.length}`);
console.log(`offline tasks: ${TASKS.length}`);
