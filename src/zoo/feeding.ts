// Food troughs and what the animals take from them. A trough holds one food kind that the child chose (a wrong one is refused: see diet.ts),
// the keepers top it up when they feed a pen, and animals that eat what is in it nibble from it now and then and enjoy it (a little more
// happiness). Nothing here can make an animal worse off than having no trough.
import { speciesOf } from './data';
import { eats, isFood, MEAL_FILL, MEAL_FOOD, TASTY_HAPPY, troughAccepts, type FoodKind } from './diet';
import type { Exhibit, Layout } from './layout';
import { animalsIn } from './habitat';
import type { Zoo } from './types';

export const TROUGH = 'food-trough';
/** Game minutes between two nibbles of one animal, and how long a good meal keeps it cheerful. */
export const NIBBLE_EVERY = 120;
export const TASTY_FOR = 360;
/** A keeper comes to fill a trough that is less full than this. */
export const LOW = 40;

const stamp = (zoo: Pick<Zoo, 'day' | 'minute'>): number => zoo.day * 1440 + zoo.minute;
const ate = new WeakMap<Zoo, Map<number, number>>();
const clock = new WeakMap<Zoo, number>();

/** What a trough holds (null when the child never chose a food). */
export function troughState(zoo: Zoo, id: number): { food: FoodKind; fill: number } | null {
  const t = zoo.extra.b3.troughs[String(id)];
  return t && isFood(t.food) ? { food: t.food, fill: t.fill } : null;
}

/** The troughs in an enclosure. */
export const troughsIn = (ex: Pick<Exhibit, 'items'>): Array<{ id: number }> => ex.items.filter((i) => i.kind === TROUGH);

/** Whether an enclosure has a trough that is low and that a keeper should fill (for the keepers' choice of work). */
export function troughLow(zoo: Zoo, ex: Pick<Exhibit, 'items'>): boolean {
  return troughsIn(ex).some((t) => { const s = troughState(zoo, t.id); return s !== null && s.fill < LOW; });
}

export type FillResult = { ok: true; fill: number } | { ok: false; why: 'nothing' | 'food' };

/** The child chooses a food for a trough: filled to the top when at least one animal of the pen eats it (any food when the pen is empty). */
export function fillTrough(zoo: Zoo, L: Layout, itemId: number, food: string): FillResult {
  const it = zoo.items.find((i) => i.id === itemId && i.kind === TROUGH);
  if (!it) return { ok: false, why: 'nothing' };
  const ex = L.exhibits.find((e) => e.items.some((i) => i.id === itemId));
  const ids = ex ? animalsIn(zoo, L, ex).map((a) => a.sp) : [];
  if (!troughAccepts(ids, food)) { zoo.extra.b3.fedWrong++; return { ok: false, why: 'food' }; }
  zoo.extra.b3.troughs[String(itemId)] = { food, fill: 100 };
  zoo.extra.b3.fedRight++;
  return { ok: true, fill: 100 };
}

/** The keeper tops up every trough of a pen that already has a food kind. */
export function refillTroughs(zoo: Zoo, _L: Layout, ex: Exhibit): void {
  for (const t of troughsIn(ex)) {
    const s = zoo.extra.b3.troughs[String(t.id)];
    if (s) s.fill = 100;
  }
}

/** How much more cheerful (in target points) an animal is for a tasty meal it had a short while ago. */
export function dietBonus(zoo: Zoo, animalId: number): number {
  const at = ate.get(zoo)?.get(animalId);
  return at !== undefined && stamp(zoo) - at < TASTY_FOR ? TASTY_HAPPY : 0;
}

/** Animals that eat what a trough holds nibble from it (every couple of seconds of play). */
export function stepTroughs(zoo: Zoo, L: Layout, dt: number): void {
  const left = (clock.get(zoo) ?? 0) + dt;
  if (left < 2) { clock.set(zoo, left); return; }
  clock.set(zoo, 0);
  const b3 = zoo.extra.b3;
  const keys = Object.keys(b3.troughs);
  if (!keys.length) return;
  const now = stamp(zoo);
  let map = ate.get(zoo);
  if (!map) { map = new Map(); ate.set(zoo, map); }
  const alive = new Set<string>();
  for (const ex of L.exhibits) {
    const ts = troughsIn(ex).map((t) => ({ id: t.id, s: b3.troughs[String(t.id)] })).filter((t) => t.s);
    for (const t of ts) alive.add(String(t.id));
    if (!ts.length) continue;
    for (const a of animalsIn(zoo, L, ex)) {
      const sp = speciesOf(a.sp);
      if (!sp) continue;
      const last = map.get(a.id);
      if (last !== undefined && now - last < NIBBLE_EVERY) continue;
      const t = ts.find((x) => x.s.fill > 0 && eats(sp, x.s.food));
      if (!t) continue;
      t.s.fill = Math.max(0, t.s.fill - MEAL_FILL * (0.6 + sp.size * 0.2));
      a.food = Math.min(100, a.food + MEAL_FOOD);
      map.set(a.id, now);
    }
  }
  for (const k of keys) if (!alive.has(k) && !zoo.items.some((i) => String(i.id) === k)) delete b3.troughs[k];
  for (const v of Object.values(b3.troughs)) v.fill = Math.round(v.fill * 10) / 10;
}
