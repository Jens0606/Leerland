// Upgraded walls of an enclosure (batch 6), in the same painted cartoon look as the other fences: level 1 basic painted planks, 2 strong timber
// (a palisade of logs with iron straps), 3 stone (courses of blocks and a cap), 4 iron bars (spear tops on a stone foot), 5 glass and steel (a steel
// frame, glass and a glowing light strip). Each can be painted in one of ten colours. Drawn like the other fences: a run along one edge of a tile,
// from `u0` to `u1` (a part of the edge, so that a wall can stop at a gate), and posts at the ends. A wall art kind is written "wl:<level>:<colour>".
import { type Ctx, type Pt, P, ball, box, hash, mix, poly, shade, stroke } from './kit';

export interface WallLook { level: number; colour: number }

/** The ten colours of the palette (index 0 is the natural look of the level). */
export const PAINT: readonly string[] = ['', '#d9473f', '#ee8b2b', '#f3cb3a', '#5fae4a', '#2fa39a', '#3b7fd1', '#8a5bc4', '#ec7fb0', '#f2efe6'];
/** The natural colour of each level. */
const NATURAL: readonly string[] = ['', '#bd7a34', '#7d4d26', '#bcb7ac', '#343b43', '#93a5b3'];
/** How tall each level is, in picture pixels. */
export const HEIGHT_OF: readonly number[] = [0, 18, 26, 22, 30, 34];

export const wallKind = (level: number, colour: number): string => `wl:${level}:${colour}`;
export function parseWall(kind: string): WallLook | null {
  if (!kind.startsWith('wl:')) return null;
  const [, l, c] = kind.split(':');
  const level = Number(l);
  const colour = Number(c);
  return Number.isInteger(level) && level >= 1 && level <= 5 && Number.isInteger(colour) && colour >= 0 && colour <= 9 ? { level, colour } : null;
}

/** The main colour of a wall of this level and colour (stone is only tinted, the rest is painted). */
export function mainOf(level: number, colour: number): string {
  const nat = NATURAL[level];
  if (!colour) return nat;
  const hex = PAINT[colour];
  return level === 3 ? hexOf(mix(nat, hex, 0.5)) : level === 5 ? hexOf(mix(nat, hex, 0.45)) : hex;
}
/** "rgb(r,g,b)" as "#rrggbb" (the other drawing code wants plain hex colours). */
function hexOf(c: string): string {
  const m = /(\d+)\D+(\d+)\D+(\d+)/.exec(c);
  if (!m) return '#808080';
  return `#${[m[1], m[2], m[3]].map((v) => Number(v).toString(16).padStart(2, '0')).join('')}`;
}
/** The colour of the glowing strip of a glass and steel wall. */
export const glowOf = (colour: number): string => (colour ? hexOf(shade(PAINT[colour], 1.35)) : '#6fe7ff');

type Edge = 'n' | 'e' | 's' | 'w';
const ENDS: Record<Edge, [Pt, Pt]> = { n: [[0, 0], [1, 0]], w: [[0, 0], [0, 1]], e: [[1, 0], [1, 1]], s: [[0, 1], [1, 1]] };
export interface WallEdges { n?: boolean; e?: boolean; s?: boolean; w?: boolean; rn?: [number, number]; rw?: [number, number] }

const THICK = 0.12;

/** Planks painted in one colour (level 1 when it has been coloured): rounded tops of uneven height and a dark gap between. */
function planks(ctx: Ctx, at: (u: number, z: number) => Pt, h: number, seed: number, n: number, main: string): void {
  poly(ctx, [at(0, 0), at(1, 0), at(1, h - 3), at(0, h - 3)], shade(main, 0.35));
  for (let i = 0; i < n; i++) {
    const r = (k: number) => hash(seed, i * 11 + k, 5);
    const u0 = i / n + 0.014;
    const u1 = (i + 1) / n - 0.014;
    const hh = h * (0.92 + r(1) * 0.18) + 1.5;
    const bl = at(u0, 0); const br = at(u1, 0); const tl = at(u0, hh - 2.6); const tr = at(u1, hh - 2.6); const tc = at((u0 + u1) / 2, hh + 1.6);
    ctx.beginPath();
    ctx.moveTo(bl[0], bl[1]); ctx.lineTo(tl[0], tl[1]); ctx.quadraticCurveTo(tc[0], tc[1], tr[0], tr[1]); ctx.lineTo(br[0], br[1]); ctx.closePath();
    ctx.fillStyle = shade(main, 0.94 + r(2) * 0.12); ctx.fill();
    poly(ctx, [bl, br, at(u1, 3.4), at(u0, 3.4)], 'rgba(40,20,6,0.2)');
    stroke(ctx, [at(u0 + 0.012, 1), at(u0 + 0.012, hh - 3)], 'rgba(255,255,255,0.45)', 1.1);
    stroke(ctx, [at(u1 - 0.008, 1), at(u1 - 0.008, hh - 3)], 'rgba(30,14,4,0.35)', 1);
    ctx.strokeStyle = shade(main, 0.45); ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(bl[0], bl[1]); ctx.lineTo(tl[0], tl[1]); ctx.quadraticCurveTo(tc[0], tc[1], tr[0], tr[1]); ctx.lineTo(br[0], br[1]);
    ctx.stroke();
  }
}

