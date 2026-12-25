// How the hundred levels of a course are laid over its units, and which question a level asks.
// (The map itself, the five settings and the stars are the usual ones of src/levels.ts.)
import { CHALLENGES, LEVELS, levelRank, pickTier, type Challenge, type GradeBand } from '../levels';
import type { Ask, Unit } from '../content/deep/kit';

export interface Spot {
  /** the unit this level belongs to (index into the units of the course at this age) */
  unit: number;
  /** the place of the level in its unit: 0 is the first, which opens the lesson */
  k: number;
  /** how many levels the unit has */
  len: number;
  /** a level after the hundredth (Hard only): a mixed revision level, with no lesson before it */
  extra?: boolean;
}

/** First level (1-based) of unit `u` when `units` units share the hundred levels evenly. */
export const unitStart = (units: number, u: number): number => Math.ceil((u * LEVELS) / units) + 1;

/** Where a level lies: its unit, and its place in it. With no units there is no place. */
export function spotOf(units: number, level: number): Spot | null {
  const count = Math.min(units, LEVELS);
  if (count < 1) return null;
  if (level > LEVELS) {
    // the extra levels of Hard take the units in turn, each at its hardest
    const u = (level - LEVELS - 1) % count;
    const from = unitStart(count, u);
    const len = (u + 1 >= count ? LEVELS + 1 : unitStart(count, u + 1)) - from;
    return { unit: u, k: len - 1, len, extra: true };
  }
  const n = Math.max(1, level);
  const unit = Math.min(count - 1, Math.floor(((n - 1) * count) / LEVELS));
  const start = unitStart(count, unit);
  const end = unit + 1 >= count ? LEVELS + 1 : unitStart(count, unit + 1);
  return { unit, k: n - start, len: end - start };
}

/** True when the level opens with the lesson of its unit. */
export const opensLesson = (spot: Spot): boolean => spot.k === 0 && !spot.extra;

/** The levels of every unit: first and last level (1-based), for the map. */
export function unitRanges(units: number): Array<{ from: number; to: number }> {
  const count = Math.min(units, LEVELS);
  const out: Array<{ from: number; to: number }> = [];
  for (let u = 0; u < count; u++) out.push({ from: unitStart(count, u), to: (u + 1 >= count ? LEVELS + 1 : unitStart(count, u + 1)) - 1 });
  return out;
}

/**
 * How hard the questions of a level are, from 1 (straight from the lesson) to 5 (needs reasoning).
 * It rises with the level inside the unit (0.55 of the climb) and with the setting (0.45), and the
 * level that opens with the lesson asks easy questions, as the lesson has just been read.
 */
export function hardnessOf(spot: Spot, setting: Challenge, age: GradeBand): number {
  const pos = spot.extra ? 1 : spot.len <= 1 ? 0.5 : spot.k / (spot.len - 1);
  const s = levelRank(setting) / (CHALLENGES.length - 1);
  const raw = 1 + 4 * (0.55 * pos + 0.45 * s);
  const capped = opensLesson(spot) ? Math.min(raw, 1.5 + s) : raw;
  // (the youngest do not meet the very hardest questions)
  return Math.max(1, Math.min(age === '1' || age === '2-3' ? 3.5 : 5, capped));
}

/** Questions in a round: 8 for Grades 1-3, 10 for the older children. */
export const roundSize = (age: GradeBand): number => (age === '1' || age === '2-3' ? 8 : 10);

/** One thing a round can ask: a question of the unit, or "tap the part called …" made from a diagram. */
export interface Item {
  id: string;
  hard: 1 | 2 | 3 | 4 | 5;
  ask?: Ask;
  /** a diagram question: the page, and the part */
  tap?: { page: number; part: string };
}

/** All the questions of a unit: its asks, and a "tap the part" question for each part of each diagram (hardness 1 or 2). */
export function itemsOf(unit: Unit): Item[] {
  const out: Item[] = unit.asks.map((ask, i) => ({ id: `a${i}`, hard: ask.hard, ask }));
  unit.pages.forEach((p, page) => {
    p.diagram?.parts.forEach((part, i) => out.push({ id: `t${page}:${part.id}`, hard: i % 2 === 0 ? 1 : 2, tap: { page, part: part.id } }));
  });
  return out;
}

/**
 * Chooses the next item. A fraction of a step is made by mixing (at 2.3, three in ten come from step 3),
 * then the nearest step that has something left; anything in `avoid` is passed over unless nothing else is left.
 * `avoid` may be given in two strengths: the first list is kept clear if it can be, then the second.
 */
export function pickItem(items: readonly Item[], target: number, rnd: () => number, ...avoid: Array<ReadonlySet<string>>): Item {
  const want = pickTier(Math.max(1, Math.min(5, target)), rnd, 5);
  for (const skip of [...avoid, new Set<string>()]) {
    const left = items.filter((x) => !skip.has(x.id));
    if (!left.length) continue;
    for (let d = 0; d <= 4; d++) {
      const near = left.filter((x) => Math.abs(x.hard - want) === d);
      if (near.length) return near[Math.floor(rnd() * near.length)];
    }
  }
  return items[Math.floor(rnd() * items.length)];
}
