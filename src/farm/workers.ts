// The life on the farm: the people who work (walking to a job, doing it), the
// animals that wander in their pens, and the work done while the farm was
// closed. The rules only; the drawing lives elsewhere.
import { KIND, type Mat } from './catalogue';
import { NODE_GIVES, hit, key, nodeAt, plotOrigin, tileOwned, unkey, type NodeKind } from './land';
import { addMat, collect, paceOf, feed, growing, harvest, matCount, storeRoom, thirst, water, type Farm, type Placed, type Worker } from './logic';
import { penAt, pensOf, roomOf } from './pens';

export interface Spot {
  x: number;
  y: number;
}

export type TaskType = 'chop' | 'mine' | 'water' | 'harvest' | 'feed' | 'collect';

export interface Task {
  type: TaskType;
  /** the tile worked on, or the tile the thing stands on */
  at: Spot;
  itemId?: number;
  path: Spot[];
}

/** What a worker is doing now. Not kept when the farm is closed. */
export interface Run {
  task?: Task;
  /** time spent on the stroke or job in hand */
  work: number;
  /** time to wait before looking for something to do */
  idle: number;
  /** why nothing is being done */
  reason?: 'full' | 'dry' | 'nothing';
  /** the way the worker faces (a tile step) */
  face: Spot;
}

/** What a worker brings home or does, for the little shows. */
export type Event =
  | { type: 'swing'; at: Spot }
  | { type: 'mat'; mat: Mat; n: number; at: Spot }
  | { type: 'good'; good: string; n: number; at: Spot }
  | { type: 'water'; at: Spot }
  | { type: 'fed'; at: Spot };

/** a beginner walks and works slowly: the pace of the worker's level multiplies these */
export const SPEED = 2.4;
export const STROKE = 1.2;
const REACH = 3200;

export const newRun = (): Run => ({ work: 0, idle: 0.2, face: { x: 1, y: 1 } });

/** Whether people can walk over a tile now. */
export function walkable(farm: Farm, x: number, y: number, now: number): boolean {
  if (nodeAt(farm, x, y, now)) return false;
  for (const i of farm.items) {
    const k = KIND.get(i.kind)!;
    if (x < i.x || x >= i.x + k.w || y < i.y || y >= i.y + k.h) continue;
    if (k.field || k.gate || k.eats || k.size || k.id === 'path' || k.cat === 'fun' && k.price <= 4) continue;
    return false;
  }
  return true;
}

const DIRS: Spot[] = [{ x: 1, y: 0 }, { x: 0, y: 1 }, { x: -1, y: 0 }, { x: 0, y: -1 }];

/** The shortest walk from a tile to a tile that `goal` likes (or null, if there is none close by). */
export function walkTo(farm: Farm, from: Spot, goal: (x: number, y: number) => boolean, now: number): Spot[] | null {
  const start = { x: Math.round(from.x), y: Math.round(from.y) };
  const prev = new Map<string, string | null>([[key(start.x, start.y), null]]);
  const queue: Spot[] = [start];
  let head = 0;
  while (head < queue.length && head < REACH) {
    const cur = queue[head++];
    if (goal(cur.x, cur.y)) {
      const path: Spot[] = [];
      for (let k: string | null | undefined = key(cur.x, cur.y); k; k = prev.get(k)) path.unshift(unkey(k));
      path.shift();
      return path;
    }
    for (const d of DIRS) {
      const nx = cur.x + d.x;
      const ny = cur.y + d.y;
      const k = key(nx, ny);
      if (prev.has(k) || !walkable(farm, nx, ny, now)) continue;
      prev.set(k, key(cur.x, cur.y));
      queue.push({ x: nx, y: ny });
    }
  }
  return null;
}

/** The animals a herder can look after: those with something to collect, and those that can be fed. */
function animalJobs(farm: Farm): Array<{ item: Placed; type: 'feed' | 'collect' }> {
  const out: Array<{ item: Placed; type: 'feed' | 'collect' }> = [];
  for (const i of farm.items) {
    const k = KIND.get(i.kind)!;
    if (!k.makes) continue;
    if (i.ready) out.push({ item: i, type: 'collect' });
    else if (k.eats && (farm.goods[k.eats] ?? 0) > 0) out.push({ item: i, type: 'feed' });
  }
  return out;
}

