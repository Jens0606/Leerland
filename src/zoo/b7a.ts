// Batch 7a, the one entry the sim calls: XP from what happened, tills pruned, equipment running down, needs coming back, keepers caring by themselves.
// (The sim only calls `stepB7a`, `happyDelta` and the till functions; everything else is called from the screen.)
import type { Analysis } from './sim';
import type { Layout } from './layout';
import type { Zoo } from './types';
import { stepGear } from './b7a-equip';
import { stepAuto, stepNeeds } from './b7a-care';
import { pruneTills } from './b7a-tills';
import { syncXp } from './b7a-xp';
import { stepB7b } from './b7b';

const clock = new WeakMap<Zoo, number>();

/** Called every tick of the sim with the game minutes that passed. The heavier parts run about twice a second of play. */
export function stepB7a(zoo: Zoo, L: Layout, _an: Analysis, dt: number, gm: number): void {
  stepB7b(zoo, dt);
  const acc = (clock.get(zoo) ?? 0) + dt;
  if (acc < 0.5) { clock.set(zoo, acc); return; }
  clock.set(zoo, 0);
  const g = gm * (acc / Math.max(dt, 1e-9));
  stepGear(zoo, L, g);
  stepNeeds(zoo, L, g);
  stepAuto(zoo, L, g);
  pruneTills(zoo);
  syncXp(zoo);
}
