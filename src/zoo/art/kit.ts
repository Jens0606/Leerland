// Small drawing tools shared by all the zoo art (no pictures, no DOM: only the
// canvas context, so it runs under test with a fake one). Same angled view as
// the farm: see src/farm/iso.ts. Everything draws in "picture coordinates".
import { toIso } from '../../farm/iso';

export type Ctx = CanvasRenderingContext2D;
export type Pt = [number, number];

// ----- colours -----

const rgbCache = new Map<string, [number, number, number]>();
export function rgb(hex: string): [number, number, number] {
  let c = rgbCache.get(hex);
  if (!c) {
    let h = hex.startsWith('#') ? hex.slice(1) : hex;
    if (h.length === 3) h = h.split('').map((d) => d + d).join('');
    const n = parseInt(h, 16);
    c = Number.isNaN(n) ? [128, 128, 128] : [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    rgbCache.set(hex, c);
  }
  return c;
}
/** Darker (f < 1) or lighter (f > 1). Accepts #rgb / #rrggbb. */
export function shade(hex: string, f: number): string {
  const [r, g, b] = hex.startsWith('rgb') ? parseRgbStr(hex) : rgb(hex);
  const m = (v: number) => Math.max(0, Math.min(255, Math.round(f <= 1 ? v * f : v + (255 - v) * (f - 1))));
  return `rgb(${m(r)},${m(g)},${m(b)})`;
}
function parseRgbStr(s: string): [number, number, number] {
  const m = /(\d+)\D+(\d+)\D+(\d+)/.exec(s);
  return m ? [+m[1], +m[2], +m[3]] : [128, 128, 128];
}
export function mix(a: string, b: string, t: number): string {
  const [r1, g1, b1] = a.startsWith('rgb') ? parseRgbStr(a) : rgb(a);
  const [r2, g2, b2] = b.startsWith('rgb') ? parseRgbStr(b) : rgb(b);
  return `rgb(${Math.round(r1 + (r2 - r1) * t)},${Math.round(g1 + (g2 - g1) * t)},${Math.round(b1 + (b2 - b1) * t)})`;
}
/** True when a colour is light (so dark details show on it). */
export function isLight(hex: string): boolean {
  const [r, g, b] = hex.startsWith('rgb') ? parseRgbStr(hex) : rgb(hex);
  return r * 0.3 + g * 0.59 + b * 0.11 > 150;
}

// ----- numbers -----

export const clamp = (v: number, a: number, b: number): number => Math.max(a, Math.min(b, v));
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
export const smooth = (t: number): number => t * t * (3 - 2 * t);
/** A stable pseudo random number 0..1 from a few integers. */
export function hash(a: number, b = 0, c = 0): number {
  let h = (a * 374761393 + b * 668265263 + c * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
export function strHash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

// ----- shapes (context already in picture coordinates) -----

export const OUTLINE = 'rgba(40,24,10,0.38)';

export function poly(ctx: Ctx, pts: Pt[], fill: string, stroke?: string): void {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

/** A smooth closed shape through the points. */
export function blob(ctx: Ctx, pts: Pt[], fill: string, outline: string | false = OUTLINE): void {
  const n = pts.length;
  ctx.beginPath();
  ctx.moveTo((pts[n - 1][0] + pts[0][0]) / 2, (pts[n - 1][1] + pts[0][1]) / 2);
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    const q = pts[(i + 1) % n];
    ctx.quadraticCurveTo(p[0], p[1], (p[0] + q[0]) / 2, (p[1] + q[1]) / 2);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (outline) {
    ctx.strokeStyle = outline;
    ctx.lineWidth = 0.9;
    ctx.stroke();
  }
}

export function oval(ctx: Ctx, x: number, y: number, rx: number, ry: number, fill: string, rot = 0, outline: string | false = false): void {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, Math.PI * 2);
  ctx.fill();
  if (outline) {
    ctx.strokeStyle = outline;
    ctx.lineWidth = 0.9;
    ctx.stroke();
  }
}

export function ball(ctx: Ctx, x: number, y: number, r: number, fill: string, light = 0.16): void {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(x, y, Math.abs(r), 0, Math.PI * 2);
  ctx.fill();
  if (light) {
    ctx.fillStyle = `rgba(255,255,255,${light})`;
    ctx.beginPath();
    ctx.arc(x - r * 0.3, y - r * 0.35, Math.abs(r) * 0.55, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function stroke(ctx: Ctx, pts: Pt[], colour: string, width: number, cap: CanvasLineCap = 'round'): void {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = cap;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.stroke();
}

/** A smooth open line through the points (quadratic through midpoints). */
export function curve(ctx: Ctx, pts: Pt[], colour: string, width: number): void {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  if (pts.length === 2) ctx.lineTo(pts[1][0], pts[1][1]);
  else {
    for (let i = 1; i < pts.length - 1; i++) ctx.quadraticCurveTo(pts[i][0], pts[i][1], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2);
    const l = pts[pts.length - 1];
    ctx.lineTo(l[0], l[1]);
  }
  ctx.stroke();
}

/** A tapering limb/tail: wide at the first point, narrow at the last. */
export function taper(ctx: Ctx, a: Pt, b: Pt, w0: number, w1: number, fill: string): void {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const l = Math.hypot(dx, dy) || 1;
  const nx = (-dy / l) / 2;
  const ny = (dx / l) / 2;
  ctx.beginPath();
  ctx.moveTo(a[0] + nx * w0, a[1] + ny * w0);
  ctx.lineTo(b[0] + nx * w1, b[1] + ny * w1);
  ctx.arc(b[0], b[1], w1 / 2, Math.atan2(ny, nx), Math.atan2(ny, nx) - Math.PI, true);
  ctx.lineTo(a[0] - nx * w0, a[1] - ny * w0);
  ctx.arc(a[0], a[1], w0 / 2, Math.atan2(-ny, -nx), Math.atan2(-ny, -nx) - Math.PI, true);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

// ----- the ground -----

/** A point of the picture for a tile position, `z` pixels up. */
export function P(tx: number, ty: number, z = 0): Pt {
  const p = toIso(tx, ty);
  return [p.x, p.y - z];
}

export function ground(ctx: Ctx, x: number, y: number, w: number, d: number, fill: string, stroke?: string): void {
  poly(ctx, [P(x, y), P(x + w, y), P(x + w, y + d), P(x, y + d)], fill, stroke);
}

/** A soft shadow on the ground at picture position (x, y). */
export function shadowAt(ctx: Ctx, x: number, y: number, rx: number, ry = rx / 2, alpha = 0.22): void {
  ctx.fillStyle = `rgba(20,30,10,${alpha})`;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}
export function shadow(ctx: Ctx, tx: number, ty: number, rx: number, ry = rx / 2, alpha = 0.22): void {
  const [x, y] = P(tx, ty);
  shadowAt(ctx, x, y, rx, ry, alpha);
}

export interface Colours { top: string; left: string; right: string }
export const colours = (base: string): Colours => ({ top: shade(base, 1.18), left: base, right: shade(base, 0.78) });

/** A block standing on the ground at tile (x, y), w by d tiles, `z` pixels high, starting `lift` pixels above the ground. */
export function box(ctx: Ctx, x: number, y: number, w: number, d: number, z: number, c: Colours, lift = 0, line = false): void {
  poly(ctx, [P(x, y + d, lift), P(x + w, y + d, lift), P(x + w, y + d, lift + z), P(x, y + d, lift + z)], c.left, line ? 'rgba(0,0,0,0.18)' : undefined);
  poly(ctx, [P(x + w, y, lift), P(x + w, y + d, lift), P(x + w, y + d, lift + z), P(x + w, y, lift + z)], c.right, line ? 'rgba(0,0,0,0.18)' : undefined);
  poly(ctx, [P(x, y, lift + z), P(x + w, y, lift + z), P(x + w, y + d, lift + z), P(x, y + d, lift + z)], c.top, line ? 'rgba(0,0,0,0.12)' : undefined);
}

/** A roof with its ridge along x (`alongX`) or y, on top of a block. */
export function gable(ctx: Ctx, x: number, y: number, w: number, d: number, base: number, rise: number, c: Colours, alongX = true, over = 0.12): void {
  if (alongX) {
    const ym = y + d / 2;
    const a = P(x - over, ym, base + rise);
    const b = P(x + w + over, ym, base + rise);
    poly(ctx, [P(x - over, y + d + over, base), P(x + w + over, y + d + over, base), b, a], c.left);
    poly(ctx, [P(x + w + over, y - over, base), P(x + w + over, y + d + over, base), b], c.right);
  } else {
    const xm = x + w / 2;
    const a = P(xm, y - over, base + rise);
    const b = P(xm, y + d + over, base + rise);
    poly(ctx, [P(x + w + over, y - over, base), P(x + w + over, y + d + over, base), b, a], c.right);
    poly(ctx, [P(x - over, y + d + over, base), P(x + w + over, y + d + over, base), b], c.left);
  }
}

export function pyramid(ctx: Ctx, x: number, y: number, w: number, d: number, base: number, rise: number, c: Colours, over = 0.1): void {
  const tip = P(x + w / 2, y + d / 2, base + rise);
  poly(ctx, [P(x - over, y + d + over, base), P(x + w + over, y + d + over, base), tip], c.left);
  poly(ctx, [P(x + w + over, y - over, base), P(x + w + over, y + d + over, base), tip], c.right);
}

/** An upright cylinder standing at a tile position. */
export function cylinder(ctx: Ctx, tx: number, ty: number, r: number, z: number, base: string, lift = 0): void {
  const [x, y] = P(tx, ty, lift);
  cylinderAt(ctx, x, y, r, z, base);
}
export function cylinderAt(ctx: Ctx, x: number, y: number, r: number, z: number, base: string): void {
  const g = ctx.createLinearGradient(x - r, 0, x + r, 0);
  g.addColorStop(0, shade(base, 1.12));
  g.addColorStop(0.55, base);
  g.addColorStop(1, shade(base, 0.72));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x - r, y);
  ctx.lineTo(x - r, y - z);
  ctx.ellipse(x, y - z, r, r / 2, 0, Math.PI, 0, true);
  ctx.lineTo(x + r, y);
  ctx.ellipse(x, y, r, r / 2, 0, 0, Math.PI);
  ctx.fill();
  ctx.fillStyle = shade(base, 1.2);
  ctx.beginPath();
  ctx.ellipse(x, y - z, r, r / 2, 0, 0, Math.PI * 2);
  ctx.fill();
}

/** Runs `fn` with the origin at (x, y), scaled, and mirrored when `flip`. */
export function placed(ctx: Ctx, x: number, y: number, scale: number, flip: boolean, fn: () => void): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip ? -scale : scale, scale);
  fn();
  ctx.restore();
}

/** Small letter-like marks without needing a font: a "z" for sleeping. */
export function zed(ctx: Ctx, x: number, y: number, s: number, colour = '#ffffff'): void {
  stroke(ctx, [[x - s, y - s], [x + s, y - s], [x - s, y + s], [x + s, y + s]], colour, Math.max(1, s * 0.35));
}

export function heart(ctx: Ctx, x: number, y: number, s: number, fill = '#e8445a'): void {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.9);
  ctx.bezierCurveTo(x - s * 1.6, y - s * 0.2, x - s * 0.6, y - s * 1.2, x, y - s * 0.4);
  ctx.bezierCurveTo(x + s * 0.6, y - s * 1.2, x + s * 1.6, y - s * 0.2, x, y + s * 0.9);
  ctx.fill();
}
