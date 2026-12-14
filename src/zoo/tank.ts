// Water tanks. An enclosure that is walled with glass all round and has water in it (a rectangle) is a tank: drawn as a tall
// glass box with the water inside, the animals swimming behind the front glass, the guests standing at the glass to look in.
// This file has the rules (how deep a tank is, what a species needs), the picture of a tank for the zoo screen (cached glass and water
// layers, live animals and bubbles) and the hooks that render.ts calls. The drawing of the glass itself is art/tank-art.ts, where the
// animals swim is tank-swim.ts.
import { STAGE_SCALE, stageOf } from './growth';
import { mirrorX } from './flip';
import { TH, TW, toIso } from '../farm/iso';
import { ITEM, sizeOf, type Item } from './catalogue';
import { speciesOf } from './data';
import { idx, inside, key, type Exhibit, type Layout } from './layout';
import { sprite, stamp } from './sprites';
import { drawBack, drawBubbles, drawCaustics, drawFront, drawFrontWave, drawHaze, drawLedge, drawSurface, tankBox, type Face, type TankLook, type Tone } from './art/tank-art';
import { hatchOf, spotAt, swimKind, type Body, type Room, type Spot } from './tank-swim';
import type { Species, Terrain, Zoo, ZooAnimal } from './types';

// ----- the rules (pure) -----

/** Pixels of glass height for each step of depth, and the plinth the tank stands on. */
export const PX_PER_DEPTH = 12;
export const BASE_PX = 6;
/** A glass enclosure is a tank when this much of it is water. */
export const MIN_WET = 0.25;
/** Animals are drawn a little bigger inside a tank, so that they can be seen through the glass. */
export const TANK_SCALE = 1.3;

export interface TankShape {
  /** the tiles inside, as a rectangle */
  ix0: number; iy0: number; ix1: number; iy1: number;
  iw: number; ih: number;
  /** how deep the water is, in steps: 2 (a small fish tank) .. 6 */
  depth: number;
  /** the part of the tiles that is water */
  wet: number;
}

const shapes = new WeakMap<Exhibit, TankShape | null>();

/** The tank an enclosure makes, or null (it is not glass all round, has too little water, or is not a rectangle). */
export function tankShape(ex: Exhibit): TankShape | null {
  const hit = shapes.get(ex);
  if (hit !== undefined) return hit;
  let out: TankShape | null = null;
  const wetN = (ex.terrain.water ?? 0) + (ex.terrain.ocean ?? 0);
  const total = ex.tiles.length;
  if (ex.glass && total >= 9 && wetN >= total * MIN_WET) {
    let ix0 = Infinity, iy0 = Infinity, ix1 = -Infinity, iy1 = -Infinity;
    for (const [x, y] of ex.tiles) { ix0 = Math.min(ix0, x); iy0 = Math.min(iy0, y); ix1 = Math.max(ix1, x); iy1 = Math.max(iy1, y); }
    const iw = ix1 - ix0 + 1;
    const ih = iy1 - iy0 + 1;
    if (iw * ih === total && iw >= 3 && ih >= 3) {
      out = { ix0, iy0, ix1, iy1, iw, ih, depth: Math.max(2, Math.min(6, Math.round(0.55 * Math.min(iw, ih) + 0.9))), wet: wetN / total };
    }
  }
  shapes.set(ex, out);
  return out;
}

/** Penguins and seals swim as well as walk: the water of a tank suits them. */
export const isSwimmer = (sp: Pick<Species, 'shape'>): boolean => sp.shape === 'penguin' || sp.shape === 'seal';
/** Animals of the water (and the swimmers) are the ones whose tank must be deep enough. */
export const livesInWater = (sp: Pick<Species, 'habitat' | 'shape'>): boolean => sp.habitat === 'ocean' || isSwimmer(sp);

/** How deep a tank must be for a species (in steps of depth), by how big it is: a whale needs a big tank. */
export const depthNeeded = (sp: Pick<Species, 'size'>): number => [2, 3, 4, 5][Math.max(1, Math.min(4, sp.size)) - 1];

