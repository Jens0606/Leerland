// The five kinds of points. A round pays points of the kind of its island:
//   plant    Reading, Afrikaans, English, isiZulu          -> fields and trees
//   animal   Life Sciences, Geography, Social Sciences,
//            Life Skills, Play Together                    -> animals and pens
//   building Mathematics, Technology, History              -> buildings, land, workers
//   decor    Natural Sciences, Thinking, Arts, Bible       -> decorations
// and a few general stars (any kind can be paid with them). Harder levels pay
// extra, and the same game again and again pays less.
import type { Challenge } from './levels';
import { LEVEL_BONUS } from './levels';

export type PointKind = 'plant' | 'animal' | 'building' | 'decor';
export const POINT_KINDS: PointKind[] = ['plant', 'animal', 'building', 'decor'];

/** A picture for each kind (a set picture). */
export const KIND_PIC: Record<PointKind, string> = { plant: 'seedling', animal: 'paw-prints', building: 'house', decor: 'artist-palette' };

export type Pts = Partial<Record<PointKind, number>>;

/** The wallet part of a profile. */
export interface Purse {
  /** general stars earned and spent */
  stars: number;
  spent: number;
  pts?: Pts;
  used?: Pts;
}

export function kindOfIsland(island: string): PointKind {
  switch (island) {
    // the languages and reading: fields and trees
    case 'reading':
    case 'afrikaans':
    case 'english':
    case 'zulu':
      return 'plant';
    // the living world and people: animals and pens
    case 'biology':
    case 'geography':
    case 'social':
    case 'lifeskills':
    case 'together':
      return 'animal';
    // building, measuring and the past: buildings, land, workers
    case 'maths':
    case 'technology':
    case 'history':
      return 'building';
    // science, thinking, the arts and the Bible: decorations
    default:
      return 'decor';
  }
}

/** How much a round pays when the same game was played `recent` times in the last stretch of time. */
export function repeatFactor(recent: number): number {
  return [1, 1, 0.8, 0.6, 0.4, 0.25][Math.min(recent, 5)];
}

/** The time in which repeats count: twenty minutes. */
export const REPEAT_WINDOW_MS = 20 * 60 * 1000;

export interface Payout {
  kind: PointKind;
  /** points of the kind of the island */
  points: number;
  /** general stars */
  general: number;
  /** points that came from the level (included in `points`) */
  bonus: number;
  /** points for extra things found (words that were not on the list) */
  extra?: number;
  factor: number;
}

export function payout(stars: number, challenge: Challenge, island: string, recent: number, extra = 0): Payout {
  const kind = kindOfIsland(island);
  if (stars <= 0) return { kind, points: 0, general: 0, bonus: 0, factor: 1 };
  const factor = repeatFactor(recent);
  const flat = Math.max(1, Math.round(stars * factor));
  const points = Math.max(1, Math.round(stars * (1 + LEVEL_BONUS[challenge]) * factor));
  const more = Math.max(0, Math.min(10, Math.floor(extra)));
  return { kind, points: points + more, general: stars >= 2 && factor >= 0.6 ? 1 : 0, bonus: points - flat, ...(more ? { extra: more } : {}), factor };
}

export const have = (p: Purse, kind: PointKind): number => (p.pts?.[kind] ?? 0) - (p.used?.[kind] ?? 0);
export const general = (p: Purse): number => p.stars - p.spent;

/** What can be paid for something of this kind: its points plus the general stars. */
export function power(p: Purse, kind: PointKind): number {
  return Math.max(0, have(p, kind)) + Math.max(0, general(p));
}

/** Takes a price off: the kind's own points first, then general stars. Returns false (and takes nothing) if it is too much. */
export function pay(p: Purse, kind: PointKind, price: number): boolean {
  if (power(p, kind) < price) return false;
  const own = Math.min(Math.max(0, have(p, kind)), price);
  p.used = { ...p.used, [kind]: (p.used?.[kind] ?? 0) + own };
  p.spent += price - own;
  return true;
}

export function credit(p: Purse, pay: Payout): void {
  p.pts = { ...p.pts, [pay.kind]: (p.pts?.[pay.kind] ?? 0) + pay.points };
  p.stars += pay.general;
}

/** Everything in the purse, added up (for a single number on a profile card). */
export function totalHave(p: Purse): number {
  return Math.max(0, general(p)) + POINT_KINDS.reduce((n, k) => n + Math.max(0, have(p, k)), 0);
}
