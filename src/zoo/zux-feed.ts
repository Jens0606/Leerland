// What an animal eats and how the child gives it: the food card of an animal (zoo ux). The existing feeding system does the work: the diet of the kind
// (diet.ts), the food troughs of the pen and what is in them (feeding.ts), and the treat (feed.ts). Nothing is new here except putting them together:
// for each food the animal eats, is it in the pen's trough, and what happens when the child picks it. Pure (no screen).
import { eatsSentence } from './eatsay';
import { FOODS, foodsOf, type FoodKind } from './diet';
import { fillTrough, troughState, troughsIn, LOW } from './feeding';
import { treatAnimal, treatState } from './feed';
import { animalsIn } from './habitat';
import { layoutOf, type Layout } from './layout';
import { speciesOf } from './data';
import type { Zoo, ZooAnimal } from './types';
import type { Lang } from '../i18n';

export interface FoodRow {
  food: FoodKind;
  /** how full the pen's trough is with this food now (0 when it holds something else or nothing) */
  inTrough: number;
}
export interface FeedInfo {
  sentence: string;
  /** the foods the animal eats, as picture buttons */
  foods: FoodRow[];
  /** the animal's own hunger: `hungry` below 40, `full` from 80 */
  hunger: 'hungry' | 'ok' | 'full';
  troughs: number;
  /** the ids of the pen's troughs and what each holds */
  state: Array<{ id: number; food: FoodKind | null; fill: number }>;
  /** whether a treat can be given now (the keepers' own feeding is not touched) */
  treatLeft: number;
}

export const hungerOf = (a: Pick<ZooAnimal, 'food'>): FeedInfo['hunger'] => (a.food < LOW ? 'hungry' : a.food >= 80 ? 'full' : 'ok');

/** The pen an animal is in (undefined when it is loose). */
export function penOf(zoo: Zoo, L: Layout, a: ZooAnimal): number | undefined {
  return L.exhibits.find((e) => animalsIn(zoo, L, e).some((x) => x.id === a.id))?.id;
}

export function feedInfo(zoo: Zoo, a: ZooAnimal, lang: Lang, L: Layout = layoutOf(zoo)): FeedInfo | null {
  const sp = speciesOf(a.sp);
  if (!sp) return null;
  const exId = penOf(zoo, L, a);
  const ex = exId === undefined ? undefined : L.exhibits[exId];
  const ts = ex ? troughsIn(ex).map((t) => { const s = troughState(zoo, t.id); return { id: t.id, food: s?.food ?? null, fill: s?.fill ?? 0 }; }) : [];
  const foods = foodsOf(sp).map((food): FoodRow => ({ food, inTrough: Math.max(0, ...ts.filter((t) => t.food === food).map((t) => Math.round(t.fill))) }));
  return { sentence: eatsSentence(sp, lang), foods, hunger: hungerOf(a), troughs: ts.length, state: ts, treatLeft: treatState(zoo, a.id).left };
}

export type GiveResult =
  | { ok: true; how: 'trough'; troughs: number }
  | { ok: true; how: 'treat'; happy: number }
  | { ok: false; why: 'food' | 'nothing' | 'wait' | 'enough' };

/** The child picks a food for an animal: with a trough in the pen every trough is filled with it (the animals nibble from it, see feeding.ts); with no trough the animal is given it by hand as a treat. */
export function giveFood(zoo: Zoo, a: ZooAnimal, food: FoodKind, L: Layout = layoutOf(zoo)): GiveResult {
  const sp = speciesOf(a.sp);
  if (!sp || !(FOODS as readonly string[]).includes(food) || !foodsOf(sp).includes(food)) return { ok: false, why: 'food' };
  const exId = penOf(zoo, L, a);
  const ex = exId === undefined ? undefined : L.exhibits[exId];
  const ts = ex ? troughsIn(ex) : [];
  if (ts.length) {
    let n = 0;
    for (const t of ts) if (fillTrough(zoo, L, t.id, food).ok) n++;
    return n ? { ok: true, how: 'trough', troughs: n } : { ok: false, why: 'food' };
  }
  const r = treatAnimal(zoo, a.id);
  return r.ok ? { ok: true, how: 'treat', happy: r.happy } : { ok: false, why: r.why };
}
