// Batch 6 (shops, the entrance gate, turning and levels). Everything the child can upgrade with dollars goes through the ONE helper here: a level
// from 1 to 5, a cost curve, and what each level does (more income, quicker service, more room, happier guests, nicer to look at). Buildings keep
// their level on the placed thing (`Placed.lv`); the entrance gate's level and look live in `zoo.extra.b6b`. Pure: no canvas, no DOM.
import { ITEM, type Item } from './catalogue';
import { isColdDay, weatherToday } from './climate';
import { seasonOf } from './day';
import type { Zoo } from './types';

export const MAX_LV = 5;
export const clampLv = (n: unknown): number => (typeof n === 'number' && Number.isFinite(n) ? Math.max(1, Math.min(MAX_LV, Math.floor(n))) : 1);
export const levelOf = (it: { lv?: number }): number => clampLv(it.lv ?? 1);

/** A cost curve: the price of going up from level n (index n) as a share of the price of the thing (index 0 is unused). */
export const COST_SHARE: readonly number[] = [0, 0.5, 0.9, 1.5, 2.4];
export const roundCost = (n: number): number => Math.max(40, Math.round(n / 5) * 5);
export const costFrom = (price: number, lv: number, share: readonly number[] = COST_SHARE): number => (lv >= MAX_LV ? 0 : roundCost(price * (share[lv] ?? 0)));

/** What a level does to a building (index = level 1 to 5). */
export interface Boost { fee: number; time: number; spots: number; happy: number; appeal: number; upkeep: number }
const FEE = [1, 1.15, 1.3, 1.5, 1.75];
const TIME = [1, 0.92, 0.85, 0.78, 0.7];
const SPOTS = [0, 0, 1, 1, 2];
const HAPPY = [1, 1.1, 1.2, 1.35, 1.5];
const APPEAL = [0, 0, 1, 1, 2];
const UPKEEP = [1, 1.1, 1.2, 1.35, 1.5];
export const boostOf = (lv: number): Boost => {
  const i = clampLv(lv) - 1;
  return { fee: FEE[i], time: TIME[i], spots: SPOTS[i], happy: HAPPY[i], appeal: APPEAL[i], upkeep: UPKEEP[i] };
};

/** Buildings that can be upgraded here (the animal hospital has its own levels, a den is a pen's furniture). */
const OWN_LEVELS: ReadonlySet<string> = new Set(['conservation-centre', 'shelter-den', 'entrance-gate']);
export const canLevel = (def: Item | undefined): boolean => Boolean(def && def.building && def.cat !== 'habitat' && !OWN_LEVELS.has(def.id));

export type UpWhy = 'max' | 'money' | 'nobody' | 'no';
export const upgradeCost = (it: { kind: string; lv?: number }): number => {
  const def = ITEM.get(it.kind);
  return def ? costFrom(def.price, levelOf(it)) : 0;
};
export function canUpgrade(zoo: Zoo, id: number): UpWhy | null {
  const it = zoo.items.find((o) => o.id === id);
  if (!it) return 'nobody';
  if (!canLevel(ITEM.get(it.kind))) return 'no';
  if (levelOf(it) >= MAX_LV) return 'max';
  return zoo.dollars < upgradeCost(it) ? 'money' : null;
}
export function upgradeItem(zoo: Zoo, id: number): { ok: true; cost: number; lv: number } | { ok: false; why: UpWhy } {
  const why = canUpgrade(zoo, id);
  if (why) return { ok: false, why };
  const it = zoo.items.find((o) => o.id === id)!;
  const cost = upgradeCost(it);
  zoo.dollars -= cost;
  it.lv = levelOf(it) + 1;
  zoo.extra.b6b.ups++;
  zoo.rev++;
  return { ok: true, cost, lv: it.lv };
}
/** What a thing pays and does at its level (the sim reads this). */
export const boostFor = (it: { lv?: number }): Boost => boostOf(levelOf(it));
/** The upkeep of a placed thing for a day (a higher level costs a little more to keep). */
export const upkeepOf = (it: { kind: string; lv?: number }): number => Math.round((ITEM.get(it.kind)?.upkeep ?? 0) * boostOf(levelOf(it)).upkeep);

// ----- weather and the food shops -----

const COOL = new Set(['shop-slushy', 'shop-icecream', 'shop-juice', 'stall-icecream', 'stall-drinks', 'shop-candyfloss']);
const WARM = new Set(['shop-hotdrinks', 'shop-waffle', 'shop-pretzel', 'shop-hotdog', 'stall-pancakes']);
export type Heat = 'hot' | 'mild' | 'cold';
/** Hot: a sunny summer day. Cold: snow, rain or any winter day. Anything else is mild. */
export function heatOf(zoo: Pick<Zoo, 'seed' | 'day'>): Heat {
  const w = weatherToday(zoo);
  if (isColdDay(zoo) || w === 'rain') return 'cold';
  return w === 'sun' && seasonOf(zoo.day) === 1 ? 'hot' : 'mild';
}
/** How much a shop sells on today's weather: ice cream and slushies up to a quarter more on a hot day, hot drinks and waffles on a cold or rainy day (a little less the other way). */
export function weatherMult(zoo: Pick<Zoo, 'seed' | 'day'>, kind: string): number {
  const h = heatOf(zoo);
  if (COOL.has(kind)) return h === 'hot' ? 1.25 : h === 'cold' ? 0.85 : 1;
  if (WARM.has(kind)) return h === 'cold' ? 1.25 : h === 'hot' ? 0.88 : 1;
  return 1;
}
/** A guest walks a few tiles further for a shop that suits the weather. */
export const weatherPull = (zoo: Pick<Zoo, 'seed' | 'day'>, kind: string): number => (weatherMult(zoo, kind) - 1) * 16;

