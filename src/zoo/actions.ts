// What the child can do to the zoo: build, buy, hire, sell, erase. Each action checks the rules and
// the dollars, changes the zoo and hands back a way to undo it. Pure (no screen).
import { BLOCK, FENCE, GATE_FACTOR, GROUND, ITEM, PATH, RESEARCH_FACTOR, SELL_BACK, BABY_SELL, STAFF, landPrice } from './catalogue';
import { speciesOf } from './data';
import { canStandOn } from './habitat';
import { ENTRANCE, idx, inside, isOwned, key, layoutOf, unkey } from './layout';
import type { FenceKind, PathKind, StaffKind, Terrain, Zoo, ZooAnimal } from './types';

export type Why = 'money' | 'locked' | 'blocked' | 'land' | 'entrance' | 'outside' | 'nothing' | 'unknown' | 'noenclosure' | 'taken' | 'adjacent' | 'full' | 'straddle' | 'needwater';
export type Done = { ok: true; cost: number; undo: () => void; warn?: 'mixed' | 'ground' | 'lonely' } | { ok: false; why: Why };

export const fail = (why: Why): Done => ({ ok: false, why });

/** The highest rating the zoo has had counts for what is open. */
export const starsFor = (zoo: Zoo): number => Math.max(zoo.stars, zoo.bestStars);
export const isOpen = (zoo: Zoo, id: string, stars: number): boolean => stars <= starsFor(zoo) || zoo.unlocked.includes(id);

const touch = (zoo: Zoo): void => {
  zoo.rev++;
};

export type Brush =
  | { type: 'path'; kind: PathKind }
  | { type: 'fence'; kind: FenceKind; gate?: boolean }
  | { type: 'ground'; terrain: Terrain }
  | { type: 'erase' };

/** The price of one tile of a brush. */
export function brushPrice(b: Brush): number {
  if (b.type === 'path') return PATH.get(b.kind)?.price ?? 0;
  if (b.type === 'fence') return (FENCE.get(b.kind)?.price ?? 0) * (b.gate ? GATE_FACTOR : 1);
  if (b.type === 'ground') return GROUND.get(b.terrain)?.price ?? 0;
  return 0;
}

export function brushStars(b: Brush): number {
  if (b.type === 'path') return PATH.get(b.kind)?.stars ?? 0;
  if (b.type === 'fence') return FENCE.get(b.kind)?.stars ?? 0;
  if (b.type === 'ground') return GROUND.get(b.terrain)?.stars ?? 0;
  return 0;
}
export const brushId = (b: Brush): string => (b.type === 'erase' ? 'erase' : b.type === 'ground' ? b.terrain : b.kind);

/** Tiles on a straight line (or an L-shape of two lines) between two tiles, for dragging a path or a fence. */
export function lineTiles(a: { x: number; y: number }, b: { x: number; y: number }): Array<[number, number]> {
  const out: Array<[number, number]> = [];
  const horizontal = Math.abs(b.x - a.x) >= Math.abs(b.y - a.y);
  const n = horizontal ? Math.abs(b.x - a.x) : Math.abs(b.y - a.y);
  const sx = Math.sign(b.x - a.x);
  const sy = Math.sign(b.y - a.y);
  for (let i = 0; i <= n; i++) out.push(horizontal ? [a.x + i * sx, a.y] : [a.x, a.y + i * sy]);
  return out;
}

/** The ring of tiles round a block (for a quick fence). */
export function ringTiles(a: { x: number; y: number }, b: { x: number; y: number }): Array<[number, number]> {
  const x0 = Math.min(a.x, b.x);
  const x1 = Math.max(a.x, b.x);
  const y0 = Math.min(a.y, b.y);
  const y1 = Math.max(a.y, b.y);
  const out: Array<[number, number]> = [];
  for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) if (x === x0 || x === x1 || y === y0 || y === y1) out.push([x, y]);
  return out;
}