/** A palisade of thick logs with pointed tops and two iron straps. */
function logs(ctx: Ctx, at: (u: number, z: number) => Pt, h: number, seed: number, n: number, main: string): void {
  poly(ctx, [at(0, 0), at(1, 0), at(1, h - 4), at(0, h - 4)], shade(main, 0.3));
  for (let i = 0; i < n; i++) {
    const r = hash(seed, i * 7, 9);
    const u0 = i / n + 0.01;
    const u1 = (i + 1) / n - 0.01;
    const hh = h * (0.94 + r * 0.1);
    const bl = at(u0, 0); const br = at(u1, 0); const tl = at(u0, hh - 5); const tr = at(u1, hh - 5); const tip = at((u0 + u1) / 2, hh + 2);
    poly(ctx, [bl, br, tr, tip, tl], shade(main, 0.9 + r * 0.2), shade(main, 0.4));
    stroke(ctx, [at(u0 + 0.012, 1), at(u0 + 0.012, hh - 5)], 'rgba(255,255,255,0.4)', 1.2);
    stroke(ctx, [at(u1 - 0.01, 1), at(u1 - 0.01, hh - 5)], 'rgba(20,10,0,0.4)', 1.2);
    const m = at((u0 + u1) / 2, hh * 0.5);
    ctx.strokeStyle = 'rgba(40,20,6,0.35)'; ctx.lineWidth = 0.7;
    ctx.beginPath(); ctx.moveTo(m[0] - 1.5, m[1] + 1); ctx.quadraticCurveTo(m[0], m[1] - 1.4, m[0] + 1.6, m[1]); ctx.stroke();
  }
  for (const z of [5, h - 10]) {
    stroke(ctx, [at(0, z), at(1, z)], '#2b2f35', 2.6, 'butt');
    stroke(ctx, [at(0, z + 0.8), at(1, z + 0.8)], 'rgba(200,210,220,0.45)', 0.7, 'butt');
    for (let i = 0; i < n; i++) { const q = at((i + 0.5) / n, z); ball(ctx, q[0], q[1], 0.9, '#9aa4ae', 0.2); }
  }
}

/** Dark iron bars with spear tops and two rails, on a low stone foot. */
function bars(ctx: Ctx, e: Edge, u0: number, u1: number, at: (u: number, z: number) => Pt, h: number, main: string): void {
  const frac = u1 - u0;
  const foot = 5;
  poly(ctx, [at(0, 0), at(1, 0), at(1, foot), at(0, foot)], '#8d8a82', 'rgba(40,36,30,0.5)');
  poly(ctx, [at(0, foot - 1.4), at(1, foot - 1.4), at(1, foot + 0.6), at(0, foot + 0.6)], '#b3afa5');
  const n = Math.max(2, Math.round(9 * frac));
  for (let i = 0; i <= n; i++) {
    const u = (i + 0.5) / (n + 1);
    const b = at(u, foot); const t = at(u, h - 5);
    stroke(ctx, [b, t], shade(main, 0.45), 2.2, 'butt');
    stroke(ctx, [[b[0] - 0.4, b[1]], [t[0] - 0.4, t[1]]], shade(main, 1.25), 0.9, 'butt');
    poly(ctx, [[t[0] - 2.2, t[1]], [t[0], t[1] - 6.5], [t[0] + 2.2, t[1]]], shade(main, 0.9), shade(main, 0.4));
  }
  for (const z of [foot + 4, h - 10]) {
    stroke(ctx, [at(0, z), at(1, z)], shade(main, 0.5), 2.4, 'butt');
    stroke(ctx, [at(0, z + 0.7), at(1, z + 0.7)], shade(main, 1.3), 0.7, 'butt');
  }
  void e;
}

