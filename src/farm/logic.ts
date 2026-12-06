// The rules of "My Farm", without any drawing: what a farm remembers and
// what each action does to it. Everything here can be tested by itself.
import {
  CROP, CROPS, FIELD_PRICE_MAX, FIELD_PRICE_STEP, GOOD, HOME_PLOT, KIND, KINDS, MAX_LEVEL, MEDALS, ORDERS_LEVEL,
  PLOTS_X, PLOTS_Y, PLOT_H, PLOT_STEPS, PLOT_W, RECIPE, RECIPES, kind, pointsFor, type Kind, type Medal, type StatKey,
} from './catalogue';

/** Something standing on the farm. */
export interface Placed {
  id: number;
  kind: string;
  x: number;
  y: number;
  /** a field: what grows on it */
  crop?: string;
  /** a field or fruit tree: how often it has been watered */
  stage?: number;
  /** an animal: it has something to collect */
  ready?: boolean;
}

export interface Want {
  good: string;
  count: number;
}

/** Somebody asks for things from the farm. */
export interface Order {
  id: number;
  wants: Want[];
  xp: number;
}

export type JobType = 'island' | 'stars' | 'three' | 'games';

/** A job that is done in the learning games; it pays in water and farm points. */
export interface Job {
  id: number;
  type: JobType;
  /** for "island": where to play */
  island?: string;
  goal: number;
  done: number;
  /** for "games": the different games played so far */
  games?: string[];
  water: number;
  xp: number;
}

export type Stat = 'harvests' | 'produce' | 'orders' | 'cooked' | 'jobs' | 'rounds';

export interface Farm {
  v: 1;
  /** the plots of land that belong to the farm */
  plots: number[];
  items: Placed[];
  /** things put away, by kind: they can be put back at any time */
  shed: Record<string, number>;
  nextId: number;
  goods: Record<string, number>;
  water: number;
  /** farm points */
  xp: number;
  jobs: Job[];
  orders: Order[];
  stats: Record<Stat, number>;
  /** every kind of thing the farm has ever had (for the album) */
  owned: Record<string, number>;
  /** the level that was celebrated last */
  seenLevel: number;
  /** medals already shown */
  seenMedals: string[];
  welcomed: boolean;
}

export type Rnd = () => number;

const pick = <T,>(list: readonly T[], rnd: Rnd): T => list[Math.floor(rnd() * list.length)];
const between = (rnd: Rnd, lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));

// ----- land -----

export function plotOrigin(plot: number): { x: number; y: number } {
  return { x: (plot % PLOTS_X) * PLOT_W, y: Math.floor(plot / PLOTS_X) * PLOT_H };
}

export function plotAt(x: number, y: number): number {
  return Math.floor(y / PLOT_H) * PLOTS_X + Math.floor(x / PLOT_W);
}

export function tileOwned(farm: Farm, x: number, y: number): boolean {
  if (x < 0 || y < 0 || x >= PLOTS_X * PLOT_W || y >= PLOTS_Y * PLOT_H) return false;
  return farm.plots.includes(plotAt(x, y));
}

/** Plots that touch the farm and could be bought next. */
export function plotsForSale(farm: Farm): number[] {
  const out: number[] = [];
  for (let p = 0; p < PLOTS_X * PLOTS_Y; p++) {
    if (farm.plots.includes(p)) continue;
    const px = p % PLOTS_X;
    const py = Math.floor(p / PLOTS_X);
    const touches = farm.plots.some((q) => {
      const qx = q % PLOTS_X;
      const qy = Math.floor(q / PLOTS_X);
      return Math.abs(qx - px) + Math.abs(qy - py) === 1;
    });
    if (touches) out.push(p);
  }
  return out;
}

/** What the next plot costs and the farm level it needs; null when all the land is owned. */
export function nextPlot(farm: Farm): { price: number; level: number } | null {
  const step = PLOT_STEPS[farm.plots.length - 1];
  return step ? { price: step[0], level: step[1] } : null;
}

// ----- levels -----

