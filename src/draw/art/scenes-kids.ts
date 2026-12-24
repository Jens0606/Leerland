// @ts-nocheck -- generated-style art code: shapes are checked by the picture tests and by looking at them
// Children and pets: six big scenes (level 4, a square of 400) to learn to draw, step by step, and to colour.
// Every scene is built back to front: a shape that stands in front of others (a girl, a tree, a hill) is
// "solid" at its depth z, and the lines of everything further back stop at its outline, so that each region
// that can be coloured is a closed shape and no line runs through something in front of it.
import { ellipsePath, hatch, scales, dots, fur, waves, leaves, bricks, grid, stripes, feathers, shingles } from '../pattern';
import type { Lesson, Piece } from '../lessons';
import { lazyLesson } from './lazy';

type Pt = [number, number];
type P3 = [number, number, number?];
const R = (n: number): number => Math.round(n * 10) / 10;
const F = (n: number): string => String(R(n));

// ---------- reading, moving and flattening paths ----------

type Seg = [string, ...number[]];

/** Any path as absolute segments (M L C Q A Z only). */
function parse(d: string): Seg[] {
  const t = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g) ?? [];
  const out: Seg[] = [];
  let i = 0, x = 0, y = 0, sx = 0, sy = 0, cx = 0, cy = 0, pc = '';
  const num = (): number => Number(t[i++]);
  const isNum = (): boolean => i < t.length && !/^[a-zA-Z]$/.test(t[i]);
  while (i < t.length) {
    const c = t[i++];
    const up = c.toUpperCase();
    const rel = c !== up;
    if (up === 'Z') {
      out.push(['Z']);
      x = sx;
      y = sy;
      pc = 'Z';
      continue;
    }
    let first = true;
    do {
      const ox = rel ? x : 0;
      const oy = rel ? y : 0;
      if (up === 'M') {
        x = ox + num();
        y = oy + num();
        if (first) {
          out.push(['M', x, y]);
          sx = x;
          sy = y;
        } else out.push(['L', x, y]);
        pc = 'M';
      } else if (up === 'L') {
        x = ox + num();
        y = oy + num();
        out.push(['L', x, y]);
        pc = 'L';
      } else if (up === 'H') {
        x = ox + num();
        out.push(['L', x, y]);
        pc = 'L';
      } else if (up === 'V') {
        y = oy + num();
        out.push(['L', x, y]);
        pc = 'L';
      } else if (up === 'C') {
        const a = ox + num(), b = oy + num(), c1 = ox + num(), d1 = oy + num(), e = ox + num(), f = oy + num();
        out.push(['C', a, b, c1, d1, e, f]);
        cx = c1; cy = d1; x = e; y = f; pc = 'C';
      } else if (up === 'S') {
        const a = pc === 'C' ? 2 * x - cx : x, b = pc === 'C' ? 2 * y - cy : y;
        const c1 = ox + num(), d1 = oy + num(), e = ox + num(), f = oy + num();
        out.push(['C', a, b, c1, d1, e, f]);
        cx = c1; cy = d1; x = e; y = f; pc = 'C';
      } else if (up === 'Q') {
        const a = ox + num(), b = oy + num(), e = ox + num(), f = oy + num();
        out.push(['Q', a, b, e, f]);
        cx = a; cy = b; x = e; y = f; pc = 'Q';
      } else if (up === 'T') {
        const a = pc === 'Q' ? 2 * x - cx : x, b = pc === 'Q' ? 2 * y - cy : y;
        const e = ox + num(), f = oy + num();
        out.push(['Q', a, b, e, f]);
        cx = a; cy = b; x = e; y = f; pc = 'Q';
      } else if (up === 'A') {
        const rx = num(), ry = num(), rot = num(), la = num(), sw = num();
        x = ox + num();
        y = oy + num();
        out.push(['A', rx, ry, rot, la, sw, x, y]);
        pc = 'A';
      }
      first = false;
    } while (isNum());
  }
  return out;
}

const ser = (s: Seg[]): string => s.map(([c, ...v]) => (c === 'A' ? `A${F(v[0])} ${F(v[1])} ${F(v[2])} ${v[3]} ${v[4]} ${F(v[5])} ${F(v[6])}` : c + v.map(F).join(' '))).join('');

/** Moves a path: optional mirror (left-right), then a turn (degrees), a scale and a shift. Arcs are kept as arcs. */
export function place(d: string, x = 0, y = 0, s = 1, rot = 0, mirror = false): string {
  const a = (rot * Math.PI) / 180;
  const ca = Math.cos(a), sa = Math.sin(a);
  const m = (px: number, py: number): [number, number] => {
    const qx = (mirror ? -px : px) * s;
    const qy = py * s;
    return [x + qx * ca - qy * sa, y + qx * sa + qy * ca];
  };
  return ser(
    parse(d).map((seg): Seg => {
      const [c, ...v] = seg;
      if (c === 'Z') return seg;
      if (c === 'A') {
        const [X, Y] = m(v[5], v[6]);
        return ['A', v[0] * s, v[1] * s, (mirror ? -v[2] : v[2]) + rot, v[3], mirror ? 1 - v[4] : v[4], X, Y];
      }
      const o: number[] = [];
      for (let i = 0; i < v.length; i += 2) o.push(...m(v[i], v[i + 1]));
      return [c, ...o];
    }),
  );
}
/** The same path, mirrored round the middle of the picture. */
export const mir = (d: string, cx = 200): string => place(d, 2 * cx, 0, 1, 0, true);

function arcPts(x1: number, y1: number, rx: number, ry: number, phiDeg: number, fa: number, fs: number, x2: number, y2: number): Pt[] {
  if (rx === 0 || ry === 0 || (x1 === x2 && y1 === y2)) return [[x2, y2]];
  const phi = (phiDeg * Math.PI) / 180, cp = Math.cos(phi), sp = Math.sin(phi);
  const dx = (x1 - x2) / 2, dy = (y1 - y2) / 2;
  const x1p = cp * dx + sp * dy, y1p = -sp * dx + cp * dy;
  rx = Math.abs(rx); ry = Math.abs(ry);
  const lam = (x1p * x1p) / (rx * rx) + (y1p * y1p) / (ry * ry);
  if (lam > 1) { const s = Math.sqrt(lam); rx *= s; ry *= s; }
  const num = rx * rx * ry * ry - rx * rx * y1p * y1p - ry * ry * x1p * x1p;
  const den = rx * rx * y1p * y1p + ry * ry * x1p * x1p;
  let co = Math.sqrt(Math.max(0, num / den));
  if (fa === fs) co = -co;
  const cxp = (co * rx * y1p) / ry, cyp = (-co * ry * x1p) / rx;
  const cx = cp * cxp - sp * cyp + (x1 + x2) / 2, cy = sp * cxp + cp * cyp + (y1 + y2) / 2;
  const ang = (ux: number, uy: number, vx: number, vy: number): number => Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy);
  const th1 = ang(1, 0, (x1p - cxp) / rx, (y1p - cyp) / ry);
  let dth = ang((x1p - cxp) / rx, (y1p - cyp) / ry, (-x1p - cxp) / rx, (-y1p - cyp) / ry);
  if (!fs && dth > 0) dth -= 2 * Math.PI;
  if (fs && dth < 0) dth += 2 * Math.PI;
  const n = Math.max(6, Math.ceil((Math.abs(dth) * Math.max(rx, ry)) / 1.2));
  const out: Pt[] = [];
  for (let k = 1; k <= n; k++) {
    const th = th1 + (dth * k) / n;
    out.push([cx + rx * Math.cos(th) * cp - ry * Math.sin(th) * sp, cy + rx * Math.cos(th) * sp + ry * Math.sin(th) * cp]);
  }
  out[n - 1] = [x2, y2];
  return out;
}

/** The sub-paths of a path as polylines (a closed one ends where it began). */
function flatten(d: string): Pt[][] {
  const out: Pt[][] = [];
  let cur: Pt[] = [];
  let x = 0, y = 0, sx = 0, sy = 0;
  for (const [c, ...v] of parse(d)) {
    if (c === 'M') {
      if (cur.length > 1) out.push(cur);
      cur = [[v[0], v[1]]];
      x = sx = v[0]; y = sy = v[1];
    } else if (c === 'L' || c === 'Z') {
      const tx = c === 'Z' ? sx : v[0], ty = c === 'Z' ? sy : v[1];
      const n = Math.max(1, Math.ceil(Math.hypot(tx - x, ty - y) / 4));
      for (let k = 1; k <= n; k++) cur.push([x + ((tx - x) * k) / n, y + ((ty - y) * k) / n]);
      x = tx; y = ty;
    } else if (c === 'Q') {
      const n = Math.max(4, Math.ceil((Math.hypot(v[0] - x, v[1] - y) + Math.hypot(v[2] - v[0], v[3] - v[1])) / 1.5));
      for (let k = 1; k <= n; k++) {
        const t = k / n, u = 1 - t;
        cur.push([u * u * x + 2 * u * t * v[0] + t * t * v[2], u * u * y + 2 * u * t * v[1] + t * t * v[3]]);
      }
      x = v[2]; y = v[3];
    } else if (c === 'C') {
      const n = Math.max(5, Math.ceil((Math.hypot(v[0] - x, v[1] - y) + Math.hypot(v[2] - v[0], v[3] - v[1]) + Math.hypot(v[4] - v[2], v[5] - v[3])) / 1.5));
      for (let k = 1; k <= n; k++) {
        const t = k / n, u = 1 - t;
        cur.push([u * u * u * x + 3 * u * u * t * v[0] + 3 * u * t * t * v[2] + t * t * t * v[4], u * u * u * y + 3 * u * u * t * v[1] + 3 * u * t * t * v[3] + t * t * t * v[5]]);
      }
      x = v[4]; y = v[5];
    } else if (c === 'A') {
      cur.push(...arcPts(x, y, v[0], v[1], v[2], v[3], v[4], v[5], v[6]));
      x = v[5]; y = v[6];
    }
  }
  if (cur.length > 1) out.push(cur);
  return out;
}

// ---------- what stands in front hides what is behind ----------

interface Poly { pts: Pt[]; x0: number; y0: number; x1: number; y1: number }
const bboxOf = (pts: Pt[]): Poly => {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const [x, y] of pts) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  return { pts, x0, y0, x1, y1 };
};
function inPoly(p: Pt, q: Poly): boolean {
  if (p[0] < q.x0 || p[0] > q.x1 || p[1] < q.y0 || p[1] > q.y1) return false;
  let c = false;
  const v = q.pts;
  for (let i = 0, j = v.length - 1; i < v.length; j = i++) {
    if (v[i][1] > p[1] !== v[j][1] > p[1] && p[0] < ((v[j][0] - v[i][0]) * (p[1] - v[i][1])) / (v[j][1] - v[i][1]) + v[i][0]) c = !c;
  }
  return c;
}
const inAny = (p: Pt, polys: Poly[]): boolean => polys.some((q) => inPoly(p, q));

/** The parts of a polyline that lie outside the polygons; the cut ends lie right on the edge of the polygon. */
function cutLine(pts: Pt[], polys: Poly[]): Pt[][] {
  const out: Pt[][] = [];
  let cur: Pt[] = [];
  let last = pts[0];
  let lastIn = inAny(last, polys);
  if (!lastIn) cur.push(last);
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i];
    const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.5));
    for (let k = 1; k <= n; k++) {
      const p: Pt = [a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n];
      const pin = inAny(p, polys);
      if (pin !== lastIn) {
        let lo = last, hi = p;
        for (let it = 0; it < 7; it++) {
          const mid: Pt = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2];
          if (inAny(mid, polys) === lastIn) lo = mid; else hi = mid;
        }
        if (pin) { cur.push(lo); out.push(cur); cur = []; }
        else cur = [hi, p];
      } else if (!pin) cur.push(p);
      last = p;
      lastIn = pin;
    }
  }
  if (cur.length > 0) out.push(cur);
  return out.filter((c) => c.length > 1 && Math.hypot(c[c.length - 1][0] - c[0][0], c[c.length - 1][1] - c[0][1]) + c.length > 3);
}
const polyD = (pts: Pt[]): string => 'M' + pts.map((p) => `${F(p[0])} ${F(p[1])}`).join('L');

/** A piece without the parts that lie inside the polygons (parts it does not touch stay exactly as they were drawn). */
function hide(p: ZP, polys: Poly[]): Piece | null {
  const { z: _z, ...rest } = p;
  if (!polys.length) return rest;
  const subs = p.d.split(/(?=[Mm])/).filter((s) => s.trim());
  const kept: string[] = [];
  for (const sub of subs) {
    const fl = flatten(sub);
    if (!fl.length) continue;
    const bb = bboxOf(fl.flat());
    const near = polys.filter((q) => q.x0 <= bb.x1 && q.x1 >= bb.x0 && q.y0 <= bb.y1 && q.y1 >= bb.y0);
    if (!near.length) { kept.push(sub); continue; }
    if (p.dot) {
      const c = fl.flat();
      const mid: Pt = [c.reduce((a, q) => a + q[0], 0) / c.length, c.reduce((a, q) => a + q[1], 0) / c.length];
      if (!inAny(mid, near)) kept.push(sub);
      continue;
    }
    if (!fl.flat().some((q) => inAny(q, near))) { kept.push(sub); continue; }
    for (const line of fl) for (const piece of cutLine(line, near)) kept.push(polyD(piece));
  }
  return kept.length ? { ...rest, d: kept.join(' ') } : null;
}

export interface ZP extends Piece { z?: number }