/** Glass in a steel frame with a glowing strip near the top (the "electric" wall). */
function glassSteel(ctx: Ctx, at: (u: number, z: number) => Pt, h: number, main: string, glow: string, seed: number): void {
  poly(ctx, [at(0, 3), at(1, 3), at(1, h - 3), at(0, h - 3)], 'rgba(190,230,248,0.34)');
  stroke(ctx, [at(0.16, 8), at(0.5, h * 0.55)], 'rgba(255,255,255,0.5)', 1.1);
  stroke(ctx, [at(0.55, 8), at(0.75, h * 0.42)], 'rgba(255,255,255,0.4)', 1);
  poly(ctx, [at(0, 0), at(1, 0), at(1, 4), at(0, 4)], shade(main, 0.8), shade(main, 0.45));
  stroke(ctx, [at(0, h - 3), at(1, h - 3)], shade(main, 0.75), 3, 'butt');
  stroke(ctx, [at(0, h - 3.8), at(1, h - 3.8)], shade(main, 1.3), 0.9, 'butt');
  // the light strip: a soft halo and a bright core, with small studs
  ctx.globalAlpha = 0.35;
  stroke(ctx, [at(0, h - 10), at(1, h - 10)], glow, 4.6, 'butt');
  ctx.globalAlpha = 1;
  stroke(ctx, [at(0, h - 10), at(1, h - 10)], glow, 1.6, 'butt');
  stroke(ctx, [at(0.5, 4), at(0.5, h - 3)], shade(main, 0.9), 1.4, 'butt');
  for (let i = 0; i < 3; i++) { const q = at((i + 0.5) / 3, h - 10); ball(ctx, q[0], q[1], 1.1, '#e8fbff', 0.3); }
  void seed;
}

function edgeRun(ctx: Ctx, look: WallLook, e: Edge, u0: number, u1: number): void {
  const [a0, b0] = ENDS[e];
  const lerp = (u: number): Pt => [a0[0] + (b0[0] - a0[0]) * u, a0[1] + (b0[1] - a0[1]) * u];
  const a = lerp(u0);
  const b = lerp(u1);
  const frac = u1 - u0;
  const h = HEIGHT_OF[look.level];
  const main = mainOf(look.level, look.colour);
  const seed = Math.floor(a[0] * 7 + a[1] * 13 + b[0] * 3 + 5) + (e === 'n' ? 1 : e === 'w' ? 2 : e === 'e' ? 3 : 4);
  const at = (u: number, z: number): Pt => P(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, z);
  switch (look.level) {
    case 1: planks(ctx, at, h, seed, frac < 0.75 ? 2 : 3, main); break;
    case 2: logs(ctx, at, h, seed, frac < 0.75 ? 3 : 5, main); break;
    case 3: {
      const t = THICK + 0.02;
      const [x, y, w, d] = e === 'n' ? [u0, 0, frac, t] : e === 's' ? [u0, 1 - t, frac, t] : e === 'w' ? [0, u0, t, frac] : [1 - t, u0, t, frac];
      box(ctx, x, y, w, d, h, { top: shade(main, 1.12), left: shade(main, 0.95), right: shade(main, 0.72) });
      box(ctx, x - 0.02, y - 0.02, w + 0.04, d + 0.04, 3, { top: shade(main, 1.25), left: shade(main, 1.05), right: shade(main, 0.8) }, h);
      // courses of blocks on the face that shows (the lower left one of a wall along x, the lower right of a wall along y)
      const alongX = e === 'n' || e === 's';
      const face = (u: number, z: number): Pt => (alongX ? P(x + w * u, y + d, z) : P(x + w, y + d * u, z));
      for (const z of [h / 3, (2 * h) / 3]) stroke(ctx, [face(0, z), face(1, z)], 'rgba(40,36,30,0.4)', 0.8);
      for (let i = 1; i < (frac < 0.75 ? 2 : 4); i++) {
        const u = i / (frac < 0.75 ? 2 : 4);
        stroke(ctx, [face(u, 0), face(u, h / 3)], 'rgba(40,36,30,0.35)', 0.8);
        stroke(ctx, [face(u + 0.12, h / 3), face(u + 0.12, (2 * h) / 3)], 'rgba(40,36,30,0.35)', 0.8);
        stroke(ctx, [face(u, (2 * h) / 3), face(u, h)], 'rgba(40,36,30,0.35)', 0.8);
      }
      break;
    }
    case 4: bars(ctx, e, u0, u1, at, h, main); break;
    default: glassSteel(ctx, at, h, main, glowOf(look.colour), seed);
  }
}

