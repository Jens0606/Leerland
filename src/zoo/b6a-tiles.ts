// The level and colour of one fence tile (batch 6): the small part of the wall rules that layout.ts, actions.ts and the picture need, with no
// other imports so that nothing is circular. A tile with no entry in `zoo.extra.b6a.walls` is a basic wall: wire and wood are level 1, stone level 3.
import type { WallMark } from './b6a-state';
import type { FenceKind, Species, Zoo } from './types';

/** Fence kinds that have levels (a glass wall, mesh and a moat are special walls with a look of their own). */
export const LEVELLED: ReadonlySet<FenceKind> = new Set<FenceKind>(['wire', 'wood', 'stone']);
export const BASE_LEVEL: Partial<Record<FenceKind, number>> = { wire: 1, wood: 1, stone: 3 };
/** How strong the special walls count (glass is as good as the best wall, a moat as iron bars, mesh keeps birds in, not big animals out). */
export const SPECIAL_LEVEL: Partial<Record<FenceKind, number>> = { glass: 5, moat: 4, mesh: 2 };

export type FenceAt = { k: FenceKind; gate?: boolean };

export const marks = (zoo: Pick<Zoo, 'extra'>): Record<string, WallMark> => zoo.extra.b6a.walls;

/** The level of a fence tile (special walls count as in SPECIAL_LEVEL). */
export function tileLevel(zoo: Pick<Zoo, 'extra'>, k: string, f: FenceAt): number {
  if (!LEVELLED.has(f.k)) return SPECIAL_LEVEL[f.k] ?? 1;
  return marks(zoo)[k]?.l ?? BASE_LEVEL[f.k] ?? 1;
}
/** The colour index of a fence tile (0 natural). */
export const tileColour = (zoo: Pick<Zoo, 'extra'>, k: string, f: FenceAt): number => (LEVELLED.has(f.k) ? marks(zoo)[k]?.c ?? 0 : 0);

/** A fence tile starts again as a basic wall (it was built new, or erased). */
export function forgetWall(zoo: Pick<Zoo, 'extra'>, k: string): void {
  delete marks(zoo)[k];
}

/** Drops the marks of tiles that have no levelled fence (after a load, or when a fence was taken away). */
export function pruneWalls(zoo: Pick<Zoo, 'extra' | 'fences'>): void {
  const m = marks(zoo);
  for (const k of Object.keys(m)) {
    const f = zoo.fences[k];
    if (!f || !LEVELLED.has(f.k) || (m[k].l === (BASE_LEVEL[f.k] ?? 1) && m[k].c === 0)) delete m[k];
  }
}

/** The look of a fence tile as the picture needs it: the level and colour when it has been changed, else null (the old look of its kind). */
export function wallLook(zoo: Pick<Zoo, 'extra'>, k: string, f: FenceAt): WallMark | null {
  if (!LEVELLED.has(f.k)) return null;
  const m = marks(zoo)[k];
  return m ? { l: m.l, c: m.c } : null;
}

/** The wall level a kind of animal needs for full safety: 4 (iron bars) for the big dangerous ones, 3 (stone) for the big or dangerous, else 1. */
export function wallNeed(sp: Pick<Species, 'predator' | 'size' | 'habitat'>): number {
  if (sp.habitat === 'ocean' || sp.habitat === 'aviary' || sp.habitat === 'reptile') return 1;
  if (sp.predator && sp.size >= 3) return 4;
  if (sp.predator || sp.size >= 3) return 3;
  return 1;
}

