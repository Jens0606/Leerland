// The turned copy of the zoo that the picture is drawn from (see turn.ts). Drawing code never has to know about turns: it is given a zoo whose tiles,
// paths, fences, things, animals, guests and staff are where they are in the turned picture, and a layout made from it. The copy is made of the real zoo
// by `Object.create`: whatever is not turned (the money, the time, the weather, a guest's mood...) is read live from the real zoo; what is turned is set
// on the copy (the maps of tiles are made again when the zoo changes, `zoo.rev`; the positions of the creatures every frame). Nothing here writes to the
// real zoo, and the copy is never saved or stepped. A turn of 0 gives the real zoo itself.
import { ITEM, sizeOf } from './catalogue';
import { facingOf } from './facing';
import { buildLayout, ENTRANCE, idx, inside, key, layoutOf, unkey, type Layout } from './layout';
import { rotFacing, rotPoint, rotRect, rotTile, turnNow, unrotTile, type Quarter } from './turn';
import type { Placed, Zoo } from './types';

export interface TurnedView {
  zoo: Zoo;
  L: Layout;
  k: Quarter;
  /** the gate of the zoo as it is in the turned picture */
  entrance: { x: number; y: number };
  /** the number of a pen of the real layout, from the number of the same pen in the turned one, and back */
  exToReal(viewId: number): number;
  exToView(realId: number): number;
}

interface Entry { k: Quarter; rev: number; zoo: Zoo; view: TurnedView }
const entries = new WeakMap<Zoo, Entry>();
const realOfView = new WeakMap<object, object>();

/** The real thing behind something of the turned copy (the thing itself when it is not from a copy): for the run-time maps that are kept by the real objects. */
export function realOf<T extends object>(o: T): T {
  return (realOfView.get(o) as T | undefined) ?? o;
}

/** The gate tile after k turns. */
export const entranceOf = (k: number): { x: number; y: number } => {
  const [x, y] = rotTile(k, ENTRANCE.x, ENTRANCE.y);
  return { x, y };
};

function rotMap<T>(m: Record<string, T>, k: number): Record<string, T> {
  const out: Record<string, T> = {};
  for (const kk of Object.keys(m)) {
    const [x, y] = unkey(kk);
    const [a, b] = rotTile(k, x, y);
    out[key(a, b)] = m[kk];
  }
  return out;
}

/** A thing of the zoo as it stands in the turned picture: its footprint turned, its door going round with the zoo, a scenery piece with two ways to face the way that matches. */
function viewItem(it: Placed, k: number): Placed {
  const v = Object.create(it) as Placed;
  const def = ITEM.get(it.kind);
  if (!def) return v;
  const fp = sizeOf(def, it);
  const r = rotRect(k, it.x, it.y, fp.w, fp.h);
  const nr = rotFacing(k, facingOf(it));
  v.x = r.x;
  v.y = r.y;
  // (a thing with two sides takes its first picture or its mirror; a square thing needs no mirror, and a building always carries its own turn)
  v.f = def.building ? nr % 2 === 1 : def.w === def.h ? Boolean(it.f) : nr % 2 === 1;
  v.r = nr;
  return v;
}

interface Track { k: number; v: { x: number; y: number; dir: 1 | -1; tx?: number; ty?: number }; px: number; py: number; dir: 1 | -1 }
const tracks = new WeakMap<object, Track>();
/**
 * A creature as it is in the turned picture: the same one (the rest is read from it), with its place turned. Which way it faces on the screen is
 * not what the simulation worked out for the real tiles, so it is worked out again from how it moves in the picture (as the simulation does).
 */
