// @ts-nocheck -- generated-style art code: shapes are checked by the picture tests and by looking at them
// Cute animals: big colouring scenes on a square of 400 (see owl.ts for how a picture is made).
// A bear picnic, a panda by a stream, a koala family, a baby elephant in the bath, penguins on an iceberg, meerkats in the Kalahari.
import { dots, ellipsePath, feathers, fur, grid, hatch, leaves, scales } from '../pattern';
import type { Box } from '../pattern';
import type { Lesson, Piece } from '../lessons';
import { lazyLesson } from './lazy';

// ---------- small tools ----------
const f = (n: number): string => String(Math.round(n * 10) / 10);
type Pt = [number, number];
const rd = (deg: number): number => (deg * Math.PI) / 180;

/** Moves every point of a path (absolute M L C Q A Z) through a mapping; arc radii scale with sc, arcs turn by rotDeg. */
function xf(d: string, m: (x: number, y: number) => Pt, sc = 1, rotDeg = 0): string {
  return d.replace(/([MLCQAZ])([^MLCQAZ]*)/g, (_s, c: string, rest: string) => {
    const v = rest.trim().length ? rest.trim().split(/[\s,]+/).map(Number) : [];
    if (c === 'Z') return 'Z';
    if (c === 'A') {
      const [rx, ry, rot, la, sw, x, y] = v;
      const [X, Y] = m(x, y);
      return `A${f(rx * sc)} ${f(ry * sc)} ${f(rot + rotDeg)} ${la} ${sw} ${f(X)} ${f(Y)}`;
    }
    const out: string[] = [];
    for (let i = 0; i < v.length; i += 2) {
      const [X, Y] = m(v[i], v[i + 1]);
      out.push(`${f(X)} ${f(Y)}`);
    }
    return c + out.join(' ');
  });
}
/** Place a path made around (0,0): rotate (deg), scale, move; mx mirrors left-right first. */
const put = (d: string, x: number, y: number, rot = 0, sc = 1, mx = false): string => {
  const c = Math.cos(rd(rot));
  const s = Math.sin(rd(rot));
  return xf(d, (a, b) => {
    const p = mx ? -a : a;
    return [x + sc * (p * c - b * s), y + sc * (p * s + b * c)];
  }, sc, mx ? -rot : rot);
};
/** The same path on the other side of the picture. */
const mirror = (d: string): string => xf(d, (a, b) => [400 - a, b]).replace(/A([\d.]+) ([\d.]+) (-?[\d.]+) (\d) (\d)/g, (_m, rx, ry, rot, la, sw) => `A${rx} ${ry} ${-Number(rot)} ${la} ${1 - Number(sw)}`);

/** A smooth curve through points (Catmull-Rom as cubic curves); closed by default. */
function sm(pts: Pt[], closed = true): string {
  const n = pts.length;
  const g = (i: number): Pt => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  const last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) {
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return closed ? d + 'Z' : d;
}
const E = (cx: number, cy: number, rx: number, ry: number): string => ellipsePath(cx, cy, rx, ry);
/** A turned ellipse (deg). */
const ER = (cx: number, cy: number, rx: number, ry: number, deg: number): string => put(ellipsePath(0, 0, rx, ry), cx, cy, deg);
const C = (cx: number, cy: number, r: number): string => ellipsePath(cx, cy, r, r);

const pc = (d: string, w?: number): Piece => (w ? { d, w } : { d });
const dotP = (x: number, y: number, r = 2.5): Piece => ({ d: `M${f(x - r)} ${f(y)} A${r} ${r} 0 1 0 ${f(x + r)} ${f(y)} A${r} ${r} 0 1 0 ${f(x - r)} ${f(y)}Z`, dot: true });
/** A shiny eye: a black disc with a little hole of light. */
const eye = (x: number, y: number, r = 7): Piece => ({
  d: `M${f(x - r)} ${f(y)} A${r} ${r} 0 1 0 ${f(x + r)} ${f(y)} A${r} ${r} 0 1 0 ${f(x - r)} ${f(y)}Z M${f(x + r * 0.15)} ${f(y - r * 0.45)} A${f(r * 0.32)} ${f(r * 0.32)} 0 1 1 ${f(x + r * 0.15 + r * 0.64)} ${f(y - r * 0.45)} A${f(r * 0.32)} ${f(r * 0.32)} 0 1 1 ${f(x + r * 0.15)} ${f(y - r * 0.45)}Z`,
  dot: true,
});

// ---------- hiding what is behind something in front ----------
type Poly = Pt[];
const polyCache = new Map<string, Poly[]>();
function arcPts(p0: Pt, rx0: number, ry0: number, phiDeg: number, la: number, sw: number, p1: Pt): Poly {
  let rx = Math.abs(rx0), ry = Math.abs(ry0);
  if (!rx || !ry) return [p1];
  const phi = rd(phiDeg), cs = Math.cos(phi), sn = Math.sin(phi);
  const dx = (p0[0] - p1[0]) / 2, dy = (p0[1] - p1[1]) / 2;
  const x1 = cs * dx + sn * dy, y1 = -sn * dx + cs * dy;
  const lam = (x1 * x1) / (rx * rx) + (y1 * y1) / (ry * ry);
  if (lam > 1) (rx *= Math.sqrt(lam)), (ry *= Math.sqrt(lam));
  const num = rx * rx * ry * ry - rx * rx * y1 * y1 - ry * ry * x1 * x1;
  const den = rx * rx * y1 * y1 + ry * ry * x1 * x1;
  const co = Math.sqrt(Math.max(0, num / den)) * (la === sw ? -1 : 1);
  const cxp = (co * rx * y1) / ry, cyp = (-co * ry * x1) / rx;
  const cx = cs * cxp - sn * cyp + (p0[0] + p1[0]) / 2, cy = sn * cxp + cs * cyp + (p0[1] + p1[1]) / 2;
  const t1 = Math.atan2((y1 - cyp) / ry, (x1 - cxp) / rx);
  const t2 = Math.atan2((-y1 - cyp) / ry, (-x1 - cxp) / rx);
  let dt = t2 - t1;
  if (sw && dt < 0) dt += 2 * Math.PI;
  if (!sw && dt > 0) dt -= 2 * Math.PI;
  const n = Math.max(2, Math.ceil(Math.abs(dt) / 0.12));
  const out: Poly = [];
  for (let k = 1; k <= n; k++) {
    const t = t1 + (dt * k) / n;
    out.push([cx + rx * Math.cos(t) * cs - ry * Math.sin(t) * sn, cy + rx * Math.cos(t) * sn + ry * Math.sin(t) * cs]);
  }
  out[out.length - 1] = p1;
  return out;
}
/** A path as lists of points (curves cut into many little steps). */
function flatten(d: string): Poly[] {
  const hit = polyCache.get(d);
  if (hit) return hit;
  const out: Poly[] = [];
  const toks = d.match(/[MLCQAZ]|-?\d*\.?\d+/g) ?? [];
  let i = 0;
  let cur: Pt = [0, 0], start: Pt = [0, 0];
  let poly: Poly = [];
  const num = (): number => Number(toks[i++]);
  const more = (): boolean => i < toks.length && !/[A-Z]/.test(toks[i]);
  while (i < toks.length) {
    const c = toks[i++];
    if (c === 'M') {
      if (poly.length) out.push(poly);
      cur = [num(), num()];
      start = cur;
      poly = [cur];
    } else if (c === 'Z') {
      poly.push(start);
      cur = start;
    } else if (!'LCQA'.includes(c)) {
    } else {
      do {
        if (c === 'L') {
          cur = [num(), num()];
          poly.push(cur);
        } else if (c === 'C') {
          const a: Pt = [num(), num()], b: Pt = [num(), num()], e: Pt = [num(), num()];
          for (let k = 1; k <= 10; k++) {
            const t = k / 10, u = 1 - t;
            poly.push([u * u * u * cur[0] + 3 * u * u * t * a[0] + 3 * u * t * t * b[0] + t * t * t * e[0], u * u * u * cur[1] + 3 * u * u * t * a[1] + 3 * u * t * t * b[1] + t * t * t * e[1]]);
          }
          cur = e;
        } else if (c === 'Q') {
          const a: Pt = [num(), num()], e: Pt = [num(), num()];
          for (let k = 1; k <= 8; k++) {
            const t = k / 8, u = 1 - t;
            poly.push([u * u * cur[0] + 2 * u * t * a[0] + t * t * e[0], u * u * cur[1] + 2 * u * t * a[1] + t * t * e[1]]);
          }
          cur = e;
        } else if (c === 'A') {
          const rx = num(), ry = num(), rot = num(), la = num(), sw = num();
          const e: Pt = [num(), num()];
          poly.push(...arcPts(cur, rx, ry, rot, la, sw, e));
          cur = e;
        }
      } while (more());
    }
  }
  if (poly.length) out.push(poly);
  polyCache.set(d, out);
  return out;
}
const inPoly = (poly: Poly, x: number, y: number): boolean => {
  let r = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) r = !r;
  }
  return r;
};
/** A line with the parts that lie behind the closed shapes in front cut away (it stops at their outline). */
function cut(d: string, fronts: string[], step = 5): string {
  const polys = fronts.flatMap((s) => flatten(s));
  const boxes = polys.map((p) => [Math.min(...p.map((q) => q[0])), Math.max(...p.map((q) => q[0])), Math.min(...p.map((q) => q[1])), Math.max(...p.map((q) => q[1]))]);
  const hid = (x: number, y: number): boolean => polys.some((p, k) => x >= boxes[k][0] && x <= boxes[k][1] && y >= boxes[k][2] && y <= boxes[k][3] && inPoly(p, x, y));
  const parts: string[] = [];
  for (const line of flatten(d)) {
    const straight = line.length === 2;
    const stp = straight ? 2 : step;
    const pts: Poly = [line[0]];
    let carry = 0;
    for (let k = 1; k < line.length; k++) {
      const a = line[k - 1], b = line[k];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (len < 1e-6) continue;
      let t = stp - carry;
      while (t <= len) {
        pts.push([a[0] + ((b[0] - a[0]) * t) / len, a[1] + ((b[1] - a[1]) * t) / len]);
        t += stp;
      }
      carry = len - (t - stp);
    }
    pts.push(line[line.length - 1]);
    const edge = (v: Pt, h: Pt): Pt => {
      let a = v, b = h;
      for (let k = 0; k < 6; k++) {
        const m: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
        if (hid(m[0], m[1])) b = m;
        else a = m;
      }
      return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    };
    let run: Poly = [];
    const flush = (): void => {
      if (run.length >= 2) parts.push(run.length > 2 && !straight ? sm(run, false) : `M${f(run[0][0])} ${f(run[0][1])} L${f(run[run.length - 1][0])} ${f(run[run.length - 1][1])}`);
      run = [];
    };
    for (let k = 0; k < pts.length; k++) {
      const h = hid(pts[k][0], pts[k][1]);
      if (!h) {
        if (!run.length && k > 0 && hid(pts[k - 1][0], pts[k - 1][1])) run.push(edge(pts[k], pts[k - 1]));
        run.push(pts[k]);
      } else if (run.length) {
        run.push(edge(pts[k - 1], pts[k]));
        flush();
      }
    }
    flush();
  }
  return parts.join(' ');
}
/** A piece with the parts hidden that lie behind the shapes in front. */
const behind = (p: Piece | string, fronts: string[], w?: number): Piece => {
  const base: Piece = typeof p === 'string' ? { d: p, ...(w ? { w } : {}) } : p;
  return { ...base, d: cut(base.d, fronts) || 'M0 0' };
};

