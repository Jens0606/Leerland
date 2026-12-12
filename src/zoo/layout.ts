// The map of the zoo as the simulation needs it: which tiles can be walked on, which tiles belong
// to which enclosure, and how to find a way from one tile to another. It is worked out from the
// saved zoo (paths, fences, things) and kept until the zoo changes (`zoo.rev`). Nothing here is saved.
import { BLOCK, FENCE, ITEM } from './catalogue';
import { inFront } from './tank';
import type { FenceKind, Placed, Terrain, Zoo } from './types';

/** The gate of the zoo, where the guests come in and go out. */
export const ENTRANCE = { x: 5, y: 11 };

export const key = (x: number, y: number): string => `${x},${y}`;
export const unkey = (k: string): [number, number] => {
  const i = k.indexOf(',');
  return [Number(k.slice(0, i)), Number(k.slice(i + 1))];
};
export const blockKey = (x: number, y: number): string => `${Math.floor(x / BLOCK)},${Math.floor(y / BLOCK)}`;
export const isOwned = (zoo: Pick<Zoo, 'land'>, x: number, y: number): boolean => zoo.land.includes(blockKey(x, y));

/**
 * What an enclosure is: `aviary` when every piece of its fence is bird mesh, `aquarium` when it is walled with glass all round and
 * mostly water, `reptile` when it is walled with glass all round and mostly dry ground (a reptile house), else a plain `open` enclosure.
 */
export type ExhibitKind = 'open' | 'aviary' | 'aquarium' | 'reptile';

export interface Exhibit {
  /** the number of the enclosure (its position in `Layout.exhibits`) */
  id: number;
  tiles: Array<[number, number]>;
  gates: Array<[number, number]>;
  /** the gates that open towards the zoo grounds (a keeper can come in) */
  open: Array<[number, number]>;
  terrain: Partial<Record<Terrain, number>>;
  /** water in the enclosure: water tiles, a trough, a pool */
  water: boolean;
  shelters: number;
  /** things to enjoy inside: the sum of their appeal */
  enrich: number;
  items: Placed[];
  /** the fence around it, by kind */
  fence: Partial<Record<FenceKind, number>>;
  /** the weakest fence piece (1 wire/wood, 2 mesh, 3 stone/glass/moat); 3 if no fence (it is bounded by land) */
  weakest: number;
  mesh: boolean;
  /** every piece of the fence is glass (a gate in a glass wall is glass too) */
  glass: boolean;
  /** every piece of the fence is bird mesh */
  meshAll: boolean;
  kind: ExhibitKind;
}

export interface Layout {
  rev: number;
  minX: number;
  minY: number;
  w: number;
  h: number;
  /** 1 = guests can walk, 2 = staff can walk (guests' tiles and gates) */
  walk: Uint8Array;
  /** how much a step onto the tile costs */
  cost: Float32Array;
  /** enclosure number of a tile, -1 for none */
  ex: Int16Array;
  /** the zoo grounds (everything the entrance can reach without crossing a fence) */
  grounds: Uint8Array;
  exhibits: Exhibit[];
  /** which thing covers a tile (index into zoo.items), or -1 */
  cover: Int32Array;
  /** tiles reachable by guests from the entrance */
  reach: Uint8Array;
  /** the tiles beside each thing from where it can be used, by item id */
  access: Map<number, Array<[number, number]>>;
  /** tiles from where an enclosure can be looked at, by enclosure number */
  views: Map<number, Array<[number, number]>>;
  /** a vet clinic stands in the zoo (sick animals get better faster) */
  clinic: boolean;
  /** a staff room stands in the zoo (wages are a tenth less) */
  staffRoom: boolean;
}

export const idx = (L: Layout, x: number, y: number): number => (y - L.minY) * L.w + (x - L.minX);
export const inside = (L: Layout, x: number, y: number): boolean => x >= L.minX && y >= L.minY && x < L.minX + L.w && y < L.minY + L.h;

