// Pens that grow and shrink, and the room for decorations (batch 7b). A pen can be made one row (or column) bigger on any side, or one row smaller when that row
// is empty; the wall (with its level and colour), the gate and the ground move with it. Each pen has a limited number of decoration tiles; every item costs its
// footprint and adds popularity, and so does every animal. A pen that already has more than its room keeps all of it (it just cannot add more). Pure; numbers in zoo-config.ts.
import { ITEM, type Item } from './catalogue';
import { speciesOf } from './data';
import { appealBonus } from './b7a-animals';
import { ENTRANCE, idx, inside, isOwned, key, layoutOf, type Exhibit, type Layout } from './layout';
import { marks } from './b6a-tiles';
import type { WallMark } from './b6a-state';
import { animalsIn } from './habitat';
import { B7B_CONFIG as C } from './zoo-config';
import type { Terrain, Zoo } from './types';

export type Side = 'N' | 'E' | 'S' | 'W';
export const SIDES: readonly Side[] = ['N', 'E', 'S', 'W'];
export type PenWhy = 'shape' | 'shared' | 'land' | 'taken' | 'path' | 'entrance' | 'big' | 'small' | 'item' | 'animal' | 'money' | 'nothing';

/** The box of a pen's ground and the wall ring round it; null when the pen is not a plain rectangle with a closed wall (it cannot grow or shrink then). */
export interface PenBox { x0: number; y0: number; x1: number; y1: number; w: number; h: number }
export function penBox(zoo: Pick<Zoo, 'fences'>, ex: Pick<Exhibit, 'tiles'>): PenBox | null {
  if (!ex.tiles.length) return null;
  let x0 = Infinity; let y0 = Infinity; let x1 = -Infinity; let y1 = -Infinity;
  for (const [x, y] of ex.tiles) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  const w = x1 - x0 + 1;
  const h = y1 - y0 + 1;
  if (ex.tiles.length !== w * h) return null;
  for (let x = x0 - 1; x <= x1 + 1; x++) for (let y = y0 - 1; y <= y1 + 1; y++) {
    if (x >= x0 && x <= x1 && y >= y0 && y <= y1) continue;
    if (!zoo.fences[key(x, y)]) return null;
  }
  return { x0, y0, x1, y1, w, h };
}

/** The tiles of the wall line on a side (the ring tile column or row, corners included), the strip of ground next to it, and the step outward. */
function lines(b: PenBox, side: Side): { line: Array<[number, number]>; inner: Array<[number, number]>; out: Array<[number, number]>; step: [number, number]; len: number } {
  const dx = side === 'E' ? 1 : side === 'W' ? -1 : 0;
  const dy = side === 'S' ? 1 : side === 'N' ? -1 : 0;
  const line: Array<[number, number]> = [];
  const inner: Array<[number, number]> = [];
  const out: Array<[number, number]> = [];
  const horiz = dx !== 0;
  const fixedIn = side === 'E' ? b.x1 : side === 'W' ? b.x0 : side === 'S' ? b.y1 : b.y0;
  const lo = horiz ? b.y0 - 1 : b.x0 - 1;
  const hi = horiz ? b.y1 + 1 : b.x1 + 1;
  const sign = dx + dy;
  for (let t = lo; t <= hi; t++) {
    const at = (c: number): [number, number] => (horiz ? [c, t] : [t, c]);
    line.push(at(fixedIn + sign));
    out.push(at(fixedIn + 2 * sign));
    if (t > lo && t < hi) inner.push(at(fixedIn));
  }
  return { line, inner, out, step: [dx, dy], len: hi - lo - 1 };
}

/** The tiles that a row on a side would use (`grow`: the new strip of ground and the new wall line beyond it) and the row that would be given back (`shrink`: the strip of ground next to the wall); null when the pen has no plain shape. For the picture of what is about to change. */
export function sideTiles(zoo: Pick<Zoo, 'fences'>, ex: Pick<Exhibit, 'tiles'>, side: Side): { grow: Array<[number, number]>; shrink: Array<[number, number]> } | null {
  const b = penBox(zoo, ex);
  if (!b) return null;
  const { line, inner, out } = lines(b, side);
  return { grow: [...line.slice(1, -1), ...out], shrink: inner };
}

const sizeAcross = (b: PenBox, side: Side): number => (side === 'E' || side === 'W' ? b.w : b.h);
export const rowTiles = (b: PenBox, side: Side): number => (side === 'E' || side === 'W' ? b.h : b.w);

