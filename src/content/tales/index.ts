// All the stories, and what the voice needs to be able to read them.
import type { Lang } from '../../i18n';
import { ageListHas, type GradeBand } from '../../levels';
import { HEARD } from './heard';
import { MADE_HEARD, MADE_READ } from './made';
import { READ_1 } from './read1';
import { READ_2 } from './read2';
import type { Tale, TaleOption } from './types';

export type { Both, Tale, TaleOption, TalePage, TaleQuestion } from './types';

export const TALES: Tale[] = [...HEARD, ...MADE_HEARD, ...READ_1, ...READ_2, ...MADE_READ];

const BY_ID = new Map(TALES.map((x) => [x.id, x]));

export function taleById(id: string): Tale | undefined {
  return BY_ID.get(id);
}

/** The stories of one kind for a grade band, in the order they are offered. */
export function talesFor(kind: Tale['kind'], age: GradeBand): Tale[] {
  return TALES.filter((x) => x.kind === kind && ageListHas(x.ages, age));
}

/** The pictures the stories use that are not picture words (they have to be in the app). */
export const TALE_PICS = ['water-wave', 'droplet', 'zzz'] as const;

/** A written answer, when it has one. */
export function optionText(o: TaleOption, lang: Lang): string | undefined {
  return o.text?.[lang];
}

/** Everything the voice of a language reads in the stories: titles, pages, questions, and written answers of the read-to-me stories. */
export function taleClips(lang: Lang): string[] {
  const out: string[] = [];
  for (const x of TALES) {
    out.push(x.title[lang]);
    for (const page of x.pages) out.push(page.text[lang]);
    for (const q of x.questions) {
      out.push(q.ask[lang]);
      if (x.kind === 'heard') for (const o of q.options) if (o.text) out.push(o.text[lang]);
    }
  }
  return [...new Set(out)];
}
