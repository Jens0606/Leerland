// The reworked zoo screen ("restyle A"): the rules behind the new chrome. Pure and small, so that view.ts only has to draw.
//  - pins: which pens need something right now (food, a clean-up, a vet), tied to the animals' own numbers
//  - the "NEW" marks of the shop drawer (which cards the child has already looked at; kept on this device, per child)
//  - the progress inside the current star level (for the top bar)
//  - the order and names of the shop drawer's tabs
import type { Cat } from './catalogue';
import { STAR_AT } from './economy';
import { animalsIn } from './habitat';
import type { Layout } from './layout';
import type { ZooSayKey } from './text';
import type { Zoo } from './types';

export type PinKind = 'food' | 'clean' | 'sick';
export interface Pin {
  /** the number of the enclosure */
  ex: number;
  kind: PinKind;
  /** the middle of the enclosure, in tiles */
  x: number;
  y: number;
  /** the centres of its tiles, so a pin can hang over the top corner */
  tiles: [number, number][];
}

/** What each kind of pin is called (shown) and drawn with. */
export const PIN_PIC: Record<PinKind, string> = { food: 'ear-of-corn', clean: 'broom', sick: 'hospital' };

/** Levels at which an animal needs the pin (food 0..100 full, dirt 0..100 filthy, health 0..100). */
export const PIN_AT = { food: 40, dirt: 60, health: 60 } as const;

/** One pin for each enclosure with animals that need something: a vet first, then food, then a clean-up. */
export function pinsOf(zoo: Zoo, L: Layout): Pin[] {
  const out: Pin[] = [];
  for (const ex of L.exhibits) {
    const list = animalsIn(zoo, L, ex);
    if (!list.length || !ex.tiles.length) continue;
    const kind: PinKind | null = list.some((a) => a.ill || a.health < PIN_AT.health) ? 'sick' : list.some((a) => a.food < PIN_AT.food) ? 'food' : list.some((a) => a.dirt > PIN_AT.dirt) ? 'clean' : null;
    if (!kind) continue;
    let sx = 0;
    let sy = 0;
    for (const [x, y] of ex.tiles) { sx += x; sy += y; }
    out.push({ ex: ex.id, kind, x: sx / ex.tiles.length + 0.5, y: sy / ex.tiles.length + 0.5, tiles: ex.tiles.map(([x, y]) => [x + 0.5, y + 0.5] as [number, number]) });
  }
  return out;
}

/** The progress inside the current star level, 0..1 (full at five stars). */
export function levelProgress(zoo: Zoo): number {
  const s = Math.max(1, Math.min(5, zoo.stars));
  if (s >= 5) return 1;
  const from = STAR_AT[s - 1];
  const to = STAR_AT[s];
  return Math.max(0, Math.min(1, (zoo.score - from) / (to - from)));
}

// ----- the shop drawer -----

/** The tabs, the four the child asks for first (animals, enclosures, buildings, decorations), then the rest as they were. */
export const DRAWER_TABS: Cat[] = ['animals', 'plans', 'fun', 'scenery', 'shops', 'food', 'comfort', 'habitat', 'toys', 'paths', 'fences', 'ground', 'staff', 'land'];
/** Names of the tabs that are new words (the rest keep the name they had). */
export const TAB_WORD: Partial<Record<Cat, 'raTabEnclosures' | 'raTabBuildings' | 'raTabDecor'>> = { plans: 'raTabEnclosures', fun: 'raTabBuildings', scenery: 'raTabDecor' };

const SEEN_KEY = 'leerland-zoo-shopseen';
/** The cards this child has looked at in the drawer (on this device; a wipe only means the NEW marks come back once). */
export function seenCards(profileId: string): Set<string> {
  try {
    const raw = JSON.parse(localStorage.getItem(`${SEEN_KEY}-${profileId}`) ?? '[]') as unknown;
    return new Set(Array.isArray(raw) ? raw.filter((x): x is string => typeof x === 'string').slice(0, 2000) : []);
  } catch {
    return new Set();
  }
}
export function markSeen(profileId: string, ids: Iterable<string>): void {
  const s = seenCards(profileId);
  for (const id of ids) s.add(id);
  try { localStorage.setItem(`${SEEN_KEY}-${profileId}`, JSON.stringify([...s].slice(-2000))); } catch { /* a full store only means the marks come back */ }
}
/** A card is NEW when it is open, was opened at the star level the zoo is at now (or the one below), and the child has not looked at it yet. */
export const isNewCard = (seen: Set<string>, id: string, stars: number, zooStars: number, owned: number): boolean => owned === 0 && stars > 0 && stars >= zooStars - 1 && !seen.has(id);

export type { ZooSayKey };
