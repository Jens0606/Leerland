// How the guests get to the zoo: the road and the parking ground outside the gate, and the cars, bakkies, minibuses, tour coaches and school buses that
// drive up, park, let their people out and take them home again. The rules part is small and pure (which vehicle a party comes with, how many bays the
// zoo has, how long the drive takes: the sim calls it); the rest is only a picture that follows the guests who are in the zoo. Nothing here is saved.
import { hash } from './art/kit';
import { VEHICLE_SIZE, type VehicleKind } from './art/vehicles';
import { brand } from './b4-rt';
import { playerLevel } from './b7a-xp';
import { BLOCK } from './catalogue';
import { ENTRANCE, isOwned } from './layout';
import type { GuestKind, Ride, VisitorLook, Zoo, ZooVisitor } from './types';

// ----- the rules -----

/** Seconds from the moment a vehicle comes into sight until it stands still, and the walk from there to the gate. */
export const DRIVE_SECS = 3.4;
export const WALK_SECS = 2.8;
/** The guests of a vehicle come out one after the other. */
export const OUT_GAP = 0.35;

/** What a party of this kind comes in (undefined: on foot, from the houses nearby). */
export function vehicleFor(kind: GuestKind, size: number, r: number): VehicleKind | undefined {
  if (kind === 'school') return 'school';
  if (size >= 9) return 'coach';
  if (size >= 5) return 'minibus';
  if (r < 0.12) return undefined;
  if (kind === 'tourist') return r < 0.6 ? 'minibus' : 'car';
  if (kind === 'elder' || kind === 'pram') return r < 0.35 ? 'minibus' : 'car';
  return r < 0.3 ? 'minibus' : r < 0.5 ? 'bakkie' : 'car';
}

/** The guests of one vehicle: they arrive with it, and come through the gate a few seconds later. */
export function comeBy(zoo: Zoo, guests: ZooVisitor[], kind: VehicleKind | undefined): void {
  if (!guests.length) return;
  const ride: Ride = { id: guests[0].id, kind: kind ?? 'walk', col: Math.floor(brand(zoo) * 24) };
  guests.forEach((v, i) => {
    v.ride = ride;
    v.come = (kind ? DRIVE_SECS : 0) + WALK_SECS + i * OUT_GAP;
    v.busy = 0;
  });
}

/** How many vehicles the parking ground holds: it grows with the level of the zoo, and each car park that is built adds two bays. */
export function baysOf(zoo: Zoo): { cars: number; buses: number } {
  const lvl = playerLevel(zoo);
  const parks = zoo.items.reduce((n, i) => n + (i.kind === 'car-park' ? 1 : 0), 0);
  return { cars: Math.min(12, 3 + Math.floor(lvl / 8) + parks * 2), buses: lvl >= 12 || zoo.bestStars >= 3 ? 2 : 1 };
}

// ----- where everything lies -----

/** The rows of the parking ground, from the wall of the zoo outwards: the pavement, the bays, the road. */
export const ROWS = { pave: 1.1, bay: 2.45, road: 2.5 } as const;
export const DEPTH = ROWS.pave + ROWS.bay + ROWS.road;
export const CAR_BAY = 1.22;
const BUS_BAY = 5.1;

export interface Bay { bus: boolean; /** where a parked vehicle stands (its middle) and which way it looks */ x: number; y: number; angle: number }
export interface Forecourt {
  /** the row where it begins (the first row outside the wall) */
  y0: number;
  /** the road runs from x0 to x1 */
  x0: number;
  x1: number;
  gx: number;
  bays: Bay[];
  /** the middle of the lane that vehicles come and go by */
  lane: number;
}

