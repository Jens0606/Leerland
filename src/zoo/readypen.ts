// A ready pen for one kind of animal, in one tap: the right ground, a fence that is strong enough, a gate, a trough with its food, water, a shelter,
// a tree for shade and a toy it likes, in the smallest square that fits its first group. The spec says what such a pen is made of (the "This animal
// needs" panel shows it before anything is bought), `readyPen` finds a free place and the price (or says why not), and `buildReady` builds it
// with the zoo's own actions (ground and fence brushes, a gate, the wall level, placed things), so one undo takes the whole pen back. Pure.
import { canPlace, enclosureAt, isOpen, paint, place, planGate, planInner, ringTiles, starsFor, type Done, type Why } from './actions';
import { levelChoice, setWallLevel, WALL_TRACK } from './b6a-wall';
import { BASE_LEVEL, wallNeed } from './b6a-tiles';
import { BLOCK, FENCE, GATE_FACTOR, GROUND, ITEM, PLAN_MAX } from './catalogue';
import { foodsOf, type FoodKind } from './diet';
import { fillTrough, TROUGH } from './feeding';
import { room } from './habitat';
import { ENTRANCE, isOwned, key, layoutOf, unkey } from './layout';
import { bestTerrain, shelterFor, toyFor, treeFor, waterFor } from './needs';
import type { FenceKind, Species, Terrain, Zoo } from './types';

export interface ReadySpec {
  sp: Species;
  /** tiles across, the fence included (a square) */
  side: number;
  fence: FenceKind;
  gate: FenceKind;
  ground: Terrain;
  /** the wall level the pen gets (1, 3 or 4; only a levelled fence can be raised) */
  level: number;
  /** the things inside, in the order they are put down: the trough first, then water, the shelter, the tree, the toy */
  items: string[];
  food: FoodKind;
  /** the kind that is locked (the fence or the ground): the pen cannot be built yet */
  locked: string | null;
}

/** The fence a kind needs: mesh for birds, glass for sea animals and reptiles, else wood or stone (stone from a stronger need, when it is open). */
export function fenceFor(zoo: Zoo, sp: Species): { fence: FenceKind; gate: FenceKind; level: number } {
  if (sp.habitat === 'aviary') return { fence: 'mesh', gate: 'mesh', level: 2 };
  if (sp.habitat === 'ocean' || sp.habitat === 'reptile') return { fence: 'glass', gate: 'glass', level: 5 };
  const need = wallNeed(sp);
  const open = (k: FenceKind): boolean => { const f = FENCE.get(k)!; return isOpen(zoo, k, f.stars); };
  if (need >= 3 && open('stone')) {
    // iron bars when the stars allow them, else stone
    const level = need >= 4 && (WALL_TRACK.stars[4] ?? 0) <= starsFor(zoo) ? 4 : 3;
    return { fence: 'stone', gate: 'stone', level };
  }
  return { fence: open('wood') ? 'wood' : 'wire', gate: open('wood') ? 'wood' : 'wire', level: 1 };
}

export function readySpec(zoo: Zoo, sp: Species): ReadySpec {
  const f = fenceFor(zoo, sp);
  const ground = bestTerrain(sp);
  const items = [TROUGH, waterFor(sp), shelterFor(sp), treeFor(sp), toyFor(zoo, sp)].filter((k): k is string => k !== null && ITEM.has(k) && isOpen(zoo, k, ITEM.get(k)!.stars));
  // the smallest square: room for the first group, a tile for every thing, and one to walk on
  const tiles = Math.ceil(room(sp, false) * Math.max(1, sp.social[0])) + items.reduce((n, k) => n + (ITEM.get(k)?.w ?? 1) * (ITEM.get(k)?.h ?? 1), 0) + 1;
  const side = Math.max(4, Math.min(PLAN_MAX, Math.ceil(Math.sqrt(tiles)) + 2));
  let locked: string | null = null;
  const fd = FENCE.get(f.fence)!;
  if (!isOpen(zoo, f.fence, fd.stars)) locked = f.fence;
  const gd = GROUND.get(ground)!;
  if (!locked && !isOpen(zoo, ground, gd.stars)) locked = ground;
  return { sp, side, fence: f.fence, gate: f.gate, ground, level: f.level, items, food: foodsOf(sp)[0], locked };
}

