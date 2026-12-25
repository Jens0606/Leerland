// The animal book (an encyclopedia of every species of the zoo). A page is filled the first time the child
// OWNS that kind of animal; until then the book shows a dark shape and "???". Pure: the panel is in book-view.ts.
import { awardOnce, type Award } from '../content/stickers';
import type { Profile } from '../db';
import type { Lang } from '../i18n';
import { SPECIES, speciesOf } from './data';
import { animalsIn } from './habitat';
import { layoutOf } from './layout';
import { ZOO_STICKER_GAME } from './rewards';
import type { Continent, Species, Zoo } from './types';

/** The sticker pages: a sticker for every 25, 50, 100 and 200 pages filled (finer stickers for more pages). */
export const BOOK_STICKERS: ReadonlyArray<{ pages: number; tier: 0 | 1 | 2 | 3 }> = [
  { pages: 25, tier: 0 }, { pages: 50, tier: 1 }, { pages: 100, tier: 2 }, { pages: 200, tier: 3 },
];

/** The species that have a filled page: every kind that has lived in this zoo, and any kind that lives in it now. */
export function ownedSet(zoo: Pick<Zoo, 'everKept' | 'animals'>): Set<string> {
  const out = new Set<string>();
  for (const id of zoo.everKept) if (speciesOf(id)) out.add(id);
  for (const a of zoo.animals) if (speciesOf(a.sp)) out.add(a.sp);
  return out;
}

/** Pages filled and pages in the book (for "37/206"). */
export function bookCount(zoo: Pick<Zoo, 'everKept' | 'animals'>): { have: number; total: number } {
  return { have: ownedSet(zoo).size, total: SPECIES.length };
}

/**
 * Remembers the best happiness of each kind: the average of its animals in one enclosure (only the ones that
 * are kept in an enclosure count). Cheap enough to call every few seconds. Returns true when something rose.
 */
export function trackBest(zoo: Zoo): boolean {
  if (zoo.animals.length === 0) return false;
  const L = layoutOf(zoo);
  let rose = false;
  for (const ex of L.exhibits) {
    const by = new Map<string, { n: number; sum: number }>();
    for (const a of animalsIn(zoo, L, ex)) {
      const e = by.get(a.sp) ?? { n: 0, sum: 0 };
      e.n++;
      e.sum += a.happy;
      by.set(a.sp, e);
    }
    for (const [sp, e] of by) {
      const v = Math.round(e.sum / e.n);
      if (v > (zoo.best[sp] ?? 0)) { zoo.best[sp] = v; rose = true; }
    }
  }
  return rose;
}

/** The kind of animal, for the first row of filters (the second row says where it lives, so this one never names a place). */
export type AnimalKind = 'mammals' | 'birds' | 'reptiles' | 'ocean' | 'prehistoric';
export const ANIMAL_KINDS: AnimalKind[] = ['mammals', 'birds', 'reptiles', 'ocean', 'prehistoric'];
const KIND_OF_SHAPE: Record<string, AnimalKind> = { bird: 'birds', bigbird: 'birds', waterbird: 'birds', penguin: 'birds', reptile: 'reptiles', frog: 'reptiles', snake: 'reptiles', croc: 'reptiles', seal: 'ocean' };
export function kindOf(sp: Pick<Species, 'group' | 'shape'>): AnimalKind {
  if (sp.group === 'prehistoric' || sp.group === 'ocean' || sp.group === 'birds' || sp.group === 'reptiles') return sp.group;
  return KIND_OF_SHAPE[sp.shape] ?? 'mammals';
}

export interface BookQuery { q?: string; group?: string; continent?: string; show?: 'all' | 'found' | 'missing' }
export interface BookRow { sp: Species; found: boolean; best: number }

const fold = (s: string): string => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

/**
 * The pages to show, grouped: by group (Africa, Asia ...) in the order of the data, then by continent, then by name.
 * The search looks at the names (both languages) only for pages that are filled, so that the dark pages cannot be
 * found by typing a guess.
 */
export function bookRows(zoo: Pick<Zoo, 'everKept' | 'animals' | 'best'>, lang: Lang, query: BookQuery = {}): BookRow[] {
  const have = ownedSet(zoo);
  const q = fold((query.q ?? '').trim());
  const groups = [...new Set(SPECIES.map((s) => s.group))];
  const rows: BookRow[] = [];
  for (const sp of SPECIES) {
    const found = have.has(sp.id);
    if (query.group && query.group !== 'all' && kindOf(sp) !== query.group) continue;
    if (query.continent && query.continent !== 'all' && sp.continent !== (query.continent as Continent)) continue;
    if (query.show === 'found' && !found) continue;
    if (query.show === 'missing' && found) continue;
    if (q && !(found && (fold(sp.af).includes(q) || fold(sp.en).includes(q)))) continue;
    rows.push({ sp, found, best: zoo.best[sp.id] ?? 0 });
  }
  const name = (s: Species) => (lang === 'af' ? s.af : s.en);
  return rows.sort((a, b) => groups.indexOf(a.sp.group) - groups.indexOf(b.sp.group) || a.sp.continent.localeCompare(b.sp.continent) || name(a.sp).localeCompare(name(b.sp), lang));
}

/** Sticker pages that the number of filled pages has reached and that were not given yet ("book-25" ...). */
export function bookStickersDue(zoo: Pick<Zoo, 'everKept' | 'animals' | 'stickers'>): Array<{ at: string; pages: number; tier: 0 | 1 | 2 | 3 }> {
  const n = ownedSet(zoo).size;
  return BOOK_STICKERS.filter((s) => n >= s.pages && !zoo.stickers.includes(`book-${s.pages}`)).map((s) => ({ at: `book-${s.pages}`, ...s }));
}

/** Gives the stickers that are due (changes the profile's collection and the zoo's list); the stickers won. */
export function giveBookStickers(p: Pick<Profile, 'stickers' | 'age' | 'gender'>, zoo: Zoo): Award[] {
  const won: Award[] = [];
  for (const s of bookStickersDue(zoo)) {
    p.stickers ??= {};
    const a = awardOnce(p.stickers, ZOO_STICKER_GAME, s.at, s.tier, p.age, p.gender);
    zoo.stickers.push(s.at);
    if (a) won.push(a);
  }
  return won;
}

