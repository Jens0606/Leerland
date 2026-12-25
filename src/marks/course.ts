// How far a child has come through the courses of a subject: the levels passed in each of the
// three settings (Easy and Medium out of 100, Hard out of 300), and the units finished. Pure.
import { levelsIn, type GameLevels } from '../levels';
import type { UnitState } from './coverage';
import type { MarkSubject } from './subjects';

/** The three tiers of the map (their ids are older than their names). */
export const TIER_IDS = ['gentle', 'normal', 'hard'] as const;
export type TierId = (typeof TIER_IDS)[number];

export interface CourseProgress {
  /** levels passed, the furthest of any game of the subject, in each tier */
  tiers: Record<TierId, number>;
  /** units finished, out of the units of the courses of the subject at the child's age */
  unitsDone: number;
  unitsTotal: number;
}

export const emptyProgress = (): CourseProgress => ({ tiers: { gentle: 0, normal: 0, hard: 0 }, unitsDone: 0, unitsTotal: 0 });

/**
 * Progress of every subject. `levels` are the child's levels by "<game>:<age>"; `subjectOfGame` says which subject a game
 * is in; `unitsOf` lists the unit ids of the deep courses of a subject at the child's age.
 */
export function courseProgress(
  levels: Record<string, GameLevels>,
  subjectOfGame: (game: string) => MarkSubject | null,
  unitsOf: (subject: MarkSubject) => string[],
  units: ReadonlyMap<string, UnitState>,
  subjects: readonly MarkSubject[],
): Map<MarkSubject, CourseProgress> {
  const out = new Map<MarkSubject, CourseProgress>();
  for (const s of subjects) {
    const ids = unitsOf(s);
    out.set(s, { ...emptyProgress(), unitsTotal: ids.length, unitsDone: ids.filter((id) => units.get(id)?.completed).length });
  }
  for (const [key, g] of Object.entries(levels)) {
    const game = key.slice(0, key.lastIndexOf(':'));
    const s = subjectOfGame(game);
    const p = s ? out.get(s) : undefined;
    if (!p) continue;
    for (const tier of TIER_IDS) {
      const passed = Math.min(levelsIn(tier), Math.max(0, (g.reached?.[tier] ?? 1) - 1));
      if (passed > p.tiers[tier]) p.tiers[tier] = passed;
    }
  }
  return out;
}