export interface ReadyQuote { cost: number; why: Why | null; parts: { pen: number; wall: number; things: number } }

/** What the pen costs on a square with its top corner at (x, y), or why it cannot stand there. */
export function quoteReady(zoo: Zoo, spec: ReadySpec, x: number, y: number): ReadyQuote {
  const r = { x0: x, y0: y, x1: x + spec.side - 1, y1: y + spec.side - 1 };
  const ring = ringTiles({ x: r.x0, y: r.y0 }, { x: r.x1, y: r.y1 });
  const inner = planInner(r);
  const L = layoutOf(zoo);
  for (const [tx, ty] of [...ring, ...inner]) {
    if (!isOwned(zoo, tx, ty)) return { cost: 0, why: 'outside', parts: { pen: 0, wall: 0, things: 0 } };
    if (tx === ENTRANCE.x && ty === ENTRANCE.y) return { cost: 0, why: 'entrance', parts: { pen: 0, wall: 0, things: 0 } };
    const k = key(tx, ty);
    if (zoo.paths[k] || zoo.fences[k]) return { cost: 0, why: zoo.paths[k] ? 'path' : 'taken', parts: { pen: 0, wall: 0, things: 0 } };
    const j = (ty - L.minY) * L.w + (tx - L.minX);
    if (tx >= L.minX && ty >= L.minY && tx < L.minX + L.w && ty < L.minY + L.h && (L.cover[j] >= 0 || L.ex[j] >= 0)) return { cost: 0, why: 'taken', parts: { pen: 0, wall: 0, things: 0 } };
  }
  // the ring must also not touch another pen's ground (the walls would be shared), and no animal may stand inside
  for (const [tx, ty] of ring) for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    const nx = tx + dx; const ny = ty + dy;
    if (nx < L.minX || ny < L.minY || nx >= L.minX + L.w || ny >= L.minY + L.h) continue;
    if (L.ex[(ny - L.minY) * L.w + (nx - L.minX)] >= 0) return { cost: 0, why: 'taken', parts: { pen: 0, wall: 0, things: 0 } };
  }
  if (zoo.animals.some((a) => Math.floor(a.x) >= r.x0 && Math.floor(a.x) <= r.x1 && Math.floor(a.y) >= r.y0 && Math.floor(a.y) <= r.y1)) return { cost: 0, why: 'taken', parts: { pen: 0, wall: 0, things: 0 } };
  const fence = FENCE.get(spec.fence)!;
  const gate = FENCE.get(spec.gate)!;
  let pen = (ring.length - 1) * fence.price + gate.price * GATE_FACTOR;
  if (spec.ground !== 'grass') pen += (GROUND.get(spec.ground)?.price ?? 0) * inner.length;
  // (only a levelled fence can be raised: every tile pays each step up, the gate tile double)
  let wall = 0;
  const base = BASE_LEVEL[spec.fence];
  if (base !== undefined) for (let l = base + 1; l <= spec.level; l++) wall += (WALL_TRACK.steps[l] ?? 0) * (ring.length - 1 + GATE_FACTOR);
  const things = spec.items.reduce((n, k) => n + (ITEM.get(k)?.price ?? 0), 0);
  return { cost: pen + wall + things, why: null, parts: { pen, wall, things } };
}

export interface ReadyPen {
  spec: ReadySpec;
  /** the top corner of the square (null when there is no room anywhere) */
  at: { x: number; y: number } | null;
  cost: number;
  parts: ReadyQuote['parts'];
  /** `space` no room on the land, `money` not enough dollars, `locked` the fence or ground is not open yet */
  why: 'space' | 'money' | 'locked' | null;
}

/** The place for a ready pen: the free square nearest to the paths (and then to the gate), so that a path to it is short. */
export function findSpot(zoo: Zoo, spec: ReadySpec): { x: number; y: number } | null {
  const paths = Object.keys(zoo.paths).map(unkey);
  let best: { x: number; y: number; d: number } | null = null;
  for (const b of zoo.land) {
    const [bx, by] = unkey(b);
    for (let y = by * BLOCK; y < (by + 1) * BLOCK; y++) for (let x = bx * BLOCK; x < (bx + 1) * BLOCK; x++) {
      // (a cheap check first: the far corner must be on owned land)
      if (!isOwned(zoo, x + spec.side - 1, y + spec.side - 1)) continue;
      const cx = x + spec.side / 2;
      const cy = y + spec.side / 2;
      let d = Math.abs(cx - ENTRANCE.x) + Math.abs(cy - ENTRANCE.y);
      for (const [px, py] of paths) d = Math.min(d, Math.abs(px - cx) + Math.abs(py - cy) + 4);
      if (best && d >= best.d) continue;
      if (quoteReady(zoo, spec, x, y).why) continue;
      best = { x, y, d };
    }
  }
  return best ? { x: best.x, y: best.y } : null;
}

