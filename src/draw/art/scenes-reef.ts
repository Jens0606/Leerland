// @ts-nocheck -- generated-style art code: shapes are checked by the picture tests and by looking at them
// Under the sea: six big scenes on a square of 400 (a coral reef with a turtle, an octopus and a seahorse,
// a whale with a boat, a friendly shark with a treasure chest, a crab on the beach, three jumping dolphins).
// Everything is drawn with small helpers (smooth curves through points, ribbons, bubbles, clouds, fish ...).
// A scene is built in layers: a shape in front hides the lines of the shapes behind it (see `Scene`), so
// every closed shape stays closed and nothing runs through something that stands in front of it.
import { bricks, dots, ellipsePath, scales, waves } from '../pattern';
import type { Lesson, Piece } from '../lessons';
import { lazyLesson } from './lazy';

// ---------------------------------------------------------------- geometry

type Pt = [number, number];
type SP = [number, number] | [number, number, number]; // a third number 1 = a sharp corner
const f = (n: number): string => String(Math.round(n * 10) / 10);
const rad = (d: number): number => (d * Math.PI) / 180;
const PI2 = Math.PI * 2;

interface Seg {
  c: 'M' | 'L' | 'C' | 'Q' | 'A' | 'Z';
  v: number[];
}

/** A path as absolute segments (M L C Q A Z; the relative and short forms are turned into these). */
function parse(d: string): Seg[] {
  const tk = d.match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g) ?? [];
  const out: Seg[] = [];
  let i = 0;
  let cx = 0;
  let cy = 0;
  let sx = 0;
  let sy = 0;
  let lcx = 0;
  let lcy = 0;
  let last = '';
  let cmd = '';
  const num = (): number => Number(tk[i++]);
  while (i < tk.length) {
    if (/[a-zA-Z]/.test(tk[i])) cmd = tk[i++];
    else if (cmd === 'M') cmd = 'L';
    else if (cmd === 'm') cmd = 'l';
    else if (cmd === 'Z' || cmd === 'z') break;
    const up = cmd.toUpperCase();
    const rel = cmd !== up;
    const ox = rel ? cx : 0;
    const oy = rel ? cy : 0;
    if (up === 'Z') {
      out.push({ c: 'Z', v: [] });
      cx = sx;
      cy = sy;
      last = 'Z';
      continue;
    }
    switch (up) {
      case 'M': {
        const x = num() + ox;
        const y = num() + oy;
        out.push({ c: 'M', v: [x, y] });
        cx = sx = x;
        cy = sy = y;
        break;
      }
      case 'L': {
        const x = num() + ox;
        const y = num() + oy;
        out.push({ c: 'L', v: [x, y] });
        cx = x;
        cy = y;
        break;
      }
      case 'H': {
        const x = num() + ox;
        out.push({ c: 'L', v: [x, cy] });
        cx = x;
        break;
      }
      case 'V': {
        const y = num() + oy;
        out.push({ c: 'L', v: [cx, y] });
        cy = y;
        break;
      }
      case 'C': {
        const v = [num() + ox, num() + oy, num() + ox, num() + oy, num() + ox, num() + oy];
        out.push({ c: 'C', v });
        lcx = v[2];
        lcy = v[3];
        cx = v[4];
        cy = v[5];
        break;
      }
      case 'S': {
        const [c1x, c1y] = last === 'C' ? [2 * cx - lcx, 2 * cy - lcy] : [cx, cy];
        const v = [c1x, c1y, num() + ox, num() + oy, num() + ox, num() + oy];
        out.push({ c: 'C', v });
        lcx = v[2];
        lcy = v[3];
        cx = v[4];
        cy = v[5];
        break;
      }
      case 'Q': {
        const v = [num() + ox, num() + oy, num() + ox, num() + oy];
        out.push({ c: 'Q', v });
        lcx = v[0];
        lcy = v[1];
        cx = v[2];
        cy = v[3];
        break;
      }
      case 'T': {
        const [qx, qy] = last === 'Q' ? [2 * cx - lcx, 2 * cy - lcy] : [cx, cy];
        const v = [qx, qy, num() + ox, num() + oy];
        out.push({ c: 'Q', v });
        lcx = qx;
        lcy = qy;
        cx = v[2];
        cy = v[3];
        break;
      }
      case 'A': {
        const v = [num(), num(), num(), num(), num(), num() + ox, num() + oy];
        out.push({ c: 'A', v });
        cx = v[5];
        cy = v[6];
        break;
      }
      default:
        i = tk.length;
    }
    last = up === 'S' ? 'C' : up === 'T' ? 'Q' : up;
  }
  return out;
}

const ser = (segs: Seg[]): string =>
  segs
    .map((s) => {
      if (s.c === 'Z') return 'Z';
      if (s.c === 'A') return `A${f(s.v[0])} ${f(s.v[1])} ${f(s.v[2])} ${s.v[3]} ${s.v[4]} ${f(s.v[5])} ${f(s.v[6])}`;
      const p: string[] = [];
      for (let k = 0; k < s.v.length; k += 2) p.push(`${f(s.v[k])} ${f(s.v[k + 1])}`);
      return s.c + p.join(' ');
    })
    .join('');

interface Tf {
  /** scale */
  s?: number;
  /** rotation in degrees (clockwise on the screen) */
  rot?: number;
  /** mirror left-right (before the rotation) */
  fx?: boolean;
  /** bend along an arc: the curvature (1 / radius), bending the back upwards */
  bend?: number;
  x?: number;
  y?: number;
}

function mapPt(t: Tf): (x: number, y: number) => Pt {
  const s = t.s ?? 1;
  const c = Math.cos(rad(t.rot ?? 0));
  const sn = Math.sin(rad(t.rot ?? 0));
  return (x0, y0) => {
    let x = x0;
    let y = y0;
    if (t.bend) {
      const R = 1 / t.bend;
      const th = x * t.bend;
      const rho = R - y;
      x = rho * Math.sin(th);
      y = R - rho * Math.cos(th);
    }
    const px = (t.fx ? -x : x) * s;
    const py = y * s;
    return [px * c - py * sn + (t.x ?? 0), px * sn + py * c + (t.y ?? 0)];
  };
}

function xfSegs(segs: Seg[], t: Tf): Seg[] {
  const m = mapPt(t);
  const s = t.s ?? 1;
  return segs.map((g) => {
    if (g.c === 'Z') return g;
    if (g.c === 'A') {
      const [x, y] = m(g.v[5], g.v[6]);
      const rot = t.fx ? (t.rot ?? 0) - g.v[2] : (t.rot ?? 0) + g.v[2];
      return { c: 'A', v: [g.v[0] * s, g.v[1] * s, rot, g.v[3], t.fx ? 1 - g.v[4] : g.v[4], x, y] };
    }
    const v: number[] = [];
    for (let k = 0; k < g.v.length; k += 2) v.push(...m(g.v[k], g.v[k + 1]));
    return { c: g.c, v };
  });
}

/** Moves, scales, turns and mirrors a path. */
const tf = (d: string, t: Tf): string => ser(xfSegs(parse(d), t));
const tfPiece = (p: Piece, t: Tf): Piece => ({ ...p, d: tf(p.d, t), ...(p.clip ? { clip: tf(p.clip, t) } : {}) });
const tfPieces = (ps: Piece[], t: Tf): Piece[] => ps.map((p) => tfPiece(p, t));
const mp = (t: Tf, x: number, y: number): Pt => mapPt(t)(x, y);

/** Points along one segment (the end point is the last one). */
function segPts(cur: Pt, g: Seg, n: number): Pt[] {
  const out: Pt[] = [];
  const v = g.v;
  if (g.c === 'L' || g.c === 'M') {
    if (n <= 1 || g.c === 'M') return [[v[0], v[1]]];
    for (let k = 1; k <= n; k++) out.push([cur[0] + ((v[0] - cur[0]) * k) / n, cur[1] + ((v[1] - cur[1]) * k) / n]);
    return out;
  }
  if (g.c === 'Q') {
    for (let k = 1; k <= n; k++) {
      const t = k / n;
      const u = 1 - t;
      out.push([u * u * cur[0] + 2 * u * t * v[0] + t * t * v[2], u * u * cur[1] + 2 * u * t * v[1] + t * t * v[3]]);
    }
    return out;
  }
  if (g.c === 'C') {
    for (let k = 1; k <= n; k++) {
      const t = k / n;
      const u = 1 - t;
      out.push([
        u * u * u * cur[0] + 3 * u * u * t * v[0] + 3 * u * t * t * v[2] + t * t * t * v[4],
        u * u * u * cur[1] + 3 * u * u * t * v[1] + 3 * u * t * t * v[3] + t * t * t * v[5],
      ]);
    }
    return out;
  }
  if (g.c === 'A') {
    let [rx, ry] = [Math.abs(v[0]), Math.abs(v[1])];
    const phi = rad(v[2]);
    const [fa, fs, x2, y2] = [v[3], v[4], v[5], v[6]];
    const [x1, y1] = cur;
    if (!rx || !ry) return [[x2, y2]];
    const cp = Math.cos(phi);
    const sp = Math.sin(phi);
    const dx = (x1 - x2) / 2;
    const dy = (y1 - y2) / 2;
    const x1p = cp * dx + sp * dy;
    const y1p = -sp * dx + cp * dy;
    const lam = (x1p * x1p) / (rx * rx) + (y1p * y1p) / (ry * ry);
    if (lam > 1) {
      rx *= Math.sqrt(lam);
      ry *= Math.sqrt(lam);
    }
    const num = rx * rx * ry * ry - rx * rx * y1p * y1p - ry * ry * x1p * x1p;
    const den = rx * rx * y1p * y1p + ry * ry * x1p * x1p;
    const co = Math.sqrt(Math.max(0, num / den)) * (fa === fs ? -1 : 1);
    const cxp = (co * rx * y1p) / ry;
    const cyp = (-co * ry * x1p) / rx;
    const cx = cp * cxp - sp * cyp + (x1 + x2) / 2;
    const cy = sp * cxp + cp * cyp + (y1 + y2) / 2;
    const th1 = Math.atan2((y1p - cyp) / ry, (x1p - cxp) / rx);
    const th2 = Math.atan2((-y1p - cyp) / ry, (-x1p - cxp) / rx);
    let dth = th2 - th1;
    if (!fs && dth > 0) dth -= PI2;
    if (fs && dth < 0) dth += PI2;
    for (let k = 1; k <= n; k++) {
      const th = th1 + (dth * k) / n;
      out.push([cx + rx * Math.cos(th) * cp - ry * Math.sin(th) * sp, cy + rx * Math.cos(th) * sp + ry * Math.sin(th) * cp]);
    }
    return out;
  }
  return out;
}

/** The sub-paths of a path as lists of points (each curve cut into small steps). */
function flatten(d: string, per = 16): Pt[][] {
  const polys: Pt[][] = [];
  let cur: Pt = [0, 0];
  let start: Pt = [0, 0];
  let poly: Pt[] = [];
  for (const g of parse(d)) {
    if (g.c === 'M') {
      if (poly.length) polys.push(poly);
      cur = start = [g.v[0], g.v[1]];
      poly = [cur];
    } else if (g.c === 'Z') {
      cur = start;
    } else {
      const pts = segPts(cur, g, per);
      poly.push(...pts);
      cur = pts[pts.length - 1];
    }
  }
  if (poly.length) polys.push(poly);
  return polys;
}

interface Shape {
  polys: Pt[][];
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}
const boxOf = (polys: Pt[][]): [number, number, number, number] => {
  let [x0, y0, x1, y1] = [1e9, 1e9, -1e9, -1e9];
  for (const p of polys) for (const [x, y] of p) (x0 = Math.min(x0, x)), (x1 = Math.max(x1, x)), (y0 = Math.min(y0, y)), (y1 = Math.max(y1, y));
  return [x0, y0, x1, y1];
};
const shapeOf = (ds: string[]): Shape => {
  const polys = ds.flatMap((d) => flatten(d, 24));
  const [x0, y0, x1, y1] = boxOf(polys);
  return { polys, x0, y0, x1, y1 };
};
function inShape(sh: Shape, x: number, y: number): boolean {
  if (x < sh.x0 || x > sh.x1 || y < sh.y0 || y > sh.y1) return false;
  let ins = false;
  for (const p of sh.polys) {
    for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
      const [xi, yi] = p[i];
      const [xj, yj] = p[j];
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) ins = !ins;
    }
  }
  return ins;
}

/** Where a vertical line at x meets the outline: the highest and the lowest y. */
function yRange(d: string | string[], x: number): [number, number] {
  let lo = 1e9;
  let hi = -1e9;
  for (const p of (Array.isArray(d) ? d : [d]).flatMap((s) => flatten(s, 40))) {
    for (let i = 0; i < p.length; i++) {
      const [x1, y1] = p[i];
      const [x2, y2] = p[(i + 1) % p.length];
      if ((x1 <= x && x2 >= x) || (x2 <= x && x1 >= x)) {
        const t = x2 === x1 ? 0 : (x - x1) / (x2 - x1);
        const y = y1 + (y2 - y1) * t;
        lo = Math.min(lo, y);
        hi = Math.max(hi, y);
      }
    }
  }
  return [lo, hi];
}
// ---------------------------------------------------------------- smooth curves through points