const N4: Array<[number, number]> = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const N8: Array<[number, number]> = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];

let cache: { zoo: Zoo; rev: number; layout: Layout } | null = null;

/** The layout of a zoo (worked out again only when the zoo has changed). */
export function layoutOf(zoo: Zoo): Layout {
  if (cache && cache.zoo === zoo && cache.rev === zoo.rev && cache.layout.rev === zoo.rev) return cache.layout;
  const layout = buildLayout(zoo);
  cache = { zoo, rev: zoo.rev, layout };
  return layout;
}

export function buildLayout(zoo: Zoo): Layout {
  const blocks = zoo.land.map((b) => b.split(',').map(Number) as [number, number]);
  const bx0 = Math.min(...blocks.map((b) => b[0]));
  const by0 = Math.min(...blocks.map((b) => b[1]));
  const bx1 = Math.max(...blocks.map((b) => b[0]));
  const by1 = Math.max(...blocks.map((b) => b[1]));
  const minX = bx0 * BLOCK;
  const minY = by0 * BLOCK;
  const w = (bx1 - bx0 + 1) * BLOCK;
  const h = (by1 - by0 + 1) * BLOCK;
  const n = w * h;
  const L: Layout = {
    rev: zoo.rev, minX, minY, w, h,
    walk: new Uint8Array(n), cost: new Float32Array(n).fill(1), ex: new Int16Array(n).fill(-1), grounds: new Uint8Array(n),
    exhibits: [], cover: new Int32Array(n).fill(-1), reach: new Uint8Array(n), access: new Map(), views: new Map(),
    clinic: zoo.items.some((i) => ITEM.get(i.kind)?.tag === 'clinic'), staffRoom: zoo.items.some((i) => ITEM.get(i.kind)?.tag === 'staffroom'),
  };
  const ownedI = new Uint8Array(n);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) ownedI[y * w + x] = zoo.land.includes(blockKey(minX + x, minY + y)) ? 1 : 0;
  const fenceI = new Uint8Array(n);
  for (const k of Object.keys(zoo.fences)) {
    const [x, y] = unkey(k);
    if (x >= minX && y >= minY && x < minX + w && y < minY + h) fenceI[(y - minY) * w + (x - minX)] = 1;
  }
  const solidI = new Uint8Array(n);
  zoo.items.forEach((it, i) => {
    const def = ITEM.get(it.kind);
    if (!def) return;
    for (let dy = 0; dy < def.h; dy++) for (let dx = 0; dx < def.w; dx++) {
      const x = it.x + dx;
      const y = it.y + dy;
      if (x < minX || y < minY || x >= minX + w || y >= minY + h) continue;
      const j = (y - minY) * w + (x - minX);
      L.cover[j] = i;
      if (def.solid) solidI[j] = 1;
    }
  });

  // enclosures: the regions that fences close, other than the grounds
  const label = new Int32Array(n).fill(-1);
  const regions: number[][] = [];
  const stack: number[] = [];
  for (let s = 0; s < n; s++) {
    if (!ownedI[s] || fenceI[s] || label[s] >= 0) continue;
    const id = regions.length;
    const tiles: number[] = [];
    label[s] = id;
    stack.push(s);
    while (stack.length) {
      const c = stack.pop()!;
      tiles.push(c);
      const cx = c % w;
      const cy = (c - cx) / w;
      for (const [dx, dy] of N4) {
        const nx = cx + dx;
        const ny = cy + dy;
        if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
        const j = ny * w + nx;
        if (!ownedI[j] || fenceI[j] || label[j] >= 0) continue;
        label[j] = id;
        stack.push(j);
      }
    }
    regions.push(tiles);
  }
  const ent = (ENTRANCE.y - minY) * w + (ENTRANCE.x - minX);
  const groundLabel = ent >= 0 && ent < n ? label[ent] : -1;
  const exOf = new Map<number, number>();
  regions.forEach((tiles, id) => {
    if (id === groundLabel) {
      for (const t of tiles) L.grounds[t] = 1;
      return;
    }
    if (tiles.length < 2) return;
    const ex: Exhibit = { id: L.exhibits.length, tiles: [], gates: [], open: [], terrain: {}, water: false, shelters: 0, enrich: 0, items: [], fence: {}, weakest: 3, mesh: false, glass: false, meshAll: false, kind: 'open' };
    exOf.set(id, ex.id);
    for (const t of tiles) {
      const x = t % w;
      const y = (t - x) / w;
      L.ex[t] = ex.id;
      const tx = minX + x;
      const ty = minY + y;
      ex.tiles.push([tx, ty]);
      const terr = zoo.ground[key(tx, ty)] ?? 'grass';
      ex.terrain[terr] = (ex.terrain[terr] ?? 0) + 1;
      if (terr === 'water' || terr === 'ocean') ex.water = true;
    }
    L.exhibits.push(ex);
  });
  // what stands inside, and the fences round about
  zoo.items.forEach((it) => {
    const j = (it.y - minY) * w + (it.x - minX);
    if (it.x < minX || it.y < minY || it.x >= minX + w || it.y >= minY + h) return;
    const e = L.ex[j];
    if (e < 0) return;
    const ex = L.exhibits[e];
    const def = ITEM.get(it.kind);
    if (!def) return;
    ex.items.push(it);
    if (def.tag === 'shelter') ex.shelters++;
    else if (def.tag === 'water') ex.water = true;
    else ex.enrich += def.appeal;
    if (def.tag === 'water') ex.enrich += def.appeal;
  });
  for (const [k, f] of Object.entries(zoo.fences)) {
    const [fx, fy] = unkey(k);
    const seen = new Set<number>();
    for (const [dx, dy] of N4) {
      const nx = fx + dx;
      const ny = fy + dy;
      if (nx < minX || ny < minY || nx >= minX + w || ny >= minY + h) continue;
      const e = L.ex[(ny - minY) * w + (nx - minX)];
      if (e < 0 || seen.has(e)) continue;
      seen.add(e);
      const ex = L.exhibits[e];
      ex.fence[f.k] = (ex.fence[f.k] ?? 0) + 1;
      ex.weakest = Math.min(ex.weakest, FENCE.get(f.k)?.strength ?? 1);
      if (f.k === 'mesh') ex.mesh = true;
      if (f.gate) {
        ex.gates.push([fx, fy]);
        for (const [ax, ay] of N4) {
          const gx = fx + ax;
          const gy = fy + ay;
          if (gx < minX || gy < minY || gx >= minX + w || gy >= minY + h) continue;
          if (L.grounds[(gy - minY) * w + (gx - minX)]) {
            ex.open.push([fx, fy]);
            break;
          }
        }
      }
    }
  }

  // what kind of house each enclosure is
  for (const ex of L.exhibits) {
    const total = Object.values(ex.fence).reduce((a, b) => a + (b ?? 0), 0);
    ex.glass = total > 0 && (ex.fence.glass ?? 0) === total;
    ex.meshAll = total > 0 && (ex.fence.mesh ?? 0) === total;
    const wet = (ex.terrain.water ?? 0) + (ex.terrain.ocean ?? 0);
    ex.kind = ex.meshAll ? 'aviary' : ex.glass ? (wet >= ex.tiles.length * 0.5 ? 'aquarium' : 'reptile') : 'open';
  }

  // walking
  for (let j = 0; j < n; j++) {
    if (!ownedI[j] || fenceI[j] || solidI[j]) continue;
    if (L.ex[j] >= 0) continue;
    const x = minX + (j % w);
    const y = minY + Math.floor(j / w);
    const path = zoo.paths[key(x, y)];
    const terr = zoo.ground[key(x, y)] ?? 'grass';
    if (!path && (terr === 'water' || terr === 'ocean')) continue;
    L.walk[j] = 3;
    L.cost[j] = path ? 1 : 2.6;
  }
  // gates: staff walk through them
  for (const [k, f] of Object.entries(zoo.fences)) {
    if (!f.gate) continue;
    const [x, y] = unkey(k);
    if (x < minX || y < minY || x >= minX + w || y >= minY + h) continue;
    const j = (y - minY) * w + (x - minX);
    L.walk[j] = 2;
    L.cost[j] = 1;
  }
  // the entrance is always open
  if (ent >= 0 && ent < n && ownedI[ent]) {
    L.walk[ent] = 3;
    L.cost[ent] = 1;
  }

  // reach from the entrance
  if (ent >= 0 && ent < n && L.walk[ent] & 1) {
    const q = [ent];
    L.reach[ent] = 1;
    while (q.length) {
      const c = q.pop()!;
      const cx = c % w;
      const cy = (c - cx) / w;
      for (const [dx, dy] of N8) {
        const nx = cx + dx;
        const ny = cy + dy;
        if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
        const j = ny * w + nx;
        if (L.reach[j] || !(L.walk[j] & 1)) continue;
        if (dx && dy && !(L.walk[cy * w + nx] & 1 && L.walk[ny * w + cx] & 1)) continue;
        L.reach[j] = 1;
        q.push(j);
      }
    }
  }

  // where a thing can be used from (a walkable tile touching it), and where an enclosure can be seen from (within 3 tiles)
  zoo.items.forEach((it, i) => {
    const def = ITEM.get(it.kind);
    if (!def) return;
    const spots: Array<[number, number]> = [];
    for (let y = it.y - 1; y <= it.y + def.h; y++) for (let x = it.x - 1; x <= it.x + def.w; x++) {
      if (x >= it.x && x < it.x + def.w && y >= it.y && y < it.y + def.h) continue;
      if (!inside(L, x, y)) continue;
      const j = idx(L, x, y);
      if (L.walk[j] & 1 && L.reach[j]) spots.push([x, y]);
    }
    // a thing that does not block (a bench) is used from its own tile
    if (!def.solid) {
      const j = idx(L, it.x, it.y);
      if (L.walk[j] & 1) spots.unshift([it.x, it.y]);
    }
    L.access.set(i, spots);
  });
  for (const ex of L.exhibits) {
    const seen = new Set<number>();
    const spots: Array<[number, number]> = [];
    for (const [tx, ty] of ex.tiles) {
      for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) {
        const x = tx + dx;
        const y = ty + dy;
        if (!inside(L, x, y)) continue;
        const j = idx(L, x, y);
        if (seen.has(j) || !(L.walk[j] & 1) || !L.reach[j]) continue;
        // (not too close to a different enclosure's fence: it must see this one)
        seen.add(j);
        spots.push([x, y]);
      }
    }
    // guests look into a tank from the front, where the glass is (not from behind the tank)
    const front = ex.glass ? spots.filter(([x, y]) => inFront(ex, x, y)) : spots;
    L.views.set(ex.id, front.length >= 3 ? front : spots);
  }
  return L;
}

