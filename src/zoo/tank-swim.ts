// Where an animal is inside a water tank, and how it is turned, at a moment: depth (up and down), swimming back and forth,
// schools, surfacing and diving, circling sharks, paddling turtles, pulsing jellyfish, octopus on the floor, penguins that
// swim and stand on the ledge. Pure maths of the time (no state): the picture only asks "where is it at time t".
// The sim keeps its own walking about (tile positions); the tank draws each animal around that spot, but never outside the glass.
import type { Species, ZooAnimal } from './types';

const TAU = Math.PI * 2;

/** A little stable number 0..1 from an id and a salt. */
export function hash(n: number, salt = 0): number {
  const s = Math.sin(n * 12.9898 + salt * 78.233) * 43758.5453;
  return s - Math.floor(s);
}
const clamp = (v: number, lo: number, hi: number): number => Math.max(lo, Math.min(hi, v));
const lerp = (a: number, b: number, k: number): number => a + (b - a) * k;
const smooth = (k: number): number => { const c = clamp(k, 0, 1); return c * c * (3 - 2 * c); };

/** What the water gives an animal to move in (tile positions and pixel heights above the ground). */
export interface Room {
  /** the water body, in tiles: where an animal's middle can be */
  x0: number; y0: number; x1: number; y1: number;
  /** pixel heights above the ground: the floor of the tank, the water surface, the top of a ledge */
  zFloor: number; zSurf: number; zLedge: number;
  /** is there a ledge tile at this tile (land inside the tank)? */
  ledge: (tx: number, ty: number) => boolean;
  /** the school of this species: how many, which one is this, and where their middle is */
  school: (sp: string, id: number) => { n: number; k: number; cx: number; cy: number };
}

/** How the animal's picture sits (pixels, at scale 1, of the underwater picture): above and below its origin. */
export interface Body { up: number; down: number }

export type SwimKind = 'school' | 'leaper' | 'shark' | 'glider' | 'turtle' | 'jelly' | 'floor' | 'otter' | 'penguin' | 'floater';

export interface Spot {
  x: number; y: number;
  /** height of the picture's origin above the ground (pixels) */
  z: number;
  /** +1 faces the lower right of the screen, -1 the left */
  face: 1 | -1;
  /** radians, clockwise on the screen for a right-facing picture (nose down is positive) */
  tilt: number;
  pose: 'idle' | 'walk';
  /** standing on a ledge (out of the water): the picture is the ordinary one */
  stand: boolean;
  /** part of the animal is above the water line and part below */
  cut: boolean;
  /** the animal is drawn upright and never turned (jellyfish, seahorse) */
  upright: boolean;
}

/** The way an animal moves in a tank, from its picture family (and what it is). */
export function swimKind(sp: Species): SwimKind {
  switch (sp.shape) {
    case 'fish': case 'seahorse': return 'school';
    case 'dolphin': case 'whale': case 'manatee': return 'leaper';
    case 'seal': return sp.habitat === 'ocean' ? 'leaper' : 'floater';
    case 'shark': return 'shark';
    case 'ray': return 'glider';
    case 'turtle': return 'turtle';
    case 'jelly': return 'jelly';
    case 'octopus': case 'starfish': return 'floor';
    case 'otter': return sp.habitat === 'ocean' ? 'otter' : 'floater';
    case 'penguin': return 'penguin';
    default: return 'floater';
  }
}

/** The loop that leaping animals swim, and where it breaks the surface (the open hatch in the lid is there). */
export function loopOf(r: Pick<Room, 'x0' | 'y0' | 'x1' | 'y1'>): { cx: number; cy: number; rx: number; ry: number } {
  const w = r.x1 - r.x0;
  const h = r.y1 - r.y0;
  return { cx: (r.x0 + r.x1) / 2, cy: (r.y0 + r.y1) / 2, rx: Math.max(0.3, w * 0.34), ry: Math.max(0.3, h * 0.34) };
}
/** The middle of the opening in the lid (where the loop meets the front corner). */
export function hatchOf(r: Pick<Room, 'x0' | 'y0' | 'x1' | 'y1'>): { x: number; y: number } {
  const l = loopOf(r);
  return { x: l.cx + l.rx * Math.SQRT1_2, y: l.cy + l.ry * Math.SQRT1_2 };
}

