// @ts-nocheck -- generated-style art code: shapes are checked by the picture tests and by looking at them
// Fairy-tale scenes (size 400): a mermaid, a unicorn, a fairy, a castle, a wizard tower, a knight and a dragon.
// Each picture is a whole scene for colouring: every shape is closed, things in front cut away the lines of what is behind
// them (see `behind` and `inside`), and the last step is a frame that closes the sky and the ground.
import { bricks, crosshatch, dots, ellipsePath, feathers, hatch, scales, shingles, waves } from '../pattern';
import type { Box } from '../pattern';
import type { Lesson, Piece } from '../lessons';
import { lazyScenes } from './lazy';

// The pictures are built together the first time one of them is opened (see lazy.ts); until then the list knows their names.
function build(): Lesson[] {

// ---------- small tools ----------
type Pt = [number, number];
const f = (n: number): string => String(Math.round(n * 10) / 10);
const rad = (deg: number): number => (deg * Math.PI) / 180;

interface Place { x?: number; y?: number; s?: number; r?: number; m?: boolean }

/** Moves, scales (one number), turns and optionally mirrors a path made of absolute M L H V C Q A Z. */
function xf(d: string, o: Place = {}): string {
  const { x = 0, y = 0, s = 1, r = 0, m = false } = o;
  const c = Math.cos(rad(r));
  const sn = Math.sin(rad(r));
  const pt = (px: number, py: number): string => {
    const a = (m ? -px : px) * s;
    const b = py * s;
    return `${f(x + a * c - b * sn)} ${f(y + a * sn + b * c)}`;
  };
  let cx = 0, cy = 0;
  return d.replace(/([MLHVCQAZ])([^MLHVCQAZ]*)/g, (_s, cmd: string, rest: string) => {
    if (cmd === 'Z') return 'Z';
    const v = rest.trim().split(/[\s,]+/).map(Number);
    if (cmd === 'A') { const o2 = `A${f(v[0] * s)} ${f(v[1] * s)} ${f((m ? -v[2] : v[2]) + r)} ${v[3]} ${m ? 1 - v[4] : v[4]} ${pt(v[5], v[6])}`; cx = v[5]; cy = v[6]; return o2; }
    if (cmd === 'H') return v.map((vx) => { cx = vx; return `L${pt(cx, cy)}`; }).join(' ');
    if (cmd === 'V') return v.map((vy) => { cy = vy; return `L${pt(cx, cy)}`; }).join(' ');
    const out: string[] = [];
    for (let i = 0; i < v.length; i += 2) out.push(pt(v[i], v[i + 1]));
    cx = v[v.length - 2]; cy = v[v.length - 1];
    return cmd + out.join(' ');
  });
}

/** The Bézier pieces of a smooth curve through the points (Catmull-Rom), without the first move. */
function crc(pts: Pt[], closed = false, k = 1): string {
  const n = pts.length;
  const g = (i: number): Pt => (closed ? pts[(i + n * 4) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  const segs = closed ? n : n - 1;
  const out: string[] = [];
  for (let i = 0; i < segs; i++) {
    const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    out.push(`C${f(p1[0] + ((p2[0] - p0[0]) / 6) * k)} ${f(p1[1] + ((p2[1] - p0[1]) / 6) * k)} ${f(p2[0] - ((p3[0] - p1[0]) / 6) * k)} ${f(p2[1] - ((p3[1] - p1[1]) / 6) * k)} ${f(p2[0])} ${f(p2[1])}`);
  }
  return out.join(' ');
}
/** A smooth curve through the points. */
const cr = (pts: Pt[], closed = false, k = 1): string => `M${f(pts[0][0])} ${f(pts[0][1])} ${crc(pts, closed, k)}${closed ? 'Z' : ''}`;

/** Points along a path (for clips): every subpath as a list of points. */
function flatten(d: string, n = 1): Pt[][] {
  const out: Pt[][] = [];
  let cur: Pt[] = [];
  let cx = 0, cy = 0, sx = 0, sy = 0;
  const re = /([MLHVCQAZ])([^MLHVCQAZ]*)/g;
  let mt: RegExpExecArray | null;
  while ((mt = re.exec(d))) {
    const cmd = mt[1];
    const v = mt[2].trim() ? mt[2].trim().split(/[\s,]+/).map(Number) : [];
    if (cmd === 'M') {
      if (cur.length) out.push(cur);
      cx = sx = v[0]; cy = sy = v[1];
      cur = [[cx, cy]];
    } else if (cmd === 'L') {
      for (let i = 0; i < v.length; i += 2) { cx = v[i]; cy = v[i + 1]; cur.push([cx, cy]); }
    } else if (cmd === 'H') {
      for (const x of v) { cx = x; cur.push([cx, cy]); }
    } else if (cmd === 'V') {
      for (const y of v) { cy = y; cur.push([cx, cy]); }
    } else if (cmd === 'Q') {
      for (let i = 0; i < v.length; i += 4) {
        for (let t = 1; t <= 14 * n; t++) {
          const u = t / (14 * n), w = 1 - u;
          cur.push([w * w * cx + 2 * w * u * v[i] + u * u * v[i + 2], w * w * cy + 2 * w * u * v[i + 1] + u * u * v[i + 3]]);
        }
        cx = v[i + 2]; cy = v[i + 3];
      }
    } else if (cmd === 'C') {
      for (let i = 0; i < v.length; i += 6) {
        for (let t = 1; t <= 16 * n; t++) {
          const u = t / (16 * n), w = 1 - u;
          cur.push([
            w * w * w * cx + 3 * w * w * u * v[i] + 3 * w * u * u * v[i + 2] + u * u * u * v[i + 4],
            w * w * w * cy + 3 * w * w * u * v[i + 1] + 3 * w * u * u * v[i + 3] + u * u * u * v[i + 5],
          ]);
        }
        cx = v[i + 4]; cy = v[i + 5];
      }
    } else if (cmd === 'A') {
      for (let i = 0; i < v.length; i += 7) {
        for (const p of arcPts(cx, cy, v[i], v[i + 1], v[i + 2], v[i + 3], v[i + 4], v[i + 5], v[i + 6], n)) cur.push(p);
        cx = v[i + 5]; cy = v[i + 6];
      }
    } else if (cmd === 'Z') {
      cx = sx; cy = sy;
    }
  }
  if (cur.length) out.push(cur);
  return out;
}

function arcPts(x1: number, y1: number, rx0: number, ry0: number, phi: number, fa: number, fs: number, x2: number, y2: number, nn = 1): Pt[] {
  let rx = Math.abs(rx0), ry = Math.abs(ry0);
  const c = Math.cos(rad(phi)), s = Math.sin(rad(phi));
  const dx = (x1 - x2) / 2, dy = (y1 - y2) / 2;
  const x1p = c * dx + s * dy, y1p = -s * dx + c * dy;
  const lam = (x1p * x1p) / (rx * rx) + (y1p * y1p) / (ry * ry);
  if (lam > 1) { rx *= Math.sqrt(lam); ry *= Math.sqrt(lam); }
  const num = rx * rx * ry * ry - rx * rx * y1p * y1p - ry * ry * x1p * x1p;
  const den = rx * rx * y1p * y1p + ry * ry * x1p * x1p;
  const co = (fa === fs ? -1 : 1) * Math.sqrt(Math.max(0, num / den));
  const cxp = (co * rx * y1p) / ry, cyp = (-co * ry * x1p) / rx;
  const cx = c * cxp - s * cyp + (x1 + x2) / 2, cy = s * cxp + c * cyp + (y1 + y2) / 2;
  const th1 = Math.atan2((y1p - cyp) / ry, (x1p - cxp) / rx);
  let dth = Math.atan2((-y1p - cyp) / ry, (-x1p - cxp) / rx) - th1;
  if (!fs && dth > 0) dth -= 2 * Math.PI;
  if (fs && dth < 0) dth += 2 * Math.PI;
  const out: Pt[] = [];
  const n = 24 * nn;
  for (let i = 1; i <= n; i++) {
    const th = th1 + (dth * i) / n;
    out.push([cx + rx * Math.cos(th) * c - ry * Math.sin(th) * s, cy + rx * Math.cos(th) * s + ry * Math.sin(th) * c]);
  }
  return out;
}

const area = (p: Pt[]): number => {
  let a = 0;
  for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length]; a += p[i][0] * q[1] - q[0] * p[i][1]; }
  return a / 2;
};
/** The polygons of a shape, all turning the same way (sign +1 clockwise on the screen, -1 the other way). */
const orient = (d: string, sign: number): string =>
  flatten(d).map((poly) => simplify(poly, 0.12)).map((poly) => (area(poly) * sign < 0 ? poly.slice().reverse() : poly)).map((p) => 'M' + p.map((q) => `${f(q[0])} ${f(q[1])}`).join(' L') + 'Z').join(' ');

/** A piece that is only drawn inside a shape and not inside the shapes in front of it. */
const inside = (d: string, shape: string, holes: string[] = [], w?: number): Piece => ({ d, clip: [orient(shape, 1), ...holes.map((h) => orient(h, -1))].join(' '), ...(w ? { w } : {}) });
const FRAME = 'M26 8 H374 Q392 8 392 26 V374 Q392 392 374 392 H26 Q8 392 8 374 V26 Q8 8 26 8Z';
/** Something in the background: cut off at the frame, and hidden behind the things in front. */
const behind = (d: string, fronts: string[] = [], w?: number): Piece => inside(d, FRAME, fronts, w);

const P = (d: string, w?: number): Piece => (w ? { d, w } : { d });
const circ = (x: number, y: number, r: number): string => ellipsePath(x, y, r, r);
const C = (x: number, y: number, r: number, w?: number): Piece => P(circ(x, y, r), w);
const oval = (x: number, y: number, rx: number, ry: number, r = 0): string => (r ? xf(ellipsePath(0, 0, rx, ry), { x, y, r }) : ellipsePath(x, y, rx, ry));
const dot = (x: number, y: number, r = 2.2): Piece => ({ d: circ(x, y, r), dot: true });
const box = (x: number, y: number, w: number, h: number): Box => ({ x, y, w, h });
const mirror = (d: string, axis = 200): string => xf(d, { x: axis * 2, m: true });

// ---------- shapes that come back in every picture ----------
const LEAF = 'M0 0 C0.2 -0.36 0.75 -0.36 1 0 C0.75 0.36 0.2 0.36 0 0Z';
/** A leaf with its middle line: base at (x, y), pointing at angle (degrees), length len. */
const leaf = (x: number, y: number, len: number, ang: number, fat = 1): Piece[] => [
  P(xf(LEAF.replace(/-?0\.36/g, (t) => String(parseFloat(t) * fat)), { x, y, s: len, r: ang })),
  P(xf('M0.12 0 L0.72 0', { x, y, s: len, r: ang }), 0.55),
];
const leafD = (x: number, y: number, len: number, ang: number, fat = 1): string => leaf(x, y, len, ang, fat)[0].d;

const CLOUD = 'M0 0 C-12 0 -14 -20 4 -22 C2 -44 34 -52 46 -32 C58 -54 92 -42 86 -20 C106 -22 112 0 94 0Z';
/** A fluffy cloud whose flat bottom is at y and whose middle is at x; width about 100 * s. */
const cloudD = (x: number, y: number, s = 1, m = false): string => xf(CLOUD, { x: x - 47 * s * (m ? -1 : 1), y, s, m });
const cloud = (x: number, y: number, s = 1, m = false): Piece[] => [
  P(cloudD(x, y, s, m)),
  P(xf('M16 -12 Q22 -20 30 -16 M58 -28 Q66 -34 74 -26', { x: x - 47 * s * (m ? -1 : 1), y, s, m }), 0.7),
];

/** A flower seen from the front: n round petals around a centre. */
function flower(x: number, y: number, r: number, n = 5, rot = 0, cr0 = 0.3): Piece[] {
  const petal = 'M0.3 0 C0.38 -0.4 1 -0.38 1 0 C1 0.38 0.38 0.4 0.3 0Z';
  const parts: string[] = [];
  for (let k = 0; k < n; k++) parts.push(xf(petal, { x, y, s: r, r: rot + (360 / n) * k }));
  return [P(parts.join(' ')), C(x, y, r * cr0)];
}
/** A tuft of grass. */
const tuft = (x: number, y: number, s = 1, m = false): Piece => P(xf('M-5 0 Q-6 -8 -12 -13 M0 0 Q0 -11 1 -19 M5 0 Q6 -8 12 -12', { x, y, s, m }));
/** A bubble; the big ones have a shine. */
const bubble = (x: number, y: number, r: number): Piece[] =>
  r >= 9 ? [C(x, y, r), P(`M${f(x - r * 0.62)} ${f(y - r * 0.05)} A${f(r * 0.64)} ${f(r * 0.64)} 0 0 1 ${f(x - r * 0.08)} ${f(y - r * 0.62)}`, 0.7)] : [C(x, y, r)];
/** A star with five points. */
const star = (x: number, y: number, r: number, rot = 0): string => {
  const pts: string[] = [];
  for (let k = 0; k < 10; k++) { const a = rad(-90 + rot + 36 * k); const rr = k % 2 ? r * 0.45 : r; pts.push(`${f(x + rr * Math.cos(a))} ${f(y + rr * Math.sin(a))}`); }
  return `M${pts.join(' L')}Z`;
};
/** A sparkle with four points. */
const sparkle = (x: number, y: number, r: number): string => xf('M0 -1 Q0.12 -0.12 1 0 Q0.12 0.12 0 1 Q-0.12 0.12 -1 0 Q-0.12 -0.12 0 -1Z', { x, y, s: r });
/** A heart. */
const heart = (x: number, y: number, s: number): string => xf('M0 0.8 C-1.1 0 -1 -0.9 -0.5 -0.9 C-0.2 -0.9 0 -0.7 0 -0.5 C0 -0.7 0.2 -0.9 0.5 -0.9 C1 -0.9 1.1 0 0 0.8Z', { x, y, s });
/** A scallop shell (fan) standing on its base at (x, y). */
const SHELL = 'M0 0 C-16 -4 -22 -20 -12 -30 Q-6 -36 0 -34 Q6 -36 12 -30 C22 -20 16 -4 0 0Z';
/** A pebble or rock: an uneven rounded shape. seed changes the shape. */
function rock(x: number, y: number, rx: number, ry: number, seed = 1): string {
  const pts: Pt[] = [];
  const n = 8;
  for (let k = 0; k < n; k++) {
    const a = (Math.PI * 2 * k) / n;
    const j = 1 + 0.13 * Math.sin(seed * 3.1 + k * 2.3) + 0.07 * Math.cos(seed * 1.7 + k * 4.1);
    pts.push([x + rx * j * Math.cos(a), y + ry * j * Math.sin(a)]);
  }
  return cr(pts, true);
}
/** A pattern (a piece with a clip) cut to a shape without the shapes in front of it. */
const masked = (p: Piece, shape: string, holes: string[] = []): Piece => ({ ...p, clip: [orient(shape, 1), ...holes.map((h) => orient(h, -1))].join(' ') });

const inPoly = (poly: Pt[], x: number, y: number): boolean => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};
/** Is the point inside the polygon (with its box [x0, y0, x1, y1])? */
interface Poly { pts: Pt[]; box: [number, number, number, number] }
/** Fewer points on a polygon: points closer than tol to the line between their neighbours are dropped. */
function simplify(pts: Pt[], tol: number): Pt[] {
  const keep = new Array<boolean>(pts.length).fill(false);
  keep[0] = keep[pts.length - 1] = true;
  const stack: Array<[number, number]> = [[0, pts.length - 1]];
  if (Math.hypot(pts[0][0] - pts[pts.length - 1][0], pts[0][1] - pts[pts.length - 1][1]) < 1e-6) {
    let m = 1, md = -1;
    pts.forEach((p, i) => { const dd = Math.hypot(p[0] - pts[0][0], p[1] - pts[0][1]); if (dd > md) { md = dd; m = i; } });
    keep[m] = true;
    stack.length = 0;
    stack.push([0, m], [m, pts.length - 1]);
  }
  while (stack.length) {
    const [a, b] = stack.pop()!;
    let worst = -1, wd = tol;
    const [ax, ay] = pts[a], [bx, by] = pts[b];
    const l = Math.hypot(bx - ax, by - ay) || 1e-9;
    for (let i = a + 1; i < b; i++) {
      const dd = Math.abs((bx - ax) * (ay - pts[i][1]) - (ax - pts[i][0]) * (by - ay)) / l;
      if (dd > wd) { wd = dd; worst = i; }
    }
    if (worst >= 0) { keep[worst] = true; stack.push([a, worst], [worst, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}
const mkPoly = (pts0: Pt[]): Poly => {
  const pts = simplify(pts0, 0.25);
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const [x, y] of pts) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  return { pts, box: [x0, y0, x1, y1] };
};
const inP = (q: Poly, x: number, y: number): boolean => x >= q.box[0] && x <= q.box[2] && y >= q.box[1] && y <= q.box[3] && inPoly(q.pts, x, y);
const polyCache = new Map<string, Poly[]>();
const polysOf = (sh: string): Poly[] => {
  let r = polyCache.get(sh);
  if (!r) { r = flatten(sh, 1).map(mkPoly); polyCache.set(sh, r); }
  return r;
};
/** A line with the parts that lie under any of the shapes taken away (the shapes may overlap each other). */
function hide(d: string, shapes: string[], w?: number): Piece {
  const polys = shapes.flatMap(polysOf);
  const out: string[] = [];
  for (const sub of d.split(/(?=M)/)) {
    if (!sub.trim()) continue;
    const lines = flatten(sub, 2);
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const line of lines) for (const [x, y] of line) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    const near = polys.filter((q) => q.box[0] <= x1 + 1 && q.box[2] >= x0 - 1 && q.box[1] <= y1 + 1 && q.box[3] >= y0 - 1);
    if (!near.length) { out.push(sub.trim()); continue; }
    const hidden = (p: Pt): boolean => near.some((q) => inP(q, p[0], p[1]));
    // a quick look first: if nothing of this piece is covered, or all of it, there is no need to cut it
    let anyH = false, anyV = false;
    for (const line of lines) {
      let pv: Pt | null = null;
      for (const p of line) {
        const st = pv ? Math.max(1, Math.ceil(Math.hypot(p[0] - pv[0], p[1] - pv[1]) / 3)) : 1;
        for (let k = 1; k <= st; k++) {
          const q: Pt = pv ? [pv[0] + ((p[0] - pv[0]) * k) / st, pv[1] + ((p[1] - pv[1]) * k) / st] : p;
          if (hidden(q)) anyH = true; else anyV = true;
        }
        pv = p;
      }
    }
    if (!anyH) { out.push(sub.trim()); continue; }
    if (!anyV) continue;
    for (const line of lines) {
      let cur: Pt[] = [];
      let prev: Pt | null = null;
      let prevH = false;
      const flush = (): void => { if (cur.length > 1) out.push('M' + cur.map((q) => `${f(q[0])} ${f(q[1])}`).join(' L')); cur = []; };
      for (const p of line) {
        const steps = prev ? Math.max(1, Math.ceil(Math.hypot(p[0] - prev[0], p[1] - prev[1]) / 1.5)) : 1;
        for (let k = 1; k <= steps; k++) {
          const q: Pt = prev ? [prev[0] + ((p[0] - prev[0]) * k) / steps, prev[1] + ((p[1] - prev[1]) * k) / steps] : p;
          const qh = hidden(q);
          if (!prev) { prevH = qh; if (!qh) cur.push(q); continue; }
          const a: Pt = [prev[0] + ((p[0] - prev[0]) * (k - 1)) / steps, prev[1] + ((p[1] - prev[1]) * (k - 1)) / steps];
          if (qh === prevH) { if (!qh) cur.push(q); continue; }
          let lo = a, hi = q;
          for (let it = 0; it < 9; it++) { const mid: Pt = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2]; if (hidden(mid) === prevH) lo = mid; else hi = mid; }
          const edge: Pt = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2];
          if (!prevH) { cur.push(edge); flush(); } else { cur = [edge, q]; }
          prevH = qh;
        }
        prev = p;
      }
      flush();
    }
  }
  return { d: out.join(' '), ...(w ? { w } : {}) };
}