/** Whether the tank (if the enclosure is one) is too shallow for the animal. */
export function tooShallow(ex: Exhibit, sp: Species): boolean {
  const s = tankShape(ex);
  return Boolean(s && livesInWater(sp) && s.depth < depthNeeded(sp));
}

/** Whether a tile is in front of the glass (the side from where the guests look into a tank). */
export function inFront(ex: Exhibit, x: number, y: number): boolean {
  const s = tankShape(ex);
  return !s || x > s.ix1 + 1 || y > s.iy1 + 1;
}

// ----- what the zoo screen draws -----

/** The adapters that render.ts hands over (the pictures of animals and things are its business). */
export interface TankEnv {
  /** an animal at the origin facing right, cut off and cached, in the underwater or the usual picture */
  animal(g: CanvasRenderingContext2D, sp: Species, pose: 'idle' | 'walk' | 'eat' | 'sleep', t: number, scale: number, live: boolean, under: boolean): void;
  /** how far the picture reaches above and below its origin (pixels at scale 1) */
  body(sp: Species, under: boolean): Body;
  thing(g: CanvasRenderingContext2D, def: Item, x: number, y: number, t: number): void;
  ring(g: CanvasRenderingContext2D, x: number, y: number, r: number, colour: string): void;
  label(g: CanvasRenderingContext2D, x: number, y: number, text: string, colour: string): void;
  bubble(g: CanvasRenderingContext2D, icon: 'sick' | 'hungry', x: number, y: number, t: number): void;
}

export interface Tank {
  id: number;
  ex: Exhibit;
  s: TankShape;
  /** the water box in tiles and its north corner (tile coordinates) */
  w: number; h: number; nx: number; ny: number;
  top: number; base: number; surf: number; ledgeZ: number;
  tone: Tone;
  seed: number;
  water: Array<[number, number]>;
  ledge: Array<[number, number, Terrain]>;
  ledgeKeys: Set<string>;
  floor: Set<string>;
  items: Set<number>;
  gates: Array<{ face: Face; c: number }>;
}

export interface TankSet {
  list: Tank[];
  /** the tiles inside a tank, and the tiles of its fence */
  floor: Set<string>;
  walls: Set<string>;
  /** the things (by id) that stand inside a tank */
  items: Set<number>;
  byEx: Map<number, Tank>;
}

const EMPTY: TankSet = { list: [], floor: new Set(), walls: new Set(), items: new Set(), byEx: new Map() };
let setCache: { L: Layout; rev: number; set: TankSet } | null = null;