// ----- the entrance gate -----

export const GATE_COST: readonly number[] = [0, 200, 700, 2000, 5000];
export const GATE_ATTRACT = 0.02;
export interface Palette { id: string; af: string; en: string; board: string; edge: string; wood: string; roof: string; wall: string; flags: [string, string]; metal: string }
export const PALETTES: readonly Palette[] = [
  { id: 'timber', af: 'Hout', en: 'Timber', board: '#3aa850', edge: '#2a7a3a', wood: '#a8784a', roof: '#c8503a', wall: '#f4e2b8', flags: ['#e8442a', '#3a78d8'], metal: '#8a6a3a' },
  { id: 'sunny', af: 'Sonskyn', en: 'Sunny', board: '#f0a82a', edge: '#b8741a', wood: '#c8944a', roof: '#e8742a', wall: '#fbeab0', flags: ['#f2c22a', '#e8442a'], metal: '#b8841a' },
  { id: 'berry', af: 'Bessie', en: 'Berry', board: '#a84ac8', edge: '#6a2a8a', wood: '#8a5a7a', roof: '#c8428a', wall: '#f8e0f0', flags: ['#e86aa8', '#9a4ac8'], metal: '#8a4a8a' },
  { id: 'ocean', af: 'Oseaan', en: 'Ocean', board: '#2a88d8', edge: '#1a5a9a', wood: '#7a9ab0', roof: '#2a9aa8', wall: '#dcf0f8', flags: ['#3a78d8', '#2aa8a0'], metal: '#5a7a90' },
  { id: 'forest', af: 'Woud', en: 'Forest', board: '#2a6a3a', edge: '#173f22', wood: '#6a4a2a', roof: '#3a7a3a', wall: '#d8e8c0', flags: ['#3aa850', '#f2c22a'], metal: '#5a4a2a' },
  { id: 'candy', af: 'Lekkergoed', en: 'Candy', board: '#f070b8', edge: '#b83a88', wood: '#e8a8c8', roof: '#58c8b0', wall: '#fff0f6', flags: ['#f070b8', '#58c8b0'], metal: '#c8789a' },
  { id: 'royal', af: 'Koninklik', en: 'Royal', board: '#2a3a8a', edge: '#161f52', wood: '#7a6a8a', roof: '#3a3a9a', wall: '#e8e4f4', flags: ['#f2c22a', '#2a3a8a'], metal: '#d8a82a' },
  { id: 'cream', af: 'Room', en: 'Cream', board: '#d8443a', edge: '#8a2a22', wood: '#e8d8b8', roof: '#8a3a2a', wall: '#fff8e8', flags: ['#d8443a', '#f6f0e0'], metal: '#b89a6a' },
];
export const PALETTE = new Map(PALETTES.map((p) => [p.id, p]));
export const GATE_NAMES: ReadonlyArray<{ af: string; en: string }> = [
  { af: 'Houtboog', en: 'Wooden arch' }, { af: 'Geverfde boog', en: 'Painted arch' }, { af: 'Klipspoort', en: 'Stone gateway' }, { af: 'Groot hek', en: 'Grand gate' }, { af: 'Goue hek', en: 'Golden gate' },
];

export interface B6B {
  /** the entrance gate: its level (1 to 5), its palette (an id of PALETTES, or 'theme' for the colours of the zoo's theme and logo) and the name on the sign */
  gate: { lv: number; pal: string; sign: boolean };
  /** upgrades bought in all (a counter, for goals and tests) */
  ups: number;
}
export const newB6B = (): B6B => ({ gate: { lv: 1, pal: 'theme', sign: true }, ups: 0 });
export function mendB6B(raw: unknown): B6B {
  const b = newB6B();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return b;
  const r = raw as Partial<B6B>;
  const g = r.gate && typeof r.gate === 'object' ? r.gate : undefined;
  if (g) {
    b.gate.lv = clampLv(g.lv);
    b.gate.pal = typeof g.pal === 'string' && (g.pal === 'theme' || PALETTE.has(g.pal)) ? g.pal : 'theme';
    b.gate.sign = g.sign !== false;
  }
  b.ups = typeof r.ups === 'number' && Number.isFinite(r.ups) ? Math.max(0, Math.min(99999, Math.floor(r.ups))) : 0;
  return b;
}
export const gateLevel = (zoo: Pick<Zoo, 'extra'>): number => clampLv(zoo.extra.b6b.gate.lv);
/** Guests come a little more often to a prettier gate (2 % a level, 8 % at the top). */
export const gateAttract = (zoo: Pick<Zoo, 'extra'>): number => 1 + GATE_ATTRACT * (gateLevel(zoo) - 1);
export const gateCost = (zoo: Pick<Zoo, 'extra'>): number => GATE_COST[gateLevel(zoo)] ?? 0;
export function upgradeGate(zoo: Zoo): { ok: true; cost: number; lv: number } | { ok: false; why: 'max' | 'money' } {
  const lv = gateLevel(zoo);
  if (lv >= MAX_LV) return { ok: false, why: 'max' };
  const cost = gateCost(zoo);
  if (zoo.dollars < cost) return { ok: false, why: 'money' };
  zoo.dollars -= cost;
  zoo.extra.b6b.gate.lv = lv + 1;
  zoo.extra.b6b.ups++;
  return { ok: true, cost, lv: lv + 1 };
}
export function setGatePalette(zoo: Zoo, id: string): boolean {
  if (id !== 'theme' && !PALETTE.has(id)) return false;
  if (zoo.extra.b6b.gate.pal === id) return false;
  zoo.extra.b6b.gate.pal = id;
  return true;
}
export function setGateSign(zoo: Zoo, on: boolean): void { zoo.extra.b6b.gate.sign = on; }