/** A smooth closed (or open) curve through the points; a point with a third number 1 is a sharp corner. */
function smooth(pts: SP[], closed = true, k = 1): string {
  const n = pts.length;
  const at = (i: number): SP => (closed ? pts[((i % n) + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = at(i - 1);
    const p1 = at(i);
    const p2 = at(i + 1);
    const p3 = at(i + 2);
    const c1: Pt = p1[2] ? [p1[0] + (p2[0] - p1[0]) / 3, p1[1] + (p2[1] - p1[1]) / 3] : [p1[0] + ((p2[0] - p0[0]) / 6) * k, p1[1] + ((p2[1] - p0[1]) / 6) * k];
    const c2: Pt = p2[2] ? [p2[0] - (p2[0] - p1[0]) / 3, p2[1] - (p2[1] - p1[1]) / 3] : [p2[0] - ((p3[0] - p1[0]) / 6) * k, p2[1] - ((p3[1] - p1[1]) / 6) * k];
    d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + (closed ? 'Z' : '');
}

/** Dense points along an open smooth curve through the points. */
function along(pts: Pt[], per = 12): Pt[] {
  const out: Pt[] = [pts[0]];
  const n = pts.length;
  for (let i = 0; i < n - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(n - 1, i + 2)];
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    out.push(...segPts(p1, { c: 'C', v: [...c1, ...c2, ...p2] }, per));
  }
  return out;
}

/** Evenly spaced points (about `step` apart) along a smooth curve through the points, with the direction there. */
function walk(pts: Pt[], step: number): Array<{ x: number; y: number; a: number; t: number }> {
  const dense = along(pts, 24);
  const out: Array<{ x: number; y: number; a: number; t: number }> = [];
  let total = 0;
  for (let i = 1; i < dense.length; i++) total += Math.hypot(dense[i][0] - dense[i - 1][0], dense[i][1] - dense[i - 1][1]);
  let acc = 0;
  let run = 0;
  for (let i = 1; i < dense.length; i++) {
    const seg = Math.hypot(dense[i][0] - dense[i - 1][0], dense[i][1] - dense[i - 1][1]);
    acc += seg;
    run += seg;
    if (acc >= step) {
      acc = 0;
      const a = Math.atan2(dense[i][1] - dense[i - 1][1], dense[i][0] - dense[i - 1][0]);
      out.push({ x: dense[i][0], y: dense[i][1], a, t: run / total });
    }
  }
  return out;
}

/** The outline of a ribbon along a curve: width goes from w0 (start) to w1 (end), the tip is round. open = no base line. */
function ribbon(spine: Pt[], w0: number, w1: number, open = false, step = 7, bulge = 0): string {
  const dense = along(spine, 20);
  const pts: Pt[] = [dense[0]];
  let acc = 0;
  for (let i = 1; i < dense.length; i++) {
    acc += Math.hypot(dense[i][0] - dense[i - 1][0], dense[i][1] - dense[i - 1][1]);
    if (acc >= step) {
      pts.push(dense[i]);
      acc = 0;
    }
  }
  if (acc > step * 0.4) pts.push(dense[dense.length - 1]);
  const n = pts.length;
  const L: SP[] = [];
  const R: SP[] = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)];
    const b = pts[Math.min(n - 1, i + 1)];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = -(b[1] - a[1]) / len;
    const ny = (b[0] - a[0]) / len;
    const w = (w0 + (w1 - w0) * (i / (n - 1)) + bulge * Math.sin(Math.PI * (i / (n - 1)))) / 2;
    const sharp = open || (i !== 0) ? undefined : 1;
    L.push(sharp ? [pts[i][0] + nx * w, pts[i][1] + ny * w, 1] : [pts[i][0] + nx * w, pts[i][1] + ny * w]);
    R.push(sharp ? [pts[i][0] - nx * w, pts[i][1] - ny * w, 1] : [pts[i][0] - nx * w, pts[i][1] - ny * w]);
  }
  const e = pts[n - 1];
  const a = pts[n - 2];
  const dl = Math.hypot(e[0] - a[0], e[1] - a[1]) || 1;
  const ux = (e[0] - a[0]) / dl;
  const uy = (e[1] - a[1]) / dl;
  const hw = w1 / 2;
  const cap: SP[] = [];
  if (hw > 0.8) {
    const lx = L[n - 1][0] - e[0];
    const ly = L[n - 1][1] - e[1];
    for (let k = 1; k <= 3; k++) {
      const th = (Math.PI * k) / 4;
      cap.push([e[0] + lx * Math.cos(th) + ux * hw * Math.sin(th), e[1] + ly * Math.cos(th) + uy * hw * Math.sin(th)]);
    }
  }
  return smooth([...L, ...cap, ...R.reverse()], !open);
}

// ---------------------------------------------------------------- pieces and scenes

type Z = Piece & { z?: number };
const P = (d: string, w?: number): Piece => (w ? { d, w } : { d });
const circ = (x: number, y: number, r: number): string => ellipsePath(x, y, r, r);
const DOT = (x: number, y: number, r: number): Piece => ({ d: circ(x, y, r), dot: true });
/** A set of pieces with a layer number: a higher number is in front. */
const Zp = (z: number, ...ps: Array<Piece | Piece[] | Piece[][]>): Z[] => (ps.flat(2) as Piece[]).map((p) => ({ ...p, z }));
interface Thing {
  /** the layer, set when it is registered */
  z?: number;
  /** outline(s) that hide what is behind */
  sil: string[];
  /** the pieces, in groups (the order a child draws them in) */
  g: Record<string, Piece[]>;
}

class Scene {
  private occ: Array<{ z: number; sh: Shape }> = [];
  steps: Z[][] = [];
  /** the outlines of something that hides what lies behind it (layer z) */
  sil(z: number, ...ds: string[]): void {
    this.occ.push({ z, sh: shapeOf(ds) });
  }
  step(...parts: Array<Z | Z[] | Z[][]>): void {
    this.steps.push((parts as unknown[]).flat(3) as Z[]);
  }
  private cut(p: Z): Piece | null {
    const z = p.z ?? 0;
    const ocs = this.occ.filter((o) => o.z > z);
    const { z: _z, ...q } = p;
    void _z;
    if (!ocs.length) return q;
    if (p.clip !== undefined || p.dot) {
      // the little shapes of a pattern: lose those that fall under a shape in front
      const parts = p.d.split(/(?=M)/).filter((s) => s.trim());
      const keep: string[] = [];
      for (const part of parts) {
        const pts = flatten(part, 3)[0] ?? [];
        const [x0, y0, x1, y1] = boxOf([pts]);
        const probes: Pt[] = [[(x0 + x1) / 2, (y0 + y1) / 2], [x0, y0], [x1, y1], [x0, y1], [x1, y0], ...pts.filter((_, i) => i % 3 === 0)];
        if (!ocs.some((o) => probes.some(([x, y]) => inShape(o.sh, x, y)))) keep.push(part);
      }
      return keep.length ? { ...q, d: keep.join('') } : null;
    }
    const segs = parse(p.d);
    const [bx0, by0, bx1, by1] = boxOf(flatten(p.d, 6));
    const near = ocs.filter((o) => o.sh.x1 >= bx0 - 2 && o.sh.x0 <= bx1 + 2 && o.sh.y1 >= by0 - 2 && o.sh.y0 <= by1 + 2);
    if (!near.length) return q;
    const hit = (x: number, y: number): boolean => near.some((o) => inShape(o.sh, x, y));
    let out = '';
    let cur: Pt = [0, 0];
    let start: Pt = [0, 0];
    let down = false;
    for (const g0 of segs) {
      let g = g0;
      if (g.c === 'M') {
        cur = start = [g.v[0], g.v[1]];
        down = false;
        continue;
      }
      if (g.c === 'Z') g = { c: 'L', v: [start[0], start[1]] };
      let n = 24;
      if (g.c === 'L') n = Math.max(2, Math.ceil(Math.hypot(g.v[0] - cur[0], g.v[1] - cur[1]) / 1.2));
      else if (g.c === 'A') n = 90;
      else {
        let len = 0;
        let px = cur[0];
        let py = cur[1];
        for (let k = 0; k < g.v.length; k += 2) (len += Math.hypot(g.v[k] - px, g.v[k + 1] - py)), (px = g.v[k]), (py = g.v[k + 1]);
        n = Math.max(8, Math.min(300, Math.ceil(len / 1.4)));
      }
      const pts = [cur, ...segPts(cur, g, n)];
      const flags = pts.map(([x, y]) => hit(x, y));
      if (!flags.some((b) => b)) {
        if (!down) {
          out += `M${f(cur[0])} ${f(cur[1])}`;
          down = true;
        }
        out += ser([g]);
        cur = pts[pts.length - 1];
        continue;
      }
      for (let i = 1; i < pts.length; i++) {
        const prev = pts[i - 1];
        const pt = pts[i];
        const pin = flags[i - 1];
        const ins = flags[i];
        if (!pin && !ins) {
          if (!down) {
            out += `M${f(prev[0])} ${f(prev[1])}`;
            down = true;
          }
          out += `L${f(pt[0])} ${f(pt[1])}`;
        } else if (!pin && ins) {
          let [a, b] = [prev, pt];
          for (let k = 0; k < 8; k++) {
            const m: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
            if (hit(m[0], m[1])) b = m;
            else a = m;
          }
          if (!down) {
            out += `M${f(prev[0])} ${f(prev[1])}`;
            down = true;
          }
          out += `L${f(a[0])} ${f(a[1])}`;
          down = false;
        } else if (pin && !ins) {
          let [a, b] = [prev, pt];
          for (let k = 0; k < 8; k++) {
            const m: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
            if (hit(m[0], m[1])) a = m;
            else b = m;
          }
          out += `M${f(b[0])} ${f(b[1])}L${f(pt[0])} ${f(pt[1])}`;
          down = true;
        }
      }
      cur = pts[pts.length - 1];
      if (flags[flags.length - 1]) down = false;
    }
    return out ? { ...q, d: out } : null;
  }
  lesson(id: string, af: string, en: string): Lesson {
    // The cutting is the slow part (seconds for all the scenes together, which froze the screen when the drawing code
    // loaded): it is done the first time the picture's steps are asked for, that is when the picture is opened.
    const build = (): Piece[][] => {
      const cut = this.steps.map((st) => st.map((p) => this.cut(p)).filter((p): p is Piece => p !== null)).filter((st) => st.length > 0);
      // a step is a chunk a child can copy: more than 14 pieces are split in parts of about 12
      const steps: Piece[][] = [];
      // nothing is further away than the page (lines that run off the page end at its edge)
      const edge = (d: string): string => d.replace(/-?\d*\.?\d+/g, (m) => (Number(m) > 399.9 ? '399.9' : m));
      for (const st of cut.map((c) => c.map((p) => ({ ...p, d: edge(p.d), ...(p.clip ? { clip: edge(p.clip) } : {}) })))) {
        const parts = st.length > 14 ? Math.ceil(st.length / 12) : 1;
        const size = Math.ceil(st.length / parts);
        for (let i = 0; i < st.length; i += size) steps.push(st.slice(i, i + size));
      }
      return steps;
    };
    let steps: Piece[][] | null = null;
    return { id, af, en, level: 4, size: 400, get steps() { return (steps ??= build()); } };
  }
}

// ---------------------------------------------------------------- shapes that come back in the scenes

const mapThing = (t: Thing, tr: Tf): Thing => ({ sil: t.sil.map((d) => tf(d, tr)), g: Object.fromEntries(Object.entries(t.g).map(([k, v]) => [k, tfPieces(v, tr)])) });

/** An eye: a ring, a big pupil and a little shine. */
const eye = (x: number, y: number, r: number, look = 0.15): Piece[] => {
  const ps: Piece[] = [P(circ(x, y, r))];
  ps.push(DOT(x + r * look, y + r * 0.08, r * 0.58));
  return ps;
};

/** Rows of rings (bubbles in a pattern, spots). */
const ringsIn = (clip: string, x0: number, y0: number, w: number, h: number, gap: number, r: number, w2 = 0.7): Piece => {
  const parts: string[] = [];
  for (let j = 0, y = y0; y < y0 + h; j++, y += gap * 0.87) for (let x = x0 + (j % 2 ? gap / 2 : 0); x < x0 + w; x += gap) parts.push(circ(x, y, r));
  return { d: parts.join(''), clip, w: w2 };
};

/** Hexagons side by side (the plates of a shell), clipped by the shape. */
function hexgrid(clip: string, x0: number, y0: number, w: number, h: number, s: number, ox = 0, oy = 0, wt = 1): Piece {
  const hh = (s * Math.sqrt(3)) / 2;
  const parts: string[] = [];
  const rows = Math.ceil(h / (1.5 * s)) + 2;
  const cols = Math.ceil(w / (2 * hh)) + 2;
  for (let j = 0; j <= rows; j++) {
    const cy = y0 + oy + j * 1.5 * s;
    const sh = j % 2 ? hh : 0;
    for (let i = -1; i <= cols; i++) {
      const cx = x0 + ox + i * 2 * hh + sh;
      parts.push(`M${f(cx - hh)} ${f(cy - s / 2)}L${f(cx)} ${f(cy - s)}L${f(cx + hh)} ${f(cy - s / 2)}`);
      parts.push(`M${f(cx - hh)} ${f(cy - s / 2)}V${f(cy + s / 2)}`);
    }
  }
  return { d: parts.join(''), clip, w: wt };
}

/** A fish, facing right, 100 long (nose at x 50), h = half the height of the body. */
interface FishOpt {
  h?: number;
  fork?: number;
  spread?: number;
  look?: number;
  stripes?: number[];
  spots?: boolean;
  scalesR?: number;
  dorsal?: number;
  fins?: boolean;
  smile?: boolean;
  eyeR?: number;
  tailLine?: boolean;
  beak?: boolean;
}
function fishThing(o: FishOpt = {}): Thing {
  const h = o.h ?? 26;
  const fork = o.fork ?? -46;
  const sp = o.spread ?? 0.95;
  const body = smooth([
    [50, 0],
    [32, -0.78 * h],
    [4, -h],
    [-22, -0.62 * h],
    [-36, -0.2 * h],
    [-58, -sp * h, 1],
    [fork, 0, 1],
    [-58, sp * h, 1],
    [-36, 0.2 * h],
    [-22, 0.62 * h],
    [4, h],
    [32, 0.78 * h],
  ]);
  const g: Record<string, Piece[]> = { body: [P(body)], face: [], fins: [], pattern: [] };
  const tailTop = yRange(body, -36);
  const tailLn = `M-36 ${f(tailTop[0])} Q-31 0 -36 ${f(tailTop[1])}`;
  if (o.tailLine !== false) g.body.push(P(tailLn, 0.9));
  // eye and mouth
  const er = o.eyeR ?? Math.max(4, h * 0.2);
  g.face.push(...eye(31, -0.18 * h, er, o.look ?? 0.2));
  if (o.smile !== false) g.face.push(P(`M50 ${f(0.02 * h)} Q42 ${f(0.22 * h)} 37 ${f(0.16 * h)}`, 0.8));
  // gill
  const gx = 17;
  const gr = yRange(body, gx);
  g.face.push(P(`M${gx} ${f(gr[0] + h * 0.25)} Q${gx - 7} 0 ${gx} ${f(gr[1] - h * 0.25)}`, 0.8));
  if (o.fins !== false) {
    // dorsal and belly fins: they start and end on the outline
    const dh = (o.dorsal ?? 0.55) * h;
    const x1 = 18;
    const x2 = -16;
    const a = yRange(body, x1);
    const b = yRange(body, x2);
    g.fins.push(P(`M${x1} ${f(a[0])} Q${x1 - 8} ${f(a[0] - dh * 1.05)} ${x2 - 8} ${f(b[0] - dh * 1.15)} Q${x2 + 2} ${f(b[0] - dh * 0.35)} ${x2} ${f(b[0])}`));
    g.fins.push(P(`M${x1 - 6} ${f(a[0] - 1)} Q${x1 - 10} ${f(a[0] - dh * 0.5)} ${x1 - 14} ${f(a[0] - dh * 0.62)}`, 0.7));
    const c = yRange(body, 8);
    const d2 = yRange(body, -12);
    g.fins.push(P(`M8 ${f(c[1])} Q0 ${f(c[1] + dh * 0.8)} -14 ${f(d2[1] + dh * 0.9)} Q-10 ${f(d2[1] + dh * 0.3)} -12 ${f(d2[1])}`));
  }
  // patterns
  for (const x of o.stripes ?? []) {
    const r = yRange(body, x);
    g.pattern.push(P(`M${x} ${f(r[0])} Q${x + 6} 0 ${x} ${f(r[1])}`, 1));
  }
  if (o.spots) {
    const cl = body;
    g.pattern.push(ringsIn(cl, -30, -0.55 * h, 60, 1.1 * h, h * 0.52, h * 0.11, 0.8));
  }
  if (o.scalesR) g.pattern.push(scales(body, { x: -34, y: -0.8 * h, w: 78, h: 1.6 * h }, o.scalesR, 0.6));
  return { sil: [body], g };
}