/** The tanks of the zoo (worked out again only when the zoo has changed). */
export function tanksOf(zoo: Zoo, L: Layout): TankSet {
  if (setCache && setCache.L === L && setCache.rev === zoo.rev) return setCache.set;
  const list: Tank[] = [];
  for (const ex of L.exhibits) {
    const s = tankShape(ex);
    if (!s) continue;
    const water: Array<[number, number]> = [];
    const ledge: Array<[number, number, Terrain]> = [];
    const ledgeKeys = new Set<string>();
    const floor = new Set<string>();
    let ocean = 0, shallow = 0, icy = 0;
    for (const [x, y] of ex.tiles) {
      const terr = zoo.ground[key(x, y)] ?? 'grass';
      floor.add(key(x, y));
      if (terr === 'water' || terr === 'ocean') {
        water.push([x - s.ix0, y - s.iy0]);
        if (terr === 'ocean') ocean++; else shallow++;
      } else {
        ledge.push([x - s.ix0, y - s.iy0, terr]);
        ledgeKeys.add(key(x, y));
        if (terr === 'snow' || terr === 'ice') icy++;
      }
    }
    const tone: Tone = icy > 0 && icy >= ledge.length * 0.5 ? 'icy' : shallow > ocean ? 'shallow' : 'deep';
    // a tank with a ledge has glass that goes up well above the water (the animals on the ledge stand in it)
    const gap = ledge.length ? 26 : 8;
    const top = BASE_PX + s.depth * PX_PER_DEPTH + gap;
    const gates: Tank['gates'] = [];
    const w = s.iw + 1;
    const h = s.ih + 1;
    for (const [gx, gy] of ex.gates) {
      if (gy === s.iy0 - 1) gates.push({ face: 'NE', c: gx - s.ix0 + 1 });
      else if (gy === s.iy1 + 1) gates.push({ face: 'SW', c: gx - s.ix0 + 1 });
      else if (gx === s.ix0 - 1) gates.push({ face: 'NW', c: gy - s.iy0 + 1 });
      else if (gx === s.ix1 + 1) gates.push({ face: 'SE', c: gy - s.iy0 + 1 });
    }
    list.push({
      id: ex.id, ex, s, w, h, nx: s.ix0 - 0.5, ny: s.iy0 - 0.5, top, base: BASE_PX, surf: top - gap, ledgeZ: top - gap + 4, tone, seed: (s.ix0 * 31 + s.iy0 * 17 + 7) % 997,
      water, ledge, ledgeKeys, floor, items: new Set(ex.items.map((i) => i.id)), gates,
    });
  }
  let set = EMPTY;
  if (list.length) {
    set = { list, floor: new Set(), walls: new Set(), items: new Set(), byEx: new Map() };
    for (const t of list) {
      set.byEx.set(t.id, t);
      for (const k of t.floor) set.floor.add(k);
      for (const i of t.items) set.items.add(i);
      const { ix0, iy0, ix1, iy1 } = t.s;
      for (let x = ix0 - 1; x <= ix1 + 1; x++) for (const y of [iy0 - 1, iy1 + 1]) { const k = key(x, y); if (zoo.fences[k]) set.walls.add(k); }
      for (let y = iy0 - 1; y <= iy1 + 1; y++) for (const x of [ix0 - 1, ix1 + 1]) { const k = key(x, y); if (zoo.fences[k]) set.walls.add(k); }
    }
  }
  setCache = { L, rev: zoo.rev, set };
  return set;
}

/** The tank an animal is in, or null. */
export function tankOfAnimal(L: Layout, ts: TankSet, a: ZooAnimal): Tank | null {
  if (!ts.list.length) return null;
  const tx = Math.floor(a.x);
  const ty = Math.floor(a.y);
  if (!inside(L, tx, ty)) return null;
  const e = L.ex[idx(L, tx, ty)];
  return e >= 0 ? ts.byEx.get(e) ?? null : null;
}

const isAir = (sp: Species): boolean => { const k = swimKind(sp); return k === 'leaper' || k === 'otter' || k === 'floater' || k === 'penguin' || k === 'turtle'; };

function lookOf(tk: Tank, air: boolean, hatch: { u: number; v: number } | null): TankLook {
  void air;
  return { w: tk.w, h: tk.h, top: tk.top, base: tk.base, surf: tk.surf, water: tk.water, ledge: tk.ledge.map(([i, j]) => [i, j] as [number, number]), tone: tk.tone, hatch, gates: tk.gates, seed: tk.seed };
}

/** The room in a tank for swimming (tiles, from the middle of the walls) and the school helper. */
function roomOf(tk: Tank, groups: Map<string, ZooAnimal[]>): Room {
  const { s } = tk;
  return {
    x0: s.ix0 - 0.5, y0: s.iy0 - 0.5, x1: s.ix1 + 1.5, y1: s.iy1 + 1.5,
    zFloor: tk.base, zSurf: tk.surf, zLedge: tk.ledgeZ,
    ledge: (tx, ty) => tk.ledgeKeys.has(key(tx, ty)),
    school: (sp, id) => {
      const g = groups.get(sp) ?? [];
      let cx = 0, cy = 0, k = 0;
      g.forEach((a, i) => { cx += a.x; cy += a.y; if (a.id === id) k = i; });
      const n = Math.max(1, g.length);
      return { n, k, cx: cx / n, cy: cy / n };
    },
  };
}

