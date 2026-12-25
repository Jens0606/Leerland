// The vehicles that bring the guests to the zoo: cars, bakkies, minibuses, tour coaches and school buses. Each is a small solid in the angled view:
// a side profile that is stretched across the width of the vehicle, so that the same drawing works for every direction it drives in (also in the
// middle of a turn). The origin is the middle of the vehicle on the ground.
import { toIso } from '../../farm/iso';
import { flipped } from '../flip';
import { type Ctx, type Pt, poly, shade, stroke } from './kit';

export type VehicleKind = 'car' | 'bakkie' | 'minibus' | 'coach' | 'school';
export const VEHICLE_KINDS: readonly VehicleKind[] = ['car', 'bakkie', 'minibus', 'coach', 'school'];
/** Length and width in tiles. */
export const VEHICLE_SIZE: Record<VehicleKind, readonly [number, number]> = { car: [1.95, 0.92], bakkie: [2.2, 0.95], minibus: [2.5, 1.02], coach: [4.5, 1.2], school: [3.7, 1.16] };
export const CAR_COLOURS = ['#f4f5f2', '#d8433a', '#3c74c8', '#c3c9cf', '#3f9a5a', '#f0b429', '#4a5058', '#e8803a'] as const;
export const COACH_COLOURS = ['#2c8c86', '#c8443c', '#3a62b4', '#8a4aa4'] as const;

/** The upward pixels that are as long as one tile (the true proportions of this angled view). */
const UNIT = 39.2;
const GLASS = '#8fc4dc';
const DARK = '#26303a';

interface Solid {
  /** the outline of the side, front to the right: [along (tiles), up (pixels)], going round from the lower back over the top to the lower front */
  line: Array<[number, number]>;
  /** the colour of the strip between point i and point i + 1 (the body colour when missing) */
  col?: Record<number, string>;
  /** the half width at which its sides stand */
  half: number;
}

