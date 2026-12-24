// The rules of "My Farm", without any drawing: what a farm remembers and
// what each action does to it. Everything here can be tested by itself.
import {
  CROP, CROPS, FIELD_PRICE_MAX, FIELD_PRICE_STEP, GOOD, KIND, KINDS, MAT, MAX_LEVEL, MEDALS, ORDERS_LEVEL, RECIPE, RECIPES,
  STORE_BASE, WORKER, WORKER_MAX, WORKER_PACE, WORKS, kind, plotPrice, pointsFor, upgradePrice, workerCap, workerPrice, type Cost, type Job2, type Kind, type Mat, type Medal, type StatKey,
} from './catalogue';
import { buildingLevel, extraOf, isUpgradable, rainAt, roomAt } from './blevels';
import { key, nextPlot, nodeAt, plotOrigin, plotsForSale, tileOwned } from './land';
import { mendMine, type Mine } from './mine-data';
import { animalFits, fenceCanGo, fenceCost, homeless, isFence, pensOf, type Piece } from './pens';

export { key, nextPlot, nodeAt, plotOrigin, plotsForSale, tileOwned };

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
  /** a field or fruit tree that was watered: the time (ms) when it has grown enough to water again, or to harvest */
  until?: number;
  /** a barn, silo, storehouse, warehouse or water maker: 1 to 5 (missing = 1) */
  lvl?: number;
  /** an animal that was brushed: the time (ms) when a brushing pays a bonus again (see care.ts) */
  brushed?: number;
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
  /** the job of the day (a day number, see daily.ts): it changes with the date */
  day?: number;
}

/** (the last five count what the child did with their own hands: the daily tasks are measured with them) */
export type Stat = 'harvests' | 'produce' | 'orders' | 'cooked' | 'jobs' | 'rounds' | 'gathered' | 'watered' | 'fed' | 'brushed' | 'picked' | 'eggs' | 'chopped';

/** Somebody who works on the farm. Where they are is kept; what they are doing is not. */
export interface Worker {
  id: number;
  job: Job2;
  /** 1 to 5: higher workers work faster (missing = 1) */
  lvl?: number;
  x: number;
  y: number;
}

export interface Farm {
  v: 2;
  /** makes the wild trees and rocks the same every time */
  seed: number;
  /** the plots of land that belong to the farm, as "px,py" */
  plots: string[];
  items: Placed[];
  /** wood, stone, clay, planks and bricks */
  mats: Record<string, number>;
  workers: Worker[];
  /** wild things that have been cut down (and when), and strokes already given to the others */
  cleared: Record<string, number>;
  hits: Record<string, number>;
  /** when the child last looked at the farm */
  seen: number;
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
  /** the mine (see mine.ts); a farm from before the mine has none */
  mine?: Mine;
  /** the three small tasks of the day (see daily.ts); missing on a farm from before them */
  daily?: FarmDaily;
  /** things worth a line in the parents' report, and the brushing that was paid today (see care.ts) */
  life?: FarmLife;
}

/** The tasks of one real day: which, what the farm had at the start, which are paid, and whether the bonus was. */
export interface FarmDaily {
  day: number;
  ids: string[];
  base: Record<string, number>;
  paid: string[];
  bonus: boolean;
  /** the day for which the card was shown on opening */
  seen?: number;
}

export interface FarmLife {
  /** all the water the learning games have brought */
  learned: number;
  /** tasks of the day that were done, and days with all three */
  tasks: number;
  allDays: number;
  /** brushings that paid points on that day */
  brushDay: number;
  brushPaid: number;
  /** the day whose job was claimed (it does not come again that day) */
  jobDay?: number;
}

export type Rnd = () => number;

export const newLife = (): FarmLife => ({ learned: 0, tasks: 0, allDays: 0, brushDay: 0, brushPaid: 0 });