const lookCache = new Map<string, TankLook>();
function backFront(tk: Tank, look: TankLook): { back: ReturnType<typeof sprite>; front: ReturnType<typeof sprite>; box: ReturnType<typeof tankBox> } {
  const box = tankBox(look);
  const sig = `${tk.w}x${tk.h}:${tk.s.depth}:${tk.tone}:${look.hatch ? 1 : 0}:${tk.seed}:${tk.water.length}:${tk.ledge.map((l) => `${l[0]}.${l[1]}`).join(',')}:${tk.gates.map((g) => `${g.face}${g.c}`).join(',')}`;
  const w = box.x1 - box.x0;
  const h = box.y1 - box.y0;
  if (lookCache.size > 40) lookCache.clear();
  lookCache.set(sig, look);
  const back = sprite(`tank:back:${sig}`, w, h, -box.x0, -box.y0, (g) => drawBack(g, look), 1.5);
  const front = sprite(`tank:front:${sig}`, w, h, -box.x0, -box.y0, (g) => drawFront(g, look), 1.5);
  return { back, front, box };
}

interface Piece { d: number; f: () => void }

/** One animal's spot in a tank at time `t` (for the picture and for taps). */
export function spotOfAnimal(env: Pick<TankEnv, 'body'>, tk: Tank, groups: Map<string, ZooAnimal[]>, a: ZooAnimal, sp: Species, t: number): { spot: Spot; body: Body } {
  const sc = STAGE_SCALE[stageOf(a)] * TANK_SCALE;
  const raw = env.body(sp, true);
  const body = { up: raw.up * sc, down: raw.down * sc };
  return { spot: spotAt(roomOf(tk, groups), a, sp, body, t), body };
}

/** The animals of each species in a tank (the schools). */
function groupsOf(list: ZooAnimal[]): Map<string, ZooAnimal[]> {
  const m = new Map<string, ZooAnimal[]>();
  for (const a of list) { const g = m.get(a.sp); if (g) g.push(a); else m.set(a.sp, [a]); }
  for (const g of m.values()) g.sort((p, q) => p.id - q.id);
  return m;
}

let frameKey = '';
let frameMap = new Map<number, ZooAnimal[]>();
/** The animals in each tank (by tank number), for this moment of the zoo. */
function animalsByTank(zoo: Zoo, L: Layout, ts: TankSet, t: number): Map<number, ZooAnimal[]> {
  const k = `${t}:${zoo.rev}:${zoo.animals.length}`;
  if (k === frameKey) return frameMap;
  const m = new Map<number, ZooAnimal[]>();
  for (const a of zoo.animals) {
    const tk = tankOfAnimal(L, ts, a);
    if (!tk) continue;
    const g = m.get(tk.id);
    if (g) g.push(a); else m.set(tk.id, [a]);
  }
  frameKey = k;
  frameMap = m;
  return m;
}

/** Whether an animal is drawn inside a tank (render.ts then leaves it out of its own animal pass). */
export function inTank(zoo: Zoo, L: Layout, a: ZooAnimal): boolean {
  const ts = tanksOf(zoo, L);
  return ts.list.length > 0 && tankOfAnimal(L, ts, a) !== null;
}

/** For taps: where an animal in a tank is on the picture: tile position and pixels above the ground; null when it is not in a tank. */
export function tankSpotFor(env: Pick<TankEnv, 'body'>, zoo: Zoo, L: Layout, a: ZooAnimal, t: number): { x: number; y: number; z: number; up: number } | null {
  const ts = tanksOf(zoo, L);
  const tk = tankOfAnimal(L, ts, a);
  const sp = speciesOf(a.sp);
  if (!tk || !sp) return null;
  const groups = groupsOf(animalsByTank(zoo, L, ts, t).get(tk.id) ?? []);
  const { spot, body } = spotOfAnimal(env, tk, groups, a, sp, t);
  return { x: spot.x, y: spot.y, z: spot.z, up: body.up };
}

