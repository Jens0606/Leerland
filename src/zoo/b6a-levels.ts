// A small generic "level track" for things the kids upgrade with dollars (batch 6): walls now, other things later. A track says how many
// levels a thing has, what each step costs and which zoo rating (stars) each level needs. Pure: the screen part is in view-b6a.ts.
// To make something else upgradeable: describe it with `track(...)`, keep its level where it belongs in the save, and show it with `levelRow`.

export interface LevelTrack {
  id: string;
  /** the highest level (levels run from 1) */
  max: number;
  /** the price of one unit (a wall tile, a building) of the step that reaches level l (index l; 0 and 1 are 0) */
  steps: readonly number[];
  /** the zoo rating (stars) a level needs (index l) */
  stars: readonly number[];
}

/** Prices that grow: level 2 costs `base`, every level after that `growth` times the one before (rounded to whole dollars). */
export function curve(base: number, growth: number, max: number): number[] {
  const out = [0, 0];
  for (let l = 2; l <= max; l++) out.push(Math.max(1, Math.round(base * growth ** (l - 2))));
  return out;
}

export const track = (id: string, steps: readonly number[], stars: readonly number[]): LevelTrack => ({ id, max: steps.length - 1, steps, stars });

/** A stored level made safe: a whole number from 1 to `max` (anything odd is level 1). */
export const clampLevel = (v: unknown, max: number): number => (typeof v === 'number' && Number.isFinite(v) ? Math.max(1, Math.min(max, Math.floor(v))) : 1);

/** What the step from level `from` costs for `units` units that are still below the next level (`null` at the top). */
export function stepCost(tr: LevelTrack, from: number, units: number): number | null {
  if (from >= tr.max) return null;
  return tr.steps[from + 1] * Math.max(0, units);
}

/** `ok` can be bought now; `none` nothing is left to upgrade at this step */
export type UpgradeWhy = 'ok' | 'max' | 'stars' | 'money' | 'none';
export interface Quote { from: number; to: number; cost: number; units: number; why: UpgradeWhy }

/** Everything the screen needs to show an upgrade button: the next level, its cost and whether it can be bought now. */
export function quote(tr: LevelTrack, from: number, units: number, dollars: number, stars: number): Quote {
  if (from >= tr.max) return { from, to: from, cost: 0, units, why: 'max' };
  const to = from + 1;
  const cost = stepCost(tr, from, units) ?? 0;
  const why: UpgradeWhy = (tr.stars[to] ?? 0) > stars ? 'stars' : units <= 0 ? 'none' : cost > dollars ? 'money' : 'ok';
  return { from, to, cost, units, why };
}