export function levelOf(xp: number): { level: number; into: number; need: number } {
  let level = 1;
  let left = xp;
  while (level < MAX_LEVEL && left >= pointsFor(level)) {
    left -= pointsFor(level);
    level++;
  }
  return { level, into: level >= MAX_LEVEL ? 0 : left, need: level >= MAX_LEVEL ? 0 : pointsFor(level) };
}

export const farmLevel = (farm: Farm): number => levelOf(farm.xp).level;

// ----- a new farm -----

export function newFarm(): Farm {
  const home = plotOrigin(HOME_PLOT);
  const farm: Farm = {
    v: 1,
    plots: [HOME_PLOT],
    items: [],
    shed: {},
    nextId: 1,
    goods: { corn: 2 },
    water: 8,
    xp: 0,
    jobs: [],
    orders: [],
    stats: { harvests: 0, produce: 0, orders: 0, cooked: 0, jobs: 0, rounds: 0 },
    owned: {},
    seenLevel: 1,
    seenMedals: [],
    welcomed: false,
  };
  put(farm, 'tent', home.x, home.y);
  put(farm, 'field', home.x + 2, home.y);
  put(farm, 'chicken', home.x + 2, home.y + 2);
  return farm;
}

/** Makes sure a stored farm has every part (after an update of the app added one). */
export function mend(raw: Partial<Farm> | undefined): Farm {
  const fresh = newFarm();
  if (!raw || raw.v !== 1 || !Array.isArray(raw.items) || !Array.isArray(raw.plots)) return fresh;
  return {
    ...fresh,
    ...raw,
    stats: { ...fresh.stats, ...(raw.stats ?? {}) },
    items: raw.items.filter((i) => KIND.has(i.kind)),
    shed: Object.fromEntries(Object.entries(raw.shed ?? {}).filter(([k]) => KIND.has(k))),
    goods: Object.fromEntries(Object.entries(raw.goods ?? {}).filter(([g]) => GOOD.has(g))),
  };
}

function put(farm: Farm, kindId: string, x: number, y: number): Placed {
  const item: Placed = { id: farm.nextId++, kind: kindId, x, y };
  farm.items.push(item);
  farm.owned[kindId] = (farm.owned[kindId] ?? 0) + 1;
  return item;
}

// ----- what is where -----

export function itemAt(farm: Farm, x: number, y: number): Placed | undefined {
  return farm.items.find((i) => {
    const k = kind(i.kind);
    return x >= i.x && x < i.x + k.w && y >= i.y && y < i.y + k.h;
  });
}

/** True when a thing of this size can stand here (on the farm's own land, on nothing else). */
export function fits(farm: Farm, k: Kind, x: number, y: number, ignoreId?: number): boolean {
  for (let dx = 0; dx < k.w; dx++) {
    for (let dy = 0; dy < k.h; dy++) {
      if (!tileOwned(farm, x + dx, y + dy)) return false;
      const there = itemAt(farm, x + dx, y + dy);
      if (there && there.id !== ignoreId) return false;
    }
  }
  return true;
}

/** How many of a kind the farm has, standing or put away. */
export function count(farm: Farm, kindId: string): number {
  return farm.items.filter((i) => i.kind === kindId).length + (farm.shed[kindId] ?? 0);
}

export function has(farm: Farm, kindId: string): boolean {
  return count(farm, kindId) > 0;
}

/** The house the farm has now. */
export function house(farm: Farm): Kind {
  const mine = KINDS.filter((k) => k.cat === 'buildings' && k.single && k.hidden && has(farm, k.id));
  return mine[mine.length - 1] ?? kind('tent');
}

// ----- the shop -----

export function priceOf(farm: Farm, k: Kind): number {
  if (k.field) return Math.min(FIELD_PRICE_MAX, k.price + FIELD_PRICE_STEP * count(farm, k.id));
  return k.price;
}

export type BuyCheck = 'ok' | 'level' | 'stars' | 'have';

