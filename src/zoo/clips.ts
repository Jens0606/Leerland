// Everything the voice must be able to say for the zoo: the names of things, the animals and their
// fun facts, the goals. (The child-facing strings in text.ts are in SAY, so they are listed already.)
import type { Lang } from '../i18n';
import { zooCatalogueNames } from './catalogue';
import { SPECIES } from './data';
import { goalNames } from './goals';

export function zooClips(lang: Lang): string[] {
  const out = new Set<string>(zooCatalogueNames(lang));
  for (const s of SPECIES) {
    out.add(lang === 'af' ? s.af : s.en);
    out.add(lang === 'af' ? s.funAf : s.funEn);
  }
  for (const g of goalNames(lang)) out.add(g);
  return [...out];
}
