// The player's XP and zoo level (1 to 60), the table of what opens at which level, the limits on how many animals of one kind and how many shops of one
// kind may be bought, and the level an older zoo starts at. Pure; the numbers are in zoo-config.ts. Nothing here takes anything away from a zoo.
import { ITEM, ITEMS, PLANS, STAFF_TYPES, type Item } from './catalogue';
import { SPECIES, speciesOf } from './data';
import { dayNumber } from './bonus';
import { SHOP_TAGS, ZOO_CONFIG as C } from './zoo-config';
import type { Zoo } from './types';

// ----- the level table -----

/** The XP that level n needs in all. */
export const xpForLevel = (n: number): number => (n <= 1 ? 0 : Math.round(C.levels.base * (Math.min(n, C.levels.max) - 1) ** C.levels.power));
export function levelFromXp(xp: number): number {
  let lvl = 1;
  while (lvl < C.levels.max && xp >= xpForLevel(lvl + 1)) lvl++;
  return lvl;
}
export const playerLevel = (zoo: Pick<Zoo, 'extra'>): number => levelFromXp(zoo.extra.b7a.xp);
export const maxPlayerLevel = (): number => C.levels.max;

/** How far into the level (0 to 1) and the XP still needed for the next (0 at the top). */
export function playerProgress(zoo: Pick<Zoo, 'extra'>): { lvl: number; pct: number; have: number; span: number; left: number } {
  const xp = zoo.extra.b7a.xp;
  const lvl = levelFromXp(xp);
  if (lvl >= C.levels.max) return { lvl, pct: 1, have: 0, span: 0, left: 0 };
  const from = xpForLevel(lvl);
  const to = xpForLevel(lvl + 1);
  return { lvl, pct: Math.max(0, Math.min(1, (xp - from) / (to - from))), have: Math.round(xp - from), span: to - from, left: Math.max(0, Math.ceil(to - xp)) };
}

export const levelDollars = (lvl: number): number => C.levelReward.base + C.levelReward.per * lvl;

// ----- level-ups, kept for the screen -----

export interface LevelUp { level: number; dollars: number; /** ids of the things that open at this level (catalogue ids, species ids) */ opens: string[] }
const pending = new WeakMap<object, LevelUp[]>();
/** What was reached since the screen last asked (and forgets it). */
export const takeLevelUps = (zoo: Zoo): LevelUp[] => { const l = pending.get(zoo) ?? []; pending.delete(zoo); return l; };

/** Adds XP; every level reached pays its dollars and is told to the screen. Returns the levels gained. */
export function giveXp7(zoo: Zoo, n: number): number {
  if (!(n > 0)) return 0;
  const b = zoo.extra.b7a;
  const before = levelFromXp(b.xp);
  b.xp = Math.min(1e9, b.xp + n);
  const after = levelFromXp(b.xp);
  for (let l = Math.max(before, b.lvlSeen) + 1; l <= after; l++) {
    const dollars = levelDollars(l);
    zoo.dollars += dollars;
    const list = pending.get(zoo) ?? [];
    list.push({ level: l, dollars, opens: opensAt(l) });
    pending.set(zoo, list);
  }
  b.lvlSeen = Math.max(b.lvlSeen, after);
  return Math.max(0, after - before);
}

/** XP for hands-on tapping, with a limit for each real day so that it stays a pleasure (kind: 'pet' has its own smaller limit). */
export function giveCareXp(zoo: Zoo, n: number, kind: 'care' | 'pet' = 'care', today = dayNumber(new Date())): number {
  const b = zoo.extra.b7a;
  if (b.day !== today) { b.day = today; b.dayPet = 0; b.dayCare = 0; }
  const room = Math.min(C.xp.careDayCap - b.dayCare, kind === 'pet' ? C.xp.petPerDay - b.dayPet : Infinity);
  const give = Math.max(0, Math.min(n, room));
  if (give <= 0) return 0;
  b.dayCare += give;
  if (kind === 'pet') b.dayPet += give;
  giveXp7(zoo, give);
  return give;
}

/** XP from what the zoo did since last looked at (learning rounds, guests, babies, goals, hand-feeding ...): called from the sim every little while. */
export function syncXp(zoo: Zoo): void {
  const b = zoo.extra.b7a;
  const s = b.seen;
  const d = (now: number, was: number): number => Math.max(0, now - was);
  let xp = 0;
  xp += d(zoo.stats.rounds, s.rounds) * C.xp.learnRound;
  xp += d(zoo.stats.treated, s.treated) * C.xp.treat;
  xp += d(zoo.stats.healed, s.healed) * C.xp.heal;
  xp += d(zoo.extra.b4.litterTapped, s.litter) * C.xp.litter;
  xp += d(zoo.stats.guestsTotal, s.guests) * C.xp.guest;
  xp += d(zoo.stats.babies, s.babies) * C.xp.baby;
  xp += d(zoo.goals.length, s.goals) * C.xp.goal;
  xp += d(zoo.missions.length, s.missions) * C.xp.mission;
  xp += d(zoo.bestStars, s.star) * C.xp.star;
  s.rounds = zoo.stats.rounds; s.treated = zoo.stats.treated; s.healed = zoo.stats.healed; s.litter = zoo.extra.b4.litterTapped; s.guests = zoo.stats.guestsTotal;
  s.babies = zoo.stats.babies; s.goals = zoo.goals.length; s.missions = zoo.missions.length; s.star = zoo.bestStars;
  if (xp > 0) giveXp7(zoo, xp);
}