function viewCreature<T extends { x: number; y: number; dir: 1 | -1; tx?: number; ty?: number }>(o: T, k: number): T {
  const p = rotPoint(k, o.x, o.y);
  let e = tracks.get(o);
  if (!e || e.k !== k) {
    const v = Object.create(o) as Track['v'];
    realOfView.set(v, o);
    e = { k, v, px: p.x, py: p.y, dir: o.dir };
    tracks.set(o, e);
  } else {
    const dx = p.x - e.px;
    const dy = p.y - e.py;
    if (Math.abs(dx) > 1e-4) e.dir = dx + dy > 0 ? 1 : -1;
    e.px = p.x;
    e.py = p.y;
  }
  e.v.x = p.x;
  e.v.y = p.y;
  e.v.dir = e.dir;
  if (typeof o.tx === 'number' && typeof o.ty === 'number') {
    const t = rotPoint(k, o.tx, o.ty);
    e.v.tx = t.x;
    e.v.ty = t.y;
  }
  return e.v as unknown as T;
}

function build(zoo: Zoo, k: Quarter, real: Layout): TurnedView {
  const V = Object.create(zoo) as Zoo;
  realOfView.set(V, zoo);
  V.land = zoo.land.map((b) => {
    const [bx, by] = b.split(',').map(Number);
    const r = rotRect(k, bx * 12, by * 12, 12, 12);
    return `${Math.round(r.x / 12)},${Math.round(r.y / 12)}`;
  });
  V.ground = rotMap(zoo.ground, k);
  V.paths = rotMap(zoo.paths, k);
  V.fences = rotMap(zoo.fences, k);
  V.items = zoo.items.map((it) => viewItem(it, k));
  // (the marks of upgraded walls are kept by tile)
  const extra = Object.create(zoo.extra) as Zoo['extra'];
  const b6a = Object.create(zoo.extra.b6a) as Zoo['extra']['b6a'];
  b6a.walls = rotMap(zoo.extra.b6a.walls, k);
  extra.b6a = b6a;
  V.extra = extra;
  V.animals = [];
  V.visitors = [];
  V.staff = [];
  V.litter = {};
  const entrance = entranceOf(k);
  const L = buildLayout(V, entrance);
  const exReal: number[] = [];
  const exView: number[] = [];
  const first = (ex: { tiles: Array<[number, number]> }) => ex.tiles[0];
  for (const ex of L.exhibits) {
    const t = first(ex);
    if (!t) { exReal.push(-1); continue; }
    const [x, y] = unrotTile(k, t[0], t[1]);
    exReal.push(inside(real, x, y) ? real.ex[idx(real, x, y)] : -1);
  }
  for (const ex of real.exhibits) {
    const t = first(ex);
    if (!t) { exView.push(-1); continue; }
    const [x, y] = rotTile(k, t[0], t[1]);
    exView.push(inside(L, x, y) ? L.ex[idx(L, x, y)] : -1);
  }
  return { zoo: V, L, k, entrance, exToReal: (id) => exReal[id] ?? -1, exToView: (id) => exView[id] ?? -1 };
}

/** What changes all the time: where the creatures are, and the litter. */
function refresh(v: TurnedView, zoo: Zoo): void {
  const V = v.zoo;
  const k = v.k;
  V.animals = zoo.animals.map((a) => viewCreature(a, k));
  V.visitors = zoo.visitors.map((a) => viewCreature(a, k));
  V.staff = zoo.staff.map((a) => viewCreature(a, k));
  const litter: Record<string, number> = {};
  for (const kk of Object.keys(zoo.litter)) {
    const [x, y] = unkey(kk);
    const [a, b] = rotTile(k, x, y);
    litter[key(a, b)] = zoo.litter[kk];
  }
  V.litter = litter;
}

/** The zoo as the picture shows it now: turned by the current turn (turn.ts), or by `k`. */
export function turnedView(zoo: Zoo, k: Quarter = turnNow(), realL?: Layout): TurnedView {
  if (k === 0) return { zoo, L: realL ?? layoutOf(zoo), k, entrance: { ...ENTRANCE }, exToReal: (i) => i, exToView: (i) => i };
  let e = entries.get(zoo);
  if (!e || e.k !== k || e.rev !== zoo.rev || e.zoo !== zoo) {
    e = { k, rev: zoo.rev, zoo, view: build(zoo, k, realL ?? layoutOf(zoo)) };
    entries.set(zoo, e);
  }
  refresh(e.view, zoo);
  return e.view;
}