class Scene {
  private solids: Array<{ z: number; polys: Poly[] }> = [];
  /** Everything made from now on is moved by this much (to place a figure without rewriting its numbers). */
  off: [number, number] = [0, 0];
  private tr(d: string): string { return this.off[0] || this.off[1] ? place(d, this.off[0], this.off[1]) : d; }
  /** A closed shape at depth z: gives its outline, and hides the lines of everything behind it. */
  sh(z: number, d: string, w?: number): ZP {
    d = this.tr(d);
    this.solids.push({ z, polys: flatten(d).filter((q) => q.length > 2).map(bboxOf) });
    return w ? { d, z, w } : { d, z };
  }
  /** Hides what is behind without drawing anything. */
  occ(z: number, d: string): void { this.solids.push({ z, polys: flatten(this.tr(d)).filter((q) => q.length > 2).map(bboxOf) }); }
  ln(z: number, d: string, w?: number): ZP { d = this.tr(d); return w ? { d, z, w } : { d, z }; }
  /** A line that is only seen inside the clip shape. */
  cl(z: number, d: string, clip: string, w?: number): ZP { return { ...this.ln(z, d, w), clip: this.tr(clip) }; }
  dot(z: number, x: number, y: number, r = 2): ZP { return { d: this.tr(`M${F(x - r)} ${F(y)} A${F(r)} ${F(r)} 0 1 0 ${F(x + r)} ${F(y)} A${F(r)} ${F(r)} 0 1 0 ${F(x - r)} ${F(y)}Z`), dot: true, z }; }
  pat(z: number, p: Piece): ZP { return { ...p, d: this.tr(p.d), ...(p.clip ? { clip: this.tr(p.clip) } : {}), z }; }
  /** Puts the pictures together: every piece is cut by the solids that stand in front of it. */
  done(id: string, af: string, en: string, steps: ZP[][]): Lesson {
    const out: Piece[][] = [];
    for (const st of steps) {
      const ps: Piece[] = [];
      for (const p of st) {
        const polys = this.solids.filter((s) => s.z > (p.z ?? 0)).flatMap((s) => s.polys);
        const q = hide(p, polys);
        if (q) ps.push(q);
      }
      if (ps.length) out.push(ps);
    }
    const clamp = (d: string): string => d.replace(/-?\d*\.?\d+/g, (m) => (Math.abs(Number(m)) >= 399.9 ? (Number(m) < 0 ? '-399.8' : '399.8') : m));
    for (const st of out) for (const p of st) { p.d = clamp(p.d); if (p.clip) p.clip = clamp(p.clip); }
    while (out.length > 40) {
      let best = -1, bs = 99;
      for (let i = 6; i < out.length - 1; i++) if (out[i].length + out[i + 1].length <= 16 && out[i].length + out[i + 1].length < bs) (bs = out[i].length + out[i + 1].length), (best = i);
      if (best < 0) break;
      out.splice(best, 2, [...out[best], ...out[best + 1]]);
    }
    return { id, af, en, level: 4, size: 400, steps: out };
  }
}

// ---------- smooth shapes from a few points ----------

