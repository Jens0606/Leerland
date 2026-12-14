// A treat for one animal: the child taps an animal's card and gives it a snack. The keepers feed the animals by
// themselves; a treat is only an extra that cheers the animal up. A short wait between treats and a small limit
// for each animal each day, so that tapping cannot make every animal perfectly happy.
import { speciesOf } from './data';
import type { Zoo } from './types';

/** Game minutes to wait between two treats for the same animal (about 10 seconds of real time). */
export const TREAT_WAIT = 15;
/** Treats an animal can enjoy in a game day. */
export const TREATS_PER_DAY = 3;
/** What a treat gives: happiness and a bit of food. */
export const TREAT_HAPPY = 8;
export const TREAT_FOOD = 30;

export type TreatResult =
  | { ok: true; happy: number; left: number }
  | { ok: false; why: 'nothing' | 'wait' | 'enough'; /** game minutes still to wait */ wait?: number };

const stamp = (zoo: Pick<Zoo, 'day' | 'minute'>): number => zoo.day * 1440 + zoo.minute;

/** What is left for an animal today: treats, and minutes to wait. */
export function treatState(zoo: Zoo, id: number): { left: number; wait: number } {
  const t = zoo.treats[String(id)];
  const today = t && t.day === zoo.day ? t.n : 0;
  const wait = t ? Math.max(0, Math.ceil(TREAT_WAIT - (stamp(zoo) - t.at))) : 0;
  return { left: Math.max(0, TREATS_PER_DAY - today), wait };
}

/** Gives an animal a treat: a little food and a happiness bonus (capped each day, with a wait between). */
export function treatAnimal(zoo: Zoo, id: number): TreatResult {
  const a = zoo.animals.find((x) => x.id === id);
  if (!a || !speciesOf(a.sp)) return { ok: false, why: 'nothing' };
  const s = treatState(zoo, id);
  if (s.left <= 0) return { ok: false, why: 'enough' };
  if (s.wait > 0) return { ok: false, why: 'wait', wait: s.wait };
  const t = zoo.treats[String(id)];
  zoo.treats[String(id)] = { day: zoo.day, n: (t && t.day === zoo.day ? t.n : 0) + 1, at: stamp(zoo) };
  const before = a.happy;
  a.food = Math.min(100, a.food + TREAT_FOOD);
  a.happy = Math.min(100, a.happy + TREAT_HAPPY);
  zoo.stats.animalsFed++;
  zoo.stats.treated++;
  return { ok: true, happy: Math.round(a.happy - before), left: s.left - 1 };
}
