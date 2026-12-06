// Pens: a place for the animals, closed in with fence (and a gate to get in).
// A pen is any piece of ground that the fence closes in completely; the room
// inside decides how many animals fit.
import { KIND } from './catalogue';
import { key, nodeAt, tileOwned, unkey } from './land';
import type { Farm, Placed } from './logic';

export interface Pen {
  /** the tiles inside, as "x,y" */
  tiles: string[];
  /** tiles inside with nothing standing on them (animals do not count) */
  free: number;
  /** room for animals: every two free tiles hold one small animal */
  capacity: number;
  /** room that the animals in it take */
  used: number;
  animals: number[];
}

const DIRS: Array<[number, number]> = [[1, 0], [-1, 0], [0, 1], [0, -1]];

export const isFence = (item: Placed): boolean => {
  const k = KIND.get(item.kind);
  return Boolean(k?.fence || k?.gate);
};

export const roomOf = (item: Placed): number => KIND.get(item.kind)?.size ?? 0;

/** The tiles things stand on (not counting animals, which walk about). */
export function standing(farm: Farm, skipId?: number): Map<string, Placed> {
  const out = new Map<string, Placed>();
  for (const i of farm.items) {
    if (i.id === skipId) continue;
    const k = KIND.get(i.kind)!;
    if (k.size || k.eats) continue;
    for (let dx = 0; dx < k.w; dx++) for (let dy = 0; dy < k.h; dy++) out.set(key(i.x + dx, i.y + dy), i);
  }
  return out;
}

/** Every closed pen on the farm. `ignore` leaves one thing out, to ask "and if it were gone?". */
export function pensOf(farm: Farm, now: number, ignore?: number): Pen[] {
  const fences = new Set<string>();
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const i of farm.items) {
    if (i.id === ignore || !isFence(i)) continue;
    fences.add(key(i.x, i.y));
    minX = Math.min(minX, i.x);
    maxX = Math.max(maxX, i.x);
    minY = Math.min(minY, i.y);
    maxY = Math.max(maxY, i.y);
  }
  if (fences.size < 4) return [];
  minX--; minY--; maxX++; maxY++;
  const things = standing(farm, ignore);
  const seen = new Set<string>();
  const pens: Pen[] = [];
  for (let sy = minY + 1; sy < maxY; sy++) {
    for (let sx = minX + 1; sx < maxX; sx++) {
      const start = key(sx, sy);
      if (fences.has(start) || seen.has(start)) continue;
      const tiles: string[] = [];
      let open = false;
      const todo = [start];
      seen.add(start);
      while (todo.length) {
        const cur = todo.pop()!;
        tiles.push(cur);
        const { x, y } = unkey(cur);
        if (x <= minX || x >= maxX || y <= minY || y >= maxY) open = true;
        for (const [dx, dy] of DIRS) {
          const nx = x + dx;
          const ny = y + dy;
          const n = key(nx, ny);
          if (fences.has(n) || seen.has(n)) continue;
          if (nx < minX || nx > maxX || ny < minY || ny > maxY) {
            open = true;
            continue;
          }
          seen.add(n);
          todo.push(n);
        }
      }
      if (open) continue;
      const free = tiles.filter((t) => {
        const { x, y } = unkey(t);
        return !things.has(t) && !nodeAt(farm, x, y, now);
      }).length;
      const inside = new Set(tiles);
      const animals = farm.items.filter((i) => i.id !== ignore && roomOf(i) > 0 && inside.has(key(i.x, i.y)));
      pens.push({ tiles, free, capacity: Math.floor(free / 2), used: animals.reduce((n, a) => n + roomOf(a), 0), animals: animals.map((a) => a.id) });
    }
  }
  return pens;
}

export function penAt(pens: Pen[], x: number, y: number): Pen | undefined {
  const k = key(x, y);
  return pens.find((p) => p.tiles.includes(k));
}

/** The animals that are not safely in a pen with room enough (a pen made too small, or opened). */
export function homeless(farm: Farm, now: number, ignore?: number): number[] {
  const pens = pensOf(farm, now, ignore);
  const out: number[] = [];
  for (const i of farm.items) {
    if (i.id === ignore || roomOf(i) === 0) continue;
    const pen = penAt(pens, i.x, i.y);
    if (!pen || pen.used > pen.capacity) out.push(i.id);
  }
  return out;
}

/** True when this piece of fence can come out (or move) without leaving an animal outside. */
export function fenceCanGo(farm: Farm, id: number, now: number): boolean {
  return homeless(farm, now, id).length <= homeless(farm, now).length;
}

/** Can this animal stand here? Pets and bees anywhere; the others only in a pen with room for them. */
export function animalFits(farm: Farm, item: Placed, x: number, y: number, now: number): boolean {
  const room = roomOf(item);
  if (room === 0) return true;
  const pen = penAt(pensOf(farm, now, item.id), x, y);
  return Boolean(pen && pen.used + room <= pen.capacity);
}

// ----- building a pen -----

/** What a pen of this many pieces of fence costs: stars (for every four) and wood (for each). */
export function fenceCost(pieces: number, gates: number): { stars: number; wood: number } {
  return { stars: pieces === 0 ? 0 : Math.ceil(pieces / 4), wood: pieces + gates };
}

export interface Piece {
  x: number;
  y: number;
  gate: boolean;
}

/** The ring of fence around the rectangle between two corners, with a gate in the middle of the front (the lower-left edge). */
export function ring(ax: number, ay: number, bx: number, by: number): Piece[] {
  const x0 = Math.min(ax, bx);
  const x1 = Math.max(ax, bx);
  const y0 = Math.min(ay, by);
  const y1 = Math.max(ay, by);
  if (x1 - x0 < 2 || y1 - y0 < 2) return [];
  const gateX = Math.floor((x0 + x1) / 2);
  const out: Piece[] = [];
  for (let x = x0; x <= x1; x++) {
    out.push({ x, y: y0, gate: false });
    out.push({ x, y: y1, gate: x === gateX });
  }
  for (let y = y0 + 1; y < y1; y++) {
    out.push({ x: x0, y, gate: false });
    out.push({ x: x1, y, gate: false });
  }
  return out;
}

/** What a ring would do on this farm: the pieces still to build, and whether it can be built at all. */
export function planRing(farm: Farm, ax: number, ay: number, bx: number, by: number, now: number): { pieces: Piece[]; ok: boolean; why?: 'small' | 'blocked' } {
  const all = ring(ax, ay, bx, by);
  if (all.length === 0) return { pieces: [], ok: false, why: 'small' };
  const things = new Map<string, Placed>();
  for (const i of farm.items) {
    const k = KIND.get(i.kind)!;
    for (let dx = 0; dx < k.w; dx++) for (let dy = 0; dy < k.h; dy++) things.set(key(i.x + dx, i.y + dy), i);
  }
  const pieces: Piece[] = [];
  let ok = true;
  for (const p of all) {
    const there = things.get(key(p.x, p.y));
    if (there && isFence(there)) continue;
    if (there || !tileOwned(farm, p.x, p.y) || nodeAt(farm, p.x, p.y, now)) ok = false;
    pieces.push(p);
  }
  return { pieces, ok, ...(ok ? {} : { why: 'blocked' as const }) };
}
