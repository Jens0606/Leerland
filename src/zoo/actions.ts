// What the child can do to the zoo: build, buy, hire, sell, erase. Each action checks the rules and
// the dollars, changes the zoo and hands back a way to undo it. Pure (no screen).
import type { Candidate } from './traits';
import { BLOCK, FENCE, GATE_FACTOR, GROUND, ITEM, PATH, PLAN, PLAN_MAX, RESEARCH_FACTOR, SELL_BACK, BABY_SELL, STAFF, landPrice, sizeOf } from './catalogue';
import { speciesOf } from './data';
import { facingOf, nextFacing, swapsSides } from './facing';
import { TRAIN_ID, trainFull } from './b5';
import { canStandOn } from './habitat';
import { AGE_BOUGHT } from './growth';
import { clearLimit, levelOpen, shopFull, speciesFull } from './b7a-xp';
import { clearDecorStop, decorBlocks } from './b7b-pen';
import { ENTRANCE, idx, inside, isOwned, key, layoutOf, unkey } from './layout';
import { forgetWall, marks } from './b6a-tiles';
import type { WallMark } from './b6a-state';
import type { FenceKind, PathKind, Placed, StaffKind, Terrain, Zoo, ZooAnimal } from './types';

export type Why = 'money' | 'locked' | 'blocked' | 'land' | 'entrance' | 'outside' | 'nothing' | 'unknown' | 'noenclosure' | 'taken' | 'adjacent' | 'full' | 'straddle' | 'needwater' | 'small' | 'path' | 'cap';
/** `undo` puts things back as far as they are still as the action left them, and says whether it did anything. */
export type Done = { ok: true; cost: number; undo: () => boolean; warn?: 'mixed' | 'ground' | 'lonely' } | { ok: false; why: Why };

export const fail = (why: Why): Done => ({ ok: false, why });

/** The highest rating the zoo has had counts for what is open. */
export const starsFor = (zoo: Zoo): number => Math.max(zoo.stars, zoo.bestStars);
export const isOpen = (zoo: Zoo, id: string, stars: number): boolean => (stars <= starsFor(zoo) && levelOpen(zoo, id, stars)) || zoo.unlocked.includes(id);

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
  // (a fence or a pen does not go over a path: erase the path first, so that no one is cut off by accident)
  if (b.type === 'fence') return !covered && !zoo.paths[k] && !(x === ENTRANCE.x && y === ENTRANCE.y);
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

interface Layer { path?: PathKind; fence?: { k: FenceKind; gate?: boolean }; ground?: Terrain }
interface TileChange { k: string; before: Layer; after: Layer; item?: Placed; paid: number; refund: number; wall?: WallMark }

const layerOf = (zoo: Zoo, k: string): Layer => ({ path: zoo.paths[k], fence: zoo.fences[k], ground: zoo.ground[k] });
const sameFence = (a?: { k: FenceKind; gate?: boolean }, b?: { k: FenceKind; gate?: boolean }): boolean => (!a && !b) || Boolean(a && b && a.k === b.k && Boolean(a.gate) === Boolean(b.gate));
const setLayer = (zoo: Zoo, k: string, l: Layer): void => {
  if (l.path) zoo.paths[k] = l.path; else delete zoo.paths[k];
  if (l.fence) zoo.fences[k] = l.fence; else delete zoo.fences[k];
  if (l.ground) zoo.ground[k] = l.ground; else delete zoo.ground[k];
};

/**
 * Lays a path, a fence, some ground (or erases) on tiles. Tiles that do not fit are skipped; the price is for those that changed.
 * The undo only puts back tiles that are still as this action left them (so that it can never make dollars out of nothing).
 */