// ----- what opens at which level -----

const tierOf = (stars: number): readonly [number, number] => C.tiers[Math.max(0, Math.min(C.tiers.length - 1, Math.floor(stars)))];
const tierLevel = (stars: number): number => tierOf(stars)[0];
/** The first level of a star tier and the last one. */
const tierSpan = (stars: number): [number, number] => [tierOf(stars)[0], tierOf(stars)[1]];

interface Entry { id: string; stars: number; price: number; rare: boolean }
let table: Map<string, number> | null = null;
let byLevel: Map<number, string[]> | null = null;

/** Things are spread over their star tier by price (cheap first), a rare animal a little later; stars 0 and 1 all open at level 1. */
function build(): void {
  const all: Entry[] = [];
  for (const s of SPECIES) all.push({ id: s.id, stars: s.stars, price: s.price, rare: s.appeal >= C.rareAppeal });
  for (const i of ITEMS) all.push({ id: i.id, stars: i.stars, price: i.price, rare: false });
  for (const p of PLANS) all.push({ id: `plan-${p.id}`, stars: p.stars, price: 100 * (p.stars + 1), rare: false });
  for (const s of STAFF_TYPES) all.push({ id: `staff-${s.id}`, stars: s.stars, price: s.hire * 4, rare: false });
  table = new Map();
  byLevel = new Map();
  for (let st = 0; st <= 5; st++) {
    const [lo, hi] = tierSpan(st);
    const list = all.filter((e) => e.stars === st).sort((a, b) => a.price - b.price || (a.id < b.id ? -1 : 1));
    list.forEach((e, i) => {
      const span = hi - lo + 1;
      const lvl = Math.min(C.levels.max, lo + Math.min(span - 1, Math.floor((span * i) / Math.max(1, list.length))) + (e.rare && span > 1 ? C.rareDelay : 0));
      table!.set(e.id, Math.min(hi + C.rareDelay, lvl));
    });
  }
  for (const [id, lvl] of table) byLevel.set(lvl, [...(byLevel.get(lvl) ?? []), id]);
}

/** The zoo level at which a thing opens (a catalogue id, a species id, `plan-x`, `staff-x`; paths, fences and ground use the start of their tier). */
export function unlockLevel(id: string, stars: number): number {
  if (!table) build();
  return table!.get(id) ?? tierLevel(stars);
}
/** The ids that open exactly at a level (above 1: level 1 opens the rest). */
export function opensAt(level: number): string[] {
  if (!byLevel) build();
  return level <= 1 ? [] : (byLevel!.get(level) ?? []).filter((id) => !!ITEM.get(id) || !!speciesOf(id));
}
/** Whether the zoo's level is high enough for a thing (the star rating and research are checked elsewhere; this is the second gate). */
export const levelOpen = (zoo: Pick<Zoo, 'extra'>, id: string, stars: number): boolean => playerLevel(zoo) >= unlockLevel(id, stars);

// ----- limits -----

export type Limit = { kind: 'species' | 'shop'; id: string; have: number; limit: number; nextLevel: number };
/** The last limit that stopped something (the screen reads it to say why: shown, not spoken). */
let last: Limit | null = null;
export const lastLimit = (): Limit | null => last;
export const clearLimit = (): void => { last = null; };

/** How many animals of a kind may be bought at this level. */
export function speciesLimitAt(level: number, spId: string): number {
  const sp = speciesOf(spId);
  const L = C.speciesLimit;
  let n = L.base + Math.floor((level - 1) / L.every);
  if (sp && sp.appeal >= C.rareAppeal) n -= L.rareLess;
  return Math.max(L.min, Math.min(L.max, n));
}
export const speciesLimit = (zoo: Pick<Zoo, 'extra'>, spId: string): number => speciesLimitAt(playerLevel(zoo), spId);
/** The level at which the limit of a kind goes up by one. */
export function nextSpeciesLevel(level: number, spId: string): number {
  const now = speciesLimitAt(level, spId);
  for (let l = level + 1; l <= C.levels.max; l++) if (speciesLimitAt(l, spId) > now) return l;
  return 0;
}
/** Whether one more of a kind may not be bought (babies and the animals already owned never count against what was bought). */
export function speciesFull(zoo: Zoo, spId: string): boolean {
  const have = zoo.animals.reduce((n, a) => n + (a.sp === spId && !a.baby ? 1 : 0), 0);
  const limit = speciesLimit(zoo, spId);
  if (have < limit) return false;
  last = { kind: 'species', id: spId, have, limit, nextLevel: nextSpeciesLevel(playerLevel(zoo), spId) };
  return true;
}