const courts = new WeakMap<Zoo, { sig: string; c: Forecourt }>();
export function forecourt(zoo: Zoo): Forecourt {
  const n = baysOf(zoo);
  const sig = `${zoo.land.length}:${n.cars}:${n.buses}`;
  const hit = courts.get(zoo);
  if (hit && hit.sig === sig) return hit.c;
  const gx = ENTRANCE.x + 0.5;
  const own = (x: number, y: number): boolean => isOwned(zoo, x, y);
  // the block in front of the gate may be land of the zoo: then the parking ground lies on the far side of that
  let y0 = ENTRANCE.y + 1;
  while (own(ENTRANCE.x, y0)) y0 += BLOCK;
  const free = (x: number): boolean => { for (let y = y0; y < y0 + DEPTH; y++) if (own(x, y)) return false; return true; };
  let x0 = ENTRANCE.x;
  while (x0 > ENTRANCE.x - 30 && free(x0 - 1)) x0--;
  let x1 = ENTRANCE.x + 1;
  while (x1 < ENTRANCE.x + 34 && free(x1)) x1++;
  const bays: Bay[] = [];
  const mid = y0 + ROWS.pave + ROWS.bay / 2;
  for (let i = 0; i < n.cars; i++) {
    const x = gx + 2.1 + CAR_BAY * (i + 0.5);
    if (x + CAR_BAY / 2 <= x1) bays.push({ bus: false, x, y: mid - 0.05, angle: -Math.PI / 2 });
  }
  for (let i = 0; i < n.buses; i++) {
    const x = gx - 1.9 - BUS_BAY * (i + 0.5);
    if (x - BUS_BAY / 2 >= x0) bays.push({ bus: true, x, y: y0 + ROWS.pave + 0.85, angle: 0 });
  }
  const c: Forecourt = { y0, x0, x1, gx, bays, lane: y0 + ROWS.pave + ROWS.bay + 0.72 };
  courts.set(zoo, { sig, c });
  return c;
}
/** True for a tile that the road or the parking ground covers (no trees grow there). */
export function onForecourt(zoo: Zoo, x: number, y: number): boolean {
  const c = forecourt(zoo);
  return y >= c.y0 - 0.5 && y < c.y0 + DEPTH + 1 && x >= c.x0 - 1 && x < c.x1 + 1;
}

// ----- the picture that follows the guests -----

interface Seen { ride: Ride; bay: number; phase: 'in' | 'stay' | 'load' | 'out'; t: number; /** the kerb slot when all the bays were full */ slot: number }
interface Walker { id: number; look: VisitorLook; ride: number; t: number; d: number }
interface Rt { at: number; rides: Map<number, Seen>; guests: Map<number, { look: VisitorLook; ride: Ride }>; walkers: Walker[]; first: boolean }
const all = new WeakMap<Zoo, Rt>();
const rt = (zoo: Zoo): Rt => { let r = all.get(zoo); if (!r) all.set(zoo, (r = { at: -1, rides: new Map(), guests: new Map(), walkers: [], first: true })); return r; };
export const resetArrivals = (zoo: Zoo): void => { all.delete(zoo); courts.delete(zoo); };

/** Most vehicles that stop by the kerb at once when every bay is taken (they drive on as soon as their people are out). */
const KERB = 2;
const OUT_SECS = 4.6;
export const HOME_SECS = 2.6;
const MAX_WALKERS = 40;

const isBus = (k: Ride['kind']): boolean => k === 'coach' || k === 'school';

function place(zoo: Zoo, r: Rt, ride: Ride): Seen | null {
  const c = forecourt(zoo);
  const taken = new Set([...r.rides.values()].map((s) => s.bay));
  const bay = c.bays.findIndex((b, i) => b.bus === isBus(ride.kind) && !taken.has(i));
  if (bay >= 0) return { ride, bay, slot: -1, phase: 'in', t: 0 };
  const slots = new Set([...r.rides.values()].map((s) => s.slot));
  for (let i = 0; i < KERB; i++) if (!slots.has(i)) return { ride, bay: -1, slot: i, phase: 'in', t: 0 };
  return null;
}

/** Lets the picture follow what happened: called once for each frame with the running time of the picture. */
export function stepArrivals(zoo: Zoo, now: number): void {
  const r = rt(zoo);
  const dt = r.at < 0 ? 0 : Math.max(0, Math.min(0.25, now - r.at));
  r.at = now;
  const here = new Map<number, { come: number; n: number }>();
  const seen = new Set<number>();
  for (const v of zoo.visitors) {
    seen.add(v.id);
    if (!v.ride) continue;
    const h = here.get(v.ride.id) ?? { come: 1e9, n: 0 };
    h.come = Math.min(h.come, v.come ?? 0);
    h.n++;
    here.set(v.ride.id, h);
    if (!r.guests.has(v.id)) r.guests.set(v.id, { look: v.look, ride: v.ride });
    if (v.ride.kind !== 'walk' && !r.rides.has(v.ride.id) && h.n === 1) {
      const s = place(zoo, r, v.ride);
      // (the zoo was opened with guests in it: their cars stand in the bays already, and nobody waits by the kerb)
      if (s && (v.come || s.bay >= 0)) { if (!v.come) s.phase = 'stay'; r.rides.set(v.ride.id, s); }
    }
  }
  // the guests who went home walk back to their vehicle
  for (const [id, g] of r.guests) {
    if (seen.has(id)) continue;
    r.guests.delete(id);
    if (r.walkers.length < MAX_WALKERS && dt > 0) r.walkers.push({ id, look: g.look, ride: g.ride.id, t: 0, d: (id % 4) * 0.3 });
  }
  for (const w of r.walkers) w.t += dt;
  r.walkers = r.walkers.filter((w) => w.t < HOME_SECS + w.d);
  for (const [id, s] of r.rides) {
    const h = here.get(id);
    s.t += dt;
    if (s.phase === 'in') {
      if (h && h.come <= WALK_SECS) { s.phase = s.bay >= 0 ? 'stay' : 'load'; s.t = 0; } else if (!h) { s.phase = 'out'; s.t = 0; }
    } else if (s.phase === 'stay' && !h) { s.phase = 'load'; s.t = 0; }
    else if (s.phase === 'load') {
      // by the kerb: until everybody is out; in a bay: until everybody is in
      const busy = s.bay < 0 ? zoo.visitors.some((v) => v.ride?.id === id && (v.come ?? 0) > WALK_SECS * 0.7) : r.walkers.some((w) => w.ride === id);
      if (!busy && s.t > 0.6) { s.phase = 'out'; s.t = 0; }
    } else if (s.phase === 'out' && s.t > OUT_SECS) r.rides.delete(id);
  }
}

