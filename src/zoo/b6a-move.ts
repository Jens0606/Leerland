// Moving a whole enclosure (batch 6): its ground, its wall (with the gate and the level and colour of every piece), the things inside and the animals
// are lifted as one piece, can be turned in quarter turns, and are put down somewhere else (free). Pure (no screen): the screen asks `planMove` for
// what is lifted, `check` whether a place is free (it says why not), `viewOf` for a copy of the zoo with the pen at that place (to draw it while the
// child drags), and `moveEnclosure` to do it (one undo puts everything back).
import { ITEM, sizeOf } from './catalogue';
import { ENTRANCE, key, unkey, isOwned, layoutOf, type Layout } from './layout';
import { fail, type Done } from './actions';
import { animalsIn } from './habitat';
import { marks } from './b6a-tiles';
import type { WallMark } from './b6a-state';
import type { Placed, Terrain, Zoo, ZooAnimal } from './types';

export type MoveWhy = 'nothing' | 'open' | 'land' | 'path' | 'taken' | 'entrance' | 'same';

export interface MovePlan {
  exId: number;
  /** the tiles of the ground inside the wall */
  inner: Array<[number, number]>;
  /** the wall tiles: those that move with the pen, and those shared with another pen (these stay, and the pen gets a copy) */
  walls: Array<{ k: string; x: number; y: number; moves: boolean }>;
  items: Placed[];
  animals: ZooAnimal[];
  /** the corner of the box round everything, and its size */
  x0: number;
  y0: number;
  w: number;
  h: number;
}

/** Where the pen goes: the top corner of its box after it has been turned `rot` quarter turns. */
export interface Spot { ox: number; oy: number; rot: number }

const N4: Array<[number, number]> = [[1, 0], [-1, 0], [0, 1], [0, -1]];

/** What is lifted when this enclosure is picked up (null with the reason when it cannot be: it has no wall of its own on some side). */
export function planMove(zoo: Zoo, L: Layout, exId: number): MovePlan | { why: MoveWhy } {
  const ex = L.exhibits[exId];
  if (!ex || !ex.tiles.length) return { why: 'nothing' };
  const own = new Set(ex.tiles.map(([x, y]) => key(x, y)));
  for (const [x, y] of ex.tiles) for (const [dx, dy] of N4) {
    const k = key(x + dx, y + dy);
    if (!own.has(k) && !zoo.fences[k]) return { why: 'open' };
  }
  // the wall: every fence tile that touches the ground of the pen, also across a corner
  const wall = new Set<string>();
  for (const [x, y] of ex.tiles) for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    const k = key(x + dx, y + dy);
    if (zoo.fences[k]) wall.add(k);
  }
  // a piece of wall that another pen's ground also touches is shared: it stays for the other pen
  const others = new Set<string>();
  for (const o of L.exhibits) if (o.id !== exId) for (const [x, y] of o.tiles) others.add(key(x, y));
  const walls = [...wall].sort().map((k) => {
    const [x, y] = unkey(k);
    let shared = false;
    for (let dy = -1; dy <= 1 && !shared; dy++) for (let dx = -1; dx <= 1; dx++) if (others.has(key(x + dx, y + dy))) { shared = true; break; }
    return { k, x, y, moves: !shared };
  });
  let x0 = Infinity; let y0 = Infinity; let x1 = -Infinity; let y1 = -Infinity;
  for (const [x, y] of ex.tiles) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  for (const t of walls) { x0 = Math.min(x0, t.x); y0 = Math.min(y0, t.y); x1 = Math.max(x1, t.x); y1 = Math.max(y1, t.y); }
  return { exId, inner: ex.tiles.slice(), walls, items: ex.items.slice(), animals: animalsIn(zoo, L, ex), x0, y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
}

export const isPlan = (p: MovePlan | { why: MoveWhy }): p is MovePlan => 'exId' in p;

/** The size of the box after `rot` quarter turns. */
export const boxAfter = (p: MovePlan, rot: number): { w: number; h: number } => (rot % 2 ? { w: p.h, h: p.w } : { w: p.w, h: p.h });

/** The spot that keeps the middle of the pen where it is when it is turned one more quarter (from `rot` to the next one). */
export function turnSpot(p: MovePlan, s: Spot): Spot {
  const a = boxAfter(p, s.rot);
  const b = boxAfter(p, s.rot + 1);
  return { ox: s.ox + Math.trunc((a.w - b.w) / 2), oy: s.oy + Math.trunc((a.h - b.h) / 2), rot: (s.rot + 1) % 4 };
}