/** Whether a brush can be used on a tile right now (not the price). */
export function brushOk(zoo: Zoo, b: Brush, x: number, y: number): boolean {
  if (!isOwned(zoo, x, y)) return false;
  const k = key(x, y);
  const covered = coveredBy(zoo, x, y);
  if (b.type === 'path') return !zoo.fences[k] && !(covered && ITEM.get(covered.kind)?.solid);
  if (b.type === 'fence') return !covered && !(x === ENTRANCE.x && y === ENTRANCE.y);
  if (b.type === 'ground') return !(x === ENTRANCE.x && y === ENTRANCE.y && (b.terrain === 'water' || b.terrain === 'ocean'));
  return true;
}

export function coveredBy(zoo: Zoo, x: number, y: number) {
  const L = layoutOf(zoo);
  if (!inside(L, x, y)) return undefined;
  const i = L.cover[idx(L, x, y)];
  return i >= 0 ? zoo.items[i] : undefined;
}

/** What a brush would cost on these tiles (roughly: the tiles that would change times the price) and how many. */
export function quote(zoo: Zoo, b: Brush, tiles: ReadonlyArray<[number, number]>): { n: number; cost: number } {
  let n = 0;
  for (const [x, y] of tiles) {
    if (!brushOk(zoo, b, x, y)) continue;
    const k = key(x, y);
    if (b.type === 'path' && zoo.paths[k] === b.kind) continue;
    if (b.type === 'fence' && zoo.fences[k]?.k === b.kind && Boolean(zoo.fences[k]?.gate) === Boolean(b.gate)) continue;
    if (b.type === 'ground' && (zoo.ground[k] ?? 'grass') === b.terrain) continue;
    if (b.type === 'erase' && !(zoo.fences[k] || zoo.paths[k] || zoo.ground[k] || coveredBy(zoo, x, y))) continue;
    n++;
  }
  return { n, cost: b.type === 'ground' && b.terrain === 'grass' ? 0 : n * brushPrice(b) };
}

