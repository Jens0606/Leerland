// "What do I need for the next star?" The rating has six parts; the next star needs a number of points. This says how many
// are missing, which part has the most still to give (and what to build to get it), and what the next star opens. Pure.
import type { Cat } from './catalogue';
import { FENCES, GROUNDS, ITEMS, PATHS, STAFF_TYPES } from './catalogue';
import { SPECIES } from './data';
import { STAR_AT, ratingOf } from './economy';
import type { Analysis } from './sim';
import type { ZooSayKey } from './text';
import type { Zoo } from './types';

export type PartKey = 'animals' | 'happy' | 'guests' | 'clean' | 'facilities' | 'scenery';
/** The points each part can give at most (they add up to 100). */
export const PART_MAX: Record<PartKey, number> = { animals: 30, happy: 20, guests: 15, clean: 10, facilities: 15, scenery: 10 };

export interface StarPart {
  key: PartKey;
  have: number;
  max: number;
  /** the build menu (or panel) that gives more of it */
  fix: Cat | 'price' | 'staff';
  tip: ZooSayKey;
}

export interface Unlocks { species: string[]; things: string[]; other: string[] }

export interface StarPlan {
  /** the stars the zoo has now, and the highest it ever had (what is open) */
  stars: number;
  best: number;
  /** the star to work for (null at five) */
  next: number | null;
  score: number;
  /** the score the next star starts at, and the points still missing */
  target: number;
  missing: number;
  /** the six parts, the one with the most points still to give first */
  parts: StarPart[];
  unlocks: Unlocks;
}

const TIP: Record<PartKey, { fix: StarPart['fix']; tip: ZooSayKey }> = {
  animals: { fix: 'animals', tip: 'zooStTipAnimals' },
  happy: { fix: 'plans', tip: 'zooStTipHappy' },
  guests: { fix: 'comfort', tip: 'zooStTipGuests' },
  clean: { fix: 'staff', tip: 'zooStTipClean' },
  facilities: { fix: 'comfort', tip: 'zooStTipFacilities' },
  scenery: { fix: 'scenery', tip: 'zooStTipScenery' },
};

/** What opens with a star (ids of species, things and the rest), counting only what that star opens and not what was open before. */
export function unlocksAt(star: number): Unlocks {
  const species = SPECIES.filter((s) => s.stars === star).map((s) => s.id);
  const things = ITEMS.filter((i) => i.stars === star).map((i) => i.id);
  const other = [
    ...PATHS.filter((p) => p.stars === star).map((p) => p.id),
    ...FENCES.filter((f) => f.stars === star).map((f) => f.id),
    ...GROUNDS.filter((g) => g.stars === star).map((g) => g.id),
    ...STAFF_TYPES.filter((s) => s.stars === star).map((s) => `staff-${s.id}`),
  ];
  return { species, things, other };
}

export function starPlan(zoo: Zoo, an: Analysis): StarPlan {
  const r = ratingOf(zoo, an.facts);
  const best = Math.max(zoo.stars, zoo.bestStars);
  const next = best >= 5 ? null : best + 1;
  const target = next ? STAR_AT[next - 1] : 100;
  const parts = (Object.keys(PART_MAX) as PartKey[])
    .map((key) => ({ key, have: Math.round(r.parts[key] * 10) / 10, max: PART_MAX[key], ...TIP[key] }))
    .sort((a, b) => (b.max - b.have) - (a.max - a.have));
  return { stars: zoo.stars, best, next, score: zoo.score, target, missing: Math.max(0, Math.ceil(target - zoo.score)), parts, unlocks: next ? unlocksAt(next) : { species: [], things: [], other: [] } };
}