const pick = <T,>(list: readonly T[], rnd: Rnd): T => list[Math.floor(rnd() * list.length)];
const between = (rnd: Rnd, lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));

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

export function newFarm(seed = 1 + Math.floor(Math.random() * 1e9)): Farm {
  const farm: Farm = {
    v: 2,
    seed,
    plots: ['0,0'],
    items: [],
    mats: { wood: 8 },
    workers: [],
    cleared: {},
    hits: {},
    seen: 0,
    shed: {},
    nextId: 1,
    goods: { corn: 2 },
    water: 8,
    xp: 0,
    jobs: [],
    orders: [],
    stats: { harvests: 0, produce: 0, orders: 0, cooked: 0, jobs: 0, rounds: 0, gathered: 0, watered: 0, fed: 0, brushed: 0, picked: 0, eggs: 0, chopped: 0 },
    owned: {},
    seenLevel: 1,
    // the first pen is there from the start: no medal for it
    seenMedals: ['pens-1'],
    welcomed: false,
  };
  put(farm, 'tent', 1, 1);
  put(farm, 'field', 4, 1);
  // a small first pen, with a gate at the front, and the first hen in it
  for (const [x, y, gate] of [[1, 4, false], [2, 4, false], [3, 4, false], [4, 4, false], [5, 4, false], [1, 5, false], [5, 5, false], [1, 6, false], [5, 6, false], [1, 7, false], [2, 7, false], [3, 7, true], [4, 7, false], [5, 7, false]] as Array<[number, number, boolean]>) {
    put(farm, gate ? 'gate' : 'fence', x, y);
  }
  put(farm, 'chicken', 3, 5);
  return farm;
}

/** Makes sure a stored farm has every part (after an update of the app added one). */
export function mend(raw: Partial<Farm> | undefined): Farm {
  const fresh = newFarm(raw?.seed);
  if (!raw || raw.v !== 2 || !Array.isArray(raw.items) || !Array.isArray(raw.plots)) return fresh;
  return {
    ...fresh,
    ...raw,
    stats: { ...fresh.stats, ...(raw.stats ?? {}) },
    items: raw.items.filter((i) => KIND.has(i.kind)),
    shed: Object.fromEntries(Object.entries(raw.shed ?? {}).filter(([k]) => KIND.has(k))),
    goods: Object.fromEntries(Object.entries(raw.goods ?? {}).filter(([g]) => GOOD.has(g))),
    mats: Object.fromEntries(Object.entries(raw.mats ?? {}).filter(([m]) => MAT.has(m as Mat))),
    workers: (raw.workers ?? []).filter((w) => WORKER.has(w.job)),
    cleared: raw.cleared ?? {},
    hits: raw.hits ?? {},
    ...(raw.mine ? { mine: mendMine(raw.mine) } : {}),
    // (parts that came later: kept only when they look right)
    ...(raw.daily && Array.isArray(raw.daily.ids) && typeof raw.daily.day === 'number' ? { daily: { ...raw.daily, base: raw.daily.base ?? {}, paid: raw.daily.paid ?? [] } } : { daily: undefined }),
    ...(raw.life && typeof raw.life === 'object' ? { life: { ...newLife(), ...raw.life } } : { life: undefined }),
  };
}

function put(farm: Farm, kindId: string, x: number, y: number): Placed {
  const item: Placed = { id: farm.nextId++, kind: kindId, x, y };
  farm.items.push(item);
  farm.owned[kindId] = (farm.owned[kindId] ?? 0) + 1;
  return item;
}

// ----- what is where -----

export function itemAt(farm: Farm, x: number, y: number, skipId?: number): Placed | undefined {
  // an animal walks about, so something else may be standing where it is
  const found = farm.items.filter((i) => {
    if (i.id === skipId) return false;
    const k = kind(i.kind);
    return x >= i.x && x < i.x + k.w && y >= i.y && y < i.y + k.h;
  });
  return found.find((i) => !kind(i.kind).eats) ?? found[0];
}