/** Seaweed: a few leaf blades with a middle vein, standing on the ground at (x, y). Back to front. */
function kelp(x: number, y: number, hgt: number, w: number, lean = 0, n = 3): Thing[] {
  const out: Thing[] = [];
  const specs = n === 2 ? [[-0.75, 0.8, -1], [0.75, 1, 1]] : [[-1.05, 0.7, -1], [1.05, 0.8, 1], [0, 1, 0.6]];
  for (const [dx, hs, sw] of specs) {
    const hh = hgt * hs;
    const bx = x + dx * w;
    const pts: Pt[] = [[bx, y + 3], [bx + lean * 0.25 + sw * 8 + dx * 2, y - hh * 0.28], [bx + lean * 0.5 - sw * 8 + dx * 4, y - hh * 0.55], [bx + lean * 0.75 + sw * 8 + dx * 6, y - hh * 0.8], [bx + lean + sw * 2 + dx * 8, y - hh]];
    const d = ribbon(pts, w * 0.75, w * 0.3, false, 6, w * 0.3);
    const dense = along(pts, 14);
    const vein = smooth(dense.filter((_, i) => i % 7 === 0).slice(1, Math.floor(dense.length / 7.9)), false);
    out.push({ sil: [d], g: { all: [P(d), P(vein, 0.8)] } });
  }
  return out;
}

/** A brain coral: a dome on the ground with winding lines. */
function brainCoral(x: number, y: number, r: number): Thing {
  const d = `M${f(x - r)} ${f(y + 4)} C${f(x - r)} ${f(y - r * 1.05)} ${f(x + r)} ${f(y - r * 1.05)} ${f(x + r)} ${f(y + 4)}Z`;
  return { sil: [d], g: { all: [P(d), waves(d, { x: x - r, y: y - r * 0.9, w: 2 * r, h: r * 1.0 }, 8.5, 6, 0.7)] } };
}

/** Tube coral: a cluster of tubes (open at the top) on the ground. */
function tubes(x: number, y: number, spec: Array<[number, number, number]>): Thing[] {
  // spec: [dx, width, height]
  return spec.map(([dx, w, hgt]) => {
    const cx = x + dx;
    const top = y - hgt;
    const rx = w / 2;
    const ry = Math.max(3, w * 0.17);
    const d = `M${f(cx - rx)} ${f(y + 3)} L${f(cx - rx)} ${f(top)} A${f(rx)} ${f(ry)} 0 0 1 ${f(cx + rx)} ${f(top)} L${f(cx + rx)} ${f(y + 3)}Z`;
    const rim = ellipsePath(cx, top, rx, ry);
    const ps: Piece[] = [P(d), P(rim)];
    // ring lines on the tube
    for (let yy = top + 16; yy < y - 6; yy += 16) ps.push(P(`M${f(cx - rx)} ${f(yy)} Q${f(cx)} ${f(yy + ry * 1.2)} ${f(cx + rx)} ${f(yy)}`, 0.7));
    return { sil: [d, rim], g: { all: ps } };
  });
}

/** A sea fan: a stem and a fan with a net of lines (angle 0 = standing up). */
function fanCoral(x: number, y: number, r: number, tilt = 0): Thing {
  const pts: SP[] = [[0, 0, 1]];
  const n = 11;
  for (let i = 0; i < n; i++) {
    const a = rad(-78 + (156 * i) / (n - 1));
    const rr = r * (i % 2 ? 1.2 : 1.34);
    pts.push([Math.sin(a) * rr, -Math.cos(a) * rr * 0.98]);
  }
  const t: Tf = { x, y, rot: tilt };
  const d = tf(smooth(pts, true, 0.9), t);
  const ps: Piece[] = [P(d)];
  const rays: string[] = [];
  for (let k = -3; k <= 3; k++) {
    const a = rad(k * 21);
    rays.push(tf(`M0 -2 L${f(Math.sin(a) * r * 1.6)} ${f(-Math.cos(a) * r * 1.6)}`, t));
  }
  ps.push({ d: rays.join(''), clip: d, w: 0.8 });
  const arcs: string[] = [];
  for (const k of [0.5, 0.82, 1.1]) arcs.push(tf(`M${f(-Math.sin(rad(85)) * r * k)} ${f(-Math.cos(rad(85)) * r * k)} A${f(r * k)} ${f(r * k)} 0 0 1 ${f(Math.sin(rad(85)) * r * k)} ${f(-Math.cos(rad(85)) * r * k)}`, t));
  ps.push({ d: arcs.join(''), clip: d, w: 0.7 });
  const stem = tf('M-5 8 C-4 0 -3 -2 0 -3 C3 -2 4 0 5 8Z', t);
  return { sil: [d, stem], g: { all: [...ps, P(stem)] } };
}

/** A jellyfish: a dome with a scalloped edge, spots, long arms and thin tentacles. */
function jelly(x: number, y: number, s: number): Thing {
  const dome = 'M-24 0 C-27 -28 -11 -38 0 -38 C11 -38 27 -28 24 0 Q18 6 12 0 Q6 6 0 0 Q-6 6 -12 0 Q-18 6 -24 0Z';
  const arm1 = ribbon([[-6, 2], [-10, 16], [-4, 28], [-9, 42]], 7, 3, false, 5);
  const arm2 = ribbon([[6, 2], [10, 16], [4, 28], [9, 42]], 7, 3, false, 5);
  const tens = 'M-17 4 Q-22 14 -16 22 T-18 40 M17 4 Q22 14 16 22 T18 40 M0 4 Q-3 16 2 24 T0 46';
  const spots = [[-9, -20], [7, -24], [14, -12], [-17, -9], [2, -10]].map(([cx, cy], i) => circ(cx, cy, 3.4 - (i % 2) * 0.8)).join('');
  const t: Tf = { x, y, s };
  const T = (d: string): string => tf(d, t);
  return { sil: [T(dome), T(arm1), T(arm2)], g: { dome: [P(T(dome)), P(T(spots), 0.9)], arms: [P(T(arm1)), P(T(arm2))], tens: [P(T(tens), 0.9)] } };
}

/** A branching coral: a stem and arms, each a ribbon. Returns the things from the back to the front. */
function branchCoral(x: number, y: number, hgt: number, spread: number): Thing[] {
  const out: Thing[] = [];
  const mk = (pts: Pt[], w0: number, w1: number): Thing => {
    const d = ribbon(pts, w0, w1, false, 6);
    return { sil: [d], g: { all: [P(d)] } };
  };
  // arms first (behind), the stem last
  const arms: Array<[Pt[], number, number]> = [
    [[[x - 4, y - hgt * 0.35], [x - spread * 0.55, y - hgt * 0.55], [x - spread * 0.75, y - hgt * 0.95]], 11, 7],
    [[[x + 4, y - hgt * 0.3], [x + spread * 0.5, y - hgt * 0.5], [x + spread * 0.7, y - hgt * 0.88]], 11, 7],
    [[[x - 2, y - hgt * 0.55], [x - spread * 0.2, y - hgt * 0.8], [x - spread * 0.15, y - hgt * 1.12]], 10, 6],
    [[[x + 2, y - hgt * 0.6], [x + spread * 0.12, y - hgt * 0.85], [x + spread * 0.32, y - hgt * 1.15]], 10, 6],
  ];
  for (const [p, a, b] of arms) out.push(mk(p, a, b));
  out.push(mk([[x, y + 4], [x + 2, y - hgt * 0.4], [x, y - hgt * 0.8]], 18, 10));
  return out;
}

/** A sea anemone: a base and many round-tipped tentacles (the ones in front are drawn last). */
function anemone(x: number, y: number, s = 1): Thing[] {
  const out: Thing[] = [];
  const angs = [-62, -40, -20, 0, 20, 40, 62];
  const order = angs.map((a, i) => ({ a, i })).sort((p, q) => Math.abs(q.a) - Math.abs(p.a));
  for (const { a } of order) {
    const bx = x + a * 0.34 * s;
    const lean = a * 0.55 * s;
    const hgt = (58 - Math.abs(a) * 0.3) * s;
    const pts: Pt[] = [[bx, y], [bx + lean * 0.35, y - hgt * 0.5], [bx + lean, y - hgt]];
    const d = ribbon(pts, 11 * s, 7 * s, false, 5);
    const dd = a < 0 ? tf(d, {}) : d;
    out.push({ sil: [dd], g: { all: [P(dd), DOT(bx + lean, y - hgt, 1.5 * s)] } });
  }
  return out;
}

/** A sea turtle seen from the side, facing right (local: the middle of the shell is 0 0). */
function turtleThing(): { shell: Thing; head: Thing; flip: Thing[] } {
  const dome = 'M-90 0 C-92 -52 -48 -86 0 -86 C48 -86 92 -52 90 0 Q0 14 -90 0Z';
  const rimClosed = 'M90 0 Q88 14 72 19 Q0 35 -72 19 Q-88 14 -90 0 Q0 14 90 0Z';
  const rimOpen = 'M90 0 Q88 14 72 19 Q0 35 -72 19 Q-88 14 -90 0';
  const ps: Piece[] = [P(dome), P(rimOpen)];
  const pat: Piece[] = [hexgrid(dome, -95, -92, 190, 100, 24, 6, 4, 1)];
  // little inner hexagons: dots in each plate are made by a second, smaller grid
  const rim: Piece[] = [];
  for (let x = -72; x <= 72; x += 18) {
    const r = yRange(rimClosed, x);
    rim.push(P(`M${x} ${f(r[0] + 0.5)} L${x} ${f(r[1])}`, 0.9));
  }
  const rimDots: Piece[] = [];
  for (let x = -63; x <= 63; x += 18) {
    const r = yRange(rimClosed, x);
    rimDots.push(DOT(x, (r[0] + r[1]) / 2 + 1, 1.5));
  }
  const shell: Thing = { sil: [dome, rimClosed], g: { dome: ps, hex: pat, rim: [...rim, ...rimDots] } };

  const headD = smooth([
    [88, -34],
    [100, -52],
    [124, -58],
    [146, -44],
    [156, -22],
    [153, -4],
    [138, 8],
    [114, 12],
    [94, 4],
    [84, -14],
  ]);
  const head: Thing = {
    sil: [headD],
    g: {
      head: [P(headD)],
      face: [...eye(126, -30, 10, 0.18), P('M118 -2 Q136 12 152 -8', 0.9), DOT(148, -20, 1.8), P(circ(108, -6, 7), 0.8), P('M138 -8 Q140 -4 136 -1', 0.7)],
      spots: [dots(headD, { x: 92, y: -52, w: 34, h: 20 }, 9, 1.5)],
    },
  };
  const mkFlip = (pts: Pt[], w0: number, w1: number, r: number): Thing => {
    const d = ribbon(pts, w0, w1, false, 6);
    const [x0, y0, x1, y1] = boxOf(flatten(d, 6));
    return { sil: [d], g: { all: [P(d), scales(d, { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }, r, 0.6)] } };
  };
  const flip = [
    mkFlip([[54, 8], [84, 34], [118, 52], [146, 46]], 30, 16, 5.5),
    mkFlip([[-66, 12], [-88, 36], [-112, 50]], 24, 12, 4.5),
    mkFlip([[-88, 4], [-110, 4], [-126, 14]], 14, 4, 4),
  ];
  return { shell, head, flip };
}

// ---------------------------------------------------------------- scene helpers

/** Registers the outline of a thing (so that it hides what is behind it) and gives it back. */
const reg = (sc: Scene, z: number, t: Thing): Thing => {
  sc.sil(z, ...t.sil);
  t.z = z;
  return t;
};
/** A wavy line across the whole picture. */
const wavy = (y: number, amp: number, len: number, phase = 0, x0 = -20, x1 = 420): string => {
  const pts: Pt[] = [];
  for (let x = x0, i = 0; x <= x1 + len; x += len / 2, i++) pts.push([x, y + (i % 2 ? amp : -amp) * (phase ? 1 : 1)]);
  return smooth(pts, false);
};
const bubble = (x: number, y: number, r: number): Piece[] => {
  const ps: Piece[] = [P(circ(x, y, r))];
  if (r >= 5) ps.push(P(`M${f(x - r * 0.55)} ${f(y - r * 0.1)} A${f(r * 0.6)} ${f(r * 0.6)} 0 0 1 ${f(x - r * 0.1)} ${f(y - r * 0.58)}`, 0.8));
  return ps;
};
const bubbleSil = (x: number, y: number, r: number): string => circ(x, y, r);

/** A fluffy cloud: round bumps on a flat bottom (each bump is [x offset, radius]); returns the outline. */
function cloudD(x: number, y: number, s: number, bumps: Array<[number, number]> = [[-34, 11], [-14, 17], [10, 20], [32, 13]]): string {
  const cs = bumps.map(([bx, br]) => ({ x: bx * s, r: br * s }));
  const pts: Pt[] = [];
  for (let i = 0; i < cs.length - 1; i++) {
    const a = cs[i];
    const b = cs[i + 1];
    const ay = -a.r;
    const by = -b.r;
    const dx = b.x - a.x;
    const dy = by - ay;
    const dd = Math.hypot(dx, dy);
    const aa = (a.r * a.r - b.r * b.r + dd * dd) / (2 * dd);
    const hh = Math.sqrt(Math.max(0, a.r * a.r - aa * aa));
    const mx = a.x + (aa * dx) / dd;
    const my = ay + (aa * dy) / dd;
    pts.push([mx + (hh * dy) / dd, my - (hh * dx) / dd]);
  }
  const first = cs[0];
  const lastc = cs[cs.length - 1];
  const arcTo = (c: { x: number; r: number }, from: Pt, to: Pt): string => {
    const a1 = Math.atan2(from[1] + c.r, from[0] - c.x);
    const a2 = Math.atan2(to[1] + c.r, to[0] - c.x);
    let dl = a2 - a1;
    while (dl < 0) dl += PI2;
    return `A${f(c.r)} ${f(c.r)} 0 ${dl > Math.PI ? 1 : 0} 1 ${f(x + to[0])} ${f(y + to[1])}`;
  };
  let d = `M${f(x + first.x)} ${f(y)}`;
  let from: Pt = [first.x, 0];
  for (let i = 0; i < cs.length - 1; i++) {
    d += arcTo(cs[i], from, pts[i]);
    from = pts[i];
  }
  d += arcTo(lastc, from, [lastc.x, 0]);
  return d + 'Z';
}