export function canBuy(farm: Farm, k: Kind, stars: number): BuyCheck {
  if (k.single && has(farm, k.id)) return 'have';
  if (farmLevel(farm) < k.level) return 'level';
  if (stars < priceOf(farm, k)) return 'stars';
  return 'ok';
}

/** What the shop shows: everything that is sold, the cheapest and earliest first. */
export function shopList(cat: Kind['cat']): Kind[] {
  return KINDS.filter((k) => k.cat === cat && !k.hidden).sort((a, b) => a.level - b.level || a.price - b.price);
}

/** Puts a newly bought thing on the farm. Returns it, or null when it does not fit there. */
export function placeNew(farm: Farm, k: Kind, x: number, y: number): Placed | null {
  if (!fits(farm, k, x, y)) return null;
  const first = !farm.owned[k.id];
  const item = put(farm, k.id, x, y);
  if (first) farm.xp += 5;
  return item;
}

export function move(farm: Farm, id: number, x: number, y: number): boolean {
  const item = farm.items.find((i) => i.id === id);
  if (!item || !fits(farm, kind(item.kind), x, y, id)) return false;
  item.x = x;
  item.y = y;
  return true;
}

/** Puts something away. A field with a crop on it, and the house, stay where they are. */
export function canStore(item: Placed): boolean {
  const k = kind(item.kind);
  return !(k.hidden && k.single) && !item.crop && !item.ready && !(k.fruit && (item.stage ?? 0) > 0);
}

export function store(farm: Farm, id: number): boolean {
  const item = farm.items.find((i) => i.id === id);
  if (!item || !canStore(item)) return false;
  farm.items = farm.items.filter((i) => i.id !== id);
  farm.shed[item.kind] = (farm.shed[item.kind] ?? 0) + 1;
  return true;
}

export function unstore(farm: Farm, kindId: string, x: number, y: number): Placed | null {
  if (!(farm.shed[kindId] > 0) || !fits(farm, kind(kindId), x, y)) return null;
  farm.shed[kindId]--;
  if (farm.shed[kindId] === 0) delete farm.shed[kindId];
  const item: Placed = { id: farm.nextId++, kind: kindId, x, y };
  farm.items.push(item);
  return item;
}

/** Builds the next, bigger house where the old one stands. */
export function nextHouse(farm: Farm): Kind | null {
  const now = house(farm);
  return now.next ? kind(now.next) : null;
}

export function upgradeHouse(farm: Farm): Kind | null {
  const now = house(farm);
  const next = nextHouse(farm);
  const item = farm.items.find((i) => i.kind === now.id);
  if (!next || !item) return null;
  item.kind = next.id;
  farm.owned[next.id] = 1;
  farm.xp += 10;
  return next;
}

export function buyPlot(farm: Farm, plot: number): boolean {
  if (!plotsForSale(farm).includes(plot) || !nextPlot(farm)) return false;
  farm.plots.push(plot);
  farm.xp += 10;
  return true;
}

// ----- fields and trees -----

/** How many more times it must be watered; 0 = ripe; -1 = nothing is growing. */
export function thirst(item: Placed): number {
  const k = kind(item.kind);
  if (k.field) return item.crop ? Math.max(0, CROP.get(item.crop)!.water - (item.stage ?? 0)) : -1;
  if (k.fruit) return Math.max(0, (k.water ?? 0) - (item.stage ?? 0));
  return -1;
}

export function cropsFor(level: number) {
  return CROPS.filter((c) => c.level <= level);
}

export function plant(farm: Farm, id: number, cropId: string): boolean {
  const item = farm.items.find((i) => i.id === id);
  const crop = CROP.get(cropId);
  if (!item || !crop || !kind(item.kind).field || item.crop || crop.level > farmLevel(farm)) return false;
  item.crop = cropId;
  item.stage = 0;
  return true;
}

export function water(farm: Farm, id: number): 'ok' | 'dry' | 'no' {
  const item = farm.items.find((i) => i.id === id);
  if (!item || thirst(item) <= 0) return 'no';
  if (farm.water <= 0) return 'dry';
  farm.water--;
  item.stage = (item.stage ?? 0) + 1;
  return 'ok';
}