function post(ctx: Ctx, look: WallLook, p: Pt): void {
  const main = mainOf(look.level, look.colour);
  const [x0, y0] = P(p[0], p[1], 0);
  const ph = HEIGHT_OF[look.level] + (look.level === 1 ? 4 : look.level === 4 ? 6 : 5);
  const [x1, y1] = P(p[0], p[1], ph);
  ctx.fillStyle = 'rgba(20,30,10,0.22)';
  ctx.beginPath(); ctx.ellipse(x0 + 1, y0 + 0.8, 4.5, 2.2, 0, 0, 6.3); ctx.fill();
  switch (look.level) {
    case 1:
      stroke(ctx, [[x0, y0], [x1, y1 + 2]], shade(main, 0.45), 7.4);
      stroke(ctx, [[x0 - 0.2, y0], [x1 - 0.2, y1 + 2]], main, 5.6);
      stroke(ctx, [[x0 - 1.2, y0 - 1], [x1 - 1.2, y1 + 3]], shade(main, 1.35), 2);
      ball(ctx, x1, y1 + 1, 4, shade(main, 1.2), 0.2);
      break;
    case 2:
      stroke(ctx, [[x0, y0], [x1, y1 + 4]], shade(main, 0.4), 9.4);
      stroke(ctx, [[x0 - 0.3, y0], [x1 - 0.3, y1 + 4]], main, 7.4);
      stroke(ctx, [[x0 - 1.8, y0 - 1], [x1 - 1.8, y1 + 5]], shade(main, 1.3), 2.2);
      poly(ctx, [[x1 - 4.7, y1 + 4], [x1, y1 - 4], [x1 + 4.7, y1 + 4]], shade(main, 1.05), shade(main, 0.4));
      stroke(ctx, [[x0 - 4.8, y0 - 6], [x0 + 4.8, y0 - 6]], '#2b2f35', 2.4, 'butt');
      break;
    case 3: {
      const s = 0.09;
      const q = [p[0] - s, p[1] - s];
      box(ctx, q[0], q[1], s * 2, s * 2, ph - 3, { top: shade(main, 1.15), left: shade(main, 0.95), right: shade(main, 0.7) });
      box(ctx, q[0] - 0.025, q[1] - 0.025, s * 2 + 0.05, s * 2 + 0.05, 3.4, { top: shade(main, 1.3), left: shade(main, 1.08), right: shade(main, 0.8) }, ph - 3);
      break;
    }
    case 4:
      stroke(ctx, [[x0, y0], [x1, y1 + 4]], shade(main, 0.45), 5);
      stroke(ctx, [[x0 - 0.8, y0 - 1], [x1 - 0.8, y1 + 5]], shade(main, 1.3), 1.4);
      ball(ctx, x1, y1 + 2, 3.2, '#f2c14e', 0.3);
      break;
    default:
      stroke(ctx, [[x0, y0], [x1, y1 + 3]], shade(main, 0.55), 5.2);
      stroke(ctx, [[x0 - 0.9, y0 - 1], [x1 - 0.9, y1 + 4]], shade(main, 1.3), 1.5);
      ball(ctx, x1, y1 + 1.5, 3.6, glowOf(look.colour), 0.35);
  }
}

/** The walls on the sides of a tile that are behind animals standing on it (n and w). */
export function wallBack(ctx: Ctx, look: WallLook, x: number, y: number, scale: number, edges: WallEdges): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const rn = edges.rn ?? [0, 1];
  const rw = edges.rw ?? [0, 1];
  const nOn = Boolean(edges.n) && rn[1] > rn[0];
  const wOn = Boolean(edges.w) && rw[1] > rw[0];
  if (nOn) edgeRun(ctx, look, 'n', rn[0], rn[1]);
  if (wOn) edgeRun(ctx, look, 'w', rw[0], rw[1]);
  if ((nOn && rn[0] <= 0) || (wOn && rw[0] <= 0)) post(ctx, look, [0, 0]);
  if (nOn && rn[1] >= 1) post(ctx, look, [1, 0]);
  if (wOn && rw[1] >= 1) post(ctx, look, [0, 1]);
  ctx.restore();
}

/** The walls in front of the animals (e and s). */
export function wallFront(ctx: Ctx, look: WallLook, x: number, y: number, scale: number, edges: WallEdges): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  if (edges.s) edgeRun(ctx, look, 's', 0, 1);
  if (edges.e) edgeRun(ctx, look, 'e', 0, 1);
  if (edges.s) { post(ctx, look, [0, 1]); post(ctx, look, [1, 1]); }
  if (edges.e) { post(ctx, look, [1, 0]); post(ctx, look, [1, 1]); }
  ctx.restore();
}

/** One post of a wall at a point of a tile (the gate uses it for its two posts). */
export function wallPostAt(ctx: Ctx, look: WallLook, x: number, y: number): void {
  ctx.save();
  ctx.translate(x, y);
  post(ctx, look, [0, 0]);
  ctx.restore();
}