/** Where a tile goes. */
export function mapTile(p: MovePlan, s: Spot): (x: number, y: number) => [number, number] {
  return (x, y) => {
    let lx = x - p.x0;
    let ly = y - p.y0;
    let W = p.w;
    let H = p.h;
    for (let i = 0; i < s.rot % 4; i++) {
      const nx = H - 1 - ly;
      const ny = lx;
      lx = nx; ly = ny;
      const t = W; W = H; H = t;
    }
    return [s.ox + lx, s.oy + ly];
  };
}

/** Where a point inside a tile goes (an animal's place, in tiles with a fraction). */
export function mapPoint(p: MovePlan, s: Spot): (x: number, y: number) => [number, number] {
  return (x, y) => {
    let lx = x - p.x0;
    let ly = y - p.y0;
    let W = p.w;
    let H = p.h;
    for (let i = 0; i < s.rot % 4; i++) {
      const nx = H - ly;
      const ny = lx;
      lx = nx; ly = ny;
      const t = W; W = H; H = t;
    }
    return [s.ox + lx, s.oy + ly];
  };
}

/** The spot where the pen is now. */
export const homeSpot = (p: MovePlan): Spot => ({ ox: p.x0, oy: p.y0, rot: 0 });

/** The tiles the pen would cover at a spot (the ground and the wall), as keys. */
export function coverAt(p: MovePlan, s: Spot): { inner: string[]; walls: string[] } {
  const f = mapTile(p, s);
  return { inner: p.inner.map(([x, y]) => key(...f(x, y))), walls: p.walls.map((t) => key(...f(t.x, t.y))) };
}

/** Whether the pen can be put down at a spot: null when it can, else why not. */
export function check(zoo: Zoo, L: Layout, p: MovePlan, s: Spot): MoveWhy | null {
  const f = mapTile(p, s);
  const leaving = new Set(p.walls.filter((t) => t.moves).map((t) => t.k));
  const mine = new Set(p.items.map((i) => i.id));
  const inLayout = (x: number, y: number): boolean => x >= L.minX && y >= L.minY && x < L.minX + L.w && y < L.minY + L.h;
  const probe = (x: number, y: number, isInner: boolean): MoveWhy | null => {
    if (!isOwned(zoo, x, y)) return 'land';
    if (x === ENTRANCE.x && y === ENTRANCE.y) return 'entrance';
    const k = key(x, y);
    if (zoo.paths[k]) return 'path';
    if (zoo.fences[k] && !leaving.has(k)) return 'taken';
    if (!inLayout(x, y)) return null;
    const j = (y - L.minY) * L.w + (x - L.minX);
    const cov = L.cover[j];
    if (cov >= 0 && !mine.has(zoo.items[cov].id)) return 'taken';
    const e = L.ex[j];
    if (e >= 0 && e !== p.exId) return 'taken';
    void isInner;
    return null;
  };
  for (const [x, y] of p.inner) { const [nx, ny] = f(x, y); const w = probe(nx, ny, true); if (w) return w; }
  for (const t of p.walls) { const [nx, ny] = f(t.x, t.y); const w = probe(nx, ny, false); if (w) return w; }
  if (s.ox === p.x0 && s.oy === p.y0 && s.rot % 4 === 0) return 'same';
  return null;
}

interface Snap {
  ground: Array<[string, Terrain | undefined]>;
  fences: Array<[string, Zoo['fences'][string] | undefined]>;
  marks: Array<[string, WallMark | undefined]>;
  items: Array<{ id: number; x: number; y: number; f?: boolean }>;
  animals: Array<{ id: number; x: number; y: number; tx: number; ty: number }>;
  litter: Array<[string, number | undefined]>;
}

const copyMark = (m: WallMark | undefined): WallMark | undefined => (m ? { ...m } : undefined);