export interface Gain {
  good: string;
  count: number;
  xp: number;
}

export function harvest(farm: Farm, id: number): Gain | null {
  const item = farm.items.find((i) => i.id === id);
  if (!item || thirst(item) !== 0) return null;
  const k = kind(item.kind);
  const bonus = has(farm, 'silo') ? 1 : 0;
  let gain: Gain;
  if (k.field) {
    const crop = CROP.get(item.crop!)!;
    gain = { good: crop.id, count: crop.gives + bonus, xp: crop.xp };
    delete item.crop;
    delete item.stage;
  } else {
    gain = { good: k.fruit!, count: (k.gives ?? 1) + bonus, xp: k.xp ?? 1 };
    item.stage = 0;
  }
  farm.goods[gain.good] = (farm.goods[gain.good] ?? 0) + gain.count;
  farm.xp += gain.xp;
  farm.stats.harvests++;
  return gain;
}

// ----- animals -----

export type FeedResult = { ok: true; xp: number; pet: boolean } | { ok: false; why: 'ready' | 'hungry' | 'no' };

/** Gives an animal what it eats. An animal that makes something then has it ready to collect. */
export function feed(farm: Farm, id: number): FeedResult {
  const item = farm.items.find((i) => i.id === id);
  const k = item && kind(item.kind);
  if (!item || !k?.eats) return { ok: false, why: 'no' };
  if (item.ready) return { ok: false, why: 'ready' };
  if (!(farm.goods[k.eats] > 0)) return { ok: false, why: 'hungry' };
  farm.goods[k.eats]--;
  if (k.makes) {
    item.ready = true;
    return { ok: true, xp: 0, pet: false };
  }
  const xp = k.xp ?? 1;
  farm.xp += xp;
  farm.stats.produce++;
  return { ok: true, xp, pet: true };
}

export function collect(farm: Farm, id: number): Gain | null {
  const item = farm.items.find((i) => i.id === id);
  const k = item && kind(item.kind);
  if (!item || !k?.makes || !item.ready) return null;
  item.ready = false;
  const gain: Gain = { good: k.makes, count: 1 + (has(farm, 'barn') ? 1 : 0), xp: k.xp ?? 1 };
  farm.goods[gain.good] = (farm.goods[gain.good] ?? 0) + gain.count;
  farm.xp += gain.xp;
  farm.stats.produce++;
  return gain;
}

// ----- the tractor -----

export interface TractorWork {
  harvested: Array<{ id: number; gain: Gain }>;
  watered: number[];
}

/** Harvests everything that is ripe, then waters whatever is growing, for as long as there is water. */
export function tractor(farm: Farm): TractorWork {
  const work: TractorWork = { harvested: [], watered: [] };
  for (const item of [...farm.items]) {
    if (thirst(item) === 0) {
      const gain = harvest(farm, item.id);
      if (gain) work.harvested.push({ id: item.id, gain });
    }
  }
  for (const item of farm.items) {
    if (thirst(item) > 0 && farm.water > 0 && water(farm, item.id) === 'ok') work.watered.push(item.id);
  }
  return work;
}

// ----- orders -----

/** Goods the farm is able to produce now: orders only ask for these. */
export function reachable(farm: Farm): string[] {
  const level = farmLevel(farm);
  const out = new Set<string>(cropsFor(level).map((c) => c.id));
  for (const k of KINDS) {
    if (!has(farm, k.id)) continue;
    if (k.fruit) out.add(k.fruit);
    if (k.makes && k.eats && out.has(k.eats)) out.add(k.makes);
  }
  // Animals that eat what another animal or a tree gives.
  for (const k of KINDS) if (has(farm, k.id) && k.makes && k.eats && out.has(k.eats)) out.add(k.makes);
  if (has(farm, 'oven')) {
    for (const r of RECIPES) if (r.level <= level && r.needs.every(([g]) => out.has(g))) out.add(r.id);
  }
  return [...out];
}