// ----- finding a way -----

/** A small binary heap of [cost, tile] pairs. */
class Heap {
  private a: number[] = [];
  private b: number[] = [];
  get size(): number { return this.a.length; }
  push(cost: number, v: number): void {
    let i = this.a.length;
    this.a.push(cost);
    this.b.push(v);
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.a[p] <= this.a[i]) break;
      [this.a[p], this.a[i]] = [this.a[i], this.a[p]];
      [this.b[p], this.b[i]] = [this.b[i], this.b[p]];
      i = p;
    }
  }
  pop(): [number, number] {
    const top: [number, number] = [this.a[0], this.b[0]];
    const ca = this.a.pop()!;
    const cb = this.b.pop()!;
    if (this.a.length) {
      this.a[0] = ca;
      this.b[0] = cb;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1;
        const r = l + 1;
        let m = i;
        if (l < this.a.length && this.a[l] < this.a[m]) m = l;
        if (r < this.a.length && this.a[r] < this.a[m]) m = r;
        if (m === i) break;
        [this.a[m], this.a[i]] = [this.a[i], this.a[m]];
        [this.b[m], this.b[i]] = [this.b[i], this.b[m]];
        i = m;
      }
    }
    return top;
  }
}

/**
 * The cheapest way over tiles that `mask` allows (1 guests, 2 staff) from (fx, fy) to any tile of `goals`
 * (tile positions). The list holds the tiles to walk to, nearest first (not the start). Null when there is no way.
 */
