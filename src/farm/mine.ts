// The rules of the mine (the data and the design note are in mine-data.ts).
// Nothing here draws anything; the view only asks and shows. Every action that
// costs building points returns how many, and the caller takes them off the
// child's wallet (the same way the farm's shop does), so a rule never needs
// the wallet itself.
import { count, farmLevel, growScale, has, matCount, paceOf, storeRoom, type Farm } from './logic';
import {
  BOOK_REWARD, DEPOTS, DEPTHS, FARM_MATS, FURNACES, GEARS, LUCKY_DIGS, MARKET_DAILY, MAX_BATCH, MAX_DEPTH, PAGES, SAFE_DAYS, SEEDS, SMELTS, STUFF, STUFF_BY, TIERS, WONDERS, WONDER_BY,
  newMine, type Depth, type Items, type Mine, type Smelt,
} from './mine-data';

export { newMine };

/** The mine is opened from this farm level on. */
export const MINE_LEVEL = 4;
/** Miners that can work at one depth. */
export const CREW_CAP = 4;
/** Digging is only counted for this long between two looks: a whole working day. */
export const AWAY_MAX = 10 * 3600;

/** The mine of a farm (made empty when there is none yet). */
export function mineOf(farm: Farm): Mine {
  if (!farm.mine) farm.mine = newMine();
  return farm.mine;
}

export const mineOpen = (farm: Farm): boolean => (farm.mine?.depth ?? 0) >= 1;
export const mineUnlocked = (farm: Farm): boolean => farmLevel(farm) >= MINE_LEVEL;

// ----- what is kept -----

export const room = (mine: Mine): number => DEPOTS[mine.depot].room;

/** How much there is of something: the farm's store for wood, stone, planks and bricks, the mine's for the rest. */
export function amount(farm: Farm, id: string): number {
  return FARM_MATS.has(id) ? matCount(farm, id) : farm.mine?.stock[id] ?? 0;
}

/** Puts finds in the store, as many as fit. Returns how many were kept. */
export function give(farm: Farm, id: string, n: number): number {
  if (!(n > 0)) return 0;
  if (FARM_MATS.has(id)) {
    const add = Math.min(n, Math.max(0, storeRoom(farm) - matCount(farm, id)));
    if (add > 0) farm.mats[id] = matCount(farm, id) + add;
    return add;
  }
  const mine = mineOf(farm);
  const add = Math.min(n, Math.max(0, room(mine) - (mine.stock[id] ?? 0)));
  if (add > 0) mine.stock[id] = (mine.stock[id] ?? 0) + add;
  return add;
}

export function lackingItems(farm: Farm, cost: Items): Array<[string, number]> {
  return Object.entries(cost).filter(([id, n]) => amount(farm, id) < n).map(([id, n]) => [id, n - amount(farm, id)] as [string, number]);
}

export function takeItems(farm: Farm, cost: Items): void {
  for (const [id, n] of Object.entries(cost)) {
    if (FARM_MATS.has(id)) farm.mats[id] = matCount(farm, id) - n;
    else mineOf(farm).stock[id] = (farm.mine?.stock[id] ?? 0) - n;
  }
  const s = mineOf(farm).stock;
  for (const k of Object.keys(s)) if (s[k] <= 0) delete s[k];
}

export type Check = 'ok' | 'stars' | 'items' | 'level' | 'have' | 'locked' | 'top' | 'full' | 'none';

/** The common test of a thing that costs points and things. */
function afford(farm: Farm, points: number, stars: number, cost: Items): Check {
  if (points < stars) return 'stars';
  return lackingItems(farm, cost).length ? 'items' : 'ok';
}

/** Spends the things and gives the farm a few points for it. Returns the building points to take off. */
function spendOn(farm: Farm, stars: number, cost: Items, xp: number): number {
  takeItems(farm, cost);
  farm.xp += xp;
  return stars;
}

// ----- building the mine, and going deeper -----

export type Spent = { ok: true; stars: number } | { ok: false; why: Check };