/** A star with five rounded points (a starfish): outer radius R, inner r. */
function starD(cx: number, cy: number, R: number, r: number, rot = -90, n = 5): string {
  const pts: SP[] = [];
  for (let i = 0; i < n * 2; i++) {
    const rr = i % 2 ? r : R;
    const a = rad(rot + (180 / n) * i);
    pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]);
  }
  return smooth(pts, true, 0.9);
}

/** A starfish with a line down every arm and dots. */
const starfish = (cx: number, cy: number, R: number, rot = -90): { sil: string; ps: Piece[] } => {
  const d = starD(cx, cy, R, R * 0.45, rot);
  const ps: Piece[] = [P(d)];
  for (let i = 0; i < 5; i++) {
    const a = rad(rot + 72 * i);
    ps.push(P(`M${f(cx + R * 0.2 * Math.cos(a))} ${f(cy + R * 0.2 * Math.sin(a))} L${f(cx + R * 0.78 * Math.cos(a))} ${f(cy + R * 0.78 * Math.sin(a))}`, 0.7));
    for (const k of [0.5, 0.68]) ps.push(DOT(cx + R * k * Math.cos(a) + R * 0.1 * Math.sin(a), cy + R * k * Math.sin(a) - R * 0.1 * Math.cos(a), Math.max(0.9, R * 0.05)));
  }
  return { sil: d, ps };
};

/** A scallop shell standing on its hinge (x, y): a fan with ribs and a little base. */
const scallop = (x: number, y: number, s: number, rot = 0): { sil: string; ps: Piece[] } => {
  const outer = 'M0 0 C-30 -14 -34 -50 -18 -60 C-12 -66 -8 -60 -5 -64 C-2 -68 2 -68 5 -64 C8 -60 12 -66 18 -60 C34 -50 30 -14 0 0Z';
  const ribs = [-22, -11, 0, 11, 22].map((a) => `M0 -3 L${f(Math.sin(rad(a)) * 54)} ${f(-Math.cos(rad(a)) * 54)}`).join('');
  const t: Tf = { s: s / 60, rot, x, y };
  return { sil: tf(outer, t), ps: [P(tf(outer, t)), P(tf(ribs, t), 0.8), P(tf('M-9 6 Q0 14 9 6 L5 1 L-5 1Z', t))] };
};

/** A spiral snail shell. */
const spiralShell = (x: number, y: number, s: number, rot = 0, fx = false): { sil: string; ps: Piece[] } => {
  const body = 'M-22 6 C-30 -10 -22 -30 -2 -32 C18 -34 32 -18 28 2 C26 14 14 22 4 20 C-2 24 -14 22 -22 6Z';
  const swirl = 'M4 20 C-6 20 -14 12 -12 2 C-10 -8 2 -12 10 -6 C16 -1 14 8 6 8 C2 8 0 4 3 1';
  const ribs = 'M-19 -4 Q-10 -14 -2 -15 M-15 13 Q-6 5 6 6 M3 -27 Q10 -19 15 -10';
  const t: Tf = { s: s / 30, rot, x, y, fx };
  return { sil: tf(body, t), ps: [P(tf(body, t)), P(tf(swirl, t), 0.9), P(tf(ribs, t), 0.7)] };
};

/** A pebble or rock with a few marks. */
const rock = (cx: number, cy: number, rx: number, ry: number, rot = 0): { sil: string; ps: Piece[] } => {
  const d = smooth([[-rx, ry * 0.2], [-rx * 0.75, -ry * 0.62], [-rx * 0.1, -ry], [rx * 0.7, -ry * 0.7], [rx, ry * 0.1], [rx * 0.6, ry * 0.85], [-rx * 0.5, ry * 0.85]], true, 0.9);
  const t: Tf = { x: cx, y: cy, rot };
  const crack = `M${f(-rx * 0.2)} ${f(-ry * 0.95)} Q${f(-rx * 0.05)} ${f(-ry * 0.5)} ${f(-rx * 0.3)} ${f(-ry * 0.2)}`;
  const mark = `M${f(rx * 0.35)} ${f(ry * 0.1)} Q${f(rx * 0.55)} ${f(ry * 0.3)} ${f(rx * 0.75)} ${f(ry * 0.05)}`;
  return { sil: tf(d, t), ps: [P(tf(d, t)), P(tf(crack, t), 0.8), P(tf(mark, t), 0.7)] };
};

const dotsAt = (pts: Array<[number, number]>, r = 1.3): Piece[] => pts.map(([x, y]) => DOT(x, y, r));
/** Wavy lines of different lengths for sand, water and so on. */
const ripple = (x: number, y: number, len: number, amp = 2.2): Piece => P(smooth([[x, y], [x + len * 0.25, y - amp], [x + len * 0.5, y + amp * 0.3], [x + len * 0.75, y - amp], [x + len, y]], false), 0.8);

// ---------------------------------------------------------------- 1. the reef with a turtle

function reefTurtle(): Lesson {
  const sc = new Scene();
  const gy = (x: number): number => 338 + 6 * Math.sin((x + 30) / 48);
  const groundD = smooth(Array.from({ length: 12 }, (_, i): Pt => [-20 + i * 40, gy(-20 + i * 40)]), false);
  const turtle = turtleThing();
  const T: Tf = { x: 196, y: 176, rot: -9, s: 0.92 };
  const shell = reg(sc, 7, mapThing(turtle.shell, T));
  const head = reg(sc, 8, mapThing(turtle.head, T));
  const flips = turtle.flip.map((fl) => reg(sc, 6, mapThing(fl, T)));

  const surface = wavy(24, 4, 50);
  const surface2 = wavy(40, 3, 70, 0, -20, 420);

  const fishAt = (o: FishOpt, T2: Tf, z: number): Thing => reg(sc, z, mapThing(fishThing(o), T2));
  const tang = fishAt({ h: 32, fork: -44, spread: 0.9, scalesR: 5.5, dorsal: 0.6 }, { x: 346, y: 78, s: 0.6, rot: 6, fx: true }, 5);
  const angel = fishAt({ h: 36, fork: -40, spread: 0.8, stripes: [22, 4, -18], dorsal: 0.9 }, { x: 46, y: 160, s: 0.55, rot: -8 }, 5);
  const puffer = fishAt({ h: 44, fork: -36, spread: 0.5, spots: true, dorsal: 0.3 }, { x: 196, y: 268, s: 0.5, rot: 4 }, 5);
  const school = [
    [88, 96, 0.3, 8, false],
    [120, 114, 0.32, -6, false],
    [106, 74, 0.3, 14, false],
    [66, 126, 0.3, 6, false],
    [150, 90, 0.3, -2, false],
  ].map(([x, y, s, r, fx], i) => fishAt({ h: 22, spread: 0.9, stripes: [12], fins: false, smile: false, eyeR: 3.4 }, { x: x as number, y: y as number, s: s as number, rot: r as number, fx: fx as boolean }, 5 + i * 0.01));
  const clowns = [
    fishAt({ h: 25, spread: 0.8, stripes: [26, 0, -28], dorsal: 0.5 }, { x: 236, y: 296, s: 0.46, rot: -10 }, 5),
    fishAt({ h: 25, spread: 0.8, stripes: [26, 0, -28], dorsal: 0.5 }, { x: 296, y: 290, s: 0.4, rot: 10, fx: true }, 5),
  ];
  const jf = reg(sc, 5, jelly(248, 86, 0.85));

  const weeds = [kelp(14, gy(14), 130, 20, 8), kelp(110, gy(110), 96, 18, 6, 2), kelp(298, gy(298), 120, 20, -4), kelp(390, gy(390), 108, 20, -10), kelp(168, gy(168), 66, 15, 4, 2), kelp(326, gy(326), 76, 16, 6, 2)].flatMap((w, i) => w.map((t, j) => reg(sc, 2 + i * 0.05 + j * 0.01, t)));
  const fan = reg(sc, 3, fanCoral(60, gy(60) + 3, 50, -6));
  const tubeThings = tubes(126, gy(126) + 1, [[-18, 17, 50], [0, 21, 80], [22, 17, 60], [40, 14, 36]]).map((t, i) => reg(sc, 4 + i * 0.01, t));
  const brain = reg(sc, 5, brainCoral(176, gy(176) + 1, 27));
  const branch = branchCoral(346, gy(346), 140, 96).map((t, i) => reg(sc, 3 + i * 0.1, t));
  const anem = anemone(264, gy(264) + 4, 0.95).map((t, i) => reg(sc, 4 + i * 0.01, t));
  const sf1 = starfish(214, 358, 17, -80);
  const sf2 = starfish(96, 370, 11, -50);
  const sh1 = scallop(304, 372, 28, -6);
  const sp1 = spiralShell(362, 366, 24, 0, true);
  const r1 = rock(150, 370, 22, 12);
  const r2 = rock(244, 380, 14, 8, 8);
  const r3 = rock(30, 372, 16, 9);
  for (const t of [sf1, sf2, sh1, sp1, r1, r2, r3]) sc.sil(5, t.sil);

  const bub: Array<[number, number, number]> = [[330, 132, 5], [340, 150, 6], [352, 128, 4], [364, 140, 5], [300, 66, 4], [26, 262, 4], [36, 240, 6], [24, 218, 3], [276, 240, 5], [286, 218, 3], [190, 300, 4], [200, 284, 6]];
  for (const [x, y, r] of bub) sc.sil(9, bubbleSil(x, y, r));

  // ---- the steps
  sc.step(Zp(7, shell.g.dome));
  sc.step(Zp(7, shell.g.rim));
  sc.step(Zp(7, shell.g.hex));
  sc.step(Zp(8, head.g.head));
  sc.step(Zp(8, head.g.face));
  sc.step(flips.map((fl) => Zp(6, fl.g.all.slice(0, 1))));
  sc.step(flips.map((fl) => Zp(6, fl.g.all.slice(1))), Zp(8, head.g.spots));
  sc.step(Zp(0, P(groundD)), Zp(0, P(`M-20 ${gy(-20) - 28} C60 ${gy(60) - 48} 120 ${gy(120) - 38} 190 ${gy(190) - 30} C250 ${gy(250) - 20} 320 ${gy(320) - 50} 420 ${gy(420) - 36}`)));
  sc.step(Zp(3, fan.g.all));
  sc.step(tubeThings.map((t) => Zp(t.z ?? 0, t.g.all)));
  sc.step(Zp(5, brain.g.all));
  sc.step(branch.map((t) => Zp(t.z ?? 0, t.g.all)));
  sc.step(anem.map((t) => Zp(t.z ?? 0, t.g.all)));
  sc.step(clowns.map((c) => Zp(5, c.g.body, c.g.fins)));
  sc.step(clowns.map((c) => Zp(5, c.g.face, c.g.pattern)));
  sc.step(weeds.map((w) => Zp(w.z ?? 0, w.g.all)));
  sc.step(Zp(5, puffer.g.body, puffer.g.fins, puffer.g.face, puffer.g.pattern));
  sc.step(Zp(5, tang.g.body, tang.g.fins, tang.g.face), Zp(5, angel.g.body, angel.g.fins, angel.g.face));
  sc.step(Zp(5, tang.g.pattern), Zp(5, angel.g.pattern));
  sc.step(school.map((fs) => Zp(fs.z ?? 0, fs.g.body, fs.g.face, fs.g.pattern)));
  sc.step(Zp(5, jf.g.dome, jf.g.arms), Zp(5, jf.g.tens));
  sc.step(Zp(0, P(surface), P(surface2)));
  sc.step(bub.map(([x, y, r]) => Zp(9, bubble(x, y, r))));
  sc.step(Zp(5, sf1.ps, sf2.ps), Zp(5, sh1.ps, sp1.ps));
  sc.step(Zp(5, r1.ps, r2.ps, r3.ps));
  sc.step(Zp(0, [ripple(120, 356, 40), ripple(200, 374, 36), ripple(318, 354, 50), ripple(20, 356, 30), ripple(260, 352, 24)], dotsAt([[110, 346], [190, 350], [330, 380], [280, 372], [60, 352], [376, 350], [140, 386], [20, 390]])));
  return sc.lesson('reef-turtle-coral', 'Skilpad by die koraalrif', 'Sea turtle at the coral reef');
}

// ---------------------------------------------------------------- 2. octopus and seahorse

/** Lines across a ribbon (rings of a body) or rings along it (suckers). */
function crossLines(spine: Pt[], w0: number, w1: number, bulge: number, gap: number, from = 0.05, to = 0.95): Piece[] {
  const out: Piece[] = [];
  for (const q of walk(spine, gap)) {
    if (q.t < from || q.t > to) continue;
    const w = (w0 + (w1 - w0) * q.t + bulge * Math.sin(Math.PI * q.t)) / 2 - 0.4;
    if (w < 2) continue;
    const nx = -Math.sin(q.a);
    const ny = Math.cos(q.a);
    const bow = w * 0.28;
    out.push(P(`M${f(q.x + nx * w)} ${f(q.y + ny * w)} Q${f(q.x + Math.cos(q.a) * bow)} ${f(q.y + Math.sin(q.a) * bow)} ${f(q.x - nx * w)} ${f(q.y - ny * w)}`, 0.8));
  }
  return out;
}
const suckers = (spine: Pt[], w0: number, w1: number, gap: number, from = 0.12, to = 0.97): Piece[] => {
  const out: Piece[] = [];
  for (const q of walk(spine, gap)) {
    if (q.t < from || q.t > to) continue;
    const r = ((w0 + (w1 - w0) * q.t) / 2) * 0.42;
    if (r < 2.2) continue;
    out.push(P(circ(q.x, q.y, r), 0.8));
  }
  return out;
};

/** Parallel lines at an angle, kept only where `ok(x, y)` is true (cut exactly, one unit at a time). */
function hatchWhere(clip: string, box: { x: number; y: number; w: number; h: number }, angle: number, gap: number, ok: (x: number, y: number) => boolean, w = 0.6): Piece {
  const sh = shapeOf([clip]);
  const parts: string[] = [];
  const cx = box.x + box.w / 2;
  const cy = box.y + box.h / 2;
  const reach = Math.hypot(box.w, box.h) / 2 + gap;
  const dx = Math.cos(rad(angle));
  const dy = Math.sin(rad(angle));
  for (let k = -reach; k <= reach; k += gap) {
    const ox = cx - dy * k;
    const oy = cy + dx * k;
    let start: Pt | null = null;
    let prev: Pt = [0, 0];
    for (let t = -reach; t <= reach; t += 1) {
      const x = ox + dx * t;
      const y = oy + dy * t;
      const inside = inShape(sh, x, y) && ok(x, y);
      if (inside && !start) start = [x, y];
      if (!inside && start) {
        if (Math.hypot(prev[0] - start[0], prev[1] - start[1]) > 3) parts.push(`M${f(start[0])} ${f(start[1])}L${f(prev[0])} ${f(prev[1])}`);
        start = null;
      }
      prev = [x, y];
    }
    if (start && Math.hypot(prev[0] - start[0], prev[1] - start[1]) > 3) parts.push(`M${f(start[0])} ${f(start[1])}L${f(prev[0])} ${f(prev[1])}`);
  }
  return { d: parts.join(''), clip, w };
}

