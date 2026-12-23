// What an animal needs, as the farm's own rules see it: food of its kind, a pen with room (for the animals that live
// in one), something waiting to be collected, and a brushing now and then. Nothing here is new to the economy: every
// row only reads what logic.ts, pens.ts and care.ts already do, so a tick is a tick in the rules too. Also the "ready
// pen" for a new animal: the smallest ring of fence that holds one of its kind, and where it would fit on the land.
// Pure, so that it can be tested by itself.
import { CROP, GOOD, KIND, KINDS, kind, type Kind } from './catalogue';
import { key, nodeAt, tileOwned } from './land';
import { farmLevel, growing, itemAt, matCount, type Farm, type Placed } from './logic';
import { fenceCanGo, fenceCost, homeless, isFence, penAt, pensOf, ring, roomOf, standing, type Pen, type Piece } from './pens';

export type NeedId = 'food' | 'home' | 'room' | 'collect' | 'brush';

/** ok = a tick; soon = amber (one tap puts it right); no = red (something must be built or grown first) */
export type NeedState = 'ok' | 'soon' | 'no';

/** What the "fix it" button starts. */
export type Fix =
  | { type: 'feed' }
  | { type: 'collect' }
  | { type: 'grow'; good: string }
  | { type: 'pen' }
  | { type: 'move' }
  | { type: 'brush' }
  | { type: 'none' };

export interface Need {
  id: NeedId;
  state: NeedState;
  /** the picture on the row (a good's picture, or "art:fence") */
  pic: string;
  /** food: how much of it is in the store */
  have?: number;
  /** room: used and capacity of the pen */
  used?: number;
  cap?: number;
  fix: Fix;
}

/** Where a good comes from: the field, a tree, or an animal (for the hint when the store has none). */
export function sourceOf(good: string): { kind: 'crop' | 'tree' | 'animal'; level: number; by?: Kind } {
  const crop = CROP.get(good);
  if (crop) return { kind: 'crop', level: crop.level };
  const tree = KINDS.find((k) => k.fruit === good);
  if (tree) return { kind: 'tree', level: tree.level, by: tree };
  const maker = KINDS.find((k) => k.makes === good);
  return { kind: 'animal', level: maker?.level ?? 1, by: maker };
}

/** The pen this animal stands in now, if any. */
export function penOf(farm: Farm, item: Placed, now: number, pens = pensOf(farm, now)): Pen | undefined {
  return roomOf(item) > 0 ? penAt(pens, item.x, item.y) : undefined;
}

/** A pen (not this one) with room for this animal. */
export function penWithRoom(farm: Farm, item: Placed, now: number, pens = pensOf(farm, now)): Pen | undefined {
  const room = roomOf(item);
  const mine = penOf(farm, item, now, pens);
  return pens.find((p) => p !== mine && p.used + room <= p.capacity);
}

/** The checklist of one animal (empty for a thing that is not an animal). */
export function needsOf(farm: Farm, item: Placed, now = Date.now()): Need[] {
  const k = KIND.get(item.kind);
  if (!k?.eats) return [];
  const out: Need[] = [];
  const have = farm.goods[k.eats] ?? 0;
  // food: a maker that has eaten is busy making; a pet that has had a treat is full for a while
  const fed = k.makes ? Boolean(item.ready) : growing(item, now) > 0;
  out.push({ id: 'food', state: fed ? 'ok' : have > 0 ? 'soon' : 'no', pic: GOOD.get(k.eats)!.pic, have, fix: fed ? { type: 'none' } : have > 0 ? { type: 'feed' } : { type: 'grow', good: k.eats } });
  if (k.size) {
    const pens = pensOf(farm, now);
    const pen = penOf(farm, item, now, pens);
    const other = penWithRoom(farm, item, now, pens);
    const fix: Fix = other ? { type: 'move' } : { type: 'pen' };
    out.push({ id: 'home', state: pen ? 'ok' : 'no', pic: 'art:fence', fix: pen ? { type: 'none' } : fix });
    if (pen) out.push({ id: 'room', state: pen.used <= pen.capacity ? 'ok' : 'no', pic: 'house-with-garden', used: pen.used, cap: pen.capacity, fix: pen.used <= pen.capacity ? { type: 'none' } : fix });
  }
  if (k.makes) out.push({ id: 'collect', state: item.ready ? 'soon' : 'ok', pic: GOOD.get(k.makes)!.pic, fix: item.ready ? { type: 'collect' } : { type: 'none' } });
  if (k.id !== 'bees') {
    const brushed = (item.brushed ?? 0) > now;
    out.push({ id: 'brush', state: brushed ? 'ok' : 'soon', pic: 'sparkles', fix: brushed ? { type: 'none' } : { type: 'brush' } });
  }
  return out;
}

