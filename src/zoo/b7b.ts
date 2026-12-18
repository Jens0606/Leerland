// Batch 7b, the one entry the sim calls (through stepB7a): keeps the family book up to date, tells the picture code which animals wear a rare colour, and
// gives every old animal a record when it is first seen. Cheap: runs every few seconds of play.
import { famOf, pruneFam } from './b7b-breed';
import { registerVariants } from './b7b-tint';
import type { Zoo } from './types';

const clock = new WeakMap<Zoo, number>();

/** Called from the sim with the seconds that passed. */
export function stepB7b(zoo: Zoo, dt: number): void {
  const acc = (clock.get(zoo) ?? 99) + dt;
  if (acc < 3) { clock.set(zoo, acc); return; }
  clock.set(zoo, 0);
  syncB7b(zoo);
}

/** Brings the family book and the rare-colour list in step with the animals now (also called by the screen and the tests). */
export function syncB7b(zoo: Zoo): void {
  const list: Array<{ id: number; sp: string; v: string }> = [];
  for (const a of zoo.animals) {
    const r = famOf(zoo, a);
    list.push({ id: a.id, sp: a.sp, v: r.v });
  }
  pruneFam(zoo);
  registerVariants(list);
}
