// The Learning Bonus Day: a free little reward for learning. When the child has finished the daily challenge, or three
// activities, on one real day, the zoo gets an extra wave of happy guests the next time it is open that day (once per real day).
// Pure: the real day is given as a number (year*10000 + month*100 + day), so tests can choose it.
import type { ZooExtra } from './extra';

/** Activities on one real day that earn the bonus day (the daily challenge counts as all three). */
export const LEARN_NEED = 3;
/** Extra guests on a bonus day, what each pays at the gate at most, and the tip of a happy one. Small: learning stays the main income. */
export const BONUS_GUESTS = 20;
export const BONUS_FEE_CAP = 4;
export const BONUS_TIP = 1;

export const dayNumber = (d: Date): number => d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();

/** One finished activity (or the daily challenge) on the real day `today`. Returns the count for today. */
export function noteLearning(x: Pick<ZooExtra, 'learnKey' | 'learnN'>, today: number, daily = false): number {
  if (x.learnKey !== today) { x.learnKey = today; x.learnN = 0; }
  x.learnN = daily ? Math.max(x.learnN + 1, LEARN_NEED) : x.learnN + 1;
  return x.learnN;
}

/** Whether today's bonus day is earned and has not been taken yet. */
export function bonusPending(x: Pick<ZooExtra, 'learnKey' | 'learnN' | 'bonusKey'>, today: number): boolean {
  return x.learnKey === today && x.learnN >= LEARN_NEED && x.bonusKey !== today;
}