export function route(L: Layout, fx: number, fy: number, goals: ReadonlyArray<[number, number]>, mask: 1 | 2 = 1, maxCost = 400): Array<[number, number]> | null {
  if (!goals.length || !inside(L, fx, fy)) return null;
  const goal = new Set<number>();
  for (const [x, y] of goals) if (inside(L, x, y)) goal.add(idx(L, x, y));
  const start = idx(L, fx, fy);
  if (goal.has(start)) return [];
  const dist = new Float32Array(L.w * L.h).fill(Infinity);
  const from = new Int32Array(L.w * L.h).fill(-1);
  const heap = new Heap();
  dist[start] = 0;
  heap.push(0, start);
  while (heap.size) {
    const [d, c] = heap.pop();
    if (d > dist[c]) continue;
    if (d > maxCost) return null;
    if (goal.has(c)) {
      const out: Array<[number, number]> = [];
      for (let t = c; t !== start; t = from[t]) out.push([L.minX + (t % L.w), L.minY + Math.floor(t / L.w)]);
      return out.reverse();
    }
    const cx = c % L.w;
    const cy = (c - cx) / L.w;
    for (const [dx, dy] of N8) {
      const nx = cx + dx;
      const ny = cy + dy;
      if (nx < 0 || ny < 0 || nx >= L.w || ny >= L.h) continue;
      const j = ny * L.w + nx;
      if (!(L.walk[j] & mask) && !goal.has(j)) continue;
      if (!(L.walk[j] & mask) && !(L.walk[c] & mask)) continue;
      if (dx && dy && !(L.walk[cy * L.w + nx] & mask && L.walk[ny * L.w + cx] & mask)) continue;
      const nd = d + L.cost[j] * (dx && dy ? 1.41 : 1);
      if (nd < dist[j]) {
        dist[j] = nd;
        from[j] = c;
        heap.push(nd, j);
      }
    }
  }
  return null;
}

/** A tile of the grounds that a guest could stand on near (x, y), or null. */
export function nearestWalk(L: Layout, x: number, y: number): [number, number] | null {
  for (let r = 0; r < 4; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
    if (!inside(L, x + dx, y + dy)) continue;
    if (L.walk[idx(L, x + dx, y + dy)] & 1) return [x + dx, y + dy];
  }
  return null;
}

/** Things that need a way to them and have none (for the hints): kinds of guest facilities and enclosures the entrance cannot reach. */
export function unreachable(zoo: Zoo, L: Layout): { items: Placed[]; exhibits: number[] } {
  const items = zoo.items.filter((it, i) => {
    const def = ITEM.get(it.kind);
    if (!def || def.tag === 'tree' || def.tag === 'scenery' || def.tag === 'rock' || def.cat === 'habitat' || def.tag === 'lamp' || def.tag === 'sign' || def.tag === 'bin') return false;
    if (L.ex[idx(L, it.x, it.y)] >= 0) return false;
    return (L.access.get(i)?.length ?? 0) === 0;
  });
  const exhibits = L.exhibits.filter((e) => (L.views.get(e.id)?.length ?? 0) === 0).map((e) => e.id);
  return { items, exhibits };
}