/** The dollars a new row costs, and what taking one away gives back. */
export const growPrice = (b: PenBox, side: Side): number => rowTiles(b, side) * C.pen.expandPerTile;
export const shrinkRefund = (b: PenBox, side: Side): number => Math.round(rowTiles(b, side) * C.pen.expandPerTile * C.pen.refundShare);

const mk = (zoo: Pick<Zoo, 'extra'>, k: string): WallMark | undefined => marks(zoo)[k];

/** Why a pen cannot get a row on a side (null when it can). */
export function growWhy(zoo: Zoo, L: Layout, exId: number, side: Side): PenWhy | null {
  const ex = L.exhibits[exId];
  if (!ex) return 'nothing';
  const b = penBox(zoo, ex);
  if (!b) return 'shape';
  if (sizeAcross(b, side) >= C.pen.maxSide) return 'big';
  const { line, out } = lines(b, side);
  // the wall line moves: it must not be a wall that another pen's ground also touches (it would take that pen's wall away)
  for (const [x, y] of line) for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    const nx = x + dx; const ny = y + dy;
    if (inside(L, nx, ny) && L.ex[idx(L, nx, ny)] >= 0 && L.ex[idx(L, nx, ny)] !== exId) return 'shared';
  }
  for (let i = 0; i < out.length; i++) {
    const [x, y] = out[i];
    const gate = Boolean(zoo.fences[key(line[i][0], line[i][1])]?.gate);
    if (!isOwned(zoo, x, y)) return 'land';
    if (x === ENTRANCE.x && y === ENTRANCE.y) return 'entrance';
    const k = key(x, y);
    if (zoo.fences[k]) return 'taken';
    if (zoo.paths[k] && !gate) return 'path';
    if (inside(L, x, y)) {
      const j = idx(L, x, y);
      if (L.cover[j] >= 0) return 'taken';
      if (L.ex[j] >= 0) return 'taken';
    }
  }
  return null;
}

/** Why a pen cannot lose a row on a side (null when it can: the row must be empty of things and animals, and the pen stays at least `minSide` across). */
export function shrinkWhy(zoo: Zoo, L: Layout, exId: number, side: Side): PenWhy | null {
  const ex = L.exhibits[exId];
  if (!ex) return 'nothing';
  const b = penBox(zoo, ex);
  if (!b) return 'shape';
  if (sizeAcross(b, side) <= C.pen.minSide) return 'small';
  const { line, inner } = lines(b, side);
  for (const [x, y] of line) for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    const nx = x + dx; const ny = y + dy;
    if (inside(L, nx, ny) && L.ex[idx(L, nx, ny)] >= 0 && L.ex[idx(L, nx, ny)] !== exId) return 'shared';
  }
  const strip = new Set(inner.map(([x, y]) => key(x, y)));
  for (const [x, y] of inner) if (inside(L, x, y) && L.cover[idx(L, x, y)] >= 0) return 'item';
  for (const a of zoo.animals) if (strip.has(key(Math.floor(a.x), Math.floor(a.y)))) return 'animal';
  return null;
}

interface Snap { fences: Array<[string, Zoo['fences'][string] | undefined]>; marks: Array<[string, WallMark | undefined]>; ground: Array<[string, Terrain | undefined]>; litter: Array<[string, number | undefined]>; staff: Array<[number, number, number]> }
export type PenDone = { ok: true; cost: number; undo: () => boolean } | { ok: false; why: PenWhy };

const snapshot = (zoo: Zoo, ks: Iterable<string>): Snap => {
  const s: Snap = { fences: [], marks: [], ground: [], litter: [], staff: [] };
  for (const k of ks) {
    s.fences.push([k, zoo.fences[k] ? { ...zoo.fences[k] } : undefined]);
    const m = mk(zoo, k);
    s.marks.push([k, m ? { ...m } : undefined]);
    s.ground.push([k, zoo.ground[k]]);
    s.litter.push([k, zoo.litter[k]]);
  }
  return s;
};
function restore(zoo: Zoo, s: Snap): void {
  for (const [k, f] of s.fences) if (f) zoo.fences[k] = f; else delete zoo.fences[k];
  for (const [k, m] of s.marks) if (m) marks(zoo)[k] = m; else delete marks(zoo)[k];
  for (const [k, g] of s.ground) if (g) zoo.ground[k] = g; else delete zoo.ground[k];
  for (const [k, n] of s.litter) if (n) zoo.litter[k] = n; else delete zoo.litter[k];
  zoo.rev++;
}
/** Staff standing on a tile that is a wall now go back to the entrance. */
function settleStaff(zoo: Zoo, walls: Set<string>): void {
  for (const m of zoo.staff) {
    if (walls.has(key(Math.floor(m.x), Math.floor(m.y)))) { m.job = null; m.route = []; m.busy = 0; m.x = ENTRANCE.x + 0.5; m.y = ENTRANCE.y + 0.5; }
  }
}

