// Levels 1 to 5 for equipment and tills (batch 7a): each level has a value the logic reads and a price to reach the next one. The level
// arithmetic itself is batch 6's shared helper (b6a-levels.ts: track, clampLevel, stepCost); this file only pairs it with the values.
import { clampLevel as clampTo, stepCost, track, type LevelTrack } from './b6a-levels';

export interface Track {
  /** the value at level 1, 2, 3 ... */
  values: readonly number[];
  /** the dollars to go from level n to n + 1 (index n - 1) */
  costs: readonly number[];
  /** batch 6's track made from the same prices (index l is the price of reaching level l) */
  lt: LevelTrack;
}

/** Makes a track from the values per level and the prices of each step up. */
export const makeTrack = (id: string, values: readonly number[], costs: readonly number[]): Track =>
  ({ values, costs, lt: track(id, [0, 0, ...costs.slice(0, values.length - 1)], values.map(() => 0)) });

export const maxLevel = (t: Track): number => t.values.length;
export const clampLevel = (t: Track, lvl: unknown): number => clampTo(lvl, maxLevel(t));
export const valueAt = (t: Track, lvl: unknown): number => t.values[clampLevel(t, lvl) - 1];
/** The price of the next level, or null at the top. */
export const upgradePrice = (t: Track, lvl: unknown): number | null => stepCost(t.lt, clampLevel(t, lvl), 1);
/** Goes up one level when the dollars are there. Pure: returns the new level and the dollars left. */
export function upgraded(t: Track, lvl: unknown, dollars: number): { ok: true; lvl: number; dollars: number; cost: number } | { ok: false; why: 'max' | 'money' } {
  const price = upgradePrice(t, lvl);
  if (price === null) return { ok: false, why: 'max' };
  if (dollars < price) return { ok: false, why: 'money' };
  return { ok: true, lvl: clampLevel(t, lvl) + 1, dollars: dollars - price, cost: price };
}