const BUSH = 'M0 0 C-12 0 -16 -14 -7 -20 C-9 -34 8 -38 15 -27 C24 -38 42 -29 35 -15 C46 -12 44 0 32 0Z';
/** A bush with leaves; its flat bottom is at y, left edge x, width about 40 * s. */
const bush = (x: number, y: number, s: number, m = false): Piece[] => [
  P(xf(BUSH, { x, y, s, m })),
  P(xf('M6 -12 Q10 -18 16 -14 M20 -16 Q26 -22 31 -16 M12 -26 Q16 -30 20 -26', { x, y, s, m }), 0.7),
];
const bushD = (x: number, y: number, s: number, m = false): string => xf(BUSH, { x, y, s, m });

/** A line drawn only inside a shape and not under the shapes in front of it (the shapes in front may overlap each other or the edge). */
const within = (d: string, shape: string, fronts: string[] = [], w?: number): Piece => ({ ...hide(d, fronts, w), clip: orient(shape, 1) });
/** The same for a pattern piece. */
const withinP = (p: Piece, shape: string, fronts: string[] = []): Piece => ({ ...hide(p.d, fronts, p.w), clip: orient(shape, 1) });

/** A rounded limb (a capsule) from (x0, y0) to (x1, y1), radius r0 at the start and r1 at the end. */
function capsule(x0: number, y0: number, x1: number, y1: number, r0: number, r1 = r0): string {
  const l = Math.hypot(x1 - x0, y1 - y0) || 1;
  const nx = -(y1 - y0) / l, ny = (x1 - x0) / l;
  const p = (x: number, y: number, k: number, r: number): string => `${f(x + nx * k * r)} ${f(y + ny * k * r)}`;
  return `M${p(x0, y0, 1, r0)} L${p(x1, y1, 1, r1)} A${f(r1)} ${f(r1)} 0 0 0 ${p(x1, y1, -1, r1)} L${p(x0, y0, -1, r0)} A${f(r0)} ${f(r0)} 0 0 0 ${p(x0, y0, 1, r0)}Z`;
}
/** Leaves fanning out from one base; each one hides under the ones before it. */
function leafFan(x: number, y: number, angles: number[], lens: number[], fat = 0.9): Piece[] {
  const out: Piece[] = [];
  const done: string[] = [];
  angles.forEach((a, i) => {
    const d = leafD(x, y, lens[i], a, fat);
    out.push(hide(d, done));
    out.push(hide(xf('M0.12 0 L0.72 0', { x, y, s: lens[i], r: a }), done, 0.55));
    done.push(d);
  });
  return out;
}