export function paint(zoo: Zoo, b: Brush, tiles: ReadonlyArray<[number, number]>): Done {
  if (b.type !== 'erase' && brushStars(b) > starsFor(zoo) && !zoo.unlocked.includes(brushId(b))) return fail('locked');
  const price = brushPrice(b);
  let cost = 0;
  let skipped = false;
  let onPath = false;
  // plan first, so that nothing changes when the dollars do not reach
  const todo: Array<[number, number]> = [];
  const L = layoutOf(zoo);
  const seen = new Set<string>();
  for (const [x, y] of tiles) {
    const k = key(x, y);
    if (seen.has(k)) continue;
    seen.add(k);
    if (!brushOk(zoo, b, x, y)) {
      skipped = true;
      if (b.type === 'fence' && zoo.paths[k]) onPath = true;
      continue;
    }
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
  const changes: TileChange[] = [];
  let refund = 0;
  for (const [x, y] of todo) {
    const k = key(x, y);
    const before = layerOf(zoo, k);
    const ch: TileChange = { k, before, after: {}, paid: 0, refund: 0, ...(marks(zoo)[k] ? { wall: { ...marks(zoo)[k] } } : {}) };
    if (b.type === 'path') {
      zoo.paths[k] = b.kind;
      ch.paid = price;
    } else if (b.type === 'fence') {
      zoo.fences[k] = { k: b.kind, ...(b.gate ? { gate: true } : {}) };
      forgetWall(zoo, k);
      delete zoo.paths[k];
      ch.paid = price;
    } else if (b.type === 'ground') {
      if (b.terrain === 'grass') delete zoo.ground[k];
      else zoo.ground[k] = b.terrain;
      ch.paid = b.terrain === 'grass' ? 0 : price;
    } else {
      // erase: a thing first, then a fence, then a path, then the ground
      const it = coveredBy(zoo, x, y);
      if (it) {
        zoo.items = zoo.items.filter((o) => o.id !== it.id);
        ch.item = it;
        ch.refund = Math.floor((ITEM.get(it.kind)?.price ?? 0) * SELL_BACK);
      } else if (before.fence) {
        delete zoo.fences[k];
        forgetWall(zoo, k);
        ch.refund = Math.floor((FENCE.get(before.fence.k)?.price ?? 0) * (before.fence.gate ? GATE_FACTOR : 1) * SELL_BACK);
      } else if (before.path) {
        delete zoo.paths[k];
        ch.refund = Math.floor((PATH.get(before.path)?.price ?? 0) * SELL_BACK);
      } else if (before.ground) delete zoo.ground[k];
      else continue;
      refund += ch.refund;
    }
    ch.after = layerOf(zoo, k);
    changes.push(ch);
  }
  if (!changes.length) return fail(onPath ? 'path' : skipped ? 'blocked' : 'nothing');
  zoo.dollars += refund - cost;
  touch(zoo);
  return {
    ok: true,
    cost: cost - refund,
    undo: () => {
      let net = 0;
      let reverted = 0;
      for (const c of changes) {
        // only what is still as it was left
        const now = layerOf(zoo, c.k);
        const same = b.type === 'path' ? now.path === c.after.path : b.type === 'fence' ? sameFence(now.fence, c.after.fence) : b.type === 'ground' ? now.ground === c.after.ground
          : now.path === c.after.path && sameFence(now.fence, c.after.fence) && now.ground === c.after.ground;
        if (!same) continue;
        if (c.item) {
          // a thing that was erased comes back only if its place is still free
          const it = c.item;
          const def = ITEM.get(it.kind);
          let free = Boolean(def);
          const fp = def ? sizeOf(def, it) : { w: 0, h: 0 };
          for (let dy = 0; def && dy < fp.h; dy++) for (let dx = 0; dx < fp.w; dx++) if (coveredBy(zoo, it.x + dx, it.y + dy) || zoo.fences[key(it.x + dx, it.y + dy)]) free = false;
          if (!free) continue;
          zoo.items.push(it);
        } else if (b.type === 'erase') { setLayer(zoo, c.k, c.before); if (c.wall) marks(zoo)[c.k] = { ...c.wall }; }
        else if (b.type === 'path') { if (c.before.path) zoo.paths[c.k] = c.before.path; else delete zoo.paths[c.k]; }
        else if (b.type === 'fence') {
          if (c.before.fence) zoo.fences[c.k] = c.before.fence; else delete zoo.fences[c.k];
          if (c.wall && c.before.fence) marks(zoo)[c.k] = { ...c.wall }; else forgetWall(zoo, c.k);
          if (c.before.path) zoo.paths[c.k] = c.before.path;
        } else if (c.before.ground) zoo.ground[c.k] = c.before.ground; else delete zoo.ground[c.k];
        net += c.paid - c.refund;
        reverted++;
      }
      if (!reverted) return false;
      zoo.dollars = Math.max(0, zoo.dollars + net);
      touch(zoo);
      return true;
    },
  };
}

/** Whether a thing of this kind fits with its top corner on (x, y). */
export function canPlace(zoo: Zoo, kind: string, x: number, y: number, f = false, ignore = 0): Why | null {
  const def = ITEM.get(kind);
  if (!def) return 'unknown';
  const L = layoutOf(zoo);
  // (batch 5: only a few zoo trains, each one draws a loop of track)
  if (kind === TRAIN_ID && trainFull(zoo) && !zoo.items.some((i) => i.id === ignore)) { clearLimit(); return 'cap'; }
  clearDecorStop();
  // (7a: only so many shops of one kind, more with the zoo level)
  if (shopFull(zoo, kind, ignore)) return 'cap';
  let region = -9;
  const fp = sizeOf(def, { f });
  for (let dy = 0; dy < fp.h; dy++) for (let dx = 0; dx < fp.w; dx++) {
    const tx = x + dx;
    const ty = y + dy;
    if (!isOwned(zoo, tx, ty)) return 'outside';
    if (tx === ENTRANCE.x && ty === ENTRANCE.y) return 'entrance';
    const k = key(tx, ty);
    if (zoo.fences[k]) return 'blocked';
    if (inside(L, tx, ty) && L.cover[idx(L, tx, ty)] >= 0 && zoo.items[L.cover[idx(L, tx, ty)]]?.id !== ignore) return 'taken';
    if (def.solid && zoo.paths[k]) return 'path';
    const g = zoo.ground[k] ?? 'grass';
    if ((g === 'water' || g === 'ocean') && def.tag !== 'water' && !def.wet) return 'blocked';
    const r = inside(L, tx, ty) ? L.ex[idx(L, tx, ty)] : -1;
    if (region === -9) region = r;
    else if (region !== r) return 'straddle';
  }
  // (7b: a pen has only so much room for decorations; a pen that is over its room keeps what it has)
  if (region >= 0 && L.exhibits[region] && decorBlocks(L.exhibits[region], def, ignore)) { clearLimit(); return 'cap'; }
  return null;
}

export function place(zoo: Zoo, kind: string, x: number, y: number, f = false, r?: number): Done {
  const def = ITEM.get(kind);
  if (!def) return fail('unknown');
  if (!isOpen(zoo, kind, def.stars)) return fail('locked');
  const why = canPlace(zoo, kind, x, y, f);
  if (why) return fail(why);
  if (zoo.dollars < def.price) return fail('money');
  const turn = r === undefined ? (f ? 3 : 0) : r % 4;
  const item: Placed = { id: zoo.nextId++, kind, x, y, ...(turn % 2 ? { f: true } : {}), ...(turn ? { r: turn } : {}) };
  zoo.items.push(item);
  zoo.dollars -= def.price;
  touch(zoo);
  return {
    ok: true, cost: def.price,
    undo: () => {
      // gone already (erased, and the refund given): nothing to undo
      if (!zoo.items.some((o) => o.id === item.id)) return false;
      zoo.items = zoo.items.filter((o) => o.id !== item.id);
      zoo.dollars += def.price;
      touch(zoo);
      return true;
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
  return {
    ok: true, cost: -back,
    undo: () => {
      if (zoo.items.some((o) => o.id === id) || zoo.dollars < back || !def) return false;
      const fp = sizeOf(def, it);
      for (let dy = 0; dy < fp.h; dy++) for (let dx = 0; dx < fp.w; dx++) if (coveredBy(zoo, it.x + dx, it.y + dy)) return false;
      zoo.items.push(it);
      zoo.dollars -= back;
      touch(zoo);
      return true;
    },
  };
}

/**
 * Turns a thing that stands in the zoo the other way (free, no refund): its picture is mirrored, so a thing that is w by h tiles becomes h by w
 * (turned about its middle, as near as the tiles allow) and its door faces the other side. It is refused (and nothing changes) when it would
 * then lie on a path, a fence, another thing or land that is not owned; the guests and staff then still use it from the door side.
 */
export function rotateItem(zoo: Zoo, id: number): Done {
  const it = zoo.items.find((o) => o.id === id);
  if (!it) return fail('nothing');
  const def = ITEM.get(it.kind);
  if (!def) return fail('unknown');
  const was = { x: it.x, y: it.y, f: Boolean(it.f), r: facingOf(it) };
  const fp = sizeOf(def, it);
  // a building has four ways to face (the door goes round), a thing in the scenery two (its picture is mirrored)
  const nr = def.building ? nextFacing(was.r) : was.r ? 0 : 3;
  const nf = swapsSides(nr);
  const to = sizeOf(def, { f: nf });
  // the same middle, as near as the tiles allow
  const nx = it.x + Math.floor((fp.w - to.w) / 2);
  const ny = it.y + Math.floor((fp.h - to.h) / 2);
  const why = canPlace(zoo, it.kind, nx, ny, nf, id);
  if (why) return fail(why);
  it.x = nx;
  it.y = ny;
  if (nf) it.f = true; else delete it.f;
  if (nr) it.r = nr; else delete it.r;
  touch(zoo);
  return {
    ok: true, cost: 0,
    undo: () => {
      const now = zoo.items.find((o) => o.id === id);
      if (!now || canPlace(zoo, it.kind, was.x, was.y, was.f, id)) return false;
      now.x = was.x;
      now.y = was.y;
      if (was.f) now.f = true; else delete now.f;
      if (was.r) now.r = was.r; else delete now.r;
      touch(zoo);
      return true;
    },
  };
}

/** Where animals may be put: a tile inside an enclosure with nothing standing on it. */
export function enclosureAt(zoo: Zoo, x: number, y: number): number {
  const L = layoutOf(zoo);
  if (!inside(L, x, y)) return -1;
  const j = idx(L, x, y);
  return L.cover[j] >= 0 ? -1 : L.ex[j];
}

export function newAnimal(zoo: Zoo, sp: string, x: number, y: number, baby = false): ZooAnimal {
  return { id: zoo.nextId++, sp, x, y, food: 85, health: 100, happy: 55, dirt: 0, age: baby ? 0 : AGE_BOUGHT, baby, tx: x, ty: y, wait: 1, dir: 1 };
}

export function buyAnimal(zoo: Zoo, sp: string, x: number, y: number): Done {
  const s = speciesOf(sp);
  if (!s) return fail('unknown');
  if (!isOpen(zoo, sp, s.stars)) return fail('locked');
  // (7a: only so many animals of one kind, more with the zoo level)
  if (speciesFull(zoo, sp)) return fail('cap');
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
  zoo.stats.animalsBought++;
  const first = !zoo.everKept.includes(sp);
  if (first) zoo.everKept.push(sp);
  let warn: 'mixed' | 'ground' | 'lonely' | undefined;
  const mixed = [...here, a].some((o) => speciesOf(o.sp)?.predator) && [...here, a].some((o) => !speciesOf(o.sp)?.predator);
  if (mixed) warn = 'mixed';
  else if (here.filter((o) => o.sp === sp).length + 1 < s.social[0]) warn = 'lonely';
  touch(zoo);
  return {
    ok: true, cost: s.price, ...(warn ? { warn } : {}),
    undo: () => {
      // sold, or sent away, in the meantime: nothing to give back
      if (!zoo.animals.some((o) => o.id === a.id)) return false;
      zoo.animals = zoo.animals.filter((o) => o.id !== a.id);
      zoo.dollars += s.price;
      zoo.stats.animalsBought = Math.max(0, zoo.stats.animalsBought - 1);
      if (first && !zoo.animals.some((o) => o.sp === sp)) zoo.everKept = zoo.everKept.filter((k) => k !== sp);
      touch(zoo);
      return true;
    },
  };
}

export const sellValue = (a: ZooAnimal): number => Math.floor((speciesOf(a.sp)?.price ?? 0) * (a.baby || a.age < 3 ? BABY_SELL : SELL_BACK));

/** Sends an animal to another zoo for dollars (a baby that is not needed, or one that does not fit). */
export function sellAnimal(zoo: Zoo, id: number): Done {
  const a = zoo.animals.find((o) => o.id === id);
  if (!a) return fail('nothing');
  const v = sellValue(a);
  zoo.animals = zoo.animals.filter((o) => o.id !== id);
  zoo.dollars += v;
  zoo.stats.animalsSent++;
  touch(zoo);
  return {
    ok: true, cost: -v,
    undo: () => {
      if (zoo.animals.some((o) => o.id === id) || zoo.dollars < v) return false;
      zoo.animals.push(a);
      zoo.dollars -= v;
      zoo.stats.animalsSent = Math.max(0, zoo.stats.animalsSent - 1);
      touch(zoo);
      return true;
    },
  };
}

export type MoveResult = { ok: true } | { ok: false; why: 'nothing' | 'same' | 'full' | 'ground' | 'mixed' };

/** Moves an animal (a baby that has grown, or one that is not happy where it is) to another enclosure: it is put on a free tile that it can stand on. */
export function relocateAnimal(zoo: Zoo, id: number, exId: number): MoveResult {
  const a = zoo.animals.find((o) => o.id === id);
  const sp = a && speciesOf(a.sp);
  if (!a || !sp) return { ok: false, why: 'nothing' };
  const L = layoutOf(zoo);
  const ex = L.exhibits[exId];
  if (!ex) return { ok: false, why: 'nothing' };
  const here = inside(L, Math.floor(a.x), Math.floor(a.y)) ? L.ex[idx(L, Math.floor(a.x), Math.floor(a.y))] : -1;
  if (here === exId) return { ok: false, why: 'same' };
  const others = zoo.animals.filter((o) => o.id !== id && inside(L, Math.floor(o.x), Math.floor(o.y)) && L.ex[idx(L, Math.floor(o.x), Math.floor(o.y))] === exId);
  if ([...others, a].some((o) => speciesOf(o.sp)?.predator) && [...others, a].some((o) => !speciesOf(o.sp)?.predator)) return { ok: false, why: 'mixed' };
  const free = ex.tiles.filter(([x, y]) => L.cover[idx(L, x, y)] < 0);
  if (!free.length) return { ok: false, why: 'full' };
  const fit = free.filter(([x, y]) => canStandOn(sp, zoo.ground[key(x, y)] ?? 'grass'));
  if (!fit.length) return { ok: false, why: 'ground' };
  const [x, y] = fit[(id * 7 + zoo.day) % fit.length];
  a.x = x + 0.5;
  a.y = y + 0.5;
  a.tx = a.x;
  a.ty = a.y;
  a.wait = 1;
  touch(zoo);
  return { ok: true };
}

/** Names an animal (at most 16 letters; an empty name takes the name away). */
export function nameAnimal(zoo: Zoo, id: number, name: string): boolean {
  const a = zoo.animals.find((o) => o.id === id);
  if (!a) return false;
  const clean = cleanName(name, 16);
  if (clean) a.name = clean;
  else delete a.name;
  return true;
}

/** Names the zoo (at most 24 letters). */
export function nameZoo(zoo: Zoo, name: string): void {
  zoo.name = cleanName(name, 24);
}

export function cleanName(name: string, max: number): string {
  return name.replace(/[\u0000-\u001f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, max);
}

/** Hires somebody: one of the three who offer themselves (traits.ts), or just an ordinary worker. */
export function hire(zoo: Zoo, kind: StaffKind, who?: Candidate): Done {
  const def = STAFF.get(kind);
  if (!def) return fail('unknown');
  if (!isOpen(zoo, `staff-${kind}`, def.stars)) return fail('locked');
  if (zoo.dollars < def.hire) return fail('money');
  zoo.dollars -= def.hire;
  const s: Zoo['staff'][number] = { id: zoo.nextId++, kind, x: ENTRANCE.x + 0.5, y: ENTRANCE.y + 0.5, route: [], job: null, busy: 0, face: who?.face ?? zoo.staff.length % 6, dir: 1 as const, wage: who?.wage ?? def.wage, idle: 0, ...(who ? { name: who.name, att: { ...who.att }, spec: [...who.spec] } : {}) };
  zoo.staff.push(s);
  zoo.strike = false;
  return {
    ok: true, cost: def.hire,
    undo: () => {
      if (!zoo.staff.some((o) => o.id === s.id)) return false;
      zoo.staff = zoo.staff.filter((o) => o.id !== s.id);
      zoo.dollars += def.hire;
      return true;
    },
  };
}

export function fire(zoo: Zoo, id: number): Done {
  const s = zoo.staff.find((o) => o.id === id);
  if (!s) return fail('nothing');
  zoo.staff = zoo.staff.filter((o) => o.id !== id);
  return { ok: true, cost: 0, undo: () => { if (zoo.staff.some((o) => o.id === id)) return false; zoo.staff.push(s); return true; } };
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
  return {
    ok: true, cost: price,
    undo: () => {
      if (!zoo.land.includes(k)) return false;
      // a block with things on it is not given back (the child would lose what is built there)
      const inBlock = (x: number, y: number) => Math.floor(x / BLOCK) === bx && Math.floor(y / BLOCK) === by;
      const used = zoo.items.some((i) => inBlock(i.x, i.y)) || zoo.animals.some((a) => inBlock(Math.floor(a.x), Math.floor(a.y)))
        || Object.keys(zoo.fences).some((f) => { const [x, y] = unkey(f); return inBlock(x, y); }) || Object.keys(zoo.paths).some((f) => { const [x, y] = unkey(f); return inBlock(x, y); });
      if (used || zoo.land.length < 2) return false;
      zoo.land = zoo.land.filter((b) => b !== k);
      zoo.dollars += price;
      touch(zoo);
      return true;
    },
  };
}

/** What it costs to open something early, before the rating allows it. */
export const researchPrice = (price: number): number => Math.round((price * RESEARCH_FACTOR) / 10) * 10;

export function research(zoo: Zoo, id: string, price: number): Done {
  if (zoo.unlocked.includes(id)) return fail('taken');
  const cost = researchPrice(price);
  if (zoo.dollars < cost) return fail('money');
  zoo.dollars -= cost;
  zoo.unlocked.push(id);
  return { ok: true, cost, undo: () => { if (!zoo.unlocked.includes(id)) return false; zoo.unlocked = zoo.unlocked.filter((u) => u !== id); zoo.dollars += cost; return true; } };
}

export function setPrice(zoo: Zoo, price: number): void {
  zoo.price = Math.max(0, Math.min(100, Math.round(price)));
}

// ----- exhibit plans -----

export interface PlanRect { x0: number; y0: number; x1: number; y1: number }

/** The rectangle between two tiles, at most PLAN_MAX across. */
export function planRect(a: { x: number; y: number }, b: { x: number; y: number }): PlanRect {
  const x0 = Math.min(a.x, b.x);
  const y0 = Math.min(a.y, b.y);
  return { x0, y0, x1: Math.min(Math.max(a.x, b.x), x0 + PLAN_MAX - 1), y1: Math.min(Math.max(a.y, b.y), y0 + PLAN_MAX - 1) };
}

/** Where the gate of a plan goes: a ring tile (not a corner) whose outside neighbour is on the grounds, the nearest to a path. */
export function planGate(zoo: Zoo, r: PlanRect): [number, number] | null {
  const L = layoutOf(zoo);
  const paths = Object.keys(zoo.paths).map(unkey);
  let best: { t: [number, number]; d: number } | null = null;
  const consider = (x: number, y: number, ox: number, oy: number): void => {
    if (!isOwned(zoo, ox, oy) || !inside(L, ox, oy)) return;
    if (!L.grounds[idx(L, ox, oy)] || zoo.fences[key(ox, oy)] || (x === ENTRANCE.x && y === ENTRANCE.y)) return;
    let d = 40;
    for (const [px, py] of paths) d = Math.min(d, Math.abs(px - ox) + Math.abs(py - oy));
    // a little preference for the middle of the side
    d += Math.abs(x - (r.x0 + r.x1) / 2) * 0.01 + Math.abs(y - (r.y0 + r.y1) / 2) * 0.01;
    if (!best || d < best.d) best = { t: [x, y], d };
  };
  for (let x = r.x0 + 1; x < r.x1; x++) { consider(x, r.y0, x, r.y0 - 1); consider(x, r.y1, x, r.y1 + 1); }
  for (let y = r.y0 + 1; y < r.y1; y++) { consider(r.x0, y, r.x0 - 1, y); consider(r.x1, y, r.x1 + 1, y); }
  return best ? (best as { t: [number, number] }).t : null;
}

/** The tiles inside the ring of a rectangle. */
export function planInner(r: PlanRect): Array<[number, number]> {
  const out: Array<[number, number]> = [];
  for (let y = r.y0 + 1; y < r.y1; y++) for (let x = r.x0 + 1; x < r.x1; x++) out.push([x, y]);
  return out;
}

/** What a plan on a rectangle costs (the ground, the fence, the gate, the things), or why it cannot be built. */
export function quotePlan(zoo: Zoo, planId: string, r: PlanRect): { cost: number; why: Why | null; tiles: number } {
  const plan = PLAN.get(planId);
  if (!plan) return { cost: 0, why: 'unknown', tiles: 0 };
  const w = r.x1 - r.x0 + 1;
  const h = r.y1 - r.y0 + 1;
  if (w < plan.min || h < plan.min) return { cost: 0, why: 'small', tiles: w * h };
  const ring = ringTiles({ x: r.x0, y: r.y0 }, { x: r.x1, y: r.y1 });
  const inner = planInner(r);
  for (const [x, y] of [...ring, ...inner]) {
    if (!isOwned(zoo, x, y)) return { cost: 0, why: 'outside', tiles: w * h };
    if (x === ENTRANCE.x && y === ENTRANCE.y) return { cost: 0, why: 'entrance', tiles: w * h };
    if (coveredBy(zoo, x, y)) return { cost: 0, why: 'taken', tiles: w * h };
    if (zoo.paths[key(x, y)]) return { cost: 0, why: 'path', tiles: w * h };
  }
  if (inner.some(([x, y]) => zoo.fences[key(x, y)])) return { cost: 0, why: 'blocked', tiles: w * h };
  const fence = FENCE.get(plan.fence)!;
  const gate = FENCE.get(plan.gate)!;
  let cost = (ring.length - 1) * fence.price + gate.price * GATE_FACTOR;
  if (plan.ground !== 'grass') cost += (GROUND.get(plan.ground)?.price ?? 0) * inner.length;
  if (plan.pool) cost += (GROUND.get('water')?.price ?? 0) * 2;
  for (const k of plan.items) cost += ITEM.get(k)?.price ?? 0;
  return { cost, why: null, tiles: w * h };
}

/** Builds a plan on a rectangle: ground, ring of fence, a gate, a pool and the first things inside. One undo takes it all back. */
export function buildPlan(zoo: Zoo, planId: string, a: { x: number; y: number }, b: { x: number; y: number }): Done {
  const plan = PLAN.get(planId);
  if (!plan) return fail('unknown');
  if (plan.stars > starsFor(zoo)) return fail('locked');
  const r = planRect(a, b);
  const q = quotePlan(zoo, planId, r);
  if (q.why) return fail(q.why);
  if (zoo.dollars < q.cost) return fail('money');
  const ring = ringTiles({ x: r.x0, y: r.y0 }, { x: r.x1, y: r.y1 });
  const inner = planInner(r);
  const gate = planGate(zoo, r);
  const steps: Done[] = [];
  const run = (d: Done): void => { if (d.ok) steps.push(d); };
  // the paths that run through the inside are taken away (a path does not belong in an enclosure)
  const gone: Array<[string, PathKind]> = [];
  for (const [x, y] of [...ring, ...inner]) { const k = key(x, y); if (zoo.paths[k]) { gone.push([k, zoo.paths[k]]); delete zoo.paths[k]; } }
  const before = zoo.dollars;
  if (plan.ground !== 'grass') run(paint(zoo, { type: 'ground', terrain: plan.ground }, inner));
  else run(paint(zoo, { type: 'ground', terrain: 'grass' }, inner));
  run(paint(zoo, { type: 'fence', kind: plan.fence }, ring.filter(([x, y]) => !gate || x !== gate[0] || y !== gate[1])));
  if (gate) run(paint(zoo, { type: 'fence', kind: plan.gate, gate: true }, [gate]));
  else {
    // no way to the grounds from here: the gate goes in the middle of the lower side (the child can move it)
    const gx = Math.floor((r.x0 + r.x1) / 2);
    run(paint(zoo, { type: 'fence', kind: plan.gate, gate: true }, [[gx, r.y1]]));
  }
  if (plan.pool && inner.length >= 6) run(paint(zoo, { type: 'ground', terrain: 'water' }, [[r.x1 - 1, r.y0 + 1], [r.x1 - 1, r.y0 + 2]]));
  // a tank has a ledge of land in the back corner for the animals that rest out of the water
  if (plan.ledge) {
    const cols = inner.length >= 36 ? 2 : 1;
    const ledge: Array<[number, number]> = [];
    for (let dy = 0; dy < 2; dy++) for (let dx = 0; dx < cols; dx++) ledge.push([r.x0 + 1 + dx, r.y0 + 1 + dy]);
    run(paint(zoo, { type: 'ground', terrain: plan.ledge }, ledge));
  }
  // the first things inside, in the free tiles near the far corner
  const spots = [...inner].sort((p, q2) => (p[0] - r.x0) + (r.y1 - p[1]) - ((q2[0] - r.x0) + (r.y1 - q2[1])));
  for (const k of plan.items) {
    for (const [x, y] of spots) {
      if (canPlace(zoo, k, x, y)) continue;
      const d = place(zoo, k, x, y);
      if (d.ok) { steps.push(d); break; }
    }
  }
  const spent = before - zoo.dollars;
  return {
    ok: true, cost: spent,
    undo: () => {
      let any = false;
      for (const d of [...steps].reverse()) if (d.ok && d.undo()) any = true;
      for (const [k, p] of gone) if (!zoo.paths[k] && !zoo.fences[k]) zoo.paths[k] = p;
      touch(zoo);
      return any;
    },
  };
}

export const BLOCK_SIZE = BLOCK;

/** What guests can reach now: the pens they can see (by the first tile of the pen) and the things they can use (by id). */
export function reachNow(zoo: Zoo): { pens: Set<string>; things: Set<number> } {
  const L = layoutOf(zoo);
  const pens = new Set<string>();
  for (const e of L.exhibits) if (L.views.get(e.id)?.length && e.tiles.length) pens.add(key(e.tiles[0][0], e.tiles[0][1]));
  const things = new Set<number>();
  zoo.items.forEach((it, i) => { if (L.access.get(i)?.length) things.add(it.id); });
  return { pens, things };
}

/** How many pens and things guests could reach before and cannot now (a path was erased): for a gentle word to the child. */
export function cutOff(before: { pens: Set<string>; things: Set<number> }, zoo: Zoo): { pens: number; things: number } {
  const now = reachNow(zoo);
  let pens = 0;
  let things = 0;
  for (const p of before.pens) if (!now.pens.has(p)) pens++;
  for (const t of before.things) if (!now.things.has(t) && zoo.items.some((i) => i.id === t)) things++;
  return { pens, things };
}