/** A smooth curve through the points (a third number 1 makes that point a corner). */
export function spl(pts: P3[], closed = true, k = 1): string {
  const n = pts.length;
  const g = (i: number): P3 => (closed ? pts[((i % n) + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${F(pts[0][0])} ${F(pts[0][1])}`;
  const segs = closed ? n : n - 1;
  for (let i = 0; i < segs; i++) {
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    const c1 = p1[2] ? [p1[0], p1[1]] : [p1[0] + ((p2[0] - p0[0]) / 6) * k, p1[1] + ((p2[1] - p0[1]) / 6) * k];
    const c2 = p2[2] ? [p2[0], p2[1]] : [p2[0] - ((p3[0] - p1[0]) / 6) * k, p2[1] - ((p3[1] - p1[1]) / 6) * k];
    d += `C${F(c1[0])} ${F(c1[1])} ${F(c2[0])} ${F(c2[1])} ${F(p2[0])} ${F(p2[1])}`;
  }
  return closed ? d + 'Z' : d;
}
/** The same shape on the other side of the picture, as points. */
export const mp = (pts: P3[], cx = 200): P3[] => pts.map(([x, y, c]) => [2 * cx - x, y, c] as P3);
const ell = (cx: number, cy: number, rx: number, ry = rx): string => ellipsePath(cx, cy, rx, ry);
/** A point on a circle. */
const pol = (cx: number, cy: number, r: number, deg: number): Pt => [cx + r * Math.cos((deg * Math.PI) / 180), cy + r * Math.sin((deg * Math.PI) / 180)];
const pp = (p: Pt): string => `${F(p[0])} ${F(p[1])}`;

// ---------- things that come back in many scenes ----------

const ellR = (cx: number, cy: number, rx: number, ry = rx): string => `M${F(cx - rx)} ${F(cy)} A${F(rx)} ${F(ry)} 0 1 1 ${F(cx + rx)} ${F(cy)} A${F(rx)} ${F(ry)} 0 1 1 ${F(cx - rx)} ${F(cy)}Z`;
const rot = (d: string, x: number, y: number, a: number, s = 1, m = false): string => place(d, x, y, s, a, m);

/** A fluffy cloud with a flat, slightly round bottom at y, from x to x + w. v = 0..2 is the outline. */
export function cloud(x: number, y: number, w: number, v = 0, flip = false): string {
  const prof: number[][][] = [
    [[10, -22, 14], [42, -34, 22], [78, -22, 20], [100, 0, 14]],
    [[8, -16, 10], [28, -30, 14], [60, -26, 18], [82, -12, 14], [100, 0, 10]],
    [[12, -18, 12], [34, -34, 18], [64, -38, 20], [88, -24, 16], [100, 0, 14]],
  ][v % 3];
  let d = 'M0 0';
  for (const [px, py, r] of prof) d += `A${r} ${r} 0 0 1 ${px} ${py}`;
  d += 'Q50 9 0 0Z';
  return place(d, flip ? x + w : x, y, w / 100, 0, flip);
}
/** Two short curls inside a cloud, for the look of it. */
export function cloudCurls(x: number, y: number, w: number, v = 0, flip = false): string {
  const s = w / 100;
  const c = (px: number, py: number, r: number): string => `M${F(px)} ${F(py)} A${F(r)} ${F(r)} 0 0 1 ${F(px + r * 1.6)} ${F(py - r * 0.4)}`;
  const d = v === 1 ? `${c(24, -12, 6)} ${c(58, -10, 7)}` : `${c(26, -10, 7)} ${c(62, -8, 6)}`;
  return place(d, flip ? x + w : x, y, s, 0, flip);
}

/** Rays of the sun (open lines that begin on the circle): long ones and short ones, one after the other. */
export function rays(cx: number, cy: number, r: number, n: number, long: number, short: number, phase = 0): string {
  const out: string[] = [];
  for (let k = 0; k < n; k++) {
    const a = (360 / n) * k + phase;
    const len = k % 2 ? short : long;
    const h = (360 / n) * (k % 2 ? 0.2 : 0.26);
    out.push(`M${pp(pol(cx, cy, r - 0.5, a - h))} Q${pp(pol(cx, cy, r + len * 0.5, a - h * 0.55))} ${pp(pol(cx, cy, r + len, a))} Q${pp(pol(cx, cy, r + len * 0.5, a + h * 0.55))} ${pp(pol(cx, cy, r - 0.5, a + h))}`);
  }
  return out.join(' ');
}

/** A tuft of grass whose foot is at (x, y). */
export function tuft(x: number, y: number, s = 1, mirror = false): string {
  return place('M-10 0Q-8 -8 -13 -15Q-4 -11 -3 -4Q-2 -14 1 -20Q4 -12 3 -4Q6 -9 12 -14Q10 -6 10 0Z', x, y, s, 0, mirror);
}

/** A flower seen from the front: the petals (round, around a middle) and the middle. */
export function flower(cx: number, cy: number, r: number, n: number, a0 = -90, rc = r * 0.32, plump = 0.8): { petals: string; mid: string } {
  const out: string[] = [];
  const h = (180 / n) * plump;
  const hb = (180 / n) * 0.9;
  for (let k = 0; k < n; k++) {
    const a = a0 + (360 / n) * k;
    out.push(`M${pp(pol(cx, cy, rc * 0.9, a - hb))} Q${pp(pol(cx, cy, r * 1.22, a - h))} ${pp(pol(cx, cy, r, a))} Q${pp(pol(cx, cy, r * 1.22, a + h))} ${pp(pol(cx, cy, rc * 0.9, a + hb))}Z`);
  }
  return { petals: out.join(' '), mid: ell(cx, cy, rc) };
}

/** A leaf from (0,0) along the x axis; place() it. */
export const leafD = (len: number, wid: number): string => `M0 0Q${F(len * 0.45)} ${F(-wid)} ${F(len)} 0Q${F(len * 0.45)} ${F(wid)} 0 0Z`;
export const veinD = (len: number): string => `M${F(len * 0.1)} 0L${F(len * 0.78)} 0`;

/** A heart centred on (x, y), about 28 wide at s = 1. */
export const heartD = (x: number, y: number, s = 1, a = 0): string => place('M0 9C-16 -1 -11 -14 0 -6C11 -14 16 -1 0 9Z', x, y, s, a);

/** A butterfly seen from above: [upper wing, lower wing, ...mirrors, body, feelers, spots]. */
export function butterfly(x: number, y: number, s: number, a = 0): { wings: string; body: string; feel: string; spots: string } {
  const up: P3[] = [[2, -2], [10, -17], [24, -27], [34, -20], [28, -6], [3, 0]];
  const lo: P3[] = [[2, 1], [24, 2], [28, 14], [20, 24], [8, 16], [1, 6]];
  const wings = [spl(up), spl(lo), spl(mp(up, 0)), spl(mp(lo, 0))].join(' ');
  const body = ell(0, 4, 2.6, 12);
  const feel = 'M-1 -7Q-4 -16 -9 -18M1 -7Q4 -16 9 -18';
  const spots = [ell(18, -12, 5.5), ell(-18, -12, 5.5), ell(14, 13, 4), ell(-14, 13, 4)].join(' ');
  const t = (d: string): string => place(d, x, y, s, a);
  return { wings: t(wings), body: t(body), feel: t(feel), spots: t(spots) };
}

/** A round-topped bush with bumps along the top, from x0 to x1, standing on y. */
export function bushD(x0: number, x1: number, y: number, h: number, n = 4): string {
  const w = (x1 - x0) / n;
  let d = `M${F(x0)} ${F(y)}`;
  for (let k = 0; k < n; k++) {
    const hh = k === 0 || k === n - 1 ? h * 0.62 : h * (k % 2 ? 1 : 0.86);
    const xa = x0 + w * k;
    const ya = k === 0 ? y : y - (k % 2 ? h * 0.52 : h * 0.62) * 0.8;
    const xb = x0 + w * (k + 1);
    const yb = k === n - 1 ? y : y - (k % 2 ? h * 0.62 : h * 0.52) * 0.8;
    d += `A${F(w * 0.62)} ${F(w * 0.62)} 0 0 1 ${F(xb)} ${F(yb)}`;
    void hh; void xa; void ya;
  }
  return d + 'Z';
}

/** A limb, a branch or a stem: a closed shape round a line through the points, w0 wide at the start, w1 at the end. */
export function tube(c: Pt[], w0: number, w1 = w0): string {
  const n = c.length;
  const L: P3[] = [], Rr: P3[] = [];
  const dir = (i: number): Pt => {
    const a = c[Math.max(0, i - 1)], b = c[Math.min(n - 1, i + 1)];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
  };
  for (let i = 0; i < n; i++) {
    const t = dir(i);
    const w = w0 + ((w1 - w0) * i) / (n - 1);
    L.push([c[i][0] - (t[1] * w) / 2, c[i][1] + (t[0] * w) / 2]);
    Rr.push([c[i][0] + (t[1] * w) / 2, c[i][1] - (t[0] * w) / 2]);
  }
  const t0 = dir(0), t1 = dir(n - 1);
  const tip: P3 = [c[n - 1][0] + t1[0] * w1 * 0.55, c[n - 1][1] + t1[1] * w1 * 0.55];
  const base: P3 = [c[0][0] - t0[0] * w0 * 0.55, c[0][1] - t0[1] * w0 * 0.55];
  return spl([...L, tip, ...Rr.reverse(), base], true);
}

/** A round puffy outline (a tree crown, a bush, a cloud): n bumps round a circle; k > 1 makes the bumps flatter. */
export function puff(cx: number, cy: number, r: number, n: number, k = 1.08, a0 = 0, ry = r): string {
  const pts: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const a = a0 + (360 / n) * i;
    pts.push([cx + r * Math.cos((a * Math.PI) / 180), cy + ry * Math.sin((a * Math.PI) / 180)]);
  }
  let d = `M${pp(pts[0])}`;
  for (let i = 1; i <= n; i++) {
    const p = pts[i % n], q = pts[i - 1];
    d += `A${F((Math.hypot(p[0] - q[0], p[1] - q[1]) / 2) * k)} ${F((Math.hypot(p[0] - q[0], p[1] - q[1]) / 2) * k)} 0 0 1 ${pp(p)}`;
  }
  return d + 'Z';
}

/** A hedge: a band with a bumpy top from x0 to x1, standing on yBot. */
export function hedgeD(x0: number, x1: number, yTop: number, yBot: number, n: number): string {
  const w = (x1 - x0) / n;
  let d = `M${F(x0)} ${F(yBot)}L${F(x0)} ${F(yTop + w * 0.3)}`;
  for (let i = 0; i < n; i++) d += `A${F(w * 0.52)} ${F(w * 0.52)} 0 0 1 ${F(x0 + w * (i + 1))} ${F(yTop + w * 0.3 + (i % 2 ? 0 : 0))}`;
  return d + `L${F(x1)} ${F(yBot)}Z`;
}
export const tulipD = 'M-8 -2Q-9 -16 -5 -20L-2 -13L0 -22L2 -13L5 -20Q9 -16 8 -2Q0 6 -8 -2Z';
export const boneD = 'M-14 -4H14C14 -12 26 -12 26 -4C26 -2 24 0 22 0C24 2 26 4 26 6C26 14 14 14 14 6H-14C-14 14 -26 14 -26 6C-26 4 -24 2 -22 0C-24 0 -26 -2 -26 -4C-26 -12 -14 -12 -14 -4Z';

export const mv = (pts: P3[], dx: number, dy: number): P3[] => pts.map(([x, y, c]) => [x + dx, y + dy, c] as P3);
/** A small bird (facing right) with its wing up: [tail, body, head, beak, wing]. */
export const birdParts = (x: number, y: number, s: number, a = 0, mirror = false): string[] =>
  ['M-11 0L-25 -5L-22 4Z', ell(0, 0, 13, 7), ell(11, -6, 5.5), 'M15 -8L22 -5L15 -3Z', 'M-6 -3Q-12 -22 -1 -28Q3 -16 5 -4Z'].map((d) => place(d, x, y, s, a, mirror));

export const dropD = 'M0 -7Q5 0 0 4Q-5 0 0 -7Z';
/** An umbrella with its top at (0,0): canopy with four scalloped panels, three ribs, and a handle. */
export const umbrella = { canopy: 'M-80 56Q-74 6 0 0Q74 6 80 56A20 12 0 0 1 40 56A20 12 0 0 1 0 56A20 12 0 0 1 -40 56A20 12 0 0 1 -80 56Z', ribs: 'M0 0Q34 14 40 56M0 0V56M0 0Q-34 14 -40 56', panels: ['M0 0Q-34 14 -40 56Q-60 50 -80 56Q-74 6 0 0Z', 'M0 0V56Q-20 68 -40 56Q-34 14 0 0Z', 'M0 0Q34 14 40 56Q20 68 0 56Z', 'M0 0Q74 6 80 56Q60 68 40 56Q34 14 0 0Z'], handle: 'M0 60V122Q0 134 -12 132' };

const BOW = 'M0 0C-6 -12 -22 -12 -22 0C-22 10 -8 10 0 0Z M0 0C6 -12 22 -12 22 0C22 10 8 10 0 0Z';
const shrink = (pts: P3[], cx: number, cy: number, k: number): P3[] => pts.map(([x, y, c]) => [cx + (x - cx) * k, cy + (y - cy) * k, c] as P3);
/** Small pennants hanging from a string that sags between (x0,y0) and (x1,y1). */
function bunting(x0: number, x1: number, y0: number, sag: number, n: number, drop: number): { flags: string[]; string: string } {
  const pts: Pt[] = [];
  for (let k = 0; k <= n; k++) {
    const t = k / n;
    pts.push([x0 + (x1 - x0) * t, y0 + 4 * sag * t * (1 - t)]);
  }
  const flags: string[] = [];
  for (let k = 0; k < n; k++) {
    const a = pts[k], b = pts[k + 1];
    flags.push(`M${pp(a)}L${pp([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + drop])}L${pp(b)}Z`);
  }
  return { flags, string: 'M' + pts.map(pp).join('L') };
}

// ================= 1. A girl with pigtails hugs her bunny =================
const girlBunny = (): Lesson => {
  const S = new Scene();
  const { sh, ln, dot, pat } = { sh: S.sh.bind(S), ln: S.ln.bind(S), dot: S.dot.bind(S), pat: S.pat.bind(S) };
  const eye = (x: number, y: number, r: number, z: number): ZP[] => [ln(z, ell(x, y, r * 0.95, r * 1.1)), ln(z, ell(x, y + r * 0.05, r * 0.62)), ln(z, ell(x - r * 0.22, y - r * 0.28, r * 0.27))];
  const clipped = (p: ZP, clip: string): ZP => ({ ...p, clip });

  // --- the girl
  const FACE = spl([[200, 100], [237, 106], [254, 134], [250, 164], [230, 190], [200, 198], [170, 190], [150, 164], [146, 134], [163, 106]]);
  const DRESS = spl([[172, 186], [152, 204], [144, 236], [138, 268], [116, 316], [160, 332], [200, 336], [240, 332], [284, 316], [262, 268], [256, 236], [248, 204], [228, 186]]);
  const HAIR = 'M147 152C138 110 158 80 200 78C242 80 262 110 253 152L249 150Q246 130 234 124Q228 142 214 133Q208 144 194 133Q184 144 172 131Q162 144 157 124Q152 136 151 150Z';
  const PIG_L = spl([[150, 124], [130, 128], [114, 150], [106, 180], [110, 208], [122, 226, 1], [136, 210], [140, 180], [150, 150]]);
  const PIG_R = mir(PIG_L);
  const ARM_L = spl([[153, 208], [146, 236], [147, 262], [158, 284], [176, 296], [192, 292], [190, 282], [178, 276], [170, 260], [166, 240], [166, 222]]);
  const ARM_R = mir(ARM_L);
  const EAR_L: P3[] = [[188, 232], [178, 214], [173, 194], [177, 182], [187, 190], [195, 210], [198, 232]];
  const EAR_R: P3[] = [[208, 232], [212, 212], [222, 196], [238, 190], [246, 200], [236, 214], [224, 234]];
  const B_HEAD = spl([[202, 222], [224, 228], [233, 247], [225, 265], [202, 271], [179, 265], [171, 247], [180, 228]]);
  const B_BODY = ell(203, 296, 35, 33);
  const SLEEVE_L = spl([[146, 212], [160, 204], [176, 214], [172, 240], [156, 252], [141, 244]]);

  // --- the room
  const FLOOR = 'M-10 270L399 270L399 399L-10 399Z';
  const RUG = ell(200, 349, 192, 48);
  const RUG2 = ell(200, 349, 166, 41);
  const RUG3 = ell(200, 349, 122, 30);
  const GLASS = 'M24 68H106V190H24Z';
  const CUR_L = spl([[2, 52, 1], [36, 52, 1], [38, 92], [31, 126], [36, 148], [46, 172], [50, 200, 1], [2, 200, 1]]);
  const CUR_R = mir(CUR_L, 65);
  const bun = bunting(138, 406, 8, 34, 11, 24);
  const fl = (cx: number, cy: number, r: number, n: number, a0: number, z: number): ZP[] => {
    const f = flower(cx, cy, r, n, a0);
    return [sh(z, f.petals), sh(z + 0.1, f.mid)];
  };

  const steps: ZP[][] = [];
  steps.push([sh(9, FACE)]);
  steps.push([sh(5, DRESS)]);
  steps.push([sh(10, HAIR)]);
  steps.push([sh(8, PIG_L), sh(8, PIG_R)]);
  steps.push([...eye(180, 158, 9, 9.5), ...eye(220, 158, 9, 9.5)]);
  steps.push([ln(9.5, 'M168 142Q180 135 191 141'), ln(9.5, 'M232 142Q220 135 209 141'), ln(9.5, 'M198 170Q200 172 202 170'), ln(9.5, 'M188 178Q200 190 212 178'), ln(9.5, ell(166, 175, 7, 5)), ln(9.5, ell(234, 175, 7, 5))]);
  steps.push([sh(11, place(BOW, 146, 124, 0.68, -25)), sh(11.1, ell(146, 124, 4.5)), sh(11, place(BOW, 254, 124, 0.68, 25)), sh(11.1, ell(254, 124, 4.5))]);
  steps.push([sh(6.4, spl(EAR_L)), sh(6.4, spl(EAR_R)), sh(6.5, B_HEAD)]);
  steps.push([sh(6.2, B_BODY), sh(6.3, ell(184, 326, 15, 8)), sh(6.3, ell(224, 326, 15, 8))]);
  steps.push([dot(6.6, 192, 244, 3), dot(6.6, 212, 244, 3), ln(6.6, 'M199 253L205 253L202 257Z'), ln(6.6, 'M202 257L202 261M194 262Q198 265 202 261Q206 265 210 262'), ln(6.6, ell(184, 256, 5, 3.5)), ln(6.6, ell(220, 256, 5, 3.5))]);
  steps.push([sh(7, ARM_L), sh(7.1, ARM_R)]);
  steps.push([sh(7.5, ell(192, 291, 11)), sh(7.6, ell(212, 295, 11))]);
  steps.push([sh(4, ell(138, 332, 24, 11)), sh(4, ell(262, 332, 24, 11))]);
  steps.push([clipped(ln(5.5, 'M158 214Q200 232 242 214'), DRESS), dot(5.5, 200, 236, 2.4), dot(5.5, 200, 250, 2.4)]);
  steps.push([pat(5.1, dots(DRESS, { x: 112, y: 230, w: 180, h: 70 }, 17, 2)), pat(5.1, shingles(DRESS, { x: 110, y: 308, w: 180, h: 20 }, 14, 9, 0.7))]);
  steps.push([ln(10.5, "M200 80Q196 104 180 128", 0.7), ln(10.5, 'M200 80Q206 100 222 126', 0.7), ln(10.5, 'M178 88Q160 100 154 126', 0.7), ln(10.5, 'M222 88Q240 100 246 126', 0.7)]);
  steps.push([clipped(ln(8.5, 'M140 130Q116 160 118 210', 0.7), PIG_L), clipped(ln(8.5, 'M146 138Q128 170 128 214', 0.7), PIG_L), clipped(ln(8.5, 'M134 126Q108 150 110 190', 0.7), PIG_L), clipped(ln(8.5, mir('M140 130Q116 160 118 210'), 0.7), PIG_R), clipped(ln(8.5, mir('M146 138Q128 170 128 214'), 0.7), PIG_R), clipped(ln(8.5, mir('M134 126Q108 150 110 190'), 0.7), PIG_R)]);
  steps.push([pat(6.2, fur(B_BODY, { x: 166, y: 262, w: 76, h: 70 }, 8, 25, 0.6)), sh(6.45, spl(shrink(EAR_L, 186, 208, 0.55))), sh(6.45, spl(shrink(EAR_R, 226, 208, 0.55)))]);
  steps.push([ln(6.6, 'M176 250L162 246M176 256L162 258M228 250L242 246M228 256L242 258'), ln(6.6, 'M178 326L178 322M184 328L184 322M190 326L190 322'), ln(6.6, 'M218 326L218 322M224 328L224 322M230 326L230 322')]);

  // rug
  steps.push([sh(3, RUG), sh(3.1, RUG2)]);
  steps.push([pat(3.2, dots(RUG + ' ' + ellR(200, 349, 166, 41), { x: 6, y: 300, w: 388, h: 100 }, 12, 1.6)), sh(3.2, RUG3)]);
  const flowers: ZP[] = [];
  [172, 198, 62, 92, 120, 352].forEach((a, i) => {
    const p = pol(200, 349, 144, a);
    const q: Pt = [p[0], 349 + (p[1] - 349) * 0.25];
    flowers.push(...fl(q[0], q[1], 8, 5, -90 + i * 20, 3.3));
  });
  steps.push(flowers);

  // the room
  steps.push([sh(1, FLOOR), sh(2, 'M-10 256H399V270H-10Z')]);
  steps.push([pat(1.1, bricks(FLOOR, { x: 0, y: 270, w: 399, h: 130 }, 120, 24, 0.7))]);
  steps.push([sh(2.2, 'M16 60H114V196H16Z'), sh(2.4, GLASS), sh(2.6, 'M10 196H120V207H10Z')]);
  steps.push([sh(3, 'M63 68H67V190H63Z'), sh(3, 'M24 127H106V131H24Z')]);
  steps.push([sh(2.5, cloud(28, 118, 32, 1)), sh(2.5, cloud(70, 178, 34, 0)), sh(2.5, ell(86, 92, 9)), ln(2.5, rays(86, 92, 9, 10, 8, 5))]);
  steps.push([sh(2.5, 'M24 188Q50 162 106 176V190H24Z')]);
  steps.push([sh(3.4, 'M-4 45H128V52H-4Z'), sh(3.4, ell(130, 48, 5)), sh(3.5, CUR_L), sh(3.5, CUR_R)]);
  steps.push([clipped(ln(3.6, 'M12 52Q18 120 10 200M24 52Q28 100 22 140M44 160Q40 180 40 200'), CUR_L), clipped(ln(3.6, mir('M12 52Q18 120 10 200M24 52Q28 100 22 140M44 160Q40 180 40 200', 65)), CUR_R), sh(3.7, 'M24 140Q36 146 48 142V152Q36 156 24 150Z'), sh(3.7, mir('M24 140Q36 146 48 142V152Q36 156 24 150Z', 65))]);
  steps.push([pat(3.55, dots(CUR_L, { x: 0, y: 56, w: 60, h: 150 }, 15, 1.6)), pat(3.55, dots(CUR_R, { x: 70, y: 56, w: 60, h: 150 }, 15, 1.6))]);
  // shelves
  steps.push([sh(2, 'M270 130H399V141H270Z'), sh(2, 'M290 141V164L314 141'), sh(2, 'M376 141V164L352 141')]);
  steps.push([sh(3, 'M270 205H399V216H270Z'), sh(2, 'M290 216V238L314 216'), sh(2, 'M376 216V238L352 216')]);
  steps.push([
    sh(3, spl([[302, 112], [316, 114], [320, 124], [314, 130, 1], [290, 130, 1], [284, 124], [288, 114]])),
    sh(3.1, ell(302, 96, 13, 12)), sh(3, ell(291, 86, 5)), sh(3, ell(313, 86, 5)),
    sh(3.2, ell(302, 101, 6, 4.5)), dot(3.3, 297, 94, 1.8), dot(3.3, 307, 94, 1.8), dot(3.3, 302, 99, 1.6), ln(3.3, 'M302 100L302 103M298 104Q302 106 306 104'),
  ]);
  steps.push([sh(3, 'M326 130V102H354V130Z'), sh(3, place('M-12 -13V13H12V-13Z', 342, 89, 1, 8)), ln(3.1, 'M334 124L340 108L346 124M336 118H344'), ln(3.1, place('M-5 -7V7M-5 -7Q6 -7 6 -3Q6 0 -5 0M-5 0Q8 0 8 4Q8 7 -5 7', 342, 89, 1, 8))]);
  steps.push([sh(3, spl([[380, 70, 1], [388, 86], [391, 130, 1], [369, 130, 1], [372, 86]])), sh(3, 'M370 112L360 130H370Z'), sh(3, 'M390 112L400 130H390Z'), sh(3.1, ell(380, 98, 6)), ln(3.1, 'M372 112H388')]);
  steps.push([
    sh(3, 'M290 205V176H300V205Z'), sh(3, 'M300 205V170H313V205Z'), sh(3, place('M0 0H10V35H0Z', 315, 170, 1, 14)),
    sh(3, 'M350 205L354 186H378L382 205Z'), sh(3.2, place(leafD(30, 7), 366, 186, 1, -90)), sh(3.2, place(leafD(26, 6), 366, 186, 1, -125)), sh(3.2, place(leafD(26, 6), 366, 186, 1, -55)),
  ]);
  steps.push([sh(2, bun.flags[0]), ...bun.flags.slice(1, 8).map((d) => sh(2, d))]);
  steps.push([...bun.flags.slice(8).map((d) => sh(2, d)), ln(2, bun.string, 1)]);
  const ball = (x: number, y: number, r: number): ZP[] => [sh(3.5, ell(x, y, r)), ln(3.6, `M${F(x - r)} ${F(y)}Q${F(x)} ${F(y - r * 0.5)} ${F(x + r)} ${F(y)}`), ln(3.6, `M${pp(pol(x, y, r, -60))}Q${F(x - r * 0.1)} ${F(y)} ${pp(pol(x, y, r, 120))}`), ln(3.6, ell(x, y, r * 0.22))];
  steps.push([...ball(58, 296, 17), ...ball(344, 294, 15), sh(3.5, 'M96 300V283H113V300Z'), sh(3.5, 'M300 300V284H316V300Z')]);
  steps.push([sh(2, heartD(70, 238, 0.9)), sh(2, heartD(98, 252, 0.6, 12)), sh(2, heartD(326, 252, 0.8, -10)), sh(2, heartD(360, 238, 1.1, 8))]);
  return S.done('kids-girl-bunny', 'Meisie met haar haasie', 'A girl hugging her bunny', steps);
};

// ================= 2. Two children run along a path past a smiling tree =================
const runners = (): Lesson => {
  const S = new Scene();
  const { sh, ln, dot, pat } = { sh: S.sh.bind(S), ln: S.ln.bind(S), dot: S.dot.bind(S), pat: S.pat.bind(S) };
  const clipped = (p: ZP, clip: string): ZP => ({ ...p, clip });
  const eye = (x: number, y: number, r: number, z: number): ZP[] => [ln(z, ell(x, y, r * 0.9, r * 1.1)), ln(z, ell(x + r * 0.1, y + r * 0.1, r * 0.55)), ln(z, ell(x - r * 0.1, y - r * 0.3, r * 0.25))];
  const hill = (top: P3[]): string => spl(top, false) + 'L399 399L-10 399Z';
  const HILL1 = hill([[-10, 232], [60, 200], [140, 186], [220, 212], [300, 200], [399, 214]]);
  const HILL2 = hill([[-10, 266], [90, 244], [190, 256], [300, 250], [399, 246]]);
  const PATH = spl([[-10, 330], [100, 300], [230, 284], [330, 274, 1], [399, 270, 1], [399, 312, 1], [300, 320], [200, 342], [100, 378], [-10, 399, 1]].map((p) => p as P3), true);

  // boy
  const B_HEAD = spl([[128, 160], [150, 166], [158, 188], [150, 208], [130, 214], [112, 204], [106, 184], [112, 166]]);
  const B_HAIR = 'M108 184Q102 156 128 152Q152 148 158 172Q146 164 136 168Q128 156 118 170Q112 174 108 184Z';
  const B_SHIRT = spl([[118, 216], [142, 216], [151, 240], [149, 268, 1], [121, 270, 1], [115, 240]]);
  const B_SHORTS = spl([[121, 266, 1], [150, 264, 1], [158, 284], [132, 292], [114, 286]]);
  const B_LEG_F = tube([[146, 284], [168, 300], [168, 328]], 17, 13);
  const B_LEG_B = tube([[122, 286], [104, 306], [84, 312]], 17, 12);
  const B_ARM_F = tube([[144, 228], [168, 232], [190, 240]], 12, 10);
  const B_ARM_B = tube([[122, 230], [104, 246], [92, 238]], 12, 10);
  // girl
  const G_HEAD = spl([[236, 156], [258, 162], [266, 184], [258, 204], [238, 210], [220, 200], [214, 180], [220, 162]]);
  const G_HAIR = 'M214 184Q208 154 236 150Q262 150 266 176Q256 166 246 168Q238 158 228 170Q220 172 214 184Z';
  const G_TAIL = tube([[224, 166], [202, 158], [180, 170], [172, 194]], 18, 5);
  const G_DRESS = spl([[226, 208], [248, 208], [254, 236], [272, 278, 1], [240, 288], [206, 278, 1], [222, 236]]);
  const G_LEG_F = tube([[248, 286], [264, 306], [262, 330]], 12, 10);
  const G_LEG_B = tube([[232, 286], [214, 306], [198, 316]], 12, 10);
  const G_ARM_B = tube([[230, 222], [214, 232], [200, 240]], 11, 9);
  const G_ARM_F = tube([[250, 224], [268, 230], [284, 220]], 11, 9);
  const shoe = (x: number, y: number, a: number, s = 1): string => place(ell(0, 0, 13, 7), x, y, s, a);

  // tree
  const TRUNK = spl([[288, 276, 1], [308, 250], [308, 200], [304, 166], [348, 166], [344, 200], [346, 250], [368, 276, 1]]);
  const CROWN = puff(322, 100, 76, 10, 1.12, -90);
  const mx = [[258, 196], [290, 176], [392, 176]];
  void mx;

  const steps: ZP[][] = [];
  // the boy
  steps.push([sh(9, B_HEAD)]);
  steps.push([sh(7, B_SHIRT), sh(7.5, B_SHORTS)]);
  steps.push([sh(6, B_LEG_B), sh(8, B_LEG_F)]);
  steps.push([sh(6, B_ARM_B), sh(8, B_ARM_F), sh(8.1, ell(194, 241, 6)), sh(6.1, ell(90, 236, 6))]);
  steps.push([sh(8.5, shoe(176, 331, -5)), sh(6.5, shoe(76, 314, -25))]);
  steps.push([sh(10, B_HAIR), sh(9.5, ell(112, 190, 5, 7))]);
  steps.push([...eye(137, 188, 6, 9.5), ...eye(151, 189, 5.2, 9.5), ln(9.5, 'M138 202Q146 208 154 200'), ln(9.5, 'M131 178Q138 174 144 177'), ln(9.5, ell(129, 200, 5, 3.5))]);
  // the girl
  steps.push([sh(9, G_HEAD)]);
  steps.push([sh(7, G_DRESS)]);
  steps.push([sh(6, G_LEG_B), sh(8, G_LEG_F), sh(8.5, shoe(266, 332, -5)), sh(6.5, shoe(194, 317, -25))]);
  steps.push([sh(6, G_ARM_B), sh(8, G_ARM_F), sh(8.1, ell(284, 219, 6)), sh(8.1, ell(199, 241, 6))]);
  steps.push([sh(10, G_HAIR), sh(9.5, G_TAIL), sh(10.5, place(BOW, 214, 160, 0.5, -30)), sh(10.6, ell(214, 160, 3.5))]);
  steps.push([...eye(240, 184, 6, 9.5), ...eye(255, 185, 5.2, 9.5), ln(9.5, 'M242 198Q250 204 258 196'), ln(9.5, 'M234 174Q241 170 248 173'), ln(9.5, ell(234, 196, 5, 3.5))]);
  steps.push([clipped(ln(7.1, 'M200 280Q240 292 280 278', 1), G_DRESS), pat(7.1, dots(G_DRESS, { x: 200, y: 214, w: 80, h: 64 }, 15, 1.8)), pat(7.1, scales(G_DRESS, { x: 200, y: 280, w: 80, h: 12 }, 5, 0.6))]);
  steps.push([pat(7.1, hatch(B_SHIRT, { x: 112, y: 214, w: 44, h: 58 }, 0, 11, 0.8)), ln(7.6, 'M136 270L138 280'), clipped(ln(7.6, 'M118 280H156'), B_SHORTS)]);
  // the ground
  steps.push([sh(2, HILL2), sh(1, HILL1)]);
  steps.push([sh(3, PATH)]);
  const stones: ZP[] = [];
  [[40, 345, 9, 5], [80, 332, 7, 4], [150, 335, 8, 4.5], [215, 318, 7, 4], [290, 300, 8, 4], [350, 292, 7, 3.5], [120, 360, 9, 5], [250, 330, 7, 4]].forEach(([x, y, a, b]) => stones.push(sh(3.2, ell(x, y, a, b))));
  steps.push(stones);
  // the tree
  steps.push([sh(4, TRUNK), clipped(ln(4.1, 'M312 252Q316 264 314 276M338 252Q336 266 342 278M322 244Q326 258 322 270M330 246Q334 260 331 272', 0.8), TRUNK), ln(4.1, ell(344, 196, 4, 6))]);
  steps.push([...eye(319, 204, 6.5, 4.5), ...eye(336, 204, 6.5, 4.5), ln(4.5, 'M316 224Q327 238 340 224'), ln(4.5, ell(309, 220, 5, 3.5)), ln(4.5, ell(347, 220, 5, 3.5))]);
  steps.push([sh(4.2, CROWN)]);
  const lv: string[] = [];
  [[290, 70], [330, 56], [364, 90], [300, 118], [346, 128], [318, 94]].forEach(([x, y], i) => lv.push(`M${x - 14} ${y}A14 14 0 0 1 ${x + 14} ${y}M${x - 8} ${y + 8}A8 8 0 0 1 ${x + 8} ${y + 8}`.replace(/M/g, i % 2 ? 'M' : 'M')));
  steps.push([ln(4.3, lv.join(' '))]);
  steps.push([sh(4.6, ell(288, 134, 7)), sh(4.6, ell(356, 60, 7)), sh(4.6, ell(372, 128, 7)), sh(4.6, ell(268, 92, 7)), ln(4.7, 'M288 127Q290 122 293 122M356 53Q358 48 361 48M372 121Q374 116 377 116M268 85Q270 80 273 80')]);
  steps.push([sh(4.4, tube([[310, 190], [296, 180], [284, 160]], 10, 6)), sh(4.4, tube([[344, 190], [362, 182], [378, 164]], 10, 6)), sh(4.6, place(leafD(20, 6), 284, 160, 1, -120)), sh(4.6, place(leafD(20, 6), 378, 164, 1, -60))]);
  // sun and sky
  steps.push([sh(1.5, ell(72, 70, 30)), ln(1.4, rays(72, 70, 30, 16, 28, 16, 0))]);
  steps.push([dot(1.6, 62, 64, 3), dot(1.6, 82, 64, 3), ln(1.6, 'M58 78Q72 92 86 78'), ln(1.6, ell(52, 76, 5, 3.5)), ln(1.6, ell(92, 76, 5, 3.5)), ln(1.6, 'M70 70L72 76L74 70', 0.8)]);
  steps.push([sh(0.5, cloud(130, 74, 90, 0)), ln(0.6, cloudCurls(130, 74, 90, 0)), sh(0.5, cloud(214, 48, 62, 1)), sh(0.5, cloud(232, 150, 52, 2, true))]);
  // flowers, grass, bushes
  const stemF = (x: number, y: number, r: number, n: number, len: number, a0: number, z: number): ZP[] => {
    const f = flower(x, y, r, n, a0);
    return [sh(z, f.petals), sh(z + 0.1, f.mid), ln(z - 0.1, `M${F(x)} ${F(y + r * 0.35)}Q${F(x + 4)} ${F(y + len * 0.5)} ${F(x - 2)} ${F(y + len)}`), sh(z - 0.1, place(leafD(r * 1.2, r * 0.4), x, y + len * 0.6, 1, 30))];
  };
  steps.push([...stemF(40, 372, 13, 6, 26, -90, 3.3), ...stemF(262, 372, 12, 5, 24, -80, 3.3), ...stemF(322, 356, 10, 6, 28, -90, 3.3)]);
  steps.push([...stemF(200, 384, 11, 5, 14, -90, 3.3), ...stemF(370, 380, 13, 7, 20, -95, 3.3), ...stemF(130, 392, 9, 5, 7, -90, 3.3)]);
  steps.push([...[[20, 262], [60, 270], [210, 268], [260, 270], [370, 268]].map(([x, y]) => sh(2.5, tuft(x, y, 1.1))), ...[[170, 372], [300, 392], [8, 386]].map(([x, y]) => sh(3.3, tuft(x, y, 1.2)))]);
  steps.push([sh(1.7, puff(112, 222, 24, 8, 1.1, 0, 17)), sh(1.7, puff(40, 222, 19, 7, 1.1, 0, 14)), sh(1.7, puff(214, 226, 20, 7, 1.1, 0, 14))]);
  const bf = butterfly(212, 128, 0.9, 20);
  steps.push([ln(8, bf.wings), ln(8, bf.body), ln(8, bf.feel)]);
  steps.push([ln(0.7, 'M20 24Q27 14 34 24Q41 14 48 24'), ln(0.7, 'M176 20Q182 12 188 20Q194 12 200 20'), ln(0.7, 'M296 30Q302 22 308 30Q314 22 320 30')]);
  return S.done('kids-run-tree', 'Kinders hardloop by die glimlagboom', 'Children running past the smiling tree', steps);
};

// ================= 3. A boy plays fetch with his dog in the garden =================
const fetchGame = (): Lesson => {
  const S = new Scene();
  const { sh, ln, dot, pat } = { sh: S.sh.bind(S), ln: S.ln.bind(S), dot: S.dot.bind(S), pat: S.pat.bind(S) };
  const clipped = (p: ZP, clip: string): ZP => ({ ...p, clip });
  const eye = (x: number, y: number, r: number, z: number): ZP[] => [ln(z, ell(x, y, r * 0.9, r * 1.1)), ln(z, ell(x + r * 0.1, y + r * 0.1, r * 0.55)), ln(z, ell(x - r * 0.1, y - r * 0.3, r * 0.25))];
  const GROUND = 'M-10 262H399V399H-10Z';
  const HEDGE = hedgeD(-10, 399, 150, 262, 12);
  const picket = (x: number): string => `M${x} 262V198L${x + 11} 184L${x + 22} 198V262Z`;

  // boy
  const B_HEAD = spl([[118, 118], [142, 124], [150, 150], [142, 174], [118, 182], [94, 174], [86, 150], [94, 124]]);
  const B_CAP = 'M88 140Q84 104 118 102Q152 104 148 140Q118 130 88 140Z';
  const B_BRIM = spl([[94, 136, 1], [128, 144], [164, 134, 1], [158, 144], [126, 150], [98, 146]]);
  const B_SHIRT = spl([[94, 184], [142, 184], [154, 212], [148, 262, 1], [88, 262, 1], [82, 212]]);
  const B_SHORTS = spl([[88, 260, 1], [148, 260, 1], [152, 298, 1], [126, 300, 1], [118, 284], [112, 300, 1], [84, 298, 1]]);
  const B_ARM_R = tube([[146, 198], [168, 178], [178, 146]], 15, 12);
  const B_ARM_L = tube([[90, 198], [74, 226], [78, 254]], 15, 12);
  const B_LEG_L = tube([[100, 288], [98, 336]], 16, 14);
  const B_LEG_R = tube([[136, 288], [140, 336]], 16, 14);
  // dog
  const D_BODY = spl([[268, 226], [300, 224], [338, 234], [352, 258], [344, 282], [312, 288], [282, 276], [268, 252]]);
  const D_HEAD = spl([[248, 186], [270, 194], [278, 214], [268, 236], [248, 242], [228, 236], [218, 214], [226, 194]]);
  const D_EAR = spl([[262, 200], [282, 204], [290, 232], [278, 250], [266, 232], [262, 214]]);
  const D_FL1 = tube([[284, 262], [260, 264], [242, 252]], 16, 12);
  const D_FL2 = tube([[298, 274], [274, 284], [256, 280]], 16, 12);
  const D_BL1 = tube([[338, 270], [354, 296], [346, 324]], 17, 13);
  const D_BL2 = tube([[322, 282], [334, 308], [322, 330]], 17, 13);
  const D_TAIL = tube([[348, 246], [372, 246], [384, 224], [380, 204]], 13, 7);
  const D_MUZ = ell(224, 228, 17, 12);

  const steps: ZP[][] = [];
  // the boy
  steps.push([sh(9, B_HEAD)]);
  steps.push([sh(7, B_SHIRT), sh(7.5, B_SHORTS)]);
  steps.push([sh(6, B_LEG_L), sh(6, B_LEG_R), sh(6.5, ell(94, 344, 17, 8)), sh(6.5, ell(146, 344, 17, 8))]);
  steps.push([sh(6, B_ARM_L), sh(8, B_ARM_R), sh(8.5, ell(180, 138, 9)), sh(6.5, ell(78, 262, 8))]);
  steps.push([sh(10, B_CAP), sh(10.1, B_BRIM), sh(9.5, ell(88, 154, 6, 9)), sh(9.5, ell(148, 154, 6, 9)), dot(10.2, 118, 104, 3)]);
  steps.push([...eye(106, 160, 6.5, 9.6), ...eye(130, 160, 6.5, 9.6), ln(9.6, 'M98 150Q106 146 114 150M122 150Q130 146 138 150'), ln(9.6, 'M116 167Q118 170 120 167'), ln(9.6, 'M106 172Q118 182 132 172'), ln(9.6, ell(95, 170, 5, 3.5)), ln(9.6, ell(141, 170, 5, 3.5))]);
  steps.push([pat(7.1, hatch(B_SHIRT, { x: 80, y: 184, w: 76, h: 80 }, 0, 12, 0.8)), clipped(ln(7.6, 'M86 258H150', 1), B_SHORTS), ln(7.6, 'M118 262V284'), ln(7.6, 'M98 276H108V286H98Z')]);
  steps.push([clipped(ln(6.6, 'M90 316H110M90 324H110', 1), B_LEG_L), clipped(ln(6.6, 'M126 316H150M126 324H150', 1), B_LEG_R), ln(6.6, 'M82 344H106M134 344H158')]);
  steps.push([sh(8.6, 'M188 98A10 10 0 1 0 190 98Z'), ln(8.7, 'M200 92Q208 98 200 106M218 90Q210 98 218 106'), ln(8.7, 'M170 100L184 102M172 112L186 110M176 90L186 94')]);
  // the dog
  steps.push([sh(8, D_HEAD), sh(7, D_BODY)]);
  steps.push([sh(8.6, D_MUZ), sh(8.7, D_EAR), dot(8.8, 209, 224, 5)]);
  steps.push([...eye(243, 210, 6.5, 8.8), ln(8.8, 'M236 198Q243 194 250 198'), ln(8.8, 'M214 238Q226 250 242 240'), sh(8.8, 'M224 243Q224 258 233 254Q237 246 234 241')]);
  steps.push([sh(6, D_FL1), sh(7.2, D_FL2), sh(6, D_BL1), sh(6.5, D_BL2)]);
  steps.push([sh(6.5, ell(238, 249, 10, 8)), sh(7.3, ell(252, 280, 10, 8)), sh(6.1, ell(344, 330, 12, 7)), sh(6.6, ell(318, 334, 12, 7))]);
  steps.push([sh(6, D_TAIL), ln(6.1, 'M390 226Q396 214 394 200'), ln(6.1, 'M384 232Q392 226 396 220')]);
  steps.push([sh(7.6, tube([[262, 240], [272, 252], [286, 254]], 9, 9)), sh(7.7, ell(272, 262, 5)), sh(7.2, spl([[298, 244], [310, 238], [324, 244], [322, 258], [308, 262], [298, 256]])), sh(7.2, spl([[334, 252], [344, 250], [348, 262], [338, 268]]))]);
  steps.push([pat(7.1, fur(D_BODY, { x: 266, y: 222, w: 90, h: 70 }, 9, 40, 0.6)), pat(8.7, fur(D_EAR, { x: 260, y: 200, w: 34, h: 52 }, 7, 25, 0.6)), ln(6.6, 'M236 244L236 250M242 246L242 252M248 248L248 254')]);
  // the garden
  steps.push([sh(1, GROUND)]);
  steps.push([sh(1.5, HEDGE), pat(1.6, dots(HEDGE, { x: 0, y: 150, w: 399, h: 112 }, 14, 1.4))]);
  steps.push([...[4, 32, 60, 88, 116, 144, 172].map((x) => sh(2, picket(x)))]);
  steps.push([...[200, 228, 256, 284, 312, 340, 368].map((x) => sh(2, picket(x))), ln(1.8, 'M-10 210H399M-10 244H399')]);
  steps.push([sh(0.8, puff(70, 78, 56, 9, 1.1)), sh(0.6, tube([[60, 150], [60, 120]], 24, 22))]);
  steps.push([ln(0.9, 'M40 70A14 14 0 0 1 68 70M56 94A12 12 0 0 1 80 94M84 56A12 12 0 0 1 108 56M30 100A10 10 0 0 1 50 100')]);
  steps.push([sh(0.5, cloud(190, 70, 100, 0)), ln(0.6, cloudCurls(190, 70, 100, 0)), sh(0.5, cloud(290, 40, 80, 1)), sh(0.5, cloud(126, 30, 60, 2, true))]);
  steps.push([ln(0.7, 'M230 22Q238 12 246 22Q254 12 262 22'), ln(0.7, 'M340 112Q346 104 352 112Q358 104 364 112')]);
  // flowerbeds
  const BED_L = spl([[-10, 306, 1], [-10, 282, 1], [20, 272], [56, 270], [82, 284], [92, 306, 1]]);
  const BED_R = spl([[300, 312, 1], [312, 284], [346, 270], [380, 272], [399, 280, 1], [399, 312, 1]]);
  steps.push([sh(2.5, BED_L), sh(2.5, BED_R)]);
  const tulip = (x: number, y: number, s: number, z: number): ZP[] => [sh(z, place(tulipD, x, y, s)), ln(z - 0.1, `M${x} ${F(y + 4 * s)}V${F(y + 34 * s)}`), sh(z - 0.1, place(leafD(14 * s, 4 * s), x, y + 26 * s, 1, -40))];
  steps.push([...tulip(12, 292, 1.1, 3), ...tulip(44, 286, 1.2, 3), ...tulip(70, 294, 1.1, 3)]);
  steps.push([...tulip(320, 296, 1.1, 3), ...tulip(350, 290, 1.2, 3), ...tulip(380, 296, 1.1, 3)]);
  const sun = (x: number, y: number, r: number, z: number): ZP[] => {
    const f = flower(x, y, r, 11, -90, r * 0.42, 0.6);
    return [sh(z, f.petals), sh(z + 0.1, f.mid), pat(z + 0.2, dots(f.mid, { x: x - r, y: y - r, w: r * 2, h: r * 2 }, 5, 1)), ln(z - 0.1, `M${x} ${y + r}V${y + r + 40}`)];
  };
  steps.push([...sun(30, 214, 17, 3.4), ...sun(354, 222, 17, 3.4)]);
  // lawn
  const stones: ZP[] = [];
  [[182, 330, 14, 7], [206, 352, 15, 7], [186, 376, 16, 7], [160, 392, 14, 6]].forEach(([x, y, a, b]) => stones.push(sh(3, ell(x, y, a, b))));
  steps.push(stones);
  steps.push([...[[44, 330], [120, 372], [250, 352], [380, 340], [300, 380]].map(([x, y]) => sh(3, tuft(x, y, 1.2)))]);
  const daisy = (x: number, y: number, z: number): ZP[] => {
    const f = flower(x, y, 9, 8, -90, 3.5);
    return [sh(z, f.petals), sh(z + 0.1, f.mid)];
  };
  steps.push([...daisy(30, 372, 3), ...daisy(76, 392, 3), ...daisy(330, 366, 3), ...daisy(372, 388, 3), ...daisy(230, 388, 3)]);
  steps.push([sh(3, place(boneD, 70, 374, 0.9, -12)), sh(3, 'M240 366H290L284 390Q266 396 246 390Z'), ln(3.1, 'M244 372H286')]);
  const bf = butterfly(268, 118, 0.8, -15);
  steps.push([ln(8, bf.wings), ln(8, bf.body), ln(8, bf.feel)]);
  return S.done('kids-fetch-dog', 'Seun speel gaps-gaps met sy hond', 'A boy playing fetch with his dog', steps);
};

// ================= 4. Two children fly a kite on the hill =================
const kiteHill = (): Lesson => {
  const S = new Scene();
  const { sh, ln, dot, pat } = { sh: S.sh.bind(S), ln: S.ln.bind(S), dot: S.dot.bind(S), pat: S.pat.bind(S) };
  const clipped = (p: ZP, clip: string): ZP => ({ ...p, clip: place(clip, S.off[0], S.off[1]) });
  const eye = (x: number, y: number, r: number, z: number): ZP[] => [ln(z, ell(x, y, r * 0.9, r * 1.1)), ln(z, ell(x + r * 0.15, y - r * 0.1, r * 0.55)), ln(z, ell(x, y - r * 0.35, r * 0.22))];
  const hill = (top: P3[]): string => spl(top, false) + 'L399 399L-10 399Z';
  const FAR = hill([[-10, 238], [100, 204], [220, 218], [320, 192], [399, 208]]);
  const MID = hill([[-10, 300], [60, 276], [150, 260], [250, 266], [330, 290], [399, 318]]);
  const KITE = 'M285 50L322 100L285 160L248 100Z';
  const KITE_TL = 'M285 50L248 100H285Z', KITE_TR = 'M285 50L322 100H285Z', KITE_BL = 'M248 100L285 160V100Z', KITE_BR = 'M322 100L285 160V100Z';
  const PATH = spl([[290, 290, 1], [322, 292, 1], [340, 330], [346, 360], [372, 399, 1], [300, 399, 1], [312, 360], [298, 330]]);

  // girl (made with her feet on y 270)
  const gy = -30;
  const G_HEAD = spl(mv([[128, 148], [148, 154], [154, 174], [146, 194], [128, 200], [110, 192], [104, 172], [110, 154]], 0, gy));
  const G_HAIR = place('M104 176Q98 146 128 144Q156 146 154 172Q142 160 130 162Q118 156 108 172Z', 0, gy);
  const G_BRAID = tube(mv([[110, 166], [98, 190], [102, 214], [96, 236]], 0, gy), 15, 8);
  const G_DRESS = spl(mv([[116, 200], [142, 200], [148, 226], [166, 262, 1], [98, 262, 1], [110, 226]], 0, gy));
  const G_LEG1 = tube(mv([[122, 256], [120, 294]], 0, gy), 11, 10);
  const G_LEG2 = tube(mv([[142, 256], [146, 294]], 0, gy), 11, 10);
  const G_ARM1 = tube(mv([[142, 206], [160, 214], [176, 226]], 0, gy), 11, 9);
  const G_ARM2 = tube(mv([[116, 206], [108, 226], [112, 246]], 0, gy), 11, 9);
  // boy
  const B_HEAD = spl([[196, 156], [216, 162], [220, 182], [212, 200], [194, 206], [178, 198], [172, 180], [178, 162]]);
  const B_HAIR = puff(196, 164, 22, 8, 1.1, 0, 14);
  const B_SHIRT = spl([[184, 206], [208, 206], [216, 230], [214, 246, 1], [180, 246, 1], [176, 230]]);
  const B_SHORTS = spl([[180, 244, 1], [214, 244, 1], [216, 262], [200, 264], [196, 256], [192, 264], [178, 262]]);
  const B_LEG1 = tube([[186, 258], [185, 266]], 11, 10);
  const B_LEG2 = tube([[206, 258], [208, 266]], 11, 10);
  const B_ARM_UP = tube([[210, 214], [228, 196], [238, 170]], 11, 9);
  const B_ARM_D = tube([[182, 214], [172, 232], [176, 246]], 11, 9);

  const steps: ZP[][] = [];
  S.off = [60, 0];
  steps.push([sh(9, G_HEAD)]);
  steps.push([sh(7, G_DRESS)]);
  steps.push([sh(6, G_LEG1), sh(6, G_LEG2), sh(6.5, place(ell(0, 0, 12, 6), 114, 272)), sh(6.5, place(ell(0, 0, 12, 6), 154, 272))]);
  steps.push([sh(6, G_ARM2), sh(8, G_ARM1), sh(8.5, ell(178, 198, 6)), sh(6.5, ell(112, 218, 6))]);
  steps.push([sh(10, G_HAIR), sh(9, G_BRAID), sh(9.6, place(BOW, 98, 202, 0.6, 75))]);
  steps.push([...eye(137, 142, 5.5, 9.6), ...eye(149, 143, 4.8, 9.6), ln(9.6, 'M134 160Q142 168 152 158'), ln(9.6, ell(132, 156, 4, 3)), ln(9.6, 'M131 134Q137 131 143 133')]);
  steps.push([pat(7.1, hatch(G_DRESS, { x: 96, y: 170, w: 72, h: 62 }, 90, 10, 0.8)), clipped(ln(7.2, 'M96 224Q132 232 168 224', 1), G_DRESS), ln(7.2, 'M122 172Q132 178 142 172')]);
  S.off = [-92, 0];
  steps.push([sh(9, B_HEAD)]);
  steps.push([sh(7, B_SHIRT), sh(7.5, B_SHORTS)]);
  steps.push([sh(6, B_LEG1), sh(6, B_LEG2), sh(6.5, place(ell(0, 0, 11, 6), 180, 272)), sh(6.5, place(ell(0, 0, 11, 6), 214, 272))]);
  steps.push([sh(6, B_ARM_D), sh(8, B_ARM_UP), sh(8.5, ell(240, 166, 6)), sh(6.5, ell(177, 250, 6))]);
  steps.push([sh(10, B_HAIR)]);
  steps.push([...eye(200, 178, 5.5, 9.6), ...eye(212, 179, 4.8, 9.6), ln(9.6, 'M198 194Q206 201 214 192'), ln(9.6, ell(194, 190, 4, 3)), ln(9.6, 'M196 170Q202 167 208 169')]);
  steps.push([pat(7.1, dots(B_SHIRT, { x: 174, y: 206, w: 46, h: 40 }, 11, 1.6)), ln(7.6, 'M186 214H206', 0.8), ln(7.6, 'M189 252V262M203 252V262')]);
  S.off = [0, 0];
  // the kite
  steps.push([sh(5, KITE)]);
  steps.push([ln(5.1, 'M285 50V160M248 100H322')]);
  steps.push([pat(5.2, hatch(KITE_TL, { x: 248, y: 50, w: 40, h: 50 }, 20, 7, 0.6)), pat(5.2, dots(KITE_TR, { x: 285, y: 50, w: 40, h: 50 }, 8, 1.4)), pat(5.2, dots(KITE_BL, { x: 248, y: 100, w: 40, h: 60 }, 8, 1.4)), pat(5.2, hatch(KITE_BR, { x: 285, y: 100, w: 40, h: 60 }, -20, 7, 0.6))]);
  const TAIL = spl([[285, 160], [304, 178], [282, 198], [302, 218], [286, 238], [300, 256]], false);
  steps.push([ln(5, TAIL), sh(5.1, place(BOW, 300, 180, 0.4, 20)), sh(5.1, place(BOW, 288, 200, 0.4, -30)), sh(5.1, place(BOW, 298, 220, 0.4, 15)), sh(5.1, place(BOW, 288, 240, 0.4, -20))]);
  steps.push([ln(5, 'M246 197Q270 192 285 160', 0.8), sh(8.6, ell(245, 197, 7)), ln(8.7, ell(245, 197, 2.5))]);
  // hills
  steps.push([sh(3, MID), sh(1, FAR)]);
  steps.push([clipped(ln(1.1, 'M0 262Q60 236 120 240M120 226Q200 220 260 232M260 212Q320 204 399 226M30 250Q120 250 200 262M200 240Q300 236 399 250', 0.8), FAR)]);
  const house = (x: number, y: number, w: number, h: number, z: number): ZP[] => [sh(z, `M${x} ${y}H${x + w}V${y - h}H${x}Z`), sh(z, `M${x - 3} ${y - h}L${x + w / 2} ${y - h - h * 0.7}L${x + w + 3} ${y - h}Z`), sh(z + 0.1, `M${x + w * 0.4} ${y}V${y - h * 0.55}H${x + w * 0.65}V${y}Z`)];
  steps.push([...house(240, 232, 26, 16, 1.5), ...house(300, 220, 22, 14, 1.5), ...house(20, 250, 24, 14, 1.5)]);
  steps.push([sh(1.6, puff(350, 190, 14, 6, 1.1)), sh(1.6, puff(372, 198, 11, 6, 1.1)), sh(1.6, puff(70, 214, 13, 6, 1.1)), sh(1.6, puff(92, 216, 10, 6, 1.1)), sh(1.6, puff(206, 206, 10, 6, 1.1))]);
  steps.push([sh(3.5, PATH), ...[[318, 312, 8, 4], [330, 340, 8, 4], [340, 372, 9, 4], [322, 388, 9, 4]].map(([x, y, a, b]) => sh(3.6, ell(x, y, a, b)))]);
  // sky
  steps.push([sh(0.5, cloud(10, 70, 110, 0)), ln(0.6, cloudCurls(10, 70, 110, 0)), sh(0.5, cloud(130, 48, 90, 1)), ln(0.6, cloudCurls(130, 48, 90, 1)), sh(0.5, cloud(318, 40, 76, 2)), sh(0.5, cloud(330, 150, 64, 0, true)), ln(0.6, cloudCurls(330, 150, 64, 0, true))]);
  const b1 = birdParts(60, 130, 0.7, -8), b2 = birdParts(350, 110, 0.55, 10, true);
  steps.push([ln(0.9, b1[0]), sh(1, b1[1]), sh(1.1, b1[2]), sh(1.1, b1[3]), sh(1.2, b1[4]), ln(0.9, b2[0]), sh(1, b2[1]), sh(1.1, b2[2]), sh(1.1, b2[3]), sh(1.2, b2[4])]);
  steps.push([ln(0.7, 'M200 24Q206 16 212 24Q218 16 224 24'), ln(0.7, 'M232 96Q237 90 242 96Q247 90 252 96'), ln(0.7, 'M20 30Q26 22 32 30Q38 22 44 30'), ln(0.7, 'M380 70Q384 64 388 70Q392 64 396 70')]);
  // foreground
  const TREE_T = tube([[34, 344], [36, 296], [30, 262]], 36, 24);
  steps.push([sh(4, TREE_T), sh(4.2, puff(30, 226, 52, 8, 1.12)), clipped(ln(4.1, 'M24 290Q28 310 24 336M40 288Q42 310 42 336', 0.8), TREE_T)]);
  steps.push([ln(4.3, 'M6 210A12 12 0 0 1 30 210M34 190A12 12 0 0 1 58 190M16 238A10 10 0 0 1 36 238M46 230A10 10 0 0 1 66 230'), sh(4.3, ell(52, 214, 6)), sh(4.3, ell(12, 190, 6)), sh(4.3, ell(70, 244, 6))]);
  steps.push([sh(4, puff(110, 316, 28, 8, 1.1, 0, 20)), pat(4.1, leaves(puff(110, 316, 28, 8, 1.1, 0, 20), { x: 80, y: 296, w: 60, h: 40 }, 11, 0.6))]);
  const fl = (x: number, y: number, r: number, n: number, z: number): ZP[] => {
    const f = flower(x, y, r, n, -90);
    return [sh(z, f.petals), sh(z + 0.1, f.mid), ln(z - 0.1, `M${x} ${F(y + r * 0.4)}Q${x + 3} ${y + 22} ${x - 2} ${y + 40}`), sh(z - 0.1, place(leafD(r * 1.3, r * 0.4), x, y + 28, 1, 30))];
  };
  steps.push([clipped(ln(3.2, 'M-10 318Q150 296 399 350M-10 346Q150 326 399 392', 0.8), MID), clipped(ln(3.2, 'M-10 372Q150 352 399 399', 0.8), MID)]);
  steps.push([...fl(160, 330, 11, 6, 3.7), ...fl(200, 350, 12, 5, 3.7), ...fl(250, 322, 10, 6, 3.7)]);
  steps.push([...fl(60, 360, 12, 7, 3.7), ...fl(126, 366, 10, 5, 3.7), ...fl(240, 372, 11, 6, 3.7)]);
  steps.push([...[[100, 290], [250, 290], [20, 392], [170, 392], [280, 396], [360, 300]].map(([x, y]) => sh(3.6, tuft(x, y, 1.1)))]);
  const bf = butterfly(268, 316, 0.8, 15);
  steps.push([ln(8, bf.wings), ln(8, bf.body), ln(8, bf.feel), ln(8, bf.spots)]);
  return S.done('kids-kite-hill', 'Twee kinders vlieg ’n vlieër', 'Two children flying a kite', steps);
};

// ================= 5. Rain, puddles and a rainbow =================
const rainDay = (): Lesson => {
  const S = new Scene();
  const { sh, ln, dot, pat, cl } = { sh: S.sh.bind(S), ln: S.ln.bind(S), dot: S.dot.bind(S), pat: S.pat.bind(S), cl: S.cl.bind(S) };
  const eye = (x: number, y: number, r: number, z: number): ZP[] => [ln(z, ell(x, y, r * 0.9, r * 1.1)), ln(z, ell(x, y + r * 0.1, r * 0.55)), ln(z, ell(x - r * 0.2, y - r * 0.25, r * 0.24))];
  const GROUND = spl([[-10, 252], [100, 246], [220, 254], [399, 248]], false) + 'L399 399L-10 399Z';
  const ROAD = spl([[-10, 300], [120, 292], [260, 298], [399, 290]], false) + 'L399 399L-10 399Z';
  const umb = (x: number, y: number, s: number, a: number, z: number, dots_: boolean): ZP[] => {
    const T = (d: string): string => place(d, x, y, s, a);
    const out: ZP[] = [sh(z, T(umbrella.canopy)), ln(z + 0.1, T(umbrella.ribs)), sh(z - 0.1, T(umbrella.handle).replace(/Z$/, ''), 1.2)];
    if (dots_) {
      out.push(pat(z + 0.1, dots(T(umbrella.panels[1]), { x: x - 90 * s, y: y - 10, w: 180 * s, h: 90 * s }, 11 * s + 2, 1.5)));
      out.push(pat(z + 0.1, dots(T(umbrella.panels[3]), { x: x - 90 * s, y: y - 10, w: 180 * s, h: 90 * s }, 11 * s + 2, 1.5)));
    } else {
      out.push(pat(z + 0.1, hatch(T(umbrella.panels[0]), { x: x - 90 * s, y: y - 10, w: 180 * s, h: 90 * s }, 60, 8, 0.6)));
      out.push(pat(z + 0.1, hatch(T(umbrella.panels[2]), { x: x - 90 * s, y: y - 10, w: 180 * s, h: 90 * s }, 60, 8, 0.6)));
    }
    return out;
  };
  const boot = (x: number, y: number, mirror: boolean, z: number): ZP[] => [sh(z, place('M-9 -26H9V-6Q18 -4 20 4Q18 10 -9 10Z', x, y, 1, 0, mirror)), ln(z + 0.1, place('M-9 -18H9', x, y, 1, 0, mirror)), ln(z + 0.1, place('M-9 4H20', x, y, 1, 0, mirror))];

  // the girl under her big umbrella
  const G_HEAD = spl([[110, 154], [130, 160], [134, 180], [126, 198], [110, 202], [94, 198], [86, 180], [90, 160]]);
  const G_HAIR = 'M86 184Q78 150 110 148Q142 150 134 184Q128 168 118 164Q104 172 92 166Q88 172 86 184Z';
  const G_COAT = spl([[96, 202], [124, 202], [136, 238], [146, 282, 1], [74, 282, 1], [84, 238]]);
  const G_ARM_UP = tube([[126, 212], [124, 198], [112, 188]], 12, 10);
  const G_ARM_L = tube([[94, 214], [76, 236], [66, 256]], 12, 10);
  const G_LEG1 = tube([[98, 280], [96, 322]], 12, 11);
  const G_LEG2 = tube([[122, 280], [126, 322]], 12, 11);
  // the boy jumping in the puddle
  const B_HEAD = spl([[250, 168], [270, 174], [274, 194], [266, 212], [250, 216], [234, 212], [226, 194], [230, 174]]);
  const B_HAT = 'M224 184Q222 154 250 152Q278 154 276 184Q250 176 224 184Z';
  const B_BRIM = spl([[216, 184, 1], [250, 190], [284, 184, 1], [282, 192], [250, 198], [218, 192]]);
  const B_COAT = spl([[234, 216], [266, 216], [278, 250], [286, 288, 1], [214, 288, 1], [222, 250]]);
  const B_LEG1 = tube([[234, 284], [218, 300], [212, 324]], 13, 12);
  const B_LEG2 = tube([[266, 284], [282, 298], [292, 320]], 13, 12);
  const B_ARM1 = tube([[232, 228], [214, 216], [206, 196]], 12, 10);
  const B_ARM2 = tube([[268, 228], [284, 224], [298, 204]], 12, 10);
  // the cat
  const C_BODY = spl([[322, 346], [316, 320], [330, 302], [354, 304], [366, 322], [364, 346], [344, 352]]);
  const C_HEAD = spl([[344, 262], [362, 268], [366, 286], [358, 302], [344, 306], [330, 302], [322, 286], [326, 268]]);

  const steps: ZP[][] = [];
  // the girl
  steps.push(...umb(110, 58, 0.95, 0, 7, false).slice(0, 0));
  steps.push([sh(9, G_HEAD)]);
  steps.push([sh(7, G_COAT)]);
  steps.push([sh(6, G_LEG1), sh(6, G_LEG2), ...boot(94, 332, true, 6.5), ...boot(128, 332, false, 6.5)]);
  steps.push([sh(6, G_ARM_L), sh(8, G_ARM_UP), sh(8.5, ell(111, 188, 6)), sh(6.5, ell(64, 258, 6))]);
  steps.push([sh(10, G_HAIR), sh(10.1, 'M86 170Q70 176 70 198Q74 210 84 206Q80 192 88 180Z'), sh(10.1, 'M134 170Q150 176 150 198Q146 210 136 206Q140 192 132 180Z')]);
  steps.push([...eye(100, 178, 6, 9.6), ...eye(120, 178, 6, 9.6), ln(9.6, 'M108 189Q110 191 112 189'), ln(9.6, 'M101 194Q110 202 120 194'), ln(9.6, ell(90, 190, 4.5, 3.2)), ln(9.6, ell(130, 190, 4.5, 3.2))]);
  steps.push([ln(7.1, 'M110 204V282'), dot(7.2, 118, 224, 2.4), dot(7.2, 118, 242, 2.4), dot(7.2, 118, 260, 2.4), sh(7.2, 'M90 244H106V260H90Z'), sh(7.2, 'M114 244H130V260H114Z')]);
  steps.push([...umb(110, 58, 0.95, 0, 7, false)]);
  // the boy
  steps.push([sh(9, B_HEAD)]);
  steps.push([sh(7, B_COAT)]);
  steps.push([sh(6, B_LEG1), sh(6, B_LEG2), ...boot(210, 336, true, 6.5), ...boot(296, 332, false, 6.5)]);
  steps.push([sh(6, B_ARM1), sh(8, B_ARM2), sh(8.5, ell(204, 192, 6)), sh(8.5, ell(299, 200, 6))]);
  steps.push([sh(10, B_HAT), sh(10.1, B_BRIM), dot(10.2, 250, 153, 3)]);
  steps.push([...eye(240, 198, 5.5, 9.6), ...eye(260, 198, 5.5, 9.6), ln(9.6, 'M246 208Q250 216 256 208'), ln(9.6, ell(232, 206, 4, 3)), ln(9.6, ell(268, 206, 4, 3))]);
  steps.push([ln(7.1, 'M250 218V288'), sh(7.2, 'M228 256H244V272H228Z'), sh(7.2, 'M256 256H272V272H256Z'), dot(7.2, 242, 232, 2.4), dot(7.2, 242, 248, 2.4)]);
  steps.push([...umb(300, 128, 0.7, 22, 7, true)]);
  // the cat
  steps.push([sh(8, C_BODY), sh(9, C_HEAD)]);
  steps.push([sh(9.2, 'M328 274L324 250L342 262Z'), sh(9.2, 'M360 274L364 250L346 262Z'), sh(8.5, tube([[364, 344], [386, 338], [390, 316], [380, 300]], 12, 8))]);
  steps.push([...eye(336, 282, 5, 9.6), ...eye(352, 282, 5, 9.6), ln(9.6, 'M341 291L347 291L344 295Z'), ln(9.6, 'M344 295Q338 302 332 298M344 295Q350 302 356 298'), ln(9.6, 'M328 292L312 288M328 296L312 298M360 292L376 288M360 296L376 298')]);
  steps.push([sh(8.6, ell(334, 350, 10, 6)), sh(8.6, ell(356, 350, 10, 6)), cl(8.1, 'M322 316Q340 322 366 316M320 330Q340 336 366 330', C_BODY, 0.8), cl(9.1, 'M344 262V272M334 266L336 274M354 266L352 274', C_HEAD, 0.8)]);
  // puddles
  const PUD1 = ell(250, 352, 104, 28);
  steps.push([sh(3.5, ROAD), sh(3.6, PUD1), sh(3.6, ell(70, 378, 62, 16)), sh(3.6, ell(360, 384, 40, 10))]);
  steps.push([ln(3.7, ell(250, 352, 80, 20)), ln(3.7, ell(250, 352, 52, 12)), ln(3.7, ell(70, 378, 40, 9)), ln(3.7, 'M232 340Q250 346 268 340', 0.8)]);
  steps.push([...[[200, 328, 1], [190, 346, 0.8], [306, 330, 1], [316, 348, 0.8], [234, 322, 0.9], [270, 322, 0.9]].map(([x, y, s]) => sh(8.8, place(dropD, x, y, s * 1.4)))]);
  // the street
  steps.push([sh(2, GROUND), ...[[20, 270], [150, 276], [260, 270], [330, 276]].map(([x, y]) => sh(2.5, tuft(x, y, 1)))]);
  const house = (x: number, w: number, h: number, z: number): ZP[] => {
    const y = 252;
    const roof = `M${x - 6} ${y - h}L${x + w / 2} ${y - h - 36}L${x + w + 6} ${y - h}Z`;
    return [sh(z, `M${x} ${y}H${x + w}V${y - h}H${x}Z`), sh(z + 0.1, roof), pat(z + 0.2, shingles(roof, { x: x - 6, y: y - h - 36, w: w + 12, h: 36 }, 12, 8, 0.6)), sh(z + 0.1, `M${x + w * 0.12} ${y - h * 0.5}H${x + w * 0.38}V${y - h * 0.8}H${x + w * 0.12}Z`), sh(z + 0.1, `M${x + w * 0.62} ${y}V${y - h * 0.62}H${x + w * 0.88}V${y}Z`)];
  };
  steps.push(house(8, 66, 42, 1.5));
  steps.push(house(318, 70, 46, 1.5));
  steps.push([sh(1.6, tube([[86, 252], [86, 220]], 8, 7)), sh(1.7, puff(86, 206, 20, 7, 1.1)), sh(1.6, tube([[298, 252], [298, 224]], 8, 7)), sh(1.7, puff(298, 210, 18, 7, 1.1)), sh(1.6, tube([[392, 252], [392, 230]], 7, 6))]);
  // the sky
  steps.push([...[[90, 150], [102, 138], [114, 126], [126, 114], [138, 102]].slice(0, 0)]);
  const rb: string[] = [];
  [150, 138, 126, 114, 102, 90].forEach((r) => rb.push(`M${240 - r} 262A${r} ${r} 0 0 1 ${240 + r} 262`));
  steps.push([ln(0.8, rb[0]), ln(0.8, rb[1]), ln(0.8, rb[2])]);
  steps.push([ln(0.8, rb[3]), ln(0.8, rb[4]), ln(0.8, rb[5])]);
  steps.push([sh(0.9, cloud(-20, 84, 130, 0)), sh(0.9, cloud(124, 66, 140, 2)), sh(0.9, cloud(272, 86, 130, 1))]);
  steps.push([ln(0.95, cloudCurls(-20, 84, 130, 0)), ln(0.95, cloudCurls(124, 66, 140, 2)), ln(0.95, cloudCurls(272, 86, 130, 1))]);
  const rain: string[] = [];
  for (let k = 0; k < 44; k++) {
    const x = 8 + ((k * 37) % 392);
    const y = 96 + ((k * 53) % 140);
    rain.push(`M${x} ${y}L${x - 5} ${y + 15}`);
  }
  steps.push([ln(0.7, rain.slice(0, 22).join(' '), 0.9), ln(0.7, rain.slice(22).join(' '), 0.9)]);
  steps.push([...[[40, 112], [170, 108], [300, 122], [370, 128]].map(([x, y]) => sh(0.7, place(dropD, x, y, 1.6)))]);
  steps.push([ln(8, 'M30 330Q36 322 42 330Q48 322 54 330'), ...[[20, 392], [150, 394], [320, 398]].map(([x, y]) => sh(3.8, tuft(x, y, 1.2)))]);
  return S.done('kids-rain-puddles', 'Reëndag, plasse en ’n reënboog', 'A rainy day with puddles and a rainbow', steps);
};

// ================= 6. A family picnic (the detailed one) =================
const picnic = (): Lesson => {
  const S = new Scene();
  const { sh, ln, dot, pat, cl } = { sh: S.sh.bind(S), ln: S.ln.bind(S), dot: S.dot.bind(S), pat: S.pat.bind(S), cl: S.cl.bind(S) };
  const eye = (x: number, y: number, r: number, z: number): ZP[] => [ln(z, ell(x, y, r * 0.9, r * 1.1)), ln(z, ell(x, y + r * 0.1, r * 0.55)), ln(z, ell(x - r * 0.2, y - r * 0.25, r * 0.24))];
  const hill = (top: P3[]): string => spl(top, false) + 'L399 399L-10 399Z';
  const FAR = hill([[-10, 196], [90, 170], [190, 190], [290, 164], [399, 186]]);
  const MID = hill([[-10, 232], [110, 212], [240, 226], [399, 208]]);
  const GROUND = hill([[-10, 252], [140, 244], [280, 250], [399, 244]]);
  const BL = 'M92 258L308 258L392 392L8 392Z';

  // a person sitting cross-legged: returns the pieces, grouped for the steps
  interface Person { head: ZP[]; body: ZP[]; limbs: ZP[]; hair: ZP[]; face: ZP[]; deco: ZP[] }
  const person = (kind: 'mum' | 'dad' | 'girl', cx: number, y: number, s: number): Person => {
    const T = (d: string): string => place(d, cx, y, s);
    const P = (pts: P3[]): string => T(spl(pts));
    const HEAD = P([[0, -2], [20, 2], [27, 24], [20, 44], [0, 50], [-20, 44], [-27, 24], [-20, 2]].map((p) => [p[0], p[1] + 0] as P3));
    const TORSO = P([[-24, 50], [24, 50], [32, 90], [38, 120, 1], [-38, 120, 1], [-32, 90]]);
    const LEG_A = T(tube([[-36, 114], [-10, 134], [24, 144]], 26, 22));
    const LEG_B = T(tube([[36, 114], [10, 124], [-24, 142]], 26, 22));
    const ARM_L = T(tube([[-28, 62], [-44, 90], [-38, 116]], 15, 13));
    const ARM_R = T(tube([[28, 62], [44, 90], [38, 116]], 15, 13));
    const ARM_UP = T(tube([[28, 62], [50, 54], [56, 30]], 15, 13));
    const out: Person = { head: [], body: [], limbs: [], hair: [], face: [], deco: [] };
    out.head.push(sh(9, HEAD));
    out.body.push(sh(7, TORSO), sh(7.5, LEG_A), sh(7.6, LEG_B));
    out.limbs.push(sh(7.7, T(ell(30, 146, 12, 8))), sh(7.8, T(ell(-28, 145, 12, 8))), sh(8, ARM_L), sh(8, kind === 'girl' ? ARM_UP : ARM_R), sh(8.5, T(ell(-38, 118, 7.5))), sh(8.5, kind === 'girl' ? T(ell(56, 28, 8)) : T(ell(38, 118, 7.5))));
    out.face.push(...eye(cx - 10 * s, y + 24 * s, 5.5 * s, 9.6), ...eye(cx + 10 * s, y + 24 * s, 5.5 * s, 9.6), ln(9.6, T('M-6 36Q0 44 7 36')), ln(9.6, T('M-1 30L1 30')), ln(9.6, T(ell(-17, 36, 4.5, 3))), ln(9.6, T(ell(17, 36, 4.5, 3))));
    if (kind === 'mum') {
      out.hair.push(sh(8.8, P([[-30, 30], [-28, 2], [0, -6], [28, 2], [30, 30], [33, 56], [24, 64], [17, 50], [-17, 50], [-24, 64], [-33, 56]])));
      out.hair.push(sh(10.2, T('M-27 16Q-14 -4 0 -3Q14 -4 27 16Q14 6 4 10Q-6 2 -14 10Q-22 8 -27 16Z')));
      out.deco.push(sh(10.5, T(ell(0, 4, 50, 11))), sh(10.6, T('M-26 4Q-26 -22 0 -22Q26 -22 26 4Q0 -4 -26 4Z')), cl(10.7, T('M-26 -4Q0 6 26 -4V6Q0 14 -26 6Z'), T('M-26 4Q-26 -22 0 -22Q26 -22 26 4Q0 -4 -26 4Z')), sh(10.8, T(place(flower(0, 0, 9, 5, -90).petals, 18, -6, 1))), sh(10.9, T(ell(18, -6, 3))));
      out.deco.push(pat(7.1, dots(TORSO, { x: cx - 40 * s, y: y + 50 * s, w: 80 * s, h: 72 * s }, 12 * s, 1.6 * s)), cl(7.6, T('M-26 54Q0 66 26 54'), TORSO));
    } else if (kind === 'dad') {
      out.hair.push(sh(10.2, T('M-27 24Q-30 -6 0 -6Q30 -6 27 24Q20 8 8 12Q0 4 -8 12Q-20 8 -27 24Z')), sh(9.2, T(ell(-27, 28, 5, 8))), sh(9.2, T(ell(27, 28, 5, 8))));
      out.deco.push(ln(9.7, T(ell(-11, 24, 9, 8))), ln(9.7, T(ell(11, 24, 9, 8))), ln(9.7, T('M-2 24H2')), ln(9.7, T('M-20 24L-27 22M20 24L27 22')));
      out.deco.push(pat(7.1, hatch(TORSO, { x: cx - 40 * s, y: y + 50 * s, w: 80 * s, h: 72 * s }, 0, 9 * s, 0.6)), pat(7.1, hatch(TORSO, { x: cx - 40 * s, y: y + 50 * s, w: 80 * s, h: 72 * s }, 90, 9 * s, 0.6)), ln(7.6, T('M-8 50L0 62L8 50')));
    } else {
      out.hair.push(sh(10.2, T('M-27 22Q-30 -6 0 -6Q30 -6 27 22Q18 6 6 12Q-4 4 -12 12Q-20 8 -27 22Z')), sh(9.2, T(puff(-26, 0, 11, 6, 1.1))), sh(9.2, T(puff(26, 0, 11, 6, 1.1))), sh(10.4, place(BOW, cx, y - 6 * s, 0.5 * s, 0)), sh(10.5, ell(cx, y - 6 * s, 3 * s)));
      out.deco.push(pat(7.1, dots(TORSO, { x: cx - 40 * s, y: y + 50 * s, w: 80 * s, h: 72 * s }, 12 * s, 1.5 * s)), cl(7.6, T('M-30 86Q0 98 30 86'), TORSO));
    }
    return out;
  };
  const mum = person('mum', 118, 164, 1);
  const dad = person('dad', 300, 160, 1);
  const girl = person('girl', 208, 196, 0.85);

  const steps: ZP[][] = [];
  steps.push(mum.head, mum.body, mum.limbs, mum.hair, mum.face, mum.deco);
  steps.push(dad.head, dad.body, dad.limbs, dad.hair, dad.face, dad.deco);
  steps.push(girl.head, girl.body, girl.limbs, girl.hair, girl.face, girl.deco);
  // the sandwich in the girl's hand
  steps.push([sh(9, 'M254 214L276 208L282 222L260 230Z'), ln(9.1, 'M256 220L278 214'), ln(9.1, 'M258 224L280 218')]);

  // the blanket
  steps.push([sh(3, BL)]);
  const rows: string[] = [], cols: string[] = [];
  for (let i = 1; i < 7; i++) {
    const t = Math.pow(i / 7, 1.25);
    const y = 258 + 134 * t;
    const xl = 92 - 84 * t, xr = 308 + 84 * t;
    rows.push(`M${F(xl)} ${F(y)}L${F(xr)} ${F(y)}`);
  }
  for (let i = 1; i < 12; i++) cols.push(`M${F(92 + (216 * i) / 12)} 258L${F(8 + (384 * i) / 12)} 392`);
  steps.push([pat(3.1, { d: rows.join(' '), clip: BL, w: 0.8 }), pat(3.1, { d: cols.join(' '), clip: BL, w: 0.8 })]);
  steps.push([cl(3.2, 'M104 268L296 268L376 380L24 380Z', BL, 1), ...[0, 1, 2, 3].map(() => ln(3.2, 'M0 0')).slice(0, 0)]);
  // basket
  const BASKET = 'M298 336Q296 372 306 384Q336 392 366 384Q376 372 374 336Z';
  steps.push([sh(5, BASKET), sh(5.1, ell(336, 336, 38, 9)), pat(5.2, bricks(BASKET, { x: 294, y: 342, w: 84, h: 48 }, 14, 7, 0.6))]);
  steps.push([ln(4.9, 'M302 334Q306 296 336 294Q366 296 370 334', 1), ln(4.9, 'M308 334Q310 304 336 302Q362 304 366 334', 1), sh(5.3, 'M312 332Q320 312 336 314Q352 312 360 332Q340 340 312 332Z'), sh(5.3, place(leafD(20, 6), 322, 326, 1, -60))]);
  // food
  steps.push([sh(5, ell(200, 372, 34, 10)), sh(5.1, ell(200, 369, 22, 6)), sh(5.2, 'M184 368L200 356L216 368Z'), ln(5.3, 'M188 366L212 366')]);
  steps.push([sh(5, 'M96 352A26 26 0 0 0 148 352Z'), ln(5.1, 'M102 352A20 20 0 0 0 142 352'), dot(5.2, 114, 362, 1.8), dot(5.2, 124, 368, 1.8), dot(5.2, 134, 362, 1.8), dot(5.2, 124, 358, 1.8)]);
  steps.push([sh(5, ell(250, 366, 12, 11)), ln(5.1, 'M250 356Q252 350 256 348'), sh(5.1, place(leafD(10, 3.5), 252, 352, 1, -30)), sh(5, ell(268, 378, 11, 10)), ln(5.1, 'M268 369Q270 363 274 361')]);
  steps.push([sh(5, 'M62 352V308Q62 300 70 300H78Q86 300 86 308V352Z'), sh(5.1, 'M66 300V292H82V300Z'), cl(5.2, 'M62 324H86M62 336H86', 'M62 352V308Q62 300 70 300H78Q86 300 86 308V352Z', 0.8)]);
  // dog
  const DOG_H = spl([[40, 306], [58, 312], [64, 330], [56, 346], [40, 350], [24, 346], [16, 330], [22, 312]]);
  steps.push([sh(7, DOG_H), sh(6, spl([[16, 346], [64, 346], [70, 384], [60, 392], [20, 392], [10, 384]])), sh(8, spl([[14, 320], [4, 330], [8, 352], [18, 346]])), sh(8, spl([[66, 320], [76, 330], [72, 352], [62, 346]]))]);
  steps.push([...eye(31, 326, 4.5, 8.6), ...eye(50, 326, 4.5, 8.6), sh(8.7, ell(40, 338, 9, 7)), dot(8.8, 40, 335, 3.4), ln(8.8, 'M40 338V343M33 346Q40 351 47 346'), sh(8.8, 'M38 346Q38 356 44 354Q46 348 44 346Z')]);
  steps.push([sh(6.5, ell(28, 390, 10, 6)), sh(6.5, ell(52, 390, 10, 6)), ln(6.6, 'M70 372Q94 370 88 346', 1), sh(5.5, tube([[68, 376], [84, 370], [90, 354]], 10, 6))]);
  // the world around
  steps.push([sh(1, FAR), sh(2, MID), sh(2.5, GROUND)]);
  steps.push([cl(1.1, 'M-10 214Q60 190 130 196M150 178Q220 180 290 168M300 170Q350 164 399 186M60 200Q160 210 260 194', FAR, 0.8), pat(1.2, hatch(FAR, { x: 0, y: 160, w: 400, h: 60 }, 75, 9, 0.5))]);
  const HEDGE = hedgeD(180, 399, 196, 252, 6);
  steps.push([sh(2.6, HEDGE), pat(2.7, leaves(HEDGE, { x: 180, y: 196, w: 220, h: 56 }, 17, 0.6))]);
  // tree
  const TRUNK = tube([[48, 262], [50, 200], [44, 150]], 34, 24);
  const CROWN = puff(56, 92, 72, 11, 1.1, -90);
  steps.push([sh(3.5, TRUNK), cl(3.6, 'M40 250Q44 220 40 190M58 252Q56 220 58 196M48 170Q52 160 48 150', TRUNK, 0.8)]);
  steps.push([sh(4, CROWN), pat(4.1, leaves(CROWN, { x: -20, y: 20, w: 150, h: 150 }, 19, 0.6))]);
  steps.push([sh(4.5, ell(30, 120, 7)), sh(4.5, ell(94, 70, 7)), sh(4.5, ell(70, 138, 7)), sh(4.5, ell(24, 70, 7)), ln(4.6, 'M30 113Q32 108 36 108M94 63Q96 58 100 58M70 131Q72 126 76 126M24 63Q26 58 30 58')]);
  // sun and sky
  steps.push([sh(0.8, ell(334, 62, 26)), ln(0.7, rays(334, 62, 26, 14, 24, 14, 0)), dot(0.9, 326, 58, 2.4), dot(0.9, 342, 58, 2.4), ln(0.9, 'M324 70Q334 80 344 70')]);
  steps.push([sh(0.5, cloud(130, 74, 100, 0)), ln(0.6, cloudCurls(130, 74, 100, 0)), sh(0.5, cloud(230, 30, 70, 1)), ln(0.6, cloudCurls(230, 30, 70, 1)), sh(0.5, cloud(264, 120, 70, 2))]);
  const b1 = birdParts(210, 130, 0.6, -6);
  steps.push([ln(0.9, b1[0]), sh(1, b1[1]), sh(1.1, b1[2]), sh(1.1, b1[3]), sh(1.2, b1[4]), ln(0.8, 'M300 120Q306 112 312 120Q318 112 324 120'), ln(0.8, 'M370 130Q375 124 380 130Q385 124 390 130')]);
  // flowers, butterflies, tufts
  const fl = (x: number, y: number, r: number, n: number, z: number, len = 26): ZP[] => {
    const f = flower(x, y, r, n, -90);
    return [sh(z, f.petals), sh(z + 0.1, f.mid), ln(z - 0.1, `M${x} ${F(y + r * 0.4)}Q${x + 3} ${y + len * 0.6} ${x - 1} ${y + len}`), sh(z - 0.1, place(leafD(r * 1.2, r * 0.4), x, y + len * 0.6, 1, 30))];
  };
  steps.push([...fl(26, 270, 10, 6, 3.2), ...fl(60, 290, 9, 5, 3.2, 20), ...fl(378, 276, 10, 6, 3.2), ...fl(352, 300, 9, 5, 3.2, 20)]);
  const b2 = butterfly(40, 226, 0.7, -15), b3 = butterfly(360, 236, 0.75, 20);
  steps.push([ln(8, b2.wings), ln(8, b2.body), ln(8, b2.feel), ln(8, b3.wings), ln(8, b3.body), ln(8, b3.feel)]);
  steps.push([ln(8, b2.spots), ln(8, b3.spots), ...[[86, 276], [334, 266], [14, 330], [388, 340]].map(([x, y]) => sh(3.3, tuft(x, y, 1)))]);
  return S.done('kids-picnic', 'Gesinspiknik in die park', 'A family picnic in the park', steps);
};

export const SCENES_KIDS: Lesson[] = [
  lazyLesson(['kids-girl-bunny', 'Meisie met haar haasie', 'A girl hugging her bunny'], 400, girlBunny),
  lazyLesson(['kids-run-tree', 'Kinders hardloop by die glimlagboom', 'Children running past the smiling tree'], 400, runners),
  lazyLesson(['kids-fetch-dog', 'Seun speel gaps-gaps met sy hond', 'A boy playing fetch with his dog'], 400, fetchGame),
  lazyLesson(['kids-kite-hill', 'Twee kinders vlieg ’n vlieër', 'Two children flying a kite'], 400, kiteHill),
  lazyLesson(['kids-rain-puddles', 'Reëndag, plasse en ’n reënboog', 'A rainy day with puddles and a rainbow'], 400, rainDay),
  lazyLesson(['kids-picnic', 'Gesinspiknik in die park', 'A family picnic in the park'], 400, picnic)
];