/** Builds the mine (depth 1) or opens the next depth. */
export function deepen(farm: Farm, points: number): Spent {
  const mine = mineOf(farm);
  if (!mineUnlocked(farm)) return { ok: false, why: 'level' };
  if (mine.depth >= MAX_DEPTH) return { ok: false, why: 'top' };
  const next = DEPTHS[mine.depth];
  // the shaft is dug with the pickaxe the depth needs
  if (mine.depth >= 1 && mine.pick < next.tier) return { ok: false, why: 'locked' };
  const why = afford(farm, points, next.stars, next.cost);
  if (why !== 'ok') return { ok: false, why };
  const stars = spendOn(farm, next.stars, next.cost, 6 + 3 * next.n);
  mine.depth++;
  if (mine.last === 0) mine.last = Date.now();
  return { ok: true, stars };
}

export const nextDepth = (farm: Farm): Depth | null => DEPTHS[farm.mine?.depth ?? 0] ?? null;

// ----- pickaxes, gear, store, furnace -----

export function makePick(farm: Farm, points: number): Spent {
  const mine = mineOf(farm);
  const next = TIERS[mine.pick + 1];
  if (!mineOpen(farm)) return { ok: false, why: 'locked' };
  if (!next) return { ok: false, why: 'top' };
  const why = afford(farm, points, next.stars, next.cost);
  if (why !== 'ok') return { ok: false, why };
  const stars = spendOn(farm, next.stars, next.cost, 5 + 2 * next.n);
  mine.pick++;
  return { ok: true, stars };
}

export function makeGear(farm: Farm, points: number): Spent {
  const mine = mineOf(farm);
  const next = GEARS[mine.gear];
  if (!mineOpen(farm)) return { ok: false, why: 'locked' };
  if (!next) return { ok: false, why: 'top' };
  const why = afford(farm, points, next.stars, next.cost);
  if (why !== 'ok') return { ok: false, why };
  const stars = spendOn(farm, next.stars, next.cost, 6 + 2 * next.n);
  mine.gear++;
  return { ok: true, stars };
}

export function makeDepot(farm: Farm, points: number): Spent {
  const mine = mineOf(farm);
  const next = DEPOTS[mine.depot + 1];
  if (!mineOpen(farm)) return { ok: false, why: 'locked' };
  if (!next) return { ok: false, why: 'top' };
  const why = afford(farm, points, next.stars, next.cost);
  if (why !== 'ok') return { ok: false, why };
  const stars = spendOn(farm, next.stars, next.cost, 4 + 2 * (mine.depot + 1));
  mine.depot++;
  return { ok: true, stars };
}

export function makeFurnace(farm: Farm, points: number): Spent {
  const mine = mineOf(farm);
  const next = FURNACES[mine.furnace + 1];
  if (!mineOpen(farm)) return { ok: false, why: 'locked' };
  if (!next) return { ok: false, why: 'top' };
  const why = afford(farm, points, next.stars, next.cost);
  if (why !== 'ok') return { ok: false, why };
  const stars = spendOn(farm, next.stars, next.cost, 5 + 2 * (mine.furnace + 1));
  mine.furnace++;
  return { ok: true, stars };
}

/** A lamp or a beam: small things made again and again. */
export const SMALL: Record<string, { needs: Items; n: number }> = {
  lamp: { needs: { coal: 3, wood: 1 }, n: 1 },
  beam: { needs: { plank: 3, stone: 2 }, n: 1 },
};

export function makeSmall(farm: Farm, id: 'lamp' | 'beam', times = 1): Check {
  const r = SMALL[id];
  if (!mineOpen(farm)) return 'locked';
  const need: Items = Object.fromEntries(Object.entries(r.needs).map(([k, n]) => [k, n * times]));
  if (lackingItems(farm, need).length) return 'items';
  if ((farm.mine?.stock[id] ?? 0) >= room(farm.mine!)) return 'full';
  takeItems(farm, need);
  give(farm, id, r.n * times);
  return 'ok';
}