/** What this worker should do next, and the way there. */
export function chooseTask(farm: Farm, w: Worker, now: number): { task?: Task; reason?: Run['reason'] } {
  const from = { x: w.x, y: w.y };
  const spots = (items: Placed[]) => {
    const m = new Map<string, Placed>();
    for (const i of items) {
      const k = KIND.get(i.kind)!;
      for (let dx = 0; dx < k.w; dx++) for (let dy = 0; dy < k.h; dy++) m.set(key(i.x + dx, i.y + dy), i);
    }
    return m;
  };
  const search = (spot: (x: number, y: number) => { type: TaskType; at: Spot; itemId?: number } | null): Task | undefined => {
    let found: { type: TaskType; at: Spot; itemId?: number } | null = null;
    const path = walkTo(farm, from, (x, y) => {
      found = spot(x, y);
      return Boolean(found);
    }, now);
    return path && found ? { ...(found as { type: TaskType; at: Spot; itemId?: number }), path } : undefined;
  };

  // a miner who has been sent down the mine is down there (see mine.ts)
  if (w.job === 'miner' && farm.mine?.crew[w.id]) return { reason: 'nothing' };
  if (w.job === 'lumberjack' || w.job === 'miner') {
    const wanted: NodeKind[] = w.job === 'lumberjack' ? ['tree'] : ['rock', 'clay'];
    const mat = (k: NodeKind): Mat => (k === 'tree' ? 'wood' : k === 'rock' ? 'stone' : 'clay');
    if (wanted.every((k) => matCount(farm, mat(k)) >= storeRoom(farm))) return { reason: 'full' };
    const task = search((x, y) => {
      for (const d of DIRS) {
        const k = nodeAt(farm, x + d.x, y + d.y, now);
        if (k && wanted.includes(k) && matCount(farm, mat(k)) < storeRoom(farm)) return { type: w.job === 'lumberjack' ? 'chop' : 'mine', at: { x: x + d.x, y: y + d.y } };
      }
      return null;
    });
    return task ? { task } : { reason: 'nothing' };
  }

  if (w.job === 'herder') {
    const jobs = animalJobs(farm);
    if (!jobs.length) return { reason: 'nothing' };
    const by = new Map(jobs.map((j) => [j.item.id, j]));
    const where = spots(jobs.map((j) => j.item));
    const task = search((x, y) => {
      for (const t of [{ x, y }, ...DIRS.map((d) => ({ x: x + d.x, y: y + d.y }))]) {
        const item = where.get(key(t.x, t.y));
        if (item) return { type: by.get(item.id)!.type, at: { x: item.x, y: item.y }, itemId: item.id };
      }
      return null;
    });
    return task ? { task } : { reason: 'nothing' };
  }

  // gardener: ripe things first would need two searches; one search finds the nearest of either
  const needs = farm.items.filter((i) => {
    const t = thirst(i);
    if (growing(i, now)) return false;
    return t === 0 || (t > 0 && farm.water > 0);
  });
  if (!needs.length) return { reason: farm.items.some((i) => thirst(i) > 0 && !growing(i, now)) ? 'dry' : 'nothing' };
  const where = spots(needs);
  const task = search((x, y) => {
    for (const t of [{ x, y }, ...DIRS.map((d) => ({ x: x + d.x, y: y + d.y }))]) {
      const item = where.get(key(t.x, t.y));
      if (item) return { type: thirst(item) === 0 ? 'harvest' : 'water', at: { x: item.x, y: item.y }, itemId: item.id };
    }
    return null;
  });
  return task ? { task } : { reason: 'nothing' };
}

/** Moves a worker along its way and does the work when it gets there. Returns what happened. */
export function stepWorker(farm: Farm, w: Worker, run: Run, dt: number, now: number): Event[] {
  const events: Event[] = [];
  if (!run.task) {
    run.idle -= dt;
    if (run.idle > 0) return events;
    const next = chooseTask(farm, w, now);
    run.task = next.task;
    run.reason = next.reason;
    run.work = 0;
    run.idle = next.task ? 0 : 2;
    return events;
  }
  const task = run.task;
  if (task.path.length) {
    let left = SPEED * paceOf(w) * dt;
    while (left > 0 && task.path.length) {
      const to = task.path[0];
      const dx = to.x - w.x;
      const dy = to.y - w.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 0.001) run.face = { x: Math.sign(dx), y: Math.sign(dy) };
      if (dist <= left) {
        w.x = to.x;
        w.y = to.y;
        task.path.shift();
        left -= dist;
      } else {
        w.x += (dx / dist) * left;
        w.y += (dy / dist) * left;
        left = 0;
      }
    }
    return events;
  }
  // at the place: turn to the work, and do a stroke now and then
  const dx = task.at.x - Math.round(w.x);
  const dy = task.at.y - Math.round(w.y);
  if (dx || dy) run.face = { x: Math.sign(dx), y: Math.sign(dy) };
  run.work += dt * paceOf(w);
  if (run.work < STROKE) return events;
  run.work = 0;
  events.push({ type: 'swing', at: task.at });
  switch (task.type) {
    case 'chop':
    case 'mine': {
      const fell = hit(farm, task.at.x, task.at.y, now, NODE_GIVES);
      if (!fell) {
        if (!nodeAt(farm, task.at.x, task.at.y, now)) run.task = undefined;
        break;
      }
      const mat: Mat = fell.kind === 'tree' ? 'wood' : fell.kind === 'rock' ? 'stone' : 'clay';
      const n = addMat(farm, mat, fell.gives);
      farm.stats.gathered += n;
      events.push({ type: 'mat', mat, n, at: task.at });
      run.task = undefined;
      break;
    }
    case 'water': {
      if (task.itemId !== undefined && thirst(farm.items.find((i) => i.id === task.itemId)!) > 0 && water(farm, task.itemId, now) === 'ok') events.push({ type: 'water', at: task.at });
      run.task = undefined;
      break;
    }
    case 'harvest': {
      const gain = task.itemId === undefined ? null : harvest(farm, task.itemId, now);
      if (gain) events.push({ type: 'good', good: gain.good, n: gain.count, at: task.at });
      run.task = undefined;
      break;
    }
    case 'feed': {
      if (task.itemId !== undefined && feed(farm, task.itemId).ok) events.push({ type: 'fed', at: task.at });
      run.task = undefined;
      break;
    }
    case 'collect': {
      const gain = task.itemId === undefined ? null : collect(farm, task.itemId);
      if (gain) events.push({ type: 'good', good: gain.good, n: gain.count, at: task.at });
      run.task = undefined;
      break;
    }
  }
  return events;
}