/** Lays a path, a fence, some ground (or erases) on tiles. Tiles that do not fit are skipped; the price is for those that changed. */
export function paint(zoo: Zoo, b: Brush, tiles: ReadonlyArray<[number, number]>): Done {
  if (b.type !== 'erase' && brushStars(b) > starsFor(zoo) && !zoo.unlocked.includes(brushId(b))) return fail('locked');
  const price = brushPrice(b);
  const changes: Array<{ k: string; path?: PathKind; fence?: { k: FenceKind; gate?: boolean }; ground?: Terrain; gone: boolean; refund: number }> = [];
  const undone: Array<() => void> = [];
  let cost = 0;
  let refund = 0;
  let any = false;
  let skipped = false;
  // plan first, so that nothing changes when the dollars do not reach
  const todo: Array<[number, number]> = [];
  const L = layoutOf(zoo);
  for (const [x, y] of tiles) {
    if (!brushOk(zoo, b, x, y)) {
      skipped = true;
      continue;
    }
    const k = key(x, y);
    if (b.type === 'path') {
      if (zoo.paths[k] === b.kind) continue;
      if (inside(L, x, y) && L.ex[idx(L, x, y)] >= 0) {
        skipped = true;
        continue;
      }
      cost += price;
    } else if (b.type === 'fence') {
      const had = zoo.fences[k];
      if (had && had.k === b.kind && Boolean(had.gate) === Boolean(b.gate)) continue;
      cost += price;
    } else if (b.type === 'ground') {
      if ((zoo.ground[k] ?? 'grass') === b.terrain) continue;
      cost += b.terrain === 'grass' ? 0 : price;
    }
    todo.push([x, y]);
  }
  if (zoo.dollars < cost) return fail('money');
  for (const [x, y] of todo) {
    const k = key(x, y);
    const before = { path: zoo.paths[k], fence: zoo.fences[k], ground: zoo.ground[k], item: coveredBy(zoo, x, y) };
    if (b.type === 'path') zoo.paths[k] = b.kind;
    else if (b.type === 'fence') {
      zoo.fences[k] = { k: b.kind, ...(b.gate ? { gate: true } : {}) };
      delete zoo.paths[k];
    } else if (b.type === 'ground') {
      if (b.terrain === 'grass') delete zoo.ground[k];
      else zoo.ground[k] = b.terrain;
    } else {
      // erase: a thing first, then a fence, then a path, then the ground
      if (before.item) {
        const it = before.item;
        const def = ITEM.get(it.kind);
        zoo.items = zoo.items.filter((o) => o.id !== it.id);
        const back = Math.floor((def?.price ?? 0) * SELL_BACK);
        refund += back;
        undone.push(() => {
          zoo.items.push(it);
        });
      } else if (before.fence) {
        delete zoo.fences[k];
        const back = Math.floor((FENCE.get(before.fence.k)?.price ?? 0) * (before.fence.gate ? GATE_FACTOR : 1) * SELL_BACK);
        refund += back;
        const f = before.fence;
        undone.push(() => {
          zoo.fences[k] = f;
        });
      } else if (before.path) {
        delete zoo.paths[k];
        const back = Math.floor((PATH.get(before.path)?.price ?? 0) * SELL_BACK);
        refund += back;
        const p = before.path;
        undone.push(() => {
          zoo.paths[k] = p;
        });
      } else if (before.ground) {
        delete zoo.ground[k];
        const g = before.ground;
        undone.push(() => {
          zoo.ground[k] = g;
        });
      } else continue;
      any = true;
      continue;
    }
    any = true;
    changes.push({ k, ...(before.path ? { path: before.path } : {}), ...(before.fence ? { fence: before.fence } : {}), ...(before.ground ? { ground: before.ground } : {}), gone: false, refund: 0 });
  }
  if (!any) return fail(skipped ? 'blocked' : 'nothing');
  zoo.dollars += refund - cost;
  touch(zoo);
  return {
    ok: true,
    cost: cost - refund,
    undo: () => {
      for (const u of undone) u();
      for (const c of changes) {
        if (b.type === 'path') {
          if (c.path) zoo.paths[c.k] = c.path;
          else delete zoo.paths[c.k];
        } else if (b.type === 'fence') {
          if (c.fence) zoo.fences[c.k] = c.fence;
          else delete zoo.fences[c.k];
          if (c.path) zoo.paths[c.k] = c.path;
        } else if (b.type === 'ground') {
          if (c.ground) zoo.ground[c.k] = c.ground;
          else delete zoo.ground[c.k];
        }
      }
      zoo.dollars += cost - refund;
      touch(zoo);
    },
  };
}

/** Whether a thing of this kind fits with its top corner on (x, y). */
export function canPlace(zoo: Zoo, kind: string, x: number, y: number): Why | null {
  const def = ITEM.get(kind);
  if (!def) return 'unknown';
  const L = layoutOf(zoo);
  let region = -9;
  for (let dy = 0; dy < def.h; dy++) for (let dx = 0; dx < def.w; dx++) {
    const tx = x + dx;
    const ty = y + dy;
    if (!isOwned(zoo, tx, ty)) return 'outside';
    if (tx === ENTRANCE.x && ty === ENTRANCE.y) return 'entrance';
    const k = key(tx, ty);
    if (zoo.fences[k]) return 'blocked';
    if (inside(L, tx, ty) && L.cover[idx(L, tx, ty)] >= 0) return 'taken';
    const g = zoo.ground[k] ?? 'grass';
    if ((g === 'water' || g === 'ocean') && def.tag !== 'water' && !def.wet) return 'blocked';
    const r = inside(L, tx, ty) ? L.ex[idx(L, tx, ty)] : -1;
    if (region === -9) region = r;
    else if (region !== r) return 'straddle';
  }
  return null;
}