/** Things for the farm: they go to the shed, and the shop's "put away" list puts them down. */
export function makeWonder(farm: Farm, points: number, id: string): Spent {
  const w = WONDER_BY.get(id);
  if (!w || w.reward) return { ok: false, why: 'none' };
  if (!mineOpen(farm)) return { ok: false, why: 'locked' };
  if (w.single && count(farm, id) > 0) return { ok: false, why: 'have' };
  const why = afford(farm, points, w.stars, w.cost);
  if (why !== 'ok') return { ok: false, why };
  const stars = spendOn(farm, w.stars, w.cost, 8);
  farm.shed[id] = (farm.shed[id] ?? 0) + 1;
  return { ok: true, stars };
}

// ----- the little sums (optional, for a bonus) -----

export interface Puzzle {
  kind: 'sum' | 'metres';
  /** the numbers shown and said, in order */
  parts: number[];
  answer: number;
  choices: number[];
}

/** A small sum made of the cost of the thing being made: "3 + 2 = ?"; or a measure: "a beam is 3 m: how long are 2 beams?". */
export function makePuzzle(cost: Items, rnd: () => number): Puzzle {
  const amounts = Object.values(cost).filter((n) => n > 0);
  const base = amounts.length >= 2 ? amounts.slice(0, 2) : [amounts[0] ?? 2, 1 + Math.floor(rnd() * 3)];
  const small = base.map((n) => Math.min(n, 9));
  const kind: Puzzle['kind'] = rnd() < 0.5 ? 'sum' : 'metres';
  const parts = kind === 'sum' ? small : [2 + Math.floor(rnd() * 3), 2 + Math.floor(rnd() * 3)];
  const answer = kind === 'sum' ? parts[0] + parts[1] : parts[0] * parts[1];
  const wrong = new Set<number>();
  while (wrong.size < 2) {
    const w = Math.max(1, answer + (Math.floor(rnd() * 5) - 2));
    if (w !== answer) wrong.add(w);
  }
  const choices = [answer, ...wrong].sort((a, b) => a - b);
  return { kind, parts, answer, choices };
}

/** A right answer: a few farm points, and one more ingot when smelting. The caller says so with `bonus` on the action. */
export function rewardSum(farm: Farm): number {
  mineOf(farm).sums++;
  farm.xp += 2;
  return 2;
}

// ----- digging -----

/** The scale of time (tests make it faster; see the farm's growing time). */
const scale = (): number => growScale();

/** A number from 0 to 1 that depends only on the farm and on how many finds there have been. */
export function luck(seed: number, n: number, salt = 0): number {
  let a = (seed ^ Math.imul(n + 1, 0x9e3779b1) ^ Math.imul(salt + 1, 0x85ebca6b)) >>> 0;
  a = Math.imul(a ^ (a >>> 15), a | 1);
  a ^= a + Math.imul(a ^ (a >>> 7), a | 61);
  return ((a ^ (a >>> 14)) >>> 0) / 4294967296;
}

/** One find from the table of a depth. `r` and `r2` are numbers from 0 to 1. */
export function roll(d: Depth, r: number, r2: number): string {
  const total = d.loot.reduce((s, [, w]) => s + w, 0);
  let x = r * total;
  let id = d.loot[d.loot.length - 1][0];
  for (const [what, w] of d.loot) {
    if (x < w) {
      id = what;
      break;
    }
    x -= w;
  }
  if (id === 'fossil' || id === 'bone') {
    const kinds = STUFF.filter((s) => s.kind === id);
    return kinds[Math.min(kinds.length - 1, Math.floor(r2 * kinds.length))].id;
  }
  return id;
}

/** How fast a miner digs: its own pace, the gear, and a pickaxe better than the depth needs. */
export function digPace(farm: Farm, workerId: number, depth: number): number {
  const mine = mineOf(farm);
  const w = farm.workers.find((q) => q.id === workerId);
  if (!w) return 0;
  const gear = mine.gear ? GEARS[mine.gear - 1].pace : 1;
  const surplus = Math.max(0, mine.pick - DEPTHS[depth - 1].tier);
  return paceOf(w) * gear * (1 + 0.06 * surplus);
}