/** The ground that the pen mostly has (the new row gets it). */
const dominant = (zoo: Pick<Zoo, 'ground'>, ex: Pick<Exhibit, 'tiles'>): Terrain => {
  const n = new Map<Terrain, number>();
  for (const [x, y] of ex.tiles) { const t = zoo.ground[key(x, y)] ?? 'grass'; n.set(t, (n.get(t) ?? 0) + 1); }
  let best: Terrain = 'grass'; let bn = -1;
  for (const [t, c] of n) if (c > bn) { best = t; bn = c; }
  return best;
};

/** One row more on a side: the wall moves out (gate, level and colour with it), the old wall row becomes ground. Costs dollars. */
export function growPen(zoo: Zoo, exId: number, side: Side): PenDone {
  const L = layoutOf(zoo);
  const why = growWhy(zoo, L, exId, side);
  if (why) return { ok: false, why };
  const ex = L.exhibits[exId];
  const b = penBox(zoo, ex)!;
  const price = growPrice(b, side);
  if (zoo.dollars < price) return { ok: false, why: 'money' };
  const { line, out } = lines(b, side);
  const strip = line.slice(1, -1);
  const touched = [...line, ...out].map(([x, y]) => key(x, y));
  const snap = snapshot(zoo, touched);
  const gnd = dominant(zoo, ex);
  const keep = new Map<string, { f: Zoo['fences'][string]; m?: WallMark }>();
  line.forEach(([x, y], i) => { const f = zoo.fences[key(x, y)]; if (f) keep.set(key(out[i][0], out[i][1]), { f: { ...f }, m: mk(zoo, key(x, y)) ? { ...mk(zoo, key(x, y))! } : undefined }); });
  // (the old wall tiles of the row become ground of the pen; the two corners stay, they now belong to the sides)
  for (const [x, y] of strip) {
    const k = key(x, y);
    delete zoo.fences[k]; delete marks(zoo)[k];
    zoo.ground[k] = gnd;
  }
  for (const [k, v] of keep) { zoo.fences[k] = v.f; if (v.m) marks(zoo)[k] = v.m; else delete marks(zoo)[k]; }
  zoo.dollars -= price;
  zoo.extra.b7b.grown++;
  settleStaff(zoo, new Set(strip.map(([x, y]) => key(x, y))));
  zoo.rev++;
  return {
    ok: true, cost: price,
    undo: () => {
      // only while the pen still is as it was left: the new wall is there and the row is still empty
      for (const k of keep.keys()) if (!zoo.fences[k]) return false;
      for (const [x, y] of strip) if (zoo.fences[key(x, y)] || zoo.items.some((it) => { const d = ITEM.get(it.kind); return d && x >= it.x && y >= it.y && x < it.x + d.w && y < it.y + d.h; })) return false;
      restore(zoo, snap);
      zoo.dollars += price;
      zoo.extra.b7b.grown = Math.max(0, zoo.extra.b7b.grown - 1);
      return true;
    },
  };
}

/** One row less on a side (the row must be empty): the wall moves in, and a part of the dollars comes back. */
export function shrinkPen(zoo: Zoo, exId: number, side: Side): PenDone {
  const L = layoutOf(zoo);
  const why = shrinkWhy(zoo, L, exId, side);
  if (why) return { ok: false, why };
  const ex = L.exhibits[exId];
  const b = penBox(zoo, ex)!;
  const refund = shrinkRefund(b, side);
  const { line, inner } = lines(b, side);
  const touched = [...line, ...inner].map(([x, y]) => key(x, y));
  const snap = snapshot(zoo, touched);
  // the new wall stands on the row that is taken from the pen (same kind, gate, level and colour as the old wall tile next to it); the old line goes
  const innerSet = new Set(inner.map(([x, y]) => key(x, y)));
  const copy = new Map<string, { f: Zoo['fences'][string]; m?: WallMark }>();
  inner.forEach(([x, y], i) => { const [lx, ly] = line[i + 1]; const f = zoo.fences[key(lx, ly)]; if (f) copy.set(key(x, y), { f: { ...f }, m: mk(zoo, key(lx, ly)) ? { ...mk(zoo, key(lx, ly))! } : undefined }); });
  for (const [x, y] of line) { const k = key(x, y); delete zoo.fences[k]; delete marks(zoo)[k]; }
  for (const [k, v] of copy) { zoo.fences[k] = v.f; if (v.m) marks(zoo)[k] = v.m; else delete marks(zoo)[k]; delete zoo.litter[k]; }
  zoo.dollars += refund;
  zoo.extra.b7b.shrunk++;
  settleStaff(zoo, innerSet);
  zoo.rev++;
  return {
    ok: true, cost: -refund,
    undo: () => {
      if (zoo.dollars < refund) return false;
      for (const k of innerSet) if (!zoo.fences[k]) return false;
      restore(zoo, snap);
      zoo.dollars -= refund;
      zoo.extra.b7b.shrunk = Math.max(0, zoo.extra.b7b.shrunk - 1);
      return true;
    },
  };
}