export type ShopSize = 'cart' | 'stall' | 'large';
/** The size class of a shop by the tiles it takes (null for anything that is not a shop). */
export function shopSize(def: Pick<Item, 'tag' | 'w' | 'h'>): ShopSize | null {
  if (!SHOP_TAGS.includes(def.tag)) return null;
  const a = def.w * def.h;
  return a <= C.shops.cartTiles ? 'cart' : a <= C.shops.stallTiles ? 'stall' : 'large';
}
export function shopLimitAt(level: number, size: ShopSize): number {
  return Math.min(C.shops.max, C.shops[size] + Math.floor(level / C.shops.every));
}
export const shopLimit = (zoo: Pick<Zoo, 'extra'>, kind: string): number => {
  const d = ITEM.get(kind);
  const s = d && shopSize(d);
  return s ? shopLimitAt(playerLevel(zoo), s) : Infinity;
};
export function nextShopLevel(level: number): number {
  return (Math.floor(level / C.shops.every) + 1) * C.shops.every;
}
/** Whether one more shop of this kind may not be put down (`ignore`: a shop that is being moved does not count). */
export function shopFull(zoo: Zoo, kind: string, ignore = 0): boolean {
  const d = ITEM.get(kind);
  const size = d && shopSize(d);
  if (!d || !size) return false;
  const have = zoo.items.reduce((n, i) => n + (i.kind === kind && i.id !== ignore ? 1 : 0), 0);
  const limit = shopLimitAt(playerLevel(zoo), size);
  if (have < limit) return false;
  last = { kind: 'shop', id: kind, have, limit, nextLevel: limit >= C.shops.max ? 0 : nextShopLevel(playerLevel(zoo)) };
  return true;
}

// ----- older saves -----

/**
 * A zoo from before 7a gets a level from what it already has, once: at least the start of the star tier it reached, then a little for every kind of animal,
 * thing and goal, enough to open everything it already owns, and enough that the most of one kind it owns is within the limit (at most `migrate.max`).
 */
export function mapOldSave(z: Zoo): number {
  const b = z.extra.b7a;
  // (records of animals and things that are gone are let go; what was in the till of a thing that is gone goes to the wallet)
  const ids = new Set(z.animals.map((a) => String(a.id)));
  for (const k of Object.keys(b.an)) if (!ids.has(k)) delete b.an[k];
  const items = new Set(z.items.map((i) => String(i.id)));
  for (const k of Object.keys(b.gear)) if (!items.has(k)) delete b.gear[k];
  for (const k of Object.keys(b.tills)) if (k !== 'gate' && !items.has(k)) { z.dollars = Math.min(1e9, z.dollars + Math.floor(b.tills[k].n)); delete b.tills[k]; }
  if (b.mapped) return levelFromXp(b.xp);
  const kinds = new Set(z.animals.map((a) => a.sp)).size;
  // (the end of the star tier reached: everything the zoo could buy before is still open)
  let lvl = Math.max(1, tierSpan(Math.max(z.bestStars, 1))[1]);
  lvl = Math.max(lvl, Math.round(1 + kinds * C.migrate.perSpecies + z.items.length * C.migrate.perItems + z.goals.length * C.migrate.perGoal));
  for (const a of z.animals) lvl = Math.max(lvl, unlockLevel(a.sp, speciesOf(a.sp)?.stars ?? 0));
  for (const i of z.items) lvl = Math.max(lvl, unlockLevel(i.kind, ITEM.get(i.kind)?.stars ?? 0));
  const most = z.animals.reduce<Record<string, number>>((m, a) => { m[a.sp] = (m[a.sp] ?? 0) + 1; return m; }, {});
  for (const [sp, n] of Object.entries(most)) {
    for (let l = 1; l <= C.levels.max; l++) if (speciesLimitAt(l, sp) >= n) { lvl = Math.max(lvl, l); break; }
  }
  lvl = Math.min(lvl, C.migrate.max);
  b.xp = xpForLevel(lvl);
  b.lvlSeen = lvl;
  b.mapped = true;
  const s = b.seen;
  s.rounds = z.stats.rounds; s.treated = z.stats.treated; s.healed = z.stats.healed; s.litter = z.extra.b4.litterTapped; s.guests = z.stats.guestsTotal;
  s.babies = z.stats.babies; s.goals = z.goals.length; s.missions = z.missions.length; s.star = z.bestStars;
  return lvl;
}