/** Rows of dots, but not near the given circles. */
function dotGrid(x0: number, y0: number, w: number, h: number, gap: number, r: number, avoid: Array<[number, number, number]>, clip: string): Piece {
  const parts: string[] = [];
  for (let j = 0, y = y0; y < y0 + h; j++, y += gap * 0.87) {
    for (let x = x0 + (j % 2 ? gap / 2 : 0); x < x0 + w; x += gap) {
      if (avoid.some(([ax, ay, ar]) => Math.hypot(x - ax, y - ay) < ar + r + 4)) continue;
      parts.push(circ(x, y, r));
    }
  }
  return { d: parts.join(''), clip, dot: true };
}

function octopusThing(): { head: Thing; arms: Thing[] } {
  const headD = smooth([[0, -78], [40, -64], [64, -28], [64, 10], [46, 40], [0, 54], [-46, 40], [-64, 10], [-64, -28], [-40, -64]]);
  const spots = [circ(-26, -50, 7), circ(-8, -58, 4.5), circ(22, -52, 8.5), circ(40, -30, 5), circ(-44, -28, 5.5), circ(3, -36, 5)].join('');
  const head: Thing = {
    sil: [headD],
    g: {
      head: [P(headD)],
      face: [...eye(-24, 6, 15, 0.2), ...eye(24, 6, 15, -0.2), P('M-11 32 Q0 44 11 32', 1), P(circ(-44, 26, 7), 0.8), P(circ(44, 26, 7), 0.8)],
      spots: [P(spots, 0.9), P(dotGrid(-56, -74, 112, 70, 12, 1.3, [[-26, -50, 7], [-8, -58, 4.5], [22, -52, 8.5], [40, -30, 5], [-44, -28, 5.5], [3, -36, 5]], headD).d, undefined)].map((p, i) => (i ? { ...p, dot: true, clip: headD } : p)),
    },
  };
  const spines: Pt[][] = [
    [[-40, 34], [-70, 52], [-102, 60], [-122, 46], [-116, 28], [-100, 30]],
    [[-30, 44], [-54, 78], [-88, 96], [-112, 92], [-118, 76]],
    [[-16, 50], [-30, 86], [-58, 112], [-86, 116], [-98, 104]],
    [[-6, 52], [-8, 92], [-26, 124], [-46, 134], [-54, 122]],
    [[40, 30], [72, 26], [96, 2], [98, -30], [84, -42]],
    [[30, 44], [58, 74], [92, 84], [116, 72], [116, 56]],
    [[16, 50], [32, 88], [60, 110], [84, 106], [90, 92]],
    [[6, 52], [10, 92], [30, 120], [50, 128], [56, 114]],
  ];
  const arms = spines.map((sp): Thing => {
    const d = ribbon(sp, 26, 6, false, 6);
    return { sil: [d], g: { arm: [P(d)], suck: suckers(sp, 26, 6, 11) } };
  });
  return { head, arms };
}

function seahorseThing(): { body: Thing; head: Thing; fins: Thing[]; snout: Thing; crown: Thing } {
  const spine: Pt[] = [[2, -66], [8, -40], [10, -6], [2, 28], [-8, 56], [-4, 84], [12, 100], [28, 94], [30, 78], [20, 72]];
  const w0 = 24;
  const w1 = 4;
  const bulge = 30;
  const bodyD = ribbon(spine, w0, w1, false, 6, bulge);
  const rings = crossLines(spine, w0, w1, bulge, 14, 0.06, 0.93);
  const body: Thing = { sil: [bodyD], g: { body: [P(bodyD)], rings, dots: [] } };
  const headD = smooth([[-8, -102], [10, -98], [22, -84], [20, -66], [4, -60], [-12, -66], [-18, -84]]);
  const snout = ribbon([[-10, -82], [-34, -80], [-56, -74]], 15, 10, false, 5);
  const crown = smooth([[-12, -92], [-10, -108], [-4, -100], [2, -116], [8, -102], [14, -112], [16, -92]], true, 0.8);
  const head: Thing = {
    sil: [headD],
    g: {
      head: [P(headD)],
      snout: [P(snout)],
      crown: [P(crown)],
      face: [...eye(2, -84, 6.5, -0.2), P(circ(10, -70, 4.2), 0.8)],
    },
  };
  const fin1 = smooth([[10, -46], [32, -54], [44, -38], [40, -16], [24, -4], [12, -14]], true, 0.9);
  const fin1L = { d: 'M12 -34 L44 -40 M12 -26 L42 -26 M13 -18 L36 -10', clip: fin1, w: 0.7 };
  const fin2 = smooth([[-2, -54], [12, -44], [10, -26], [-4, -34]], true, 0.9);
  return {
    body,
    head,
    snout: { sil: [snout], g: { all: [P(snout), DOT(-55, -76, 1.6)] } },
    crown: { sil: [crown], g: { all: [P(crown)] } },
    fins: [{ sil: [fin1], g: { all: [P(fin1), fin1L] } }, { sil: [fin2], g: { all: [P(fin2)] } }],
  };
}

function octopusSeahorse(): Lesson {
  const sc = new Scene();
  const gy = (x: number): number => 336 + 5 * Math.sin((x + 10) / 40);
  const groundD = smooth(Array.from({ length: 12 }, (_, i): Pt => [-20 + i * 40, gy(-20 + i * 40)]), false);
  const oc = octopusThing();
  const TO: Tf = { x: 150, y: 168, s: 0.95 };
  const ohead = reg(sc, 10, mapThing(oc.head, TO));
  const oarms = oc.arms.map((a, i) => reg(sc, 3 + (i % 4) * 0.2 + (i > 3 ? 0.05 : 0), mapThing(a, TO)));
  const sh = seahorseThing();
  const TS: Tf = { x: 322, y: 196, s: 0.92, rot: 4 };
  const sbody = reg(sc, 6, mapThing(sh.body, TS));
  const shead = reg(sc, 7, mapThing(sh.head, TS));
  const ssnout = reg(sc, 6.5, mapThing(sh.snout, TS));
  const scrown = reg(sc, 6.5, mapThing(sh.crown, TS));
  const sfin1 = reg(sc, 5, mapThing(sh.fins[0], TS));
  const sfin2 = reg(sc, 8, mapThing(sh.fins[1], TS));

  const weeds = [kelp(22, gy(22), 150, 22, 10), kelp(70, gy(70), 100, 20, 0, 2), kelp(262, gy(262), 110, 20, -6, 2), kelp(380, gy(380), 140, 22, -12)].flatMap((w, i) => w.map((t, j) => reg(sc, 1 + i * 0.05 + j * 0.01, t)));
  const sc1 = scallop(236, 368, 34, 8);
  const sc2 = scallop(60, 372, 26, -14);
  const sp1 = spiralShell(300, 366, 28, 0);
  const sp2 = spiralShell(116, 372, 20, 0, true);
  const sf1 = starfish(188, 366, 20, -70);
  const sf2 = starfish(366, 370, 14, -100);
  const r1 = rock(24, 372, 20, 11);
  const r2 = rock(344, 378, 18, 9);
  for (const t of [sc1, sc2, sp1, sp2, sf1, sf2, r1, r2]) sc.sil(5, t.sil);
  const bub: Array<[number, number, number]> = [[228, 90, 6], [236, 70, 4], [226, 52, 8], [300, 60, 5], [310, 44, 3], [58, 70, 5], [48, 52, 7], [40, 100, 3], [384, 80, 4], [366, 110, 6]];
  for (const [x, y, r] of bub) sc.sil(9, bubbleSil(x, y, r));
  const tiny = (x: number, y: number, s: number, fx: boolean, r: number): Thing => reg(sc, 5, mapThing(fishThing({ h: 24, spread: 0.9, stripes: [10], fins: false, smile: false, eyeR: 4 }), { x, y, s, fx, rot: r }));
  const f1 = tiny(280, 300, 0.36, true, 6);
  const f2 = tiny(250, 290, 0.3, true, -4);
  const surface = wavy(22, 4, 56);

  sc.step(Zp(10, ohead.g.head));
  sc.step(Zp(10, ohead.g.face));
  sc.step(oarms.slice(0, 4).map((a) => Zp(a.z ?? 0, a.g.arm)));
  sc.step(oarms.slice(4).map((a) => Zp(a.z ?? 0, a.g.arm)));
  sc.step(oarms.map((a) => Zp(a.z ?? 0, a.g.suck)));
  sc.step(Zp(10, ohead.g.spots));
  sc.step(Zp(6, sbody.g.body));
  sc.step(Zp(7, shead.g.head), Zp(6.5, ssnout.g.all, scrown.g.all));
  sc.step(Zp(7, shead.g.face));
  sc.step(Zp(5, sfin1.g.all), Zp(8, sfin2.g.all));
  sc.step(Zp(6, sbody.g.rings));
  sc.step(weeds.map((w) => Zp(w.z ?? 0, w.g.all)));
  sc.step(Zp(0, P(groundD)));
  sc.step(Zp(5, sc1.ps, sp1.ps), Zp(5, sc2.ps, sp2.ps));
  sc.step(Zp(5, sf1.ps, sf2.ps), Zp(5, r1.ps, r2.ps));
  sc.step(Zp(5, f1.g.body, f1.g.face, f1.g.pattern), Zp(5, f2.g.body, f2.g.face, f2.g.pattern));
  sc.step(Zp(0, P(surface)));
  sc.step(bub.map(([x, y, r]) => Zp(9, bubble(x, y, r))));
  sc.step(Zp(0, [ripple(130, 352, 40), ripple(270, 354, 44), ripple(20, 356, 26), ripple(330, 360, 30)], dotsAt([[100, 346], [210, 348], [160, 380], [280, 380], [30, 392], [380, 350]])));
  return sc.lesson('reef-octopus-seahorse', 'Seekat en seeperd tussen die seegras', 'Octopus and seahorse in the seaweed');
}

// ---------------------------------------------------------------- 3. the whale and the little boat

/** A drop of water, pointed at the top: top tip at (x, y), length len, width w. */
const drop = (x: number, y: number, len: number, w: number, rot = 0): string =>
  tf(smooth([[0, 0, 1], [w * 0.62, len * 0.4], [w * 0.5, len * 0.82], [0, len], [-w * 0.5, len * 0.82], [-w * 0.62, len * 0.4]], true, 0.9), { x, y, rot });

/** Rays around a sun: each one a V shape on the circle (the circle closes it). */
function sunRays(cx: number, cy: number, r: number, n: number, long: number, short: number, start = 0): string {
  const parts: string[] = [];
  for (let i = 0; i < n; i++) {
    const a = rad(start + (360 / n) * i);
    const len = i % 2 ? short : long;
    const half = rad(360 / n / 2.6);
    const p = (ang: number, rr: number): string => `${f(cx + rr * Math.cos(ang))} ${f(cy + rr * Math.sin(ang))}`;
    parts.push(`M${p(a - half, r)} L${p(a, r + len)} L${p(a + half, r)}`);
  }
  return parts.join('');
}

/** A seagull in flight (front view): two wings and a little body. */
function gull(x: number, y: number, s: number, rot = 0): Thing {
  const wing = smooth([[-2, -1, 1], [-12, -13], [-30, -15, 1], [-22, -4], [-10, 1]], true, 0.9);
  const wingR = tf(wing, { fx: true });
  const body = smooth([[0, -6], [4, 2], [2, 10], [0, 12], [-2, 10], [-4, 2]], true, 0.9);
  const t: Tf = { x, y, s, rot };
  const T = (d: string): string => tf(d, t);
  return { sil: [T(wing), T(wingR), T(body)], g: { all: [P(T(wing)), P(T(wingR)), P(T(body)), DOT(...mp(t, 0, -2), 1.2)] } };
}

/** A little sailing boat on the water, the middle of the hull's bottom is (0, 0). */
function boat(x: number, y: number, s: number): Thing {
  const hull = 'M-50 -16 L50 -16 Q44 10 24 14 L-28 14 Q-44 10 -50 -16Z';
  const stripe = 'M-45 -2 Q0 6 45 -2';
  const ports = [-26, 0, 26].map((px) => circ(px, -8, 5.2)).join('');
  const mast = 'M-2.5 -16 V-100 H2.5 V-16Z';
  const mainSail = 'M6 -94 Q42 -56 46 -24 L6 -24Z';
  const jib = 'M-6 -88 Q-30 -56 -44 -24 L-6 -24Z';
  const t: Tf = { x, y, s };
  const T = (d: string): string => tf(d, t);
  const mainBox = [mainSail].map(T)[0];
  const jibBox = T(jib);
  const stripesMain = T('M6 -70 Q28 -66 38 -58 M6 -48 Q30 -44 44 -38');
  const stripesJib = T('M-6 -66 Q-22 -62 -30 -54 M-6 -46 Q-26 -42 -38 -36');
  const flag = T(smooth([[2, -100, 1], [16, -106], [28, -100], [16, -94]], true, 0.8).replace(/^M/, 'M'));
  return {
    sil: [T(hull), mainBox, jibBox, T(mast), flag],
    g: {
      hull: [P(T(hull)), P(T(stripe), 0.9), P(T(ports), 0.9)],
      mast: [P(T(mast))],
      sails: [P(mainBox), P(jibBox), P(flag)],
      sailLines: [{ d: stripesMain, clip: mainBox, w: 0.7 }, { d: stripesJib, clip: jibBox, w: 0.7 }],
    },
  };
}