/** True when a thing of this size can stand here: on the farm's own land, on nothing else, and (for an animal) in a pen. */
export function fits(farm: Farm, k: Kind, x: number, y: number, ignoreId?: number, now = Date.now()): boolean {
  for (let dx = 0; dx < k.w; dx++) {
    for (let dy = 0; dy < k.h; dy++) {
      if (!tileOwned(farm, x + dx, y + dy)) return false;
      if (nodeAt(farm, x + dx, y + dy, now)) return false;
      const there = itemAt(farm, x + dx, y + dy, ignoreId);
      if (there) return false;
    }
  }
  if (k.size) {
    const probe: Placed = { id: ignoreId ?? -1, kind: k.id, x, y };
    return animalFits(farm, probe, x, y, now);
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

// ----- materials -----

/** How much of each material the farm can keep. */
export function storeRoom(farm: Farm): number {
  return STORE_BASE + farm.items.reduce((n, i) => n + roomAt(kind(i.kind).room ?? 0, buildingLevel(i)), 0);
}

export const matCount = (farm: Farm, m: string): number => farm.mats[m] ?? 0;

/** Adds what fits. Returns how much was added. */
export function addMat(farm: Farm, m: Mat, n: number): number {
  const room = Math.max(0, storeRoom(farm) - matCount(farm, m));
  const add = Math.min(n, room);
  if (add > 0) farm.mats[m] = matCount(farm, m) + add;
  return add;
}

/** What is still missing of the materials something costs. */
export function lacking(farm: Farm, cost: Cost | undefined): Array<[Mat, number]> {
  const out: Array<[Mat, number]> = [];
  for (const [m, n] of Object.entries(cost ?? {}) as Array<[Mat, number]>) if (matCount(farm, m) < n) out.push([m, n - matCount(farm, m)]);
  return out;
}

export function payMats(farm: Farm, cost: Cost | undefined): void {
  for (const [m, n] of Object.entries(cost ?? {})) farm.mats[m] = matCount(farm, m) - n;
}

/** The sawmill turns wood into planks, the kiln clay into bricks. */
export function craft(farm: Farm, works: 'sawmill' | 'kiln'): boolean {
  const w = WORKS[works];
  const maker = KINDS.find((k) => k.works === works)!;
  if (!has(farm, maker.id) || matCount(farm, w.from) < w.need || matCount(farm, w.to) >= storeRoom(farm)) return false;
  farm.mats[w.from] -= w.need;
  farm.mats[w.to] = matCount(farm, w.to) + w.gives;
  return true;
}

// ----- the shop -----

export function priceOf(farm: Farm, k: Kind): number {
  if (k.field) return Math.min(FIELD_PRICE_MAX, k.price + FIELD_PRICE_STEP * count(farm, k.id));
  return k.price;
}

export type BuyCheck = 'ok' | 'level' | 'stars' | 'have' | 'mats';

/** Stars always come first: nothing is built with materials alone. */
export function canBuy(farm: Farm, k: Kind, stars: number): BuyCheck {
  if (k.single && has(farm, k.id)) return 'have';
  if (farmLevel(farm) < k.level) return 'level';
  if (stars < priceOf(farm, k)) return 'stars';
  if (lacking(farm, k.cost).length) return 'mats';
  return 'ok';
}

/** What the shop shows: everything that is sold, the cheapest and earliest first. */
export function shopList(cat: Kind['cat']): Kind[] {
  return KINDS.filter((k) => k.cat === cat && !k.hidden).sort((a, b) => a.level - b.level || a.price - b.price);
}

/** Puts a newly bought thing on the farm and takes its materials. Returns it, or null when it does not fit there. */
export function placeNew(farm: Farm, k: Kind, x: number, y: number): Placed | null {
  if (!fits(farm, k, x, y) || lacking(farm, k.cost).length) return null;
  payMats(farm, k.cost);
  const first = !farm.owned[k.id];
  const item = put(farm, k.id, x, y);
  if (first) farm.xp += 5;
  return item;
}

export function move(farm: Farm, id: number, x: number, y: number, now = Date.now()): boolean {
  const item = farm.items.find((i) => i.id === id);
  if (!item || !fits(farm, kind(item.kind), x, y, id, now)) return false;
  if (isFence(item) && !fenceCanGo(farm, id, now)) return false;
  // nothing may be put down on the floor of a pen if that leaves an animal in it without room (a field takes the floor)
  const before = new Set(homeless(farm, now));
  const after = { ...farm, items: farm.items.map((i) => (i.id === id ? { ...i, x, y } : i)) };
  if (homeless(after, now).some((q) => !before.has(q))) return false;
  item.x = x;
  item.y = y;
  return true;
}

/** What can be picked up and moved: everything but the house. */
export const movable = (item: Placed): boolean => !(kind(item.kind).hidden && kind(item.kind).single);

/** The tile at the top left of a group of things. */
export function groupCorner(farm: Farm, ids: Iterable<number>): { x: number; y: number } | null {
  let x = Infinity;
  let y = Infinity;
  for (const id of ids) {
    const i = farm.items.find((q) => q.id === id);
    if (i) {
      x = Math.min(x, i.x);
      y = Math.min(y, i.y);
    }
  }
  return x === Infinity ? null : { x, y };
}

/** Moves several things together by the same distance, or only asks whether that can be done (`dry`). A fence goes with the animals inside it. */
export function moveGroup(farm: Farm, ids: number[], dx: number, dy: number, dry = false, now = Date.now()): boolean {
  const set = new Set(ids);
  const moving = farm.items.filter((i) => set.has(i.id) && movable(i));
  if (!moving.length || moving.length !== set.size) return false;
  if (dx === 0 && dy === 0) return true;
  // every tile of the others, which stay
  const taken = new Set<string>();
  for (const i of farm.items) {
    if (set.has(i.id)) continue;
    const k = kind(i.kind);
    for (let a = 0; a < k.w; a++) for (let b = 0; b < k.h; b++) taken.add(key(i.x + a, i.y + b));
  }
  for (const i of moving) {
    const k = kind(i.kind);
    for (let a = 0; a < k.w; a++) {
      for (let b = 0; b < k.h; b++) {
        const x = i.x + dx + a;
        const y = i.y + dy + b;
        if (!tileOwned(farm, x, y) || nodeAt(farm, x, y, now) || taken.has(key(x, y))) return false;
      }
    }
  }
  const before = new Set(homeless(farm, now));
  const after = { ...farm, items: farm.items.map((i) => (set.has(i.id) ? { ...i, x: i.x + dx, y: i.y + dy } : i)) };
  // nobody may end up outside a pen, or in one too small, who was not before
  if (homeless(after, now).some((id) => !before.has(id))) return false;
  if (!dry) for (const i of moving) {
    i.x += dx;
    i.y += dy;
  }
  return true;
}

/** Everything of a pen: the fence pieces around it and the animals inside. Given one piece of fence (or an animal in a pen). */
export function wholePen(farm: Farm, id: number, now = Date.now()): number[] {
  const start = farm.items.find((i) => i.id === id);
  if (!start) return [];
  const pieces = new Map(farm.items.filter(isFence).map((i) => [key(i.x, i.y), i]));
  let first = isFence(start) ? start : undefined;
  if (!first) {
    const pen = pensOf(farm, now).find((p) => p.animals.includes(id));
    if (!pen) return [id];
    // a fence piece next to the pen
    first = [...pieces.values()].find((f) => pen.tiles.some((tl) => Math.abs(Number(tl.split(',')[0]) - f.x) <= 1 && Math.abs(Number(tl.split(',')[1]) - f.y) <= 1));
    if (!first) return [id];
  }
  const out = new Set<number>([first.id]);
  const todo = [first];
  while (todo.length) {
    const cur = todo.pop()!;
    for (let a = -1; a <= 1; a++) {
      for (let b = -1; b <= 1; b++) {
        const next = pieces.get(key(cur.x + a, cur.y + b));
        if (next && !out.has(next.id)) {
          out.add(next.id);
          todo.push(next);
        }
      }
    }
  }
  // the animals in the pens that this fence closes
  const fenceKeys = new Set([...out].map((fid) => farm.items.find((i) => i.id === fid)!).map((f) => key(f.x, f.y)));
  for (const pen of pensOf(farm, now)) {
    const around = pen.tiles.some((tl) => {
      const [x, y] = tl.split(',').map(Number);
      return [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => fenceKeys.has(key(x + a, y + b)));
    });
    if (around) for (const a of pen.animals) out.add(a);
  }
  return [...out];
}

/** Puts something away. A field with a crop on it, and the house, stay where they are. */
export function canStore(item: Placed, farm?: Farm): boolean {
  const k = kind(item.kind);
  if (farm && isFence(item) && !fenceCanGo(farm, item.id, Date.now())) return false;
  return !(k.hidden && k.single) && !item.crop && !item.ready && !(k.fruit && (item.stage ?? 0) > 0);
}

export function store(farm: Farm, id: number): boolean {
  const item = farm.items.find((i) => i.id === id);
  if (!item || !canStore(item, farm)) return false;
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
  if (!next || !item || lacking(farm, next.cost).length) return null;
  payMats(farm, next.cost);
  item.kind = next.id;
  farm.owned[next.id] = 1;
  farm.xp += 10;
  return next;
}

/** Buys a plot next to the land the farm has. The stars are taken off by whoever asks. */
export function buyPlot(farm: Farm, plot: string): boolean {
  if (!plotsForSale(farm).includes(plot)) return false;
  farm.plots.push(plot);
  farm.xp += 10;
  return true;
}

export const plotCost = (farm: Farm): number => plotPrice(farm.plots.length);

// ----- pens -----

/** What it takes to build these pieces of fence now, and whether the farm has it. */
export function penCost(farm: Farm, pieces: Piece[], stars: number): { stars: number; wood: number; check: 'ok' | 'stars' | 'mats' | 'level' } {
  const cost = fenceCost(pieces.length, pieces.filter((p) => p.gate).length);
  const check = farmLevel(farm) < kind('fence').level ? 'level' : stars < cost.stars ? 'stars' : matCount(farm, 'wood') < cost.wood ? 'mats' : 'ok';
  return { ...cost, check };
}

/** Puts up the fence. The stars are taken off by whoever asks. Returns false (and builds nothing) if a piece does not fit. */
export function buildPen(farm: Farm, pieces: Piece[]): boolean {
  if (!pieces.length || matCount(farm, 'wood') < fenceCost(pieces.length, pieces.filter((p) => p.gate).length).wood) return false;
  const now = Date.now();
  if (!pieces.every((p) => fits(farm, kind(p.gate ? 'gate' : 'fence'), p.x, p.y, undefined, now))) return false;
  farm.mats.wood -= fenceCost(pieces.length, pieces.filter((p) => p.gate).length).wood;
  for (const p of pieces) {
    const id = p.gate ? 'gate' : 'fence';
    put(farm, id, p.x, p.y);
  }
  return true;
}

// ----- people -----

export type HireCheck = 'ok' | 'level' | 'stars';

export function canHire(farm: Farm, job: Job2, stars: number): HireCheck {
  if (farmLevel(farm) < WORKER.get(job)!.level) return 'level';
  return stars < workerPrice(farm.workers.length) ? 'stars' : 'ok';
}

/** How fast this worker works: the higher the level, the quicker. */
export const paceOf = (w: Worker): number => WORKER_PACE[Math.max(1, Math.min(WORKER_MAX, w.lvl ?? 1)) - 1];

export type UpgradeCheck = 'ok' | 'top' | 'farm' | 'stars';

/** Can this worker be raised a level: not at the top, not above what the farm's level allows, and the points are there. */
export function canUpgrade(farm: Farm, w: Worker, points: number): UpgradeCheck {
  const lvl = w.lvl ?? 1;
  if (lvl >= WORKER_MAX) return 'top';
  if (lvl >= workerCap(farmLevel(farm))) return 'farm';
  return points < upgradePrice(lvl) ? 'stars' : 'ok';
}

/** Raises a worker one level. The caller takes the points. */
export function upgrade(farm: Farm, id: number): Worker | null {
  const w = farm.workers.find((q) => q.id === id);
  if (!w || canUpgrade(farm, w, Infinity) !== 'ok') return null;
  w.lvl = (w.lvl ?? 1) + 1;
  farm.xp += 6;
  return w;
}

/** Takes on a worker, who starts beside the house. */
export function hire(farm: Farm, job: Job2): Worker {
  const home = farm.items.find((i) => i.kind === house(farm).id);
  const w: Worker = { id: farm.nextId++, job, x: (home?.x ?? 1) + 2, y: (home?.y ?? 1) + 2 };
  farm.workers.push(w);
  farm.xp += 8;
  return w;
}

// ----- fields and trees -----

/** How fast the plants grow: 1 = as designed; tests make it quicker (0 = at once). */
export const timing = { scale: 1 };

/** For the tests (a number in localStorage): 0 = at once, 0.01 = a hundred times quicker. Read every time. */
export function growScale(): number {
  try {
    const flag = typeof localStorage === 'undefined' ? null : localStorage.getItem('leerland-grow');
    if (flag !== null && flag !== '' && Number.isFinite(Number(flag))) return Number(flag);
  } catch {
    /* no storage: the real speed */
  }
  return timing.scale;
}

/** Minutes a plant needs, all in all, from the first watering to ripe: the higher the level it unlocks at, the longer. */
export const growMinutes = (level: number): number => 1 + 1.2 * level;

/** The time (ms) a plant takes to grow after one watering. */
function growStep(item: Placed): number {
  const k = kind(item.kind);
  const level = k.field ? CROP.get(item.crop!)!.level : k.level;
  const waterings = k.field ? CROP.get(item.crop!)!.water : k.water ?? 1;
  return Math.round((growMinutes(level) * 60_000 * growScale()) / waterings);
}

/** Milliseconds left until a watered plant has grown (0 = it has). */
export function growing(item: Placed, now = Date.now()): number {
  if (!(item.until && item.until > now)) return 0;
  // a clock that was put forward and back again must not leave a plant growing for days
  return Math.min(item.until - now, MOST_GROW_MS);
}

/** The longest a plant ever grows between two waterings (the slowest crop, with a margin). */
const MOST_GROW_MS = Math.round(growMinutes(40) * 60_000);

/** "3 min" or "40 s": how long a growing plant still needs */
export function minutesLeft(ms: number): string {
  return ms >= 60_000 ? `${Math.ceil(ms / 60_000)} min` : `${Math.max(1, Math.ceil(ms / 1000))} s`;
}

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
  delete item.until;
  return true;
}

export function water(farm: Farm, id: number, now = Date.now()): 'ok' | 'dry' | 'no' | 'wait' {
  const item = farm.items.find((i) => i.id === id);
  if (!item || thirst(item) <= 0) return 'no';
  if (growing(item, now)) return 'wait';
  if (farm.water <= 0) return 'dry';
  farm.water--;
  item.stage = (item.stage ?? 0) + 1;
  item.until = now + growStep(item);
  return 'ok';
}

export interface Gain {
  good: string;
  count: number;
  xp: number;
}

export function harvest(farm: Farm, id: number, now = Date.now()): Gain | null {
  const item = farm.items.find((i) => i.id === id);
  if (!item || thirst(item) !== 0 || growing(item, now)) return null;
  delete item.until;
  const k = kind(item.kind);
  const bonus = bonusOf(farm, 'silo');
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

export type FeedResult = { ok: true; xp: number; pet: boolean } | { ok: false; why: 'ready' | 'hungry' | 'no' | 'full' };

/** How long a pet has had enough after a treat (ms, before the test speed): a treat for a pet is worth points, so it cannot be given again and again. */
export const PET_FULL_MS = 45_000;

/** Gives an animal what it eats. An animal that makes something then has it ready to collect. */
export function feed(farm: Farm, id: number, now = Date.now()): FeedResult {
  const item = farm.items.find((i) => i.id === id);
  const k = item && kind(item.kind);
  if (!item || !k?.eats) return { ok: false, why: 'no' };
  if (item.ready) return { ok: false, why: 'ready' };
  if (!k.makes && growing(item, now)) return { ok: false, why: 'full' };
  if (!(farm.goods[k.eats] > 0)) return { ok: false, why: 'hungry' };
  farm.goods[k.eats]--;
  if (k.makes) {
    item.ready = true;
    return { ok: true, xp: 0, pet: false };
  }
  const xp = k.xp ?? 1;
  farm.xp += xp;
  farm.stats.produce++;
  const full = Math.round(PET_FULL_MS * growScale());
  if (full > 0) item.until = now + full;
  return { ok: true, xp, pet: true };
}

export function collect(farm: Farm, id: number): Gain | null {
  const item = farm.items.find((i) => i.id === id);
  const k = item && kind(item.kind);
  if (!item || !k?.makes || !item.ready) return null;
  item.ready = false;
  const gain: Gain = { good: k.makes, count: 1 + bonusOf(farm, 'barn'), xp: k.xp ?? 1 };
  farm.goods[gain.good] = (farm.goods[gain.good] ?? 0) + gain.count;
  farm.xp += gain.xp;
  farm.stats.produce++;
  return gain;
}

/** What the barn (more when collecting) or the silo (more when harvesting) adds: 0 when the farm has none. */
export function bonusOf(farm: Farm, which: 'barn' | 'silo'): number {
  const mine = farm.items.filter((i) => i.kind === which);
  if (mine.length) return extraOf(Math.max(...mine.map(buildingLevel)));
  // (a barn or silo put away still counts, at level 1)
  return (farm.shed[which] ?? 0) > 0 ? extraOf(1) : 0;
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
    if (thirst(item) === 0 && !growing(item)) {
      const gain = harvest(farm, item.id);
      if (gain) work.harvested.push({ id: item.id, gain });
    }
  }
  for (const item of farm.items) {
    if (thirst(item) > 0 && !growing(item) && farm.water > 0 && water(farm, item.id) === 'ok') work.watered.push(item.id);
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

/** The job of the day: the same for the same date and farm (a small repeatable choice from the kinds of job), so that a test can choose the date. */
export function dayJob(farm: Farm, ctx: PlayContext, today: number, avoid: ReadonlySet<string> = new Set()): Job {
  let a = (today * 2654435761 + (farm.seed >>> 0)) >>> 0;
  const next = (): number => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const options: Job[] = [];
  const at = (job: Omit<Job, 'id' | 'day'>): Job => ({ ...job, id: 0, day: today });
  for (const island of ctx.islands) {
    const goal = between(next, 1, 2);
    options.push(at({ type: 'island', island, goal, done: 0, water: 3 * goal, xp: 6 * goal }));
  }
  const goal = between(next, 5, 8);
  options.push(at({ type: 'stars', goal, done: 0, water: goal, xp: 2 * goal }));
  options.push(at({ type: 'three', goal: 1, done: 0, water: 4, xp: 8 }));
  if (ctx.games >= 2) {
    const g = between(next, 2, Math.min(3, ctx.games));
    options.push(at({ type: 'games', goal: g, done: 0, games: [], water: 3 * g, xp: 6 * g }));
  }
  const free = options.filter((o) => !avoid.has(`${o.type}:${o.island ?? ''}`));
  const list = free.length ? free : options;
  const job = list[Math.min(list.length - 1, Math.floor(next() * list.length))];
  job.id = farm.nextId++;
  return job;
}

/** Makes sure there is the job of today, as one more than the three ordinary jobs. */
export function ensureDayJob(farm: Farm, ctx: PlayContext, today: number): boolean {
  if (farm.jobs.some((j) => j.day === today) || farm.life?.jobDay === today) return false;
  // yesterday's job that was not finished stays, as an ordinary job (the job of the day is one more than the ordinary three, so nothing the child has begun is taken away)
  // (when there are already three ordinary jobs, an old day job that was not done is let go: the list must not grow day after day)
  let room = Math.max(0, JOB_SLOTS - farm.jobs.filter((j) => j.day === undefined).length);
  farm.jobs = farm.jobs.filter((j) => j.day === undefined || j.done >= j.goal || room-- > 0);
  for (const j of farm.jobs) delete j.day;
  const avoid = new Set(farm.jobs.map((j) => `${j.type}:${j.island ?? ''}`));
  farm.jobs.unshift(dayJob(farm, ctx, today, avoid));
  return true;
}

export function fillJobs(farm: Farm, ctx: PlayContext, rnd: Rnd, today?: number): void {
  // A job for an island the child no longer plays on (another age level) is swapped.
  farm.jobs = farm.jobs.filter((j) => j.type !== 'island' || j.done >= j.goal || ctx.islands.includes(j.island!));
  if (today !== undefined) ensureDayJob(farm, ctx, today);
  while (farm.jobs.filter((j) => j.day === undefined).length < JOB_SLOTS) farm.jobs.push(makeJob(farm, ctx, rnd));
}

export interface RoundDone {
  stars: number;
  game: string;
  island: string;
}

/** Water that every finished round brings, before the stars are counted. */
export const ROUND_WATER = 2;

export function rain(farm: Farm): number {
  return KINDS.filter((k) => k.rain && farm.items.some((i) => i.kind === k.id)).reduce((sum, k) => {
    const lvl = isUpgradable(k.id) ? Math.max(...farm.items.filter((i) => i.kind === k.id).map(buildingLevel)) : 1;
    return sum + rainAt(k.rain ?? 0, lvl);
  }, 0);
}

/** A round of a learning game is finished: the farm gets water and points, and the jobs move on. */
export function creditRound(farm: Farm, round: RoundDone): { water: number } {
  const gained = ROUND_WATER + round.stars + rain(farm);
  farm.water += gained;
  farm.life = { ...newLife(), ...farm.life, learned: (farm.life?.learned ?? 0) + gained };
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

export function claimJob(farm: Farm, jobId: number, ctx: PlayContext, rnd: Rnd, today?: number): Job | null {
  const job = farm.jobs.find((j) => j.id === jobId);
  if (!job || job.done < job.goal) return null;
  farm.jobs = farm.jobs.filter((j) => j.id !== jobId);
  if (job.day !== undefined) farm.life = { ...newLife(), ...farm.life, jobDay: job.day };
  farm.water += job.water;
  farm.xp += job.xp;
  farm.stats.jobs++;
  fillJobs(farm, ctx, rnd, today);
  return job;
}

// ----- the album -----

export function statOf(farm: Farm, stat: StatKey): number {
  switch (stat) {
    case 'level': return farmLevel(farm);
    case 'plots': return farm.plots.length;
    case 'workers': return farm.workers.length;
    case 'pens': return pensOf(farm, Date.now()).filter((p) => p.capacity > 0).length;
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