export interface Placed { x: number; y: number; angle: number; /** 0 .. 1, at the end of the road it fades */ alpha: number }
const ease = (t: number): number => { const k = Math.max(0, Math.min(1, t)); return 1 - (1 - k) ** 2.4; };
const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

const kerbX = (c: Forecourt, slot: number): number => c.gx - 1.4 - slot * 3;

/** Where a vehicle is on its way in (0 at the end of the road, 1 parked) or out (from 0 parked to 1 gone). */
export function drivePath(c: Forecourt, s: { bay: number; slot: number; kind: VehicleKind }, way: 'in' | 'out', t: number): Placed {
  const from = c.x0 + VEHICLE_SIZE[s.kind][0] / 2;
  const to = c.x1 - VEHICLE_SIZE[s.kind][0] / 2;
  const fade = (x: number): number => Math.max(0, Math.min(1, Math.min(x - from + 0.4, to - x + 0.4) / 1.6));
  const b = c.bays[s.bay];
  if (!b) {
    const x = way === 'in' ? lerp(Math.max(from, kerbX(c, s.slot) - 15), kerbX(c, s.slot), ease(t)) : lerp(kerbX(c, s.slot), to, t * t);
    return { x, y: c.lane, angle: 0, alpha: fade(x) };
  }
  const start = Math.max(from, b.x - 15);
  if (b.bus) {
    // along the kerb: off the road in a gentle bend, and back on it further on
    const x = way === 'in' ? lerp(start, b.x, ease(t)) : lerp(b.x, to, t * t);
    const off = way === 'in' ? Math.max(0, Math.min(1, (b.x - x - 0.4) / 4)) : Math.max(0, Math.min(1, (x - b.x - 0.2) / 3.4));
    const k = off * off * (3 - 2 * off);
    const lean = Math.sin(off * Math.PI) * 0.34;
    return { x, y: lerp(b.y, c.lane, k), angle: way === 'in' ? -lean : lean, alpha: fade(x) };
  }
  // into a bay nose first: along the road, round the corner, in; and out again backwards
  const r = 1.15;
  const corner = c.lane;
  const run = Math.max(0.1, b.x - r - start);
  const arc = (Math.PI / 2) * r;
  const rest = Math.max(0.05, corner - r - b.y);
  const whole = run + arc + rest;
  const back = whole - run;
  if (way === 'in') return along(ease(t) * whole);
  const k = Math.max(0, Math.min(1, t));
  if (k < 0.42) return along(whole - back * (0.5 - Math.cos((k / 0.42) * Math.PI) / 2));
  const x = lerp(b.x - r, to, ((k - 0.42) / 0.58) ** 1.8);
  return { x, y: corner, angle: 0, alpha: fade(x) };

  function along(d: number): Placed {
    if (d <= run) return { x: start + d, y: corner, angle: 0, alpha: fade(start + d) };
    if (d <= run + arc) { const a = (d - run) / r; return { x: b.x - r + Math.sin(a) * r, y: corner - (1 - Math.cos(a)) * r, angle: -a, alpha: 1 }; }
    return { x: b.x, y: corner - r - (d - run - arc), angle: -Math.PI / 2, alpha: 1 };
  }
}

