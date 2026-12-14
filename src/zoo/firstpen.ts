// The guided first pen: for a child's very first zoo the meerkat walks through six small steps (build a pen, water, a tree, a shelter, the
// first animal, a path to the gate). The steps tick themselves off from what is in the zoo, in any order the child likes, so the guide
// never blocks normal play and never asks for something that is done already. It can be skipped at any time and never comes back. Pure.
import { isOpen } from './actions';
import { SPECIES } from './data';
import { animalsIn } from './habitat';
import { layoutOf, type Exhibit } from './layout';
import { firstAnimalFor } from './needspreview';
import type { ZooSayKey } from './text';
import type { Zoo } from './types';

export type FpId = 'pen' | 'water' | 'tree' | 'shelter' | 'animal' | 'gate';

/** A pen is big enough to furnish (and for a first animal) from this many tiles inside the fence: 3 by 3. */
export const FP_MIN_TILES = 9;

export interface FpStep {
  id: FpId;
  /** what the meerkat says (a spoken clip) */
  say: ZooSayKey;
  /** the button that the step points at: the tool of the bar, the tab of the build menu and the card in it */
  tool: 'build' | 'animals' | 'path';
  tab: string;
  card: string;
}

export const FP_STEPS: readonly FpStep[] = [
  { id: 'pen', say: 'fpPen', tool: 'build', tab: 'plans', card: 'paddock' },
  { id: 'water', say: 'fpWater', tool: 'build', tab: 'habitat', card: 'pond-small' },
  { id: 'tree', say: 'fpTree', tool: 'build', tab: 'habitat', card: 'tree-acacia' },
  { id: 'shelter', say: 'fpShelter', tool: 'build', tab: 'habitat', card: 'log-hollow' },
  { id: 'animal', say: 'fpAnimal', tool: 'animals', tab: 'animals', card: '' },
  { id: 'gate', say: 'fpGate', tool: 'path', tab: 'paths', card: 'dirt' },
];

/** The pen that is being furnished: the biggest enclosure that is big enough. */
export function mainPen(zoo: Zoo): Exhibit | null {
  const L = layoutOf(zoo);
  let best: Exhibit | null = null;
  for (const ex of L.exhibits) if (ex.tiles.length >= FP_MIN_TILES && (!best || ex.tiles.length > best.tiles.length)) best = ex;
  return best;
}

/** Whether the child has made a pen that is too small to furnish (so the meerkat can say so). */
export function tooSmall(zoo: Zoo): boolean {
  const L = layoutOf(zoo);
  return L.exhibits.length > 0 && !mainPen(zoo);
}

/** Which steps are done, in order. */
export function fpDone(zoo: Zoo): boolean[] {
  const L = layoutOf(zoo);
  const pen = mainPen(zoo);
  return FP_STEPS.map((s): boolean => {
    if (s.id === 'pen') return pen !== null;
    if (!pen) return false;
    if (s.id === 'water') return pen.water;
    if (s.id === 'tree') return pen.plants > 0;
    if (s.id === 'shelter') return pen.shelters > 0;
    if (s.id === 'animal') return animalsIn(zoo, L, pen).length > 0;
    return pen.open.length > 0 && (L.views.get(pen.id)?.length ?? 0) > 0;
  });
}

/** The step to show: the first that is not done (null when all are). */
export function fpCurrent(zoo: Zoo): FpStep | null {
  const done = fpDone(zoo);
  const i = done.indexOf(false);
  return i < 0 ? null : FP_STEPS[i];
}

/** The kind of animal that the first-animal step points at: the cheapest that the pen can house alone (null when none). */
export function fpAnimal(zoo: Zoo): string | null {
  const pen = mainPen(zoo);
  if (!pen) return null;
  return firstAnimalFor(zoo, pen.id, (s) => isOpen(zoo, s.id, s.stars), SPECIES)?.id ?? null;
}

/** Marks the guide finished once every step is done, or put away. Returns true when it just finished (to cheer). */
export function fpAdvance(zoo: Zoo): boolean {
  if (zoo.firstPen !== 'on') return false;
  if (fpDone(zoo).every(Boolean)) {
    zoo.firstPen = 'done';
    return true;
  }
  return false;
}

export function fpSkip(zoo: Zoo): void {
  if (zoo.firstPen === 'on') zoo.firstPen = 'skipped';
}
