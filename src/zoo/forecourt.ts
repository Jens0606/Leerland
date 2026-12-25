// The picture of the ground outside the gate: the pavement, the parking bays, the road with its lines and the crossing, and the few things that stand
// there (signs, lamps, plants). A new zoo has gravel bays with wooden beams; a zoo of level 10 has tar and painted lines. The places come from arrivals.ts.
import { toIso } from '../farm/iso';
import { type Ctx, type Pt, hash, oval, poly, stroke } from './art/kit';
import { drawVehicle } from './art/vehicles';
import { CAR_BAY, DEPTH, ROWS, forecourt, type Shown } from './arrivals';
import { playerLevel } from './b7a-xp';
import { flipped, upright } from './flip';
import { sprite, stamp } from './sprites';
import { rotPoint } from './turn';
import type { Zoo } from './types';

export const TAR_LEVEL = 10;

/** Draws the flat part: called right after the ground, before anything that stands. */
export function drawForecourt(g: Ctx, zoo: Zoo, K: number, far: boolean): void {
  const c = forecourt(zoo);
  const at = (x: number, y: number): Pt => { const q = rotPoint(K, x, y); const p = toIso(q.x, q.y); return [p.x, p.y]; };
  const rect = (x0: number, y0: number, x1: number, y1: number, fill: string, line?: string): void => poly(g, [at(x0, y0), at(x1, y0), at(x1, y1), at(x0, y1)], fill, line);
  const tar = playerLevel(zoo) >= TAR_LEVEL;
  const pave = c.y0 + ROWS.pave;
  const kerb = pave + ROWS.bay;
  const end = c.y0 + DEPTH;
  const cars = c.bays.filter((b) => !b.bus);
  const buses = c.bays.filter((b) => b.bus);
  const left = buses.length ? Math.min(...buses.map((b) => b.x)) - 2.7 : c.gx - 1.6;
  const right = cars.length ? Math.max(...cars.map((b) => b.x)) + CAR_BAY / 2 + 0.25 : c.gx + 1.6;
  // the road, with a strip of sand along both sides
  rect(c.x0, kerb - 0.22, c.x1, end + 0.25, '#b9a67c');
  rect(c.x0, kerb - 0.08, c.x1, end, tar ? '#6b7177' : '#8a8a86');
  // the ground of the bays
  if (buses.length) rect(left, pave, c.gx - 1.5, kerb, tar ? '#767c82' : '#c8b48c');
  if (cars.length) rect(c.gx + 1.9, pave, right, kerb, tar ? '#767c82' : '#c8b48c');
  // the pavement along the wall and the way to the crossing
  rect(left, c.y0 + 0.12, right, pave, '#d9d2c2');
  rect(c.gx - 1.5, c.y0, c.gx + 1.9, kerb - 0.08, '#d9d2c2');
  if (far) return;
  // the slabs of the pavement
  const slab = 'rgba(110,98,78,0.28)';
  for (let x = Math.ceil(left); x < right; x++) stroke(g, [at(x, c.y0 + 0.12), at(x, pave)], slab, 0.8, 'butt');
  stroke(g, [at(left, c.y0 + 0.62), at(right, c.y0 + 0.62)], slab, 0.8, 'butt');
  for (let y = pave; y < kerb - 0.1; y += 0.5) stroke(g, [at(c.gx - 1.5, y), at(c.gx + 1.9, y)], slab, 0.8, 'butt');
  // the kerb stones
  const stone = (a: Pt, b: Pt): void => { stroke(g, [a, b], '#8f8978', 3.4, 'butt'); stroke(g, [[a[0], a[1] - 1.4], [b[0], b[1] - 1.4]], '#f1ede2', 2.2, 'butt'); };
  stone(at(left, pave), at(c.gx - 1.5, pave));
  stone(at(c.gx - 1.5, pave), at(c.gx - 1.5, kerb - 0.08));
  stone(at(c.gx + 1.9, pave), at(right, pave));
  stone(at(c.gx + 1.9, pave), at(c.gx + 1.9, kerb - 0.08));
  // the lines between the bays: white paint on tar, wooden beams on gravel
  const mark = (a: Pt, b: Pt): void => (tar ? stroke(g, [a, b], '#f4f4ee', 2, 'butt') : (stroke(g, [a, b], '#6e4f30', 4, 'butt'), stroke(g, [[a[0], a[1] - 1.2], [b[0], b[1] - 1.2]], '#a87c4c', 2.6, 'butt')));
  if (!tar) {
    // little stones in the gravel
    for (let i = 0; i < 70; i++) {
      const inBus = i % 2 === 0;
      const x = inBus ? left + hash(i, 1, 5) * (c.gx - 1.5 - left) : c.gx + 1.9 + hash(i, 1, 5) * (right - c.gx - 1.9);
      if ((inBus && !buses.length) || (!inBus && !cars.length)) continue;
      const p = at(x, pave + 0.1 + hash(i, 2, 5) * (ROWS.bay - 0.3));
      oval(g, p[0], p[1], 1.8, 1.1, i % 3 ? '#a8956c' : '#e2d3ae');
    }
  }
  for (const b of cars) mark(at(b.x - CAR_BAY / 2, pave + 0.12), at(b.x - CAR_BAY / 2, kerb - 0.25));
  if (cars.length) mark(at(cars[cars.length - 1].x + CAR_BAY / 2, pave + 0.12), at(cars[cars.length - 1].x + CAR_BAY / 2, kerb - 0.25));
  for (const b of buses) { mark(at(b.x - 2.5, pave + 0.12), at(b.x - 2.5, kerb - 0.45)); if (tar) stroke(g, [at(b.x - 2.5, kerb - 0.45), at(b.x + 2.5, kerb - 0.45)], '#f2c230', 2, 'butt'); }
  // the dashes in the middle of the road
  const midRoad = (kerb - 0.08 + end) / 2;
  for (let x = Math.ceil(c.x0) + 0.2; x < c.x1 - 0.6; x += 1.5) if (Math.abs(x + 0.3 - c.gx) > 1.5) stroke(g, [at(x, midRoad), at(x + 0.75, midRoad)], '#f4f4ee', 2, 'butt');
  stroke(g, [at(c.x0, end - 0.12), at(c.x1, end - 0.12)], 'rgba(244,244,238,0.75)', 1.4, 'butt');
  // the crossing in front of the gate
  for (let y = kerb + 0.06; y < end - 0.2; y += 0.42) rect(c.gx - 0.85, y, c.gx + 0.85, y + 0.22, '#f7f7f2');
}