interface P3 { x: number; y: number; z: number }

/** The two heights an animal swims between: low (near the floor) and high (just under the surface), for its body. */
function levels(room: Room, body: Body): { lo: number; hi: number; top: number } {
  const lo = room.zFloor + body.down + 1.5;
  const hi = Math.max(lo, room.zSurf - body.up - 1.5);
  return { lo, hi, top: Math.max(lo, room.zSurf - body.up * 0.42) };
}

function pathOf(kind: SwimKind, room: Room, a: ZooAnimal, sp: Species, body: Body, t: number): P3 & { pose?: 'idle' | 'walk' } {
  const lv = levels(room, body);
  const w = room.x1 - room.x0;
  const h = room.y1 - room.y0;
  const ph = hash(a.id, 1) * TAU;
  const ph2 = hash(a.id, 2) * TAU;
  const ph3 = hash(a.id, 3);
  switch (kind) {
    case 'school': {
      const g = room.school(sp.id, a.id);
      const hs = hash(sp.id.length * 31 + sp.id.charCodeAt(0) * 7 + sp.id.charCodeAt(sp.id.length - 1), 4);
      const A = clamp((Math.min(w, h) - 1.5) * 0.4, 0.3, 1.8);
      const sx = g.cx + A * Math.sin(0.31 * t + hs * TAU);
      const sy = g.cy + A * 0.9 * Math.cos(0.26 * t + hs * 5);
      // a loose formation: each fish keeps its own place in the school, with a little jitter
      const fa = hash(g.k, 5) * TAU;
      const fr = 0.3 + 0.5 * Math.sqrt(hash(g.k, 6));
      const x = sx + Math.cos(fa) * fr + 0.05 * Math.sin(1.9 * t + g.k);
      const y = sy + Math.sin(fa) * fr + 0.05 * Math.cos(1.6 * t + g.k * 2);
      const zc = lerp(lv.lo, lv.hi, 0.2 + 0.6 * hs);
      const z = zc + 0.18 * (lv.hi - lv.lo) * Math.sin(0.5 * t + hs * TAU) + (hash(g.k, 7) - 0.5) * Math.min(18, (lv.hi - lv.lo) * 0.8) + 1.2 * Math.sin(1.3 * t + g.k * 2);
      return { x, y, z };
    }
    case 'leaper': {
      const lp = loopOf(room);
      const big = sp.shape === 'whale';
      const lazy = sp.shape === 'manatee';
      const T = lazy ? 30 : big ? 20 : sp.shape === 'seal' ? 12 : 9;
      const q = ((t / T + ph3) % 1 + 1) % 1;
      const dirS = hash(a.id, 8) < 0.5 ? 1 : -1;
      const th = Math.PI / 4 + dirS * TAU * (q - 0.5);
      const k = 0.88 + 0.12 * hash(a.id, 9);
      const x = lp.cx + lp.rx * k * Math.cos(th);
      const y = lp.cy + lp.ry * k * Math.sin(th);
      const bump = 0.5 + 0.5 * Math.cos(TAU * (q - 0.5));
      const s = lazy ? Math.pow(bump, 3) : big ? Math.pow(bump, 1.6) : sp.shape === 'seal' ? clamp(bump * 1.7, 0, 1) : Math.pow(bump, 1.4);
      const cruise = lerp(lv.lo, lv.hi, lazy ? 0.25 : 0.45);
      const z = lerp(cruise, lv.top, s) + (lazy ? 0 : 2 * Math.sin(2.2 * t + ph));
      return { x, y, z };
    }
    case 'shark': {
      const huge = sp.size >= 4;
      const rx = Math.max(0.4, w * (0.36 - 0.05 * hash(a.id, 10)));
      const ry = Math.max(0.4, h * (0.36 - 0.05 * hash(a.id, 11)));
      const dirS = hash(a.id, 12) < 0.5 ? 1 : -1;
      const th = ph + dirS * t * (huge ? 0.16 : 0.24);
      const z = lerp(lv.lo, lv.hi, huge ? 0.7 : 0.5) + 0.2 * (lv.hi - lv.lo) * Math.sin(0.4 * t + ph2);
      return { x: (room.x0 + room.x1) / 2 + rx * Math.cos(th), y: (room.y0 + room.y1) / 2 + ry * Math.sin(th), z };
    }
    case 'glider': {
      const rx = Math.max(0.4, w * 0.3);
      const ry = Math.max(0.4, h * 0.3);
      const dirS = hash(a.id, 13) < 0.5 ? 1 : -1;
      const th = ph + dirS * t * 0.13;
      // a long slow figure of eight, low over the floor
      const x = (room.x0 + room.x1) / 2 + rx * Math.cos(th);
      const y = (room.y0 + room.y1) / 2 + ry * Math.sin(2 * th) * 0.8;
      const z = lerp(lv.lo, lv.hi, 0.3) + 0.25 * (lv.hi - lv.lo) * Math.sin(0.35 * t + ph2);
      return { x, y, z };
    }
    case 'turtle': {
      const T = 24;
      const q = ((t / T + ph3) % 1 + 1) % 1;
      const breath = Math.pow(0.5 + 0.5 * Math.cos(TAU * (q - 0.5)), 4);
      const x = a.x + 0.8 * Math.sin(0.21 * t + ph);
      const y = a.y + 0.8 * Math.cos(0.17 * t + ph2);
      const z = lerp(lerp(lv.lo, lv.hi, 0.35) + 0.15 * (lv.hi - lv.lo) * Math.sin(0.5 * t + ph), lv.top, breath);
      return { x, y, z, pose: 'walk' };
    }
    case 'jelly': {
      const x = a.x + 0.3 * Math.sin(0.23 * t + ph);
      const y = a.y + 0.3 * Math.cos(0.19 * t + ph2);
      // a slow rise on every pulse, a slow sink in between
      const z = lerp(lv.lo, lv.hi, 0.5) + 0.32 * (lv.hi - lv.lo) * Math.sin(0.4 * t + ph) + 2 * Math.sin(2.6 * t + ph);
      return { x, y, z, pose: 'walk' };
    }
    case 'floor': {
      return { x: a.x, y: a.y, z: room.zFloor + 0.5, pose: a.wait <= 0 ? 'walk' : 'idle' };
    }
    case 'otter': {
      const x = a.x + 0.6 * Math.sin(0.15 * t + ph);
      const y = a.y + 0.6 * Math.cos(0.12 * t + ph2);
      const T = 17;
      const q = ((t / T + ph3) % 1 + 1) % 1;
      const dive = q > 0.78 ? Math.sin((Math.PI * (q - 0.78)) / 0.22) : 0;
      const float = room.zSurf - body.up * 0.55 + Math.sin(1.4 * t + ph);
      return { x, y, z: lerp(float, lv.lo + 2, dive) };
    }
    case 'penguin': {
      const x = a.x + 0.55 * Math.sin(0.27 * t + ph);
      const y = a.y + 0.55 * Math.cos(0.23 * t + ph2);
      const T = 8;
      const q = ((t / T + ph3) % 1 + 1) % 1;
      // swims along under the water and now and then shoots up to the surface
      const s = Math.pow(0.5 + 0.5 * Math.cos(TAU * (q - 0.5)), 3);
      return { x, y, z: lerp(lerp(lv.lo, lv.hi, 0.45), lv.top, s), pose: 'walk' };
    }
    default: {
      // floaters: seals that are not strong swimmers, ducks, hippos ... at the water line, bobbing, with a dive now and then
      const x = a.x + 0.45 * Math.sin(0.2 * t + ph);
      const y = a.y + 0.45 * Math.cos(0.16 * t + ph2);
      const T = sp.shape === 'seal' ? 13 : 19;
      const q = ((t / T + ph3) % 1 + 1) % 1;
      const dive = sp.shape === 'seal' && q > 0.6 ? Math.sin((Math.PI * (q - 0.6)) / 0.4) : 0;
      const float = room.zSurf - body.up * 0.5 + Math.sin(1.5 * t + ph) * 0.9;
      return { x, y, z: lerp(float, lerp(lv.lo, lv.hi, 0.5), dive), pose: a.wait <= 0 ? 'walk' : 'idle' };
    }
  }
}

