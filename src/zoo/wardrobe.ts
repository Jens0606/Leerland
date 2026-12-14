// The meerkat guide's wardrobe: hats, glasses, scarves and little charms. A garment is free, unlocked by a trophy of the zoo (trophies.ts,
// goals.ts: the keys are the ones the zoo keeps in `zoo.stickers`) or bought for a few dollars. What the meerkat wears is `zoo.extra.dress`
// (one garment id for each slot, '' for nothing) and what was bought is `zoo.extra.bought`. Data and rules only: the drawing is art/guide-wear.ts.
// This file imports types only, so that extra.ts (the save) can use it.
import type { Zoo } from './types';

export type Slot = 'hat' | 'glasses' | 'scarf' | 'charm';
export const SLOTS: readonly Slot[] = ['hat', 'glasses', 'scarf', 'charm'];

export type Unlock =
  | { kind: 'free' }
  /** a trophy of the zoo (the id of trophies.ts) */
  | { kind: 'trophy'; id: string }
  /** this many trophies that the goals of the child's grade gave */
  | { kind: 'goals'; n: number }
  | { kind: 'price'; dollars: number };

export interface Garment { id: string; slot: Slot; af: string; en: string; unlock: Unlock }

const G = (id: string, slot: Slot, af: string, en: string, unlock: Unlock): Garment => ({ id, slot, af, en, unlock });
const free: Unlock = { kind: 'free' };
const tr = (id: string): Unlock => ({ kind: 'trophy', id });
const buy = (dollars: number): Unlock => ({ kind: 'price', dollars });

export const GARMENTS: readonly Garment[] = [
  G('cap', 'hat', 'Pet', 'Cap', buy(20)),
  G('party', 'hat', 'Partyhoedjie', 'Party hat', buy(30)),
  G('woolly', 'hat', 'Wolmus', 'Woolly hat', buy(25)),
  G('ranger', 'hat', 'Veldhoed', 'Safari hat', tr('first-animal')),
  G('top', 'hat', 'Keil', 'Top hat', tr('first-pen')),
  G('grad', 'hat', 'Gradeerhoed', 'Graduation cap', tr('learned-1000')),
  G('crown', 'hat', 'Kroon', 'Crown', tr('star-5')),
  G('round', 'glasses', 'Ronde bril', 'Round glasses', buy(15)),
  G('sun', 'glasses', 'Sonbril', 'Sunglasses', buy(25)),
  G('star', 'glasses', 'Sterbril', 'Star glasses', tr('star-3')),
  G('red', 'scarf', 'Rooi serp', 'Red scarf', free),
  G('blue', 'scarf', 'Blou serp', 'Blue scarf', buy(10)),
  G('green', 'scarf', 'Groen serp', 'Green scarf', buy(10)),
  G('stripe', 'scarf', 'Gestreepte serp', 'Striped scarf', tr('named')),
  G('rainbow', 'scarf', 'Reënboogserp', 'Rainbow scarf', tr('guests-100')),
  G('gold', 'scarf', 'Goue serp', 'Gold scarf', tr('star-4')),
  G('flower', 'charm', 'Blommetjie', 'Little flower', buy(10)),
  G('bow', 'charm', 'Strikdas', 'Bow tie', buy(15)),
  G('badge', 'charm', 'Veldwagter-kenteken', 'Ranger badge', tr('quiz-5')),
  G('medal', 'charm', 'Medalje', 'Medal', tr('guests-1000')),
  G('goalstar', 'charm', 'Doelwit-ster', 'Goal star', { kind: 'goals', n: 3 }),
];
export const GARMENT = new Map(GARMENTS.map((g) => [g.id, g]));

/** What a new zoo's meerkat wears: its red scarf. */
export const DEFAULT_DRESS: Record<string, string> = { scarf: 'red' };

/** Reads a stored dress: only known garments in their own slot (a missing scarf is the red one, '' is nothing). */
export function mendDress(raw: unknown): Record<string, string> {
  const out: Record<string, string> = {};
  const r = raw && typeof raw === 'object' && !Array.isArray(raw) ? (raw as Record<string, unknown>) : {};
  for (const slot of SLOTS) {
    const v = r[slot];
    if (v === '') out[slot] = '';
    else if (typeof v === 'string' && GARMENT.get(v)?.slot === slot) out[slot] = v;
    else if (slot === 'scarf') out[slot] = 'red';
  }
  return out;
}

const goalTrophies = (zoo: Pick<Zoo, 'stickers'>): number => zoo.stickers.filter((s) => s.startsWith('trophy-goal-')).length;

/** Whether the child has this garment (free, earned or bought). */
export function owns(zoo: Pick<Zoo, 'stickers' | 'extra'>, id: string): boolean {
  const g = GARMENT.get(id);
  if (!g) return false;
  if (zoo.extra.bought.includes(id)) return true;
  switch (g.unlock.kind) {
    case 'free': return true;
    case 'trophy': return zoo.stickers.includes(`trophy-${g.unlock.id}`);
    case 'goals': return goalTrophies(zoo) >= g.unlock.n;
    default: return false;
  }
}

/** How a locked garment can be got: a price, or the trophy that unlocks it (null when it is owned). */
export const howToGet = (zoo: Pick<Zoo, 'stickers' | 'extra'>, id: string): Unlock | null => (owns(zoo, id) ? null : GARMENT.get(id)?.unlock ?? null);

export type WearResult = { ok: true } | { ok: false; why: 'unknown' | 'locked' | 'poor' | 'owned' };

/** Puts a garment on (it must be owned). An empty id takes off whatever is in `slot`. */
export function wear(zoo: Zoo, id: string, slot?: Slot): WearResult {
  if (id === '') {
    if (!slot) return { ok: false, why: 'unknown' };
    zoo.extra.dress[slot] = '';
    return { ok: true };
  }
  const g = GARMENT.get(id);
  if (!g) return { ok: false, why: 'unknown' };
  if (!owns(zoo, id)) return { ok: false, why: 'locked' };
  zoo.extra.dress[g.slot] = id;
  return { ok: true };
}

/** Buys a garment that has a price (dollars leave the zoo; it is kept for good) and puts it on. */
export function buyGarment(zoo: Zoo, id: string): WearResult {
  const g = GARMENT.get(id);
  if (!g) return { ok: false, why: 'unknown' };
  if (owns(zoo, id)) return { ok: false, why: 'owned' };
  if (g.unlock.kind !== 'price') return { ok: false, why: 'locked' };
  if (zoo.dollars < g.unlock.dollars) return { ok: false, why: 'poor' };
  zoo.dollars -= g.unlock.dollars;
  zoo.extra.bought.push(id);
  zoo.extra.dress[g.slot] = id;
  return { ok: true };
}

/** The garment ids the meerkat wears now, for drawing (the art part gets plain ids). */
export const dressOf = (zoo: Pick<Zoo, 'extra'>): Record<string, string> => zoo.extra.dress;