export interface Shown extends Placed { id: number; kind: VehicleKind; col: number }
/** The vehicles to draw now. */
export function vehiclesNow(zoo: Zoo): Shown[] {
  const r = rt(zoo);
  const c = forecourt(zoo);
  const out: Shown[] = [];
  const come = new Map<number, number>();
  for (const v of zoo.visitors) if (v.ride && v.come) come.set(v.ride.id, Math.min(come.get(v.ride.id) ?? 1e9, v.come));
  for (const [id, s] of r.rides) {
    const kind = s.ride.kind as VehicleKind;
    if (s.bay >= c.bays.length) continue; // (the ground was laid out anew)
    const o = { bay: s.bay, slot: s.slot, kind };
    const p = s.phase === 'in' ? drivePath(c, o, 'in', 1 - ((come.get(id) ?? WALK_SECS) - WALK_SECS) / DRIVE_SECS) : s.phase === 'out' ? drivePath(c, o, 'out', s.t / OUT_SECS) : drivePath(c, o, 'in', 1);
    if (p.alpha > 0.02) out.push({ ...p, id, kind, col: s.ride.col });
  }
  return out;
}

/** The door of a vehicle that stands in its bay or by the kerb, on the side of the gate. */
function doorOf(c: Forecourt, s: Seen | undefined, ride: Ride): [number, number] {
  if (!s) return [c.gx + (ride.id % 2 ? 7 : -7), c.lane - 0.9]; // on foot, along the road
  const b = c.bays[s.bay];
  if (!b) return [kerbX(c, s.slot) + 0.6, c.lane - 0.8];
  const len = VEHICLE_SIZE[ride.kind as VehicleKind][0];
  return b.bus ? [b.x + len / 2 - 0.4, b.y - 0.75] : [b.x - 0.62, b.y - 0.2];
}

/** The way between a vehicle and the gate, as points: over the pavement, never through a car. */
function wayOf(c: Forecourt, s: Seen | undefined, ride: Ride): Array<[number, number]> {
  const d = doorOf(c, s, ride);
  const pave = c.y0 + ROWS.pave * 0.55;
  const b = s ? c.bays[s.bay] : undefined;
  return b ? [d, [d[0], pave], [c.gx, pave], [c.gx, c.y0 - 0.6]] : [d, [c.gx, d[1]], [c.gx, c.y0 - 0.6]];
}
function alongWay(pts: Array<[number, number]>, t: number): { x: number; y: number; left: boolean } {
  let total = 0;
  for (let i = 1; i < pts.length; i++) total += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  let d = Math.max(0, Math.min(1, t)) * total;
  for (let i = 1; i < pts.length; i++) {
    const dx = pts[i][0] - pts[i - 1][0];
    const dy = pts[i][1] - pts[i - 1][1];
    const l = Math.hypot(dx, dy);
    if (d <= l || i === pts.length - 1) { const k = l ? Math.min(1, d / l) : 1; return { x: pts[i - 1][0] + dx * k, y: pts[i - 1][1] + dy * k, left: dx - dy < 0 }; }
    d -= l;
  }
  return { x: pts[0][0], y: pts[0][1], left: false };
}

export interface Outside { id: number; look: VisitorLook; x: number; y: number; left: boolean }
/** The guests outside the gate: those who come from their vehicle, and those who go back to it. */
export function walkersNow(zoo: Zoo): Outside[] {
  const r = rt(zoo);
  const c = forecourt(zoo);
  const out: Outside[] = [];
  const side = (id: number): number => (hash(id, 3, 7) - 0.5) * 0.34;
  for (const v of zoo.visitors) {
    if (!v.come || !v.ride || v.come > WALK_SECS) continue;
    const p = alongWay(wayOf(c, r.rides.get(v.ride.id), v.ride), 1 - v.come / WALK_SECS);
    out.push({ id: v.id, look: v.look, x: p.x + side(v.id), y: p.y + side(v.id + 9), left: p.left });
  }
  for (const w of r.walkers) {
    if (w.t < w.d) continue;
    const s = r.rides.get(w.ride);
    const p = alongWay([...wayOf(c, s, s?.ride ?? { id: w.id, kind: 'walk', col: 0 })].reverse(), (w.t - w.d) / HOME_SECS);
    out.push({ id: w.id, look: w.look, x: p.x + side(w.id), y: p.y + side(w.id + 9), left: p.left });
  }
  return out;
}
/** For the tests: what stands where. */
export const arrivalsState = (zoo: Zoo) => ({ rides: [...rt(zoo).rides.values()].map((s) => ({ kind: s.ride.kind, bay: s.bay, slot: s.slot, phase: s.phase })), walkers: rt(zoo).walkers.length, bays: forecourt(zoo).bays.length });