/** Seconds that one dig takes for a miner of this pace at this depth. */
export const digSeconds = (depth: number, pace: number): number => (DEPTHS[depth - 1].secs * scale()) / pace;

export const dayKey = (now: number): string => {
  const d = new Date(now);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export interface Report {
  /** finds, by what: all of them, also those that did not fit */
  finds: Items;
  /** finds that did not fit in the store (they are in the book all the same) */
  full: string[];
  digs: number;
  /** a new day began: the lucky vein, and perhaps a chest */
  newDay: boolean;
  chest: { days: number; stars: number; items: Items } | null;
  /** a find the book had not seen before */
  fresh: string[];
}

const emptyReport = (): Report => ({ finds: {}, full: [], digs: 0, newDay: false, chest: null, fresh: [] });

/** A new day: the next digs give double, and the days come to a chest now and then. */
export function newDay(farm: Farm, now: number, report = emptyReport()): Report {
  const mine = mineOf(farm);
  const day = dayKey(now);
  if (mine.day === day) return report;
  mine.day = day;
  mine.visits++;
  mine.lucky = LUCKY_DIGS;
  report.newDay = true;
  const chest = SAFE_DAYS.find((c) => c.days === mine.visits && !mine.claimed.includes(`days:${c.days}`));
  if (chest) {
    mine.claimed.push(`days:${chest.days}`);
    for (const [id, n] of Object.entries(chest.items)) give(farm, id, n);
    report.chest = chest;
  }
  return report;
}

/**
 * Counts the digging of the miners down below, since the last time it was counted, up to a day's work at most
 * (so that it is the same whether the app was closed or open). Nothing is lost and nothing breaks.
 */
export function settle(farm: Farm, now: number): Report {
  const mine = mineOf(farm);
  const report = emptyReport();
  if (!mineOpen(farm)) {
    mine.last = now;
    return report;
  }
  if (mine.last === 0 || mine.last > now) mine.last = now;
  const elapsed = Math.min(AWAY_MAX, Math.max(0, (now - mine.last) / 1000));
  // the time is counted from the last look, even when more than a day's work lies between
  mine.last = now;
  newDay(farm, now, report);
  const ids = Object.keys(mine.crew).map(Number).sort((a, b) => a - b);
  for (const id of ids) {
    const depth = mine.crew[id];
    const pace = digPace(farm, id, depth);
    if (!pace || !DEPTHS[depth - 1]) continue;
    const d = DEPTHS[depth - 1];
    // a pickaxe that is not good enough for the depth: the miner waits (this cannot happen unless the pickaxe is changed)
    if (mine.pick < d.tier) continue;
    const secs = Math.max(0.05, digSeconds(depth, pace));
    let acc = (mine.acc[id] ?? 0) + elapsed;
    let n = 0;
    while (acc >= secs && n < 5000) {
      acc -= secs;
      n++;
      dig(farm, d, report);
    }
    mine.acc[id] = acc;
  }
  return report;
}

/** One find: the luck is drawn from the farm's seed and the number of finds so far. */
function dig(farm: Farm, d: Depth, report: Report): void {
  const mine = mineOf(farm);
  const k = mine.digs++;
  const id = roll(d, luck(farm.seed, k, 1), luck(farm.seed, k, 2));
  let n = id === 'stone' ? 1 + Math.floor(luck(farm.seed, k, 3) * 2) : 1;
  // a better pickaxe, and better gear, sometimes bring one more
  if (luck(farm.seed, k, 4) < Math.min(0.5, 0.08 * Math.max(0, mine.pick - d.tier) + 0.05 * mine.gear)) n++;
  if (mine.lucky > 0) {
    mine.lucky--;
    n *= 2;
  }
  report.digs++;
  report.finds[id] = (report.finds[id] ?? 0) + n;
  if (!mine.found[id]) report.fresh.push(id);
  mine.found[id] = (mine.found[id] ?? 0) + n;
  const kept = give(farm, id, n);
  // (the farm's own store of stone is small and always near full: that is not worth a message)
  if (kept < n && !FARM_MATS.has(id) && !report.full.includes(id)) report.full.push(id);
}

// ----- sending miners down -----

/** The farm's miners that are not at work in the mine. */
export const idleMiners = (farm: Farm) => farm.workers.filter((w) => w.job === 'miner' && !(farm.mine?.crew[w.id]));
export const crewAt = (farm: Farm, depth: number): number[] => Object.entries(farm.mine?.crew ?? {}).filter(([id, d]) => d === depth && farm.workers.some((w) => w.id === Number(id))).map(([id]) => Number(id));

export function canSend(farm: Farm, depth: number): Check {
  const mine = mineOf(farm);
  if (depth < 1 || depth > mine.depth) return 'locked';
  if (mine.pick < DEPTHS[depth - 1].tier) return 'locked';
  if (crewAt(farm, depth).length >= CREW_CAP) return 'full';
  return idleMiners(farm).length ? 'ok' : 'none';
}

export function send(farm: Farm, depth: number, now: number): number | null {
  if (canSend(farm, depth) !== 'ok') return null;
  settle(farm, now);
  const w = idleMiners(farm)[0];
  mineOf(farm).crew[w.id] = depth;
  mineOf(farm).acc[w.id] = 0;
  return w.id;
}

/** Brings one miner up from a depth (the work so far is counted first). */
export function recall(farm: Farm, depth: number, now: number): number | null {
  const ids = crewAt(farm, depth);
  if (!ids.length) return null;
  settle(farm, now);
  const id = ids[ids.length - 1];
  delete mineOf(farm).crew[id];
  delete mineOf(farm).acc[id];
  return id;
}

// ----- the smelter -----

export const slots = (mine: Mine): number => FURNACES[mine.furnace].slots;
export const smeltOf = (id: string): Smelt | undefined => SMELTS.find((s) => s.id === id);

export function canSmelt(farm: Farm, id: string): Check {
  const mine = mineOf(farm);
  const s = smeltOf(id);
  if (!s || mine.furnace < 1) return 'locked';
  if (mine.smelting.length >= slots(mine)) return 'full';
  return lackingItems(farm, s.needs).length ? 'items' : 'ok';
}

/** How many batches the stock allows in one place (up to MAX_BATCH). */
export function maxBatches(farm: Farm, id: string): number {
  const s = smeltOf(id);
  if (!s) return 0;
  return Math.min(MAX_BATCH, ...Object.entries(s.needs).map(([k, n]) => Math.floor(amount(farm, k) / n)));
}

/**
 * Puts ore and coal in the furnace: `qty` batches one after the other, in one place. `extra`: a right answer
 * to the little sum gives one more ingot.
 */
export function startSmelt(farm: Farm, id: string, now: number, extra = false, qty = 1): boolean {
  if (canSmelt(farm, id) !== 'ok') return false;
  const s = smeltOf(id)!;
  const q = Math.max(1, Math.min(MAX_BATCH, Math.floor(qty)));
  if (maxBatches(farm, id) < q) return false;
  takeItems(farm, Object.fromEntries(Object.entries(s.needs).map(([k, n]) => [k, n * q])));
  mineOf(farm).smelting.push({ r: id, until: now + Math.round(s.secs * q * 1000 * scale()), ...(q > 1 ? { q } : {}), ...(extra ? { extra: 1 } : {}) });
  return true;
}

export const smeltReady = (j: { until: number }, now: number): boolean => j.until <= now;

/** Takes out what is ready. An ingot that has no room waits in the furnace. Returns what was taken. */
export function collectSmelts(farm: Farm, now: number): Items {
  const mine = mineOf(farm);
  const got: Items = {};
  const left = [];
  for (const j of mine.smelting) {
    const s = smeltOf(j.r)!;
    const n = s.n * (j.q ?? 1) + (j.extra ? 1 : 0);
    if (j.until > now || (mine.stock[s.out] ?? 0) + 1 > room(mine)) {
      left.push(j);
      continue;
    }
    const kept = give(farm, s.out, n);
    got[s.out] = (got[s.out] ?? 0) + kept;
    mine.found[s.out] = (mine.found[s.out] ?? 0) + kept;
  }
  mine.smelting = left;
  return got;
}

// ----- the market -----

export const sellValue = (id: string): number => STUFF_BY.get(id)?.value ?? 0;
export const soldToday = (farm: Farm, now: number): number => (farm.mine?.soldDay === dayKey(now) ? farm.mine.sold : 0);

/** Sells up to `n` of something; the market only pays so much a day. Returns the stars earned (the caller adds them to the child's stars). */
export function sell(farm: Farm, id: string, n: number, now: number): number {
  const mine = mineOf(farm);
  const v = sellValue(id);
  if (v <= 0 || FARM_MATS.has(id)) return 0;
  const day = dayKey(now);
  if (mine.soldDay !== day) {
    mine.soldDay = day;
    mine.sold = 0;
  }
  const can = Math.min(n, mine.stock[id] ?? 0, Math.floor((MARKET_DAILY - mine.sold) / v));
  if (can <= 0) return 0;
  mine.stock[id] -= can;
  if (mine.stock[id] <= 0) delete mine.stock[id];
  mine.sold += can * v;
  return can * v;
}

export function canBuySeed(farm: Farm, points: number, id: string): Check {
  const s = SEEDS.find((q) => q.id === id);
  if (!s) return 'none';
  return afford(farm, points, s.stars, s.cost);
}

/** Rare seeds: a sack of the harvest of a plant, bought with ingots and stars. */
export function buySeed(farm: Farm, points: number, id: string): Spent {
  const s = SEEDS.find((q) => q.id === id);
  if (!s) return { ok: false, why: 'none' };
  const why = afford(farm, points, s.stars, s.cost);
  if (why !== 'ok') return { ok: false, why };
  const stars = spendOn(farm, s.stars, s.cost, 2);
  farm.goods[s.good] = (farm.goods[s.good] ?? 0) + s.n;
  return { ok: true, stars };
}

// ----- the book -----

export const seen = (farm: Farm, id: string): boolean => (farm.mine?.found[id] ?? 0) > 0;
export const pageDone = (farm: Farm, pageId: string): boolean => PAGES.find((p) => p.id === pageId)!.entries.every((e) => seen(farm, e));
export const bookDone = (farm: Farm): boolean => PAGES.every((p) => pageDone(farm, p.id));
export const pageClaimed = (farm: Farm, pageId: string): boolean => Boolean(farm.mine?.claimed.includes(`page:${pageId}`));

/** How much of the book has been found: [found, all]. */
export function bookCount(farm: Farm): [number, number] {
  const all = PAGES.flatMap((p) => p.entries);
  return [all.filter((e) => seen(farm, e)).length, all.length];
}

/** What can be claimed now: finished pages, and the whole book. */
export const claimable = (farm: Farm): string[] => [
  ...PAGES.filter((p) => pageDone(farm, p.id) && !pageClaimed(farm, p.id)).map((p) => `page:${p.id}`),
  ...(bookDone(farm) && !farm.mine?.claimed.includes('book') ? ['book'] : []),
];

export interface Prize {
  stars: number;
  items: Items;
  wonder?: string;
}

/** Takes the reward of a finished page (or of the whole book). The stars are for the caller to add. */
export function claim(farm: Farm, what: string): Prize | null {
  if (!claimable(farm).includes(what)) return null;
  const mine = mineOf(farm);
  const r = what === 'book' ? BOOK_REWARD : PAGES.find((p) => `page:${p.id}` === what)!.reward;
  const items = ('items' in r ? r.items : undefined) ?? {};
  const wonder = r.wonder;
  mine.claimed.push(what);
  for (const [id, n] of Object.entries(items)) give(farm, id, n);
  if (wonder && WONDER_BY.has(wonder)) {
    farm.shed[wonder] = (farm.shed[wonder] ?? 0) + 1;
  }
  farm.xp += what === 'book' ? 40 : 12;
  return { stars: r.stars ?? 0, items, ...(wonder ? { wonder } : {}) };
}

/** The farm already has this wonder standing or put away. */
export const hasWonder = (farm: Farm, id: string): boolean => has(farm, id);
export { WONDERS };
