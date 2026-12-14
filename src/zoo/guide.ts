// The friendly meerkat guide: short hints that depend on the state of the zoo. Pure and quiet: it only chooses what to say.
// The screen shows the hint in a speech bubble and reads it aloud. Rules: at most one hint every two minutes of play (counted in the zoo's
// own time, so a paused zoo or a child who is away gets none), and the same hint is never given twice in a row.
import { speciesOf } from './data';
import { PLAY_OK } from './habitat';
import { ITEM } from './catalogue';
import { openAt, phaseOf, shutAt } from './hours';
import { layoutOf } from './layout';
import { GM_PER_SEC, type Analysis } from './sim';
import { nextGoals } from './goals';
import type { Zoo } from './types';
import type { MK_SAY } from './text-mk';

export type HintId = 'hello' | 'noAnimals' | 'noPath' | 'needHome' | 'noToilet' | 'noFood' | 'sick' | 'hungry' | 'sad' | 'litter' | 'pricey' | 'lowMoney' | 'closing' | 'goals' | 'stars' | 'nothing';
export const HINT_TEXT: Record<HintId, keyof typeof MK_SAY> = {
  hello: 'mkHello', noAnimals: 'mkNoAnimals', noPath: 'mkNoPath', needHome: 'mkNeedHome', noToilet: 'mkNoToilet', noFood: 'mkNoFood', sick: 'mkSick', hungry: 'mkHungry', sad: 'mkSad', litter: 'mkLitter',
  pricey: 'mkPricey', lowMoney: 'mkLowMoney', closing: 'mkClosing', goals: 'mkGoals', stars: 'mkStars', nothing: 'mkNothing',
};
export const HINT_IDS = Object.keys(HINT_TEXT) as HintId[];

/** Zoo time between two hints: two minutes of play at the normal speed (a zoo day is 15 real minutes, so that is about 190 game minutes). */
export const GUIDE_GAP = Math.round(2 * 60 * GM_PER_SEC);
/** The first hint comes after about eight seconds. */
export const GUIDE_FIRST = Math.round(8 * GM_PER_SEC);

export interface GuideState {
  /** the stamp (day * 1440 + minute) of the last hint, and what it was */
  at: number;
  last: HintId | null;
  /** how many hints were given (for the rotation of the general tips) */
  n: number;
}
export const newGuide = (zoo: Zoo): GuideState => ({ at: zoo.day * 1440 + zoo.minute - GUIDE_GAP + GUIDE_FIRST, last: null, n: 0 });

const has = (zoo: Zoo, ...tags: string[]): boolean => zoo.items.some((i) => tags.includes(ITEM.get(i.kind)?.tag ?? ''));

/** Every hint that fits the zoo right now, most important first (the general tips come last). */
export function fitting(zoo: Zoo, an: Analysis, n = 0): HintId[] {
  const out: HintId[] = [];
  const open = phaseOf(zoo) !== 'closed';
  if (!zoo.animals.length) out.push('noAnimals');
  // an enclosure with animals that no path touches: guests walk only on paths, so nobody can see them
  const L = layoutOf(zoo);
  if (L.exhibits.some((e) => an.byEx.get(e.id)?.length && !(L.views.get(e.id)?.length))) out.push('noPath');
  // an animal whose pen still lacks water, a shelter, shade or something to play with (the pen card ticks them off)
  if (zoo.animals.some((a) => { const n = an.needs.get(a.id); return n && (!n.water || !n.shelter || !n.shade || n.enrich < PLAY_OK); })) out.push('needHome');
  if (zoo.animals.length && !has(zoo, 'toilet')) out.push('noToilet');
  if (zoo.animals.length && !has(zoo, 'food', 'snack', 'drink', 'restaurant')) out.push('noFood');
  if (zoo.animals.some((a) => a.ill) && !zoo.staff.some((s) => s.kind === 'vet')) out.push('sick');
  if (zoo.animals.some((a) => a.food < 35)) out.push('hungry');
  if (zoo.animals.some((a) => a.happy < 35 && !a.ill && speciesOf(a.sp))) out.push('sad');
  if (Object.keys(zoo.litter).length >= 8 && !zoo.staff.some((s) => s.kind === 'cleaner')) out.push('litter');
  if (zoo.animals.length && zoo.price > 2 && zoo.price > an.worth * 1.3) out.push('pricey');
  if (zoo.dollars < 60) out.push('lowMoney');
  if (open && phaseOf(zoo) === 'day' && zoo.minute >= shutAt(zoo) - 45 && zoo.minute < shutAt(zoo) && zoo.minute > openAt(zoo)) out.push('closing');
  // when all is well: tips about the goals and the rating, and a nudge to learn
  const general: HintId[] = [];
  if (nextGoals(zoo, an, 1).some((g) => g.have / g.need >= 0.5)) general.push('goals');
  if (zoo.stars < 5) general.push('stars');
  general.push('nothing');
  const k = n % general.length;
  out.push(...general.slice(k), ...general.slice(0, k));
  return out;
}

/** Whether enough zoo time has passed for the next hint (cheap: it looks at the clock only). */
export const hintDue = (zoo: Zoo, st: GuideState): boolean => zoo.day * 1440 + zoo.minute - st.at >= GUIDE_GAP;

/** The hint to give now, or null when it is too soon (or the zoo is paused with nothing new). Updates the state when it gives one. */
export function nextHint(zoo: Zoo, an: Analysis, st: GuideState, force = false): HintId | null {
  const stamp = zoo.day * 1440 + zoo.minute;
  if (!force && !hintDue(zoo, st)) return null;
  const list = fitting(zoo, an, st.n);
  if (st.n === 0 && !st.last) list.unshift('hello');
  const pick = list.find((id) => id !== st.last) ?? null;
  if (!pick) return null;
  st.at = stamp;
  st.last = pick;
  st.n++;
  return pick;
}