// ---------- scenery ----------
/** A fluffy flat-bottomed outline: circles [x, radius, lift] left to right (first and last sit on the base). */
function fluff(base: number, cs: Array<[number, number, number]>): string {
  const c = cs.map(([x, r, l]) => ({ x, r, y: base - r - l }));
  const ang = (p: Pt, k: number): number => Math.atan2(p[1] - c[k].y, p[0] - c[k].x);
  const ins: Pt[] = [];
  for (let k = 0; k + 1 < c.length; k++) {
    const a = c[k], b = c[k + 1];
    const dx = b.x - a.x, dy = b.y - a.y, dd = Math.hypot(dx, dy);
    const aa = (a.r * a.r - b.r * b.r + dd * dd) / (2 * dd);
    const h = Math.sqrt(Math.max(0, a.r * a.r - aa * aa));
    const mx = a.x + (aa * dx) / dd, my = a.y + (aa * dy) / dd;
    const p1: Pt = [mx - (h * dy) / dd, my + (h * dx) / dd];
    const p2: Pt = [mx + (h * dy) / dd, my - (h * dx) / dd];
    ins.push(p1[1] < p2[1] ? p1 : p2);
  }
  const span = (a0: number, a1: number): number => (((a1 - a0) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
  let d = `M${f(c[0].x)} ${f(base)}`;
  for (let k = 0; k < c.length; k++) {
    const a0 = k === 0 ? Math.PI / 2 : ang(ins[k - 1], k);
    const to: Pt = k === c.length - 1 ? [c[k].x, base] : ins[k];
    const a1 = k === c.length - 1 ? Math.PI / 2 : ang(ins[k], k);
    d += ` A${f(c[k].r)} ${f(c[k].r)} 0 ${span(a0, a1) > Math.PI ? 1 : 0} 1 ${f(to[0])} ${f(to[1])}`;
  }
  return d + 'Z';
}
/** A cloud: x,y is the left end of its flat bottom, w the width. kind picks one of three shapes. */
function cloud(x: number, y: number, w: number, kind = 0, flip = false): string {
  const sets: Array<Array<[number, number, number]>> = [
    [[12, 12, 0], [32, 19, 6], [56, 25, 9], [79, 17, 2], [92, 9, 0]],
    [[14, 14, 0], [38, 21, 9], [63, 18, 3], [86, 11, 0]],
    [[10, 10, 0], [28, 16, 4], [47, 22, 10], [68, 20, 4], [86, 14, 0]],
  ];
  const k = w / 100;
  const cs = sets[kind % 3].map(([cx, r, l]): [number, number, number] => [x + (flip ? 100 - cx : cx) * k, r * k, l * k]);
  if (flip) cs.reverse();
  return fluff(y, cs);
}
/** The lines inside a cloud (a curl or two). */
const cloudLines = (x: number, y: number, w: number): Piece => {
  const k = w / 100;
  return pc(`M${f(x + 26 * k)} ${f(y - 8 * k)} Q${f(x + 36 * k)} ${f(y - 15 * k)} ${f(x + 46 * k)} ${f(y - 8 * k)} M${f(x + 60 * k)} ${f(y - 12 * k)} Q${f(x + 68 * k)} ${f(y - 18 * k)} ${f(x + 76 * k)} ${f(y - 12 * k)}`, 0.7);
};
/** A scalloped ellipse: n round bumps (crowns of trees, bushes, fluffy things). */
function scal(cx: number, cy: number, rx: number, ry: number, n: number, rf = 0.62, ph = -90): string {
  const p = (k: number): Pt => [cx + rx * Math.cos(rd(ph + (360 / n) * k)), cy + ry * Math.sin(rd(ph + (360 / n) * k))];
  let d = `M${f(p(0)[0])} ${f(p(0)[1])}`;
  for (let k = 1; k <= n; k++) {
    const a = p(k - 1), b = p(k % n);
    const r = Math.hypot(b[0] - a[0], b[1] - a[1]) * rf;
    d += ` A${f(r)} ${f(r)} 0 0 1 ${f(b[0])} ${f(b[1])}`;
  }
  return d + 'Z';
}
/** A leaf (pointed at both ends) from (x,y) in the direction ang (deg), length len, width wid. */
const leaf = (x: number, y: number, ang: number, len: number, wid = len * 0.4): string => put(`M0 0 C${f(len * 0.25)} ${f(-wid)} ${f(len * 0.75)} ${f(-wid * 0.9)} ${f(len)} 0 C${f(len * 0.75)} ${f(wid * 0.9)} ${f(len * 0.25)} ${f(wid)} 0 0Z`, x, y, ang);
const rib = (x: number, y: number, ang: number, len: number): Piece => pc(put(`M${f(len * 0.1)} 0 L${f(len * 0.78)} 0`, x, y, ang), 0.6);
/** A leaf with its rib. */
const leafP = (x: number, y: number, ang: number, len: number, wid?: number): Piece[] => [pc(leaf(x, y, ang, len, wid)), rib(x, y, ang, len)];
/** A tuft of grass: three blades, closed. */
const tuft = (x: number, y: number, s = 1, mx = false): string => put('M-9 0 Q-11 -12 -14 -20 Q-6 -14 -3 -6 Q-2 -17 0 -26 Q3 -17 4 -6 Q8 -14 14 -18 Q11 -8 9 0Q0 3 -9 0Z', x, y, 0, s, mx);
/** A flower: n petals round a centre circle of radius r0, reaching out to r1 (the centre is drawn by the caller). */
function flower(x: number, y: number, r0: number, r1: number, n: number, rot = -90, wf = 0.48): string {
  const L = r1 - r0;
  const w = L * wf * (n > 6 ? 0.8 : 1);
  const petal = `M0 0 C${f(L * 0.1)} ${f(-w * 1.15)} ${f(L * 0.8)} ${f(-w * 1.25)} ${f(L)} 0 C${f(L * 0.8)} ${f(w * 1.25)} ${f(L * 0.1)} ${f(w * 1.15)} 0 0Z`;
  const parts: string[] = [];
  for (let k = 0; k < n; k++) {
    const a = rot + (360 / n) * k;
    parts.push(put(petal, x + (r0 - 0.5) * Math.cos(rd(a)), y + (r0 - 0.5) * Math.sin(rd(a)), a));
  }
  return parts.join(' ');
}
/** A mushroom standing on (x, y). */
const mushroom = (x: number, y: number, s: number): Piece[] => [
  pc(put('M-5 0 L-4.5 13 Q0 16 4.5 13 L5 0Z', x, y, 0, s)),
  pc(put('M-15 0 A15 13 0 0 1 15 0 Q0 5 -15 0Z', x, y, 0, s)),
  pc(C(x - 6 * s, y - 7 * s, 2.6 * s), 0.8), pc(C(x + 5 * s, y - 8 * s, 3 * s), 0.8), pc(C(x, y - 3 * s, 1.8 * s), 0.8),
];
/** A stem as a curved line from (x,y) up to (x2,y2). */
const stem = (x: number, y: number, x2: number, y2: number, bend = 6): Piece => pc(`M${f(x)} ${f(y)} Q${f((x + x2) / 2 + bend)} ${f((y + y2) / 2)} ${f(x2)} ${f(y2)}`);
/** A flower on a stem with a leaf: pieces. */
function bloom(x: number, y: number, r: number, base: number, n = 5, rot = -90): Piece[] {
  return [
    stem(x, base, x, y + r * 0.9, x % 2 ? 5 : -5),
    pc(flower(x, y, r * 0.38, r, n, rot)),
    pc(C(x, y, r * 0.4)),
    pc(leaf(x, base - (base - y) * 0.35, x % 2 ? -30 : 210, r * 1.1, r * 0.34)),
  ];
}
/** A sun with a face (when face) and long rays. Pieces: disc, rays; face separately. */
function sunPieces(x: number, y: number, r: number, n = 12): Piece[] {
  let d = '';
  for (let k = 0; k < n; k++) {
    const a = -90 + (360 / n) * k;
    const R = k % 2 ? r * 1.55 : r * 1.9;
    const hw = 360 / n * 0.2;
    const P = (rr: number, da: number): string => `${f(x + rr * Math.cos(rd(a + da)))} ${f(y + rr * Math.sin(rd(a + da)))}`;
    d += `M${P(r, -hw)} L${P(R, 0)} L${P(r, hw)}Z `;
  }
  return [pc(C(x, y, r)), pc(d.trim())];
}
function sunFace(x: number, y: number, r: number): Piece[] {
  return [
    eye(x - r * 0.36, y - r * 0.1, r * 0.13),
    eye(x + r * 0.36, y - r * 0.1, r * 0.13),
    pc(`M${f(x - r * 0.38)} ${f(y + r * 0.22)} Q${f(x)} ${f(y + r * 0.7)} ${f(x + r * 0.38)} ${f(y + r * 0.22)}`),
    pc(E(x - r * 0.62, y + r * 0.2, r * 0.18, r * 0.12), 0.8),
    pc(E(x + r * 0.62, y + r * 0.2, r * 0.18, r * 0.12), 0.8),
  ];
}
/** A hill: an open line over the whole width, from heights given by points; also its closed shape. */
const hillLine = (pts: Pt[]): string => sm(pts, false);
const hillShape = (pts: Pt[]): string => `${hillLine(pts)} L${f(pts[pts.length - 1][0])} 420 L${f(pts[0][0])} 420Z`;
/** Height of a smooth hill line at x (linear between many samples of the same curve). */
function hillAt(pts: Pt[], x: number): number {
  const g = (i: number): Pt => pts[Math.max(0, Math.min(pts.length - 1, i))];
  for (let i = 0; i + 1 < pts.length; i++) {
    if (x >= pts[i][0] && x <= pts[i + 1][0]) {
      const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
      let best = p1[1], bd = 1e9;
      for (let t = 0; t <= 1.0001; t += 0.02) {
        const u = 1 - t;
        const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
        const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
        const bx = u * u * u * p1[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * p2[0];
        const by = u * u * u * p1[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * p2[1];
        if (Math.abs(bx - x) < bd) (bd = Math.abs(bx - x)), (best = by);
      }
      return best;
    }
  }
  return pts[0][1];
}
/** A pebble: a rounded stone. */
const pebble = (x: number, y: number, rx: number, ry: number, rot = 0): string => ER(x, y, rx, ry, rot);
/** A star with n points. */
const star = (x: number, y: number, r0: number, r1: number, n = 5, rot = -90): string => {
  const pts: string[] = [];
  for (let k = 0; k < n * 2; k++) pts.push(`${f(x + (k % 2 ? r0 : r1) * Math.cos(rd(rot + (180 / n) * k)))} ${f(y + (k % 2 ? r0 : r1) * Math.sin(rd(rot + (180 / n) * k)))}`);
  return `M${pts.join(' L')}Z`;
};
/** The lines of a plain bubble: circle plus a shine. */
const bubble = (x: number, y: number, r: number): Piece[] => [pc(C(x, y, r), 0.9), pc(`M${f(x - r * 0.55)} ${f(y - r * 0.1)} A${f(r * 0.6)} ${f(r * 0.6)} 0 0 1 ${f(x - r * 0.1)} ${f(y - r * 0.55)}`, 0.6)];


// ================= 1. BEAR WITH A WATERMELON =================
const bearPicnic = (): Lesson => {
  const BACK: Pt[] = [[-20, 218], [50, 196], [130, 186], [215, 200], [300, 206], [360, 188], [420, 178]];
  const FRONT: Pt[] = [[-20, 262], [90, 252], [200, 258], [310, 250], [420, 256]];
  const HEAD = E(200, 168, 72, 60);
  const EAR_L = C(138, 116, 25);
  const EAR_R = C(262, 116, 25);
  const BODY = E(200, 286, 70, 64);
  const ARM_L = sm([[134, 236], [120, 254], [121, 274], [138, 283], [160, 277], [167, 258], [158, 242], [146, 234]]);
  const ARM_R = mirror(sm([[134, 236], [120, 254], [121, 274], [138, 283], [160, 277], [167, 258], [158, 242], [146, 234]]));
  const FOOT_L = ER(146, 349, 31, 22, -6);
  const FOOT_R = ER(254, 349, 31, 22, 6);
  const SLICE = 'M148 252 L180 252 A10 10 0 0 0 200 252 A10 10 0 0 0 220 252 L252 252 A52 52 0 0 1 148 252Z';
  // blanket
  const TL: Pt = [105, 304], TR: Pt = [330, 304], BL: Pt = [24, 392], BR: Pt = [398, 392];
  const BLANKET = `M${TL.join(' ')} L${TR.join(' ')} L${BR.join(' ')} L${BL.join(' ')}Z`;
  const edgeL = (y: number): number => TL[0] + ((BL[0] - TL[0]) * (y - 304)) / 88;
  const edgeR = (y: number): number => TR[0] + ((BR[0] - TR[0]) * (y - 304)) / 88;
  const bx = (y: number, t: number): number => edgeL(y) + (edgeR(y) - edgeL(y)) * t;
  const BASKET = 'M294 338 L338 338 L333 371 Q316 377 299 371Z';
  const RIM = 'M290 330 L342 330 L342 339 L290 339Z';
  const HANDLE = 'M298 331 Q316 298 334 331 L328 331 Q316 308 304 331Z';
  const APPLE = 'M84 340 C70 334 62 346 66 358 C69 370 78 374 84 371 C90 374 99 370 102 358 C106 346 98 334 84 340Z';
  const BUG = E(112, 317, 9, 7.5);
  const blocks = [BODY, FOOT_L, FOOT_R, BASKET, RIM, HANDLE, APPLE, BUG, E(112, 308, 4.5, 4)];
  const colT = Array.from({ length: 8 }, (_, k) => 0.045 + (0.91 * k) / 7);
  const rowY = [0.1, 0.3, 0.5, 0.7, 0.9].map((r) => 304 + 88 * r);
  const gridV = colT.map((t) => `M${f(bx(304, t))} 304 L${f(bx(392, t))} 392`).join(' ');
  const gridH = rowY.map((y) => `M${f(edgeL(y))} ${f(y)} L${f(edgeR(y))} ${f(y)}`).join(' ');
  const cellDots: string[] = [];
  for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2 === 0) {
    const y = 304 + 88 * (0.2 + 0.2 * j);
    const x = bx(y, colT[i] + (colT[1] - colT[0]) / 2);
    if (!blocks.some(() => Math.hypot((x - 200) / 74, (y - 286) / 66) < 1.12) && !(x > 280 && x < 350 && y > 322) && !(x > 60 && x < 108 && y > 330 && y < 376) && !(Math.hypot(x - 112, y - 316) < 16) && !(Math.hypot((x - 146) / 36, (y - 349) / 26) < 1) && !(Math.hypot((x - 254) / 36, (y - 349) / 26) < 1)) cellDots.push(`M${f(x - 1.7)} ${f(y)} A1.7 1.7 0 1 0 ${f(x + 1.7)} ${f(y)} A1.7 1.7 0 1 0 ${f(x - 1.7)} ${f(y)}Z`);
  }
  const crownL = scal(60, 118, 54, 46, 9);
  const crownR = scal(362, 128, 46, 38, 8, 0.62, -60);
  const trunk = (x: number, w: number, top: number, hill: Pt[]): string => {
    const yb = hillAt(hill, x) + 5;
    return `M${f(x - w / 2)} ${f(top)} Q${f(x - w / 2 + 2)} ${f(yb - 12)} ${f(x - w)} ${f(yb)} Q${f(x)} ${f(yb + 5)} ${f(x + w)} ${f(yb)} Q${f(x + w / 2 - 2)} ${f(yb - 12)} ${f(x + w / 2)} ${f(top)}Z`;
  };
  const trunkL = trunk(62, 14, 150, BACK);
  const trunkR = trunk(362, 11, 150, BACK);
  const bush = (x: number, base: number, k = 1): string => fluff(base, [[x, 12 * k, 0], [x + 16 * k, 20 * k, 6 * k], [x + 38 * k, 17 * k, 4 * k], [x + 56 * k, 11 * k, 0]]);
  const bushA = bush(8, 276);
  const bushB = bush(330, 270, 1.05);
  const bushC = bush(272, 216, 0.7);
  const behindBack = [HEAD, EAR_L, EAR_R, trunkL, crownL, trunkR, crownR, bushC];
  const behindFront = [BODY, ARM_L, ARM_R, bushA, bushB];
  const wing = (x: number, y: number, rot: number, s: number): string => put('M0 0 C-6 -14 -20 -16 -22 -6 C-23 2 -10 4 0 0Z M0 0 C-4 10 -14 16 -17 10 C-19 5 -8 1 0 0Z', x, y, rot, s);
  const butterfly = (x: number, y: number, s: number): Piece[] => [
    pc(wing(x, y, 0, s)), pc(wing(x, y, 0, s).replace(/x/g, 'x') && put('M0 0 C-6 -14 -20 -16 -22 -6 C-23 2 -10 4 0 0Z M0 0 C-4 10 -14 16 -17 10 C-19 5 -8 1 0 0Z', x, y, 0, s, true)),
    pc(E(x, y, 2 * s, 8 * s)),
    pc(`M${f(x)} ${f(y - 7 * s)} Q${f(x - 3 * s)} ${f(y - 13 * s)} ${f(x - 6 * s)} ${f(y - 14 * s)} M${f(x)} ${f(y - 7 * s)} Q${f(x + 3 * s)} ${f(y - 13 * s)} ${f(x + 6 * s)} ${f(y - 14 * s)}`, 0.7),
  ];
  const rindLines = [25, 45, 65, 85, 105, 125, 145, 165].map((a) => `M${f(200 + 46 * Math.cos(rd(a)))} ${f(252 + 46 * Math.sin(rd(a)))} L${f(200 + 52 * Math.cos(rd(a)))} ${f(252 + 52 * Math.sin(rd(a)))}`).join(' ');
  const seed = (x: number, y: number, r: number): Piece => ({ d: put('M0 -4.5 Q3.4 0 0 4.5 Q-3.4 0 0 -4.5Z', x, y, r), dot: true });
  const flowerSet = (x: number, y: number, r: number, base: number, n = 5): Piece[] => bloom(x, y, r, base, n);

  return {
    id: 'cute-bear-picnic', af: 'Beer met waatlemoen', en: 'Bear with a watermelon', level: 4, size: 400,
    steps: [
      [behind(BODY, [HEAD, ARM_L, ARM_R, FOOT_L, FOOT_R])],
      [pc(HEAD)],
      [behind(EAR_L, [HEAD]), behind(EAR_R, [HEAD])],
      [pc(E(138, 118, 13, 13)), pc(E(262, 118, 13, 13))],
      [pc(E(200, 187, 34, 26))],
      [{ d: 'M187 175 Q200 166 213 175 Q212 185 200 189 Q188 185 187 175Z', dot: true }],
      [eye(164, 156, 8.5), eye(236, 156, 8.5)],
      [pc('M200 189 V196 M200 196 Q192 207 181 200 M200 196 Q208 207 219 200', 1), pc(E(143, 184, 13, 9), 0.9), pc(E(257, 184, 13, 9), 0.9)],
      [pc('M190 118 Q196 108 200 118 Q204 108 210 118', 0.8), pc('M150 142 Q158 136 166 140 M234 140 Q242 136 250 142', 0.7)],
      [behind(SLICE, [ARM_L, ARM_R]), behind('M154 252 A46 46 0 0 0 246 252', [ARM_L, ARM_R])],
      [behind(rindLines, [ARM_L, ARM_R], 0.8), behind('M160 252 A40 40 0 0 0 240 252', [ARM_L, ARM_R]), seed(176, 268, 20), seed(200, 274, 0), seed(224, 268, -20), seed(188, 286, 10), seed(212, 286, -10)],
      [pc(E(200, 325, 22, 14), 0.9)],
      [pc(ARM_L), pc(ARM_R)],
      [pc('M136 278 Q140 270 145 278 M146 280 Q151 272 156 279', 0.8), pc(mirror('M136 278 Q140 270 145 278 M146 280 Q151 272 156 279'), 0.8)],
      [pc(FOOT_L), pc(FOOT_R)],
      [pc(E(146, 357, 15, 10), 0.9), pc(E(254, 357, 15, 10), 0.9), pc(C(126, 343, 5), 0.9), pc(C(146, 339, 5), 0.9), pc(C(166, 343, 5), 0.9), pc(C(234, 343, 5), 0.9), pc(C(254, 339, 5), 0.9), pc(C(274, 343, 5), 0.9)],
      [behind(BLANKET, blocks)],
      [behind(gridV, blocks, 0.7), behind(gridH, blocks, 0.7)],
      [{ d: cellDots.join(' '), dot: true }],
      [pc(BASKET), pc(RIM), pc(HANDLE)],
      [hatch(BASKET, { x: 290, y: 336, w: 50, h: 42 }, 45, 7, 0.55), hatch(BASKET, { x: 290, y: 336, w: 50, h: 42 }, -45, 7, 0.55)],
      [pc(APPLE), pc('M84 341 Q86 332 92 328', 1), pc(leaf(88, 333, -35, 14, 5)), pc(BUG), pc(E(112, 308, 4.5, 4)), pc('M112 309 V324.5', 0.7), dotP(108, 315, 1.5), dotP(116, 316, 1.5), dotP(108, 321, 1.3), dotP(116, 321, 1.3)],
      [behind(hillLine(BACK), behindBack)],
      [behind(hillLine(FRONT), behindFront)],
      [behind(trunkL, [crownL]), behind(trunkR, [crownR]), pc(crownL), pc(crownR)],
      [pc('M56 192 Q60 178 56 168 M70 194 Q66 180 70 170', 0.7), ...leafP(38, 100, -30, 24), ...leafP(66, 90, 15, 24), ...leafP(50, 124, 60, 22), ...leafP(84, 116, -25, 22), ...leafP(26, 124, -70, 20), ...leafP(76, 138, 100, 18)],
      [...leafP(340, 112, -20, 22), ...leafP(366, 100, 30, 22), ...leafP(350, 130, 70, 18), ...leafP(380, 124, -60, 18)],
      [pc(bushA), pc(bushB), pc(bushC)],
      [leaves(bushA, { x: 0, y: 240, w: 70, h: 40 }, 15, 0.6), leaves(bushB, { x: 328, y: 232, w: 76, h: 40 }, 15, 0.6), leaves(bushC, { x: 268, y: 192, w: 50, h: 28 }, 12, 0.6)],
      [...sunPieces(322, 44, 21), ...sunFace(322, 44, 21)],
      [pc(cloud(14, 62, 108, 0)), cloudLines(14, 62, 108), pc(cloud(122, 38, 76, 1, true)), cloudLines(122, 38, 76), pc(cloud(206, 78, 66, 2)), cloudLines(206, 78, 66)],
      [...flowerSet(30, 322, 15, 354, 6), ...flowerSet(56, 346, 12, 376, 5), ...flowerSet(384, 334, 13, 372, 6)],
      [pc(tuft(10, 392, 1.1)), pc(tuft(70, 394, 0.9, true)), pc(tuft(376, 394, 1.1)), pc(tuft(300, 284, 0.8)), pc(tuft(390, 300, 0.9, true)), pc(tuft(36, 296, 0.8))],
      [...butterfly(96, 292, 0.8), pc('M222 22 Q226 16 230 22 M232 22 Q236 16 240 22', 0.9), pc('M246 40 Q250 34 254 40 M256 40 Q260 34 264 40', 0.9)],
    ],
  };
};


/** Wavy lines across a box (absolute curves, so that they can be cut). */
const wavy = (clip: string, b: Box, gap = 12, amp = 3, per = 18, w = 0.6): Piece => {
  const parts: string[] = [];
  for (let k = 0, y = b.y; y <= b.y + b.h + 0.01; k++, y += gap) {
    let d = `M${f(b.x - (k % 2 ? per / 2 : 0))} ${f(y)}`;
    for (let x = b.x - (k % 2 ? per / 2 : 0), up = true; x < b.x + b.w + per; x += per / 2, up = !up) d += ` Q${f(x + per / 4)} ${f(y + (up ? -amp : amp) * 2)} ${f(x + per / 2)} ${f(y)}`;
    parts.push(d);
  }
  return { d: parts.join(' '), clip, w };
};
/** A pattern piece with the parts behind the shapes in front cut away. */
const cutP = (p: Piece, fronts: string[]): Piece => ({ ...p, d: cut(p.d, fronts) || 'M0 0' });

// ================= 2. PANDA BY THE STREAM =================
const pandaStream = (): Lesson => {
  const HEAD = E(190, 148, 68, 56);
  const EAR_L = C(134, 98, 22);
  const EAR_R = C(246, 98, 22);
  const BODY = E(190, 262, 76, 68);
  const PATCH_L = ER(156, 147, 14, 19, 25);
  const PATCH_R = ER(224, 147, 14, 19, -25);
  const MUZZLE = E(190, 177, 27, 19);
  const ARM_L_PTS: Pt[] = [[122, 238], [106, 260], [108, 286], [126, 300], [150, 294], [158, 270], [150, 248]];
  const ARM_L = sm(ARM_L_PTS);
  const ARM_R = sm([[258, 236], [276, 252], [276, 274], [258, 284], [230, 274], [220, 252], [236, 238]]);
  const LEG_L = ER(120, 318, 34, 27, -18);
  const LEG_R = ER(260, 318, 34, 27, 18);
  const STALK_ANG = -22.5;
  const HELD = put('M-80 -8 L80 -8 Q86 0 80 8 L-80 8 Q-86 0 -80 -8Z', 188, 270, STALK_ANG);
  const BAND = 'M117.4 242 A76 68 0 0 1 262.6 242 Q190 268 117.4 242Z';
  // far hills
  const M1: Pt[] = [[-20, 205], [22, 168], [58, 140], [100, 176], [150, 200], [200, 208], [250, 196], [292, 158], [340, 190], [420, 205]];
  const MEAD: Pt[] = [[-20, 250], [80, 238], [200, 246], [320, 236], [420, 244]];
  const BANK: Pt[] = [[-20, 358], [70, 348], [150, 356], [250, 350], [340, 358], [420, 352]];
  const WATER = hillShape(BANK);
  const mtL = `${sm([[-20, 205], [22, 168], [58, 140], [100, 176], [120, 192]], false)} L120 240 L-20 240Z`;
  const mtR = `${sm([[262, 192], [292, 158], [340, 190], [420, 205]], false)} L420 240 L262 240Z`;
  // bamboo
  const stalkShape = (x: number, w: number, base: number): string => `M${f(x - w)} -10 L${f(x - w)} ${f(base)} Q${f(x)} ${f(base + 8)} ${f(x + w)} ${f(base)} L${f(x + w)} -10Z`;
  const stalkP = (x: number, w: number, base: number, gap: number, ph = 0): Piece[] => {
    const nodes: string[] = [];
    const hl: string[] = [];
    for (let y = base - gap + ph; y > 6; y -= gap) {
      nodes.push(`M${f(x - w)} ${f(y)} Q${f(x)} ${f(y + 6)} ${f(x + w)} ${f(y)}`);
      hl.push(`M${f(x - w * 0.45)} ${f(y + 10)} L${f(x - w * 0.45)} ${f(y + gap * 0.6)}`);
    }
    return [pc(stalkShape(x, w, base)), pc(nodes.join(' ')), pc(hl.join(' '), 0.6)];
  };
  const sprig = (x: number, y: number, dir: number, fronts: string[], len = 36): Piece[] => {
    const out: Piece[] = [];
    for (const [a, l, wd] of [[-28, len, 7.5], [8, len * 1.1, 8], [40, len * 0.9, 7]] as number[][]) {
      const ang = dir + a;
      out.push(behind(leaf(x, y, ang, l, wd), fronts), behind(put(`M${f(l * 0.1)} 0 L${f(l * 0.78)} 0`, x, y, ang), fronts, 0.6));
    }
    return out;
  };
  const sA = stalkShape(330, 9, 262), sB = stalkShape(362, 8, 270), sC = stalkShape(392, 9, 258), sL1 = stalkShape(14, 8, 262), sL2 = stalkShape(42, 7, 254);
  const STALKS = [sA, sB, sC, sL1, sL2];
  // water things
  const pad = (x: number, y: number, r: number): string => `M${f(x)} ${f(y)} L${f(x + r * 0.98)} ${f(y - r * 0.09)} A${f(r)} ${f(r * 0.45)} 0 1 0 ${f(x + r * 0.98)} ${f(y + r * 0.09)}Z`;
  const PAD1 = pad(322, 382, 28), PAD2 = pad(72, 384, 22), PAD3 = pad(196, 388, 18);
  const STONES = [pebble(150, 372, 26, 14, -4), pebble(236, 366, 20, 11, 6), pebble(30, 366, 22, 12, 4), pebble(380, 374, 24, 13, -5)];
  const watFront = [...STONES, PAD1, PAD2, PAD3];
  const BOX: Box = { x: 0, y: 364, w: 400, h: 24 };
  const frog = (x: number, y: number): Piece[] => [
    pc(E(x, y - 8, 13, 10)), pc(C(x - 8, y - 18, 5.5)), pc(C(x + 8, y - 18, 5.5)), dotP(x - 8, y - 18, 2.4), dotP(x + 8, y - 18, 2.4),
    pc(`M${f(x - 7)} ${f(y - 8)} Q${f(x)} ${f(y - 2)} ${f(x + 7)} ${f(y - 8)}`, 0.8), pc(E(x - 14, y - 1, 6, 3.5)), pc(E(x + 14, y - 1, 6, 3.5)),
  ];
  const frogShapes = [E(322, 374, 13, 10), C(314, 364, 5.5), C(330, 364, 5.5)];

  return {
    id: 'cute-panda-stream', af: 'Panda by die stroompie', en: 'Panda by the stream', level: 4, size: 400,
    steps: [
      [behind(BODY, [HEAD, ARM_L, ARM_R, LEG_L, LEG_R, HELD])],
      [pc(HEAD)],
      [behind(EAR_L, [HEAD]), behind(EAR_R, [HEAD])],
      [pc(PATCH_L), pc(PATCH_R)],
      [pc(C(155, 148, 7.5)), pc(C(225, 148, 7.5)), eye(155, 149, 4.4), eye(225, 149, 4.4)],
      [pc(MUZZLE), { d: 'M180 167 Q190 160 200 167 Q199 175 190 178 Q181 175 180 167Z', dot: true }],
      [pc('M190 178 V183 M190 183 Q184 192 176 187 M190 183 Q196 192 204 187', 1), pc(E(136, 182, 11, 7.5), 0.9), pc(E(244, 182, 11, 7.5), 0.9)],
      [behind('M117.4 242 Q190 268 262.6 242', [HEAD, ARM_L, ARM_R, HELD], 1)],
      [behind(HELD, [ARM_L, ARM_R, LEG_L]), behind(`M${f(188 + Math.cos(rd(STALK_ANG)) * -40)} ${f(270 + Math.sin(rd(STALK_ANG)) * -40 - 8)} L${f(188 + Math.cos(rd(STALK_ANG)) * -40)} ${f(270 + Math.sin(rd(STALK_ANG)) * -40 + 8)}`, [ARM_L, ARM_R], 1)],
      [behind(put('M-40 -8 Q-37 0 -40 8 M0 -8 Q3 0 0 8 M40 -8 Q43 0 40 8 M80 -8 Q83 0 80 8', 188, 270, STALK_ANG), [ARM_L, ARM_R, LEG_L]), behind(put('M-72 -3 L-50 -3 M-30 -3 L-10 -3 M10 -3 L30 -3', 188, 270, STALK_ANG), [ARM_L, ARM_R], 0.6)],
      [behind(ARM_L, [LEG_L]), pc(ARM_R)],
      [pc(LEG_L), pc(LEG_R)],
      [pc(ER(116, 325, 15, 12, -18), 0.9), pc(ER(264, 325, 15, 12, 18), 0.9), pc(C(96, 311, 4.5), 0.9), pc(C(109, 306, 4.5), 0.9), pc(C(123, 306, 4.5), 0.9), pc(C(136, 310, 4.5), 0.9), pc(C(244, 310, 4.5), 0.9), pc(C(257, 306, 4.5), 0.9), pc(C(271, 306, 4.5), 0.9), pc(C(284, 311, 4.5), 0.9)],
      [fur(EAR_L, { x: 110, y: 76, w: 50, h: 46 }, 6, 20, 0.5), fur(EAR_R, { x: 220, y: 76, w: 50, h: 46 }, 6, -20, 0.5), fur(ARM_L, { x: 100, y: 232, w: 70, h: 72 }, 8, 10, 0.5), fur(ARM_R, { x: 214, y: 230, w: 70, h: 56 }, 8, -10, 0.5)],
      [cutP(fur(BAND, { x: 114, y: 192, w: 152, h: 78 }, 8, 0, 0.5), [HEAD, ARM_L, ARM_R, HELD])],
      [fur(LEG_L, { x: 84, y: 290, w: 70, h: 56 }, 8, 15, 0.5), fur(LEG_R, { x: 226, y: 290, w: 70, h: 56 }, 8, -15, 0.5)],
      [...sprig(262, 241, -35, [HEAD])],
      // scenery
      [behind(sm(M1, false), [HEAD, EAR_L, EAR_R, BODY, ARM_L, ARM_R, ...STALKS])],
      [cutP(hatch(mtL, { x: -20, y: 140, w: 140, h: 100 }, 62, 9, 0.5), STALKS), cutP(hatch(mtR, { x: 262, y: 150, w: 160, h: 90 }, 118, 9, 0.5), STALKS)],
      [behind(sm(MEAD, false), [BODY, ARM_L, ARM_R, HELD, ...STALKS])],
      [...stalkP(392, 9, 258, 46, 6), ...stalkP(330, 9, 262, 44), ...stalkP(362, 8, 270, 48, 10)],
      [...sprig(330, 126, -150, [sB, sC], 40)], [...sprig(362, 86, -25, [sA], 38)], [...sprig(392, 50, -150, [sB], 34), ...sprig(330, 218, -165, [], 34)],
      [...stalkP(14, 8, 262, 46, 8), ...stalkP(42, 7, 254, 50)],
      [...sprig(14, 130, 20, [sL2], 34), ...sprig(14, 40, -30, [sL2], 30)], [...sprig(42, 70, -150, [], 34)],
      [pc(tuft(96, 270, 1)), pc(tuft(30, 316, 1)), pc(tuft(370, 318, 1.1, true))],
      [...bloom(60, 296, 14, 322, 6), ...bloom(66, 326, 11, 346, 5)],
      [...bloom(314, 324, 13, 344, 6), ...bloom(34, 340, 11, 352, 5)],
      [...mushroom(352, 336, 1.1), ...mushroom(330, 346, 0.7)],
      [pc(hillLine(BANK), 1.1)],
      [cutP(wavy(WATER, BOX, 12, 2.4, 20, 0.6), [...watFront, ...frogShapes, LEG_L, LEG_R])],
      [pc(STONES[0]), pc(STONES[1]), pc(STONES[2]), pc(STONES[3])],
      [dots(STONES[0], { x: 120, y: 356, w: 60, h: 30 }, 9, 1.3), hatch(STONES[1], { x: 214, y: 352, w: 44, h: 26 }, 40, 6, 0.5), dots(STONES[2], { x: 6, y: 352, w: 50, h: 28 }, 9, 1.3), hatch(STONES[3], { x: 354, y: 360, w: 52, h: 28 }, -40, 6, 0.5)],
      [pc(PAD1), pc(PAD2), pc(PAD3), pc('M318 382 L298 380 M318 383 L302 388 M68 384 L56 382 M68 385 L58 389', 0.6)],
      [...frog(322, 382)],
      [...sunPieces(86, 50, 20), ...sunFace(86, 50, 20)],
      [pc(cloud(168, 40, 84, 1)), cloudLines(168, 40, 84), pc(cloud(246, 74, 64, 0, true)), cloudLines(246, 74, 64)],
    ],
  };
};

/** A bent leaf from (x,y) pointing ang (deg); bend curves the tip sideways. */
const leafC = (x: number, y: number, ang: number, L: number, w: number, bend: number): string =>
  put(`M0 0 C${f(L * 0.3)} ${f(-w + bend * 0.5)} ${f(L * 0.7)} ${f(-w + bend)} ${f(L)} ${f(bend)} C${f(L * 0.7)} ${f(w + bend)} ${f(L * 0.3)} ${f(w + bend * 0.5)} 0 0Z`, x, y, ang);
/** A twig: a stem through points with leaves on both sides (the last one at the tip). */
function twig(stem: Pt[], n: number, len: number, wid: number, fronts: string[] = [], round = false, shapes: string[] = []): Piece[] {
  const poly = flatten(sm(stem, false))[0];
  const cum: number[] = [0];
  for (let k = 1; k < poly.length; k++) cum.push(cum[k - 1] + Math.hypot(poly[k][0] - poly[k - 1][0], poly[k][1] - poly[k - 1][1]));
  const total = cum[cum.length - 1];
  const at = (t: number): { x: number; y: number; a: number } => {
    const target = t * total;
    let k = 1;
    while (k < poly.length - 1 && cum[k] < target) k++;
    const a = poly[k - 1], b = poly[k];
    const u = (target - cum[k - 1]) / Math.max(0.001, cum[k] - cum[k - 1]);
    return { x: a[0] + (b[0] - a[0]) * u, y: a[1] + (b[1] - a[1]) * u, a: (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI };
  };
  const out: Piece[] = [behind(sm(stem, false), fronts)];
  for (let k = 0; k < n; k++) {
    const t = 0.2 + (0.78 * k) / Math.max(1, n - 1);
    const side = k % 2 ? 1 : -1;
    const q = at(t);
    const L = len * (1 - 0.3 * t);
    const ang = q.a + side * (round ? 62 : 50);
    const bend = round ? 0 : side * L * 0.16;
    const lf = leafC(q.x, q.y, ang, L, round ? wid * 1.3 : wid, bend);
    shapes.push(lf);
    out.push(behind(lf, fronts), behind(put(`M${f(L * 0.12)} 0 L${f(L * 0.78)} ${f(bend * 0.8)}`, q.x, q.y, ang), fronts, 0.55));
  }
  const e = at(0.999);
  const tip = leafC(e.x, e.y, e.a, len * 0.8, round ? wid * 1.3 : wid, round ? 0 : len * 0.08);
  shapes.push(tip);
  out.push(behind(tip, fronts));
  return out;
}

// ================= 3. KOALA WITH HER BABY =================
const koalaTree = (): Lesson => {
  const LT: Pt[] = [[240, -12], [236, 90], [242, 200], [238, 300], [230, 380], [224, 420]];
  const RT: Pt[] = [[302, -12], [306, 90], [300, 200], [306, 300], [316, 380], [322, 420]];
  const TRUNK = `${sm(LT, false)} ${sm([...RT].reverse(), false).replace(/^M/, 'L')}Z`;
  const HEAD = E(150, 170, 64, 52);
  const EAR_L = scal(88, 118, 29, 29, 9, 0.58, -90), EAR_R = scal(212, 118, 29, 29, 9, 0.58, -90);
  const IN_L = E(88, 120, 14, 14), IN_R = E(212, 120, 14, 14);
  const BODY = E(150, 264, 58, 70);
  const BELLY = E(150, 282, 34, 46);
  const ARM_R = sm([[176, 244], [190, 224], [220, 206], [252, 198], [278, 198], [293, 207], [292, 222], [276, 230], [250, 236], [228, 246], [210, 262], [192, 270], [176, 262]]);
  const ARM_L = sm([[108, 236], [92, 254], [92, 280], [108, 292], [128, 284], [134, 260], [126, 240]]);
  const FOOT_L = ER(108, 342, 26, 15, -8);
  const FOOT_R = ER(204, 344, 26, 15, 8);
  const BR_TOP: Pt[] = [[240, 314], [190, 322], [130, 326], [70, 332], [30, 340]];
  const BR_BOT: Pt[] = [[30, 372], [70, 364], [130, 360], [190, 356], [240, 352]];
  const BRANCH = `${sm(BR_TOP, false)} A8 16 0 0 0 30 372 ${sm(BR_BOT, false).replace(/^M[\d. -]+/, '')}Z`;
  const BB_TOP: Pt[] = [[304, 236], [336, 226], [372, 222], [420, 218]];
  const BB_BOT: Pt[] = [[420, 252], [372, 256], [336, 260], [304, 266]];
  const BBRANCH = `${sm(BB_TOP, false)} L420 252 ${sm(BB_BOT, false).replace(/^M[\d. -]+/, '')}Z`;
  // baby
  const B_HEAD = E(354, 170, 27, 22), B_EAR_L = scal(332, 155, 12, 12, 7, 0.6), B_EAR_R = scal(376, 155, 12, 12, 7, 0.6);
  const B_BODY = E(354, 205, 22, 28);
  const B_FOOT_L = ER(340, 226, 11, 7, -10), B_FOOT_R = ER(368, 226, 11, 7, 10);
    const knots = [E(282, 238, 9, 13), E(262, 120, 7, 10)];
  const strips = [sm([[250, 120], [246, 150], [250, 184], [260, 160], [258, 130]]), sm([[290, 40], [286, 70], [290, 104], [298, 76], [296, 50]]), sm([[256, 270], [252, 296], [258, 320], [266, 296]])];
  const joinL = 'M232 316 L246 316 L246 352 L232 352Z';
  const joinR = 'M298 238 L312 238 L312 266 L298 266Z';
  // hills and mountains
  const MTN: Pt[] = [[-20, 268], [40, 232], [92, 262], [150, 276], [260, 266], [320, 262], [372, 226], [420, 250]];
  const H1: Pt[] = [[-20, 354], [70, 324], [150, 340], [250, 322], [340, 338], [420, 316]];
  const H2: Pt[] = [[-20, 390], [100, 376], [220, 388], [320, 374], [420, 384]];
  const koala = [HEAD, EAR_L, EAR_R, BODY, ARM_L, ARM_R, FOOT_L, FOOT_R];
  const twigL: string[] = [];
  twig([[64, 336], [50, 312], [46, 284], [58, 258]], 5, 30, 6.5, [], false, twigL);
  const foreground = [...koala, TRUNK, BRANCH, BBRANCH, ...twigL];
  const tree = (x: number, base: number, k: number): { crown: string; trunk: string } => ({ crown: scal(x, base - 34 * k, 22 * k, 20 * k, 8, 0.6), trunk: `M${f(x - 3 * k)} ${f(base - 16 * k)} L${f(x - 4 * k)} ${f(base)} L${f(x + 4 * k)} ${f(base)} L${f(x + 3 * k)} ${f(base - 16 * k)}Z` });
  const t1 = tree(352, hillAt(H1, 352) + 4, 1), t2 = tree(392, hillAt(H1, 392) + 4, 0.85);
  const barkLines = ((): string => {
    const out: string[] = [];
    for (let i = 0; i < 8; i++) {
      const x = 250 + i * 6.2;
      for (let y = -4 + (i * 37) % 50; y < 400; y += 46 + (i * 13) % 20) out.push(`M${f(x)} ${f(y)} Q${f(x + 3 * (i % 2 ? 1 : -1))} ${f(y + 16)} ${f(x)} ${f(y + 30)}`);
    }
    return out.join(' ');
  })();

  return {
    id: 'cute-koala-tree', af: 'Koala met haar kleintjie', en: 'Koala with her baby', level: 4, size: 400,
    steps: [
      [behind(BODY, [HEAD, ARM_L, ARM_R, FOOT_L, FOOT_R])],
      [pc(HEAD)],
      [behind(EAR_L, [HEAD]), behind(EAR_R, [HEAD]), pc(IN_L), pc(IN_R)],
      [eye(122, 158, 6.5), eye(178, 158, 6.5)],
      [{ d: 'M137 172 Q150 163 163 172 Q167 191 150 198 Q133 191 137 172Z', dot: true }],
      [pc('M150 198 V205 M150 205 Q142 213 133 207 M150 205 Q158 213 167 207', 1), pc(E(104, 186, 11, 7), 0.8), pc(E(196, 186, 11, 7), 0.8)],
      [behind(BELLY, [ARM_L, FOOT_L, FOOT_R])],
      [behind(ARM_L, [FOOT_L]), pc(ARM_R)],
      [pc('M103 274 L106 288 M115 278 L117 290', 0.8), pc('M274 202 Q279 212 275 224 M283 205 Q288 214 284 224', 0.8)],
      [pc(FOOT_L), pc(FOOT_R), pc('M94 340 L96 348 M106 337 L107 348 M118 338 L118 347', 0.8), pc('M190 342 L190 351 M202 340 L202 351 M214 342 L213 351', 0.8)],
      [cutP(fur(BELLY, { x: 112, y: 232, w: 76, h: 100 }, 9, 0, 0.5), [FOOT_L, FOOT_R, ARM_L]), cutP(fur(EAR_L, { x: 56, y: 86, w: 64, h: 64 }, 6, 20, 0.5), [IN_L, HEAD]), cutP(fur(EAR_R, { x: 180, y: 86, w: 64, h: 64 }, 6, -20, 0.5), [IN_R, HEAD])],
      [cutP(fur(BODY, { x: 90, y: 196, w: 120, h: 140 }, 9, 0, 0.5), [HEAD, ARM_L, ARM_R, BELLY, FOOT_L, FOOT_R])],
      // the tree
      [behind(sm(LT, false), [ARM_R, joinL]), behind(sm(RT, false), [joinR])],
      [behind(BRANCH, [FOOT_L, FOOT_R, BODY, TRUNK], 1), pc('M30 340 A8 16 0 0 0 30 372', 1)],
      [pc(sm([[236, 318], [206, 322], [170, 326], [132, 330]], false), 0.6), pc(E(30, 356, 8, 16), 0.8), pc(E(30, 356, 3.5, 8), 0.6)],
      [pc(BBRANCH)],
      [cutP(hatch(TRUNK, { x: 236, y: 0, w: 70, h: 400 }, 88, 10, 0.5), [...knots, ...strips, ARM_R, FOOT_R, BRANCH, BBRANCH]), pc(barkLines, 0.7)],
      [...strips.map((d) => pc(d)), ...knots.map((d) => pc(d)), pc(E(282, 238, 4, 7), 0.7), pc(E(262, 120, 3, 5), 0.7)],
      // baby koala
      [behind(B_BODY, [B_HEAD, B_FOOT_L, B_FOOT_R])],
      [pc(B_HEAD), behind(B_EAR_L, [B_HEAD]), behind(B_EAR_R, [B_HEAD]), pc(E(332, 157, 6, 6)), pc(E(376, 157, 6, 6))],
      [eye(343, 168, 4), eye(365, 168, 4), { d: 'M347 174 Q354 169 361 174 Q363 183 354 187 Q345 183 347 174Z', dot: true }, pc('M354 187 V190 M354 190 Q349 195 345 192 M354 190 Q359 195 363 192', 0.8)],
      [pc(B_FOOT_L), pc(B_FOOT_R)],
      [behind(leaf(338, 214, -14, 32, 11), [E(340, 213, 7, 6), E(368, 207, 7, 6)]), pc(E(340, 213, 7, 6)), pc(E(368, 207, 7, 6))],
      // leaves
      [...twig([[238, 78], [204, 64], [172, 56], [138, 54]], 5, 38, 8)],
      [...twig([[302, 54], [340, 40], [378, 30], [412, 26]], 5, 36, 7.5)],
      [...twig([[404, 218], [398, 186], [404, 152], [396, 120]], 4, 30, 7, [B_HEAD, B_EAR_R], true)],
      [...twig([[64, 336], [50, 312], [46, 284], [58, 258]], 5, 30, 6.5, [BRANCH], false, twigL)],
      [...twig([[240, 40], [262, 20], [290, 8]], 3, 30, 7, [TRUNK]), ...twig([[236, 150], [214, 130], [196, 110]], 3, 24, 6, [HEAD, EAR_R])],
      // sky and far land
      [behind(sm(MTN, false), [...foreground, ...[t1.crown]])],
      [behind(sm(H1, false), foreground)],
      [behind(sm(H2, false), foreground)],
      [behind(t1.trunk, [t1.crown, TRUNK]), behind(t2.trunk, [t2.crown]), behind(t1.crown, [TRUNK, BBRANCH]), pc(t2.crown)],
      [...sunPieces(52, 46, 21), ...sunFace(52, 46, 21)],
      [leaves(t1.crown, { x: 326, y: 280, w: 60, h: 40 }, 8, 0.55), leaves(t2.crown, { x: 372, y: 292, w: 40, h: 36 }, 7, 0.55), pc(tuft(150, 396, 1)), pc(tuft(300, 388, 0.9, true)), pc(tuft(40, 392, 1)), pc('M190 26 Q194 20 198 26 M200 26 Q204 20 208 26 M130 150 Q134 144 138 150', 0.9)],
      [pc(cloud(4, 218, 58, 1)), cloudLines(4, 218, 58), pc(cloud(332, 104, 66, 0)), cloudLines(332, 104, 66), pc(cloud(110, 24, 60, 2, true))],
    ],
  };
};

// ================= 4. BABY ELEPHANT IN THE BATH =================
const DUCK_BODY = 'M-26 -4 Q-34 -14 -28 -20 Q-20 -12 -12 -14 Q8 -16 20 -6 Q26 4 18 10 Q4 18 -12 14 Q-24 10 -26 -4Z';
const duckParts = (x: number, y: number, s: number, mx = false): { body: string; head: string; pieces: Piece[] } => {
  const P = (d: string): string => put(d, x, y, 0, s, mx);
  const head = P(ellipsePath(12, -18, 10.5, 10));
  return {
    body: P(DUCK_BODY),
    head,
    pieces: [pc(head), pc(P('M21 -22 Q33 -23 32 -17 Q29 -13 21 -15Z')), { d: P('M15 -21 L15.1 -21'), w: 2.8 }, pc(P('M-10 -2 Q0 -10 12 -2 Q4 8 -10 -2Z'), 0.9)],
  };
};
const elephantBath = (): Lesson => {
  const HEAD = E(200, 160, 58, 52);
  const EAR_PTS: Pt[] = [[150, 124], [122, 116], [92, 132], [78, 166], [88, 198], [114, 214], [142, 206], [150, 188]];
  const EAR_L = sm(EAR_PTS);
  const EAR_R = mirror(EAR_L);
  const IN_L = sm([[142, 138], [120, 132], [102, 146], [96, 168], [104, 190], [120, 200], [140, 192]]);
  const IN_R = mirror(IN_L);
  const TRUNK = sm([[186, 170], [214, 170], [218, 196], [220, 222], [232, 240], [250, 238], [258, 226], [266, 236], [262, 254], [244, 264], [222, 262], [204, 246], [188, 218], [184, 192]]);
  const SHOULDERS = E(200, 236, 62, 46);
  const OUTER = E(200, 268, 150, 34);
  const INNER = E(200, 266, 138, 27);
  const TUB = 'M50 268 C50 332 104 366 200 368 C296 366 350 332 350 268 A150 34 0 0 1 50 268Z';
  const FOAM = fluff(278, [[96, 12, 0], [120, 20, 10], [150, 26, 14], [182, 22, 22], [216, 27, 12], [252, 22, 20], [284, 22, 10], [306, 12, 0]]);
  const HAT = fluff(118, [[170, 9, 0], [190, 15, 9], [214, 17, 7], [236, 9, 0]]);
  const BALL_L = E(112, 352, 17, 13), BALL_R = E(288, 352, 17, 13);
  const D1 = duckParts(203, 80, 1.05);
  const D2 = duckParts(296, 268, 0.85, true);
  const WIN = 'M22 112 L22 58 Q22 24 62 24 Q102 24 102 58 L102 112Z';
  const CURT_L = 'M4 14 L28 14 Q24 40 28 66 Q22 86 28 104 L0 104 Q10 70 3 46 Q8 30 4 14Z';
  const CURT_R = xf(CURT_L, (a, b) => [124 - a, b]).replace(/A([\d.]+) ([\d.]+) (-?[\d.]+) (\d) (\d)/g, (_m, rx, ry, rot, la, sw) => `A${rx} ${ry} ${-Number(rot)} ${la} ${1 - Number(sw)}`);
  const SHELF = 'M262 70 L396 70 L396 80 L262 80Z';
  const bottle1 = 'M276 70 L276 32 Q276 22 284 20 L284 12 L296 12 L296 20 Q304 22 304 32 L304 70Z';
  const bottle2 = 'M314 70 L314 44 Q314 38 320 36 L320 24 L334 24 L334 36 Q342 38 342 44 L342 70Z';
  const sponge = 'M352 70 L352 54 Q352 48 358 48 L384 48 Q390 48 390 54 L390 70Z';
  const TOWEL = 'M346 130 L392 130 L392 210 Q380 218 369 210 Q358 218 346 210Z';
  const wallFront = [HEAD, EAR_L, EAR_R, TUB, OUTER, FOAM, SHOULDERS, TRUNK];
  const bubbles: Array<[number, number, number]> = [[30, 190, 12], [58, 150, 8], [24, 238, 9], [372, 262, 10], [150, 40, 11], [126, 72, 6], [300, 108, 8], [262, 30, 9], [376, 304, 7], [236, 40, 6]];
  const WALL_LOW = 'M-10 200 L410 200 L410 332 L-10 332Z';
  const FLOOR = 'M-10 332 L410 332 L410 410 L-10 410Z';
  const grid2 = (clip: string, b: Box, gap: number, ang: number, fr: string[]): Piece => cutP(grid(clip, b, gap, 0.5, ang), fr);
  const dotsTub = dots(TUB, { x: 50, y: 300, w: 300, h: 70 }, 17, 1.7);

  return {
    id: 'cute-elephant-bath', af: 'Olifantjie in die borrelbad', en: 'Baby elephant in a bubble bath', level: 4, size: 400,
    steps: [
      [behind(HEAD, [TRUNK, HAT])],
      [behind(EAR_L, [HEAD]), behind(EAR_R, [HEAD])],
      [behind(IN_L, [HEAD]), behind(IN_R, [HEAD])],
      [eye(174, 146, 7.5), eye(226, 146, 7.5), pc('M162 132 Q172 124 184 130 M238 132 Q228 124 216 130', 0.9)],
      [behind(TRUNK, [FOAM])],
      [pc('M188 190 Q202 196 214 190 M191 206 Q204 212 217 206 M200 222 Q212 228 222 222', 0.8), pc('M168 202 Q176 210 186 207 M232 207 Q224 210 214 207', 0.9)],
      [pc(E(160, 180, 11, 8), 0.9), pc(E(240, 180, 11, 8), 0.9), pc('M190 120 Q196 108 202 120 Q208 108 214 120', 0.8)],
      [cutP(hatch(EAR_L, { x: 70, y: 112, w: 90, h: 112 }, 70, 10, 0.45), [IN_L, HEAD]), cutP(hatch(EAR_R, { x: 240, y: 112, w: 90, h: 112 }, 110, 10, 0.45), [IN_R, HEAD])],
      [behind(SHOULDERS, [HEAD, TRUNK, FOAM])],
      [behind(HAT, [D1.body, D1.head]), pc('M178 108 Q184 100 190 108 M206 104 Q212 96 218 104', 0.7)],
      [behind(D1.body, [D1.head]), ...D1.pieces],
      [pc(TUB), pc(OUTER)],
      [behind(INNER, [HEAD, EAR_L, EAR_R, SHOULDERS, TRUNK, FOAM, HAT])],
      [behind(FOAM, [D2.body, D2.head]), ...[[118, 267, 7], [150, 268, 5], [232, 267, 8], [262, 268, 5], [196, 270, 4]].flatMap(([x, y, r]) => bubble(x, y, r))],
      [cutP(wavy(INNER, { x: 62, y: 262, w: 276, h: 40 }, 7, 1.4, 16, 0.6), [FOAM, SHOULDERS])],
      [behind(D2.body, [D2.head]), ...D2.pieces],
      [dotsTub],
      [behind(BALL_L, [TUB]), behind(BALL_R, [TUB])],
      [pc(fluff(252, [[60, 8, 0], [76, 13, 7], [94, 11, 3], [108, 7, 0]])), pc(fluff(252, [[294, 7, 0], [310, 12, 6], [326, 14, 6], [342, 8, 0]]))],
      [...bubbles.slice(0, 5).flatMap(([x, y, r]) => bubble(x, y, r))],
      [...bubbles.slice(5).flatMap(([x, y, r]) => bubble(x, y, r))],
      // the room
      [cutP(pc('M-10 200 L410 200'), wallFront), cutP(pc('M-10 332 L410 332'), [TUB, BALL_L, BALL_R])],
      [cutP(hatch(WALL_LOW, { x: 0, y: 200, w: 400, h: 132 }, 0, 33, 0.5), wallFront), cutP(hatch(WALL_LOW, { x: 0, y: 200, w: 400, h: 132 }, 90, 40, 0.5), wallFront)],
      [grid2(FLOOR, { x: 0, y: 332, w: 400, h: 136 }, 32.04, 45, [TUB, BALL_L, BALL_R])],
      [pc(WIN), pc('M62 24 L62 112 M22 70 L102 70', 0.9), pc('M16 112 L108 112 L108 120 L16 120Z')],
      [pc(cloud(28, 104, 34, 1)), ...sunPieces(82, 44, 8).map((q) => ({ ...q, w: 0.8 }))],
      [pc(CURT_L), pc(CURT_R), pc('M0 14 L124 14', 1.2), pc(C(0, 14, 4)), pc(C(124, 14, 4)), pc('M14 20 Q16 60 12 100 M112 20 Q108 60 112 100', 0.6)],
      [pc(SHELF), pc('M272 80 L272 94 M388 80 L388 94', 1)],
      [pc(bottle1), pc(bottle2), pc(sponge), pc('M282 40 L298 40 L298 58 L282 58Z', 0.8), pc('M324 24 L324 18 L338 18', 1), dots(sponge, { x: 352, y: 48, w: 38, h: 22 }, 8, 1.4)],
      [pc(TOWEL), pc('M340 124 L398 124', 1.1), hatch(TOWEL, { x: 346, y: 130, w: 46, h: 86 }, 0, 14, 0.9)],
    ],
  };
};

/** A piece made around (0,0) placed on the picture (its clip moves with it). */
const putP = (p: Piece, x: number, y: number, sc = 1, mx = false): Piece => ({ ...p, d: put(p.d, x, y, 0, sc, mx), ...(p.clip ? { clip: put(p.clip, x, y, 0, sc, mx) } : {}) });
/** A snowflake: three crossing lines with little branches. */
const snowflake = (x: number, y: number, r: number): Piece => {
  const parts: string[] = [];
  for (let k = 0; k < 3; k++) {
    const a = rd(-90 + k * 60);
    const ca = Math.cos(a), sa = Math.sin(a);
    parts.push(`M${f(x - r * ca)} ${f(y - r * sa)} L${f(x + r * ca)} ${f(y + r * sa)}`);
    for (const sg of [1, -1]) {
      const bx = x + sg * r * 0.55 * ca, by = y + sg * r * 0.55 * sa;
      for (const da of [-35, 35]) parts.push(`M${f(bx)} ${f(by)} L${f(bx + sg * r * 0.3 * Math.cos(a + rd(da)))} ${f(by + sg * r * 0.3 * Math.sin(a + rd(da)))}`);
    }
  }
  return pc(parts.join(' '), 0.8);
};
/** A crescent moon from two circles (outer R at O, bite r at I). */
function crescent(ox: number, oy: number, R: number, ix: number, iy: number, r: number): string {
  const dx = ix - ox, dy = iy - oy, d = Math.hypot(dx, dy);
  const a = (R * R - r * r + d * d) / (2 * d), h = Math.sqrt(R * R - a * a);
  const mx = ox + (a * dx) / d, my = oy + (a * dy) / d;
  const p1: Pt = [mx - (h * dy) / d, my + (h * dx) / d], p2: Pt = [mx + (h * dy) / d, my - (h * dx) / d];
  return `M${f(p1[0])} ${f(p1[1])} A${R} ${R} 0 1 0 ${f(p2[0])} ${f(p2[1])} A${r} ${r} 0 0 1 ${f(p1[0])} ${f(p1[1])}Z`;
}

interface Peng { body: string; shapes: string[]; steps: Piece[][] }
/** A penguin standing with its feet at (x, y), size s; hat or scarf as options. */
function penguin(x: number, y: number, s: number, opt: { hat?: boolean; scarf?: boolean; mx?: boolean } = {}): Peng {
  const mx = !!opt.mx;
  const P = (d: string): string => put(d, x, y, 0, s, mx);
  const BODY = 'M-32 -46 C-36 -92 -22 -120 0 -120 C22 -120 36 -92 32 -46 C30 -18 16 -6 0 -6 C-16 -6 -30 -18 -32 -46Z';
  const BELLY = 'M-21 -50 C-24 -84 -14 -104 0 -104 C14 -104 24 -84 21 -50 C19 -26 9 -14 0 -14 C-9 -14 -19 -26 -21 -50Z';
  const FL = 'M-31 -92 C-48 -78 -54 -54 -46 -34 C-38 -44 -31 -60 -29 -76Z';
  const FR = 'M31 -92 C48 -78 54 -54 46 -34 C38 -44 31 -60 29 -76Z';
  const FTL = ellipsePath(-14, -1, 13, 6), FTR = ellipsePath(14, -1, 13, 6);
  const HAT = 'M-27 -112 C-30 -136 -14 -148 0 -148 C14 -148 30 -136 27 -112 Q0 -104 -27 -112Z';
  const BAND = 'M-27 -112 Q0 -104 27 -112 L26 -100 Q0 -92 -26 -100Z';
  const POM = ellipsePath(0, -154, 7, 7);
  const SCARF = 'M-26 -66 Q0 -58 26 -66 L27 -55 Q0 -47 -27 -55Z';
  const TAIL = 'M12 -52 L22 -22 L10 -20 L4 -48Z';
  const front = [FL, FR, FTL, FTR, ...(opt.hat ? [HAT, BAND] : []), ...(opt.scarf ? [SCARF, TAIL] : [])].map(P);
  const loc = (q: Piece): Piece => putP(q, x, y, s, mx);
  const acc: Piece[] = [];
  if (opt.hat) acc.push(pc(P(HAT)), pc(P(BAND)), pc(P(POM)), loc(hatch(HAT, { x: -30, y: -150, w: 60, h: 40 }, 90, 9, 0.55)), loc(dots(POM, { x: -8, y: -162, w: 16, h: 16 }, 5, 0.9)));
  if (opt.scarf) acc.push(pc(P(SCARF)), pc(P(TAIL)), loc(hatch(SCARF, { x: -30, y: -70, w: 60, h: 24 }, 90, 7, 0.55)), loc(hatch(TAIL, { x: 0, y: -54, w: 26, h: 36 }, 0, 6, 0.55)));
  const bodyP = behind(P(BODY), front);
  return {
    body: P(BODY),
    shapes: [P(BODY), ...front],
    steps: [
      [bodyP],
      [behind(P(BELLY), [P(SCARF)].filter(() => !!opt.scarf)), pc(P(FL)), pc(P(FR))],
      [eye(...(mx ? [x - 10 * s, y - 89 * s] : [x - 10 * s, y - 89 * s]) as Pt, 4.4 * s), eye(x + 10 * s, y - 89 * s, 4.4 * s), pc(P('M-6 -83 Q0 -89 6 -83 Q5 -75 0 -72 Q-5 -75 -6 -83Z')), pc(P(ellipsePath(-17, -80, 5, 3.4)), 0.8), pc(P(ellipsePath(17, -80, 5, 3.4)), 0.8)],
      [pc(P(FTL)), pc(P(FTR)), pc(P('M-20 -1 L-20 4 M-14 0 L-14 5 M-8 -1 L-8 4 M8 -1 L8 4 M14 0 L14 5 M20 -1 L20 4'), 0.7)],
      [cutP(loc(feathers(BELLY, { x: -24, y: -106, w: 48, h: 96 }, 9, 0.5)), opt.scarf ? [P(SCARF), P(TAIL)] : []), loc(hatch(FL, { x: -56, y: -96, w: 30, h: 64 }, 70, 5, 0.5)), loc(hatch(FR, { x: 26, y: -96, w: 30, h: 64 }, 110, 5, 0.5))],
      acc,
    ].filter((st) => st.length > 0),
  };
}

// ================= 5. PENGUINS ON AN ICEBERG =================
const penguinNight = (): Lesson => {
  const TOP: Pt[] = [[34, 318], [54, 292], [92, 280], [150, 272], [232, 278], [300, 274], [342, 286], [368, 304], [380, 318]];
  const topAt = (x: number): number => hillAt(TOP, x);
  const peng = [
    penguin(214, topAt(214) + 8, 1.0),
    penguin(128, topAt(128) + 8, 0.9, { hat: true }),
    penguin(298, topAt(298) + 8, 0.85, { scarf: true, mx: true }),
    penguin(170, topAt(170) + 10, 0.4),
    penguin(259, topAt(259) + 10, 0.36, { mx: true }),
  ];
  const pShapes = peng.flatMap((q) => q.shapes);
  const ICE_ABOVE = `${sm(TOP, false)} L34 318Z`;
  const UNDER = 'M34 318 L68 352 L118 380 L196 398 L284 384 L336 354 L380 318Z';
  const facetLines = [96, 150, 232, 300].map((bx) => `M${f(bx + (bx > 200 ? 8 : -6))} ${f(topAt(bx + (bx > 200 ? 8 : -6)))} L${f(bx - 8)} 318`).join(' ');
  const underLines = 'M68 352 L120 318 M118 380 L150 318 M196 398 L200 318 M284 384 L252 318 M336 354 L296 318 M118 380 L200 354 L284 384 M150 318 L200 354 L252 318';
  const MT: Pt[] = [[-20, 318], [20, 262], [52, 292], [96, 232], [140, 286], [176, 262], [214, 300], [264, 252], [310, 290], [350, 238], [392, 280], [420, 262]];
  const MTN_SHAPE = `${sm(MT, false)} L420 318 L-20 318Z`;
  const SEA = 'M-10 318 L410 318 L410 410 L-10 410Z';
  const stars: Array<[number, number, number, number]> = [[200, 40, 7, 16], [262, 84, 5, 11], [330, 40, 6, 14], [360, 120, 4, 9], [150, 96, 4, 9], [24, 150, 5, 12], [290, 160, 4, 9], [60, 210, 4, 9], [388, 200, 5, 11], [110, 30, 4, 9]];
  const sparkles: Array<[number, number, number]> = [[236, 20, 8], [318, 92, 7], [180, 140, 6], [44, 100, 7], [372, 64, 7], [104, 170, 6]];
  const dotsSky = [[170, 58], [226, 120], [300, 120], [350, 76], [260, 36], [84, 132], [136, 60], [30, 220], [378, 150], [334, 200], [192, 200], [20, 60], [240, 170], [398, 100], [126, 214]];
  const cres = crescent(66, 70, 36, 84, 58, 30);
  const snow: Array<[number, number, number]> = [[22, 118, 9], [172, 128, 8], [352, 160, 10], [270, 130, 8], [190, 70, 8], [56, 196, 7], [384, 250, 8], [372, 214, 6]];
  const per: Piece[][][] = peng.map((q) => q.steps);
  const group = (ids: number[], ...stages: number[]): Piece[] => ids.flatMap((o) => stages.flatMap((st) => per[o][st] ?? []));
  const penguinSteps: Piece[][] = [];
  for (const ids of [[0], [1], [2], [3, 4]]) for (const st of [[0, 1], [2], [3], [4], [5]]) penguinSteps.push(group(ids, ...st));
  const toprop: Piece[] = [pc(behind(sm(TOP, false), pShapes).d)];
  const FLOE1 = 'M8 348 L26 338 L52 342 L60 354 L38 364 L14 360Z', FLOE2 = 'M348 366 L366 356 L392 360 L398 374 L376 384 L352 380Z';
  const waveSet = cutP(wavy(SEA, { x: 0, y: 322, w: 400, h: 80 }, 12, 2.4, 22, 0.6), [UNDER, FLOE1, FLOE2]);
  return {
    id: 'cute-penguin-iceberg', af: 'Pikkewyne op \'n ysberg', en: 'Penguins on an iceberg', level: 4, size: 400,
    steps: [
      ...penguinSteps,
      [pc(UNDER), pc(underLines, 0.8)],
      toprop,
      [cutP(pc(facetLines), pShapes)],
      [pc('M-10 318 L410 318')],
      [behind(sm(MT, false), [ICE_ABOVE, ...pShapes]), cutP(hatch(MTN_SHAPE, { x: -20, y: 230, w: 440, h: 90 }, 58, 13, 0.45), [ICE_ABOVE, ...pShapes])],
      [waveSet],
      [pc(FLOE1), pc('M26 338 L30 352 L38 364 M30 352 L60 354', 0.7), pc(FLOE2), pc('M366 356 L372 370 L376 384 M372 370 L398 374', 0.7)],
      [pc(cres), pc(C(80, 50, 4.5), 0.7), pc(C(90, 34, 3), 0.7), pc(C(72, 66, 2.5), 0.7)],
      [...stars.slice(0, 5).map(([x, y, a, b]) => pc(star(x, y, a, b))), ...sparkles.slice(0, 3).map(([x, y, r]) => pc(star(x, y, r * 0.3, r, 4)))],
      [...stars.slice(5).map(([x, y, a, b]) => pc(star(x, y, a, b))), ...sparkles.slice(3).map(([x, y, r]) => pc(star(x, y, r * 0.3, r, 4)))],
      [{ d: dotsSky.map(([x, y]) => `M${x - 1.5} ${y} A1.5 1.5 0 1 0 ${x + 1.5} ${y} A1.5 1.5 0 1 0 ${x - 1.5} ${y}Z`).join(' '), dot: true }],
      [...snow.map(([x, y, r]) => snowflake(x, y, r))],
    ],
  };
};

interface Kat { shapes: string[]; steps: Piece[][] }
/** A meerkat standing on its hind legs with its feet at (x, y), size s. */
function meerkat(x: number, y: number, s: number, mx = false): Kat {
  const P = (d: string): string => put(d, x, y, 0, s, mx);
  const loc = (q: Piece): Piece => putP(q, x, y, s, mx);
  const BODY = 'M-20 -36 C-24 -62 -18 -84 0 -84 C18 -84 24 -62 20 -36 C18 -12 9 -2 0 -2 C-9 -2 -18 -12 -20 -36Z';
  const HEAD = sm([[-25, -103], [-19, -121], [0, -128], [19, -121], [25, -103], [15, -84], [0, -79], [-15, -84]]);
  const EAR_L = ellipsePath(-26, -112, 6, 8), EAR_R = ellipsePath(26, -112, 6, 8);
  const MUZZLE = ellipsePath(0, -92, 11, 9);
  const PATCH_L = put(ellipsePath(0, 0, 7.5, 9.5), -12, -107, -12), PATCH_R = put(ellipsePath(0, 0, 7.5, 9.5), 12, -107, 12);
  const BELLY = ellipsePath(0, -46, 12, 23);
  const ARM_L = put(ellipsePath(0, 0, 6, 13), -11, -58, 14), ARM_R = put(ellipsePath(0, 0, 6, 13), 11, -58, -14);
  const FOOT_L = ellipsePath(-9, -1, 10, 5), FOOT_R = ellipsePath(9, -1, 10, 5);
  const TAIL = 'M12 -10 Q42 -4 50 -34 Q54 -52 46 -60 Q42 -40 34 -26 Q26 -16 10 -18Z';
  const front = [HEAD, ARM_L, ARM_R, FOOT_L, FOOT_R];
  const shapes = [BODY, HEAD, TAIL, EAR_L, EAR_R, FOOT_L, FOOT_R].map(P);
  return {
    shapes,
    steps: [
      [behind(P(TAIL), [P(BODY), P(FOOT_R)]), behind(P(BODY), [...front.map(P)])],
      [pc(P(HEAD)), behind(P(EAR_L), [P(HEAD)]), behind(P(EAR_R), [P(HEAD)])],
      [pc(P(PATCH_L)), pc(P(PATCH_R)), pc(P(MUZZLE)), { d: P('M-4 -98 Q0 -102 4 -98 Q3 -94 0 -93 Q-3 -94 -4 -98Z'), dot: true }],
      [pc(P(ellipsePath(-12, -107, 5, 5))), pc(P(ellipsePath(12, -107, 5, 5))), { ...eye(...(mx ? [x + 12 * s, y - 107 * s] : [x - 12 * s, y - 107 * s]) as Pt, 3.2 * s) }, eye(...(mx ? [x - 12 * s, y - 107 * s] : [x + 12 * s, y - 107 * s]) as Pt, 3.2 * s), pc(P('M0 -93 L0 -89 M0 -89 Q-4 -86 -7 -88 M0 -89 Q4 -86 7 -88'), 0.8)],
      [pc(P(BELLY)), pc(P(ARM_L)), pc(P(ARM_R)), pc(P('M-13 -52 L-12 -46 M13 -52 L12 -46'), 0.7)],
      [pc(P(FOOT_L)), pc(P(FOOT_R))],
      [{ ...cutP(loc(pc('M-24 -66 Q0 -58 24 -66 M-24 -50 Q0 -42 24 -50 M-24 -34 Q0 -26 24 -34 M-24 -20 Q0 -12 24 -20', 0.9)), [P(BELLY), P(ARM_L), P(ARM_R)]), clip: P(BODY) }, cutP(loc(fur(BELLY, { x: -14, y: -72, w: 28, h: 52 }, 6, 0, 0.45)), [P(ARM_L), P(ARM_R)])],
    ],
  };
}

// ================= 6. MEERKATS IN THE KALAHARI =================
const meerkatsKalahari = (): Lesson => {
  const D1: Pt[] = [[-20, 246], [60, 232], [150, 246], [230, 232], [330, 244], [420, 230]];
  const D2: Pt[] = [[-20, 292], [90, 280], [200, 296], [310, 282], [420, 290]];
  const D3: Pt[] = [[-20, 332], [100, 324], [220, 336], [330, 326], [420, 334]];
  const MOUND = 'M52 334 C66 292 74 246 88 206 Q112 192 136 206 C150 246 160 292 192 334 Q122 346 52 334Z';
  const kats = [meerkat(112, 200, 0.72), meerkat(238, 354, 1.0), meerkat(312, 348, 0.9), meerkat(200, 378, 0.5, true)];
  const kShapes = kats.flatMap((k) => k.shapes);
  const moundFronts = [kats[0].shapes[0], kats[0].shapes[1], kats[0].shapes[5], kats[0].shapes[6], kats[0].shapes[2]];
  const holes = [E(108, 296, 8, 5.5), E(84, 316, 6, 4.5), E(138, 312, 7, 5), E(112, 250, 5, 4)];
  const ridgeLines = 'M112 204 Q104 262 96 336 M100 210 Q86 262 70 330 M124 210 Q134 262 150 332 M136 214 Q154 270 176 332';
  const bushFronts = [...kats[2].shapes, ...kats[1].shapes];
  const stems: Pt[][] = [[[376, 336], [372, 304], [360, 276]], [[376, 336], [380, 300], [390, 268]], [[374, 330], [388, 312], [400, 296]], [[374, 332], [356, 314], [334, 306]], [[366, 292], [352, 276], [350, 250]], [[380, 292], [392, 276], [394, 246]], [[372, 300], [366, 280], [372, 258]]];
  const bushShapes: string[] = [];
  const bushSteps = stems.map((st, k) => twig(st, k < 4 ? 4 : 3, 17, 5, bushFronts, false, bushShapes));
  const FG_FRONTS = [...kShapes, MOUND];
  const ripples = (): string => {
    const out: string[] = [];
    const pts = [[20, 350, 30], [60, 366, 26], [120, 356, 24], [150, 380, 30], [30, 392, 26], [270, 390, 30], [340, 380, 26], [380, 392, 20], [300, 366, 22], [90, 342, 20], [250, 306, 26], [180, 310, 24], [60, 306, 26], [350, 300, 24], [340, 270, 22], [30, 270, 24], [200, 262, 26], [290, 256, 22], [120, 262, 22]];
    for (const [px, py, len] of pts) out.push(`M${px} ${py} Q${px + len / 2} ${py - 4} ${px + len} ${py}`);
    return out.join(' ');
  };
  const stones = [pebble(52, 372, 20, 11, 4), pebble(356, 372, 18, 10, -4), pebble(100, 392, 14, 7, 0)];
  const acacia = (x: number, y: number, k: number): { crown: string; trunk: string } => ({ crown: sm([[x - 24 * k, y - 18 * k], [x - 12 * k, y - 28 * k], [x + 8 * k, y - 29 * k], [x + 26 * k, y - 20 * k], [x + 18 * k, y - 12 * k], [x - 6 * k, y - 15 * k], [x - 20 * k, y - 11 * k]]), trunk: `M${f(x - 2 * k)} ${f(y - 14 * k)} Q${f(x - 3 * k)} ${f(y - 5 * k)} ${f(x - 5 * k)} ${f(y)} L${f(x + 5 * k)} ${f(y)} Q${f(x + 3 * k)} ${f(y - 5 * k)} ${f(x + 2 * k)} ${f(y - 14 * k)}Z` });
  const ac1 = acacia(180, hillAt(D1, 180) + 6, 1);
  const per = kats.map((k) => k.steps);
  const merge = (st: number, ids: number[]): Piece[] => ids.flatMap((i) => per[i][st] ?? []);
  const steps: Piece[][] = [];
  for (const ids of [[1], [2], [0], [3]]) for (let st = 0; st < 7; st++) steps.push(merge(st, ids));
  const tidySteps = steps.filter((st) => st.length > 0);
  // merge to fewer steps: group by stage for meerkat sets
  const body = (ids: number[], from: number, to: number): Piece[] => ids.flatMap((i) => per[i].slice(from, to).flat());
  void tidySteps;
  return {
    id: 'cute-meerkats-kalahari', af: 'Meerkatte in die Kalahari', en: 'Meerkats in the Kalahari', level: 4, size: 400,
    steps: [
      body([1], 0, 2), body([1], 2, 4), body([1], 4, 7),
      body([2], 0, 2), body([2], 2, 4), body([2], 4, 7),
      body([3], 0, 2), body([3], 2, 4), body([3], 4, 7),
      [behind(MOUND, moundFronts)],
      [behind(ridgeLines, moundFronts, 0.8), ...holes.map((h) => pc(h))],
      [cutP(scales(MOUND, { x: 50, y: 190, w: 150, h: 150 }, 9, 0.5), moundFronts)],
      body([0], 0, 2), body([0], 2, 4), body([0], 4, 7),
      [behind(sm(D1, false), [...kShapes, MOUND])],
      [behind(sm(D2, false), [...kShapes, MOUND])],
      [behind(sm(D3, false), FG_FRONTS)],
      [cutP(pc(ripples(), 0.7), [...FG_FRONTS, ...stones])],
      ...bushSteps,
      [pc(stones[0]), pc(stones[1]), pc(stones[2]), dots(stones[0], { x: 30, y: 360, w: 44, h: 24 }, 8, 1.2), hatch(stones[1], { x: 336, y: 360, w: 44, h: 24 }, 40, 6, 0.5), hatch(stones[2], { x: 84, y: 384, w: 32, h: 16 }, -40, 5, 0.5)],
      [behind(ac1.trunk, [ac1.crown]), pc(ac1.crown), hatch(ac1.crown, { x: 150, y: 190, w: 60, h: 30 }, 20, 6, 0.45)],
      [pc(tuft(20, 344, 1)), pc(tuft(150, 366, 0.9)), pc(tuft(392, 398, 1, true)), pc(tuft(280, 394, 0.8)), pc(tuft(250, 290, 0.8)), pc(tuft(60, 298, 0.9, true)), pc(tuft(322, 300, 0.8))],
      [...sunPieces(300, 84, 32), ...sunFace(300, 84, 32)],
      [pc(cloud(24, 84, 96, 0)), cloudLines(24, 84, 96), pc(cloud(150, 130, 70, 2, true)), cloudLines(150, 130, 70), pc('M176 40 Q180 34 184 40 M186 40 Q190 34 194 40 M200 58 Q204 52 208 58 M210 58 Q214 52 218 58', 0.9)],
    ].filter((st) => st.length > 0),
  };
};
export const SCENES_CUTE: Lesson[] = [
  lazyLesson(['cute-bear-picnic', 'Beer met waatlemoen', 'Bear with a watermelon'], 400, bearPicnic),
  lazyLesson(['cute-panda-stream', 'Panda by die stroompie', 'Panda by the stream'], 400, pandaStream),
  lazyLesson(['cute-koala-tree', 'Koala met haar kleintjie', 'Koala with her baby'], 400, koalaTree),
  lazyLesson(['cute-elephant-bath', 'Olifantjie in die borrelbad', 'Baby elephant in a bubble bath'], 400, elephantBath),
  lazyLesson(['cute-penguin-iceberg', 'Pikkewyne op \'n ysberg', 'Penguins on an iceberg'], 400, penguinNight),
  lazyLesson(['cute-meerkats-kalahari', 'Meerkatte in die Kalahari', 'Meerkats in the Kalahari'], 400, meerkatsKalahari)
];