export function place(zoo: Zoo, kind: string, x: number, y: number): Done {
  const def = ITEM.get(kind);
  if (!def) return fail('unknown');
  if (!isOpen(zoo, kind, def.stars)) return fail('locked');
  const why = canPlace(zoo, kind, x, y);
  if (why) return fail(why);
  if (zoo.dollars < def.price) return fail('money');
  const item = { id: zoo.nextId++, kind, x, y };
  zoo.items.push(item);
  zoo.dollars -= def.price;
  // a path under a thing that blocks is taken away (the thing stands on bare ground)
  const lost: Array<[string, PathKind]> = [];
  if (def.solid) for (let dy = 0; dy < def.h; dy++) for (let dx = 0; dx < def.w; dx++) {
    const k = key(x + dx, y + dy);
    if (zoo.paths[k]) { lost.push([k, zoo.paths[k]]); delete zoo.paths[k]; }
  }
  touch(zoo);
  return {
    ok: true, cost: def.price,
    undo: () => {
      zoo.items = zoo.items.filter((o) => o.id !== item.id);
      zoo.dollars += def.price;
      for (const [k, p] of lost) zoo.paths[k] = p;
      touch(zoo);
    },
  };
}

export function removeItem(zoo: Zoo, id: number): Done {
  const it = zoo.items.find((o) => o.id === id);
  if (!it) return fail('nothing');
  const def = ITEM.get(it.kind);
  const back = Math.floor((def?.price ?? 0) * SELL_BACK);
  zoo.items = zoo.items.filter((o) => o.id !== id);
  zoo.dollars += back;
  touch(zoo);
  return { ok: true, cost: -back, undo: () => { zoo.items.push(it); zoo.dollars -= back; touch(zoo); } };
}

/** Where animals may be put: a tile inside an enclosure with nothing standing on it. */
export function enclosureAt(zoo: Zoo, x: number, y: number): number {
  const L = layoutOf(zoo);
  if (!inside(L, x, y)) return -1;
  const j = idx(L, x, y);
  return L.cover[j] >= 0 ? -1 : L.ex[j];
}

export function newAnimal(zoo: Zoo, sp: string, x: number, y: number, baby = false): ZooAnimal {
  return { id: zoo.nextId++, sp, x, y, food: 85, health: 100, happy: 55, dirt: 0, age: baby ? 0 : 5, baby, tx: x, ty: y, wait: 1, dir: 1 };
}

export function buyAnimal(zoo: Zoo, sp: string, x: number, y: number): Done {
  const s = speciesOf(sp);
  if (!s) return fail('unknown');
  if (!isOpen(zoo, sp, s.stars)) return fail('locked');
  const e = enclosureAt(zoo, x, y);
  if (e < 0) return fail('noenclosure');
  if (zoo.dollars < s.price) return fail('money');
  const L = layoutOf(zoo);
  const ex = L.exhibits[e];
  // sea animals go on water, land animals not in the deep: the nearest right tile of this enclosure
  if (!canStandOn(s, zoo.ground[key(x, y)] ?? 'grass')) {
    let best: [number, number] | null = null;
    let bd = Infinity;
    for (const [tx, ty] of ex.tiles) {
      if (L.cover[idx(L, tx, ty)] >= 0 || !canStandOn(s, zoo.ground[key(tx, ty)] ?? 'grass')) continue;
      const d = Math.hypot(tx - x, ty - y);
      if (d < bd) { bd = d; best = [tx, ty]; }
    }
    if (!best) return fail(s.habitat === 'ocean' ? 'needwater' : 'blocked');
    [x, y] = best;
  }
  const here = zoo.animals.filter((a) => { const j = idx(L, Math.floor(a.x), Math.floor(a.y)); return inside(L, Math.floor(a.x), Math.floor(a.y)) && L.ex[j] === e; });
  const a = newAnimal(zoo, sp, x + 0.5, y + 0.5);
  zoo.animals.push(a);
  zoo.dollars -= s.price;
  if (!zoo.everKept.includes(sp)) zoo.everKept.push(sp);
  let warn: 'mixed' | 'ground' | 'lonely' | undefined;
  const mixed = [...here, a].some((o) => speciesOf(o.sp)?.predator) && [...here, a].some((o) => !speciesOf(o.sp)?.predator);
  if (mixed) warn = 'mixed';
  else if (here.filter((o) => o.sp === sp).length + 1 < s.social[0]) warn = 'lonely';
  void ex;
  touch(zoo);
  return { ok: true, cost: s.price, ...(warn ? { warn } : {}), undo: () => { zoo.animals = zoo.animals.filter((o) => o.id !== a.id); zoo.dollars += s.price; touch(zoo); } };
}