/** The whale: facing left, mostly in the water (the front waves hide the lower part). */
function whaleThing(): { body: Thing; fin: Thing; tail: Thing; fluke: Thing; spout: Thing[] } {
  const bodyD = smooth([[34, 292], [42, 258], [80, 230], [140, 220], [210, 226], [268, 244], [312, 266], [326, 292], [300, 328], [220, 346], [120, 348], [58, 334]]);
  const tailD = ribbon([[262, 278], [316, 268], [348, 238], [354, 200]], 46, 22, false, 6);
  const flukeD = smooth([[344, 206], [326, 198], [304, 176, 1], [330, 180], [352, 190], [374, 180], [398, 176, 1], [376, 198], [358, 206]], true, 0.9);
  const belly = 'M122 298 C170 312 236 314 308 286';
  const pleats: string[] = [];
  for (let x = 132; x <= 296; x += 15) {
    const bl = yRange(`M122 298 C170 312 236 314 308 286`, x)[0];
    pleats.push(`M${x} ${f(bl)} Q${x + 3} ${f(bl + 12)} ${x} ${f(Math.min(yRange(bodyD, x)[1], bl + 26))}`);
  }
  const body: Thing = {
    sil: [bodyD],
    g: {
      body: [P(bodyD)],
      face: [...eye(84, 264, 11, 0.2), P('M38 296 Q66 322 112 302 Q120 298 122 292', 1), P(circ(106, 288, 8), 0.8), P('M72 252 Q70 246 66 244 M80 250 Q80 243 78 240 M90 250 Q92 244 96 242', 0.8)],
      belly: [P(belly, 0.9), P(pleats.join(''), 0.7)],
    },
  };
  const bx = 176;
  const left = ribbon([[bx, 228], [bx - 4, 196], [bx - 18, 168], [bx - 40, 158]], 16, 5, false, 5);
  const right = ribbon([[bx, 228], [bx + 4, 196], [bx + 18, 168], [bx + 40, 158]], 16, 5, false, 5);
  const mid = ribbon([[bx, 228], [bx, 190], [bx, 150]], 18, 6, false, 5);
  const spoutThings: Thing[] = [
    { sil: [left], g: { all: [P(left)] } },
    { sil: [right], g: { all: [P(right)] } },
    { sil: [mid], g: { all: [P(mid)] } },
  ];
  const floaters = [drop(bx - 52, 168, 16, 10, 0), drop(bx + 52, 168, 16, 10, 0), drop(bx - 24, 140, 14, 9, 0), drop(bx + 24, 140, 14, 9, 0), drop(bx, 124, 16, 10, 0), drop(bx - 66, 196, 12, 8, 0), drop(bx + 66, 196, 12, 8, 0)];
  const finD = smooth([[140, 270], [176, 270], [198, 300, 1], [160, 302], [138, 288]], true, 0.9);
  return {
    body,
    fin: { sil: [finD], g: { all: [P(finD)] } },
    tail: { sil: [tailD], g: { all: [P(tailD)] } },
    fluke: { sil: [flukeD], g: { all: [P(flukeD), P('M350 200 Q351 192 350 188', 0.8)] } },
    spout: [...spoutThings, { sil: floaters, g: { all: floaters.map((d) => P(d)) } }],
  };
}

/** A row of waves across the whole page: round bumps of about radius r that fit exactly (the odd rows start with a half bump). */
function waveRow(y: number, r: number, off = false): { d: string; inner: string } {
  const n = Math.max(2, Math.round(200 / r));
  const rr = 200 / n;
  let d = `M0 ${f(y)}`;
  let inner = '';
  const bump = (x0: number): void => {
    d += `A${f(rr)} ${f(rr)} 0 0 1 ${f(x0 + 2 * rr)} ${f(y)}`;
    inner += `M${f(x0 + rr * 0.45)} ${f(y)}A${f(rr * 0.55)} ${f(rr * 0.55)} 0 0 1 ${f(x0 + rr * 1.55)} ${f(y)}`;
  };
  if (!off) for (let i = 0; i < n; i++) bump(i * 2 * rr);
  else {
    d += `A${f(rr / 2)} ${f(rr / 2)} 0 0 1 ${f(rr)} ${f(y)}`;
    for (let i = 0; i < n - 1; i++) bump(rr + i * 2 * rr);
    d += `A${f(rr / 2)} ${f(rr / 2)} 0 0 1 400 ${f(y)}`;
  }
  return { d, inner };
}

function whaleBoat(): Lesson {
  const sc = new Scene();
  const horizon = 196;
  const wh = whaleThing();
  const body = reg(sc, 6, wh.body);
  const fin = reg(sc, 6.5, wh.fin);
  const tail = reg(sc, 5, wh.tail);
  const fluke = reg(sc, 7, wh.fluke);
  const spout = wh.spout.map((t, i) => reg(sc, 3 + i * 0.1, t));
  const bt = reg(sc, 3, boat(70, 202, 0.95));
  const sunD = circ(278, 74, 30);
  const sunRaysD = sunRays(278, 74, 30, 14, 20, 12, 0);
  const sunFace = [DOT(268, 70, 2.2), DOT(288, 70, 2.2), P('M266 82 Q278 92 290 82', 1), P(circ(278, 74, 22), 0.8)];
  const clouds = [cloudD(66, 76, 1.05), cloudD(190, 118, 0.7, [[-30, 11], [-10, 17], [12, 18], [30, 12]]), cloudD(350, 138, 0.62), cloudD(150, 40, 0.5)];
  clouds.forEach((d) => sc.sil(1, d));
  const gulls = [gull(204, 70, 1), gull(332, 36, 0.8, -8), gull(262, 150, 0.7, 6)].map((g) => reg(sc, 3, g));
  // waves
  const w1 = waveRow(336, 17);
  const w2 = waveRow(364, 17, true);
  const w3 = waveRow(392, 17);
  const front = w1.d;
  const frontSil = `${front} L420 420 L-20 420Z`;
  sc.sil(10, frontSil);
  const mid = [waveRow(232, 9, true).d, waveRow(214, 7).d];
  const waveRows = [w2.d, w3.d];
  const innerRows = [w1.inner, w2.inner, w3.inner];
  const seaTop = `M-20 ${horizon} L420 ${horizon}`;
  const ripples = [ripple(20, 212, 30), ripple(300, 222, 40), ripple(190, 206, 26), ripple(120, 240, 22), ripple(350, 250, 30)];

  sc.step(Zp(6, body.g.body));
  sc.step(Zp(6, body.g.face));
  sc.step(Zp(5, tail.g.all));
  sc.step(Zp(7, fluke.g.all));
  sc.step(Zp(6.5, fin.g.all));
  sc.step(Zp(6, body.g.belly));
  sc.step(spout.slice(0, 3).map((t) => Zp(t.z ?? 0, t.g.all)));
  sc.step(spout.slice(3).map((t) => Zp(t.z ?? 0, t.g.all)));
  sc.step(Zp(10, P(front)), Zp(10, P(innerRows[0], 0.8)));
  sc.step(Zp(0, P(seaTop)));
  sc.step(Zp(0, P(mid[0]), P(mid[1])));
  sc.step(Zp(3, bt.g.hull));
  sc.step(Zp(3, bt.g.mast));
  sc.step(Zp(3, bt.g.sails));
  sc.step(Zp(3, bt.g.sailLines));
  sc.step(Zp(1, P(sunD), P(sunRaysD)));
  sc.step(Zp(1, sunFace));
  sc.step(clouds.slice(0, 2).map((d) => Zp(1, P(d))));
  sc.step(clouds.slice(2).map((d) => Zp(1, P(d))));
  sc.step(gulls.map((g) => Zp(3, g.g.all)));
  sc.step(Zp(10, P(waveRows[0])), Zp(10, P(innerRows[1], 0.8)));
  sc.step(Zp(10, P(waveRows[1])), Zp(10, P(innerRows[2], 0.8)));
  sc.step(Zp(0, ripples));
  return sc.lesson('reef-whale-boat', 'Walvis en seilbootjie', 'Whale and little boat');
}

// ---------------------------------------------------------------- 4. the friendly shark and the treasure

const qpt = (p0: Pt, p1: Pt, p2: Pt, t: number): Pt => [(1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0], (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1]];

/** The shark, facing right (local: the middle of the body is 0 0, the nose at x 134). */
function sharkThing(): { body: Thing; fins: Thing[] } {
  const bodyD = smooth([[134, 6], [112, -24], [70, -44], [10, -54], [-50, -46], [-104, -24], [-132, -10], [-188, -72, 1], [-160, -6], [-180, 44, 1], [-132, 12], [-96, 30], [-40, 44], [20, 48], [70, 40], [108, 26]], true, 1);
  const m0: Pt = [134, 8];
  const m1: Pt = [100, 38];
  const m2: Pt = [60, 24];
  const mouth = `M134 8 Q100 38 60 24 C0 14 -70 10 -130 2`;
  const teeth = [0.22, 0.4, 0.58].map((t) => {
    const a = qpt(m0, m1, m2, t - 0.06);
    const b = qpt(m0, m1, m2, t + 0.06);
    const c = qpt(m0, m1, m2, t);
    return `M${f(a[0])} ${f(a[1])} L${f(c[0])} ${f(c[1] + 8)} L${f(b[0])} ${f(b[1])}`;
  });
  const ps = {
    body: [P(bodyD), P(mouth, 1.1)],
    face: [...eye(88, -12, 10.5, 0.2), P('M76 -29 Q88 -36 99 -27', 1), P(circ(97, 7, 6), 0.8), DOT(123, -5, 1.7), P(teeth.join(''), 0.9)],
    gills: [P('M54 -22 Q48 -6 54 8 M43 -24 Q37 -6 43 10 M32 -24 Q26 -6 32 10', 0.9)],
    tail: [hatchWhere(bodyD, { x: -192, y: -76, w: 70, h: 130 }, 62, 6.5, (x) => x < -136, 0.6)],
    back: [dotGrid(-96, -48, 150, 26, 11, 1.3, [[88, -12, 12]], bodyD)],
    belly: [hatchWhere(bodyD, { x: -136, y: -10, w: 190, h: 60 }, 6, 6.5, (x, y) => x < 52 && x > -128 && y > yRange(mouth, x)[0] + 3.5, 0.55)],
  };
  const yt = (x: number): number => yRange(bodyD, x)[0];
  const yb = (x: number): number => yRange(bodyD, x)[1];
  const dorsal = `M14 ${f(yt(14))} C4 -76 -12 -100 -34 -112 C-30 -90 -40 -68 -52 ${f(yt(-52))}`;
  const pect = `M38 ${f(yb(38))} C32 70 12 90 -24 98 C-18 80 -10 64 -2 ${f(yb(-2))}`;
  const pelv = `M-56 ${f(yb(-56))} C-60 62 -72 70 -90 72 C-84 58 -82 50 -78 ${f(yb(-78))}`;
  const dorsal2 = `M-92 ${f(yt(-92))} Q-100 -44 -116 -44 Q-112 -34 -116 ${f(yt(-116))}`;
  const closedOf = (d: string): string => d + 'Z';
  const fin = (d: string, lines: string, clip?: Piece): Thing => ({ sil: [closedOf(d)], g: { all: [P(d), { d: lines, clip: closedOf(d), w: 0.7 }, ...(clip ? [clip] : [])] } });
  const fins = [
    fin(dorsal, 'M10 -52 Q-6 -84 -28 -102 M-6 -52 Q-14 -76 -30 -92 M-26 -50 Q-30 -70 -38 -82'),
    fin(pect, 'M30 56 Q10 76 -12 90 M22 52 Q6 66 -6 76 M10 50 Q4 58 -4 62'),
    fin(pelv, 'M-62 54 L-80 66 M-70 52 L-82 60'),
    fin(dorsal2, 'M-98 -38 L-110 -40'),
  ];
  return { body: { sil: [bodyD], g: ps }, fins };
}

/** A gold coin lying face on: two rings. */
const coin = (x: number, y: number, r = 7.2): Piece[] => [P(circ(x, y, r)), P(circ(x, y, r * 0.62), 0.8)];
const gemD = (x: number, y: number, s: number): string => tf('M0 -8 L8 -2 L0 10 L-8 -2Z', { x, y, s });
const gemLines = (x: number, y: number, s: number): string => tf('M-8 -2 H8 M-3 -2 L0 -8 L3 -2 M-3 -2 L0 10 M3 -2 L0 10', { x, y, s });

/** The treasure chest, open and full of gold; its bottom middle is (0, 0). Returns the things from the back to the front. */
function chestThings(): Thing[] {
  const lid = 'M-58 -52 L-54 -88 Q0 -120 54 -88 L58 -52Z';
  const lidLines = 'M-30 -52 L-28 -104 M0 -52 V-108 M30 -52 L28 -104';
  const lidBand = 'M-54 -76 Q0 -104 54 -76';
  const lidRivets = [[-45, -82], [-30, -90], [-15, -95], [0, -97], [15, -95], [30, -90], [45, -82]];
  const box = 'M-60 -6 Q-60 0 -54 0 L54 0 Q60 0 60 -6 L60 -50 L-60 -50Z';
  const planks = 'M-30 -40 V-2 M-10 -40 V-2 M10 -40 V-2 M30 -40 V-2';
  const straps = 'M-46 -50 V0 M46 -50 V0 M-60 -40 H60';
  const rivets = [[-53, -45], [-53, -28], [-53, -12], [53, -45], [53, -28], [53, -12], [-34, -45], [-20, -45], [20, -45], [34, -45]];
  const plate = 'M-10 -48 H10 V-26 Q10 -21 5 -21 H-5 Q-10 -21 -10 -26Z';
  const key = `${circ(0, -37, 2.8)}M-1.6 -35 L1.6 -35 L2.4 -28 L-2.4 -28Z`;
  const things: Thing[] = [];
  things.push({ sil: [lid], g: { all: [P(lid), P(lidLines, 0.7), P(lidBand, 1), ...lidRivets.map(([x, y]) => DOT(x, y, 1.4))] } });
  things.push({ sil: [box], g: { all: [P(box), P(planks, 0.7), P(straps, 1), ...rivets.map(([x, y]) => DOT(x, y, 1.5))] } });
  things.push({ sil: [plate], g: { all: [P(plate), P(key, 0.9)] } });
  return things;
}

function treasure(sc: Scene, x: number, y: number, rot: number): { back: Piece[][]; pile: Piece[][] } {
  const T: Tf = { x, y, rot };
  const parts = chestThings();
  const lidT = reg(sc, 3, mapThing(parts[0], T));
  const boxT = reg(sc, 4, mapThing(parts[1], T));
  const plateT = reg(sc, 4.5, mapThing(parts[2], T));
  const coins: Array<[number, number]> = [[-40, -62], [-24, -66], [-8, -68], [8, -66], [24, -66], [40, -62], [-32, -76], [-14, -80], [4, -80], [22, -78], [-4, -92]];
  const coinPs: Piece[][] = [];
  const coinThings = coins.map(([cx, cy], i) => {
    const [gx, gy] = mp(T, cx, cy);
    const th: Thing = { sil: [circ(gx, gy, 7.2)], g: { all: coin(gx, gy) } };
    return reg(sc, 3.2 + (cy > -70 ? 0.1 : 0) + i * 0.001, th);
  });
  coinPs.push(...coinThings.map((t) => t.g.all));
  const gems = [[-46, -56, 0.9], [46, -58, 0.9], [16, -92, 0.8]].map(([gx, gy, gs]) => {
    const [px, py] = mp(T, gx, gy);
    return reg(sc, 3.5, { sil: [gemD(px, py, gs)], g: { all: [P(gemD(px, py, gs)), P(gemLines(px, py, gs), 0.7)] } });
  });
  // pearls on a string over the front
  const pearls: Piece[] = [];
  const curve: Pt[] = [[-40, -30], [-28, -14], [0, -8], [28, -14], [40, -30]];
  const pearlSil: string[] = [];
  for (const q of walk(curve, 9.5)) {
    const [px, py] = mp(T, q.x, q.y);
    pearls.push(P(circ(px, py, 3.6), 0.9));
    pearlSil.push(circ(px, py, 3.6));
  }
  sc.sil(6, ...pearlSil);
  // coins that lie in the sand
  const lying = [[78, -3, 9, 4.6], [96, 1, 8, 4], [-76, -2, 8, 4]].map(([lx, ly, rx, ry]) => {
    const [px, py] = mp(T, lx, ly);
    const d = ellipsePath(px, py, rx, ry);
    return reg(sc, 4, { sil: [d], g: { all: [P(d), P(ellipsePath(px, py, rx * 0.6, ry * 0.55), 0.7)] } });
  });
  return {
    back: [lidT.g.all, boxT.g.all, plateT.g.all],
    pile: [...coinPs, ...gems.map((g) => g.g.all), pearls, ...lying.map((l) => l.g.all)],
  };
}