function sign(g: Ctx, x: number, y: number, bus: boolean): void {
  g.fillStyle = 'rgba(20,30,10,0.25)';
  g.beginPath(); g.ellipse(x + 3, y + 1, 8, 3, 0, 0, 6.3); g.fill();
  stroke(g, [[x, y], [x, y - 50]], '#6a7078', 3);
  stroke(g, [[x - 0.7, y], [x - 0.7, y - 50]], '#a8aeb6', 1);
  g.fillStyle = '#ffffff';
  g.fillRect(x - 12, y - 73, 24, 24);
  g.fillStyle = '#1f63b8';
  g.fillRect(x - 10.5, y - 71.5, 21, 21);
  g.fillStyle = '#ffffff';
  if (bus) {
    g.fillRect(x - 7, y - 68, 14, 11.5);
    g.fillRect(x - 5.5, y - 56.5, 3, 2.6);
    g.fillRect(x + 2.5, y - 56.5, 3, 2.6);
    g.fillStyle = '#1f63b8';
    g.fillRect(x - 5.4, y - 66.2, 10.8, 4.8);
    g.fillRect(x - 5.2, y - 59.4, 2.2, 1.5);
    g.fillRect(x + 3, y - 59.4, 2.2, 1.5);
    return;
  }
  g.save();
  upright(g, x);
  g.font = 'bold 18px sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('P', x, y - 60.5);
  g.restore();
}
function lamp(g: Ctx, x: number, y: number): void {
  g.fillStyle = 'rgba(20,30,10,0.25)';
  g.beginPath(); g.ellipse(x + 3, y + 1, 8, 3, 0, 0, 6.3); g.fill();
  stroke(g, [[x, y], [x, y - 74], [x + 13, y - 80]], '#4d555e', 3.4);
  stroke(g, [[x - 0.9, y], [x - 0.9, y - 74]], '#8b949e', 1);
  oval(g, x + 16, y - 78.5, 7, 3.2, '#4d555e');
  oval(g, x + 16, y - 77, 5, 2, '#fff1b0');
}
function tub(g: Ctx, x: number, y: number, n: number): void {
  g.fillStyle = 'rgba(20,30,10,0.25)';
  g.beginPath(); g.ellipse(x + 2, y + 1, 13, 5, 0, 0, 6.3); g.fill();
  poly(g, [[x - 11, y - 12], [x + 11, y - 12], [x + 8, y + 1], [x - 8, y + 1]], '#b5633c', 'rgba(50,20,5,0.4)');
  oval(g, x, y - 12, 11, 4, '#6a4a2c');
  for (let i = 0; i < 9; i++) oval(g, x - 9 + (i % 5) * 4.4, y - 15 - (i % 3) * 3.4, 4, 3.4, i % 2 ? '#4a9a45' : '#5fb053');
  for (let i = 0; i < 6; i++) oval(g, x - 8 + i * 3.2, y - 17 - ((i * 7) % 5), 1.8, 1.8, ['#f2b82a', '#e8445a', '#ffffff'][(i + n) % 3]);
}