/** The worst state of a list: what colour the animal's badge is. */
export function worstOf(needs: Need[]): NeedState {
  return needs.some((n) => n.state === 'no') ? 'no' : needs.some((n) => n.state === 'soon') ? 'soon' : 'ok';
}

// ----- the ready pen -----

/** The inside of the smallest pen that holds one animal of this size (two free tiles for every unit of room). */
export function innerFor(size: number): { w: number; h: number } {
  const tiles = Math.max(2, 2 * size);
  // as square as it can be, the wider side first
  let best = { w: tiles, h: 1 };
  for (let h = 1; h * h <= tiles; h++) {
    const w = Math.ceil(tiles / h);
    if (w + h < best.w + best.h) best = { w, h };
  }
  return best;
}

/** How many free tiles a pen must have inside for this animal. */
export const tilesFor = (size: number): number => Math.max(2, 2 * size);

export interface ReadyPen {
  /** the two corners of the ring */
  a: { x: number; y: number };
  b: { x: number; y: number };
  pieces: Piece[];
  /** the tiles inside */
  inside: Array<{ x: number; y: number }>;
}

/** Whether a ring between these corners, and all the ground inside it, is free (the farm's own land, nothing on it). */
export function ringFree(farm: Farm, ax: number, ay: number, bx: number, by: number, now: number, things = standing(farm)): ReadyPen | null {
  const pieces = ring(ax, ay, bx, by);
  if (!pieces.length) return null;
  const animals = new Set(farm.items.filter((i) => KIND.get(i.kind)?.eats).map((i) => key(i.x, i.y)));
  const free = (x: number, y: number) => tileOwned(farm, x, y) && !nodeAt(farm, x, y, now) && !things.has(key(x, y)) && !animals.has(key(x, y));
  for (const p of pieces) if (!free(p.x, p.y)) return null;
  const inside: Array<{ x: number; y: number }> = [];
  for (let y = Math.min(ay, by) + 1; y < Math.max(ay, by); y++) {
    for (let x = Math.min(ax, bx) + 1; x < Math.max(ax, bx); x++) {
      if (!free(x, y)) return null;
      inside.push({ x, y });
    }
  }
  return { a: { x: Math.min(ax, bx), y: Math.min(ay, by) }, b: { x: Math.max(ax, bx), y: Math.max(ay, by) }, pieces, inside };
}

/** The nearest place on the land where a pen with this inside would fit (nearest to the house, so that it is not far away). */
export function findPenSpot(farm: Farm, inner: { w: number; h: number }, now = Date.now()): ReadyPen | null {
  const home = farm.items.find((i) => KIND.get(i.kind)?.hidden && KIND.get(i.kind)?.single) ?? { x: 1, y: 1 };
  const things = standing(farm);
  let best: ReadyPen | null = null;
  let bestD = Infinity;
  for (const plot of farm.plots) {
    const [px, py] = plot.split(',').map(Number);
    for (let y = py * 8 - inner.h - 1; y < py * 8 + 8; y++) {
      for (let x = px * 8 - inner.w - 1; x < px * 8 + 8; x++) {
        const d = (x + inner.w / 2 - home.x) ** 2 + (y + inner.h / 2 - home.y) ** 2;
        if (d >= bestD) continue;
        const r = ringFree(farm, x, y, x + inner.w + 1, y + inner.h + 1, now, things);
        if (r) {
          best = r;
          bestD = d;
        }
      }
    }
  }
  return best;
}

