// Five true facts for every animal of the zoo. Fact 1 is the species' own fun fact (`funAf`/`funEn`, as it has always been); facts 2 to 5 are
// written in the facts/f*.ts files. The animal's card tells one of them when the child taps the animal, and the fact button on the card tells it
// again and then goes on to the next one. Each fact is spoken, so every text here is also in the voice list (see clips.ts).
import type { Lang } from '../../i18n';
import { SPECIES } from '../data';
import type { Species } from '../types';
import { F1 } from './f1';
import { F2 } from './f2';
import { F3 } from './f3';
import { F4 } from './f4';
import { F5 } from './f5';
import type { FactSet } from './types';

export const FACTS_PER_SPECIES = 5;
const MORE: FactSet = { ...F1, ...F2, ...F3, ...F4, ...F5 };

export interface Fact { af: string; en: string }

/** The five facts of a species, the first one being its own fun fact. */
export function factsOf(sp: Pick<Species, 'id' | 'funAf' | 'funEn'>): Fact[] {
  const more = MORE[sp.id] ?? [];
  return [{ af: sp.funAf, en: sp.funEn }, ...more.map(([af, en]) => ({ af, en }))];
}

/** The text of a fact in a language. */
export const factText = (f: Fact, lang: Lang): string => (lang === 'af' ? f.af : f.en);

/** Every fact of the zoo in a language (for the voice list). */
export const allFactTexts = (lang: Lang): string[] => SPECIES.flatMap((s) => factsOf(s).map((f) => factText(f, lang)));

/** Which fact of each species was told last (this visit only: not saved). */
const last = new Map<string, number>();

/** The fact to tell when an animal is tapped: any of the five except the one told last for that species (at random). */
export function firstFact(spId: string, n: number, rnd: () => number = Math.random): number {
  const before = last.get(spId);
  const pool = Array.from({ length: n }, (_, i) => i).filter((i) => i !== before);
  const i = pool[Math.floor(rnd() * pool.length) % pool.length];
  last.set(spId, i);
  return i;
}
/** The fact after another one (the fact button goes round the five). */
export function nextFact(spId: string, from: number, n: number): number {
  const i = (from + 1) % n;
  last.set(spId, i);
  return i;
}
/** Forget what was told (tests). */
export const resetFacts = (): void => last.clear();