/** What the pen looks like when moved: the new ground, wall (and marks), things and animals, worked out from the zoo as it is. */
function result(zoo: Zoo, p: MovePlan, s: Spot): { rm: { ground: string[]; fences: string[]; litter: string[] }; put: { ground: Array<[string, Terrain | undefined]>; fences: Array<[string, Zoo['fences'][string], WallMark | undefined]>; items: Array<{ id: number; x: number; y: number; f: boolean }>; animals: Array<{ id: number; x: number; y: number; tx: number; ty: number }>; litter: Array<[string, number]> } } {
  const f = mapTile(p, s);
  const fp = mapPoint(p, s);
  const rm = { ground: p.inner.map(([x, y]) => key(x, y)), fences: p.walls.filter((t) => t.moves).map((t) => t.k), litter: [] as string[] };
  const put = { ground: [] as Array<[string, Terrain | undefined]>, fences: [] as Array<[string, Zoo['fences'][string], WallMark | undefined]>, items: [] as Array<{ id: number; x: number; y: number; f: boolean }>, animals: [] as Array<{ id: number; x: number; y: number; tx: number; ty: number }>, litter: [] as Array<[string, number]> };
  for (const [x, y] of p.inner) {
    const k = key(x, y);
    put.ground.push([key(...f(x, y)), zoo.ground[k]]);
    if (zoo.litter[k]) { rm.litter.push(k); put.litter.push([key(...f(x, y)), zoo.litter[k]]); }
  }
  for (const t of p.walls) put.fences.push([key(...f(t.x, t.y)), { ...zoo.fences[t.k] }, copyMark(marks(zoo)[t.k])]);
  for (const it of p.items) {
    const def = ITEM.get(it.kind);
    const fpz = def ? sizeOf(def, it) : { w: 1, h: 1 };
    let nx = Infinity; let ny = Infinity;
    for (let dy = 0; dy < fpz.h; dy++) for (let dx = 0; dx < fpz.w; dx++) { const [tx, ty] = f(it.x + dx, it.y + dy); nx = Math.min(nx, tx); ny = Math.min(ny, ty); }
    put.items.push({ id: it.id, x: nx, y: ny, f: s.rot % 2 ? !it.f : Boolean(it.f) });
  }
  for (const a of p.animals) {
    const [x, y] = fp(a.x, a.y);
    const [tx, ty] = fp(a.tx, a.ty);
    put.animals.push({ id: a.id, x, y, tx, ty });
  }
  return { rm, put };
}

/** A copy of the zoo with the pen at a spot (whether or not it can stand there): to draw the pen where the child is holding it. Nothing in `zoo` changes. */
export function viewOf(zoo: Zoo, p: MovePlan, s: Spot): Zoo {
  const r = result(zoo, p, s);
  const ground = { ...zoo.ground };
  const fences = { ...zoo.fences };
  const walls = { ...zoo.extra.b6a.walls };
  const litter = { ...zoo.litter };
  for (const k of r.rm.ground) delete ground[k];
  for (const k of r.rm.fences) { delete fences[k]; delete walls[k]; }
  for (const k of r.rm.litter) delete litter[k];
  for (const [k, g] of r.put.ground) { if (g) ground[k] = g; else delete ground[k]; }
  for (const [k, fe, m] of r.put.fences) { fences[k] = fe; if (m) walls[k] = m; else delete walls[k]; }
  for (const [k, n] of r.put.litter) litter[k] = n;
  const byItem = new Map(r.put.items.map((i) => [i.id, i]));
  const byAnimal = new Map(r.put.animals.map((a) => [a.id, a]));
  const items = zoo.items.map((it) => {
    const n = byItem.get(it.id);
    if (!n) return it;
    const c: Placed = { ...it, x: n.x, y: n.y };
    if (n.f) c.f = true; else delete c.f;
    return c;
  });
  const animals = zoo.animals.map((a) => { const n = byAnimal.get(a.id); return n ? { ...a, x: n.x, y: n.y, tx: n.tx, ty: n.ty } : a; });
  return { ...zoo, ground, fences, litter, items, animals, extra: { ...zoo.extra, b6a: { ...zoo.extra.b6a, walls } }, rev: zoo.rev + 1 };
}

