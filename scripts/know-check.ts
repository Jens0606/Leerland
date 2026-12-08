// Checks one topic file:  npx tsx scripts/know-check.ts src/content/know/science.ts
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { FLAG_IDS } from '../src/ui/flags';

const noto = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8'));
const have = new Set<string>([...Object.keys(noto.icons), ...Object.keys(noto.aliases ?? {})]);
const mod = await import(pathToFileURL(resolve(process.argv[2])).href);
const problems: string[] = [];
for (const [name, tp] of Object.entries<any>(mod)) {
  if (!tp || !tp.things) continue;
  const say = (m: string) => problems.push(`${name}: ${m}`);
  const ids = new Set<string>();
  for (const x of tp.things) {
    if (ids.has(x.id)) say(`thing id twice: ${x.id}`);
    ids.add(x.id);
    if (!x.af || !x.en) say(`${x.id}: a name is missing`);
    if (x.pic && !have.has(x.pic)) say(`${x.id}: picture "${x.pic}" is not in the picture set`);
    if (x.flag && !FLAG_IDS.includes(x.flag)) say(`${x.id}: flag "${x.flag}" is not drawn`);
    if (Boolean(x.pic) === Boolean(x.flag)) say(`${x.id}: needs a picture or a flag, not both/neither`);
  }
  if (tp.things.length < 12) say(`only ${tp.things.length} things (want 20 or more)`);
  const qs = new Set<string>();
  for (const f of tp.facts) {
    if (qs.has(f.q.en)) say(`question twice: ${f.q.en}`);
    qs.add(f.q.en);
    if (!f.q.af || !f.q.en || !f.a.af || !f.a.en) say(`incomplete fact: ${f.q.en}`);
  }
  for (const set of new Set<string>(tp.facts.map((f: any) => f.set))) {
    const answers = new Set(tp.facts.filter((f: any) => f.set === set).map((f: any) => f.a.en));
    if (answers.size < 4) say(`set "${set}" has ${answers.size} different answers (needs 4 or more)`);
    const afs = new Set(tp.facts.filter((f: any) => f.set === set).map((f: any) => f.a.af));
    if (afs.size < 4) say(`set "${set}" has ${afs.size} different Afrikaans answers (needs 4 or more)`);
  }
  if (!tp.facts.some((f: any) => f.hard)) say('no hard questions');
  console.log(`${name}: ${tp.things.length} things, ${tp.facts.length} facts (${tp.facts.filter((f: any) => f.hard).length} hard), sets: ${[...new Set(tp.facts.map((f: any) => f.set))].join(', ')}`);
}
console.log(problems.length ? `PROBLEMS:\n${problems.join('\n')}` : 'OK');
process.exit(problems.length ? 1 : 0);