export interface TankScene {
  zoo: Zoo;
  L: Layout;
  t: number;
  far: boolean;
  zoom: number;
  selected: { type: string; id: number } | null;
  photo?: boolean;
  v: { x0: number; y0: number; x1: number; y1: number };
}

/** Puts everything of every tank on the screen into the list of things to draw (sorted later by depth with all the rest). */
export function pushTanks(drawn: Piece[], g: CanvasRenderingContext2D, env: TankEnv, s: TankScene): void {
  const ts = tanksOf(s.zoo, s.L);
  if (!ts.list.length) return;
  const byTank = animalsByTank(s.zoo, s.L, ts, s.t);
  const { v } = s;
  for (const tk of ts.list) {
    const { ix0, iy0, ix1, iy1 } = tk.s;
    if (ix0 - 2 > v.x1 || iy0 - 2 > v.y1 || ix1 + 4 < v.x0 || iy1 + 4 < v.y0) continue;
    pushTank(drawn, g, env, s, tk, byTank.get(tk.id) ?? []);
  }
}

function pushTank(drawn: Piece[], g: CanvasRenderingContext2D, env: TankEnv, s: TankScene, tk: Tank, list: ZooAnimal[]): void {
  const { t, far } = s;
  const room = roomOf(tk, groupsOf(list));
  const air = list.some((a) => { const sp = speciesOf(a.sp); return sp ? isAir(sp) : false; });
  const hc = hatchOf(room);
  const hatch = air ? { u: hc.x - tk.nx, v: hc.y - tk.ny } : null;
  const look = lookOf(tk, air, hatch);
  const { back, front, box } = backFront(tk, look);
  const o = toIso(tk.nx, tk.ny);
  const { ix0, iy0 } = tk.s;
  const keyBack = ix0 + iy0 - 1 + 0.05;
  const kmin = keyBack;
  const kmax = tk.s.ix1 + tk.s.iy1 + 2;
  const sc = tk.s;
  const groups = groupsOf(list);

  if (far) {
    drawn.push({ d: tk.s.ix1 + tk.s.iy1 + 2.4, f: () => { if (back) stamp(g, back, o.x, o.y); if (front) stamp(g, front, o.x, o.y); } });
    return;
  }

  // the floor and the back glass, light on them, the water line, the foam at the opening, bubbles
  drawn.push({ d: keyBack, f: () => {
    if (back) stamp(g, back, o.x, o.y);
    g.save();
    g.translate(o.x, o.y);
    drawCaustics(g, look, t);
    drawSurface(g, look, t, hatch && list.length ? [hatch] : []);
    drawBubbles(g, look, t);
    g.restore();
  } });
  // the water is a little darker the further from the glass in front
  for (const f of [0.42, 0.78]) drawn.push({ d: kmin + (kmax - kmin) * f, f: () => { g.save(); g.translate(o.x, o.y); drawHaze(g, look, 0.1); g.restore(); } });
  // ledges of land
  const hgt = tk.ledgeZ - tk.base;
  for (const [i, j, terr] of tk.ledge) {
    const tx = sc.ix0 + i;
    const ty = sc.iy0 + j;
    drawn.push({ d: tx + ty + 0.85, f: () => {
      const p = toIso(tx, ty);
      const sp = sprite(`tank:ledge:${terr}:${hgt}:${tk.surf}:${(i + j * 3) % 4}`, 72, 40 + hgt, 36, 8 + hgt, (gg) => drawLedge(gg, terr, hgt, (i + j * 3) % 4, tk.surf - tk.base), 1.5);
      if (sp) stamp(g, sp, p.x, p.y - tk.base);
    } });
  }
  // things (coral, seaweed, a wreck, rocks)
  for (const it of s.zoo.items) {
    if (!tk.items.has(it.id)) continue;
    const def = ITEM.get(it.kind);
    if (!def) continue;
    const onLedge = tk.ledgeKeys.has(key(it.x, it.y));
    const fp = sizeOf(def, it);
    drawn.push({ d: it.x + fp.w + it.y + fp.h - 1.1 + (onLedge ? 0.1 : 0), f: () => {
      const lift = onLedge ? tk.ledgeZ : tk.base;
      g.save();
      g.translate(0, -lift);
      env.thing(g, def, it.x, it.y, t);
      g.restore();
      if (s.selected?.type === 'item' && s.selected.id === it.id) {
        const c = toIso(it.x + fp.w / 2, it.y + fp.h / 2);
        env.ring(g, c.x, c.y - lift, 14 + def.w * 10, '#ffeb3b');
      }
    } });
  }
  // animals
  for (const a of list) {
    const sp = speciesOf(a.sp);
    if (!sp) continue;
    const sc2 = STAGE_SCALE[stageOf(a)] * TANK_SCALE;
    const { spot, body } = spotOfAnimal(env, tk, groups, a, sp, t);
    const stand = spot.stand;
    const kk = stand ? Math.floor(spot.x) + Math.floor(spot.y) + 1.2 : spot.x + spot.y + (a.id % 7) * 0.0001;
    drawn.push({ d: kk, f: () => {
      const c = toIso(spot.x, spot.y);
      const y = c.y - spot.z;
      const sel = s.selected?.type === 'animal' && s.selected.id === a.id;
      const night = false;
      void night;
      const piv = -body.up * 0.5;
      const pose = spot.pose === 'idle' && !stand && swimKind(sp) !== 'floor' ? 'walk' : spot.pose;
      const paint = (gg: CanvasRenderingContext2D): void => {
        gg.translate(0, piv);
        gg.scale(spot.face, 1);
        if (spot.tilt) gg.rotate(spot.tilt);
        gg.translate(0, -piv);
        env.animal(gg, sp, pose, t + a.id * 0.37, sc2, s.zoom > 1.25, !stand);
      };
      if (spot.cut) cutDraw(g, paint, c.x, y, c.y - tk.surf);
      else {
        g.save();
        g.translate(c.x, y);
        paint(g);
        g.restore();
      }
      if (sel) env.ring(g, c.x, y - body.up * 0.35, 16 + sp.size * 3, '#ffeb3b');
      if (a.name && (s.zoom >= 1.2 || sel)) env.label(g, c.x, y + 14, a.name, '#6a4b1e');
      if (!s.photo) {
        if (a.health < 45 || a.ill) env.bubble(g, 'sick', c.x, y - body.up - 14, t);
        else if (a.food < 30) env.bubble(g, 'hungry', c.x, y - body.up - 14, t);
      }
    } });
  }
  // the front glass, in strips (a guest at the glass is drawn between the strips of the glass behind and in front of them)
  const frontStrip = (xa: number, xb: number, d: number, wave: () => void): void => {
    drawn.push({ d, f: () => {
      if (front) {
        const k = 1.5;
        const sx = (xa - box.x0) * k;
        const sw = (xb - xa) * k;
        g.drawImage(front.c, sx, 0, sw, front.c.height, o.x + xa, o.y + box.y0, xb - xa, box.y1 - box.y0);
      }
      g.save();
      g.translate(o.x, o.y);
      wave();
      g.restore();
    } });
  };
  for (let i = 0; i < tk.w; i++) {
    const xa = i === 0 ? box.x0 : (i - tk.h) * 32;
    const xb = (i + 1 - tk.h) * 32;
    frontStrip(xa, xb, ix0 - 0.5 + i + (iy0 - 0.5 + tk.h) + 0.25, () => drawFrontWave(g, look, 'SW', i, i + 1, t));
  }
  for (let j = 0; j < tk.h; j++) {
    const xa = (tk.w - j - 1) * 32;
    const xb = j === 0 ? box.x1 : (tk.w - j) * 32;
    frontStrip(xa, xb, ix0 - 0.5 + tk.w + (iy0 - 0.5 + j) + 0.25, () => drawFrontWave(g, look, 'SE', j, j + 1, t));
  }
}