/** Puts the pen down at a spot. Free. One undo takes it back to where it was (when nothing has been built in the way since). */
export function moveEnclosure(zoo: Zoo, exId: number, s: Spot): Done {
  const L = layoutOf(zoo);
  const p = planMove(zoo, L, exId);
  if (!isPlan(p)) return fail(p.why === 'open' ? 'blocked' : 'nothing');
  const why = check(zoo, L, p, s);
  if (why === 'same') return fail('nothing');
  if (why) return fail(why === 'land' ? 'outside' : why === 'path' ? 'path' : why === 'entrance' ? 'entrance' : 'taken');
  const r = result(zoo, p, s);
  const snap: Snap = { ground: [], fences: [], marks: [], items: [], animals: [], litter: [] };
  const touched = new Set<string>([...r.rm.ground, ...r.rm.fences, ...r.put.ground.map((x) => x[0]), ...r.put.fences.map((x) => x[0]), ...r.rm.litter, ...r.put.litter.map((x) => x[0])]);
  for (const k of touched) {
    snap.ground.push([k, zoo.ground[k]]);
    snap.fences.push([k, zoo.fences[k] ? { ...zoo.fences[k] } : undefined]);
    snap.marks.push([k, copyMark(marks(zoo)[k])]);
    snap.litter.push([k, zoo.litter[k]]);
  }
  for (const i of r.put.items) { const it = zoo.items.find((o) => o.id === i.id)!; snap.items.push({ id: it.id, x: it.x, y: it.y, ...(it.f ? { f: true } : {}) }); }
  for (const a of p.animals) snap.animals.push({ id: a.id, x: a.x, y: a.y, tx: a.tx, ty: a.ty });
  // lift ...
  for (const k of r.rm.ground) delete zoo.ground[k];
  for (const k of r.rm.fences) { delete zoo.fences[k]; delete marks(zoo)[k]; }
  for (const k of r.rm.litter) delete zoo.litter[k];
  // ... and put down
  for (const [k, g] of r.put.ground) { if (g) zoo.ground[k] = g; else delete zoo.ground[k]; }
  for (const [k, fe, m] of r.put.fences) { zoo.fences[k] = fe; if (m) marks(zoo)[k] = m; else delete marks(zoo)[k]; }
  for (const [k, n] of r.put.litter) zoo.litter[k] = n;
  for (const i of r.put.items) { const it = zoo.items.find((o) => o.id === i.id)!; it.x = i.x; it.y = i.y; if (i.f) it.f = true; else delete it.f; }
  for (const n of r.put.animals) { const a = zoo.animals.find((o) => o.id === n.id)!; a.x = n.x; a.y = n.y; a.tx = n.tx; a.ty = n.ty; a.wait = 0; }
  zoo.extra.b6a.moved++;
  const vacated = new Set(r.rm.fences);
  settle(zoo, vacated);
  zoo.rev++;
  const after = r;
  return {
    ok: true, cost: 0,
    undo: () => {
      // only when the pen is still as it was put down
      for (const [k, fe] of after.put.fences) if (!zoo.fences[k] || zoo.fences[k].k !== fe.k || Boolean(zoo.fences[k].gate) !== Boolean(fe.gate)) return false;
      for (const i of after.put.items) { const it = zoo.items.find((o) => o.id === i.id); if (!it || it.x !== i.x || it.y !== i.y) return false; }
      for (const [k] of after.put.fences) { delete zoo.fences[k]; delete marks(zoo)[k]; }
      for (const [k] of after.put.ground) delete zoo.ground[k];
      for (const [k] of after.put.litter) delete zoo.litter[k];
      for (const [k, g] of snap.ground) if (g) zoo.ground[k] = g; else delete zoo.ground[k];
      for (const [k, fe] of snap.fences) if (fe) zoo.fences[k] = fe; else delete zoo.fences[k];
      for (const [k, m] of snap.marks) if (m) marks(zoo)[k] = m; else delete marks(zoo)[k];
      for (const [k, n] of snap.litter) if (n) zoo.litter[k] = n; else delete zoo.litter[k];
      for (const i of snap.items) { const it = zoo.items.find((o) => o.id === i.id); if (it) { it.x = i.x; it.y = i.y; if (i.f) it.f = true; else delete it.f; } }
      for (const n of snap.animals) { const a = zoo.animals.find((o) => o.id === n.id); if (a) { a.x = n.x; a.y = n.y; a.tx = n.tx; a.ty = n.ty; a.wait = 0; } }
      zoo.extra.b6a.moved = Math.max(0, zoo.extra.b6a.moved - 1);
      settle(zoo, new Set());
      zoo.rev++;
      return true;
    },
  };
}

/** After a move the numbers of the pens have changed: whoever was heading for a pen looks again, and nobody is left standing on a tile that is a wall now. */
function settle(zoo: Zoo, vacated: Set<string>): void {
  for (const m of zoo.staff) {
    const gone = vacated.has(key(Math.floor(m.x), Math.floor(m.y)));
    if (m.job || gone) { m.job = null; m.route = []; m.busy = 0; }
    if (gone) { m.x = ENTRANCE.x + 0.5; m.y = ENTRANCE.y + 0.5; }
  }
  for (const v of zoo.visitors) if (v.plan.type === 'view') { v.plan = { type: 'wander' }; v.route = []; }
}