/** Whether a gate of the pen has a path (or the entrance) beside it: false is the "no path" warning (guests cannot see in, keepers cannot come). */
export function gateConnected(zoo: Zoo, L: Layout, exId: number): boolean {
  const ex = L.exhibits[exId];
  if (!ex || !ex.gates.length) return true;
  return ex.gates.some(([x, y]) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => Boolean(zoo.paths[key(x + dx, y + dy)]) || (x + dx === ENTRANCE.x && y + dy === ENTRANCE.y)));
}

// ----- decoration room and popularity -----

/** Tags of things in a pen that do not use decoration room (a shelter, water and feeders are needs, not decoration). */
const FREE_TAGS: ReadonlySet<string> = new Set(['shelter', 'water', 'feeder']);
/** The tiles a thing takes of the decoration room (0 for the things that are free). */
export const decorCost = (def: Pick<Item, 'w' | 'h' | 'tag'>): number => (FREE_TAGS.has(def.tag) ? 0 : Math.max(1, def.w * def.h));
/** The decoration tiles a pen of this many ground tiles has. */
export const decorRoom = (tiles: number): number => Math.max(C.decor.min, Math.floor(tiles * C.decor.perTile) + C.decor.base);
export const decorUsed = (ex: Pick<Exhibit, 'items'>): number => ex.items.reduce((n, it) => { const d = ITEM.get(it.kind); return n + (d ? decorCost(d) : 0); }, 0);
export interface Decor { used: number; room: number; left: number; over: boolean }
export function decorOf(ex: Pick<Exhibit, 'items' | 'tiles'>): Decor {
  const used = decorUsed(ex);
  const room = decorRoom(ex.tiles.length);
  return { used, room, left: Math.max(0, room - used), over: used > room };
}
/** The last thing that was stopped by the limit (the screen says why: shown, not spoken). */
let lastStop: { used: number; room: number; need: number; at: number } | null = null;
/** The last stop by the limit, while it is fresh (a stop from a while ago is not the reason for a new refusal). */
export const lastDecorStop = (): { used: number; room: number; need: number } | null => (lastStop && Date.now() - lastStop.at < 1500 ? lastStop : null);
export const clearDecorStop = (): void => { lastStop = null; };
/** Whether a thing may not be put in a pen because the pen has no more decoration room. Things moved inside the same pen (`ignore`) do not count twice; a pen that is over its room keeps what it has. */
export function decorBlocks(ex: Pick<Exhibit, 'items' | 'tiles'>, def: Pick<Item, 'w' | 'h' | 'tag'>, ignoreId = 0): boolean {
  const need = decorCost(def);
  if (!need) return false;
  const used = ex.items.reduce((n, it) => { if (it.id === ignoreId) return n; const d = ITEM.get(it.kind); return n + (d ? decorCost(d) : 0); }, 0);
  const room = decorRoom(ex.tiles.length);
  if (used + need <= room) return false;
  lastStop = { used, room, need, at: Date.now() };
  return true;
}

/** The popularity a pen has: what its things and animals add (the pen card shows it). Each animal adds its appeal and level bonus, scaled by the config. */
export function penPopularity(zoo: Zoo, L: Layout, ex: Exhibit): { things: number; animals: number; total: number } {
  let things = 0;
  for (const it of ex.items) things += ITEM.get(it.kind)?.appeal ?? 0;
  let animals = 0;
  for (const a of animalsIn(zoo, L, ex)) animals += ((speciesOf(a.sp)?.appeal ?? 0) + appealBonus(zoo, a)) * C.decor.animalPopularity;
  const r = (n: number): number => Math.round(n * 10) / 10;
  return { things: r(things), animals: r(animals), total: r(things + animals) };
}
