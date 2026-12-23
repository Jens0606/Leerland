// @ts-nocheck -- generated-style art code: shapes are checked by the picture tests and by looking at them
// Dinosaurs and dragons: big scenes (400 x 400) to draw step by step and to colour.
// The first part of this file is a small toolbox: paths can be moved/scaled/mirrored (place), cut where
// something stands in front (hide), and the usual scenery (clouds, ferns, grass, flowers, rocks, eggs, volcano)
// is made by little functions so that every scene can use them with other sizes and turns.
import { ellipsePath, bricks, feathers, hatch, scales, fur, dots, leaves, waves, shingles, stripes } from '../pattern';
import type { Lesson, Piece } from '../lessons';
import { lazyLesson } from './lazy';

// ---------------------------------------------------------------- geometry core
type Pt = [number, number];
interface Seg { c: 'M' | 'L' | 'C' | 'Q' | 'A' | 'Z'; a: number[] }
const r1 = (n: number): string => String(Math.round(n * 10) / 10);
const r2 = (n: number): string => String(Math.round(n * 100) / 100);

/** Path text -> absolute segments (M L C Q A Z only). */
function norm(d: string): Seg[] {
  const out: Seg[] = [];
  const re = /([MmLlHhVvCcSsQqTtAaZz])([^MmLlHhVvCcSsQqTtAaZz]*)/g;
  let m: RegExpExecArray | null;
  let cx = 0, cy = 0, sx = 0, sy = 0, lcx = 0, lcy = 0, lq = false, lc = false;
  const N = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 } as Record<string, number>;
  while ((m = re.exec(d))) {
    const rel = m[1] === m[1].toLowerCase();
    let c = m[1].toUpperCase();
    const nums = (m[2].match(/-?\d*\.?\d+(?:e-?\d+)?/gi) ?? []).map(Number);
    if (c === 'Z') { out.push({ c: 'Z', a: [] }); cx = sx; cy = sy; lq = lc = false; continue; }
    const n = N[c];
    for (let i = 0; i < nums.length; i += n) {
      const a = nums.slice(i, i + n);
      const ox = rel ? cx : 0, oy = rel ? cy : 0;
      if (c === 'M' || c === 'L') {
        const x = a[0] + ox, y = a[1] + oy;
        out.push({ c, a: [x, y] }); cx = x; cy = y;
        if (c === 'M') { sx = x; sy = y; c = 'L'; }
        lq = lc = false;
      } else if (c === 'H') { cx = a[0] + ox; out.push({ c: 'L', a: [cx, cy] }); lq = lc = false; }
      else if (c === 'V') { cy = a[0] + oy; out.push({ c: 'L', a: [cx, cy] }); lq = lc = false; }
      else if (c === 'C') {
        const s = [a[0] + ox, a[1] + oy, a[2] + ox, a[3] + oy, a[4] + ox, a[5] + oy];
        out.push({ c: 'C', a: s }); lcx = s[2]; lcy = s[3]; cx = s[4]; cy = s[5]; lc = true; lq = false;
      } else if (c === 'S') {
        const x1 = lc ? 2 * cx - lcx : cx, y1 = lc ? 2 * cy - lcy : cy;
        const s = [x1, y1, a[0] + ox, a[1] + oy, a[2] + ox, a[3] + oy];
        out.push({ c: 'C', a: s }); lcx = s[2]; lcy = s[3]; cx = s[4]; cy = s[5]; lc = true; lq = false;
      } else if (c === 'Q') {
        const s = [a[0] + ox, a[1] + oy, a[2] + ox, a[3] + oy];
        out.push({ c: 'Q', a: s }); lcx = s[0]; lcy = s[1]; cx = s[2]; cy = s[3]; lq = true; lc = false;
      } else if (c === 'T') {
        const x1 = lq ? 2 * cx - lcx : cx, y1 = lq ? 2 * cy - lcy : cy;
        const s = [x1, y1, a[0] + ox, a[1] + oy];
        out.push({ c: 'Q', a: s }); lcx = x1; lcy = y1; cx = s[2]; cy = s[3]; lq = true; lc = false;
      } else if (c === 'A') {
        out.push({ c: 'A', a: [a[0], a[1], a[2], a[3], a[4], a[5] + ox, a[6] + oy] }); cx = a[5] + ox; cy = a[6] + oy; lq = lc = false;
      }
    }
  }
  return out;
}

const segsToD = (segs: Seg[]): string => segs.map((s) => s.c + s.a.map(r2).join(' ')).join(' ').replace(/ ([MLCQAZ])/g, ' $1');

/** Move / turn / scale / mirror (x -> -x before the rest) a path. */
export function place(d: string, x = 0, y = 0, s = 1, rot = 0, mirror = false): string {
  const co = Math.cos((rot * Math.PI) / 180), si = Math.sin((rot * Math.PI) / 180);
  const T = (px: number, py: number): Pt => {
    if (mirror) px = -px;
    const qx = px * s, qy = py * s;
    return [x + qx * co - qy * si, y + qx * si + qy * co];
  };
  const out = norm(d).map((g): Seg => {
    if (g.c === 'Z') return g;
    if (g.c === 'A') {
      const e = T(g.a[5], g.a[6]);
      return { c: 'A', a: [g.a[0] * s, g.a[1] * s, (mirror ? -g.a[2] : g.a[2]) + rot, g.a[3], mirror ? 1 - g.a[4] : g.a[4], e[0], e[1]] };
    }
    const a: number[] = [];
    for (let i = 0; i < g.a.length; i += 2) a.push(...T(g.a[i], g.a[i + 1]));
    return { c: g.c, a };
  });
  return segsToD(out);
}
export const mirrorX = (d: string): string => place(d, 400, 0, 1, 0, true);
export const placeP = (p: Piece, x = 0, y = 0, s = 1, rot = 0, mirror = false): Piece => ({ ...p, d: place(p.d, x, y, s, rot, mirror), clip: p.clip ? place(p.clip, x, y, s, rot, mirror) : undefined });

const dist = (a: Pt, b: Pt): number => Math.hypot(a[0] - b[0], a[1] - b[1]);

function arcPoints(x0: number, y0: number, a: number[], step: number): Pt[] {
  let [rx, ry] = [Math.abs(a[0]), Math.abs(a[1])];
  const phi = (a[2] * Math.PI) / 180, fa = a[3], fs = a[4], x1 = a[5], y1 = a[6];
  if (!rx || !ry) return [[x1, y1]];
  const c = Math.cos(phi), s = Math.sin(phi);
  const dx = (x0 - x1) / 2, dy = (y0 - y1) / 2;
  const xp = c * dx + s * dy, yp = -s * dx + c * dy;
  const lam = (xp * xp) / (rx * rx) + (yp * yp) / (ry * ry);
  if (lam > 1) { rx *= Math.sqrt(lam); ry *= Math.sqrt(lam); }
  const num = rx * rx * ry * ry - rx * rx * yp * yp - ry * ry * xp * xp;
  const den = rx * rx * yp * yp + ry * ry * xp * xp;
  let k = Math.sqrt(Math.max(0, num / den));
  if (fa === fs) k = -k;
  const cxp = (k * rx * yp) / ry, cyp = (-k * ry * xp) / rx;
  const cx = c * cxp - s * cyp + (x0 + x1) / 2, cy = s * cxp + c * cyp + (y0 + y1) / 2;
  const ang = (ux: number, uy: number, vx: number, vy: number): number => {
    const a2 = Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy);
    return a2;
  };
  const th1 = ang(1, 0, (xp - cxp) / rx, (yp - cyp) / ry);
  let dth = ang((xp - cxp) / rx, (yp - cyp) / ry, (-xp - cxp) / rx, (-yp - cyp) / ry);
  if (!fs && dth > 0) dth -= 2 * Math.PI;
  if (fs && dth < 0) dth += 2 * Math.PI;
  const len = Math.abs(dth) * (rx + ry) / 2;
  const n = Math.max(2, Math.ceil(len / step));
  const pts: Pt[] = [];
  for (let i = 1; i <= n; i++) {
    const t = th1 + (dth * i) / n;
    const ex = rx * Math.cos(t), ey = ry * Math.sin(t);
    pts.push([c * ex - s * ey + cx, s * ex + c * ey + cy]);
  }
  return pts;
}

/** Path -> polylines (closed flag when the sub-path ends with Z). */
export function flatten(d: string, step = 0.8): Array<{ pts: Pt[]; closed: boolean }> {
  const res: Array<{ pts: Pt[]; closed: boolean }> = [];
  let cur: Pt[] = [];
  let closed = false;
  let p: Pt = [0, 0], start: Pt = [0, 0];
  const flush = (): void => { if (cur.length > 1) res.push({ pts: cur, closed }); cur = []; closed = false; };
  for (const g of norm(d)) {
    if (g.c === 'M') { flush(); p = [g.a[0], g.a[1]]; start = p; cur = [p]; }
    else if (g.c === 'L') { const e: Pt = [g.a[0], g.a[1]]; const n = Math.max(1, Math.ceil(dist(p, e) / (step * 3))); for (let i = 1; i <= n; i++) cur.push([p[0] + ((e[0] - p[0]) * i) / n, p[1] + ((e[1] - p[1]) * i) / n]); p = e; }
    else if (g.c === 'C') {
      const [x1, y1, x2, y2, x3, y3] = g.a;
      const n = Math.max(4, Math.ceil((dist(p, [x1, y1]) + dist([x1, y1], [x2, y2]) + dist([x2, y2], [x3, y3])) / step));
      for (let i = 1; i <= n; i++) { const t = i / n, u = 1 - t; cur.push([u * u * u * p[0] + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3, u * u * u * p[1] + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3]); }
      p = [x3, y3];
    } else if (g.c === 'Q') {
      const [x1, y1, x2, y2] = g.a;
      const n = Math.max(4, Math.ceil((dist(p, [x1, y1]) + dist([x1, y1], [x2, y2])) / step));
      for (let i = 1; i <= n; i++) { const t = i / n, u = 1 - t; cur.push([u * u * p[0] + 2 * u * t * x1 + t * t * x2, u * u * p[1] + 2 * u * t * y1 + t * t * y2]); }
      p = [x2, y2];
    } else if (g.c === 'A') { cur.push(...arcPoints(p[0], p[1], g.a, step)); p = [g.a[5], g.a[6]]; }
    else if (g.c === 'Z') { closed = true; cur.push(start); flush(); p = start; cur = [p]; }
  }
  flush();
  return res;
}

const inPoly = (x: number, y: number, poly: Pt[]): boolean => {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};

