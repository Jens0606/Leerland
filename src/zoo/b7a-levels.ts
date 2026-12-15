// A tiny helper for things that have levels 1 to 5 (equipment, tills): each level has a value (a number the logic reads) and the dollars that the upgrade
// to the next level costs. Same idea as the shared building-level helper of batch 6; when that one is merged this file can shrink to a few calls.
export interface Track {
  /** the value at level 1, 2, 3 ... */
  values: readonly number[];
  /** the dollars to go from level n to n + 1 (index n - 1) */
  costs: readonly number[];
}

export const maxLevel = (t: Track): number => t.values.length;
export const clampLevel = (t: Track, lvl: unknown): number => Math.max(1, Math.min(maxLevel(t), Math.floor(typeof lvl === 'number' && Number.isFinite(lvl) ? lvl : 1)));
export const valueAt = (t: Track, lvl: unknown): number => t.values[clampLevel(t, lvl) - 1];
/** The price of the next level, or null at the top. */
export const upgradePrice = (t: Track, lvl: unknown): number | null => {
  const l = clampLevel(t, lvl);
  return l >= maxLevel(t) ? null : t.costs[l - 1] ?? null;
};
/** Goes up one level when the dollars are there. Pure: returns the new level and the dollars left. */
export function upgraded(t: Track, lvl: unknown, dollars: number): { ok: true; lvl: number; dollars: number; cost: number } | { ok: false; why: 'max' | 'money' } {
  const price = upgradePrice(t, lvl);
  if (price === null) return { ok: false, why: 'max' };
  if (dollars < price) return { ok: false, why: 'money' };
  return { ok: true, lvl: clampLevel(t, lvl) + 1, dollars: dollars - price, cost: price };
}