/** An old anchor; (0, 0) is the middle of the ring at the top. */
function anchorThing(x: number, y: number, rot: number, s: number): Thing[] {
  const T: Tf = { x, y, rot, s };
  const ringO = circ(0, 0, 9);
  const ringI = circ(0, 0, 4.6);
  const shaft = ribbon([[0, 6], [0, 40], [0, 80]], 8, 8, false, 8);
  const stock = ribbon([[-20, 24], [0, 24], [20, 24]], 7, 7, false, 6);
  const arms = ribbon([[-34, 56], [-24, 78], [0, 90], [24, 78], [34, 56]], 8, 8, false, 6);
  const fl = ['M-30 62 L-54 54 L-44 76Z', 'M30 62 L54 54 L44 76Z'];
  const T2 = (d: string): string => tf(d, T);
  const things: Thing[] = [
    { sil: [T2(arms), ...fl.map(T2)], g: { all: [P(T2(arms)), ...fl.map((d) => P(T2(d)))] } },
    { sil: [T2(shaft)], g: { all: [P(T2(shaft))] } },
    { sil: [T2(stock)], g: { all: [P(T2(stock))] } },
    { sil: [T2(ringO)], g: { all: [P(T2(ringO)), P(T2(ringI), 0.9)] } },
  ];
  return things;
}

function sharkTreasure(): Lesson {
  const sc = new Scene();
  const gy = (x: number): number => 346 + 5 * Math.sin((x + 20) / 44);
  const groundD = smooth(Array.from({ length: 12 }, (_, i): Pt => [-20 + i * 40, gy(-20 + i * 40)]), false);
  const sh = sharkThing();
  const TS: Tf = { x: 210, y: 140, s: 0.86 };
  const sbody = reg(sc, 8, mapThing(sh.body, TS));
  const sfins = sh.fins.map((fn, i) => reg(sc, 7 - i * 0.1, mapThing(fn, TS)));
  const ch = treasure(sc, 92, gy(92) + 2, -3);
  const school: Thing[] = [];
  const fishCfg: FishOpt = { h: 22, spread: 0.9, fins: true, smile: false, eyeR: 3.6, dorsal: 0.5 };
  for (let k = 0; k < 5; k++) {
    for (let j = 0; j <= k; j++) {
      const x = 150 + k * 30 + ((j * 7 + k * 3) % 5);
      const y = 262 + (j - k / 2) * 21 + ((j * 5 + k) % 4);
      school.push(reg(sc, 5 + school.length * 0.01, mapThing(fishThing({ ...fishCfg, stripes: (j + k) % 3 === 0 ? [14] : undefined }), { x, y, s: 0.27, fx: true, rot: ((j + k) % 3 - 1) * 4 })));
    }
  }
  const weeds = [kelp(232, gy(232), 70, 16, 4, 2)].flatMap((w, i) => w.map((t, j) => reg(sc, 1 + i * 0.05 + j * 0.01, t)));
  const fan = reg(sc, 2, fanCoral(30, gy(30) + 3, 44, 4));
  const brain = reg(sc, 4, brainCoral(214, gy(214) + 2, 26));
  const anch = anchorThing(356, gy(356) - 86, 12, 0.92).map((t, i) => reg(sc, 4 + i * 0.01, t));
  const sf1 = starfish(150, 372, 16, -60);
  const sh1 = scallop(300, 372, 26, 6);
  const sp1 = spiralShell(190, 376, 20, 0, true);
  const r1 = rock(48, 380, 18, 10);
  const r2 = rock(262, 382, 16, 9);
  for (const t of [sf1, sh1, sp1, r1, r2]) sc.sil(5, t.sil);
  const bub: Array<[number, number, number]> = [[352, 150, 5], [362, 134, 7], [350, 116, 4], [380, 120, 4], [20, 80, 6], [32, 58, 4], [14, 120, 4], [150, 60, 3], [270, 70, 4], [284, 56, 6]];
  for (const [bx, by, br] of bub) sc.sil(9, bubbleSil(bx, by, br));
  const jf = reg(sc, 5, jelly(346, 72, 0.8));
  const surface = wavy(24, 4, 56);
  const surface2 = wavy(40, 3, 70);

  sc.step(Zp(8, sbody.g.body));
  sc.step(Zp(8, sbody.g.face));
  sc.step(sfins.map((fn) => Zp(fn.z ?? 0, fn.g.all.slice(0, 1))));
  sc.step(sfins.map((fn) => Zp(fn.z ?? 0, fn.g.all.slice(1))), Zp(8, sbody.g.gills));
  sc.step(Zp(8, sbody.g.tail, sbody.g.back, sbody.g.belly));
  sc.step(Zp(0, P(groundD)));
  sc.step(ch.back.slice(0, 2).map((ps, i) => Zp(3 + i, ps)));
  sc.step(Zp(4.5, ch.back[2]));
  sc.step(ch.pile.slice(0, 11).map((ps, i) => Zp(3.2 + (i % 11 < 6 ? 0.1 : 0), ps)));
  sc.step(ch.pile.slice(11).map((ps) => Zp(4, ps)));
  sc.step(school.map((fs) => Zp(fs.z ?? 0, fs.g.body, fs.g.fins)));
  sc.step(school.map((fs) => Zp(fs.z ?? 0, fs.g.face, fs.g.pattern)));
  sc.step(anch.map((t) => Zp(t.z ?? 0, t.g.all)));
  sc.step(Zp(2, fan.g.all), Zp(4, brain.g.all));
  sc.step(weeds.map((w) => Zp(w.z ?? 0, w.g.all)));
  sc.step(Zp(5, jf.g.dome, jf.g.arms), Zp(5, jf.g.tens));
  sc.step(Zp(0, P(surface), P(surface2)));
  sc.step(bub.map(([bx, by, br]) => Zp(9, bubble(bx, by, br))));
  sc.step(Zp(5, sf1.ps, sh1.ps, sp1.ps), Zp(5, r1.ps, r2.ps));
  sc.step(Zp(0, [ripple(120, 360, 36), ripple(230, 362, 40), ripple(330, 356, 36), ripple(10, 364, 30)], dotsAt([[110, 352], [200, 356], [280, 368], [340, 386], [90, 392], [20, 388], [372, 358]])));
  return sc.lesson('reef-shark-treasure', 'Vriendelike haai en die skatkis', 'Friendly shark and the sunken treasure');
}

// ---------------------------------------------------------------- 5. the crab on the beach

/** A crab claw: a round hand with a wedge cut out (the pincers), pointing up; centre (0,0), radius r. */
const clawD = (r: number, open = 26): string => {
  const p = (deg: number, rr = r): string => `${f(rr * Math.cos(rad(deg)))} ${f(rr * Math.sin(rad(deg)))}`;
  return `M${p(-90 + open)} A${f(r)} ${f(r)} 0 1 1 ${p(-90 - open)} L${p(-90, r * 0.28)}Z`;
};

function crabThing(): { body: Thing; eyes: Thing[]; arms: Thing[]; claws: Thing[]; legs: Thing[] } {
  const bodyD = smooth([[0, -34], [48, -30], [78, -4], [68, 28], [32, 42], [-32, 42], [-68, 28], [-78, -4], [-48, -30]]);
  const body: Thing = {
    sil: [bodyD],
    g: {
      body: [P(bodyD)],
      face: [P('M-16 18 Q0 32 16 18', 1), P(circ(-40, 12, 7.5), 0.8), P(circ(40, 12, 7.5), 0.8), DOT(-6, 8, 1.6), DOT(6, 8, 1.6)],
      shellPat: [dotGrid(-60, -26, 120, 34, 12, 1.4, [[-40, 12, 10], [40, 12, 10]], bodyD), scales(bodyD, { x: -70, y: -30, w: 140, h: 14 }, 5, 0.6)].slice(0, 1),
    },
  };
  const mkEye = (sx: number): Thing => {
    const stalk = ribbon([[sx * 18, -26], [sx * 20, -48], [sx * 22, -60]], 9, 9, false, 6);
    return { sil: [stalk, circ(sx * 22, -68, 12.5)], g: { stalk: [P(stalk)], eye: eye(sx * 22, -68, 12.5, -sx * 0.2) } };
  };
  const spine = (sx: number): Pt[] => [[sx * 62, -2], [sx * 88, -14], [sx * 106, -36]];
  const arms = [-1, 1].map((sx): Thing => {
    const d = ribbon(spine(sx), 16, 13, false, 6);
    return { sil: [d], g: { all: [P(d)] } };
  });
  const claws = [-1, 1].map((sx): Thing => {
    const t: Tf = { x: sx * 120, y: -58, rot: sx * 22 };
    const d = tf(clawD(25, 28), t);
    return { sil: [d], g: { all: [P(d), P(tf('M-13 12 Q0 20 13 12', t), 0.8)] } };
  });
  const legSpines: Pt[][] = [
    [[62, 10], [92, 14], [108, 30], [114, 50]],
    [[58, 22], [88, 32], [102, 50], [104, 66]],
    [[48, 32], [74, 48], [84, 66], [84, 80]],
  ];
  const legs: Thing[] = [];
  for (const sx of [-1, 1]) {
    for (const ls of legSpines) {
      const sp = ls.map(([x, y]): Pt => [sx * x, y]);
      const d = ribbon(sp, 11, 7, false, 6);
      legs.push({ sil: [d], g: { all: [P(d)] } });
    }
  }
  return { body, eyes: [mkEye(-1), mkEye(1)], arms, claws, legs };
}

/** A crenellated top: from (x0, yb) up the left side, along the top with merlons, down the right side, closed. */
function crenel(x0: number, x1: number, yTop: number, mh: number, mw: number, yb: number): string {
  let d = `M${x0} ${yb} V${yTop + mh}`;
  const n = Math.max(2, Math.round((x1 - x0 + mw) / (mw * 2)));
  const gap = (x1 - x0 - n * mw) / (n - 1);
  for (let i = 0; i < n; i++) {
    const x = x0 + i * (mw + gap);
    d += `V${yTop} H${f(x + mw)} V${yTop + mh}`;
    if (i < n - 1) d += ` H${f(x + mw + gap)}`;
  }
  return d + ` V${yb}Z`;
}

function castleThings(cx: number, yb: number): Thing[] {
  const out: Thing[] = [];
  const keepD = crenel(cx - 20, cx + 20, yb - 96, 8, 7, yb);
  const lt = crenel(cx - 56, cx - 24, yb - 58, 7, 6, yb);
  const rt = crenel(cx + 24, cx + 56, yb - 58, 7, 6, yb);
  const wall = crenel(cx - 28, cx + 28, yb - 30, 6, 6, yb);
  const gate = `M${cx - 9} ${yb} V${yb - 14} Q${cx} ${yb - 28} ${cx + 9} ${yb - 14} V${yb}`;
  const win = (x: number, y: number, w: number, h: number): string => `M${x - w / 2} ${y + h} V${y + w / 2} Q${x} ${y - w / 2 + 1} ${x + w / 2} ${y + w / 2} V${y + h}Z`;
  const flag = (x: number, y: number, up: number): string => `M${x} ${y} V${y - up} M${x} ${y - up} L${x + 16} ${y - up + 5} L${x} ${y - up + 10}`;
  const pat = (d: string, x: number, y: number, w: number, h: number): Piece => ({ ...bricks(d, { x, y, w, h }, 13, 7, 0.55) });
  out.push({ sil: [keepD], g: { all: [P(keepD), pat(keepD, cx - 20, yb - 96, 40, 96), P(win(cx, yb - 72, 12, 16), 0.9), P(win(cx, yb - 48, 12, 16), 0.9), P(flag(cx, yb - 96, 24), 1)] } });
  out.push({ sil: [lt], g: { all: [P(lt), pat(lt, cx - 56, yb - 58, 32, 58), P(win(cx - 40, yb - 38, 9, 12), 0.9), P(flag(cx - 40, yb - 58, 18), 1)] } });
  out.push({ sil: [rt], g: { all: [P(rt), pat(rt, cx + 24, yb - 58, 32, 58), P(win(cx + 40, yb - 38, 9, 12), 0.9), P(flag(cx + 40, yb - 58, 18), 1)] } });
  out.push({ sil: [wall], g: { all: [P(wall), P(gate, 1)] } });
  return out;
}

/** A frond of a palm: a leaf with a vein and little leaflets (they touch the edge, so every part can be coloured). */
function frond(x: number, y: number, ang: number, len: number, w: number, droop: number): Thing {
  const a = rad(ang);
  const sp: Pt[] = [[x, y], [x + Math.cos(a) * len * 0.45, y + Math.sin(a) * len * 0.45 - len * 0.18], [x + Math.cos(a) * len * 0.8, y + Math.sin(a) * len * 0.8 - len * 0.1 + droop * 0.4], [x + Math.cos(a) * len, y + Math.sin(a) * len + droop]];
  const d = ribbon(sp, w * 0.5, 2, false, 6, w * 0.9);
  const dense = along(sp, 14);
  const vein = smooth(dense.filter((_, i) => i % 5 === 0).slice(0, Math.floor(dense.length / 5.1)), false);
  const lines: string[] = [];
  for (const q of walk(sp, 11)) {
    if (q.t < 0.12 || q.t > 0.92) continue;
    const hw = (w * 0.5 * (1 - q.t) + 2 * q.t + w * 0.9 * Math.sin(Math.PI * q.t)) / 2;
    for (const sd of [-1, 1]) {
      const na = q.a + sd * rad(62);
      lines.push(`M${f(q.x)} ${f(q.y)} L${f(q.x + Math.cos(na) * (hw + 1) * 1.15)} ${f(q.y + Math.sin(na) * (hw + 1) * 1.15)}`);
    }
  }
  return { sil: [d], g: { all: [P(d), P(vein, 0.9), { d: lines.join(''), clip: d, w: 0.7 }] } };
}

function bucketThing(x: number, y: number, s: number, rot: number): Thing {
  const t: Tf = { x, y, s, rot };
  const body = tf('M-22 -30 L22 -30 L16 0 L-16 0Z', t);
  const rim = tf('M-24 -34 Q0 -40 24 -34 L22 -30 L-22 -30Z', t);
  const handle = tf('M-22 -32 Q0 -66 22 -32', t);
  const stripes = tf('M-19.5 -20 L19.5 -20 M-17.8 -10 L17.8 -10', t);
  return { sil: [body, rim], g: { all: [P(handle, 1), P(body), P(rim), P(stripes, 0.8)] } };
}