/** What draws one vehicle at one angle: where a point of it lies in the picture, and which sides are seen. */
class Pen {
  readonly fx: number;
  readonly fy: number;
  /** the side of the vehicle that is seen (+1 right, -1 left) */
  readonly side: 1 | -1;
  /** the end that is seen (+1 the front, -1 the back) */
  readonly end: 1 | -1;
  /** the side is seen edge-on (driving straight at the viewer or away) */
  readonly edgeOn: boolean;
  readonly sideLight: number;
  readonly endLight: number;
  constructor(readonly g: Ctx, angle: number) {
    this.fx = Math.cos(angle);
    this.fy = Math.sin(angle);
    this.side = this.fx - this.fy >= 0 ? 1 : -1;
    this.edgeOn = Math.abs(this.fx - this.fy) < 0.2;
    this.end = this.fx + this.fy >= 0 ? 1 : -1;
    // a face that looks to the lower left is lit, one that looks to the lower right lies in the shade
    const light = (nx: number, ny: number): number => 0.8 + 0.2 * Math.max(-1, Math.min(1, ny - nx));
    this.sideLight = light(-this.fy * this.side, this.fx * this.side);
    this.endLight = light(this.fx * this.end, this.fy * this.end);
  }
  at(u: number, v: number, z: number): Pt {
    const p = toIso(u * this.fx - v * this.fy, u * this.fy + v * this.fx);
    return [p.x, p.y - z];
  }
  /** a flat shape on the side that is seen, in [along, up] */
  onSide(half: number, pts: Array<[number, number]>, fill: string, line?: string): void {
    poly(this.g, pts.map(([u, z]) => this.at(u, half * this.side, z)), fill, line);
  }
  /** a flat shape on the end that is seen, in [across, up]; `u` is how far out that end is */
  onEnd(u: number, pts: Array<[number, number]>, fill: string, line?: string): void {
    poly(this.g, pts.map(([v, z]) => this.at(u * this.end, v, z)), fill, line);
  }
  solid(s: Solid, body: string): void {
    const { g } = this;
    const n = s.line.length;
    // the strips across: the ones that are turned to the viewer, the lower and further ones first
    const strips: Array<{ d: number; pts: Pt[]; c: string }> = [];
    for (let i = 0; i < n - 1; i++) {
      const [u0, z0] = s.line[i];
      const [u1, z1] = s.line[i + 1];
      const nu = -(z1 - z0) / UNIT;
      const nz = u1 - u0;
      const toward = nu * (this.fx + this.fy) * 0.612 + nz * 0.5;
      if (toward <= 0.001) continue;
      const len = Math.hypot(nu, nz) || 1;
      const up = nz / len;
      const lit = up * 1.06 + (1 - up) * this.endLight;
      strips.push({ d: ((u0 + u1) / 2) * this.end + (z0 + z1) / 400, pts: [this.at(u0, -s.half, z0), this.at(u1, -s.half, z1), this.at(u1, s.half, z1), this.at(u0, s.half, z0)], c: shade(s.col?.[i] ?? body, lit) });
    }
    strips.sort((a, b) => a.d - b.d);
    for (const p of strips) poly(g, p.pts, p.c, 'rgba(20,24,30,0.22)');
    this.onSide(s.half, s.line, shade(body, this.sideLight), 'rgba(20,24,30,0.3)');
  }
  wheel(u: number, half: number, r: number): void {
    const ring = (k: number): Array<[number, number]> => Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2; return [u + (Math.cos(a) * r * k) / UNIT, r + Math.sin(a) * r * k]; });
    this.onSide(half + 0.01, ring(1), '#22262b');
    this.onSide(half + 0.02, ring(0.55), '#c9ced3');
    this.onSide(half + 0.025, ring(0.2), '#59616a');
  }
  /** words on the side, the right way up from every direction */
  words(text: string, u: number, z: number, half: number, size: number, colour: string): void {
    const { g } = this;
    if (!g.transform) return;
    const o = this.at(u, half * this.side, z);
    const q = this.at(u + 1, half * this.side, z);
    let dx = (q[0] - o[0]) / UNIT;
    let dy = (q[1] - o[1]) / UNIT;
    if (dx < 0 !== flipped()) { dx = -dx; dy = -dy; }
    g.save();
    g.transform(dx, dy, 0, 1, o[0], o[1]);
    g.font = `bold ${size}px sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = colour;
    g.fillText(text, 0, 0);
    g.restore();
  }
}

/** A row of windows between two points of the side, with the heads of passengers in some of them. */
function windows(p: Pen, half: number, from: number, to: number, n: number, z0: number, z1: number, heads: string[] = []): void {
  const w = (to - from) / n;
  for (let i = 0; i < n; i++) {
    const a = from + i * w + 0.05;
    const b = from + (i + 1) * w - 0.05;
    p.onSide(half + 0.012, [[a, z0], [b, z0], [b, z1], [a, z1]], GLASS, 'rgba(20,30,40,0.55)');
    const head = heads[i % Math.max(1, heads.length)];
    if (head && !p.edgeOn) {
      const m = (a + b) / 2;
      const c = p.at(m, (half + 0.014) * p.side, z0 + 4.4);
      p.g.fillStyle = head;
      p.g.beginPath();
      p.g.arc(c[0], c[1], 3.4, 0, Math.PI * 2);
      p.g.fill();
      p.g.fillStyle = '#3a2a20';
      p.g.beginPath();
      p.g.arc(c[0], c[1] - 0.8, 3.5, Math.PI, 0);
      p.g.fill();
    }
    // a glint over the glass
    p.onSide(half + 0.016, [[a + (b - a) * 0.55, z1], [a + (b - a) * 0.8, z1], [a + (b - a) * 0.45, z0], [a + (b - a) * 0.2, z0]], 'rgba(255,255,255,0.28)');
  }
}

function lights(p: Pen, u: number, half: number, z: number): void {
  const front = p.end === 1;
  for (const s of [-1, 1]) {
    const v = s * (half - 0.13);
    p.onEnd(u + 0.01, [[v - 0.1, z - 2.6], [v + 0.1, z - 2.6], [v + 0.1, z + 2.6], [v - 0.1, z + 2.6]], front ? '#fff7cf' : '#d8322c', 'rgba(30,30,30,0.5)');
  }
}
function plate(p: Pen, u: number, z: number): void {
  p.onEnd(u + 0.012, [[-0.16, z - 2], [0.16, z - 2], [0.16, z + 2], [-0.16, z + 2]], '#f8f8f4', 'rgba(30,30,30,0.5)');
}
function bumper(p: Pen, u: number, half: number, z0: number, z1: number, c = '#59616a'): void {
  p.onEnd(u + 0.008, [[-half, z0], [half, z0], [half, z1], [-half, z1]], c);
}

function car(p: Pen, col: string): void {
  const half = 0.46;
  p.wheel(-0.56, half, 7.4);
  p.solid({ half, line: [[-0.97, 5], [-0.97, 17], [-0.9, 21.5], [0.42, 22.5], [0.86, 19.5], [0.97, 16], [0.97, 5]] }, col);
  // the cabin: glass all round, with the roof and the door posts in the colour of the car
  const cab: Array<[number, number]> = [[-0.86, 21], [-0.62, 35.5], [-0.48, 37.5], [0.1, 37.5], [0.2, 36], [0.52, 21]];
  p.solid({ half: half - 0.05, line: cab, col: { 0: GLASS, 4: GLASS } }, col);
  const h = half - 0.045;
  p.onSide(h, [[-0.76, 23], [-0.56, 34], [-0.2, 34], [-0.2, 23]], GLASS, 'rgba(20,30,40,0.45)');
  p.onSide(h, [[-0.13, 23], [-0.13, 34], [0.14, 34], [0.38, 23]], GLASS, 'rgba(20,30,40,0.45)');
  p.onSide(h + 0.005, [[0.05, 34], [0.14, 34], [-0.03, 23], [-0.12, 23]], 'rgba(255,255,255,0.3)');
  const line = 'rgba(20,24,30,0.35)';
  stroke(p.g, [p.at(-0.17, half * p.side, 21.5), p.at(-0.17, half * p.side, 7)], line, 0.9);
  stroke(p.g, [p.at(0.42, half * p.side, 21.5), p.at(0.36, half * p.side, 7)], line, 0.9);
  p.onSide(half + 0.01, [[-0.1, 16.5], [0.02, 16.5], [0.02, 18], [-0.1, 18]], shade(col, 0.6));
  p.onSide(half + 0.004, [[-0.97, 5], [0.97, 5], [0.97, 7.6], [-0.97, 7.6]], '#4a5159');
  bumper(p, 0.97, half, 5, 9);
  lights(p, 0.97, half, 13);
  plate(p, 0.97, p.end === 1 ? 7.4 : 9.4);
  p.wheel(-0.56, half, 7.4);
  p.wheel(0.58, half, 7.4);
}

function bakkie(p: Pen, col: string): void {
  const half = 0.475;
  p.solid({ half, line: [[-1.1, 7], [-1.1, 22], [0.62, 23], [1.0, 21], [1.1, 17], [1.1, 7]], col: { 1: shade(col, 0.94) } }, col);
  // the open load bay
  const inBed = (u: number, v: number, z: number): Pt => p.at(u, v, z);
  poly(p.g, [inBed(-1.02, -half + 0.07, 22.2), inBed(-0.32, -half + 0.07, 22.4), inBed(-0.32, half - 0.07, 22.4), inBed(-1.02, half - 0.07, 22.2)], '#3a4048', 'rgba(0,0,0,0.35)');
  // a cool box and a rolled blanket for the day out
  poly(p.g, [inBed(-0.86, -0.2, 24), inBed(-0.52, -0.2, 24), inBed(-0.52, 0.14, 24), inBed(-0.86, 0.14, 24)], '#4f9bd8', 'rgba(0,0,0,0.25)');
  p.solid({ half: half - 0.05, line: [[-0.3, 22], [-0.24, 38], [-0.12, 39.5], [0.3, 39.5], [0.38, 38], [0.7, 22]], col: { 0: GLASS, 4: GLASS } }, col);
  const h = half - 0.045;
  p.onSide(h, [[-0.16, 24.5], [-0.13, 36], [0.32, 36], [0.56, 24.5]], GLASS, 'rgba(20,30,40,0.45)');
  p.onSide(h + 0.005, [[0.08, 36], [0.2, 36], [0.04, 24.5], [-0.08, 24.5]], 'rgba(255,255,255,0.3)');
  stroke(p.g, [p.at(-0.28, half * p.side, 22), p.at(-0.28, half * p.side, 9)], 'rgba(20,24,30,0.4)', 1);
  stroke(p.g, [p.at(0.58, half * p.side, 22), p.at(0.52, half * p.side, 9)], 'rgba(20,24,30,0.35)', 0.9);
  p.onSide(half + 0.004, [[-1.1, 7], [1.1, 7], [1.1, 9.4], [-1.1, 9.4]], '#4a5159');
  bumper(p, 1.1, half, 7, 11);
  lights(p, 1.1, half, 15);
  plate(p, 1.1, 9.4);
  p.wheel(-0.68, half, 8.6);
  p.wheel(0.7, half, 8.6);
}

/** A white minibus taxi, with the coloured stripe down its side. */
function minibus(p: Pen, col: string): void {
  const half = 0.51;
  p.solid({ half, line: [[-1.25, 7], [-1.25, 46], [-1.17, 50], [0.72, 50], [0.86, 47.5], [1.14, 27], [1.25, 22], [1.25, 7]], col: { 0: shade(col, 1), 4: GLASS } }, col);
  const h = half + 0.008;
  windows(p, half, -1.18, 0.5, 4, 27, 43, ['', '#c98a5a', '', '#8a5a3a']);
  p.onSide(h, [[0.55, 27], [0.55, 43], [0.8, 43], [1.03, 27]], GLASS, 'rgba(20,30,40,0.55)');
  // the stripe
  p.onSide(h, [[-1.25, 18], [1.25, 18], [1.25, 20.4], [-1.25, 20.4]], '#2f8a4a');
  p.onSide(h, [[-1.25, 20.4], [1.25, 20.4], [1.25, 22], [-1.25, 22]], '#f2b82a');
  p.onSide(h, [[-1.25, 22], [1.2, 22], [1.18, 23.6], [-1.25, 23.6]], '#d8433a');
  for (const u of [-0.32, 0.52]) stroke(p.g, [p.at(u, h * p.side, 45), p.at(u, h * p.side, 9)], 'rgba(20,24,30,0.35)', 0.9);
  if (p.end === -1) p.onEnd(1.255, [[-0.38, 27], [0.38, 27], [0.38, 43], [-0.38, 43]], GLASS, 'rgba(20,30,40,0.55)');
  p.onSide(h, [[-1.25, 7], [1.25, 7], [1.25, 9.6], [-1.25, 9.6]], '#4a5159');
  bumper(p, 1.25, half, 7, 11);
  lights(p, 1.25, half, 16);
  plate(p, 1.25, 9);
  p.wheel(-0.78, half, 8);
  p.wheel(0.82, half, 8);
}

function bus(p: Pen, col: string, o: { len: number; half: number; top: number; trim: string; rows: number; heads: string[]; words: string; wordsColour: string; sign?: string }): void {
  const { len, half, top } = o;
  const L = len / 2;
  p.solid({ half, line: [[-L, 8], [-L, top - 5], [-L + 0.1, top], [L - 0.2, top], [L - 0.05, top - 5], [L, 26], [L, 8]], col: { 0: shade(col, 1) } }, col);
  const h = half + 0.008;
  // the band of glass, and the door at the front (on the left side only, the side of the pavement; the driver sits on the right)
  windows(p, half, -L + 0.12, L - 0.62, o.rows, top - 27, top - 9, o.heads);
  if (p.side === 1) windows(p, half, L - 0.6, L - 0.1, 1, top - 29, top - 10, ['#a86a42']);
  else {
  p.onSide(h, [[L - 0.55, 11], [L - 0.14, 11], [L - 0.14, top - 8], [L - 0.55, top - 8]], shade(GLASS, 0.86), DARK);
  stroke(p.g, [p.at(L - 0.345, h * p.side, 11), p.at(L - 0.345, h * p.side, top - 8)], DARK, 1);
  }
  // stripes
  p.onSide(h, [[-L, top - 31.5], [L - 0.58, top - 31.5], [L - 0.58, top - 29], [-L, top - 29]], o.trim);
  p.onSide(h, [[-L, 13], [L - 0.58, 13], [L - 0.58, 15.4], [-L, 15.4]], o.trim);
  p.words(o.words, -0.32, (top - 31.5 + 15.4) / 2, h, 9.5, o.wordsColour);
  // the end that is seen: the big windscreen with wipers and a sign, or the back window
  if (p.end === 1) {
    p.onEnd(L + 0.012, [[-half + 0.06, 28], [half - 0.06, 28], [half - 0.06, top - 14], [-half + 0.06, top - 14]], GLASS, DARK);
    p.onEnd(L + 0.014, [[-half + 0.2, 28], [-half + 0.42, 28], [half - 0.5, top - 14], [half - 0.72, top - 14]], 'rgba(255,255,255,0.28)');
    p.onEnd(L + 0.012, [[-half + 0.18, top - 12], [half - 0.18, top - 12], [half - 0.18, top - 6], [-half + 0.18, top - 6]], '#1f252c', DARK);
    p.onEnd(L + 0.016, [[-half + 0.28, top - 10.4], [half - 0.28, top - 10.4], [half - 0.28, top - 7.6], [-half + 0.28, top - 7.6]], o.sign ?? '#ffd24a');
  } else p.onEnd(L + 0.012, [[-half + 0.14, 36], [half - 0.14, 36], [half - 0.14, top - 11], [-half + 0.14, top - 11]], GLASS, DARK);
  p.onSide(h, [[-L, 8], [L, 8], [L, 10.8], [-L, 10.8]], '#3c434b');
  bumper(p, L, half, 8, 13, '#3c434b');
  lights(p, L, half, 19);
  plate(p, L, 10.5);
  // the box of the air conditioner on the roof
  const box: Array<[number, number]> = [[-0.75, top - 0.5], [-0.7, top + 4], [0.35, top + 4], [0.4, top - 0.5]];
  p.solid({ half: half * 0.6, line: box }, shade(col, 0.96));
  p.wheel(-L + 0.78, half, 9.6);
  p.wheel(L - 0.98, half, 9.6);
}

export interface VehicleLook { kind: VehicleKind; /** the number of its colour */ col: number }

/** The words on a bus: they are pictures of words, short in both languages. */
export const BUS_WORDS = { school: 'SKOOL · SCHOOL', coach: 'SAFARI TOURS' } as const;

/** Draws a vehicle with its middle on the ground at (0, 0), driving in the direction `angle` (radians in the ground: 0 along x, a quarter turn is along y). */
export function drawVehicle(g: Ctx, look: VehicleLook, angle: number): void {
  const p = new Pen(g, angle);
  const [len, wid] = VEHICLE_SIZE[look.kind];
  // the shadow on the ground, a little to the right
  const s = (u: number, v: number): Pt => { const q = p.at(u, v, 0); return [q[0] + 5, q[1] + 2]; };
  poly(g, [s(-len / 2, -wid / 2), s(len / 2, -wid / 2), s(len / 2, wid / 2), s(-len / 2, wid / 2)], 'rgba(20,28,20,0.3)');
  const colour = CAR_COLOURS[look.col % CAR_COLOURS.length];
  if (look.kind === 'car') car(p, colour);
  else if (look.kind === 'bakkie') bakkie(p, colour);
  else if (look.kind === 'minibus') minibus(p, look.col % 3 === 2 ? '#dfe5ea' : '#f7f7f3');
  else if (look.kind === 'coach') bus(p, '#f5f5f0', { len, half: wid / 2, top: 74, trim: COACH_COLOURS[look.col % COACH_COLOURS.length], rows: 6, heads: ['#e0a878', '', '#c98a5a', '#f1c8a0', '', '#7a4a2c'], words: BUS_WORDS.coach, wordsColour: COACH_COLOURS[look.col % COACH_COLOURS.length] });
  else bus(p, '#f6bd2e', { len, half: wid / 2, top: 68, trim: '#2a2d33', rows: 5, heads: ['#7a4a2c', '#f1c8a0', '#c98a5a', '', '#5a341e'], words: BUS_WORDS.school, wordsColour: '#23262b', sign: '#f8f8f4' });
}