export const sellValue = (a: ZooAnimal): number => Math.floor((speciesOf(a.sp)?.price ?? 0) * (a.baby || a.age < 3 ? BABY_SELL : SELL_BACK));

/** Sends an animal to another zoo for dollars (a baby that is not needed, or one that does not fit). */
export function sellAnimal(zoo: Zoo, id: number): Done {
  const a = zoo.animals.find((o) => o.id === id);
  if (!a) return fail('nothing');
  const v = sellValue(a);
  zoo.animals = zoo.animals.filter((o) => o.id !== id);
  zoo.dollars += v;
  touch(zoo);
  return { ok: true, cost: -v, undo: () => { zoo.animals.push(a); zoo.dollars -= v; touch(zoo); } };
}

export function hire(zoo: Zoo, kind: StaffKind): Done {
  const def = STAFF.get(kind);
  if (!def) return fail('unknown');
  if (!isOpen(zoo, `staff-${kind}`, def.stars)) return fail('locked');
  if (zoo.dollars < def.hire) return fail('money');
  zoo.dollars -= def.hire;
  const s = { id: zoo.nextId++, kind, x: ENTRANCE.x, y: ENTRANCE.y - 1, route: [], job: null, busy: 0, face: zoo.staff.length % 6, dir: 1 as const, wage: def.wage, idle: 0 };
  zoo.staff.push(s);
  zoo.strike = false;
  return { ok: true, cost: def.hire, undo: () => { zoo.staff = zoo.staff.filter((o) => o.id !== s.id); zoo.dollars += def.hire; } };
}

export function fire(zoo: Zoo, id: number): Done {
  const s = zoo.staff.find((o) => o.id === id);
  if (!s) return fail('nothing');
  zoo.staff = zoo.staff.filter((o) => o.id !== id);
  return { ok: true, cost: 0, undo: () => { zoo.staff.push(s); } };
}

/** The blocks next to the land that can be bought, with their price. */
export function landForSale(zoo: Zoo): Array<{ bx: number; by: number; price: number }> {
  const out = new Map<string, { bx: number; by: number; price: number }>();
  const price = landPrice(zoo.land.length);
  for (const b of zoo.land) {
    const [bx, by] = unkey(b);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const k = key(bx + dx, by + dy);
      if (!zoo.land.includes(k)) out.set(k, { bx: bx + dx, by: by + dy, price });
    }
  }
  return [...out.values()];
}

export function buyLand(zoo: Zoo, bx: number, by: number): Done {
  const k = key(bx, by);
  if (zoo.land.includes(k)) return fail('taken');
  if (!landForSale(zoo).some((l) => l.bx === bx && l.by === by)) return fail('adjacent');
  const price = landPrice(zoo.land.length);
  if (zoo.dollars < price) return fail('money');
  zoo.dollars -= price;
  zoo.land.push(k);
  touch(zoo);
  return { ok: true, cost: price, undo: () => { zoo.land = zoo.land.filter((b) => b !== k); zoo.dollars += price; touch(zoo); } };
}

/** What it costs to open something early, before the rating allows it. */
export const researchPrice = (price: number): number => Math.round((price * RESEARCH_FACTOR) / 10) * 10;

export function research(zoo: Zoo, id: string, price: number): Done {
  if (zoo.unlocked.includes(id)) return fail('taken');
  const cost = researchPrice(price);
  if (zoo.dollars < cost) return fail('money');
  zoo.dollars -= cost;
  zoo.unlocked.push(id);
  return { ok: true, cost, undo: () => { zoo.unlocked = zoo.unlocked.filter((u) => u !== id); zoo.dollars += cost; } };
}

export function setPrice(zoo: Zoo, price: number): void {
  zoo.price = Math.max(0, Math.min(100, Math.round(price)));
}

export const BLOCK_SIZE = BLOCK;