export type ReadyCheck = 'ok' | 'level' | 'stars' | 'mats' | 'space';

export interface ReadyOffer {
  kind: Kind;
  inner: { w: number; h: number };
  pen: ReadyPen | null;
  /** stars for the fence, wood for the fence, and stars for the animal: the whole price */
  penStars: number;
  wood: number;
  animalStars: number;
  total: number;
  check: ReadyCheck;
}

/**
 * The offer "build a ready pen, with the animal in it": its whole price, and whether it can be done now. Stars are
 * checked first (nothing is built with wood alone), then the wood, then whether there is open ground for it.
 */
export function readyPenOffer(farm: Farm, k: Kind, stars: number, now = Date.now(), animalPrice = k.price): ReadyOffer {
  const inner = innerFor(k.size ?? 1);
  const pieces = 2 * (inner.w + 2) + 2 * inner.h;
  const cost = fenceCost(pieces, 1);
  const total = cost.stars + animalPrice;
  const pen = findPenSpot(farm, inner, now);
  const level = Math.max(k.level, kind('fence').level);
  const check: ReadyCheck = farmLevel(farm) < level ? 'level' : stars < total ? 'stars' : matCount(farm, 'wood') < cost.wood ? 'mats' : !pen ? 'space' : 'ok';
  return { kind: k, inner, pen, penStars: cost.stars, wood: cost.wood, animalStars: animalPrice, total, check };
}

// ----- why something cannot stand somewhere -----

/** land: not the farm's own ground; thing: something stands there; pen: an animal outside a pen; full: no room in that pen (or it would leave an animal without room) */
export type WhyNot = 'land' | 'thing' | 'pen' | 'full' | 'fence';

/** Why this kind cannot stand here (null = it can). `ignore` is the thing being moved, whose own place does not count. */
export function whyNot(farm: Farm, k: Kind, x: number, y: number, ignore?: number, now = Date.now()): WhyNot | null {
  for (let dx = 0; dx < k.w; dx++) {
    for (let dy = 0; dy < k.h; dy++) {
      if (!tileOwned(farm, x + dx, y + dy)) return 'land';
      if (nodeAt(farm, x + dx, y + dy, now) || itemAt(farm, x + dx, y + dy, ignore)) return 'thing';
    }
  }
  if (k.size) {
    const pen = penAt(pensOf(farm, now, ignore), x, y);
    if (!pen) return 'pen';
    if (pen.used + k.size > pen.capacity) return 'full';
  }
  if (ignore !== undefined) {
    const item = farm.items.find((i) => i.id === ignore);
    if (item && isFence(item) && !fenceCanGo(farm, ignore, now)) return 'fence';
    // nothing may be put down on the floor of a pen if that leaves an animal in it without room (a field takes the floor)
    if (item) {
      const before = new Set(homeless(farm, now));
      const after = { ...farm, items: farm.items.map((i) => (i.id === ignore ? { ...i, x, y } : i)) };
      if (homeless(after, now).some((q) => !before.has(q))) return 'full';
    }
  }
  return null;
}

/** Can this thing be moved here? */
export const canMove = (farm: Farm, id: number, x: number, y: number, now = Date.now()): boolean => {
  const item = farm.items.find((i) => i.id === id);
  return Boolean(item) && whyNot(farm, kind(item!.kind), x, y, id, now) === null;
};

/** The pieces of fence round a pen, given one tile inside it. */
export function fenceAround(farm: Farm, pen: Pen): Placed[] {
  const inside = new Set(pen.tiles);
  return farm.items.filter((i) => isFence(i) && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => inside.has(key(i.x + a, i.y + b))));
}