export function makeOrder(farm: Farm, rnd: Rnd): Order {
  const level = farmLevel(farm);
  const pool = reachable(farm).filter((g) => !farm.orders.some((o) => o.wants.some((w) => w.good === g)));
  const from = pool.length >= 2 ? pool : reachable(farm);
  const kinds = Math.min(from.length, 1 + (level >= 5 ? 1 : 0) + (level >= 12 && rnd() < 0.5 ? 1 : 0));
  const wants: Want[] = [];
  const left = [...from];
  for (let i = 0; i < kinds; i++) {
    const good = left.splice(Math.floor(rnd() * left.length), 1)[0];
    const value = GOOD.get(good)!.value;
    const most = value >= 6 ? 2 : Math.min(6, 2 + Math.floor(level / 6));
    wants.push({ good, count: between(rnd, 1, most) });
  }
  const worth = wants.reduce((sum, w) => sum + GOOD.get(w.good)!.value * w.count, 0);
  return { id: farm.nextId++, wants, xp: 3 + Math.round(worth * 1.5) };
}

export const ORDER_SLOTS = 3;

/** Keeps the order board full (from the level at which orders start). */
export function fillOrders(farm: Farm, rnd: Rnd): void {
  if (farmLevel(farm) < ORDERS_LEVEL) return;
  while (farm.orders.length < ORDER_SLOTS) farm.orders.push(makeOrder(farm, rnd));
}

export function canDeliver(farm: Farm, order: Order): boolean {
  return order.wants.every((w) => (farm.goods[w.good] ?? 0) >= w.count);
}

export function deliver(farm: Farm, orderId: number, rnd: Rnd): Order | null {
  const order = farm.orders.find((o) => o.id === orderId);
  if (!order || !canDeliver(farm, order)) return null;
  for (const w of order.wants) farm.goods[w.good] -= w.count;
  farm.orders = farm.orders.filter((o) => o.id !== orderId);
  farm.xp += order.xp;
  farm.stats.orders++;
  fillOrders(farm, rnd);
  return order;
}

// ----- the kitchen -----

export function recipesFor(farm: Farm) {
  return RECIPES.filter((r) => r.level <= farmLevel(farm));
}

export function canCook(farm: Farm, recipeId: string): boolean {
  const r = RECIPE.get(recipeId);
  return Boolean(r && has(farm, 'oven') && r.level <= farmLevel(farm) && r.needs.every(([g, n]) => (farm.goods[g] ?? 0) >= n));
}

export function cook(farm: Farm, recipeId: string): Gain | null {
  if (!canCook(farm, recipeId)) return null;
  const r = RECIPE.get(recipeId)!;
  for (const [g, n] of r.needs) farm.goods[g] -= n;
  farm.goods[r.id] = (farm.goods[r.id] ?? 0) + 1;
  farm.xp += r.xp;
  farm.stats.cooked++;
  return { good: r.id, count: 1, xp: r.xp };
}

// ----- jobs: done in the learning games -----

export interface PlayContext {
  /** the islands that have games at the child's age level */
  islands: string[];
  /** how many different games there are at that level */
  games: number;
}

export const JOB_SLOTS = 3;

export function makeJob(farm: Farm, ctx: PlayContext, rnd: Rnd): Job {
  const taken = new Set(farm.jobs.map((j) => `${j.type}:${j.island ?? ''}`));
  const options: Array<() => Job> = [];
  for (const island of ctx.islands) {
    if (!taken.has(`island:${island}`)) {
      options.push(() => {
        const goal = between(rnd, 1, 3);
        return { id: 0, type: 'island', island, goal, done: 0, water: 3 * goal, xp: 6 * goal };
      });
    }
  }
  if (!taken.has('stars:')) {
    options.push(() => {
      const goal = between(rnd, 4, 10);
      return { id: 0, type: 'stars', goal, done: 0, water: goal, xp: 2 * goal };
    });
  }
  if (!taken.has('three:')) {
    options.push(() => {
      const goal = between(rnd, 1, 2);
      return { id: 0, type: 'three', goal, done: 0, water: 4 * goal, xp: 8 * goal };
    });
  }
  if (!taken.has('games:') && ctx.games >= 2) {
    options.push(() => {
      const goal = between(rnd, 2, Math.min(4, ctx.games));
      return { id: 0, type: 'games', goal, done: 0, games: [], water: 3 * goal, xp: 6 * goal };
    });
  }
  const job = (options.length ? pick(options, rnd) : () => ({ id: 0, type: 'stars' as const, goal: 5, done: 0, water: 5, xp: 10 }))();
  job.id = farm.nextId++;
  return job;
}