let scratch: HTMLCanvasElement | null = null;
const CUT_R = 130;
const CUT_K = 1.5;
/** An animal that is half out of the water: drawn on a small canvas first, so that the part under the water line can be tinted blue (and only the animal). */
function cutDraw(g: CanvasRenderingContext2D, paint: (g: CanvasRenderingContext2D) => void, x: number, y: number, wlY: number): void {
  if (typeof document === 'undefined') return;
  if (!scratch) {
    scratch = document.createElement('canvas');
    scratch.width = scratch.height = Math.ceil(CUT_R * 2 * CUT_K);
  }
  const sg = scratch.getContext('2d');
  if (!sg) return;
  sg.setTransform(1, 0, 0, 1, 0, 0);
  sg.clearRect(0, 0, scratch.width, scratch.height);
  sg.setTransform(CUT_K, 0, 0, CUT_K, CUT_R * CUT_K, CUT_R * CUT_K);
  sg.save();
  paint(sg);
  sg.restore();
  const wl = wlY - y;
  sg.globalCompositeOperation = 'source-atop';
  const grad = sg.createLinearGradient(0, wl, 0, wl + 70);
  grad.addColorStop(0, 'rgba(50,150,215,0.5)');
  grad.addColorStop(1, 'rgba(10,80,160,0.6)');
  sg.fillStyle = grad;
  sg.fillRect(-CUT_R, wl, CUT_R * 2, CUT_R);
  sg.globalCompositeOperation = 'source-over';
  g.drawImage(scratch, x - CUT_R, y - CUT_R, CUT_R * 2, CUT_R * 2);
  // the line of foam where it meets the water
  g.strokeStyle = 'rgba(255,255,255,0.8)';
  g.lineWidth = 1.2;
  g.beginPath();
  g.moveTo(x - 20, wlY);
  g.quadraticCurveTo(x - 8, wlY - 1.6, x, wlY);
  g.quadraticCurveTo(x + 8, wlY + 1.6, x + 20, wlY);
  g.stroke();
}