/** What stands on the ground outside the gate. */
export function forecourtThings(g: Ctx, zoo: Zoo, K: number): Array<{ x: number; y: number; f: () => void }> {
  const c = forecourt(zoo);
  const pave = c.y0 + ROWS.pave;
  const out: Array<{ x: number; y: number; f: () => void }> = [];
  const add = (id: string, x: number, y: number, draw: (g: Ctx) => void): void => {
    out.push({ x, y, f: () => {
      const q = rotPoint(K, x, y);
      const p = toIso(q.x, q.y);
      const sp = sprite(`court:${id}:${flipped() ? 1 : 0}`, 70, 100, 30, 90, draw);
      if (sp) stamp(g, sp, p.x, p.y); else { g.save(); g.translate(p.x, p.y); draw(g); g.restore(); }
    } });
  };
  const cars = c.bays.filter((b) => !b.bus);
  const buses = c.bays.filter((b) => b.bus);
  if (cars.length) add('p', c.gx + 2.05, pave - 0.2, (gg) => sign(gg, 0, 0, false));
  if (buses.length) add('b', c.gx - 1.75, pave - 0.2, (gg) => sign(gg, 0, 0, true));
  add('t0', c.gx - 1.3, pave + ROWS.bay - 0.45, (gg) => tub(gg, 0, 0, 0));
  add('t1', c.gx + 1.65, pave + ROWS.bay - 0.45, (gg) => tub(gg, 0, 0, 1));
  if (cars.length > 3) add('l', cars[3].x - CAR_BAY / 2, pave - 0.2, (gg) => lamp(gg, 0, 0));
  if (buses.length) add('l', buses[0].x - 2.6, pave - 0.2, (gg) => lamp(gg, 0, 0));
  return out;
}

const STEPS = 32;
/** Draws a vehicle at a picture position, from a kept picture for each direction. */
export function stampVehicle(g: Ctx, v: Pick<Shown, 'kind' | 'col' | 'alpha'>, angle: number, x: number, y: number): void {
  const n = ((Math.round((angle / (Math.PI * 2)) * STEPS) % STEPS) + STEPS) % STEPS;
  const col = v.kind === 'school' ? 0 : v.col % (v.kind === 'coach' ? 4 : v.kind === 'minibus' ? 3 : 8);
  const sp = sprite(`veh:${v.kind}:${col}:${n}:${flipped() ? 1 : 0}`, 240, 230, 120, 150, (gg) => drawVehicle(gg, { kind: v.kind, col }, (n / STEPS) * Math.PI * 2));
  g.save();
  g.globalAlpha *= v.alpha;
  if (sp) stamp(g, sp, x, y);
  else { g.translate(x, y); drawVehicle(g, { kind: v.kind, col }, angle); }
  g.restore();
}
