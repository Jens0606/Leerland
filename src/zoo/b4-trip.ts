// School trips, batch 4: the class that comes in the bus wants to see a few kinds of animal, and the teacher has one small zoo question for the child
// (from zooquestions.ts). A right answer earns a bonus from the school; at the end of the trip the class gives its report. The trip itself (the bus, the
// children, the tip) is in events.ts; this only keeps the class's little task. Pure and quiet: it never takes anything away.
import { rt, type B4Ev, type TripTask } from './b4-rt';
import type { Analysis } from './sim';
import type { Zoo } from './types';

/** The bonus the school pays for a right answer, by the number of kinds the class wanted to see. */
export const tripBonus = (need: number): number => 20 + 5 * need;

export const tripTask = (zoo: Zoo): TripTask | null => rt(zoo).trip;

/** How many kinds of animal the class wants to see: three, or fewer when the zoo has fewer, four when it has many. */
export function tripNeed(an: Pick<Analysis, 'byEx'>): number {
  const kinds = new Set<string>();
  for (const list of an.byEx.values()) for (const a of list) kinds.add(a.sp);
  return Math.max(1, Math.min(kinds.size >= 8 ? 4 : 3, kinds.size));
}

/** The bus has come. */
export function tripStart(zoo: Zoo, an: Pick<Analysis, 'byEx'>, kids: number): TripTask {
  const t: TripTask = { need: tripNeed(an), seen: new Set(), asked: false, answered: 'none', bonus: 0, kids };
  rt(zoo).trip = t;
  return t;
}

/** A child of the class has looked at a pen: its kinds of animal count for the class. When there are enough, the teacher has a question. */
export function tripSee(zoo: Zoo, an: Pick<Analysis, 'byEx'>, exId: number): void {
  const t = rt(zoo).trip;
  if (!t) return;
  for (const a of an.byEx.get(exId) ?? []) t.seen.add(a.sp);
  if (!t.asked && t.seen.size >= t.need) {
    t.asked = true;
    rt(zoo).out.push({ type: 'b4', k: 'trip-ask', need: t.need });
  }
}

/** The child answered the teacher's question. A right answer pays the school's bonus; a wrong one is kindly shown and costs nothing. */
export function tripAnswer(zoo: Zoo, right: boolean): number {
  const t = rt(zoo).trip;
  if (!t || t.answered !== 'none') return 0;
  t.answered = right ? 'right' : 'wrong';
  if (!right) return 0;
  t.bonus = tripBonus(t.need);
  zoo.dollars += t.bonus;
  zoo.stats.incomeToday += t.bonus;
  zoo.stats.guestMoney += t.bonus;
  zoo.extra.b4.tripRight++;
  return t.bonus;
}

/** The class goes home: the report says what they saw and how the question went. */
export function tripEnd(zoo: Zoo, happy: boolean, tip: number, kids: number): void {
  const r = rt(zoo);
  const t = r.trip;
  if (!t) return;
  r.trip = null;
  const b = zoo.extra.b4;
  b.reports++;
  b.tripBest = Math.max(b.tripBest, t.seen.size);
  const ev: B4Ev = { type: 'b4', k: 'report', seen: Math.min(t.seen.size, t.need), need: t.need, answered: t.answered, bonus: t.bonus, tip, kids, happy };
  r.out.push(ev);
}