function rdp(pts: Pt[], eps: number): Pt[] {
  if (pts.length < 3) return pts;
  if (dist(pts[0], pts[pts.length - 1]) < 1e-6) {
    const m = pts.length >> 1;
    return [...rdp(pts.slice(0, m + 1), eps), ...rdp(pts.slice(m), eps).slice(1)];
  }
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const stack: Array<[number, number]> = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop()!;
    let md = 0, mi = -1;
    const [ax, ay] = pts[a], [bx, by] = pts[b];
    const L = Math.hypot(bx - ax, by - ay) || 1;
    for (let i = a + 1; i < b; i++) {
      const dd = Math.abs((bx - ax) * (ay - pts[i][1]) - (ax - pts[i][0]) * (by - ay)) / L;
      if (dd > md) { md = dd; mi = i; }
    }
    if (md > eps && mi > 0) { keep[mi] = 1; stack.push([a, mi], [mi, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}

const polyD = (pts: Pt[]): string => 'M' + pts.map((q) => `${r1(q[0])} ${r1(q[1])}`).join(' L');

/**
 * What stands in front hides the line behind it: the line is cut exactly where it enters
 * the outline of a front shape (given as paths), so the two outlines meet without crossing.
 * The result is a path of fine straight pieces (it looks like a curve).
 */
const polyCache = new Map<string, Array<{ pts: Pt[]; x0: number; x1: number; y0: number; y1: number }>>();
function frontPolys(g: string): Array<{ pts: Pt[]; x0: number; x1: number; y0: number; y1: number }> {
  let r = polyCache.get(g);
  if (!r) {
    r = flatten(g, 1.5).map((sp0) => {
      const sp = { pts: rdp(sp0.pts, 0.08) };
      let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      for (const q of sp.pts) { if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0]; if (q[1] < y0) y0 = q[1]; if (q[1] > y1) y1 = q[1]; }
      return { pts: sp.pts, x0, x1, y0, y1 };
    });
    polyCache.set(g, r);
  }
  return r;
}
function bboxOf(d: string): [number, number, number, number] {
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (const g of norm(d)) {
    if (g.c === 'Z') continue;
    const m = g.c === 'A' ? Math.max(g.a[0], g.a[1]) : 0;
    const pts = g.c === 'A' ? [g.a[5], g.a[6]] : g.a;
    for (let i = 0; i < pts.length; i += 2) { x0 = Math.min(x0, pts[i] - m); x1 = Math.max(x1, pts[i] + m); y0 = Math.min(y0, pts[i + 1] - m); y1 = Math.max(y1, pts[i + 1] + m); }
  }
  return [x0, x1, y0, y1];
}
export function hide(d: string, fronts: string[]): string {
  const polys = fronts.flatMap((g) => frontPolys(g));
  const bb = bboxOf(d);
  if (!polys.some((pl) => pl.x1 >= bb[0] - 2 && pl.x0 <= bb[1] + 2 && pl.y1 >= bb[2] - 2 && pl.y0 <= bb[3] + 2)) return d;
  const inside = (q: Pt): boolean => {
    for (const pl of polys) if (q[0] >= pl.x0 && q[0] <= pl.x1 && q[1] >= pl.y0 && q[1] <= pl.y1 && inPoly(q[0], q[1], pl.pts)) return true;
    return false;
  };
  const out: string[] = [];
  for (const sp of flatten(d, 1.2)) {
    let run: Pt[] = [];
    let prevIn = inside(sp.pts[0]);
    if (!prevIn) run.push(sp.pts[0]);
    for (let i = 1; i < sp.pts.length; i++) {
      const a = sp.pts[i - 1], b = sp.pts[i];
      const cin = inside(b);
      if (cin !== prevIn) {
        let lo = 0, hi = 1;
        for (let k = 0; k < 9; k++) { const mid = (lo + hi) / 2; const q: Pt = [a[0] + (b[0] - a[0]) * mid, a[1] + (b[1] - a[1]) * mid]; if (inside(q) === prevIn) lo = mid; else hi = mid; }
        const t = prevIn ? hi : lo;
        const q: Pt = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
        if (prevIn) run = [q, b];
        else { run.push(q); if (run.length > 1) out.push(polyD(rdp(run, 0.12))); run = []; }
        prevIn = cin;
      } else if (!cin) run.push(b);
    }
    if (run.length > 1) out.push(polyD(rdp(run, 0.12)));
  }
  return out.join(' ');
}
/** hide() for a piece (its pattern clip stays). */
export const hideP = (p: Piece, fronts: string[]): Piece => ({ ...p, d: hide(p.d, fronts) });

/** Catmull-Rom curve through points as cubic pieces. */
export function smooth(pts: Pt[], closed = false, t = 0.5): string {
  const n = pts.length;
  const P = (i: number): Pt => (closed ? pts[((i % n) + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`;
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    const c1: Pt = [p1[0] + ((p2[0] - p0[0]) * t) / 3 * 1, p1[1] + ((p2[1] - p0[1]) * t) / 3 * 1];
    const c2: Pt = [p2[0] - ((p3[0] - p1[0]) * t) / 3, p2[1] - ((p3[1] - p1[1]) * t) / 3];
    d += ` C${r1(c1[0])} ${r1(c1[1])} ${r1(c2[0])} ${r1(c2[1])} ${r1(p2[0])} ${r1(p2[1])}`;
  }
  return d + (closed ? 'Z' : '');
}

const area = (pts: Pt[]): number => { let s = 0; for (let i = 0; i < pts.length; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[(i + 1) % pts.length]; s += x0 * y1 - x1 * y0; } return s / 2; };
/** A clip that is `outer` without the places where `holes` stand (holes must lie inside outer, not touch each other). */
export function clipMinus(outer: string, holes: string[]): string {
  const ao = Math.sign(area(flatten(outer, 3)[0].pts));
  const hp = holes.map((h) => {
    let pts = flatten(h, 1)[0].pts.slice(0, -1);
    if (Math.sign(area(pts)) === ao) pts = pts.reverse();
    return polyD(pts) + 'Z';
  });
  return outer + ' ' + hp.join(' ');
}

const P = (d: string, w?: number): Piece => (w ? { d, w } : { d });
const spot = (x: number, y: number, r = 2.2): Piece => ({ d: `M${r1(x - r)} ${r1(y)} A${r} ${r} 0 1 0 ${r1(x + r)} ${r1(y)} A${r} ${r} 0 1 0 ${r1(x - r)} ${r1(y)}Z`, dot: true });
const circ = (x: number, y: number, r: number): string => ellipsePath(x, y, r, r);
const ell = (x: number, y: number, rx: number, ry: number, rot = 0): string => place(ellipsePath(0, 0, rx, ry), x, y, 1, rot);

// deterministic little random numbers, so that a picture always looks the same
let seed = 7;
const rnd = (): number => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const rr = (a: number, b: number): number => a + (b - a) * rnd();
export const reseed = (n: number): void => { seed = n; };

// ---------------------------------------------------------------- scenery
const CLOUDS = [
  'M-60 0 A16 16 0 0 1 -56 -30 A22 22 0 0 1 -18 -44 A26 26 0 0 1 34 -40 A20 20 0 0 1 60 0 Z',
  'M-50 0 A14 14 0 0 1 -48 -26 A20 20 0 0 1 -12 -36 A18 18 0 0 1 22 -34 A16 16 0 0 1 46 -14 A14 14 0 0 1 40 0 Z',
  'M-70 0 A14 14 0 0 1 -66 -26 A18 18 0 0 1 -34 -36 A24 24 0 0 1 18 -46 A20 20 0 0 1 52 -30 A16 16 0 0 1 70 0 Z',
];
/** A fluffy cloud with a flat bottom (width about 120 * s). */
export const cloud = (x: number, y: number, s = 1, v = 0, mirror = false): string => place(CLOUDS[v % CLOUDS.length], x, y, s, 0, mirror);
/** Two little curls inside a cloud. */
export const cloudCurl = (x: number, y: number, s = 1, mirror = false): string => place('M-36 -16 A12 12 0 0 1 -24 -30 M8 -22 A10 10 0 0 1 22 -30', x, y, s, 0, mirror);

/** A round bump-edged shape (bush, tree top, puff of smoke): n scallops round an ellipse. */
export function scal(cx: number, cy: number, rx: number, ry: number, n: number, rot = 0, bulge = 0.62): string {
  const pts: Pt[] = [];
  for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2; pts.push([rx * Math.cos(a), ry * Math.sin(a)]); }
  let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`;
  for (let k = 0; k < n; k++) { const q = pts[(k + 1) % n]; const ch = dist(pts[k], q); const r = ch * bulge; d += ` A${r1(r)} ${r1(r)} 0 0 1 ${r1(q[0])} ${r1(q[1])}`; }
  return place(d + 'Z', cx, cy, 1, rot);
}

/** A leaf from (x,y) pointing at angle a (degrees from up, clockwise) with a midrib. */
export function leaf(x: number, y: number, a: number, len: number, wid = 0.3): Piece[] {
  const w = len * wid;
  const body = `M0 0 Q${r1(w)} ${r1(-len * 0.5)} 0 ${r1(-len)} Q${r1(-w)} ${r1(-len * 0.5)} 0 0Z`;
  return [P(place(body, x, y, 1, a)), P(place(`M0 ${r1(-len * 0.1)} L0 ${r1(-len * 0.8)}`, x, y, 1, a), 0.6)];
}
export const leafD = (x: number, y: number, a: number, len: number, wid = 0.3): string => place(`M0 0 Q${r1(len * wid)} ${r1(-len * 0.5)} 0 ${r1(-len)} Q${r1(-len * wid)} ${r1(-len * 0.5)} 0 0Z`, x, y, 1, a);

/** A fern frond: a curving stem with narrow leaflets in pairs. bend = how much it curls (degrees along its length). */
export function fern(x: number, y: number, ang: number, len: number, bend = 40, lmax = 22, gap = 8, slim = 0.24): string {
  const pts: Pt[] = [[x, y]];
  const n = 40;
  const cs: Array<{ p: Pt; a: number }> = [];
  let px = x, py = y;
  for (let i = 1; i <= n; i++) {
    const a = ((ang + (bend * i) / n) * Math.PI) / 180;
    px += (Math.sin(a) * len) / n; py -= (Math.cos(a) * len) / n;
    pts.push([px, py]); cs.push({ p: [px, py], a });
  }
  let d = polyD(pts);
  const count = Math.max(3, Math.floor(len / gap));
  for (let k = 1; k <= count; k++) {
    const t = k / (count + 0.5);
    const c = cs[Math.min(n - 1, Math.round(t * n) - 1)];
    const L = lmax * Math.min(1, 0.45 + t * 2) * (1 - 0.78 * t);
    for (const side of [-1, 1]) {
      const da = c.a + (side * 62 * Math.PI) / 180;
      const ux = Math.sin(da), uy = -Math.cos(da);
      const tip: Pt = [c.p[0] + ux * L, c.p[1] + uy * L];
      const nx = -uy * L * slim, ny = ux * L * slim;
      const mx = c.p[0] + ux * L * 0.5, my = c.p[1] + uy * L * 0.5;
      d += ` M${r1(c.p[0])} ${r1(c.p[1])} Q${r1(mx + nx)} ${r1(my + ny)} ${r1(tip[0])} ${r1(tip[1])} Q${r1(mx - nx)} ${r1(my - ny)} ${r1(c.p[0])} ${r1(c.p[1])}Z`;
    }
  }
  return d;
}

/** A grass tuft standing at (x,y): blades with a rounded foot (closed). */
export const tuft = (x: number, y: number, s = 1, mirror = false): string =>
  place('M-10 0 Q-10 -8 -15 -17 Q-6 -12 -3 -6 Q-3 -15 1 -24 Q4 -14 3 -6 Q7 -11 15 -14 Q10 -6 10 0 Q0 3 -10 0Z', x, y, s, 0, mirror);

/** A stone with a rounded irregular outline (closed). */
export function rock(x: number, y: number, rx: number, ry: number, rot = 0, n = 7): string {
  const pts: Pt[] = [];
  for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2 + 0.3; const j = rr(0.86, 1.1); pts.push([rx * j * Math.cos(a), ry * j * Math.sin(a)]); }
  return place(smooth(pts, true, 0.5), x, y, 1, rot);
}

/** An egg w x h with its top at the narrow end. */
export function egg(x: number, y: number, w: number, h: number, rot = 0): string {
  const pts: Pt[] = [];
  for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2 - Math.PI / 2; pts.push([(w / 2) * Math.cos(a) * (1 - 0.14 * Math.sin(a)), (h / 2) * Math.sin(a)]); }
  return place(smooth(pts, true, 0.5), x, y, 1, rot);
}

/** A flower seen from the front: n round petals round a middle. */
export function flower(x: number, y: number, r: number, n = 6, rot = 0, mid = 0.32): Piece[] {
  const c = r * mid * 0.9;
  const pw = Math.min(r * 0.5, ((Math.PI * (r + c)) / n) * 0.4);
  const petal = `M0 ${r1(-c)} C${r1(-pw * 1.5)} ${r1(-c - r * 0.1)} ${r1(-pw * 1.5)} ${r1(-r)} 0 ${r1(-r)} C${r1(pw * 1.5)} ${r1(-r)} ${r1(pw * 1.5)} ${r1(-c - r * 0.1)} 0 ${r1(-c)}Z`;
  const ps: string[] = [];
  for (let k = 0; k < n; k++) ps.push(place(petal, x, y, 1, rot + (360 / n) * k));
  return [P(ps.join(' ')), P(circ(x, y, r * mid))];
}

/** A little round-topped bush / tree top with a few curved leaf marks. */
export function bush(cx: number, cy: number, rx: number, ry: number, n = 7): string {
  return scal(cx, cy, rx, ry, n);
}

/** A tapering stem (trunk) from (x,y) up to height h with a lean, closed at the top with an ellipse arc. Returns the path. */
export function trunk(x: number, y: number, h: number, w0: number, w1: number, lean = 0): string {
  const tx = x + lean;
  const ty = y - h;
  return `M${r1(x - w0 / 2)} ${r1(y)} C${r1(x - w0 / 2 + lean * 0.1)} ${r1(y - h * 0.4)} ${r1(tx - w1 / 2 - lean * 0.05)} ${r1(ty + h * 0.3)} ${r1(tx - w1 / 2)} ${r1(ty)} L${r1(tx + w1 / 2)} ${r1(ty)} C${r1(tx + w1 / 2 - lean * 0.05)} ${r1(ty + h * 0.3)} ${r1(x + w0 / 2 + lean * 0.1)} ${r1(y - h * 0.4)} ${r1(x + w0 / 2)} ${r1(y)} Z`;
}

/** Rings across a trunk (open curves from edge to edge). */
export function trunkRings(x: number, y: number, h: number, w0: number, w1: number, lean: number, n: number): string {
  const parts: string[] = [];
  for (let k = 1; k <= n; k++) {
    const t = k / (n + 1);
    const yy = y - h * t;
    const w = w0 + (w1 - w0) * t;
    const cx = x + lean * t * t * 1.0;
    parts.push(`M${r1(cx - w / 2 - 0.5)} ${r1(yy)} Q${r1(cx)} ${r1(yy + 6)} ${r1(cx + w / 2 + 0.5)} ${r1(yy)}`);
  }
  return parts.join(' ');
}

/** A hill: a curve through the points, from the left edge to the right edge; the closed shape goes on under the picture. */
export function hillLine(pts: Pt[], t = 0.5): string {
  return smooth(pts, false, t);
}

// ---------------------------------------------------------------- more tools
/** Cut a shape by a curve (a line from one side of the outline to the other): returns the closed part of the shape that holds `inside`. */
export function cut(shape: string, curve: string, inside: Pt): string {
  const sp = flatten(shape, 0.8)[0].pts.slice(0, -1);
  let cv = flatten(curve, 0.8)[0].pts.filter((q) => inPoly(q[0], q[1], sp));
  if (cv.length < 2) cv = flatten(curve, 0.8)[0].pts;
  const near = (q: Pt): number => { let bi = 0, bd = 1e9; sp.forEach((v, i) => { const dd = dist(v, q); if (dd < bd) { bd = dd; bi = i; } }); return bi; };
  const iA = near(cv[0]), iB = near(cv[cv.length - 1]);
  const n = sp.length;
  const fwd: Pt[] = [], back: Pt[] = [];
  for (let i = iB; ; i = (i + 1) % n) { fwd.push(sp[i]); if (i === iA) break; }
  for (let i = iB; ; i = (i - 1 + n) % n) { back.push(sp[i]); if (i === iA) break; }
  const c1 = [...cv, ...fwd], c2 = [...cv, ...back];
  const pick = inPoly(inside[0], inside[1], c1) ? c1 : c2;
  return polyD(rdp(pick, 0.1)) + 'Z';
}
/** An internal dividing line, drawn only inside the shape it divides (so its ends meet the outline exactly). */
export const within = (d: string, shape: string, w?: number): Piece => ({ d, clip: shape, ...(w ? { w } : {}) });

/** Layers from back to front: each outline is cut where the layers in front of it stand. */
export const stack = (parts: string[]): string[] => parts.map((p, i) => hide(p, parts.slice(i + 1)));

/** A big eye with a highlight: ring, dark pupil with a white spot. look = where it looks. */
export function eye(x: number, y: number, r: number, lx = 0.25, ly = 0): Piece[] {
  const pr = r * 0.66;
  const px = x + lx * r * 0.5, py = y + ly * r * 0.5;
  const hx = px - pr * 0.3, hy = py - pr * 0.32, hr = Math.max(2.1, pr * 0.3);
  const pupil = `${circ(px, py, pr)} M${r1(hx - hr)} ${r1(hy)} A${r1(hr)} ${r1(hr)} 0 1 1 ${r1(hx + hr)} ${r1(hy)} A${r1(hr)} ${r1(hr)} 0 1 1 ${r1(hx - hr)} ${r1(hy)}Z`;
  return [P(circ(x, y, r)), { d: pupil, dot: true }];
}

// ---------------------------------------------------------------- the roaring T-rex
interface Dino {
  /** steps in drawing order, in the dino's own space */
  steps: Piece[][];
  /** the outline of everything the dino is made of (to hide what stands behind it) */
  body: string[];
}
const turnAbout = (d: string, cx: number, cy: number, deg: number): string => place(place(d, -cx, -cy, 1, 0), cx, cy, 1, deg);

const REX_TORSO = smooth([[2, 240], [34, 222], [68, 205], [92, 182], [112, 150], [134, 128], [158, 108], [176, 92], [204, 102], [200, 126], [216, 152], [224, 186], [214, 224], [184, 248], [140, 258], [108, 254], [80, 244], [46, 244], [20, 246]], true, 0.5);
const REX_SHIN = smooth([[146, 238], [190, 244], [194, 262], [186, 284], [208, 291], [230, 299], [226, 312], [204, 315], [146, 315], [142, 300], [154, 278], [138, 254]], true, 0.5);
const REX_THIGH = smooth([[118, 214], [142, 188], [180, 190], [200, 216], [192, 250], [162, 268], [130, 262], [114, 238]], true, 0.5);
const REX_ARM = smooth([[196, 178], [214, 180], [232, 194], [244, 210], [234, 218], [218, 206], [202, 202], [192, 194]], true, 0.5);
const HEAD_UP = smooth([[-30, -8], [-26, -34], [-4, -52], [30, -58], [52, -50], [64, -40], [96, -36], [124, -30], [140, -14], [141, 2], [132, 10], [110, 12], [86, 14], [60, 18], [30, 22], [6, 24], [-12, 22], [-26, 10]], true, 0.5);
const JAW_LOW = smooth([[-10, 22], [26, 27], [58, 26], [86, 23], [100, 23], [106, 35], [98, 51], [70, 60], [40, 62], [8, 56], [-14, 40]], true, 0.5);

/** The rex in its own space (facing right, feet on y = 315). */
function rex(open = 38, tilt = -10, style = 0, hx = 190, hy = 96): Dino {
  const H = (d: string): string => place(d, hx, hy, 1, tilt);
  const J = (d: string): string => H(turnAbout(d, 0, 24, open));
  const hp = (p: Piece): Piece => placeP(p, hx, hy, 1, tilt);
  const jp = (p: Piece): Piece => ({ ...p, d: J(p.d), clip: p.clip ? J(p.clip) : undefined });
  const farLeg = place(REX_SHIN, 34, -6, 0.94);
  const head = H(HEAD_UP);
  const jaw = J(JAW_LOW);
  const parts = [farLeg, REX_TORSO, REX_SHIN, REX_THIGH, REX_ARM, jaw, head];
  const [farLegV, torsoV, shinV, thighV, armV, jawV, headV] = stack(parts);
  const eyeP = eye(46, -30, 9.5, 0.6, 0.2).map(hp);
  const brow = hp(P('M26 -47 Q46 -49 68 -36', 0.9));
  const upperTeeth = [122, 108, 94, 80, 66].map((x, i) => `M${x - 5.5} 11 L${x} ${11 + (i < 2 ? 17 : 14)} L${x + 5.5} 11`).join(' ');
  const lowerTeeth = [86, 72, 58].map((x) => `M${x - 5} 27 L${x} 14 L${x + 5} 27`).join(' ');
  const tongue = 'M8 23 Q28 0 52 27';
  const bellyCurve = smooth([[226, 112], [208, 148], [204, 186], [186, 226], [150, 244], [112, 252], [100, 264]], false, 0.8);
  const belly = cut(REX_TORSO, bellyCurve, [214, 200]);
  const stripes = (style ? [[52, 222, 0, 6.5], [80, 206, 0, 8], [108, 184, 0, 8.5], [134, 160, 0, 8], [64, 228, 0, 4.5], [96, 210, 0, 5], [124, 190, 0, 5], [150, 170, 0, 5.5], [166, 148, 0, 5]].map(([x, y, a, l]) => ell(x, y, l * 1.2, l, a)) : [[48, 224, -25, 15], [68, 212, -28, 17], [88, 196, -30, 19], [108, 174, -32, 19], [130, 152, -34, 17]].map(([x, y, a, l]) => ell(x, y, 4.8, l, a)));
  const front = [belly, thighV, REX_THIGH, REX_ARM, jaw, head];
  void front;
  const backScales = hideP(scales(REX_TORSO, { x: 0, y: 100, w: 230, h: 160 }, 8, 0.6), [belly, REX_THIGH, REX_ARM, jaw, head, ...stripes]);
  const bellyLines = hideP(hatch(belly, { x: 100, y: 100, w: 130, h: 170 }, 76, 8.5, 0.6), [REX_THIGH, REX_ARM, jaw, head]);
  const legScales = dots(REX_THIGH, { x: 100, y: 184, w: 110, h: 90 }, 11, 1.4);
  const headDots = hp(hideP(dots(HEAD_UP, { x: 70, y: -44, w: 80, h: 30 }, 9.5, 1.1), [circ(46, -30, 15), 'M26 -50 L70 -50 L70 -30 L26 -30Z']));
  const claw = (x: number, y: number, a: number, k = 1): string => place('M0 -3.2 Q9 -3 13 3 Q6 2 0 3.2Z', x, y, k, a);
  const claws = [claw(229, 297, -15), claw(231, 305, 5), claw(228, 311.5, 20)].join(' ');
  const farClaws = place([claw(229, 297, -15), claw(231, 305, 5), claw(228, 311.5, 20)].join(' '), 34, -6, 0.94);
  const handClaws = [claw(238, 204, 40, 0.8), claw(244, 211, 70, 0.8)].join(' ');
  const toes = 'M200 315 Q204 306 201 299 M176 315 Q179 308 177 303';
  const steps: Piece[][] = [
    [P(farLegV), P(torsoV)], [P(shinV), P(thighV)], [P(armV)], [P(jawV)], [P(headV)],
    [...eyeP, brow], [hp(P('M-8 0 Q12 10 34 6', 0.9)), hp(spot(124, -20, 2.3)), hp(P('M64 -40 Q72 -32 70 -24', 0.8))], [hp(P(upperTeeth))], [jp(P(lowerTeeth)), jp(P(tongue))],
    [P(claws), P(farClaws), P(handClaws), within(toes, REX_SHIN)],
    [hideP(within(bellyCurve, REX_TORSO), [REX_THIGH, REX_ARM, jaw, head]), bellyLines],
    [backScales], [...stripes.map((d) => ({ d, clip: REX_TORSO }))], [legScales, headDots],
  ];
  return { steps, body: parts };
}

// ---------------------------------------------------------------- more scenery
/** A sun with a smiling face and rays (each ray a little pointed tooth on the circle). */
export function sun(x: number, y: number, r: number, n = 12, len = r * 0.55, face = true): Piece[] {
  const rays: string[] = [];
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2;
    const h = (Math.PI / n) * 0.6;
    const pt = (rad: number, aa: number): string => `${r1(x + rad * Math.cos(aa))} ${r1(y + rad * Math.sin(aa))}`;
    rays.push(`M${pt(r - 0.5, a - h)} L${pt(r + len, a)} L${pt(r - 0.5, a + h)}`);
  }
  const out: Piece[] = [P(circ(x, y, r)), P(rays.join(' '))];
  if (face) out.push(spot(x - r * 0.35, y - r * 0.15, r * 0.1), spot(x + r * 0.35, y - r * 0.15, r * 0.1), P(`M${r1(x - r * 0.4)} ${r1(y + r * 0.22)} Q${r1(x)} ${r1(y + r * 0.62)} ${r1(x + r * 0.4)} ${r1(y + r * 0.22)}`, 0.9));
  return out;
}

/** A tree fern / palm: trunk with rings, a round bulb on top and a crown of drooping fronds. Returns the trunk shape and the pieces. */
export function palm(x: number, y: number, h: number, lean: number, w0 = 16, w1 = 11, flen = 58, fronds = [-122, -78, -36, 36, 78, 122], lmax = 14): { trunk: string; pieces: Piece[]; fr: string } {
  const tx = x + lean, ty = y - h;
  const bulb = ell(tx, ty - 1, w1 * 0.75, w1 * 0.62);
  const tr = hide(trunk(x, y, h, w0, w1, lean), [bulb]);
  const fr = fronds.map((a, k) => fern(tx, ty - 2, a, flen * (k % 2 ? 0.86 : 1), Math.sign(a || 1) * 70, lmax, 8.5, 0.26)).join(' ');
  return { trunk: trunk(x, y, h, w0, w1, lean), pieces: [P(tr), P(bulb), P(trunkRings(x, y, h, w0, w1, lean, Math.max(2, Math.floor(h / 20))), 0.8)], fr: hide(fr, [bulb]) };
}

/** A volcano: body (closed, base on baseY), the crater (an ellipse on top) and a lava stream down the front. */
export function volcano(cx: number, baseY: number, topY: number, hw: number, cw: number): { body: string; crater: string; lava: string; rim: string } {
  const ch = cw * 0.3;
  const body = `M${r1(cx - hw)} ${r1(baseY)} C${r1(cx - hw * 0.55)} ${r1(baseY - (baseY - topY) * 0.15)} ${r1(cx - cw * 1.5)} ${r1(topY + (baseY - topY) * 0.3)} ${r1(cx - cw)} ${r1(topY)} A${r1(cw)} ${r1(ch)} 0 0 1 ${r1(cx + cw)} ${r1(topY)} C${r1(cx + cw * 1.5)} ${r1(topY + (baseY - topY) * 0.3)} ${r1(cx + hw * 0.55)} ${r1(baseY - (baseY - topY) * 0.15)} ${r1(cx + hw)} ${r1(baseY)} Z`;
  const crater = ellipsePath(cx, topY, cw, ch);
  const h = baseY - topY;
  const lava = `M${r1(cx - cw * 0.5)} ${r1(topY + ch * 0.9)} Q${r1(cx - cw * 0.9)} ${r1(topY + h * 0.3)} ${r1(cx - cw * 0.3)} ${r1(topY + h * 0.45)} Q${r1(cx - cw * 0.1)} ${r1(topY + h * 0.62)} ${r1(cx + cw * 0.5)} ${r1(topY + h * 0.7)} Q${r1(cx + cw * 0.9)} ${r1(topY + h * 0.5)} ${r1(cx + cw * 0.5)} ${r1(topY + h * 0.32)} Q${r1(cx + cw * 0.4)} ${r1(topY + h * 0.15)} ${r1(cx + cw * 0.5)} ${r1(topY + ch * 0.9)}Z`;
  return { body, crater, lava, rim: '' };
}
/** A column of smoke puffs rising from (x,y): n puffs getting bigger and drifting by `drift`. */
export function smoke(x: number, y: number, n: number, r0: number, drift: number): string[] {
  const out: string[] = [];
  for (let k = 0; k < n; k++) { const r = r0 * (1 + k * 0.35); out.push(scal(x + drift * k * k * 0.5 + rr(-2, 2), y - k * r0 * 1.5, r, r * 0.85, 7, rr(0, 50))); }
  return out;
}
/** A bush: bumpy shape with leaves inside. */
export function bushP(cx: number, cy: number, rx: number, ry: number, n = 8, leaf = 9): Piece[] {
  const d = scal(cx, cy, rx, ry, n);
  return [P(d), leaves(d, { x: cx - rx, y: cy - ry, w: rx * 2, h: ry * 2 }, leaf, 0.6)];
}

/** The ground under a line: everything below it (closed), to hide what lies behind a hill. */
export const below = (line: string): string => `${line} L420 440 L-20 440 Z`;
/** A mountain: two slopes (open, base below baseY) and a snow cap line; the cap is cut by the slopes. */
export function mountain(cx: number, baseY: number, peakY: number, hw: number, lean = 0): { slopes: string; shape: string; snow: string } {
  const h = baseY - peakY;
  const px = cx + lean;
  const left = `M${r1(cx - hw)} ${r1(baseY)} C${r1(cx - hw * 0.55)} ${r1(baseY - h * 0.06)} ${r1(px - hw * 0.3)} ${r1(peakY + h * 0.4)} ${r1(px)} ${r1(peakY)}`;
  const right = `C${r1(px + hw * 0.3)} ${r1(peakY + h * 0.4)} ${r1(cx + hw * 0.55)} ${r1(baseY - h * 0.06)} ${r1(cx + hw)} ${r1(baseY)}`;
  const shape = `${left} ${right} Z`;
  const y0 = peakY + h * 0.27;
  const zig = `M${r1(px - hw * 0.5)} ${r1(y0 + 4)} L${r1(px - hw * 0.28)} ${r1(y0 - 4)} L${r1(px - hw * 0.12)} ${r1(y0 + 7)} L${r1(px + hw * 0.04)} ${r1(y0 - 3)} L${r1(px + hw * 0.2)} ${r1(y0 + 8)} L${r1(px + hw * 0.34)} ${r1(y0 - 2)} L${r1(px + hw * 0.5)} ${r1(y0 + 6)}`;
  return { slopes: `${left} ${right}`, shape, snow: zig };
}
/** Little birds far away. */
export const birdV = (x: number, y: number, s = 1): string => place('M-10 0 Q-5 -7 0 0 Q5 -7 10 0', x, y, s);

/** A point on the upper (or lower) edge of a closed shape at x, with the angle of the edge there (degrees; 0 = flat to the right). */
export function edgeAt(shape: string, x: number, top = true): { x: number; y: number; ang: number } {
  const poly = flatten(shape, 0.6)[0].pts;
  const yAt = (xx: number): number => {
    let best = top ? 1e9 : -1e9;
    for (const q of poly) if (Math.abs(q[0] - xx) < 0.7) best = top ? Math.min(best, q[1]) : Math.max(best, q[1]);
    return best;
  };
  const y = yAt(x), ya = yAt(x - 5), yb = yAt(x + 5);
  return { x, y, ang: (Math.atan2(yb - ya, 10) * 180) / Math.PI };
}
/** A column leg (closed) from y0 to the ground y1 with a flared foot, centred on x. */
export function column(x: number, y0: number, y1: number, w: number, foot = 9): string {
  const m = (y0 + y1) / 2;
  return smooth([[x - w / 2, y0], [x + w / 2, y0], [x + w / 2 + 1, m], [x + w / 2 + 3, y1 - 8], [x + w / 2 + foot, y1 - 2], [x + w / 2 + foot - 1, y1], [x - w / 2 - foot, y1], [x - w / 2 - foot - 1, y1 - 2], [x - w / 2 - 3, y1 - 8], [x - w / 2 - 1, m]], true, 0.5);
}
/** Three toe arcs on a foot (standing on y1, left edge x0). */
export const toes = (x0: number, y1: number, n = 3, wd = 8): string => Array.from({ length: n }, (_, k) => `M${r1(x0 + k * wd)} ${r1(y1)} Q${r1(x0 + k * wd + wd / 2)} ${r1(y1 - wd * 0.9)} ${r1(x0 + (k + 1) * wd)} ${r1(y1)}`).join(' ');

// ---------------------------------------------------------------- scene 1: two roaring T-rexes
function sceneRexes(): Lesson {
  reseed(11);
  const A = rex(38, -12, 0);
  const B = rex(34, -2, 1);
  const tA = (d: string): string => place(d, 4, 170, 0.58);
  const tB = (d: string): string => place(d, 396, 180, 0.54, 0, true);
  const pA = (p: Piece): Piece => placeP(p, 4, 170, 0.58);
  const pB = (p: Piece): Piece => placeP(p, 396, 180, 0.54, 0, true);
  const fronts = [...A.body.map(tA), ...B.body.map(tB)];
  const steps: Piece[][] = [];
  A.steps.forEach((st) => steps.push(st.map(pA)));
  const merged: number[][] = [[0, 1, 2], [3, 4], [5, 6, 7, 8], [9], [10, 11], [12, 13]];
  merged.forEach((m) => steps.push(m.flatMap((k) => B.steps[k]?.map(pB) ?? [])));
  // sky
  steps.push([P(cloud(92, 78, 0.7, 0)), P(cloudCurl(92, 78, 0.7)), P(cloud(290, 104, 0.6, 1, true)), P(cloudCurl(290, 104, 0.6, true))], [P(cloud(200, 50, 0.5, 2)), ...sun(352, 40, 20, 14, 13)]);
  // hills and mountains
  const far = hillLine([[-10, 268], [50, 240], [110, 256], [170, 232], [240, 252], [300, 230], [360, 248], [410, 234]]);
  const mid = hillLine([[-10, 314], [70, 290], [150, 306], [225, 294], [300, 308], [370, 288], [410, 302]]);
  const p1 = palm(32, 292, 104, -4, 15, 11, 52);
  const p2 = palm(364, 290, 118, 6, 16, 11, 54, [-122, -78, -36, 36, 78, 122]);
  const p3 = palm(206, 298, 150, -8, 13, 10, 48, [-120, -70, -20, 30, 80, 125]);
  const trunks = [p1.trunk, p2.trunk, p3.trunk];
  const bg = [...fronts, ...trunks];
  const m1 = mountain(80, 280, 108, 110, 10);
  const m2 = mountain(318, 270, 128, 100, -6);
  const farR = below(far), midR = below(mid);
  steps.push([P(hide(m1.slopes, [...bg, farR])), within(hide(m1.snow, [...bg]), m1.shape), P(hide(m2.slopes, [...bg, farR, m1.shape])), within(hide(m2.snow, bg), m2.shape)]);
  steps.push([P(hide(far, [...bg, midR])), P(hide(mid, bg))]);
  steps.push([...p1.pieces.map((p) => hideP(p, fronts)), ...p2.pieces.map((p) => hideP(p, fronts))], p3.pieces.map((p) => hideP(p, fronts)));
  steps.push([hideP(P(p1.fr, 0.9), fronts), hideP(P(p2.fr, 0.9), fronts), hideP(P(p3.fr, 0.9), fronts)]);
  steps.push([P(birdV(160, 120, 1)), P(birdV(188, 100, 0.8)), P(birdV(60, 150, 0.9)), P(birdV(250, 150, 0.8))]);
  // ground and foreground
  steps.push([P(hide(hillLine([[-10, 368], [90, 362], [200, 370], [310, 360], [410, 368]]), fronts))]);
  const big1 = fern(30, 396, -32, 72, -38, 24, 9, 0.24) + ' ' + fern(52, 396, 14, 66, 36, 22, 9, 0.24) + ' ' + fern(20, 396, -70, 52, -45, 18, 9, 0.24);
  const big2 = fern(370, 396, 32, 72, 38, 24, 9, 0.24) + ' ' + fern(348, 396, -14, 66, -36, 22, 9, 0.24) + ' ' + fern(382, 396, 70, 52, 45, 18, 9, 0.24);
  steps.push([P(big1), P(big2)]);
  steps.push([P(rock(130, 386, 18, 9)), P(rock(276, 388, 20, 10)), P(rock(158, 394, 9, 5)), P(tuft(184, 390)), P(tuft(234, 392, 1, true)), P(tuft(104, 394, 0.8)), P(tuft(300, 396, 0.8, true))]);
  steps.push([...bushP(226, 346, 26, 14, 8, 9).map((p) => hideP(p, fronts)), P(fern(170, 364, -20, 40, -36, 15, 8, 0.24)), P(fern(280, 364, 20, 40, 36, 15, 8, 0.24)), P(rock(196, 366, 9, 5)), P(rock(258, 368, 8, 4.5)), ...daisy(120, 372, 8, 6, 10, 392, 3), ...daisy(300, 374, 8, 6, 30, 394, -3), ...daisy(236, 380, 7, 6, 0, 398, 2)].map((p) => hideP(p, fronts)));
  return { id: 'dino-rexes', af: 'Twee brullende T-rexe', en: 'Two roaring T-rexes', level: 4, size: 400, steps };
}

// ---------------------------------------------------------------- scene 2: stegosaurus and the volcano
const STEGO_TORSO = smooth([[30, 288], [66, 274], [104, 258], [140, 226], [180, 206], [226, 203], [268, 214], [300, 236], [322, 256], [340, 268], [336, 296], [318, 306], [296, 316], [260, 324], [210, 330], [160, 330], [118, 320], [86, 300], [56, 296]], true, 0.5);
const STEGO_HEAD = smooth([[316, 262], [344, 256], [368, 266], [380, 284], [368, 300], [338, 304], [318, 294]], true, 0.5);
const PLATE = 'M-8.5 4 Q-13 -12 -4 -26 Q0 -31 4 -26 Q13 -12 8.5 4 Z';
const SPIKE = 'M-5 4 Q-4 -10 0 -26 Q4 -10 5 4 Z';

function sceneStego(): Lesson {
  reseed(23);
  const cols: Array<[number, number, number, number]> = [[184, 300, 370, 40], [246, 308, 370, 36], [150, 300, 373, 44], [285, 308, 373, 40]];
  const legs = cols.map(([x, y0, y1, w]) => column(x, y0, y1, w));
  const parts = [...legs, STEGO_TORSO, STEGO_HEAD];
  const vis = stack(parts);
  const sx = [96, 122, 148, 174, 200, 226, 252, 278];
  const ss = [0.85, 1.15, 1.45, 1.7, 1.7, 1.5, 1.2, 0.92];
  const plates = sx.map((x, k) => { const e = edgeAt(STEGO_TORSO, x, true); return { d: place(PLATE, e.x, e.y + 3, ss[k], e.ang * 0.6), s: ss[k], x: e.x, y: e.y, a: e.ang * 0.6 }; });
  const platesV = plates.map((p) => hide(p.d, [STEGO_TORSO]));
  const veins = plates.map((p) => place('M0 4 L0 -22 M-4 -4 Q-6 -14 -2 -21 M4 -4 Q6 -14 2 -21', p.x, p.y + 3, p.s, p.a));
  const spikeTop = [[50, 0.8, -20], [68, 0.95, -12]].map(([x, s2, r]) => { const e = edgeAt(STEGO_TORSO, x, true); return place(SPIKE, e.x, e.y + 3, s2, r); });
  const spikeBot = [[48, 0.7, 200], [66, 0.85, 192]].map(([x, s2, r]) => { const e = edgeAt(STEGO_TORSO, x, false); return place(SPIKE, e.x, e.y - 3, s2, r); });
  const spikes = [...spikeTop, ...spikeBot].map((d) => hide(d, [STEGO_TORSO]));
  const bellyCurve = smooth([[340, 302], [296, 304], [262, 308], [212, 314], [160, 314], [118, 304], [92, 292], [54, 298]], false, 0.5);
  const belly = cut(STEGO_TORSO, bellyCurve, [200, 326]);
  const spots = [[150, 250, 9, 7], [196, 230, 11, 8], [240, 236, 9, 7], [282, 256, 7, 6], [118, 274, 7, 5], [222, 268, 8, 6], [172, 276, 7, 5], [262, 284, 6, 5]].map(([x, y, rx, ry]) => ell(x, y, rx, ry, rr(-30, 30)));
  const eyeP = eye(352, 274, 7.5, 0.5, 0);
  const toePieces = cols.map(([x, , y1, w], i) => hide(toes(x - w / 2 - 7, y1, 3, (w + 14 - 4) / 3), parts.slice(i + 1)));
  const fronts0 = [...parts, ...plates.map((p) => p.d), ...[...spikeTop, ...spikeBot]];
  const bellyP = hideP(hatch(belly, { x: 40, y: 290, w: 310, h: 50 }, 82, 8, 0.6), [STEGO_HEAD]);
  const backDots = hideP(dots(STEGO_TORSO, { x: 30, y: 200, w: 320, h: 110 }, 16, 1.2), [belly, STEGO_HEAD, ...spots]);
  const vol = volcano(306, 276, 100, 128, 30);
  const far = hillLine([[-10, 270], [60, 252], [130, 268], [200, 262], [250, 276], [350, 270], [410, 262]]);
  const mid = hillLine([[-10, 304], [90, 288], [170, 296], [300, 286], [410, 300]]);
  const farR = below(far), midR = below(mid);
  const volRocks = [rock(262, 180, 10, 6, -20), rock(350, 200, 12, 7, 15), rock(250, 232, 13, 7, 10), rock(366, 246, 12, 6, -10), rock(330, 150, 8, 5, 5), rock(290, 244, 9, 5, 0)].map((d) => d);
  const puffs = smoke(306, 92, 4, 9, -8);
  const lavaDots = [[286, 150], [318, 168], [300, 188]];
  void lavaDots;
  const old: Piece[][] = [
    [P(vis[4])], [P(vis[0]), P(vis[1]), P(vis[2]), P(vis[3])], [P(vis[5])],
    [...eyeP, P('M358 293 Q368 299 377 289', 0.9), spot(374, 276, 1.8), P(circ(340, 290, 5.5), 0.8)],
    [...platesV.slice(0, 4).map((d) => P(d))], [...platesV.slice(4).map((d) => P(d))], [...spikes.map((d) => P(d))],
    [P(toePieces.join(' '))],
    [within(bellyCurve, STEGO_TORSO), bellyP], [...spots.map((d) => ({ d, clip: STEGO_TORSO }))], [backDots],
    [...veins.map((d, k) => hideP(P(d, 0.7), [STEGO_TORSO]))],
  ];
  const T = (d: string): string => place(d, 0, -26);
  const steps: Piece[][] = old.map((st) => st.map((p) => placeP(p, 0, -26)));
  const fronts = fronts0.map(T);
  steps.push([P(hide(vol.body, [...fronts, farR])), P(hide(vol.crater, fronts)), P(hide(vol.lava, fronts)), ...volRocks.map((d) => hideP(P(d), [...fronts, vol.lava, farR]))], stack(puffs).map((d) => P(d)));
  steps.push([P(hide(far, [...fronts, vol.body, midR])), P(hide(mid, fronts))]);
  steps.push([P(cloud(120, 62, 0.7, 0)), P(cloudCurl(120, 62, 0.7)), P(cloud(60, 128, 0.5, 2, true)), ...sun(50, 44, 18, 12, 11)]);
  steps.push([P(hide(hillLine([[-10, 374], [100, 366], [210, 374], [320, 364], [410, 372]]), fronts))]);
  const fl = fern(26, 398, -30, 76, -38, 26, 9, 0.24) + ' ' + fern(50, 398, 16, 68, 36, 22, 9, 0.24) + ' ' + fern(14, 398, -72, 52, -45, 18, 9, 0.24);
  const fr = fern(376, 398, 30, 76, 38, 26, 9, 0.24) + ' ' + fern(352, 398, -16, 66, -36, 22, 9, 0.24) + ' ' + fern(388, 398, 72, 52, 45, 18, 9, 0.24);
  steps.push([P(fl), P(fr)]);
  const bgFerns = fern(20, 346, -20, 60, -40, 20, 9, 0.24) + ' ' + fern(392, 350, 20, 58, 40, 20, 9, 0.24);
  steps.push([hideP(P(bgFerns, 0.9), fronts), P(rock(110, 388, 16, 8)), P(rock(262, 388, 18, 9)), P(rock(134, 394, 8, 4.5)), P(tuft(190, 390)), P(tuft(310, 392, 1, true))]);
  steps.push([...flower(220, 386, 9, 5, 15), ...flower(82, 382, 7, 5, 40), ...flower(334, 384, 8, 6, 0)]);
  return { id: 'dino-stego', af: 'Stegosourus en die vulkaan', en: 'Stegosaurus and the volcano', level: 4, size: 400, steps };
}

// ---------------------------------------------------------------- scene 3: triceratops family
const TRI_TORSO = smooth([[-120, -62], [-92, -80], [-60, -116], [-10, -132], [40, -128], [68, -110], [80, -78], [72, -48], [34, -30], [-20, -28], [-64, -36], [-96, -54]], true, 0.5);
const DY = -14;
const TRI_HEAD = place(smooth([[66, -92], [88, -108], [116, -104], [138, -90], [152, -68], [146, -54], [122, -44], [92, -46], [70, -58], [60, -76]], true, 0.5), 0, DY);
const TRI_FRILL = place(scal(60, -118, 42, 46, 10, -14), 0, DY);
const TRI_HORN_N = place('M86 -98 Q124 -104 154 -146 Q138 -96 118 -86 Z', 0, DY);
const TRI_HORN_F = place('M70 -106 Q100 -120 126 -152 Q114 -108 96 -98 Z', 0, DY);
const TRI_HORN_NOSE = place('M124 -92 Q142 -96 152 -116 Q154 -92 148 -76 Z', 0, DY);

/** A triceratops in its own space (facing right, feet on y = 0). */
function tri(): Dino {
  const legs = [column(70, -48, 0, 26, 5), column(-22, -48, 0, 28, 5), column(46, -50, 0, 30, 5), column(-48, -50, 0, 34, 5)];
  const parts = [...legs, TRI_TORSO, TRI_FRILL, TRI_HORN_F, TRI_HORN_N, TRI_HORN_NOSE, TRI_HEAD];
  const v = stack(parts);
  const hd = (p: Piece): Piece => placeP(p, 0, DY);
  const eyeP = eye(110, -80, 8.5, 0.5, 0.1).map(hd);
  const toeP = [[70, 26], [-22, 28], [46, 30], [-48, 34]].map(([x, w], i) => hide(toes(x - w / 2 - 3, 0, 3, (w + 6 - 2) / 3), parts.slice(i + 1))).join(' ');
  const bellyCurve = smooth([[84, -60], [50, -50], [0, -48], [-40, -50], [-76, -54], [-110, -50]], false, 0.5);
  const belly = cut(TRI_TORSO, bellyCurve, [20, -32]);
  const bellyL = hatch(belly, { x: -110, y: -70, w: 200, h: 50 }, 80, 8, 0.6);
  const spots = [[-84, -76, 7, 6], [-58, -100, 8, 6], [-30, -112, 9, 7], [0, -114, 9, 7], [30, -108, 8, 6], [-60, -74, 7, 6], [-26, -82, 8, 6], [8, -80, 7, 6], [-100, -62, 4, 3.5]].map(([x, y, rx, ry]) => ell(x, y, rx, ry, rr(-25, 25)));
  const frillRing = ell(58, -120 + DY, 27, 31, -14);
  const spokes: string[] = [];
  for (let k = 0; k < 9; k++) { const a = ((-165 + k * 16) * Math.PI) / 180; spokes.push(`M${r1(54 + 6 * Math.cos(a))} ${r1(-100 + DY + 6 * Math.sin(a))} L${r1(54 + 70 * Math.cos(a))} ${r1(-100 + DY + 70 * Math.sin(a))}`); }
  const frillL = hideP({ d: spokes.join(' '), clip: TRI_FRILL, w: 0.7 }, [TRI_HEAD, TRI_TORSO]);
  const hideFrill = (p: Piece): Piece => hideP(p, [TRI_FRILL, TRI_HEAD]);
  const frillIn = hideP({ d: frillRing, clip: TRI_FRILL, w: 0.8 }, [TRI_HEAD, TRI_TORSO, TRI_HORN_F]);
  const steps: Piece[][] = [
    [P(v[4]), P(v[0]), P(v[1]), P(v[2]), P(v[3])],
    [P(v[5])], [P(v[6]), P(v[7]), P(v[8])], [P(v[9])],
    [...eyeP, hd(P('M100 -53 Q124 -46 145 -58', 0.9)), hd(spot(143, -72, 2)), hd(P(circ(94, -62, 5), 0.8))],
    [P(toeP)], [within(bellyCurve, TRI_TORSO), bellyL],
    [...spots.map((d) => hideFrill({ d, clip: TRI_TORSO }))], [frillL, frillIn],
  ];
  return { steps, body: parts };
}

/** A round-topped tree with a branched trunk and leaf clusters. */
export function tree(x: number, y: number, h: number, r: number): { pieces: Piece[]; shapes: string[]; crown: string } {
  const tw = Math.max(10, r * 0.28);
  const tr = trunk(x, y, h, tw, tw * 0.7, 0);
  const crown = scal(x, y - h - r * 0.5, r, r * 0.85, 9);
  const trH = hide(tr, [crown]);
  const br = `M${r1(x)} ${r1(y - h * 0.6)} Q${r1(x - r * 0.3)} ${r1(y - h - 4)} ${r1(x - r * 0.55)} ${r1(y - h - r * 0.5)} M${r1(x)} ${r1(y - h * 0.5)} Q${r1(x + r * 0.3)} ${r1(y - h - 2)} ${r1(x + r * 0.5)} ${r1(y - h - r * 0.4)} M${r1(x)} ${r1(y - h * 0.75)} L${r1(x)} ${r1(y - h - r * 0.9)}`;
  const lv = leaves(crown, { x: x - r, y: y - h - r * 1.4, w: r * 2, h: r * 1.7 }, 10, 0.6);
  return { pieces: [P(trH), P(crown), hideP(P(br, 0.8), [trH]), hideP(lv, [])], shapes: [tr, crown], crown };
}

function sceneTricera(): Lesson {
  reseed(31);
  const M = tri();
  const Bb = tri();
  const tM = (d: string): string => place(d, 128, 336, 1);
  const pM = (p: Piece): Piece => placeP(p, 128, 336, 1);
  const tBb = (d: string): string => place(d, 196, 388, 0.48);
  const pBb = (p: Piece): Piece => placeP(p, 196, 388, 0.48);
  const nestX = 340, nestY = 326;
  const bowl = place('M-52 -6 C-56 16 -30 30 0 30 C30 30 56 16 52 -6 A52 9 0 0 1 -52 -6 Z', nestX, nestY);
  const backRim = place('M-52 -6 A52 9 0 0 1 52 -6', nestX, nestY);
  const eggs = [egg(nestX - 22, nestY - 16, 25, 33, -10), egg(nestX + 4, nestY - 22, 26, 34, 4), egg(nestX + 28, nestY - 14, 24, 31, 14)];
  const frontM = M.body.map(tM);
  const frontB = Bb.body.map(tBb);
  const fronts = [...frontM, ...frontB];
  const nestHidden = [bowl, ...frontB];
  const steps: Piece[][] = [];
  M.steps.forEach((st) => steps.push(st.map((p) => (p.dot ? pM(p) : hideP(pM(p), frontB)))));
  // nest and eggs
  steps.push([hideP(P(bowl), frontB), hideP(P(backRim), [...frontB, ...eggs])]);
  steps.push(eggs.map((d) => hideP(P(d), nestHidden)));
  steps.push([hideP(hatch(bowl, { x: nestX - 56, y: nestY - 8, w: 112, h: 40 }, 35, 7, 0.6), frontB), hideP(hatch(bowl, { x: nestX - 56, y: nestY - 8, w: 112, h: 40 }, -35, 7, 0.6), frontB)]);
  steps.push([hideP({ d: `M${nestX + 12} ${nestY - 34} L${nestX + 8} ${nestY - 24} L${nestX + 14} ${nestY - 20} L${nestX + 9} ${nestY - 12}` }, nestHidden), hideP(dots(eggs[0], { x: nestX - 36, y: nestY - 34, w: 28, h: 36 }, 8, 1.2), nestHidden), hideP(hatch(eggs[2], { x: nestX + 14, y: nestY - 32, w: 30, h: 36 }, 60, 8, 0.6), nestHidden)]);
  const Bsteps: number[][] = [[0], [1, 2, 3], [4, 5, 6], [7, 8]];
  Bsteps.forEach((m) => steps.push(m.flatMap((k) => Bb.steps[k].map(pBb))));
  // sky
  steps.push([P(cloud(86, 70, 0.7, 2)), P(cloudCurl(86, 70, 0.7)), P(cloud(250, 90, 0.55, 1, true)), ...sun(346, 48, 20, 14, 13)]);
  // hills and trees
  const far = hillLine([[-10, 262], [60, 238], [140, 256], [220, 236], [300, 258], [360, 240], [410, 252]]);
  const mid = hillLine([[-10, 306], [80, 288], [180, 300], [270, 290], [350, 304], [410, 292]]);
  const m1 = mountain(70, 270, 126, 100, 8), m2 = mountain(320, 268, 142, 96, -6);
  const t1 = tree(40, 270, 36, 34);
  const t2 = tree(380, 264, 46, 30);
  const bg = [...fronts, bowl, ...eggs];
  steps.push([P(hide(m1.slopes, [...bg, below(far)])), within(hide(m1.snow, bg), m1.shape), P(hide(m2.slopes, [...bg, below(far), m1.shape])), within(hide(m2.snow, bg), m2.shape)]);
  steps.push([P(hide(far, [...bg, below(mid), ...t1.shapes, ...t2.shapes])), P(hide(mid, [...bg, ...t1.shapes, ...t2.shapes]))]);
  steps.push(t1.pieces.map((p) => hideP(p, bg)), t2.pieces.map((p) => hideP(p, bg)));
  steps.push([P(birdV(180, 40, 1)), P(birdV(210, 56, 0.8)), P(birdV(150, 100, 0.7))]);
  steps.push([P(hide(hillLine([[-10, 372], [100, 364], [210, 374], [320, 366], [410, 372]]), fronts))]);
  const fl = fern(24, 398, -28, 70, -38, 24, 9, 0.24) + ' ' + fern(48, 398, 18, 62, 36, 20, 9, 0.24);
  const fr = fern(374, 398, 24, 60, 40, 20, 9, 0.24) + ' ' + fern(352, 398, -20, 52, -36, 18, 9, 0.24);
  steps.push([P(fl), hideP(P(fr), fronts)]);
  steps.push([P(rock(110, 388, 16, 8)), P(rock(132, 394, 8, 4.5)), P(tuft(80, 388)), P(tuft(300, 392, 1, true)), ...flower(318, 384, 8, 5, 20), ...flower(274, 392, 6, 5, 40)].map((p) => hideP(p, fronts)));
  return { id: 'dino-tricera', af: 'Driehoringdinosourus-gesin', en: 'Triceratops family', level: 4, size: 400, steps };
}

// ---------------------------------------------------------------- scene 4: pterodactyls over a volcano and the sea
const PT_BODY = smooth([[-38, 0], [-26, -14], [0, -19], [26, -15], [40, -6], [40, 8], [24, 17], [0, 19], [-26, 14]], true, 0.5);
const PT_TAIL = 'M-30 -5 L-58 -7 L-76 -14 L-70 0 L-76 14 L-58 7 L-30 5 Z';
const PT_HEAD0 = smooth([[34, -12], [42, -36], [62, -48], [84, -42], [98, -31], [138, -23], [141, -17], [98, -13], [84, -7], [60, -3], [44, -3]], true, 0.5);
const PT_CREST0 = 'M60 -46 Q44 -72 4 -86 Q34 -58 42 -32 Z';
const PT_HEAD = place(PT_HEAD0, -9, 11);
const PT_CREST = place(PT_CREST0, -9, 11);
const WING_BONES = 'M4 -16 L-62 -80 M2 -14 L-72 -44 M2 -12 L-54 -12';
const WING_UP = `M8 -14 C4 -52 -14 -92 -40 -120 A28 28 0 0 1 -62 -80 A26 26 0 0 1 -72 -44 A26 26 0 0 1 -54 -12 L-30 -8 Z`;
const flipV = (d: string, sc = 1, dx = 0): string => place(d, dx, 0, sc, 180, true);

/** A pterodactyl seen from above: body, head with crest, two wings (the lower one a little smaller). */
function ptero(): Dino {
  const wUp = WING_UP;
  const wDn = flipV(WING_UP, 0.9, 4);
  const parts = [PT_TAIL, wDn, wUp, PT_BODY, PT_CREST, PT_HEAD];
  const v = stack(parts);
  const sh = (p: Piece): Piece => placeP(p, -9, 11);
  const eyeP = eye(68, -27, 7.5, 0.5, 0.1).map(sh);
  const bonesUp = hideP(within(WING_BONES, WING_UP), [PT_BODY]);
  const bonesDn = hideP(within(flipV(WING_BONES, 0.9, 4), wDn), [PT_BODY]);
  const lead = P('M10 -12 C6 -50 -14 -90 -40 -118');
  const bellyCurve = 'M-76 3 Q-30 -2 20 2 Q40 3 52 4';
  const bodyScales = hideP(scales(PT_BODY, { x: -40, y: -20, w: 90, h: 40 }, 5.5, 0.55), [PT_HEAD, PT_CREST]);
  const wingDots = (w: string, box: { x: number; y: number; w: number; h: number }): Piece => hideP(dots(w, box, 13, 1.2), [PT_BODY]);
  const steps: Piece[][] = [
    [P(v[3]), P(v[0])], [P(v[2]), P(v[1])], [P(v[5]), P(v[4])],
    [...eyeP, sh(P('M84 -9 Q110 -6 134 -17', 0.8)), sh(spot(128, -22, 1.6))],
    [bonesUp, bonesDn], [bodyScales], [wingDots(wUp, { x: -72, y: -120, w: 84, h: 112 }), wingDots(wDn, { x: -72, y: 8, w: 84, h: 106 })],
    [within(place('M56 -50 Q40 -64 14 -72 M52 -44 Q38 -54 20 -58', -9, 11), PT_CREST, 0.7)],
  ];
  void lead; void bellyCurve;
  return { steps, body: parts };
}

// ---------------------------------------------------------------- scene 5: the friendly dragon
const HY = 18; // the head sits this much lower on the body
const DR_BODY = smooth([[-40, -34], [-52, -70], [-56, -112], [-40, -150], [-10, -172], [24, -176], [48, -156], [58, -120], [56, -80], [46, -44], [20, -22], [-14, -20]], true, 0.5);
const DR_TAIL = smooth([[-36, -72], [-70, -62], [-104, -52], [-134, -34], [-148, -14], [-140, 2], [-120, -8], [-96, -22], [-66, -32], [-36, -34]], true, 0.5);
const DR_SPADE = 'M-142 -8 Q-150 -26 -172 -24 Q-162 -12 -176 -2 Q-156 6 -142 6 Z';
const DR_HEAD = place(smooth([[28, -230], [58, -252], [92, -244], [112, -226], [124, -206], [120, -188], [98, -180], [66, -176], [40, -186], [26, -208]], true, 0.5), 0, HY);
const DR_FOOT_A = smooth([[-8, -52], [38, -54], [58, -32], [72, -14], [70, 0], [-4, 0], [-18, -10], [-20, -34]], true, 0.5);
const DR_ARM = smooth([[40, -138], [62, -130], [80, -112], [86, -98], [74, -94], [58, -108], [42, -112]], true, 0.5);
const DR_HORN_A = place('M42 -240 Q36 -266 58 -282 Q60 -258 64 -244 Z', 0, HY);
const DR_HORN_B = place('M84 -248 Q86 -272 108 -284 Q102 -262 100 -240 Z', 0, HY);
const DR_FIN = place('M32 -218 Q8 -240 -2 -216 Q16 -214 30 -200 Z', 0, HY);
/** a big wing from its shoulder (0,0): arm, wrist and fingers with scalloped membrane */
const DR_WING = 'M0 0 L-52 -120 L-158 -196 A56 56 0 0 1 -130 -122 A52 52 0 0 1 -100 -60 A48 48 0 0 1 -58 -20 Z';
const DR_WING_BONES = 'M-52 -120 L-130 -122 M-52 -120 L-100 -60 M-52 -120 L-58 -20';
const claw = (x: number, y: number, a: number, k = 1): string => place('M0 -3.2 Q9 -3 13 3 Q6 2 0 3.2Z', x, y, k, a);

function dragon(): Dino {
  const wingN = place(DR_WING, -22, -142);
  const wingF = place(DR_WING, 28, -146, 1, 0, true);
  const footB = place(DR_FOOT_A, -52, 0, 0.92);
  const parts = [wingF, wingN, DR_TAIL, DR_SPADE, footB, DR_BODY, DR_FOOT_A, DR_ARM, DR_FIN, DR_HORN_A, DR_HORN_B, DR_HEAD];
  const v = stack(parts);
  const hd = (p: Piece): Piece => placeP(p, 0, HY);
  const eyeP = eye(84, -214, 11, 0.5, 0.15).map(hd);
  const bellyCurve = smooth([[44, -178], [22, -146], [16, -100], [24, -58], [40, -16]], false, 0.6);
  const belly = cut(DR_BODY, bellyCurve, [50, -100]);
  const gem = 'M88 -110 L100 -96 L88 -80 L76 -96 Z';
  const gemL = 'M76 -96 L100 -96 M88 -110 L84 -96 L88 -80 M88 -110 L92 -96 L88 -80';
  const front = [DR_ARM, DR_HEAD, DR_FOOT_A];
  const bodyScales = hideP(scales(DR_BODY, { x: -60, y: -180, w: 124, h: 160 }, 7.5, 0.6), [belly, ...front]);
  const bellyL = hideP(hatch(belly, { x: 10, y: -180, w: 60, h: 170 }, 2, 8, 0.6), front);
  const tailScales = hideP(scales(DR_TAIL, { x: -150, y: -80, w: 120, h: 90 }, 6.5, 0.6), [DR_BODY, DR_SPADE]);
  const wingL = (w: string, box: { x: number; y: number; w: number; h: number }, fr: string[]): Piece[] => [hideP(hatch(w, box, 50, 11, 0.5), fr), hideP(hatch(w, box, -50, 11, 0.5), fr)];
  const wingBonesN = hideP(within(place(DR_WING_BONES, -22, -142), wingN), [DR_BODY]);
  const wingBonesF = hideP(within(place(DR_WING_BONES, 28, -146, 1, 0, true), wingF), [DR_BODY, DR_HEAD, wingN, DR_HORN_B, DR_HORN_A]);
  const spikes = [[-54, -104, -30, 0.8], [-46, -134, -22, 0.9], [-28, -158, -10, 0.95]].map(([x, y, r, k]) => hide(place('M-7 4 Q-6 -10 0 -22 Q6 -10 7 4 Z', x, y, k, r), [DR_BODY]));
  const tailSpikes = [[-60, -66, -18], [-86, -58, -22], [-110, -46, -28], [-130, -32, -36]].map(([x, y, r], k) => hide(place('M-6 4 Q-5 -8 0 -18 Q5 -8 6 4 Z', x, y, 1 - k * 0.1, r), [DR_TAIL, DR_BODY]));
  const claws = [claw(70, -20, 10), claw(74, -11, 30), claw(70, -3, 50)].join(' ');
  const toeL = within('M52 -2 Q54 -14 50 -24 M34 -2 Q36 -12 33 -20', DR_FOOT_A, 0.8);
  const hOver = [DR_HEAD];
  const steps: Piece[][] = [
    [P(v[5])], [P(v[2]), P(v[3])], [P(v[11])],
    [P(v[1]), P(v[0])], [P(v[6]), P(v[4])], [P(v[7])], [P(v[8]), P(v[9]), P(v[10])],
    [...eyeP, hd(P('M70 -232 Q84 -238 98 -230', 0.9)), hd(P('M92 -184 Q110 -178 122 -194', 0.9)), hd(spot(116, -208, 2)), hd(spot(112, -198, 1.6)), hd(P(circ(98, -194, 6), 0.8))],
    [wingBonesN, wingBonesF], [P(spikes.join(' ')), P(tailSpikes.join(' '))], [P(claws), toeL],
    [hideP(within(bellyCurve, DR_BODY), [DR_FOOT_A, DR_ARM, DR_HEAD]), bellyL], [bodyScales], [tailScales],
    [...wingL(wingN, { x: -190, y: -300, w: 190, h: 220 }, [DR_BODY, DR_HEAD]), ...wingL(wingF, { x: 10, y: -300, w: 190, h: 220 }, [DR_BODY, wingN, ...hOver, DR_HORN_A, DR_HORN_B])],
    [P(gem), P(gemL, 0.7)],
  ];
  return { steps, body: parts };
}

/** A little jumping fish (closed body, tail, fin, eye). */
export function fish(x: number, y: number, s = 1, rot = 0): Piece[] {
  const body = 'M-22 0 Q-8 -14 14 -8 Q24 -4 26 0 Q24 4 14 8 Q-8 14 -22 0 Z';
  const tail = 'M-20 0 L-36 -12 Q-32 0 -36 12 Z';
  const fin = 'M-4 -10 Q0 -20 8 -9';
  return [P(place(body, x, y, s, rot)), P(place(tail, x, y, s, rot)), P(place(fin, x, y, s, rot), 0.8), spot(...(([px, py]) => [px, py] as [number, number])(rotPt(14, -2, x, y, s, rot)), 1.5 * s + 0.6), P(place('M4 -6 Q8 0 4 6 M-6 -8 Q-2 0 -6 8', x, y, s, rot), 0.6)];
}
const rotPt = (px: number, py: number, x: number, y: number, s: number, rot: number): [number, number] => {
  const c = Math.cos((rot * Math.PI) / 180), si = Math.sin((rot * Math.PI) / 180);
  return [x + (px * c - py * si) * s, y + (px * si + py * c) * s];
};

/** A gem (diamond) with facets. */
export function gem(x: number, y: number, k = 1, rot = 0): Piece[] {
  return [P(place('M0 -10 L10 -3 L0 12 L-10 -3 Z', x, y, k, rot)), P(place('M-10 -3 L10 -3 M0 -10 L-4 -3 L0 12 M0 -10 L4 -3 L0 12', x, y, k, rot), 0.7)];
}

function sceneDragon(): Lesson {
  reseed(53);
  const D = dragon();
  const t = (d: string): string => place(d, 134, 270, 0.72);
  const q = (p: Piece): Piece => placeP(p, 134, 270, 0.72);
  const dFronts = D.body.map(t);
  // the mountain
  const mtn = hillLine([[-10, 410], [18, 366], [48, 326], [86, 292], [124, 276], [200, 272], [238, 284], [264, 310], [290, 336], [330, 350], [380, 352], [412, 350]]);
  const mtnR = below(mtn);
  // treasure (made around (330,372), then made bigger)
  const k = 1.3, ox = 330 * (1 - k) - 18, oy = 372 * (1 - k) - 36;
  const T = (d: string): string => place(d, ox, oy, k);
  const TP = (p: Piece): Piece => placeP(p, ox, oy, k);
  const mound0 = 'M190 470 C214 396 276 352 330 346 C384 350 446 396 470 470 Z';
  const mpoly = flatten(mound0, 1)[0].pts;
  const coinsIn: Array<{ x: number; y: number; r: number }> = [];
  for (let row = 0; row < 9; row++) {
    const y = 358 + row * 9.5;
    const hw = 20 + row * 15;
    for (let x = 330 - hw; x <= 330 + hw; x += 15.5) {
      const c = { x: x + rr(-3, 3), y: y + rr(-2, 2), r: rr(-30, 30) };
      if ([[-11, 0], [11, 0], [0, -9], [0, 9], [-8, -7], [8, 7], [-8, 7], [8, -7]].every(([dx, dy]) => inPoly(c.x + dx, c.y + dy, mpoly))) coinsIn.push(c);
    }
  }
  const mound = T(mound0);
  const coins = coinsIn.map((c) => T(ell(c.x, c.y, 10.5, 8.5, c.r)));
  const chestBody = T('M262 346 L262 372 L322 372 L322 346 Z');
  const chestLid = T('M258 346 Q258 318 292 318 Q326 318 326 346 Z');
  const chestBand = T('M276 346 L276 372 M308 346 L308 372');
  const chestLock = T('M287 354 L297 354 L297 364 L287 364 Z');
  const crown = T(place('M-17 0 L-20 -24 L-9 -13 L0 -28 L9 -13 L20 -24 L17 0 Z', 356, 346));
  const crownBand = T(place('M-17.5 -6 L17.5 -6', 356, 346));
  const crownBalls = [[-20, -26], [0, -30], [20, -26]].map(([x, y]) => T(circ(356 + x, 346 + y, 2.6))).join(' ');
  const gems = [gem(312, 366, 0.9, 10), gem(378, 372, 0.8, -15), gem(264, 380, 0.7, 20), gem(338, 392, 0.8, 0)].map((g) => g.map(TP));
  const gobletP = T(place('M-10 -17 L10 -17 Q10 0 0 3 Q-10 0 -10 -17 Z M-2 3 L-2 13 L-10 16 L10 16 L2 13 L2 3', 396, 360));
  const necklace: string[] = [];
  for (let n = 0; n <= 8; n++) { const u = n / 8; necklace.push(T(circ(268 + u * 70, 392 + Math.sin(u * Math.PI) * 10 - u * 6, 2.6))); }
  const gemD = gems.map((g) => g[0].d);
  const tFront = [crown, gobletP, ...gemD, ...necklace];
  const fronts = [...dFronts, mound, chestLid, chestBody];
  const steps: Piece[][] = [];
  D.steps.forEach((st) => steps.push(st.map(q)));
  // far mountains
  const m1 = mountain(40, 300, 150, 92, 6), m2 = mountain(372, 330, 196, 84, -8);
  const bgf = [...dFronts, mtnR];
  steps.push([P(hide(m1.slopes, bgf)), within(hide(m1.snow, bgf), m1.shape), P(hide(m2.slopes, [...bgf, mound, m1.shape, ...tFront, chestLid, chestBody])), within(hide(m2.snow, [...bgf, ...tFront, chestLid]), m2.shape)]);
  steps.push([P(hide(mtn, fronts))]);
  // the cave and rocks on the mountain
  const cave = 'M28 400 L28 372 Q28 340 62 340 Q96 340 96 372 L96 400 Z';
  const caveIn = 'M42 400 L42 376 Q42 356 62 356 Q82 356 82 376 L82 400 Z';
  const rocks = [rock(120, 350, 16, 9, 8), rock(170, 372, 18, 10, 0), rock(214, 344, 13, 7, 12), rock(150, 322, 10, 6, 10), rock(120, 392, 14, 7, 6), rock(214, 394, 16, 8, -6), rock(196, 316, 9, 5, 4), rock(240, 372, 13, 7, 0), rock(20, 330, 9, 5, 0)];
  steps.push([hideP(P(cave), []), hideP(P(caveIn), []), ...rocks.map((d) => hideP(P(d), [mound, cave]))]);
  steps.push([hideP({ d: 'M60 330 Q90 306 130 300 M170 336 Q190 330 206 336 M120 410 Q160 388 214 412 M230 332 Q250 350 246 356', w: 0.8 }, [mound, ...dFronts, ...rocks, cave])]);
  // treasure
  steps.push([P(chestLid), P(chestBody), within(chestBand, chestBody, 0.8), P(chestLock)]);
  steps.push([P(mound)]);
  steps.push(stack(coins).map((d) => hideP(P(d), tFront)));
  steps.push(coins.map((d, i) => { const c = coinsIn[i]; return hideP(P(T(ell(c.x, c.y, 6.2, 4.8, c.r)), 0.7), [...coins.slice(i + 1), ...tFront]); }));
  steps.push([P(crown), P(crownBand, 0.8), P(crownBalls), P(gobletP), ...gems.flat()]);
  steps.push([P(necklace.join(' '))]);
  // sky
  steps.push([...cloudSet([[60, 240, 0.5, 0], [300, 130, 0.5, 2], [236, 40, 0.42, 1]]).map((p) => hideP(p, [...dFronts, mtnR])), ...sun(362, 40, 20, 14, 12).map((p) => hideP(p, dFronts))]);
  steps.push([P(birdV(260, 96, 0.9)), P(birdV(286, 76, 0.7)), P(birdV(170, 20, 0.8))].map((p) => hideP(p, dFronts)));
  steps.push([P(tuft(16, 350, 0.8)), P(tuft(246, 298, 0.7)), P(tuft(186, 282, 0.7, true)), P(tuft(112, 294, 0.8)), ...flower(100, 286, 6, 5, 10), ...flower(228, 284, 5, 5, 30)].map((p) => hideP(p, [...dFronts, mound, cave])));
  return { id: 'dino-dragon', af: 'Die vriendelike draak en sy skat', en: 'The friendly dragon and his treasure', level: 4, size: 400, steps };
}

// ---------------------------------------------------------------- scene 6: baby dino hatching
/** A daisy on a stem with a leaf: the stem goes down from the flower to (x, y1). */
export function daisy(x: number, y: number, r: number, n: number, rot: number, y1: number, lean = 0): Piece[] {
  const [petalsP, centre] = flower(x, y, r, n, rot, 0.34);
  const stem = hide(`M${r1(x)} ${r1(y + r * 0.6)} Q${r1(x + lean)} ${r1((y + y1) / 2)} ${r1(x + lean * 0.5)} ${r1(y1)}`, [petalsP.d, centre.d]);
  const lx = x + lean * 0.55, ly = y + (y1 - y) * 0.6;
  const lf = leaf(lx, ly, lean >= 0 ? -55 : 55, r * 1.3, 0.34);
  return [petalsP, centre, P(stem, 0.9), ...lf];
}
/** A tulip on a stem. */
export function tulip(x: number, y: number, s: number, y1: number): Piece[] {
  const cup = place('M-9 0 Q-12 -14 -7 -24 L-3 -15 L0 -27 L3 -15 L7 -24 Q12 -14 9 0 Q0 6 -9 0 Z', x, y, s);
  const lines = place('M-3 -15 Q-4 -6 -2 4 M3 -15 Q4 -6 2 4', x, y, s);
  const stem = `M${r1(x)} ${r1(y + 3 * s)} L${r1(x)} ${r1(y1)}`;
  return [P(cup), { d: lines, clip: cup, w: 0.7 }, P(stem, 0.9), ...leaf(x, y1 - 4, -40, 24 * s, 0.3)];
}
/** A toadstool with dots. */
export function toadstool(x: number, y: number, s: number): Piece[] {
  const cap = place('M-15 0 Q-17 -17 0 -18 Q17 -17 15 0 Q0 4 -15 0 Z', x, y, s);
  const stem = place('M-5 2 Q-7 10 -8 14 L8 14 Q7 10 5 2 Z', x, y, s);
  return [P(hide(stem, [cap])), P(cap), spot(x - 7 * s, y - 9 * s, 2 * s), spot(x + 4 * s, y - 12 * s, 2.2 * s), spot(x + 9 * s, y - 5 * s, 1.8 * s)];
}
/** A butterfly. */
export function butterfly(x: number, y: number, s: number, rot = 0): Piece[] {
  const up = 'M0 0 C-6 -18 -28 -24 -28 -10 C-28 2 -10 6 0 0 Z';
  const lo = 'M0 2 C-4 12 -20 20 -22 10 C-22 2 -8 0 0 2 Z';
  const w = [up, lo].flatMap((d) => [place(d, x, y, s, rot), place(d, x, y, s, rot, true)]);
  return [P(w.join(' ')), P(place('M-1.5 -8 Q-2.5 0 -1.5 10 Q0 12 1.5 10 Q2.5 0 1.5 -8 Q0 -10 -1.5 -8Z M-1 -8 Q-6 -16 -10 -16 M1 -8 Q6 -16 10 -16', x, y, s, rot), 0.9)];
}

function sceneHatch(): Lesson {
  reseed(67);
  const cx = 200;
  // the egg: lower shell with a zig-zag top
  const zig: string[] = [];
  for (let k = 0; k <= 8; k++) zig.push(`L${r1(112 + k * 22)} ${k % 2 ? 308 : 278}`);
  const shell = `M112 276 ${zig.slice(1).join(' ')} C296 350 254 396 200 396 C146 396 106 350 112 276 Z`;
  const body = smooth([[148, 300], [140, 262], [158, 232], [200, 224], [242, 232], [260, 262], [252, 300], [200, 318]], true, 0.5);
  const head = smooth([[134, 206], [140, 164], [168, 142], [200, 138], [232, 142], [260, 164], [266, 206], [250, 240], [200, 252], [150, 240]], true, 0.5);
  const tail = smooth([[250, 322], [292, 316], [326, 296], [346, 268], [356, 280], [342, 316], [304, 346], [262, 352]], true, 0.5);
  const armL = ell(142, 282, 20, 13, 25), armR = ell(258, 282, 20, 13, -25);
  const cap = place('M-40 6 L-32 -6 L-24 6 L-16 -6 L-8 6 L0 -6 L8 6 L16 -6 L24 6 L32 -6 L40 6 C40 -30 22 -52 0 -52 C-22 -52 -40 -30 -40 6 Z', 172, 146, 1, -22);
  const bumps = [[200, 140, 0], [172, 146, -22], [228, 146, 22]].map(([x, y, r]) => place('M-8 4 Q-8 -10 0 -16 Q8 -10 8 4 Z', x, y, 1.1, r));
  const parts = [tail, body, shell, armL, armR, head, cap];
  const eyeL = eye(172, 204, 17, 0.4, 0.2), eyeR = eye(230, 204, 17, 0.4, 0.2);
  const belly = ell(200, 272, 28, 22);
  const fronts = parts;
  const baby: Piece[][] = [
    [P(hide(shell, [armL, armR]))],
    [P(hide(body, [shell, head, armL, armR]))],
    [P(hide(tail, [shell, body]))],
    [P(hide(head, [cap]))],
    [P(armL), P(armR), P(place('M-8 -3 Q2 -4 5 3 Q-2 2 -8 3Z M-9 6 Q0 5 4 11 Q-3 9 -9 9Z', 128, 282, 1, 25)), P(place('M-8 -3 Q2 -4 5 3 Q-2 2 -8 3Z M-9 6 Q0 5 4 11 Q-3 9 -9 9Z', 272, 282, 1, -25, true))],
    [P(cap)],
    [...eyeL, ...eyeR],
    [P('M178 232 Q200 256 222 232', 1), P('M188 242 Q200 262 212 242 Q200 248 188 242Z', 0.9), spot(190, 220, 2), spot(210, 220, 2), P(circ(150, 226, 9), 0.8), P(circ(250, 226, 9), 0.8)],
    [...bumps.map((d) => P(hide(d, [head])))],
    [hideP(P(belly), [shell, armL, armR]), hideP(hatch(belly, { x: 170, y: 250, w: 60, h: 50 }, 0, 7, 0.6), [shell, armL, armR])],
  ];
  void fronts;
  // shell pattern, spots
  const shellDots = dots(shell, { x: 100, y: 290, w: 200, h: 110 }, 24, 3.4);
  const shellBand = waves(shell, { x: 100, y: 336, w: 200, h: 4 }, 12, 8, 0.8);
  baby.push([hideP(shellDots, [armL, armR, body, tail]), hideP(shellBand, [armL, armR, body, tail])]);
  const steps: Piece[][] = baby.map((st) => st.map((p) => placeP(p, 0, -24)));
  const parts2 = parts.map((d) => place(d, 0, -24));
  // sky and background
  steps.push([...sun(66, 64, 28, 16, 17), P(cloud(212, 66, 0.8, 2)), P(cloudCurl(212, 66, 0.8)), P(cloud(336, 120, 0.55, 1, true)), P(cloudCurl(336, 120, 0.55, true)), P(cloud(100, 150, 0.5, 0))]);
  const far = hillLine([[-10, 258], [60, 232], [140, 250], [220, 236], [300, 254], [370, 234], [410, 246]]);
  const mid = hillLine([[-10, 316], [80, 292], [180, 306], [290, 290], [410, 310]]);
  const t1 = tree(44, 246, 30, 26), t2 = tree(386, 244, 36, 26);
  const hb = [...parts2, ...t1.shapes, ...t2.shapes];
  steps.push([P(hide(far, [...hb, below(mid)])), P(hide(mid, hb))]);
  steps.push(t1.pieces.map((p) => hideP(p, parts2)), t2.pieces.map((p) => hideP(p, parts2)));
  steps.push([...butterfly(112, 190, 0.8, -20), ...butterfly(296, 176, 0.7, 20)].map((p) => hideP(p, parts2)));
  // flowers round the egg
  const fl = [daisy(46, 326, 17, 8, 10, 410, 6), daisy(114, 350, 14, 7, 30, 410, -6), daisy(300, 346, 14, 7, 0, 410, 6), daisy(362, 318, 17, 8, 20, 410, -6)];
  steps.push(fl.slice(0, 2).flat().map((p) => hideP(p, parts2)), fl.slice(2).flat().map((p) => hideP(p, parts2)));
  const tl = [tulip(78, 372, 1, 410), tulip(334, 372, 1, 410), tulip(26, 384, 0.8, 412), tulip(384, 386, 0.8, 412)];
  steps.push(tl.flat().map((p) => hideP(p, parts2)));
  steps.push([...toadstool(148, 392, 0.9), ...toadstool(256, 394, 0.8)].map((p) => hideP(p, parts2)));
  steps.push([P(hide(hillLine([[-10, 378], [100, 368], [200, 380], [300, 368], [410, 376]]), parts2))]);
  steps.push([P(tuft(124, 396, 0.9)), P(tuft(282, 398, 0.9, true)), P(tuft(184, 400, 0.7)), P(tuft(10, 340, 0.8)), P(tuft(400, 340, 0.8, true)), P(rock(60, 396, 10, 5)), P(rock(346, 398, 11, 5)), ...leaf(90, 396, -30, 26), ...leaf(310, 396, 30, 26)].map((p) => hideP(p, parts2)));
  return { id: 'dino-hatch', af: 'Dinosourusbabatjie kom uit die eier', en: 'A baby dino hatches from its egg', level: 4, size: 400, steps };
}

function scenePtero(): Lesson {
  reseed(41);
  const P1 = ptero(), P2 = ptero(), P3 = ptero();
  const t1 = (d: string): string => place(d, 150, 128, 0.62, -14);
  const q1 = (p: Piece): Piece => placeP(p, 150, 128, 0.62, -14);
  const t2 = (d: string): string => place(d, 352, 78, 0.42, 12, true);
  const q2 = (p: Piece): Piece => placeP(p, 352, 78, 0.42, 12, true);
  const t3 = (d: string): string => place(d, 70, 70, 0.24, -6);
  const q3 = (p: Piece): Piece => placeP(p, 70, 70, 0.24, -6);
  const fronts = [...P1.body.map(t1), ...P2.body.map(t2), ...P3.body.map(t3)];
  const steps: Piece[][] = [];
  P1.steps.forEach((st) => steps.push(st.map(q1)));
  const m2: number[][] = [[0, 1, 2], [3, 4], [5, 6]];
  m2.forEach((m) => steps.push(m.flatMap((k) => P2.steps[k].map(q2))));
  steps.push([0, 1, 2].flatMap((k) => P3.steps[k].map(q3)));
  // sea, island, volcano
  const horizon = 252;
  const seaR = `M-20 ${horizon} L420 ${horizon} L420 440 L-20 440 Z`;
  const isle = hillLine([[100, 372], [150, 338], [200, 322], [250, 316], [320, 320], [380, 312], [420, 322]]);
  const isleR = below(isle);
  const vol = volcano(290, 350, 172, 124, 26);
  const puffs = smoke(290, 166, 4, 9, -7);
  const lavaRocks = [rock(236, 262, 9, 5, -20), rock(340, 270, 10, 6, 15), rock(262, 300, 11, 6, 8), rock(330, 300, 9, 5, -10)];
  const palms = [palm(168, 336, 46, -4, 9, 7, 30, [-120, -75, -30, 30, 75, 120], 10), palm(396, 322, 52, 4, 9, 7, 30, [-120, -75, -30, 30, 75, 120], 10)];
  const bgFront = [...fronts, isleR];
  steps.push([P(hide(vol.body, [...fronts, isleR])), P(hide(vol.crater, fronts)), P(hide(vol.lava, fronts)), ...lavaRocks.map((d) => hideP(P(d), [vol.lava, isleR]))]);
  steps.push([hideP(hatch(vol.body, { x: 322, y: 170, w: 100, h: 180 }, 72, 7, 0.5), [vol.lava, isleR, ...lavaRocks, ...fronts])]);
  steps.push(stack(puffs).map((d) => hideP(P(d), fronts)));
  steps.push([P(hide(isle, fronts))]);
  steps.push(palms.flatMap((pl) => [...pl.pieces.map((p) => hideP(p, bgFront)), hideP(P(pl.fr, 0.9), bgFront)]));
  steps.push([P(hide(`M-10 ${horizon} L410 ${horizon}`, [...fronts, vol.body, isleR])), ...sun(64, horizon, 26, 14, 15, false).map((p) => hideP(p, [seaR]))]);
  const fx = fish(68, 330, 0.9, -30);
  steps.push([...cloudSet([[92, 200, 0.5, 0], [215, 214, 0.4, 2], [330, 150, 0.5, 1]]).map((p) => hideP(p, fronts))]);
  const waveP = hideP(waves(seaR, { x: 0, y: horizon + 10, w: 400, h: 160 }, 14, 9, 0.7), [isleR, vol.body, ...fx.map((p) => p.d)]);
  steps.push([waveP]);
  steps.push(fx.map((p) => (p.dot ? p : hideP(p, []))));
  const foam = [[40, 290], [130, 276], [190, 380], [60, 380], [140, 398], [260, 392], [330, 370], [20, 262], [210, 270]].map(([x, y]) => `M${x} ${y} q5 -7 10 0 q5 -7 10 0`);
  const farIsle = hillLine([[168, horizon + 1], [196, horizon - 14], [226, horizon - 8], [250, horizon + 1]]);
  steps.push([hideP(P(farIsle), [vol.body]), hideP(P(foam.join(' '), 0.8), [isleR, vol.body, ...fx.map((p) => p.d)])]);
  const bu = bushP(318, 376, 30, 15, 8, 9);
  const peb = [rock(236, 340, 10, 5), rock(262, 352, 7, 4), rock(300, 336, 9, 4.5), rock(352, 346, 11, 5), rock(205, 362, 8, 4), rock(330, 360, 7, 4)];
  steps.push([...peb.map((d) => P(d)), ...bu, P(fern(250, 398, -24, 56, -38, 20, 9, 0.24)), P(fern(392, 398, 30, 66, 40, 22, 9, 0.24)), P(fern(372, 398, -20, 52, -36, 18, 9, 0.24)), P(rock(190, 388, 16, 8)), P(rock(216, 394, 8, 4.5)), P(tuft(150, 396)), P(tuft(280, 392, 1, true)), ...flower(232, 384, 8, 5, 20), ...flower(346, 392, 6, 5, 40)].map((p) => hideP(p, [])));
  steps.push([P(birdV(24, 150, 0.9)), P(birdV(240, 40, 0.8)), P(birdV(190, 70, 0.7))].map((p) => hideP(p, fronts)));
  return { id: 'dino-ptero', af: 'Pterodaktiele oor die see', en: 'Pterodactyls over the sea', level: 4, size: 400, steps };
}
const cloudSet = (list: Array<[number, number, number, number]>): Piece[] => list.flatMap(([x, y, s2, v], i) => [P(cloud(x, y, s2, v, i % 2 === 1)), P(cloudCurl(x, y, s2, i % 2 === 1))]);

/** Pieces of a step that look alike (same thickness, same clip) become one piece; a step that still has too many pieces is split in two. */
function pack(l: Lesson): Lesson {
  // (packed when the picture is first opened, not when the drawing code loads)
  let packed: Piece[][] | null = null;
  return { ...l, get steps() { return (packed ??= packSteps(l.steps)); } };
}
function packSteps(from: Piece[][]): Piece[][] {
  const steps: Piece[][] = [];
  for (const st of from) {
    const groups = new Map<string, Piece>();
    for (const p of st) {
      const key = `${p.w ?? 1}|${p.dot ? 1 : 0}|${p.clip ?? ''}`;
      const g = groups.get(key);
      if (g) g.d += ' ' + p.d;
      else groups.set(key, { ...p });
    }
    const list = [...groups.values()];
    for (let i = 0; i < list.length; i += 12) steps.push(list.slice(i, i + 12));
  }
  return steps;
}
export const SCENES_DINO: Lesson[] = [
  lazyLesson(['dino-rexes', 'Twee brullende T-rexe', 'Two roaring T-rexes'], 400, () => pack(sceneRexes())),
  lazyLesson(['dino-stego', 'Stegosourus en die vulkaan', 'Stegosaurus and the volcano'], 400, () => pack(sceneStego())),
  lazyLesson(['dino-tricera', 'Driehoringdinosourus-gesin', 'Triceratops family'], 400, () => pack(sceneTricera())),
  lazyLesson(['dino-ptero', 'Pterodaktiele oor die see', 'Pterodactyls over the sea'], 400, () => pack(scenePtero())),
  lazyLesson(['dino-dragon', 'Die vriendelike draak en sy skat', 'The friendly dragon and his treasure'], 400, () => pack(sceneDragon())),
  lazyLesson(['dino-hatch', 'Dinosourusbabatjie kom uit die eier', 'A baby dino hatches from its egg'], 400, () => pack(sceneHatch()))
];