export function fillJobs(farm: Farm, ctx: PlayContext, rnd: Rnd): void {
  // A job for an island the child no longer plays on (another age level) is swapped.
  farm.jobs = farm.jobs.filter((j) => j.type !== 'island' || j.done >= j.goal || ctx.islands.includes(j.island!));
  while (farm.jobs.length < JOB_SLOTS) farm.jobs.push(makeJob(farm, ctx, rnd));
}

export interface RoundDone {
  stars: number;
  game: string;
  island: string;
}

/** Water that every finished round brings, before the stars are counted. */
export const ROUND_WATER = 2;

export function rain(farm: Farm): number {
  return KINDS.filter((k) => k.rain && farm.items.some((i) => i.kind === k.id)).reduce((sum, k) => sum + (k.rain ?? 0), 0);
}

/** A round of a learning game is finished: the farm gets water and points, and the jobs move on. */
export function creditRound(farm: Farm, round: RoundDone): { water: number } {
  const gained = ROUND_WATER + round.stars + rain(farm);
  farm.water += gained;
  farm.xp += 2 * round.stars;
  farm.stats.rounds++;
  for (const job of farm.jobs) {
    if (job.done >= job.goal) continue;
    if (job.type === 'island' && job.island === round.island) job.done++;
    else if (job.type === 'stars') job.done = Math.min(job.goal, job.done + round.stars);
    else if (job.type === 'three' && round.stars === 3) job.done++;
    else if (job.type === 'games' && !job.games!.includes(round.game)) {
      job.games!.push(round.game);
      job.done++;
    }
  }
  return { water: gained };
}

export function claimJob(farm: Farm, jobId: number, ctx: PlayContext, rnd: Rnd): Job | null {
  const job = farm.jobs.find((j) => j.id === jobId);
  if (!job || job.done < job.goal) return null;
  farm.jobs = farm.jobs.filter((j) => j.id !== jobId);
  farm.water += job.water;
  farm.xp += job.xp;
  farm.stats.jobs++;
  fillJobs(farm, ctx, rnd);
  return job;
}

// ----- the album -----

export function statOf(farm: Farm, stat: StatKey): number {
  switch (stat) {
    case 'level': return farmLevel(farm);
    case 'plots': return farm.plots.length;
    case 'animals': return KINDS.filter((k) => k.cat === 'animals').reduce((sum, k) => sum + count(farm, k.id), 0);
    case 'kinds': return Object.keys(farm.owned).length;
    default: return farm.stats[stat];
  }
}

export function medalsWon(farm: Farm): Medal[] {
  return MEDALS.filter((m) => statOf(farm, m.stat) >= m.goal);
}

/** Things worth a little celebration since the last look: a new level, new medals. */
export function news(farm: Farm): { level: number | null; medals: Medal[] } {
  const level = farmLevel(farm);
  const medals = medalsWon(farm).filter((m) => !farm.seenMedals.includes(m.id));
  const out = { level: level > farm.seenLevel ? level : null, medals };
  farm.seenLevel = level;
  for (const m of medals) farm.seenMedals.push(m.id);
  return out;
}

/** What the next level unlocks, for the "new in the shop" message. */
export function unlockedAt(level: number): Kind[] {
  return KINDS.filter((k) => k.level === level);
}