/** The ready pen for a kind: where it would go, what it costs, and whether the child can have it now. */
export function readyPen(zoo: Zoo, sp: Species): ReadyPen {
  const spec = readySpec(zoo, sp);
  const none = { pen: 0, wall: 0, things: 0 };
  if (spec.locked) return { spec, at: null, cost: 0, parts: none, why: 'locked' };
  const at = findSpot(zoo, spec);
  if (!at) return { spec, at: null, cost: 0, parts: none, why: 'space' };
  const q = quoteReady(zoo, spec, at.x, at.y);
  return { spec, at, cost: q.cost, parts: q.parts, why: q.cost > zoo.dollars ? 'money' : null };
}

/** Builds the ready pen at a corner: ground, fence, gate, wall level, the things (the trough filled with its food). One undo takes it all back. */
export function buildReady(zoo: Zoo, sp: Species, x: number, y: number): Done {
  const spec = readySpec(zoo, sp);
  if (spec.locked) return { ok: false, why: 'locked' };
  const q = quoteReady(zoo, spec, x, y);
  if (q.why) return { ok: false, why: q.why };
  if (zoo.dollars < q.cost) return { ok: false, why: 'money' };
  const r = { x0: x, y0: y, x1: x + spec.side - 1, y1: y + spec.side - 1 };
  const ring = ringTiles({ x: r.x0, y: r.y0 }, { x: r.x1, y: r.y1 });
  const inner = planInner(r);
  const steps: Done[] = [];
  const run = (d: Done): boolean => { if (d.ok) steps.push(d); return d.ok; };
  const before = zoo.dollars;
  run(paint(zoo, { type: 'ground', terrain: spec.ground }, inner));
  const gate = planGate(zoo, r) ?? [Math.floor((r.x0 + r.x1) / 2), r.y1];
  run(paint(zoo, { type: 'fence', kind: spec.fence }, ring.filter(([tx, ty]) => tx !== gate[0] || ty !== gate[1])));
  run(paint(zoo, { type: 'fence', kind: spec.gate, gate: true }, [gate]));
  const exId = enclosureAt(zoo, inner[0][0], inner[0][1]);
  if (exId >= 0 && spec.level > (BASE_LEVEL[spec.fence] ?? 1) && levelChoice(zoo, layoutOf(zoo), exId, spec.level).why === 'ok') run(setWallLevel(zoo, layoutOf(zoo), exId, spec.level));
  // the things go along the far side first (the near side stays open for the animals and the gate)
  const spots = [...inner].sort((p, q2) => (p[1] - r.y0) * 100 + (p[0] - r.x0) - ((q2[1] - r.y0) * 100 + (q2[0] - r.x0)));
  let troughId = -1;
  for (const k of spec.items) {
    for (const [tx, ty] of spots) {
      if (canPlace(zoo, k, tx, ty)) continue;
      const d = place(zoo, k, tx, ty);
      if (d.ok) { steps.push(d); if (k === TROUGH) troughId = zoo.items[zoo.items.length - 1].id; break; }
    }
  }
  if (troughId >= 0) fillTrough(zoo, layoutOf(zoo), troughId, spec.food);
  const spent = before - zoo.dollars;
  zoo.rev++;
  return {
    ok: true, cost: spent,
    undo: () => {
      let any = false;
      for (const d of [...steps].reverse()) if (d.ok && d.undo()) any = true;
      if (troughId >= 0) delete zoo.extra.b3.troughs[String(troughId)];
      zoo.rev++;
      return any;
    },
  };
}

/** The tiles the pen would cover (for the picture before it is built). */
export function readyTiles(spec: ReadySpec, x: number, y: number): Array<[number, number]> {
  const out: Array<[number, number]> = [];
  for (let ty = y; ty < y + spec.side; ty++) for (let tx = x; tx < x + spec.side; tx++) out.push([tx, ty]);
  return out;
}