// ----- animals -----

/** An animal takes a step to a free tile next to it, inside its own pen. Returns where, or null. */
export function wander(farm: Farm, item: Placed, now: number, rnd: () => number): Spot | null {
  if (roomOf(item) === 0) {
    // pets and bees stay on the farm's own land and out of the way
    const options = DIRS.map((d) => ({ x: item.x + d.x, y: item.y + d.y })).filter((s) => tileOwned(farm, s.x, s.y) && walkable(farm, s.x, s.y, now) && !farm.items.some((i) => i.id !== item.id && i.x === s.x && i.y === s.y));
    if (!options.length || KIND.get(item.kind)!.id === 'bees') return null;
    return options[Math.floor(rnd() * options.length)];
  }
  const pen = penAt(pensOf(farm, now), item.x, item.y);
  if (!pen) return null;
  const inside = new Set(pen.tiles);
  const taken = new Set(farm.items.filter((i) => i.id !== item.id).map((i) => key(i.x, i.y)));
  const options = DIRS.map((d) => ({ x: item.x + d.x, y: item.y + d.y })).filter((s) => inside.has(key(s.x, s.y)) && !taken.has(key(s.x, s.y)) && !nodeAt(farm, s.x, s.y, now) && walkable(farm, s.x, s.y, now));
  if (!options.length) return null;
  return options[Math.floor(rnd() * options.length)];
}

// ----- while the farm was closed -----

/** One unit of gathered material takes this long, in seconds. */
export const SECONDS_PER_UNIT = 10;
/** Work is only counted for this long. */
export const AWAY_MAX = 6 * 3600;

export interface Away {
  wood: number;
  stone: number;
  clay: number;
}

/** The wild things that stand near the farm: what a worker can still bring in. */
function wildNear(farm: Farm, now: number): Record<NodeKind, number> {
  const out: Record<NodeKind, number> = { tree: 0, rock: 0, clay: 0 };
  const xs = farm.plots.map((p) => plotOrigin(p).x);
  const ys = farm.plots.map((p) => plotOrigin(p).y);
  const reach = 14;
  for (let x = Math.min(...xs) - reach; x <= Math.max(...xs) + 8 + reach; x++) {
    for (let y = Math.min(...ys) - reach; y <= Math.max(...ys) + 8 + reach; y++) {
      const k = nodeAt(farm, x, y, now);
      if (k) out[k]++;
    }
  }
  return out;
}

/**
 * Woodcutters and miners go on working while the app is closed (for up to six
 * hours), as far as there is something close by to cut and room to keep it.
 */
export function catchUp(farm: Farm, seconds: number, now: number): Away {
  const away: Away = { wood: 0, stone: 0, clay: 0 };
  const time = Math.min(Math.max(0, seconds), AWAY_MAX);
  const jobs = farm.workers.filter((w) => w.job === 'lumberjack' || (w.job === 'miner' && !farm.mine?.crew[w.id]));
  if (!jobs.length || time < SECONDS_PER_UNIT) return away;
  const wild = wildNear(farm, now);
  for (const w of jobs) {
    // a slow worker brings less home
    const each = Math.floor((time * paceOf(w)) / SECONDS_PER_UNIT);
    if (w.job === 'lumberjack') {
      const n = Math.min(each, wild.tree * NODE_GIVES);
      const got = addMat(farm, 'wood', n);
      wild.tree -= Math.ceil(got / NODE_GIVES);
      away.wood += got;
    } else {
      let left = each;
      for (const [k, mat] of [['rock', 'stone'], ['clay', 'clay']] as Array<[NodeKind, 'stone' | 'clay']>) {
        const n = Math.min(Math.ceil(each / 2), left, wild[k] * NODE_GIVES);
        const got = addMat(farm, mat, n);
        wild[k] -= Math.ceil(got / NODE_GIVES);
        away[mat] += got;
        left -= got;
      }
    }
  }
  farm.stats.gathered += away.wood + away.stone + away.clay;
  return away;
}