/** How much of the ground under a position is land of the ledge (0 water .. 1 land): smooth, so an animal does not jump. */
export function landness(room: Room, x: number, y: number): number {
  const u = x - 0.5;
  const v = y - 0.5;
  const i = Math.floor(u);
  const j = Math.floor(v);
  const fu = u - i;
  const fv = v - j;
  const l = (dx: number, dy: number): number => (room.ledge(i + dx, j + dy) ? 1 : 0);
  return smooth(l(0, 0) * (1 - fu) * (1 - fv) + l(1, 0) * fu * (1 - fv) + l(0, 1) * (1 - fu) * fv + l(1, 1) * fu * fv);
}

/** Where the animal is at time `t`, and how it faces. `body` is the size of its underwater picture (already scaled for a baby). */
export function spotAt(room: Room, a: ZooAnimal, sp: Species, body: Body, t: number): Spot {
  const kind = swimKind(sp);
  const canLand = sp.habitat !== 'ocean';
  const mx = 0.42;
  const my = 0.42;
  const bx0 = room.x0 + mx;
  const bx1 = room.x1 - mx;
  const by0 = room.y0 + my;
  const by1 = room.y1 - my;
  const inB = (p: P3): P3 => ({ x: clamp(p.x, bx0, Math.max(bx0, bx1)), y: clamp(p.y, by0, Math.max(by0, by1)), z: p.z });
  const land = canLand ? landness(room, a.x, a.y) : 0;
  if (land > 0.02) {
    // out of the water, on the ledge: stands (or, going in or out, is carried along between)
    const p = inB({ x: a.x, y: a.y, z: room.zLedge });
    const wet = pathOf(kind, room, a, sp, body, t);
    const k = smooth((land - 0.02) / 0.5);
    return { x: p.x, y: p.y, z: lerp(wet.z, room.zLedge, k), face: a.dir, tilt: 0, pose: a.wait <= 0 ? 'walk' : 'idle', stand: k > 0.5, cut: false, upright: false };
  }
  const dt = 0.1;
  const p0 = inB(pathOf(kind, room, a, sp, body, t));
  const p1 = inB(pathOf(kind, room, a, sp, body, t + dt));
  const vx = (((p1.x - p1.y) - (p0.x - p0.y)) * 32) / dt;
  const vy = (((p1.x + p1.y) * 16 - p1.z - ((p0.x + p0.y) * 16 - p0.z)) / dt);
  const sp0 = pathOf(kind, room, a, sp, body, t);
  const upright = kind === 'jelly' || sp.shape === 'seahorse';
  const face: 1 | -1 = Math.abs(vx) > 0.8 ? (vx > 0 ? 1 : -1) : a.dir;
  let tilt = 0;
  if (!upright && kind !== 'floor') {
    const lim = kind === 'leaper' || kind === 'penguin' ? 0.8 : 0.5;
    tilt = clamp(Math.atan2(vy, Math.max(4, Math.abs(vx))) * 0.85, -lim, lim);
    if (kind === 'penguin') tilt = 1.3 + tilt * 0.3;
  }
  const up = body.up;
  const dn = body.down;
  const cut = p0.z + up > room.zSurf + 1 && p0.z - dn < room.zSurf - 1 && kind !== 'floor';
  return { x: p0.x, y: p0.y, z: p0.z, face, tilt, pose: sp0.pose ?? 'walk', stand: false, cut, upright };
}

/** The pixels from the ground to the middle of an animal that is at this spot (for taps, rings and thought bubbles). */
export const spotTop = (s: Spot, body: Body): number => s.z + body.up;
