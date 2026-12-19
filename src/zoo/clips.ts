// Everything the voice must be able to say for the zoo: the names of things, the animals and their
// fun facts, the goals. (The child-facing strings in text.ts are in SAY, so they are listed already.)
import type { Lang } from '../i18n';
import { FENCES, zooCatalogueNames } from './catalogue';
import { ZOO_SAY } from './text';
import { SPECIES } from './data';
import { goalNames } from './goals';
import { rescueFacts } from './rescue';
import { allSentenceClips } from './talk';
import { brandNames } from './brand';
import { dailyNames } from './dailyzoo';
import { trophyNames } from './trophies';
import { zqClips } from './zooquestions';
import { allFactTexts } from './facts';
import { eatsSentence } from './eatsay';

export function zooClips(lang: Lang): string[] {
  const out = new Set<string>(zooCatalogueNames(lang));
  for (const s of SPECIES) {
    out.add(lang === 'af' ? s.af : s.en);
    out.add(lang === 'af' ? s.funAf : s.funEn);
  }
  // the five facts of every animal, and what each animal eats (said on its card and on its food card)
  for (const f of allFactTexts(lang)) out.add(f);
  for (const s of SPECIES) out.add(eatsSentence(s, lang));
  for (const f of FENCES) out.add(`${ZOO_SAY.zooGate[lang]}: ${f.name[lang]}`);
  for (const g of goalNames(lang)) out.add(g);
  // what guests say (the words before and after the animal's name), and the true facts of the conservation centre
  for (const c of allSentenceClips(lang)) out.add(c);
  for (const f of rescueFacts(lang)) out.add(f);
  for (const b of brandNames(lang)) out.add(b);
  // the daily tasks and the trophies (read when tapped)
  for (const d of dailyNames(lang)) out.add(d);
  for (const x of trophyNames(lang)) out.add(x);
  // the group and baby names that the zoo questions offer as answers
  for (const x of zqClips(lang)) out.add(x);
  return [...out];
}