function crabBeach(): Lesson {
  const sc = new Scene();
  const horizon = 176;
  const shoreD = waveRow(236, 14).d;
  const cr = crabThing();
  const TC: Tf = { x: 222, y: 316, s: 0.72 };
  const cbody = reg(sc, 8, mapThing(cr.body, TC));
  const ceyes = cr.eyes.map((e) => reg(sc, 5, mapThing(e, TC)));
  const carms = cr.arms.map((a) => reg(sc, 6, mapThing(a, TC)));
  const cclaws = cr.claws.map((a) => reg(sc, 7, mapThing(a, TC)));
  const clegs = cr.legs.map((a, i) => reg(sc, 3 + i * 0.01, mapThing(a, TC)));
  const castle = castleThings(78, 342).map((c, i) => reg(sc, 2 + i * 0.3, c));
  // palm
  const trunkSp: Pt[] = [[352, 352], [346, 300], [330, 236], [318, 176], [322, 128]];
  const trunkD = ribbon(trunkSp, 30, 16, false, 7);
  const trunk: Thing = { sil: [trunkD], g: { all: [P(trunkD), ...crossLines(trunkSp, 30, 16, 0, 15, 0.1, 0.96)] } };
  reg(sc, 4, trunk);
  const crownX = 322;
  const crownY = 124;
  const fr = [
    frond(crownX, crownY, -165, 78, 22, 26),
    frond(crownX, crownY, -135, 74, 22, 8),
    frond(crownX, crownY, -105, 64, 20, -4),
    frond(crownX, crownY, -75, 64, 20, -2),
    frond(crownX, crownY, -42, 76, 22, 10),
    frond(crownX, crownY, -12, 78, 22, 28),
    frond(crownX, crownY, 150, 70, 20, 26),
    frond(crownX, crownY, 30, 68, 20, 24),
  ].map((fn, i) => reg(sc, 4.2 + (i % 2) * 0.05 + i * 0.001, fn));
  const nuts = [[crownX - 9, crownY + 11, 8], [crownX + 8, crownY + 12, 8], [crownX, crownY + 22, 7.5]].map(([nx, ny, nr], i) => reg(sc, 5 + i * 0.1, { sil: [circ(nx, ny, nr)], g: { all: [P(circ(nx, ny, nr)), P(`M${f(nx - nr * 0.5)} ${f(ny - nr * 0.1)} A${f(nr * 0.55)} ${f(nr * 0.55)} 0 0 1 ${f(nx - nr * 0.05)} ${f(ny - nr * 0.55)}`, 0.8)] } }));
  const bucket = reg(sc, 5, bucketThing(48, 392, 1.05, -8));
  const sf1 = starfish(150, 366, 17, -70);
  const sf2 = starfish(300, 384, 13, -20);
  const sh1 = scallop(188, 384, 24, -8);
  const sh2 = scallop(346, 392, 20, 14);
  const sp1 = spiralShell(120, 388, 20, 0);
  const r1 = rock(260, 366, 12, 7);
  const r2 = rock(20, 340, 14, 8);
  for (const t of [sf1, sf2, sh1, sh2, sp1, r1, r2]) sc.sil(5, t.sil);
  // sky
  const sunD = circ(62, 62, 28);
  const raysD = sunRays(62, 62, 28, 12, 18, 10, 8);
  const sunRing = circ(62, 62, 19);
  const clouds = [cloudD(190, 54, 1.0), cloudD(248, 92, 0.6), cloudD(128, 118, 0.55, [[-30, 11], [-10, 17], [12, 18], [30, 12]])];
  clouds.forEach((d) => sc.sil(1, d));
  const gulls = [gull(214, 122, 0.7, -6), gull(372, 54, 0.85, 6), gull(150, 80, 0.6, 4)].map((g) => reg(sc, 3, g));
  const sea = [waveRow(194, 7).d, waveRow(210, 8, true).d];
  const tinyBoat = reg(sc, 3, boat(120, 181, 0.3));
  const foam = waveRow(246, 12, true).d;

  sc.step(Zp(8, cbody.g.body));
  sc.step(ceyes.map((e) => Zp(5, e.g.stalk)), ceyes.map((e) => Zp(5, e.g.eye)));
  sc.step(carms.map((a) => Zp(6, a.g.all)), cclaws.map((a) => Zp(7, a.g.all)));
  sc.step(clegs.map((a) => Zp(a.z ?? 0, a.g.all)));
  sc.step(Zp(8, cbody.g.face), Zp(8, cbody.g.shellPat));
  sc.step(Zp(0, P(shoreD)), Zp(0, P(`M-20 ${horizon} L420 ${horizon}`)));
  sc.step(castle.map((c) => Zp(c.z ?? 0, c.g.all)));
  sc.step(Zp(4, trunk.g.all));
  sc.step(fr.map((fn) => Zp(fn.z ?? 0, fn.g.all)));
  sc.step(nuts.map((n) => Zp(n.z ?? 0, n.g.all)));
  sc.step(Zp(1, P(sunD), P(raysD), P(sunRing, 0.8)));
  sc.step(clouds.map((d) => Zp(1, P(d))));
  sc.step(gulls.map((g) => Zp(3, g.g.all)));
  sc.step(Zp(0, sea.map((d) => P(d)), P(foam, 0.9)), Zp(3, tinyBoat.g.hull, tinyBoat.g.mast, tinyBoat.g.sails));
  sc.step(Zp(5, bucket.g.all));
  sc.step(Zp(5, sf1.ps, sf2.ps), Zp(5, sh1.ps, sh2.ps, sp1.ps), Zp(5, r1.ps, r2.ps));
  sc.step(Zp(0, [ripple(110, 320, 30), ripple(270, 342, 36), ripple(20, 364, 30), ripple(210, 398, 40), ripple(356, 372, 30)], dotsAt([[150, 330], [200, 350], [330, 330], [100, 372], [240, 380], [380, 340], [60, 300], [10, 392], [290, 316], [180, 296]])));
  return sc.lesson('reef-crab-beach', 'Krap op die strand', 'Crab on the beach');
}

// ---------------------------------------------------------------- 6. three dolphins at sunset

/** A dolphin, facing right (local: the middle of the body is 0 0, the beak at x 94). */
function dolphinThing(): { body: Thing; fins: Thing[]; eyeAt: Pt } {
  const bodyD = smooth([[91, 6], [80, -5], [63, -10], [46, -30], [18, -42], [-20, -39], [-54, -25], [-84, -8], [-98, -5], [-102, 0], [-98, 5], [-84, 8], [-54, 25], [-16, 39], [24, 37], [52, 28], [72, 21], [84, 15]], true, 1);
  const yt = (x: number): number => yRange(bodyD, x)[0];
  const yb = (x: number): number => yRange(bodyD, x)[1];
  const lineFull = `M91 8 Q78 17 60 19 C20 25 -30 20 -84 ${f(yb(-84) - 1)}`;
  const dorsal = `M8 ${f(yt(8))} Q-10 -76 -40 -68 Q-24 -54 -36 ${f(yt(-36))}`;
  const pect = `M26 ${f(yb(26))} Q16 70 -14 80 Q0 58 -4 ${f(yb(-4))}`;
  const closedOf = (d: string): string => d + 'Z';
  const fin = (d: string, lines: string): Thing => ({ sil: [closedOf(d)], g: { all: [P(d), { d: lines, clip: closedOf(d), w: 0.7 }] } });
  const body: Thing = {
    sil: [bodyD],
    g: {
      body: [P(bodyD), P(lineFull, 1)],
      face: [...eye(42, -12, 9, 0.2), P('M60 19 Q55 14 51 12', 0.9), P('M33 -25 Q40 -32 49 -29', 0.8), P(circ(26, 7, 6.5), 0.8), DOT(80, -1, 1.3)],
      back: [dotGrid(-70, -36, 100, 26, 10, 1.3, [[42, -12, 12], [26, 7, 9]], bodyD)],
    },
  };
  const flukeD = 'M-92 0 C-92 -30 -118 -62 -150 -60 C-140 -44 -126 -22 -108 0 C-126 22 -140 44 -150 60 C-118 62 -92 30 -92 0Z';
  const fluke: Thing = { sil: [flukeD], g: { all: [P(flukeD), hatchWhere(flukeD, { x: -152, y: -62, w: 62, h: 124 }, 62, 7, (x) => x < -108, 0.6)] } };
  return { body, fins: [fin(dorsal, 'M4 -36 Q-10 -58 -30 -60 M-14 -36 Q-20 -50 -30 -54'), fin(pect, 'M22 54 Q12 62 -2 68 M18 44 Q8 52 0 56'), fluke], eyeAt: [40, -9] };
}

const sparkle = (x: number, y: number, r: number): string => tf('M0 -7 Q1.4 -1.4 7 0 Q1.4 1.4 0 7 Q-1.4 1.4 -7 0 Q-1.4 -1.4 0 -7Z', { x, y, s: r / 7 });

function dolphins(): Lesson {
  const sc = new Scene();
  const horizon = 236;
  const dol = dolphinThing();
  const place = (T: Tf, z: number): { body: Thing; fins: Thing[] } => ({
    body: reg(sc, z, mapThing(dol.body, T)),
    fins: dol.fins.map((fn, i) => reg(sc, z - 0.1 - i * 0.01, mapThing(fn, T))),
  });
  const dA = place({ x: 124, y: 128, s: 0.7, rot: -22 }, 6);
  const dB = place({ x: 296, y: 116, s: 0.62, rot: 20, fx: true }, 6);
  const dC = place({ x: 208, y: 300, s: 0.5, rot: -56 }, 9);
  // sun
  const sunC: Pt = [200, 232];
  const sunD = circ(sunC[0], sunC[1], 62);
  sc.sil(1, sunD);
  const rayLines: string[] = [];
  for (let a = -172; a <= -8; a += 12) rayLines.push(`M${f(sunC[0] + 68 * Math.cos(rad(a)))} ${f(sunC[1] + 68 * Math.sin(rad(a)))} L${f(sunC[0] + 400 * Math.cos(rad(a)))} ${f(sunC[1] + 400 * Math.sin(rad(a)))}`);
  const sunFace = [DOT(180, 206, 3), DOT(220, 206, 3), P('M184 218 Q200 229 216 218', 1.1), P(circ(165, 218, 7), 0.8), P(circ(235, 218, 7), 0.8), P(circ(200, 232, 50), 0.8)];
  // sea
  sc.sil(2, `M-20 ${horizon} L420 ${horizon} L420 420 L-20 420Z`);
  const rows: Array<[number, number, number]> = [[250, 8, 3], [268, 10, 4], [290, 12, 5], [318, 15, 8], [350, 18, 10], [386, 22, 12]];
  const rowLines = rows.map(([y, r, z], i) => ({ ...waveRow(y, r, i % 2 === 1), z }));
  for (const r of rowLines) sc.sil(r.z, `${r.d} L420 430 L-20 430Z`);
  const clouds = [cloudD(70, 78, 1.0, [[-52, 8], [-30, 12], [-8, 14], [16, 12], [42, 9]]), cloudD(334, 188, 0.9, [[-44, 8], [-24, 12], [0, 14], [24, 11], [46, 8]]), cloudD(214, 40, 0.85, [[-40, 9], [-20, 13], [4, 15], [28, 11], [46, 8]])];
  clouds.forEach((d) => sc.sil(2, d));
  const gulls = [gull(352, 42, 0.8, -6), gull(30, 40, 0.65, 6), gull(150, 70, 0.6, 3)].map((g) => reg(sc, 3, g));
  const sparkles = [[250, 170, 7], [160, 196, 6], [372, 100, 6], [40, 150, 5], [290, 40, 5], [354, 160, 4]].map(([x, y, r]) => sparkle(x, y, r));
  sparkles.forEach((d) => sc.sil(3, d));
  // water drops around the dolphins
  const dropsAt: Array<[number, number, number, number]> = [[50, 196, 12, 28], [66, 210, 9, 20], [158, 196, 10, -20], [334, 170, 12, -26], [356, 188, 9, -30], [246, 160, 10, 24]];
  const dropDs = dropsAt.map(([x, y, l, r]) => drop(x, y, l, l * 0.7, r));
  dropDs.forEach((d) => sc.sil(4, d));

  for (const d of [dA, dB, dC]) {
    sc.step(Zp(d.body.z ?? 0, d.body.g.body));
    sc.step(Zp(d.body.z ?? 0, d.body.g.face));
    sc.step(d.fins.map((fn) => Zp(fn.z ?? 0, fn.g.all)));
    sc.step(Zp(d.body.z ?? 0, d.body.g.back));
  }
  sc.step(Zp(1, P(sunD)), Zp(1, sunFace));
  sc.step(Zp(0, P(rayLines.join(''))));
  sc.step(clouds.map((d) => Zp(2, P(d))));
  sc.step(Zp(0, P(`M-20 ${horizon} L420 ${horizon}`)), rowLines.slice(0, 4).map((r) => Zp(r.z, P(r.d))));
  sc.step(rowLines.slice(4).map((r) => Zp(r.z, P(r.d))), rowLines.map((r) => Zp(r.z, P(r.inner, 0.8))));
  sc.step(gulls.map((g) => Zp(3, g.g.all)), Zp(4, dropDs.map((d) => P(d))));
  sc.step(Zp(3, sparkles.map((d) => P(d))));
  return sc.lesson('reef-dolphins-sunset', 'Drie dolfyne by sonsondergang', 'Three dolphins at sunset');
}

// (each scene is built when it is first opened; see lazy.ts)
export const SCENES_REEF: Lesson[] = [
  lazyLesson(['reef-turtle-coral', 'Skilpad by die koraalrif', 'Sea turtle at the coral reef'], 400, reefTurtle),
  lazyLesson(['reef-octopus-seahorse', 'Seekat en seeperd tussen die seegras', 'Octopus and seahorse in the seaweed'], 400, octopusSeahorse),
  lazyLesson(['reef-whale-boat', 'Walvis en seilbootjie', 'Whale and little boat'], 400, whaleBoat),
  lazyLesson(['reef-shark-treasure', 'Vriendelike haai en die skatkis', 'Friendly shark and the sunken treasure'], 400, sharkTreasure),
  lazyLesson(['reef-crab-beach', 'Krap op die strand', 'Crab on the beach'], 400, crabBeach),
  lazyLesson(['reef-dolphins-sunset', 'Drie dolfyne by sonsondergang', 'Three dolphins at sunset'], 400, dolphins),
];

// The helpers, for the denser pictures in scenes-dense.ts
export { Scene, along, anemone, boxOf, branchCoral, brainCoral, bubble, bubbleSil, circ, cloudD, DOT, dotsAt, drop, eye, fanCoral, fishThing, flatten, gull, hexgrid, inShape, jelly, kelp, mapThing, mp, P, parse, reg, ribbon, ringsIn, ripple, rock, scallop, shapeOf, smooth, spiralShell, sparkle, starD, starfish, sunRays, tf, tubes, turtleThing, walk, wavy, yRange, Zp };
export type { Pt, SP, Thing, Tf, Z };