/** A pattern piece shown inside a shape, hidden under the shapes in front of it (see within). */
const withP = (p: Piece, shape: string, fronts: string[] = []): Piece => withinP(p, shape, fronts);

/** A round shape made of n little arcs (a bush, a tree top, a puffy cloud): centre (x, y), radius r. */
function puff(x: number, y: number, r: number, n = 8, rot = 0): string {
  const pts: Pt[] = [];
  for (let k = 0; k < n; k++) { const a = rad(rot + (360 * k) / n - 90); pts.push([x + r * Math.cos(a), y + r * Math.sin(a)]); }
  const chord = 2 * r * Math.sin(Math.PI / n);
  const ar = f(chord * 0.62);
  return `M${f(pts[0][0])} ${f(pts[0][1])} ` + pts.slice(1).concat([pts[0]]).map((p) => `A${ar} ${ar} 0 0 1 ${f(p[0])} ${f(p[1])}`).join(' ') + 'Z';
}

/** A wall of uneven stones: wavy rows, and stones of different widths. seed changes the pattern. */
function stoneWall(clip: string, b: Box, rowH = 22, bw = 40, seed = 1, w = 0.6): Piece {
  const rnd = (k: number): number => { const v = Math.sin(seed * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
  const parts: string[] = [];
  let k = 0;
  for (let y = b.y; y < b.y + b.h; y += rowH) {
    const pts: Pt[] = [];
    for (let x = b.x - 10; x < b.x + b.w + 30; x += 30) pts.push([x, y + (rnd(k++) - 0.5) * 4]);
    parts.push(cr(pts));
    let x = b.x - rnd(k++) * bw;
    while (x < b.x + b.w + bw) {
      const nx = x + bw * (0.7 + rnd(k++) * 0.7);
      const lean = (rnd(k++) - 0.5) * 6;
      parts.push(`M${f(nx)} ${f(y)} Q${f(nx + lean)} ${f(y + rowH / 2)} ${f(nx - lean * 0.4)} ${f(y + rowH)}`);
      x = nx;
    }
  }
  return { d: parts.join(' '), clip, w };
}

/** Wavy lines going across a box (absolute curves, so that they can be cut by hide). */
function strata(clip: string, b: Box, gap = 14, amp = 3, per = 24, w = 0.5): Piece {
  const parts: string[] = [];
  let j = 0;
  for (let y = b.y; y < b.y + b.h + gap; y += gap, j++) {
    let d = `M${f(b.x - per)} ${f(y)}`;
    for (let x = b.x - per; x < b.x + b.w + per; x += per) d += ` Q${f(x + per / 2)} ${f(y + (j % 2 ? amp : -amp) * 2)} ${f(x + per)} ${f(y)}`;
    parts.push(d);
  }
  return { d: parts.join(' '), clip, w };
}

// ---------- 1. the mermaid ----------
/** Edges of a ribbon along a spine: the two sides (each a list of points), half widths hw. */
function sides(spine: Pt[], hw: number[]): [Pt[], Pt[]] {
  const A: Pt[] = [], B: Pt[] = [];
  spine.forEach((p, i) => {
    const a = spine[Math.max(0, i - 1)], b = spine[Math.min(spine.length - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const l = Math.hypot(dx, dy) || 1;
    A.push([p[0] + (dy / l) * hw[i], p[1] - (dx / l) * hw[i]]);
    B.push([p[0] - (dy / l) * hw[i], p[1] + (dx / l) * hw[i]]);
  });
  return [A, B];
}
/** A blade of seaweed standing at (x, y), h tall, swaying (with a middle line). */
function seaweed(x: number, y: number, h: number, sway: number, hw: number, ph = 0): Piece[] {
  const spine: Pt[] = [];
  const w: number[] = [];
  const n = 6;
  for (let i = 0; i <= n; i++) { spine.push([x + sway * Math.sin(ph + (i * Math.PI) / 2.2), y - (h * i) / n]); w.push(Math.max(1.5, hw * (1 - (i / n) * 0.8))); }
  const [A, B] = sides(spine, w);
  return [P(`M${f(B[0][0])} ${f(B[0][1])} ${crc(B)} L${f(A[n][0])} ${f(A[n][1])} ${crc(A.slice().reverse())}Z`), P(cr(spine.slice(1, 5)), 0.6)];
};
const CORAL = 'M-14 0 C-14 -18 -24 -22 -24 -38 C-24 -48 -10 -48 -10 -38 C-10 -30 -5 -28 -5 -44 C-5 -58 9 -58 9 -44 C9 -32 13 -34 15 -40 C17 -50 30 -46 28 -36 C26 -24 16 -20 16 0Z';
const coral = (x: number, y: number, s: number, m = false): Piece[] => [P(xf(CORAL, { x, y, s, m })), P(xf('M-1 -2 L-1 -26', { x, y, s, m }), 0.6)];
const FISH = 'M0 0 C10 -13 30 -13 40 0 C30 13 10 13 0 0Z';
const FISHTAIL = 'M40 0 L54 -12 Q50 0 54 12Z';
const fish = (x: number, y: number, s: number, m = false, r = 0): Piece[] => [
  P(xf(FISH, { x, y, s, m, r })), P(xf(FISHTAIL, { x, y, s, m, r })),
  P(xf('M24 -9 Q28 0 24 9 M16 -10 Q20 0 16 10', { x, y, s, m, r }), 0.7),
  { d: xf(ellipsePath(8, -2, 1.5, 1.5), { x, y, s, m, r }), dot: true },
];
const starfish = (x: number, y: number, r: number, rot = 0): Piece[] => {
  const pts: Pt[] = [];
  for (let k = 0; k < 10; k++) { const a = rad(-90 + rot + 36 * k); const rr = k % 2 ? r * 0.5 : r; pts.push([x + rr * Math.cos(a), y + rr * Math.sin(a)]); }
  const arms: string[] = [];
  for (let k = 0; k < 5; k++) { const a = rad(-90 + rot + 72 * k); arms.push(`M${f(x + r * 0.2 * Math.cos(a))} ${f(y + r * 0.2 * Math.sin(a))} L${f(x + r * 0.78 * Math.cos(a))} ${f(y + r * 0.78 * Math.sin(a))}`); }
  return [P(cr(pts, true, 0.55)), P(arms.join(' '), 0.6)];
};

const MX = 180; // the middle of the mermaid
const M_FACE = oval(MX, 136, 44, 50);
const M_HAIR = cr(
  [[180, 62], [230, 68], [272, 100], [284, 148], [280, 182], [290, 214], [282, 246], [268, 258], [254, 244], [230, 224], [212, 218], [180, 214],
   [148, 218], [130, 224], [106, 244], [92, 258], [78, 246], [70, 214], [80, 182], [76, 148], [88, 100], [130, 68]],
  true, 0.9);
const CROWN_TIPS: Pt[] = [[134, 46], [157, 38], [180, 30], [203, 38], [226, 46]];
const M_CROWN = 'M134 78 L134 46 L146 58 L157 38 L168 56 L180 30 L192 56 L203 38 L214 58 L226 46 L226 78 Q180 88 134 78Z';
const M_PEARLS = CROWN_TIPS.map(([x, y]) => circ(x, y - 2, 5.5));
const M_BANG_L = 'M180 80 C150 76 132 100 134 134 C146 116 170 108 180 80Z';
const M_BANG_R = mirror(M_BANG_L, MX);
const M_TORSO_OPEN = 'M168 184 C162 190 152 190 146 196 C142 214 146 234 154 250 Q180 258 206 250 C214 234 218 214 214 196 C208 190 198 190 192 184';
const M_TORSO = M_TORSO_OPEN + 'Z';
const ARM_PTS: Pt[] = [[146, 195], [132, 204], [122, 226], [126, 246], [140, 255], [152, 243]];
const M_ARM_L = cr(ARM_PTS);
const M_ARM_R = mirror(M_ARM_L, MX);
const M_ARM_LZ = M_ARM_L + 'Z';
const M_ARM_RZ = M_ARM_R + 'Z';
// the tail
const SPINE: Pt[] = [[180, 250], [177, 274], [182, 298], [200, 320], [232, 330], [266, 322], [298, 302], [322, 270]];
const HW = [26, 25, 24, 22, 19, 16, 13, 11];
const [SA, SB] = sides(SPINE, HW);
const TAIL_OPEN = `M${f(SB[0][0])} ${f(SB[0][1])} ${crc(SB)} L${f(SA[7][0])} ${f(SA[7][1])} ${crc(SA.slice().reverse())} Q180 258 ${f(SB[0][0])} ${f(SB[0][1])}`;
const TAIL = TAIL_OPEN + 'Z';
const TIP_ANG = (Math.atan2(SPINE[7][1] - SPINE[6][1], SPINE[7][0] - SPINE[6][0]) * 180) / Math.PI;
function finShape(rr: number, spread: number, hw: number): { d: string; rays: string } {
  const pts: Pt[] = [];
  for (let k = 0; k < 5; k++) { const a = rad(-spread + (spread * 2 * k) / 4); pts.push([rr * Math.cos(a), rr * Math.sin(a)]); }
  const chord = Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]);
  const ar = f(chord * 0.56);
  const d = `M0 ${-hw} L${f(pts[0][0])} ${f(pts[0][1])} ` + pts.slice(1).map((p) => `A${ar} ${ar} 0 0 1 ${f(p[0])} ${f(p[1])}`).join(' ') + ` L0 ${hw}Z`;
  const rays = [1, 2, 3].map((k) => `M0 0 L${f(pts[k][0] * 0.97)} ${f(pts[k][1] * 0.97)}`).join(' ');
  return { d, rays };
}
const FINL = finShape(56, 48, 11);
const FIN_AT = { x: SPINE[7][0], y: SPINE[7][1], r: TIP_ANG };
const M_FIN = xf(FINL.d, FIN_AT);
const BOT = cr([[8, 366], [60, 358], [120, 368], [190, 364], [260, 370], [330, 360], [392, 366]]);
const SAND = BOT + ' L392 392 L8 392Z';
const EYE_L = oval(162, 140, 10, 12);
const LASH = 'M152.5 135 L145 130 M151.5 140 L143.5 140 M152.5 145 L145.5 150';
const BROW = 'M150 122 Q160 115 172 121';
const CHEEK_L = oval(153, 159, 7, 4.5);
const CHEEK_R = oval(207, 159, 7, 4.5);
const SHELL_FLOOR = xf(SHELL, { x: 96, y: 378, s: 1.2 });
const STAR_CLIP = star(108, 114, 12);
const M_BANG_LINES_L = 'M172 88 Q150 96 142 116 M176 94 Q160 102 154 124';

const TAIL_BAND = 'M130 268 Q180 278 230 268';
const HAIR_HOLES = [M_FACE, M_TORSO, M_ARM_LZ, M_ARM_RZ, M_CROWN, STAR_CLIP, M_BANG_L, M_BANG_R];
const HSTR = [
  [[165, 88], [132, 112], [108, 160], [114, 198], [100, 240], [98, 280]],
  [[150, 74], [112, 98], [88, 150], [94, 190], [82, 232], [84, 280]],
  [[142, 92], [124, 126], [132, 170], [124, 206], [130, 236]],
] as Pt[][];
const hairStrands = (): Piece[] => HSTR.flatMap((pts) => [inside(cr(pts), M_HAIR, HAIR_HOLES, 0.8), inside(mirror(cr(pts), MX), M_HAIR, HAIR_HOLES, 0.8)]);
const SHELL_BRA = (sx: number): string[] => [xf(SHELL, { x: sx, y: 242, s: 0.8, r: sx < 180 ? -20 : 20 })];
const BLADES_L = [seaweed(34, 374, 150, 7, 7), seaweed(56, 374, 104, 6, 7, 1.4)];
const BLADES_R = [seaweed(350, 372, 72, 5, 7, 0.6), seaweed(372, 372, 104, 6, 7, 2)];
const BLADE_D = [...BLADES_L, ...BLADES_R].map((b) => b[0].d);
const CORAL_D = xf(CORAL, { x: 292, y: 386, s: 0.8 });
const STARFISH_D = star(215, 378, 16, 12);
const PEBBLES = [rock(150, 380, 12, 7, 1), rock(176, 384, 8, 5, 2), rock(246, 382, 13, 7, 3), rock(334, 382, 9, 5, 4)];

const MERMAID: Lesson = {
  id: 'fairy-mermaid-crown', af: 'Meermin met kroon', en: 'Mermaid with a crown', level: 4, size: 400,
  steps: [
    [P(M_FACE)],
    [behind(M_HAIR, [M_CROWN, M_FACE, M_TORSO, M_ARM_LZ, M_ARM_RZ])],
    [behind(M_CROWN, M_PEARLS), ...M_PEARLS.map((d) => P(d))],
    [inside('M130 66 Q180 76 230 66', M_CROWN), P(oval(157, 74, 3.6, 3.6)), P(oval(180, 77.5, 3.6, 3.6)), P(oval(203, 74, 3.6, 3.6))],
    [behind(M_BANG_L, [M_CROWN]), behind(M_BANG_R, [M_CROWN])],
    [P(M_TORSO_OPEN), P(M_ARM_L), P(M_ARM_R)],
    [P(TAIL_OPEN)],
    [P(M_FIN), P(xf(FINL.rays, FIN_AT))],
    [P(EYE_L), P(mirror(EYE_L, MX))],
    [C(162, 141, 7.5), C(198, 141, 7.5), dot(162, 144, 3.8), dot(198, 144, 3.8), C(157, 136, 2), C(193, 136, 2)],
    [P(LASH), P(mirror(LASH, MX)), P(BROW), P(mirror(BROW, MX))],
    [P('M177 156 Q180 159 183 156'), P('M168 164 Q180 169 192 164 Q190 177 180 178 Q170 177 168 164Z'), P('M174 172 Q180 168 186 172')],
    [P(CHEEK_L), P(CHEEK_R), inside('M147 156 L153 162 M151 154 L157 160 M155 153 L160 158', CHEEK_L, [], 0.5), inside('M213 156 L207 162 M209 154 L203 160 M205 153 L200 158', CHEEK_R, [], 0.5)],
    [P(M_BANG_LINES_L), P(mirror(M_BANG_LINES_L, MX))],
    hairStrands(),
    [P(STAR_CLIP), dot(108, 114, 2)],
    [...SHELL_BRA(172).map((d) => P(d)), ...SHELL_BRA(188).map((d) => P(d))],
    [inside(TAIL_BAND, TAIL)],
    [scales(TAIL, box(120, 272, 240, 100), 9, 0.8)],
    [masked(scales(M_FIN, box(280, 190, 110, 100), 5, 0.5), M_FIN)],
    [behind(BOT, [...BLADE_D, SHELL_FLOOR]), P(SHELL_FLOOR)],
    [P(xf('M-7 -3 Q0 4 7 -3 L6 4 Q0 8 -6 4Z', { x: 96, y: 378, s: 1.2 })), P(xf('M0 0 L-8 -31 M0 0 L0 -34 M0 0 L8 -31 M-2 -2 L-15 -22 M2 -2 L15 -22', { x: 96, y: 378, s: 1.2 }), 0.6)],
    [...BLADES_L.flat()],
    [...BLADES_R.flat()],
    [...PEBBLES.map((d) => P(d)), ...starfish(215, 378, 15, 12), ...coral(292, 386, 0.8)],
    [masked(dots(SAND, box(8, 366, 384, 26), 16, 1.3), SAND, [...BLADE_D, SHELL_FLOOR, ...PEBBLES, CORAL_D, STARFISH_D])],
    [...bubble(336, 150, 13), ...bubble(358, 116, 8), ...bubble(340, 88, 5), ...bubble(368, 180, 6), ...bubble(316, 188, 4)],
    [...bubble(36, 158, 12), ...bubble(50, 118, 7), ...bubble(30, 96, 4.5), ...bubble(250, 40, 9), ...bubble(272, 72, 5), ...bubble(60, 40, 6)],
    [...fish(330, 54, 0.9, true), ...fish(18, 214, 0.6)],
    [P(FRAME)],
  ],
};

// ---------- 2. the unicorn ----------
const inFrame = (p: Piece): Piece => ({ ...p, clip: orient(FRAME, 1) });
const stemFlower = (x: number, y: number, r: number, n = 8, rot = 0, drop = 34, lean = 0): Piece[] => {
  const ey = Math.min(y + r + drop, 391);
  return [
    ...flower(x, y, r, n, rot, 0.32),
    P(`M${f(x)} ${f(y + r)} Q${f(x + lean)} ${f((y + r + ey) / 2)} ${f(x + lean * 1.4)} ${f(ey)}`),
    ...leaf(x + lean * 0.7, y + r + drop * 0.55, r * 1.1, lean >= 0 ? -35 : 215, 0.9).slice(0, 1),
  ];
};
const U_HEAD = cr([[108, 98], [134, 108], [146, 134], [142, 160], [124, 178], [92, 182], [62, 184], [44, 168], [46, 146], [66, 120], [86, 104]], true, 0.95);
const U_TORSO = cr([[140, 100], [174, 150], [206, 196], [262, 198], [306, 214], [326, 248], [322, 282], [296, 306], [250, 314], [200, 316], [166, 306], [146, 276], [136, 236], [126, 200], [120, 170]], true, 0.95);
const U_MANE = cr([[120, 94], [158, 84], [192, 104], [206, 136], [198, 164], [218, 190], [214, 222], [190, 208], [174, 184], [160, 150], [138, 114]], true, 0.95);
const U_EAR = 'M128 102 C126 78 142 58 158 66 C162 86 156 104 146 116Z';
const U_HORN = 'M92 112 L100 32 L134 104Z';
const U_FORELOCK = 'M78 104 C60 110 52 130 60 150 C72 142 84 128 90 108Z';
const U_TAIL = cr([[318, 236], [342, 212], [368, 212], [380, 238], [366, 262], [374, 294], [358, 326], [342, 306], [332, 284], [324, 266]], true, 0.95);
const legD = (cx: number): string => `M${cx - 15} 268 C${cx - 15} 300 ${cx - 12} 320 ${cx - 12} 338 Q${cx - 14} 352 ${cx - 5} 352 L${cx + 5} 352 Q${cx + 14} 352 ${cx + 12} 338 C${cx + 12} 320 ${cx + 15} 300 ${cx + 15} 268Z`;
const LEGX = [166, 200, 252, 292];
const U_MFLOWER = circ(176, 124, 10);
const U_EYE = oval(100, 132, 12, 14);
const U_CHEEK = oval(124, 160, 10, 6);
const RB_C: Pt = [320, 250];
const arcPath = (r: number): string => `M${f(RB_C[0] - r)} ${f(RB_C[1])} A${r} ${r} 0 0 1 ${f(RB_C[0] + r)} ${f(RB_C[1])}`;
const U_CLOUD_C = cloudD(350, 176, 0.7);
const U_CLOUD_A = cloudD(52, 84, 0.75);
const U_CLOUD_B = cloudD(240, 70, 0.95, true);
const U_HIDE = [U_HEAD, U_TORSO, U_MANE, U_CLOUD_C, ...LEGX.map(legD)];
const U_GROUND = cr([[8, 338], [80, 330], [160, 340], [240, 334], [320, 342], [392, 332]]);
const sunAt = (x: number, y: number, r: number): Piece[] => {
  const rays: string[] = [];
  for (let k = 0; k < 10; k++) { const a = rad(36 * k + 9); rays.push(`M${f(x + (r + 5) * Math.cos(a))} ${f(y + (r + 5) * Math.sin(a))} L${f(x + (r + 14) * Math.cos(a))} ${f(y + (r + 14) * Math.sin(a))}`); }
  return [C(x, y, r), P(rays.join(' '))];
};

const UNICORN: Lesson = {
  id: 'fairy-unicorn-meadow', af: 'Eenhoring in die blomme-weiveld', en: 'Unicorn in a flower meadow', level: 4, size: 400,
  steps: [
    [hide(U_TORSO, [U_HEAD, U_MANE])],
    [P(U_HEAD)],
    [...LEGX.map((cx) => hide(legD(cx), [U_TORSO]))],
    [...LEGX.map((cx) => inside(`M${cx - 12.6} 340 Q${cx} 345 ${cx + 12.6} 340`, legD(cx)))],
    [hide(U_EAR, [U_HEAD]), hide(U_HORN, [U_HEAD, U_EAR])],
    [hide(U_MANE, [U_HEAD, U_EAR])],
    [hide(U_TAIL, [U_TORSO])],
    [P(U_EYE)],
    [C(100, 134, 9), dot(100, 137, 5), C(95, 128, 2.4), P('M92 120 L86 113 M100 118 L99 110 M108 120 L112 113'), P('M86 111 Q98 102 114 110')],
    [dot(55, 164, 2.4), P('M52 173 Q68 185 90 176'), P(U_CHEEK), inside('M116 164 L122 157 M120 165 L126 158 M124 166 L130 159', U_CHEEK, [], 0.5)],
    [hide(U_FORELOCK, [U_EAR]), P('M70 116 Q66 130 70 142')],
    [withinP(hatch(U_HORN, box(92, 30, 44, 90), 72, 10, 0.8), U_HORN, [U_HEAD])],
    [within('M166 96 Q196 116 186 144 Q180 168 204 194', U_MANE, [U_HEAD, U_EAR, U_MFLOWER], 0.8), within('M148 100 Q176 124 168 152 Q166 174 190 206', U_MANE, [U_HEAD, U_EAR, U_MFLOWER], 0.8), within('M184 92 Q214 122 202 154', U_MANE, [U_HEAD, U_EAR, U_MFLOWER], 0.8), ...flower(176, 124, 10, 5, 0, 0.36)],
    [inside('M326 218 Q350 228 346 252 Q344 274 358 292', U_TAIL, [U_TORSO], 0.8), inside('M338 208 Q370 224 358 254 Q354 280 364 316', U_TAIL, [U_TORSO], 0.8)],
    [P(star(266, 250, 15)), dot(266, 252, 2)],
    [hide(U_GROUND, [...LEGX.map(legD), bushD(24, 344, 1.3)])],
    [...bush(24, 344, 1.3)],
    [hide(cr([[-10, 300], [40, 270], [96, 262], [132, 276], [172, 302]]), [...U_HIDE, bushD(24, 344, 1.3)]), hide(cr([[300, 318], [350, 292], [410, 298]]), [...U_HIDE, U_TAIL])],
    [...[150, 134, 118, 102].map((r) => inFrame(hide(arcPath(r), U_HIDE)))],
    [P(U_CLOUD_A), P(U_CLOUD_B), P(U_CLOUD_C)],
    [...sunAt(352, 48, 16)],
    [...stemFlower(30, 362, 13, 8, 10, 22), ...stemFlower(78, 372, 10, 6, 0, 18, 3)],
    [...stemFlower(122, 372, 9, 5, 20, 18, -3), ...stemFlower(214, 372, 14, 8, 0, 22, 4)],
    [...stemFlower(270, 368, 10, 6, 15, 22, -4), ...stemFlower(330, 372, 13, 8, 5, 22, 3), ...stemFlower(368, 364, 9, 5, 0, 20, -3)],
    [tuft(54, 372), tuft(100, 380, 1.1, true), tuft(166, 372), tuft(190, 384), tuft(240, 384, 1, true), tuft(300, 382), tuft(352, 386, 1, true)],
    [P(sparkle(24, 140, 8)), P(sparkle(160, 44, 9)), P(sparkle(196, 22, 6)), P(sparkle(300, 70, 7)), P(sparkle(14, 232, 6))],
    [P(FRAME)],
  ],
};

// ---------- 3. the fairy on the mushroom house ----------
const TULIP = 'M-10 0 C-14 -12 -12 -24 -9 -30 L-3 -20 L0 -32 L3 -20 L9 -30 C12 -24 14 -12 10 0 Q0 6 -10 0Z';
/** A tulip on a stem: the flower's bottom is at (x, y), the stem goes down by len. */
const tulip = (x: number, y: number, s: number, len = 40): Piece[] => [P(xf(TULIP, { x, y, s })), P(xf('M-3 -20 Q-3 -8 -4 2 M3 -20 Q3 -8 4 2', { x, y, s }), 0.6), P(`M${f(x)} ${f(y + 5 * s)} Q${f(x + 3)} ${f(y + len / 2)} ${f(x)} ${f(y + len)}`), ...leaf(x, y + len * 0.7, 20 * s, -30, 0.8).slice(0, 1)];
/** A little toadstool, its foot on (x, y), width about 32 * s. */
const toadCap = (x: number, y: number, s: number): string => xf('M-17 0 C-18 -20 18 -20 17 0 Q0 7 -17 0Z', { x, y: y - 16 * s, s });
const toadstool = (x: number, y: number, s: number): Piece[] => [
  P(xf('M-6 2.6 L-7 16 Q0 20 7 16 L6 2.6', { x, y: y - 16 * s, s })),
  P(toadCap(x, y, s)),
  { d: xf(ellipsePath(-6, -9, 2.6, 2.2), { x, y: y - 16 * s, s }) },
  { d: xf(ellipsePath(5, -11, 3, 2.4), { x, y: y - 16 * s, s }) },
];
const firefly = (x: number, y: number, r: number): Piece[] => [P(sparkle(x, y, r)), dot(x, y, 2)];
const BFLY_W = 'M0 0 C-4 -12 -20 -18 -24 -8 C-26 0 -10 4 0 0Z M0 0 C-8 6 -16 16 -9 20 C-3 22 1 10 0 0Z';
const butterfly = (x: number, y: number, s: number, r = 0): Piece[] => [
  P(xf(BFLY_W, { x, y, s, r })), P(xf(BFLY_W, { x, y, s, r, m: true })), P(xf('M0 -4 Q0 8 0 16 M0 -4 Q-4 -12 -8 -14 M0 -4 Q4 -12 8 -14', { x, y, s, r }), 0.8),
];

const F_CAP = 'M56 240 C56 150 128 108 200 108 C272 108 344 150 344 240 Q200 276 56 240Z';
const F_STEM = 'M140 236 C148 280 140 322 126 352 L126 366 L274 366 L274 352 C260 322 252 280 260 236Z';
const F_GROUND = cr([[8, 358], [80, 350], [160, 356], [240, 352], [320, 358], [392, 348]]);
const F_GFILL = F_GROUND + ' L392 392 L8 392Z';
const F_DOOR = 'M180 366 V306 Q180 276 200 276 Q220 276 220 306 V366';
const F_DOORZ = 'M180 352 V306 Q180 276 200 276 Q220 276 220 306 V352Z';
const F_WIN_L = circ(158, 304, 11);
const F_WIN_R = circ(242, 304, 11);
// the fairy
const FX = 200;
const FH = oval(FX, 52, 23, 24);
const F_HAIR = cr([[176, 56], [171, 38], [186, 25], [214, 25], [229, 38], [224, 56], [230, 78], [218, 84], [212, 68], [188, 68], [182, 84], [170, 78]], true, 0.9);
const F_BUN = circ(FX, 25, 9);
const F_BANGS = 'M177 52 Q178 32 200 30 Q222 32 223 52 Q214 42 208 48 Q200 40 192 48 Q186 42 177 52Z';
const F_SKIRT = 'M190 98 C176 106 164 118 156 130 Q167 140 178 130 Q189 140 200 130 Q211 140 222 130 Q233 140 244 130 C236 118 224 106 210 98Z';
const F_BODICE = 'M188 78 Q200 84 212 78 L212 90 Q208 98 210 99 L190 99 Q192 98 188 90Z';
const F_WING_RU = cr([[212, 92], [246, 72], [276, 66], [284, 90], [268, 112], [238, 122], [214, 112]], true, 0.9);
const F_WING_RL = cr([[210, 108], [238, 120], [252, 142], [236, 158], [216, 140]], true, 0.9);
const F_WING_LU = mirror(F_WING_RU, FX);
const F_WING_LL = mirror(F_WING_RL, FX);
const F_ARM_R = capsule(210, 84, 238, 62, 5, 4);
const F_ARM_L = capsule(190, 84, 182, 112, 5, 4);
const F_LEG_L = capsule(190, 128, 184, 152, 5, 4.5);
const F_LEG_R = capsule(210, 128, 216, 152, 5, 4.5);
const F_SHOE_L = oval(179, 158, 9, 5, 15);
const F_SHOE_R = oval(221, 158, 9, 5, -15);
const F_FRONT = [F_HAIR, FH, F_SKIRT, F_BODICE, F_ARM_R, F_ARM_L, F_LEG_L, F_LEG_R, F_SHOE_L, F_SHOE_R, F_BUN];
const F_CHIM = 'M92 158 V120 H118 V150Z';
const F_SPOTS = [oval(120, 192, 13, 9, -10), oval(176, 214, 9, 6), oval(264, 164, 12, 9, 20), oval(300, 208, 10, 7), oval(228, 206, 8, 6), oval(86, 226, 6, 4), oval(322, 176, 8, 6, 30), oval(140, 150, 7, 5, -30)];
const CAP_BAND = 'M62 232 Q200 262 338 232';

const FAIRY: Lesson = {
  id: 'fairy-mushroom-house', af: 'Fee op haar sampioenhuis', en: 'Fairy on her mushroom house', level: 4, size: 400,
  steps: [
    [hide(F_CAP, [...F_FRONT, F_CHIM])],
    [hide(F_STEM, [F_CAP, F_GFILL])],
    [P(FH), P(F_SKIRT)],
    [hide(F_HAIR, [FH, F_SKIRT]), P(F_BUN)],
    [P(F_BODICE), hide(F_ARM_R, [F_BODICE]), hide(F_ARM_L, [F_BODICE, F_SKIRT])],
    [hide(F_LEG_L, [F_SKIRT]), hide(F_LEG_R, [F_SKIRT]), P(F_SHOE_L), P(F_SHOE_R)],
    [hide(F_WING_RU, [FH, F_BODICE, F_ARM_R, F_SKIRT, F_HAIR]), hide(F_WING_RL, [F_SKIRT, F_LEG_R, F_SHOE_R]), hide(F_WING_LU, [FH, F_BODICE, F_ARM_L, F_SKIRT, F_HAIR]), hide(F_WING_LL, [F_SKIRT, F_LEG_L, F_SHOE_L])],
    [P(oval(191, 55, 4.5, 6)), P(oval(209, 55, 4.5, 6)), dot(191, 57, 2.6), dot(209, 57, 2.6), C(190, 53, 1.3), C(208, 53, 1.3)],
    [P('M194 68 Q200 73 206 68'), dot(200, 62, 1.1), P(oval(184, 64, 5, 3.4)), P(oval(216, 64, 5, 3.4))],
    [hide(F_BANGS, [F_BUN])],
    [...flower(214, 34, 7, 5, 10, 0.34)],
    [P(xf(ellipsePath(0, 0, 8, 3.4), { x: 244, y: 60 })), P('M246 57 L264 36', 1)],
    [P(star(268, 28, 12)), dot(268, 29, 2)],
    [P('M176 112 Q176 124 186 128 M224 112 Q224 124 214 128', 0.6)],
    [within('M184 106 Q181 118 178 130 M200 100 V131 M216 106 Q219 118 222 130', F_SKIRT, [], 0.6)],
    [withinP(hatch(F_WING_RU, box(210, 60, 80, 70), 35, 9, 0.5), F_WING_RU, [FH, F_BODICE, F_ARM_R, F_SKIRT, F_HAIR]), withinP(hatch(F_WING_LU, box(110, 60, 80, 70), -35, 9, 0.5), F_WING_LU, [FH, F_BODICE, F_ARM_L, F_SKIRT, F_HAIR])],
    [inside(CAP_BAND, F_CAP, [], 1), ...F_SPOTS.map((d) => P(d))],
    [...F_SPOTS.slice(0, 4).map((d) => inside(hatch(d, box(60, 120, 280, 120), 45, 6, 0.5).d, d, [], 0.5))],
    [P(Array.from({ length: 29 }, (_, k) => { const x = 70 + k * 9.4; const tb = (x - 62) / 276; const tc = (x - 56) / 288; return `M${f(x)} ${f(232 + 60 * tb * (1 - tb))} L${f(x)} ${f(240 + 72 * tc * (1 - tc) + 0.5)}`; }).join(' '), 0.6)],
    [P(F_CHIM), P('M92 134 H118 M92 146 H118 M102 120 V134 M110 134 V146 M100 146 V156', 0.7), ...[0, 1, 2].map((k) => P(circ(106 - k * 10, 104 - k * 17, 5 + k * 2)))],
    [hide(F_DOOR, [F_GFILL]), within('M190 280 V366 M200 276 V366 M210 280 V366', F_DOORZ, [F_GFILL], 0.6), dot(212, 322, 2.5)],
    [P(F_WIN_L), P(F_WIN_R), P(circ(158, 304, 7)), P(circ(242, 304, 7)), P('M147 304 H169 M158 293 V315 M231 304 H253 M242 293 V315', 0.7)],
    [P('M146 268 Q200 284 254 268'), withinP(hatch(F_STEM, box(120, 240, 160, 130), 88, 14, 0.5), F_STEM, [F_CAP, F_GFILL, F_DOORZ, F_WIN_L, F_WIN_R])],
    [hide(cr([[-10, 300], [40, 282], [100, 290], [150, 318]]), [F_STEM, bushD(14, 302, 0.95)]), hide(cr([[250, 320], [300, 290], [360, 280], [410, 296]]), [F_STEM, bushD(352, 300, 0.95)]), ...bush(14, 302, 0.95), ...bush(352, 300, 0.95)],
    [P(F_GROUND), ...tulip(68, 326, 1.1, 30), ...tulip(332, 324, 1.1, 32)],
    [...stemFlower(36, 318, 13, 8, 0, 28, 3), ...stemFlower(98, 336, 9, 6, 10, 14, -3), ...stemFlower(364, 316, 13, 8, 10, 28, -3), ...stemFlower(300, 336, 9, 6, 0, 14, 3)],
    [...toadstool(100, 380, 1.0), ...toadstool(300, 384, 1.2), ...toadstool(342, 372, 0.8)],
    [...firefly(60, 140, 9), ...firefly(330, 120, 8), ...firefly(100, 250, 7), ...firefly(300, 276, 8), ...firefly(40, 210, 6), ...firefly(350, 220, 6)],
    [P(xf('M70 36 A26 26 0 1 0 82 84 A20 20 0 1 1 70 36Z', { x: 100, y: 8, s: 0.6 })), P(star(120, 28, 7)), P(star(30, 120, 6)), P(star(340, 54, 7)), P(sparkle(30, 260, 7))],
    [...leafFan(8, 8, [25, 50, 75], [60, 52, 44]).map(inFrame), ...leafFan(392, 8, [155, 130, 105], [62, 54, 46]).map(inFrame)],
    [...butterfly(36, 176, 0.9, -15), ...butterfly(348, 168, 0.9, 12)],
    [tuft(10, 372), tuft(150, 378, 1.1), tuft(206, 372), tuft(250, 378, 1, true), tuft(380, 380), tuft(66, 376, 1, true)],
    [P(FRAME)],
  ],
};

// ---------- 4. the princess castle ----------
/** An arched window (or door): left x, top y, width w, height h. */
const arch = (x: number, y: number, w: number, h: number, open = false): string => `M${f(x)} ${f(y + h)} V${f(y + w / 2)} A${f(w / 2)} ${f(w / 2)} 0 0 1 ${f(x + w)} ${f(y + w / 2)} V${f(y + h)}${open ? '' : 'Z'}`;
const rectD = (x0: number, y0: number, x1: number, y1: number): string => `M${f(x0)} ${f(y0)} H${f(x1)} V${f(y1)} H${f(x0)}Z`;
const pennant = (x: number, y: number, len: number, up = true): Piece[] => [P(`M${f(x)} ${f(y)} V${f(y - 28)}`), P(`M${f(x)} ${f(y - 28)} Q${f(x + len * 0.5)} ${f(y - 34)} ${f(x + len)} ${f(y - 24)} Q${f(x + len * 0.5)} ${f(y - 22)} ${f(x)} ${f(y - 16)}Z`)].slice(0, up ? 2 : 1);
const KS = 0.85;
const CK: Place = { x: 200 * (1 - KS), y: 262 - 300 * KS, s: KS };
const S = (d: string): string => xf(d, CK);
const ck = (p: Piece): Piece => ({ ...p, d: xf(p.d, CK), ...(p.clip ? { clip: xf(p.clip, CK) } : {}) });
const LT = 'M90 300 V140 H140 V300'; const LT_Z = rectD(90, 140, 140, 300);
const RT = mirror(LT); const RT_Z = rectD(260, 140, 310, 300);
const CT = 'M172 300 V108 H228 V300'; const CT_Z = rectD(172, 108, 228, 300);
const KEEP_TOP = 'M140 178 H152 V190 H164 V178 H176 V190 H188 V178 H200 V190 H212 V178 H224 V190 H236 V178 H248 V190 H260';
const KEEP_Z = KEEP_TOP + ' V300 H140Z';
const ROOF_L = 'M140 140 H148 L115 76 L82 140 H90'; const ROOF_LZ = 'M82 140 L115 76 L148 140Z';
const ROOF_R = mirror(ROOF_L); const ROOF_RZ = mirror(ROOF_LZ);
const ROOF_C = 'M228 108 H236 L200 46 L164 108 H172'; const ROOF_CZ = 'M164 108 L200 46 L236 108Z';
const GATE = 'M184 300 V268 A16 16 0 0 1 216 268 V300'; const GATE_Z = GATE + 'Z';
const WIN_LT = arch(103, 168, 24, 40); const WIN_RT = mirror(WIN_LT);
const WIN_KL = arch(146, 218, 20, 34); const WIN_KR = mirror(WIN_KL);
const WIN_C = circ(200, 150, 13);
const MOAT_BOT = cr([[8, 298], [100, 302], [200, 298], [300, 302], [392, 298]]);
const MOAT_Z = 'M8 262 H392 V298 ' + crc([[392, 298], [300, 302], [200, 298], [100, 302], [8, 298]]) + 'Z';
const BRIDGE = 'M186 262 L172 306 H228 L214 262Z';
// the dragon
const D_BODY = oval(338, 346, 34, 34);
const D_HEAD = cr([[302, 312], [322, 320], [330, 338], [320, 356], [300, 362], [278, 358], [268, 344], [270, 326], [284, 314]], true, 0.95);
const D_WING = cr([[352, 334], [362, 314], [376, 306], [388, 310], [380, 320], [388, 330], [376, 334], [382, 346], [362, 348]], true, 0.9);
const D_TAIL = cr([[366, 372], [384, 372], [389, 356], [383, 342], [374, 348], [380, 360], [368, 362]], true, 0.9);
const D_BELLY = oval(348, 360, 15, 18);
const D_FOOT_L = oval(318, 380, 13, 6);
const D_FOOT_R = oval(356, 380, 13, 6);
const D_HORN_L = 'M284 318 L280 304 L294 314Z';
const D_HORN_R = 'M310 316 L320 302 L321 320Z';
const D_FRONT = [D_HEAD, D_FOOT_L, D_FOOT_R];
const C_TREE_C = puff(44, 214, 26, 9);
const C_TREE_TRUNK = 'M38 262 L40 238 M50 262 L48 238';

const CASTLE: Lesson = {
  id: 'fairy-princess-castle', af: 'Prinsessekasteel met draak', en: 'Princess castle with a friendly dragon', level: 4, size: 400,
  steps: [
    [ck(P(CT)), ck(P(ROOF_C))],
    [ck(P(LT)), ck(P(RT)), ck(P(ROOF_L)), ck(P(ROOF_R))],
    [ck(hide(KEEP_TOP, [CT_Z]))],
    [P('M8 262 H186 M214 262 H392', 1)],
    [ck(P(GATE)), ck(P('M184 268 H216', 0.7)), ck(within('M192 268 V300 M200 268 V300 M208 268 V300', GATE_Z, [], 0.6))],
    [ck(P(WIN_LT)), ck(P(WIN_RT)), ck(P(WIN_KL)), ck(P(WIN_KR)), ck(P(WIN_C))],
    [ck(P('M103 188 H127 M115 168 V208', 0.7)), ck(P('M277 188 H301 M289 168 V208', 0.7)), ck(P('M200 137 V163 M187 150 H213', 0.7)), ck(P('M146 235 H166 M234 235 H254', 0.7))],
    [...pennant(115, 76, 30), ...pennant(285, 76, 30), ...pennant(200, 46, 32)].map(ck),
    [ck(withP(bricks(LT_Z, box(90, 140, 50, 160), 25, 12, 0.5), LT_Z, [WIN_LT])), ck(withP(bricks(RT_Z, box(260, 140, 50, 160), 25, 12, 0.5), RT_Z, [WIN_RT]))],
    [ck(withP(bricks(KEEP_Z, box(140, 178, 120, 122), 25, 12, 0.5), KEEP_Z, [CT_Z, WIN_KL, WIN_KR])), ck(withP(bricks(CT_Z, box(172, 108, 56, 192), 22, 12, 0.5), CT_Z, [WIN_C, GATE_Z]))],
    [ck(shingles(ROOF_LZ, box(82, 76, 66, 64), 14, 11, 0.5)), ck(shingles(ROOF_RZ, box(252, 76, 66, 64), 14, 11, 0.5)), ck(shingles(ROOF_CZ, box(164, 46, 72, 62), 14, 11, 0.5))],
    [hide(MOAT_BOT, [BRIDGE])],
    [P(BRIDGE), P('M182 274 H218 M179 286 H221 M175 298 H225', 0.7)],
    [waves(MOAT_Z, box(8, 268, 384, 32), 9, 6, 0.6)],
    [hide(D_BODY, D_FRONT)],
    [P(D_HEAD)],
    [hide(D_WING, [D_BODY]), hide(D_TAIL, [D_BODY])],
    [hide(D_HORN_L, [D_HEAD]), hide(D_HORN_R, [D_HEAD])],
    [P(oval(288, 334, 6, 7)), P(oval(310, 332, 6, 7)), dot(288, 336, 3), dot(310, 334, 3), C(286, 332, 1.4), C(308, 330, 1.4)],
    [dot(272, 346, 1.8), dot(278, 350, 1.8), P('M282 349 Q296 359 312 347'), P(oval(320, 346, 5, 3.4))],
    [P(D_BELLY), P(D_FOOT_L), P(D_FOOT_R)],
    [within('M330 352 Q348 358 366 352 M330 362 Q348 368 366 362 M330 372 Q348 378 366 372', D_BELLY, [], 0.7)],
    [withinP(dots(D_BODY, box(304, 312, 70, 70), 12, 1.3), D_BODY, [D_BELLY, D_HEAD, D_FOOT_L, D_FOOT_R])],
    [within('M358 336 L368 316 M366 342 L380 322 M370 346 L388 334', D_WING, [D_BODY], 0.7)],
    [P('M312 381 V386 M318 382 V388 M324 381 V386 M350 381 V386 M356 382 V388 M362 381 V386')],
    [hide(cr([[-10, 232], [40, 218], [96, 226], [136, 256]]), [S(LT_Z), C_TREE_C]), hide(cr([[264, 256], [304, 232], [352, 226], [410, 238]]), [S(RT_Z)])],
    [P(C_TREE_C), P(C_TREE_TRUNK), withP(dots(C_TREE_C, box(20, 190, 48, 48), 11, 1.3), C_TREE_C), P(puff(352, 236, 18, 8)), P('M348 262 L349 252 M356 262 L355 252'), ...bush(300, 262, 0.7), ...butterfly(142, 292, 0.9, 10)],
    [...cloud(70, 90, 0.6), ...cloud(330, 70, 0.8, true)],
    [...sunAt(40, 40, 14)],
    [P('M150 40 Q156 32 162 40 Q168 32 174 40', 0.9), P('M236 30 Q242 22 248 30 Q254 22 260 30', 0.9)],
    [P('M172 306 Q164 350 150 392 M228 306 Q236 350 250 392'), tuft(100, 372), tuft(170, 384, 1, true), tuft(250, 372), tuft(20, 392)],
    [...stemFlower(36, 340, 12, 8, 0, 24, 3), ...stemFlower(78, 356, 10, 6, 8, 20, -3), ...stemFlower(116, 332, 9, 5, 0, 22, 2), ...stemFlower(30, 372, 8, 5, 0, 12, 2)],
    [P(FRAME)],
  ],
};

// ---------- 5. the wizard tower ----------
const W_CLIFF = 'M8 332 C30 314 60 298 100 293 L270 293 C300 297 320 316 350 320 C368 323 382 330 392 338';
const W_CLIFF_Z = W_CLIFF + ' L392 392 L8 392Z';
const W_TOWER = 'M130 293 L146 132 H214 L230 293';
const W_TOWER_Z = 'M130 293 L146 132 H214 L230 293Z';
const W_BRIM = 'M108 136 Q180 118 252 136 Q180 152 108 136Z';
const W_CONE = 'M142 130 C152 92 174 54 198 22 C206 62 214 100 220 130Z';
const W_BALC = rectD(118, 202, 242, 210);
const W_RAIL = rectD(126, 182, 234, 202);
const W_WIN_R = circ(180, 158, 12);
const W_WIN_L = arch(146, 238, 14, 26); const W_WIN_R2 = mirror(W_WIN_L, 180);
const W_DOOR = arch(166, 252, 28, 41);
const W_HOLES = [W_BALC, W_RAIL, W_WIN_R, W_WIN_L, W_WIN_R2, W_DOOR + 'Z'];
// the owl
const O_BODY = cr([[300, 204], [334, 220], [346, 252], [340, 282], [300, 293], [260, 282], [254, 252], [266, 220]], true, 0.95);
const O_BRIM = oval(300, 212, 28, 7);
const O_HAT = 'M284 210 C290 196 296 184 306 172 C310 186 314 200 316 210Z';
const O_WING_L = 'M262 236 Q244 262 256 288 Q272 272 274 244Z';
const O_WING_R = mirror(O_WING_L, 300);
const O_BELLY = oval(300, 268, 22, 22);
const O_EYE_L = circ(286, 236, 14); const O_EYE_R = circ(314, 236, 14);
const MOON = 'M344 52 A46 46 0 1 0 344 144 A60 60 0 0 1 344 52Z';
const BAT_W = 'M0 0 C-6 -10 -18 -12 -26 -6 Q-22 -2 -20 4 Q-14 0 -10 6 Q-6 2 0 6Z';
const bat = (x: number, y: number, s: number, r = 0): Piece[] => [P(xf(BAT_W, { x, y, s, r })), P(xf(BAT_W, { x, y, s, r, m: true })), P(xf(ellipsePath(0, 0, 4, 6), { x, y: y + 2 * s, s, r }))];
const comet = (x: number, y: number): Piece[] => [P(star(x, y, 13)), P(`M${f(x - 14)} ${f(y - 8)} Q${f(x - 46)} ${f(y - 22)} ${f(x - 80)} ${f(y - 24)} M${f(x - 12)} ${f(y + 1)} Q${f(x - 44)} ${f(y - 6)} ${f(x - 74)} ${f(y - 4)} M${f(x - 10)} ${f(y + 10)} Q${f(x - 34)} ${f(y + 8)} ${f(x - 58)} ${f(y + 14)}`, 0.8)];

const WIZARD: Lesson = {
  id: 'fairy-wizard-tower', af: 'Towenaarstoring op die rots', en: 'Wizard tower on the cliff', level: 4, size: 400,
  steps: [
    [P(W_CLIFF)],
    [hide(W_TOWER, [W_BRIM, W_BALC])],
    [P(W_BRIM)],
    [hide(W_CONE, [W_BRIM])],
    [P(W_BALC), P(W_RAIL), P('M144 202 V182 M162 202 V182 M180 202 V182 M198 202 V182 M216 202 V182', 0.8)],
    [P(W_WIN_R), P(W_WIN_L), P(W_WIN_R2), P(W_DOOR)],
    [P('M168 158 H192 M180 146 V170 M146 251 H160 M146 238 V264 M200 251 H214 M207 238 V264', 0.7), within('M174 262 V293 M180 258 V293 M186 262 V293', W_DOOR + 'Z', [], 0.6), dot(188, 276, 2)],
    [hide(O_BODY, [O_BRIM, O_WING_L, O_WING_R])],
    [P(O_EYE_L), P(O_EYE_R), C(286, 236, 8.5), C(314, 236, 8.5), dot(286, 238, 4.4), dot(314, 238, 4.4), C(282, 232, 2), C(310, 232, 2)],
    [P('M294 250 L300 262 L306 250 Q300 246 294 250Z')],
    [P(O_WING_L), P(O_WING_R), P(O_BELLY)],
    [P(O_BRIM), hide(O_HAT, [O_BRIM]), P('M287 205 Q300 211 313 205', 0.9)],
    [P('M284 292 V298 M290 293 V299 M296 293 V298 M304 293 V298 M310 293 V299 M316 293 V298')],
    [withP(feathers(O_BELLY, box(276, 248, 48, 44), 9, 0.6), O_BELLY), withP(hatch(O_WING_L, box(244, 230, 36, 64), 70, 6, 0.5), O_WING_L), withP(hatch(O_WING_R, box(320, 230, 36, 64), 110, 6, 0.5), O_WING_R)],
    [withP(bricks(W_TOWER_Z, box(124, 132, 112, 162), 18, 9, 0.5), W_TOWER_Z, [W_BRIM, ...W_HOLES])],
    [within('M148 120 Q180 128 214 120', W_CONE, [W_BRIM], 0.8), P(star(176, 92, 7)), P(star(192, 64, 6)), P(sparkle(188, 108, 5))],
    [withP(stoneWall(W_CLIFF_Z, box(8, 300, 384, 80), 22, 44, 3), W_CLIFF_Z, [])],
    [P(MOON), P(circ(315, 76, 5.5)), P(circ(315, 120, 5)), P(circ(310, 98, 4))],
    [P(star(40, 40, 11)), P(star(110, 30, 8)), P(star(250, 50, 9)), P(star(30, 160, 8)), P(star(240, 150, 7)), P(star(64, 220, 7))],
    [P(sparkle(80, 90, 8)), P(sparkle(270, 110, 7)), P(sparkle(96, 236, 6)), P(sparkle(30, 100, 5)), P(sparkle(380, 170, 7)), P(sparkle(246, 20, 5))],
    [...comet(120, 70).slice(0, 2)],
    [...bat(60, 190, 0.9, -10), ...bat(340, 190, 0.7, 12)],
    [...cloud(60, 140, 0.55), ...cloud(330, 176, 0.5, true)],
    [P(xf('M-16 -19.2 C-27 -18 -27 -2 -14 0 H14 C27 -2 27 -18 16 -19.2', { x: 86, y: 293, s: 1.1 })), P(xf(ellipsePath(0, -21, 18, 4.5), { x: 86, y: 293, s: 1.1 })), P(xf('M-14 0 L-18 7 M14 0 L18 7', { x: 86, y: 293, s: 1.1 })), P(circ(78, 262, 5)), P(circ(90, 254, 7)), P(circ(98, 270, 4)), tuft(40, 330)],
    [ tuft(110, 292, 1, true), tuft(250, 292), tuft(376, 336), tuft(200, 292, 0.8)],
    [...bush(14, 302, 0.9), ...bush(262, 294, 0.6, true)],
    [P(FRAME)],
  ],
};

// ---------- 6. the knight and the dragon, in front of the mountain castle ----------
const PINE = 'M0 -34 L-10 -18 H-5 L-14 -4 H-6 L-18 10 H-3 V16 H3 V10 H18 L6 -4 H14 L5 -18 H10Z';
const pineD = (x: number, y: number, s: number): string => xf(PINE, { x, y, s });
// knight
const K_HELM = oval(112, 196, 42, 46);
const K_RIM = oval(112, 208, 31, 28);
const K_FACE = oval(112, 210, 24, 21);
const K_PLUME = 'M108 154 C90 128 112 96 154 90 C152 116 142 140 124 154Z';
const K_BODY = 'M80 240 H144 L152 316 H72Z';
const K_PAUL_L = oval(76, 252, 17, 12, -25); const K_PAUL_R = oval(148, 252, 17, 12, 25);
const K_ARM_R = capsule(148, 254, 190, 280, 9, 8);
const K_HAND = circ(195, 282, 10);
const K_ARM_L = capsule(78, 254, 58, 298, 9, 8);
const K_SHIELD = 'M28 268 H72 V304 Q72 334 50 344 Q28 334 28 304Z';
const K_LEG_L = capsule(94, 314, 94, 346, 12, 11); const K_LEG_R = capsule(130, 314, 130, 346, 12, 11);
const K_BOOT_L = oval(90, 357, 20, 10); const K_BOOT_R = oval(136, 357, 20, 10);
const K_ALL = [K_HELM, K_PLUME, K_BODY, K_PAUL_L, K_PAUL_R, K_ARM_R, K_HAND, K_ARM_L, K_SHIELD, K_LEG_L, K_LEG_R, K_BOOT_L, K_BOOT_R];
// dragon
const G_BODY = oval(308, 300, 60, 66);
const G_HEAD = cr([[292, 146], [326, 156], [344, 188], [332, 222], [298, 238], [262, 228], [246, 198], [252, 166]], true, 0.95);
const G_WING = cr([[350, 262], [366, 218], [378, 176], [388, 128], [374, 140], [362, 124], [354, 150], [340, 140], [334, 178], [330, 224]], true, 0.9);
const G_TAIL = cr([[362, 322], [384, 316], [390, 294], [382, 280], [372, 288], [378, 302], [366, 306]], true, 0.9);
const G_ARM = capsule(262, 282, 216, 284, 11, 8);
const G_HAND = circ(210, 284, 11);
const G_FOOT_L = oval(286, 366, 22, 10); const G_FOOT_R = oval(336, 366, 22, 10);
const G_HORN_L = 'M274 156 C266 134 262 124 256 112 C268 118 288 134 290 154Z';
const G_HORN_R = 'M310 152 C316 130 322 122 332 112 C334 124 330 142 328 158Z';
const G_BELLY = oval(304, 302, 34, 52);
const G_EYE_L = oval(278, 184, 11, 13); const G_EYE_R = oval(314, 182, 11, 13);
const G_ALL = [G_BODY, G_HEAD, G_WING, G_TAIL, G_ARM, G_HAND, G_FOOT_L, G_FOOT_R, G_HORN_L, G_HORN_R];
const ALL_FRONT = [...K_ALL, ...G_ALL];
// the land
const HILL_F = cr([[8, 340], [60, 328], [120, 336], [200, 346], [280, 338], [340, 330], [392, 338]]);
const HILL_FZ = HILL_F + ' L392 392 L8 392Z';
const MT_L: Pt[] = [[8, 320], [30, 300], [66, 262], [98, 220], [132, 184], [160, 152], [170, 144]];
const MT_R: Pt[] = [[240, 144], [252, 152], [280, 184], [314, 220], [346, 262], [382, 300], [392, 320]];
const MT = `${cr(MT_L)} L${MT_R[0][0]} ${MT_R[0][1]} ${crc(MT_R)}`;
const MT_Z = MT + ' L392 392 L8 392Z';
const CKP: Place = { x: 205 - 200 * 0.4, y: 144 - 300 * 0.4, s: 0.4 };
const cs = (d: string): string => xf(d, CKP);
const csp = (p: Piece): Piece => ({ ...p, d: cs(p.d), ...(p.clip ? { clip: cs(p.clip) } : {}) });
const PATH_SPINE: Pt[] = [[205, 146], [196, 176], [222, 206], [190, 238], [218, 272], [196, 310], [204, 354]];
const [PA, PB] = sides(PATH_SPINE, [5, 7, 9, 11, 13, 16, 22]);
const PATH_Z = `M${f(PA[0][0])} ${f(PA[0][1])} ${crc(PA)} L${f(PB[6][0])} ${f(PB[6][1])} ${crc(PB.slice().reverse())}Z`;
const PINES = [pineD(174, 202, 0.7), pineD(166, 176, 0.5), pineD(158, 230, 0.6)];
const FAR_L = 'M8 236 L34 176 L96 300';
const FAR_R = 'M300 300 L366 160 L392 217';
const CASTLE6 = [LT_Z, RT_Z, CT_Z, KEEP_Z, ROOF_LZ, ROOF_RZ, ROOF_CZ].map(cs);

const KNIGHT: Lesson = {
  id: 'fairy-knight-dragon-friends', af: 'Ridder en draak is vriende', en: 'The knight and the dragon are friends', level: 4, size: 400,
  steps: [
    [hide(K_BODY, [K_HELM, K_PAUL_L, K_PAUL_R])],
    [P(K_HELM), P(K_RIM), P(K_FACE)],
    [hide(G_BODY, [G_HEAD, G_ARM, G_FOOT_L, G_FOOT_R])],
    [P(G_HEAD)],
    [hide(K_ARM_L, [K_PAUL_L, K_SHIELD]), hide(K_ARM_R, [K_PAUL_R, K_HAND]), P(K_PAUL_L), P(K_PAUL_R)],
    [hide(K_HAND, [G_HAND]), hide(G_ARM, [G_HAND, G_BODY]), P(G_HAND)],
    [hide(K_LEG_L, [K_BODY, K_BOOT_L]), hide(K_LEG_R, [K_BODY, K_BOOT_R]), P(K_BOOT_L), P(K_BOOT_R)],
    [P(G_FOOT_L), P(G_FOOT_R)],
    [P(K_SHIELD)],
    [...crosshatch(K_ARM_R, box(140, 250, 60, 40), 5, 0.4).map((p) => withinP(p, K_ARM_R, [K_PAUL_R, K_HAND])), ...crosshatch(K_LEG_L, box(80, 310, 28, 40), 5, 0.4).map((p) => withinP(p, K_LEG_L, [K_BODY, K_BOOT_L])), ...crosshatch(K_LEG_R, box(116, 310, 28, 40), 5, 0.4).map((p) => withinP(p, K_LEG_R, [K_BODY, K_BOOT_R]))],
    [hide(K_PLUME, [K_HELM]), within('M110 152 C100 130 118 104 146 98 M112 156 C104 140 122 120 140 112', K_PLUME, [K_HELM], 0.6)],
    [hide(G_HORN_L, [G_HEAD]), hide(G_HORN_R, [G_HEAD])],
    [hide(G_WING, [G_BODY, G_HEAD]), hide(G_TAIL, [G_BODY])],
    [P(oval(100, 208, 5, 6)), P(oval(124, 208, 5, 6)), dot(100, 210, 2.6), dot(124, 210, 2.6), P('M102 222 Q112 230 122 222'), P(oval(92, 220, 5, 3)), P(oval(132, 220, 5, 3))],
    [P(G_EYE_L), P(G_EYE_R), C(278, 186, 7), C(314, 184, 7), dot(278, 188, 3.8), dot(314, 186, 3.8), C(275, 182, 1.8), C(311, 180, 1.8)],
    [P('M264 168 Q277 158 291 166'), P('M301 164 Q315 156 329 166'), dot(255, 206, 2), dot(263, 210, 2), P('M262 216 Q290 234 326 214'), P('M276 224 L280 232 L285 226Z'), P(oval(330, 204, 7, 4.5))],
    [...[0, 1, 2, 3, 4].map((k) => within(`M${268 + k * 2} ${262 + k * 12} Q304 ${270 + k * 12} ${342 - k * 2} ${262 + k * 12}`, G_BELLY, [], 0.7)), P(G_BELLY)],
    [P('M200 276 L192 272 M199 284 L191 284 M200 292 L192 296', 0.9)],
    [P(star(112, 272, 15)), dot(112, 274, 2), within('M72 296 H152 M72 306 H152', K_BODY, [], 1), P(rectD(105, 294, 119, 308))],
    [P('M112 150 V181'), ...[0, 1, 2, 3, 4, 5].map((k) => dot(112 + 36 * Math.cos(rad(205 + k * 26)), 208 + 34 * Math.sin(rad(205 + k * 26)), 1.5))],
    [P('M28 300 H72 M50 268 V344'), P(star(39, 284, 6)), P(heart(61, 284, 6)), P(heart(39, 318, 6)), P(star(61, 318, 6))],
    [withP(scales(G_BODY, box(248, 234, 120, 132), 8, 0.5), G_BODY, [G_BELLY, G_HEAD, G_ARM, G_FOOT_L, G_FOOT_R, G_WING])],
    [within('M346 252 L386 134 M346 256 L360 128 M346 260 L338 146', G_WING, [G_BODY, G_HEAD], 0.8)],
    [P('M274 366 V374 M284 367 V376 M296 366 V374 M324 366 V374 M334 367 V376 M346 366 V374')],
    [hide(HILL_F, ALL_FRONT)],
    [hide(MT, [...ALL_FRONT, HILL_FZ])],
    [csp(P(LT)), csp(P(RT)), csp(P(CT)), csp(P(ROOF_L)), csp(P(ROOF_R)), csp(P(ROOF_C)), csp(hide(KEEP_TOP, [CT_Z]))],
    [csp(P(GATE)), csp(P(WIN_C)), csp(P(WIN_LT)), csp(P(WIN_RT)), ...[...pennant(115, 76, 30), ...pennant(285, 76, 30), ...pennant(200, 46, 32)].map(csp)],
    [csp(withP(bricks(LT_Z, box(90, 140, 50, 160), 30, 15, 0.5), LT_Z, [WIN_LT])), csp(withP(bricks(RT_Z, box(260, 140, 50, 160), 30, 15, 0.5), RT_Z, [WIN_RT])), csp(withP(bricks(KEEP_Z, box(140, 178, 120, 122), 30, 15, 0.5), KEEP_Z, [CT_Z])), csp(withP(bricks(CT_Z, box(172, 108, 56, 192), 28, 14, 0.5), CT_Z, [WIN_C, GATE_Z]))],
    [csp(shingles(ROOF_LZ, box(82, 76, 66, 64), 18, 14, 0.5)), csp(shingles(ROOF_RZ, box(252, 76, 66, 64), 18, 14, 0.5)), csp(shingles(ROOF_CZ, box(164, 46, 72, 62), 18, 14, 0.5))],
    [hide(PATH_Z, [...ALL_FRONT, HILL_FZ])],
    [...PINES.map((d) => hide(d, [...ALL_FRONT, HILL_FZ]))],
    [withP(strata(MT_Z, box(8, 156, 384, 190), 16, 3, 22, 0.5), MT_Z, [...ALL_FRONT, HILL_FZ, PATH_Z, ...CASTLE6, ...PINES])],
    [hide(FAR_L, [...ALL_FRONT, HILL_FZ, MT_Z]), hide(FAR_R, [...ALL_FRONT, HILL_FZ, MT_Z])],
    [...cloud(48, 96, 0.7), ...cloud(330, 60, 0.7, true)],
    [...sunAt(52, 40, 15)],
    [P('M120 50 Q126 42 132 50 Q138 42 144 50', 0.9), P('M270 30 Q276 22 282 30 Q288 22 294 30', 0.9)],
    [...stemFlower(20, 372, 9, 6, 0, 8), ...stemFlower(180, 374, 10, 6, 10, 8), ...stemFlower(238, 380, 8, 5, 0, 4), ...stemFlower(376, 372, 9, 6, 0, 8), ...stemFlower(60, 380, 8, 5, 20, 4)],
    [tuft(110, 380), tuft(150, 372, 1, true), tuft(212, 378), tuft(280, 386), tuft(350, 382, 1, true), tuft(36, 386)],
    [P(FRAME)],
  ],
};
  return [MERMAID, UNICORN, FAIRY, CASTLE, WIZARD, KNIGHT];
}

export const SCENES_FANTASY: Lesson[] = lazyScenes([
  ['fairy-mermaid-crown', 'Meermin met kroon', 'Mermaid with a crown'],
  ['fairy-unicorn-meadow', 'Eenhoring in die blomme-weiveld', 'Unicorn in a flower meadow'],
  ['fairy-mushroom-house', 'Fee op haar sampioenhuis', 'Fairy on her mushroom house'],
  ['fairy-princess-castle', 'Prinsessekasteel met draak', 'Princess castle with a friendly dragon'],
  ['fairy-wizard-tower', 'Towenaarstoring op die rots', 'Wizard tower on the cliff'],
  ['fairy-knight-dragon-friends', 'Ridder en draak is vriende', 'The knight and the dragon are friends']
], build, 400);