/** A bright rim round the top of a tank that is chosen (instead of the yellow floor tiles). */
export function glowTank(g: CanvasRenderingContext2D, tk: Tank): void {
  const o = toIso(tk.nx, tk.ny);
  const P = (u: number, v: number, z: number): [number, number] => [o.x + (u - v) * (TW / 2), o.y + (u + v) * (TH / 2) - z];
  g.strokeStyle = '#ffeb3b';
  g.lineWidth = 3;
  g.beginPath();
  const pts = [P(0, 0, tk.top), P(tk.w, 0, tk.top), P(tk.w, tk.h, tk.top), P(0, tk.h, tk.top)];
  g.moveTo(pts[0][0], pts[0][1]);
  for (const p of pts.slice(1)) g.lineTo(p[0], p[1]);
  g.closePath();
  g.stroke();
  g.fillStyle = 'rgba(255,235,59,0.14)';
  g.fill();
}

/** At night the water of a tank shines (the light goes over the dark: this is called with the screen's own pixels, where the night is drawn). */
export function glowAtNight(g: CanvasRenderingContext2D, tk: Tank, cam: { x: number; y: number; zoom: number }, size: { w: number; h: number }, night: number): void {
  const c = toIso(tk.nx + tk.w / 2, tk.ny + tk.h / 2);
  const sx = mirrorX((c.x - cam.x) * cam.zoom + size.w / 2, size);
  const sy = (c.y - tk.surf * 0.6 - cam.y) * cam.zoom + size.h / 2;
  const rx = (tk.w + tk.h) * 17 * cam.zoom;
  if (sx < -rx || sx > size.w + rx || sy < -rx || sy > size.h + rx) return;
  g.save();
  g.translate(sx, sy);
  g.scale(1, 0.62);
  const grad = g.createRadialGradient(0, 0, rx * 0.1, 0, 0, rx);
  grad.addColorStop(0, `rgba(90,200,255,${night * 0.7})`);
  grad.addColorStop(1, 'rgba(90,200,255,0)');
  g.fillStyle = grad;
  g.fillRect(-rx, -rx, rx * 2, rx * 2);
  g.restore();
}
