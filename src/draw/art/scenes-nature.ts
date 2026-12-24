// @ts-nocheck -- generated-style art code: shapes are checked by the picture tests and by looking at them
// Fine nature: six big scenes (size 400) with many small shapes to colour and fine patterns inside them.
// A small toolkit comes first (paths, transforms, clouds, leaves, flowers, pebbles, ...), then the pictures.
import { ellipsePath, scales, feathers, hatch, fur, dots, leaves, waves, bricks, shingles } from '../pattern';
import type { Lesson, Piece } from '../lessons';
import { lazyLesson } from './lazy';

type Pt = [number, number];
const r1 = (n: number): string => String(Math.round(n * 10) / 10);
const pt = (x: number, y: number): string => `${r1(x)} ${r1(y)}`;
const RAD = Math.PI / 180;

// ---------- reading and moving paths ----------
interface Seg { c: string; v: number[] }
const NARG: Record<string, number> = { M: 2, L: 2, H: 1, V: 1, C: 6, Q: 4, A: 7, Z: 0 };
function parse(d: string): Seg[] {
  const out: Seg[] = [];
  const re = /([MLHVCQAZ])([^MLHVCQAZ]*)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(d))) {
    const n = NARG[m[1]];
    const v = (m[2].match(/-?\d*\.?\d+(?:e-?\d+)?/g) ?? []).map(Number);
    if (n === 0) { out.push({ c: 'Z', v: [] }); continue; }
    for (let i = 0; i < v.length; i += n) out.push({ c: m[1] === 'M' && i > 0 ? 'L' : m[1], v: v.slice(i, i + n) });
  }
  return out;
}

interface Tf { x: number; y: number; s?: number; rot?: number; flip?: boolean; sy?: number }
const mk = (t: Tf) => {
  const s = t.s ?? 1;
  const a = (t.rot ?? 0) * RAD;
  const c = Math.cos(a);
  const sn = Math.sin(a);
  return (px: number, py: number): Pt => {
    if (t.flip) px = -px;
    const X = px * s;
    const Y = py * s * (t.sy ?? 1);
    return [t.x + X * c - Y * sn, t.y + X * sn + Y * c];
  };
};
/** Moves a path made in its own little world (0,0 = its base) to a place: shift, scale, turn (degrees), mirror. */
function xf(d: string, t: Tf): string {
  const m = mk(t);
  let cx = 0;
  let cy = 0;
  const out: string[] = [];
  for (const g of parse(d)) {
    const v = g.v;
    if (g.c === 'M' || g.c === 'L') { cx = v[0]; cy = v[1]; out.push(g.c + pt(...m(cx, cy))); }
    else if (g.c === 'H') { cx = v[0]; out.push('L' + pt(...m(cx, cy))); }
    else if (g.c === 'V') { cy = v[0]; out.push('L' + pt(...m(cx, cy))); }
    else if (g.c === 'C') { out.push('C' + pt(...m(v[0], v[1])) + ' ' + pt(...m(v[2], v[3])) + ' ' + pt(...m(v[4], v[5]))); cx = v[4]; cy = v[5]; }
    else if (g.c === 'Q') { out.push('Q' + pt(...m(v[0], v[1])) + ' ' + pt(...m(v[2], v[3]))); cx = v[2]; cy = v[3]; }
    else if (g.c === 'A') {
      const s = t.s ?? 1;
      out.push(`A${r1(v[0] * s)} ${r1(v[1] * s * (t.sy ?? 1))} ${r1(v[2] + (t.rot ?? 0))} ${v[3]} ${t.flip ? 1 - v[4] : v[4]} ${pt(...m(v[5], v[6]))}`);
      cx = v[5]; cy = v[6];
    } else out.push('Z');
  }
  return out.join(' ');
}
const mv = (p: Piece, t: Tf): Piece => ({ ...p, d: xf(p.d, t), ...(p.clip ? { clip: xf(p.clip, t) } : {}) });

function arcPts(x1: number, y1: number, rx: number, ry: number, phiDeg: number, fa: number, fs: number, x2: number, y2: number): Pt[] {
  if (rx === 0 || ry === 0) return [[x2, y2]];
  const phi = phiDeg * RAD;
  const c = Math.cos(phi);
  const s = Math.sin(phi);
  const dx = (x1 - x2) / 2;
  const dy = (y1 - y2) / 2;
  const x1p = c * dx + s * dy;
  const y1p = -s * dx + c * dy;
  rx = Math.abs(rx); ry = Math.abs(ry);
  const lam = (x1p * x1p) / (rx * rx) + (y1p * y1p) / (ry * ry);
  if (lam > 1) { const k = Math.sqrt(lam); rx *= k; ry *= k; }
  const num = rx * rx * ry * ry - rx * rx * y1p * y1p - ry * ry * x1p * x1p;
  const den = rx * rx * y1p * y1p + ry * ry * x1p * x1p;
  let co = Math.sqrt(Math.max(0, num / (den || 1)));
  if (fa === fs) co = -co;
  const cxp = (co * rx * y1p) / ry;
  const cyp = (-co * ry * x1p) / rx;
  const cx = c * cxp - s * cyp + (x1 + x2) / 2;
  const cy = s * cxp + c * cyp + (y1 + y2) / 2;
  const th1 = Math.atan2((y1p - cyp) / ry, (x1p - cxp) / rx);
  const ux = (x1p - cxp) / rx;
  const uy = (y1p - cyp) / ry;
  const vx = (-x1p - cxp) / rx;
  const vy = (-y1p - cyp) / ry;
  let dth = Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy);
  if (!fs && dth > 0) dth -= 2 * Math.PI;
  if (fs && dth < 0) dth += 2 * Math.PI;
  const n = Math.max(6, Math.ceil(Math.abs(dth) * 8));
  const out: Pt[] = [];
  for (let i = 1; i <= n; i++) {
    const th = th1 + (dth * i) / n;
    const ex = rx * Math.cos(th);
    const ey = ry * Math.sin(th);
    out.push([c * ex - s * ey + cx, s * ex + c * ey + cy]);
  }
  return out;
}

/** A path as lists of points (curves cut into little straight pieces). */
function flatten(d: string): Pt[][] {
  const polys: Pt[][] = [];
  let cur: Pt[] = [];
  let cx = 0;
  let cy = 0;
  for (const g of parse(d)) {
    const v = g.v;
    if (g.c === 'M') { if (cur.length > 1) polys.push(cur); cur = [[v[0], v[1]]]; cx = v[0]; cy = v[1]; }
    else if (g.c === 'L') { cur.push([v[0], v[1]]); cx = v[0]; cy = v[1]; }
    else if (g.c === 'H') { cur.push([v[0], cy]); cx = v[0]; }
    else if (g.c === 'V') { cur.push([cx, v[0]]); cy = v[0]; }
    else if (g.c === 'C') {
      for (let i = 1; i <= 14; i++) {
        const t = i / 14; const u = 1 - t;
        cur.push([u * u * u * cx + 3 * u * u * t * v[0] + 3 * u * t * t * v[2] + t * t * t * v[4], u * u * u * cy + 3 * u * u * t * v[1] + 3 * u * t * t * v[3] + t * t * t * v[5]]);
      }
      cx = v[4]; cy = v[5];
    } else if (g.c === 'Q') {
      for (let i = 1; i <= 10; i++) {
        const t = i / 10; const u = 1 - t;
        cur.push([u * u * cx + 2 * u * t * v[0] + t * t * v[2], u * u * cy + 2 * u * t * v[1] + t * t * v[3]]);
      }
      cx = v[2]; cy = v[3];
    } else if (g.c === 'A') {
      cur.push(...arcPts(cx, cy, v[0], v[1], v[2], v[3], v[4], v[5], v[6]));
      cx = v[5]; cy = v[6];
    } else if (g.c === 'Z' && cur.length > 1) {
      polys.push(cur);
      const s = cur[0];
      cur = [s]; cx = s[0]; cy = s[1];
    }
  }
  if (cur.length > 1) polys.push(cur);
  return polys;
}
const area = (p: Pt[]): number => {
  let a = 0;
  for (let i = 0; i < p.length; i++) { const j = (i + 1) % p.length; a += p[i][0] * p[j][1] - p[j][0] * p[i][1]; }
  return a / 2;
};
function bbox(d: string): { x: number; y: number; w: number; h: number } {
  let x0 = 1e9; let y0 = 1e9; let x1 = -1e9; let y1 = -1e9;
  for (const p of flatten(d)) for (const [x, y] of p) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}
/** Everything on the page except the inside of the given shapes (they must not overlap each other): a clip for a line that goes behind them. */
function hole(...fronts: string[]): string {
  let d = 'M-20 -20 H420 V420 H-20Z';
  for (const f of fronts) for (const poly of flatten(f)) {
    const p = area(poly) > 0 ? [...poly].reverse() : poly;
    d += ` M${p.map((q) => pt(q[0], q[1])).join(' L')}Z`;
  }
  return d;
}
/** A line that stops where it meets the front shapes (so the back shape never shows through them). */
const cut = (d: string, fronts: string[], w?: number): Piece => ({ d, clip: hole(...fronts), ...(w ? { w } : {}) });

// ---------- patterns inside a shape (the box is found by itself) ----------
const pat = {
  scales: (d: string, r = 8, w = 0.6): Piece => scales(d, bbox(d), r, w),
  feathers: (d: string, s = 12, w = 0.6): Piece => feathers(d, bbox(d), s, w),
  hatch: (d: string, angle = 45, gap = 8, w = 0.5): Piece => hatch(d, bbox(d), angle, gap, w),
  cross: (d: string, gap = 9, w = 0.5): Piece[] => [hatch(d, bbox(d), 45, gap, w), hatch(d, bbox(d), -45, gap, w)],
  fur: (d: string, s = 9, lean = 25, w = 0.6): Piece => fur(d, bbox(d), s, lean, w),
  dots: (d: string, gap = 12, r = 1.5): Piece => dots(d, bbox(d), gap, r),
  bricks: (d: string, bw = 20, bh = 10, w = 0.6): Piece => bricks(d, bbox(d), bw, bh, w),
  tiles: (d: string, tw = 14, th = 10, w = 0.6): Piece => shingles(d, bbox(d), tw, th, w),
  waves: (d: string, gap = 10, wave = 8, w = 0.6): Piece => waves(d, bbox(d), gap, wave, w),
  leaves: (d: string, s = 12, w = 0.6): Piece => leaves(d, bbox(d), s, w),
};

// ---------- smooth shapes ----------
function spline(pts: Pt[], closed = true, k = 1 / 6): string {
  const n = pts.length;
  const g = (i: number): Pt => (closed ? pts[((i % n) + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${pt(...pts[0])}`;
  const m = closed ? n : n - 1;
  for (let i = 0; i < m; i++) {
    const p0 = g(i - 1); const p1 = g(i); const p2 = g(i + 1); const p3 = g(i + 2);
    d += ` C${pt(p1[0] + (p2[0] - p0[0]) * k, p1[1] + (p2[1] - p0[1]) * k)} ${pt(p2[0] - (p3[0] - p1[0]) * k, p2[1] - (p3[1] - p1[1]) * k)} ${pt(p2[0], p2[1])}`;
  }
  return d + (closed ? 'Z' : '');
}
const rng = (seed: number) => { let s = seed * 9301 + 49297; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; };
/** A rounded lumpy shape (a stone, a pebble, a bush). */
function blob(cx: number, cy: number, rx: number, ry: number, seed = 1, jit = 0.1, n = 8, rot = 0): string {
  const r = rng(seed);
  const pts: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const a = (360 / n) * i * RAD + rot * RAD;
    const k = 1 + (r() - 0.5) * 2 * jit;
    pts.push([cx + rx * k * Math.cos(a), cy + ry * k * Math.sin(a)]);
  }
  return spline(pts);
}
/** A scalloped shape (a bush, the crown of a tree): n round bumps round an ellipse. */
function puff(cx: number, cy: number, rx: number, ry: number, n = 9, bulge = 0.6, start = -90): string {
  const p = (i: number): Pt => [cx + rx * Math.cos((start + (360 / n) * i) * RAD), cy + ry * Math.sin((start + (360 / n) * i) * RAD)];
  let d = `M${pt(...p(0))}`;
  for (let i = 1; i <= n; i++) {
    const a = p(i - 1); const b = p(i);
    const rr = Math.hypot(b[0] - a[0], b[1] - a[1]) * bulge;
    d += ` A${r1(rr)} ${r1(rr)} 0 0 1 ${pt(...(i === n ? p(0) : b))}`;
  }
  return d + 'Z';
}
/** A fluffy cloud with a flat bottom: left edge x, base y, width w, height h. */
function cloud(x: number, y: number, w: number, h: number, n = 6): string {
  const cx = x + w / 2;
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const a = (180 + (180 / n) * i) * RAD;
    const wob = i === 0 || i === n ? 0 : (i % 2 ? 0.0 : -0.12) ;
    pts.push([cx + (w / 2) * Math.cos(a), y + h * (Math.sin(a) * (1 + wob))]);
  }
  let d = `M${pt(...pts[0])}`;
  for (let i = 1; i <= n; i++) {
    const a = pts[i - 1]; const b = pts[i];
    const rr = Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.62;
    d += ` A${r1(rr)} ${r1(rr)} 0 0 1 ${pt(...b)}`;
  }
  return d + 'Z';
}
const circle = (x: number, y: number, r: number): string => ellipsePath(x, y, r, r);
const spot = (x: number, y: number, r = 2): Piece => ({ d: circle(x, y, r), dot: true });
const P = (d: string, w?: number): Piece => ({ d, ...(w ? { w } : {}) });
/** Where a line is when it goes from a to b: for a quick polyline of points. */
const line = (...p: Pt[]): string => 'M' + p.map((q) => pt(q[0], q[1])).join(' L');

// ---------- leaves, flowers, grass ----------
/** A pointed leaf, base at (x, y), pointing at angle (0 = up), length len, width wid; the first piece is the leaf, the second its veins. */
function leafShape(len: number, wid: number): string {
  const w = wid / 2;
  return `M0 0 C${r1(-w * 1.1)} ${r1(-len * 0.2)} ${r1(-w * 1.0)} ${r1(-len * 0.7)} 0 ${r1(-len)} C${r1(w * 1.0)} ${r1(-len * 0.7)} ${r1(w * 1.1)} ${r1(-len * 0.2)} 0 0Z`;
}
function leaf(x: number, y: number, ang: number, len: number, wid: number, veins = true): Piece[] {
  const t: Tf = { x, y, rot: ang };
  const out: Piece[] = [{ d: xf(leafShape(len, wid), t) }];
  if (veins) {
    let v = `M0 ${r1(-len * 0.06)} L0 ${r1(-len * 0.82)}`;
    const w = wid / 2;
    if (len > 34) for (const f of [0.3, 0.5, 0.68]) v += ` M0 ${r1(-len * (f - 0.04))} L${r1(-w * 0.55)} ${r1(-len * (f + 0.1))} M0 ${r1(-len * (f - 0.04))} L${r1(w * 0.55)} ${r1(-len * (f + 0.1))}`;
    out.push({ d: xf(v, t), w: 0.55 });
  }
  return out;
}
/** Blades of grass: curved lines from the ground. */
function tuft(x: number, y: number, s = 1): Piece {
  const b = (dx: number, h: number, lean: number): string => `M${pt(x + dx * s, y)} Q${pt(x + (dx + lean * 0.4) * s, y - h * 0.6 * s)} ${pt(x + (dx + lean) * s, y - h * s)}`;
  return { d: [b(-7, 20, -12), b(-3, 28, -5), b(1, 32, 2), b(5, 26, 9), b(9, 18, 13)].join(' ') };
}
/** A daisy-like flower seen from the front: round centre and n open petals (the centre closes them). */
function daisy(x: number, y: number, r: number, n = 10, rot = 0, cr = 0.34): Piece[] {
  const rc = r * cr;
  const h = 180 / n;
  const P2 = (rad: number, a: number): string => pt(x + rad * Math.cos((a + rot) * RAD), y + rad * Math.sin((a + rot) * RAD));
  let d = '';
  for (let k = 0; k < n; k++) {
    const a = (360 / n) * k - 90;
    d += `M${P2(rc, a - h)} C${P2(rc + (r - rc) * 0.7, a - h * 1.55)} ${P2(r, a - h * 0.7)} ${P2(r, a)} C${P2(r, a + h * 0.7)} ${P2(rc + (r - rc) * 0.7, a + h * 1.55)} ${P2(rc, a + h)} `;
  }
  return [{ d: d.trim() }, { d: circle(x, y, rc) }];
}
/** Separate round petals (a flower with n petals, each one closed), around a centre circle. */
function petalFlower(x: number, y: number, r: number, n = 5, rot = 0, cr = 0.3, pw = 0.9): Piece[] {
  const rc = r * cr;
  const out: Piece[] = [];
  for (let k = 0; k < n; k++) {
    const a = (360 / n) * k - 90 + rot;
    const hw = (r - rc) * pw * (n <= 5 ? 0.95 : 0.7);
    const t: Tf = { x, y, rot: a + 90 };
    out.push({ d: xf(`M0 ${r1(-rc * 0.85)} C${r1(-hw)} ${r1(-rc - (r - rc) * 0.2)} ${r1(-hw * 0.9)} ${r1(-r)} 0 ${r1(-r)} C${r1(hw * 0.9)} ${r1(-r)} ${r1(hw)} ${r1(-rc - (r - rc) * 0.2)} 0 ${r1(-rc * 0.85)}Z`, t) });
  }
  out.push({ d: circle(x, y, rc) });
  return out;
}
/** A stem: a gently bent line from (x0, y0) up to (x1, y1). */
const stem = (x0: number, y0: number, x1: number, y1: number, bend = 8): Piece => ({ d: `M${pt(x0, y0)} Q${pt((x0 + x1) / 2 + bend, (y0 + y1) / 2)} ${pt(x1, y1)}` });
/** A sun: a circle with long rays (each ray is a closed point on the circle) and a smiling face. */
function sunRays(x: number, y: number, r: number, n = 12, rl = 1.7): { rays: string; disc: string } {
  let d = '';
  const half = 180 / n;
  for (let k = 0; k < n; k++) {
    const a = (360 / n) * k;
    const long = k % 2 === 0 ? rl : 1 + (rl - 1) * 0.55;
    const p = (rad: number, aa: number): string => pt(x + rad * Math.cos(aa * RAD), y + rad * Math.sin(aa * RAD));
    d += `M${p(r, a - half)} L${p(r * long, a)} L${p(r, a + half)} `;
  }
  return { rays: d.trim(), disc: circle(x, y, r) };
}
function sunFace(x: number, y: number, r: number): Piece[] {
  return [
    spot(x - r * 0.36, y - r * 0.1, r * 0.09), spot(x + r * 0.36, y - r * 0.1, r * 0.09),
    P(`M${pt(x - r * 0.42, y + r * 0.22)} Q${pt(x, y + r * 0.7)} ${pt(x + r * 0.42, y + r * 0.22)}`),
    P(circle(x - r * 0.62, y + r * 0.2, r * 0.13), 0.6), P(circle(x + r * 0.62, y + r * 0.2, r * 0.13), 0.6),
  ];
}
/** A bird in the distance: a small bent line. */
const birdV = (x: number, y: number, s = 1): Piece => P(`M${pt(x - 12 * s, y)} Q${pt(x - 6 * s, y - 9 * s)} ${pt(x, y)} Q${pt(x + 6 * s, y - 9 * s)} ${pt(x + 12 * s, y)}`);
/** A line along the ground: a smooth wave through the given heights, one every 'step' to the right. */
function ground(ys: number[], x0 = -2, step = 20): string {
  return spline(ys.map((y, i) => [x0 + i * step, y] as Pt), false);
}
const mirror = (x: number): number => 400 - x;

// ---------- shared bits ----------
/** A pebble with a pattern: kind 0 ring, 1 dots, 2 hatch, 3 stripes, 4 cracks, 5 scales. */
function pebble(x: number, y: number, rx: number, ry: number, seed: number, kind: number, rot = 0): Piece[] {
  const d = blob(x, y, rx, ry, seed, 0.07, 8, rot);
  const out: Piece[] = [{ d }];
  if (kind === 0) out.push({ d: blob(x, y, rx * 0.55, ry * 0.5, seed + 9, 0.06, 8, rot), w: 0.6 });
  else if (kind === 1) out.push(pat.dots(d, Math.max(8, rx * 0.5), 1.3));
  else if (kind === 2) out.push(pat.hatch(d, 55, Math.max(6, rx * 0.34), 0.5));
  else if (kind === 3) out.push({ d: `M${pt(x - rx, y - ry * 0.3)} Q${pt(x, y - ry * 0.7)} ${pt(x + rx, y - ry * 0.2)} M${pt(x - rx, y + ry * 0.2)} Q${pt(x, y - ry * 0.2)} ${pt(x + rx, y + ry * 0.3)}`, clip: d, w: 0.7 });
  else if (kind === 4) out.push({ d: `M${pt(x - rx * 0.3, y - ry)} L${pt(x - rx * 0.1, y - ry * 0.2)} L${pt(x - rx * 0.4, y + ry * 0.3)} L${pt(x - rx * 0.2, y + ry)} M${pt(x - rx * 0.1, y - ry * 0.2)} L${pt(x + rx * 0.4, y)}`, clip: d, w: 0.7 });
  else out.push(pat.scales(d, Math.max(4, rx * 0.28), 0.5));
  return out;
}
/** A tall spike of small flowers (lavender, lupin): stem plus n little buds along its top. */
function spike(x0: number, y0: number, x1: number, y1: number, n: number, size: number, bend = 6): Piece[] {
  const out: Piece[] = [stem(x0, y0, x1, y1, bend)];
  const at = (t: number): Pt => { const u = 1 - t; const cx = (x0 + x1) / 2 + bend; const cy = (y0 + y1) / 2; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]; };
  for (let i = 0; i < n; i++) {
    const t = 1 - (i / n) * 0.4 - 0.02;
    const [px, py] = at(t);
    const sd = i % 2 ? 1 : -1;
    const sz = size * (1.05 - (i / n) * 0.45);
    out.push({ d: xf(`M0 0 C${r1(-sz * 0.5)} ${r1(-sz * 0.4)} ${r1(-sz * 0.5)} ${r1(-sz * 1.3)} 0 ${r1(-sz * 1.6)} C${r1(sz * 0.5)} ${r1(-sz * 1.3)} ${r1(sz * 0.5)} ${r1(-sz * 0.4)} 0 0Z`, { x: px, y: py, rot: sd * 55 }) });
  }
  const [tx, ty] = at(0.57);
  out.push({ d: xf(`M0 0 C-5 -5 -5 -12 0 -16 C5 -12 5 -5 0 0Z`, { x: tx, y: ty, rot: 0 }) });
  return out;
}
/** A hanging bell flower on a bent stem. */
function bellFlower(x: number, y: number, s: number, flip = false): Piece[] {
  const f = flip ? -1 : 1;
  const bell = `M0 0 C${-7 * s} ${2 * s} ${-9 * s} ${14 * s} ${-12 * s} ${18 * s} Q${-6 * s} ${21 * s} 0 ${19 * s} Q${6 * s} ${21 * s} ${12 * s} ${18 * s} C${9 * s} ${14 * s} ${7 * s} ${2 * s} 0 0Z`;
  return [{ d: xf(bell, { x, y, flip: flip }) }, { d: xf(`M${-9 * s} ${12 * s} Q0 ${15 * s} ${9 * s} ${12 * s}`, { x, y, flip: flip }), w: 0.6 }, { d: xf(`M${-3 * s} ${19 * s} L${-3 * s} ${24 * s} M0 ${19.5 * s} L0 ${25 * s} M${3 * s} ${19 * s} L${3 * s} ${24 * s}`, { x, y, flip: flip }), w: 0.6 }];
}
/** A pair of leaves on a stem. */
const leafPair = (x: number, y: number, len: number, wid: number, a = 55): Piece[] => [...leaf(x, y, -a, len, wid), ...leaf(x, y, a, len, wid)];

// ============================ 1. the tortoise among the rocks ============================
const T1GY = [341, 339, 338, 338, 340, 341, 340, 338, 337, 338, 340, 341, 340, 338, 337, 338, 340, 341, 340, 339, 338, 338];
const T1GL = ground(T1GY);

const T1_DOME = 'M139 284 C134 226 172 170 224 170 C276 170 312 226 309 284 C262 296 186 296 139 284Z';
const T1_SHELL = 'M139 284 C134 226 172 170 224 170 C276 170 312 226 309 284 C311 294 308 301 304 304 C258 316 190 316 144 304 C140 301 138 294 139 284Z';
const T1_RIM = 'M139 284 C186 296 262 296 309 284 C311 294 308 301 304 304 C258 316 190 316 144 304 C140 301 138 294 139 284Z';
const T1_HEAD = 'M298 270 C300 246 320 234 342 235 C362 236 374 252 372 272 C370 290 356 300 336 299 C320 299 306 296 298 294Z';
const T1_LEGF = 'M252 270 C248 300 248 326 260 336 C274 344 294 342 298 332 C302 322 292 314 286 304 C280 294 282 280 280 270Z';
const T1_LEGB = 'M168 274 C162 302 162 324 172 334 C184 342 206 342 210 332 C214 322 202 316 198 304 C194 294 196 282 194 274Z';
const T1_TAIL = 'M150 290 C138 292 128 298 124 308 C136 310 148 306 156 300Z';

/** the plates of the shell: a honeycomb on a ball, seen from the side */
function shellPlates(): { lines: string; rings: string } {
  const R = 27;
  const dx = Math.sqrt(3) * R;
  const dy = 1.5 * R;
  const map = (xu: number, yu: number): Pt => {
    const th = Math.max(-1.57, Math.min(1.57, xu / 85));
    const ph = Math.max(0, Math.min(1.57, yu / 95));
    return [224 + 85 * Math.cos(ph) * Math.sin(th), 288 - 118 * Math.sin(ph)];
  };
  const seen = new Set<string>();
  let lines = '';
  let rings = '';
  for (let j = 0; j < 4; j++) {
    for (let i = -4; i <= 4; i++) {
      const cx = (i + (j % 2 ? 0.5 : 0)) * dx;
      if (Math.abs(cx) > 120) continue;
      const cy = 8 + j * dy;
      const vs: Pt[] = [];
      for (let k = 0; k < 6; k++) vs.push(map(cx + R * Math.cos((30 + 60 * k) * RAD), cy + R * Math.sin((30 + 60 * k) * RAD)));
      for (let k = 0; k < 6; k++) {
        const a = vs[k]; const b = vs[(k + 1) % 6];
        const key = [pt(...a), pt(...b)].sort().join('|');
        if (seen.has(key)) continue;
        seen.add(key);
        lines += `M${pt(...a)} L${pt(...b)} `;
      }
      if (cy < 100 && Math.abs(cx) < 118) {
        const ins: Pt[] = [];
        for (let k = 0; k < 6; k++) ins.push(map(cx + R * 0.5 * Math.cos((30 + 60 * k) * RAD), cy + R * 0.5 * Math.sin((30 + 60 * k) * RAD)));
        rings += `M${ins.map((q) => pt(...q)).join(' L')}Z `;
      }
    }
  }
  return { lines: lines.trim(), rings: rings.trim() };
}

function spokesBetween(): string {
  let d = '';
  for (let x = 136; x <= 314; x += 15) d += `M${x} 280 L${x + (x - 224) * 0.04} 320 `;
  return d.trim();
}

/** The part of a shape's outline between two angles, as a band (for a shaded side of a stone or a fruit). */
function crescent(d: string, cx: number, cy: number, a0: number, a1: number, inset = 0.62): string {
  const poly = flatten(d)[0];
  const sel = poly.filter(([x, y]) => {
    let a = (Math.atan2(y - cy, x - cx) / RAD + 360) % 360;
    const lo = (a0 + 360) % 360;
    const hi = (a1 + 360) % 360;
    return lo <= hi ? a >= lo && a <= hi : a >= lo || a <= hi;
  });
  if (sel.length < 3) return 'M0 0Z';
  // keep the order along the outline starting at the first point inside the range after a gap
  let start = 0;
  for (let i = 0; i < sel.length; i++) {
    const p = sel[i]; const q = sel[(i + sel.length - 1) % sel.length];
    if (Math.hypot(p[0] - q[0], p[1] - q[1]) > 12) { start = i; break; }
  }
  const o = [...sel.slice(start), ...sel.slice(0, start)];
  const inner = o.map(([x, y]) => [cx + (x - cx) * inset, cy + (y - cy) * inset] as Pt).reverse();
  return `M${[...o, ...inner].map((q) => pt(q[0], q[1])).join(' L')}Z`;
}
/** A wavy line (for water). */
function wavy(x0: number, x1: number, y: number, amp = 2.5, per = 14): string {
  let d = `M${pt(x0, y)}`;
  let up = true;
  for (let x = x0; x < x1; x += per) { d += ` Q${pt(x + per / 2, y + (up ? -amp * 2 : amp * 2))} ${pt(Math.min(x + per, x1), y)}`; up = !up; }
  return d;
}

// ---------- butterflies ----------
interface WingSet { up: string; lo: string; upVeins: string; loVeins: string }
const WINGS: WingSet[] = [
  { up: 'M3 -3 C14 -34 54 -62 80 -46 C96 -32 80 -8 52 0 C34 4 16 4 3 3Z', lo: 'M3 5 C28 4 56 12 62 30 C66 52 36 62 20 48 C10 38 5 22 3 12Z', upVeins: 'M3 -2 L58 -46 M3 -1 L84 -26 M3 0 L68 -6', loVeins: 'M3 6 L56 20 M3 8 L46 46 M3 10 L24 52' },
  { up: 'M3 -3 C20 -30 60 -70 86 -62 C82 -36 70 -12 40 -2 C24 2 10 3 3 3Z', lo: 'M3 5 C34 6 58 16 56 34 C54 48 42 52 36 78 C26 60 12 46 3 14Z', upVeins: 'M3 -2 L64 -56 M3 -1 L74 -34 M3 0 L48 -10', loVeins: 'M3 6 L52 22 M3 8 L40 44 M3 10 L30 64' },
  { up: 'M3 -3 C10 -40 50 -54 70 -40 C90 -26 72 -4 46 2 C28 6 14 5 3 3Z', lo: 'M3 5 C24 2 54 8 66 26 C74 44 54 60 36 54 C18 48 6 30 3 12Z', upVeins: 'M3 -2 L52 -40 M3 -1 L76 -24 M3 1 L60 -2', loVeins: 'M3 6 L58 20 M3 8 L56 44 M3 10 L30 54' },
];
const BODY = 'M0 -22 C5 -22 6 -8 5 6 C4 22 2 28 0 32 C-2 28 -4 22 -5 6 C-6 -8 -5 -22 0 -22Z';
/** the little scale-down of a path about the middle of its box (for a border inside a shape) */
function inner(d: string, k: number): string {
  const b = bbox(d);
  const cx = b.x + b.w / 2; const cy = b.y + b.h / 2;
  return xf(d, { x: cx * (1 - k), y: cy * (1 - k), s: k });
}
/** a ring of small round spots along the border of a shape, k of the way in */
function spotsAlong(d: string, k: number, every: number, r: number, skip = 0): string {
  const poly = flatten(inner(d, k))[0];
  let out = '';
  let acc = every * 0.5;
  let idx = 0;
  for (let i = 1; i < poly.length; i++) {
    const seg = Math.hypot(poly[i][0] - poly[i - 1][0], poly[i][1] - poly[i - 1][1]);
    acc += seg;
    if (acc >= every) {
      acc = 0;
      if (idx++ >= skip) { const [x, y] = poly[i]; out += circle(x, y, r) + ' '; }
    }
  }
  return out.trim();
}
/** A big butterfly with patterned wings; (x, y) is the middle of the body, s the size (1 = 80 wide each side), rot degrees. */
function butterfly(x: number, y: number, s: number, rot: number, style = 0, spotR = 3.2): Piece[] {
  const W = WINGS[style % WINGS.length];
  const t = (flip: boolean): Tf => ({ x, y, s, rot, flip });
  const out: Piece[] = [];
  for (const flip of [false, true]) {
    out.push(cut(xf(W.lo, t(flip)), [xf(W.up, t(flip))]));
  }
  for (const flip of [false, true]) out.push({ d: xf(W.up, t(flip)) });
  out.push({ d: xf(BODY, t(false)) });
  return out;
}
function butterflyDetails(x: number, y: number, s: number, rot: number, style = 0, spotR = 3.2): Piece[] {
  const W = WINGS[style % WINGS.length];
  const t = (flip: boolean): Tf => ({ x, y, s, rot, flip });
  const out: Piece[] = [];
  for (const flip of [false, true]) {
    const upC = xf(W.up, t(flip));
    const loC = xf(W.lo, t(flip));
    out.push({ d: xf(W.upVeins, t(flip)), clip: xf(inner(W.up, 0.62), t(flip)), w: 0.6 }, { d: xf(W.loVeins, t(flip)), clip: xf(inner(W.lo, 0.62), t(flip)), w: 0.6 });
    out.push({ d: xf(inner(W.up, 0.62), t(flip)), clip: upC, w: 0.8 }, { d: xf(inner(W.lo, 0.62), t(flip)), clip: loC, w: 0.8 });
    out.push({ d: xf(spotsAlong(W.up, 0.81, 24, spotR), t(flip)), clip: upC, w: 0.8 });
    out.push({ d: xf(spotsAlong(W.lo, 0.81, 24, spotR), t(flip)), clip: loC, w: 0.8 });
  }
  out.push({ d: xf(`M-3 -36 Q-12 -52 -22 -54 M3 -36 Q12 -52 22 -54`, t(false)), w: 0.9 });
  out.push({ d: xf(circle(0, -27, 5.2), t(false)) });
  out.push({ d: xf('M0 -16 H0 M-4 -10 Q0 -7 4 -10 M-4 0 Q0 3 4 0 M-4 10 Q0 13 4 10 M-3 20 Q0 22 3 20', t(false)), w: 0.6 });
  return out;
}

function tortoiseScene(): Lesson {
  const sh = shellPlates();
  const A = blob(64, 318, 60, 30, 3, 0.06, 9);
  const B = blob(70, 268, 46, 28, 5, 0.06, 8);
  const C = blob(66, 224, 32, 22, 7, 0.06, 8);
  const up = (ps: Piece[]): Piece[] => ps.map((p) => mv(p, { x: 0, y: -20 }));
  const pond = blob(210, 374, 98, 23, 11, 0.03, 10);
  const pad = 'M122 372 C120 362 164 360 170 370 L160 372 L170 376 C166 386 126 384 122 372Z';
  const lt: Tf = { x: 231, y: 380, s: 0.9 };
  const LC = 'M0 0 C-17 -8 -15 -34 0 -54 C15 -34 17 -8 0 0Z';
  const LL1 = 'M-1 2 C-26 0 -34 -26 -20 -46 C-10 -38 -4 -22 -1 2Z';
  const LL2 = 'M-3 3 C-40 6 -56 -14 -46 -30 C-32 -28 -14 -18 -3 3Z';
  const lp = (d: string, flip: boolean, fr: string[]): Piece => {
    const base = xf(d, { ...lt, flip });
    return fr.length ? cut(base, fr.map((f) => xf(f, { ...lt, flip }))) : { d: base };
  };
  const lotus: Piece[] = [lp(LL2, false, [LL1]), lp(LL2, true, [LL1]), lp(LL1, false, [LC]), lp(LL1, true, [LC]), { d: xf(LC, lt) }];
  const lotusVeins: Piece[] = [
    { d: xf('M0 -6 L0 -46 M-6 -8 Q-8 -26 -3 -40 M6 -8 Q8 -26 3 -40', lt), w: 0.55 },
    { d: xf('M-6 -6 Q-18 -20 -17 -34 M-10 -3 Q-26 -14 -30 -26', lt), w: 0.55 },
    { d: xf('M-6 -6 Q-18 -20 -17 -34 M-10 -3 Q-26 -14 -30 -26', { ...lt, flip: true }), w: 0.55 },
  ];
  const shellFront = [T1_SHELL];
  const shellCut = (d: string, w?: number): Piece => cut(d, shellFront, w);
  const sun = sunRays(64, 60, 24, 12, 1.8);
  const steps: Piece[][] = [];
  steps.push(up([P(T1_SHELL)]));
  steps.push(up([P('M139 284 C186 296 262 296 309 284')]));
  steps.push(up([cut(T1_HEAD, shellFront)]));
  steps.push(up([cut(T1_LEGF, shellFront), cut(T1_LEGB, shellFront), cut(T1_TAIL, shellFront)]));
  steps.push(up([P(circle(350, 257, 8.5)), spot(351, 258, 4.6), P(circle(353, 255.5, 1.4), 0.5), P('M338 244 Q349 239 360 245', 0.8)]));
  steps.push(up([P('M342 282 Q356 292 368 279'), spot(366, 266, 1.7), P('M320 270 Q325 277 320 284 M311 265 Q316 272 311 279', 0.6), P(circle(336, 276, 5), 0.5)]));
  steps.push(up([{ d: sh.lines, clip: T1_DOME, w: 0.9 }]));
  steps.push(up([{ d: sh.rings, clip: T1_DOME, w: 0.6 }]));
  steps.push(up([{ d: spokesBetween(), clip: T1_RIM, w: 0.8 }]));
  steps.push(up([
    pat.dots('M298 262 C302 246 320 235 342 236 C362 237 372 250 372 262 Q336 248 298 270Z', 11, 1.3), { d: 'M298 270 Q336 248 372 262', clip: T1_HEAD, w: 0.8 },
    scales(T1_LEGF, { x: 240, y: 308, w: 70, h: 40 }, 9, 0.55), scales(T1_LEGB, { x: 156, y: 308, w: 70, h: 40 }, 9, 0.55),
    P('M262 336 L262 342 M272 338 L272 343 M284 338 L284 342', 0.7), P('M174 335 L174 341 M184 337 L184 342 M196 337 L196 341', 0.7),
  ]));
  // rocks
  steps.push(up([cut(A, [B]), cut(B, [C]), P(C)]));
  const shade = (d: string, cx: number, cy: number): Piece => ({ ...pat.hatch(crescent(d, cx, cy, 10, 120, 0.6), 60, 6, 0.5), clip: crescent(d, cx, cy, 10, 120, 0.6) });
  steps.push(up([
    shade(A, 64, 318), shade(B, 70, 268), shade(C, 66, 224),
    P('M18 308 Q30 300 38 306 M14 322 Q26 318 30 326', 0.7), P('M92 276 Q104 276 110 286', 0.7), P('M52 232 Q60 226 64 232', 0.7),
    P(`M${pt(66, 208)} Q${pt(74, 200)} ${pt(84, 206)}`, 0.7),
    P(circle(30, 322, 5), 0.6), P(circle(44, 330, 3.5), 0.6), P(circle(90, 262, 4.5), 0.6), P(circle(52, 258, 3.5), 0.6), P(circle(80, 224, 3.5), 0.6),
  ]));
  steps.push(up([...daisy(66, 190, 9, 8, 0), ...leaf(54, 204, -60, 16, 7, false), ...leaf(78, 204, 60, 16, 7, false), tuft(40, 238, 0.7), tuft(98, 262, 0.7)]));
  // the ground
  steps.push([...up([cut(T1GL, [A, T1_LEGF, T1_LEGB])]), tuft(150, 336, 0.8), tuft(214, 334, 0.8), tuft(318, 332, 0.8), tuft(112, 336, 0.7), tuft(342, 326, 0.7)]);
  // the pond and the lotus
  steps.push([P(pond), { d: wavy(140, 200, 364, 2, 12), clip: pond, w: 0.6 }, { d: wavy(260, 296, 366, 2, 12), clip: pond, w: 0.6 }, { d: wavy(150, 280, 388, 2, 14), clip: pond, w: 0.6 }]);
  steps.push([P(pad), P('M146 365 L146 380 M133 368 Q142 376 130 380 M159 366 Q154 374 160 380', 0.55)]);
  steps.push(lotus);
  steps.push(lotusVeins);
  steps.push([P(circle(231, 381, 0.1)), ...[0].map(() => P(`M${pt(206, 380)} Q${pt(231, 386)} ${pt(256, 380)}`, 0.7))]);
  // flowers in front
  const D1 = daisy(352, 368, 17, 11, 6);
  const D2 = daisy(326, 350, 10, 9, 20);
  const D3 = daisy(30, 352, 14, 10, 10);
  const D4 = daisy(92, 352, 9, 8, 0);
  steps.push([...D1, stem(352, 385, 350, 400, 2), ...D2, ...D3, ...D4]);
  steps.push([...leaf(340, 396, -70, 24, 9), ...leaf(364, 394, 65, 22, 9), ...leaf(22, 372, -60, 20, 8), ...leaf(46, 372, 60, 20, 8), ...leaf(100, 372, -60, 16, 7, false)]);
  // pebbles
  steps.push([...pebble(24, 380, 18, 10, 21, 2), ...pebble(58, 386, 16, 9, 22, 1), ...pebble(90, 378, 14, 9, 23, 0), ...pebble(118, 392, 11, 5, 24, 3)]);
  steps.push([...pebble(316, 386, 16, 9, 25, 4), ...pebble(384, 388, 14, 8, 26, 3)]);
  // tall wild flowers
  const SH2 = xf(T1_SHELL, { x: 0, y: -20 });
  const HD2 = xf(T1_HEAD, { x: 0, y: -20 });
  steps.push([stem(131, 322, 129, 162, -5), ...petalFlower(129, 150, 17, 5, 10, 0.3), ...leafPair(130, 222, 24, 9, 58), ...leaf(131, 300, 55, 22, 8)]);
  const sp2 = spike(165, 250, 160, 112, 8, 9, 4);
  steps.push([cut(sp2[0].d, [SH2]), ...sp2.slice(1)]);
  const sp3 = spike(331, 330, 334, 122, 9, 9, 6);
  steps.push([cut(sp3[0].d, [HD2]), ...sp3.slice(1), ...leaf(331, 306, -50, 24, 8)]);
  steps.push([stem(387, 322, 385, 188, 5), ...petalFlower(385, 176, 15, 8, 0, 0.3, 0.7), ...leaf(386, 300, -55, 24, 9), ...leaf(386, 262, 55, 20, 8)]);
  steps.push([stem(14, 322, 14, 168, 4), ...petalFlower(14, 156, 14, 6, 0, 0.3, 0.75), ...leaf(15, 300, -55, 24, 9), ...leaf(13, 262, 55, 20, 8)]);
  // the sky
  steps.push([P(sun.disc), P(sun.rays), ...sunFace(64, 60, 24)]);
  steps.push([P(cloud(130, 92, 100, 22)), P(cloud(262, 66, 84, 18)), P(cloud(24, 148, 56, 12))]);
  steps.push(butterfly(280, 122, 0.45, 15, 0));
  steps.push(butterflyDetails(280, 122, 0.45, 15, 0, 2.4));
  steps.push([birdV(230, 36, 1), birdV(190, 150, 0.7)]);
  return { id: 'nature-tortoise-rocks', af: 'Skilpad tussen die klippe', en: 'Tortoise among the rocks', level: 4, size: 400, steps };
}

// ---------- symmetry ----------
/** A path backwards (M L C Q A Z only). */
function rev(d: string): string {
  const segs = parse(d).filter((g) => g.c !== 'Z');
  const pts: Pt[] = [];
  for (const g of segs) {
    const v = g.v;
    pts.push([v[v.length - 2], v[v.length - 1]]);
  }
  let out = `M${pt(...pts[pts.length - 1])}`;
  for (let i = segs.length - 1; i >= 1; i--) {
    const g = segs[i]; const v = g.v; const p0 = pts[i - 1];
    if (g.c === 'L') out += ` L${pt(...p0)}`;
    else if (g.c === 'C') out += ` C${pt(v[2], v[3])} ${pt(v[0], v[1])} ${pt(...p0)}`;
    else if (g.c === 'Q') out += ` Q${pt(v[0], v[1])} ${pt(...p0)}`;
    else if (g.c === 'A') out += ` A${v[0]} ${v[1]} ${v[2]} ${v[3]} ${1 - v[4]} ${pt(...p0)}`;
  }
  return out;
}
const mirrorX = (d: string, axis = 200): string => xf(d, { x: axis * 2, y: 0, flip: true });
/** A symmetrical closed shape from its left half (from the top of the axis down the left side to the axis again). */
function sym(left: string, axis = 200): string {
  const back = mirrorX(rev(left), axis).replace(/^M[^LCQAZ]*/, '');
  return `${left} ${back}Z`;
}

// ---------- autumn things ----------
function mapleLeaf(x: number, y: number, s: number, rot: number): Piece[] {
  const t: Tf = { x, y, s, rot };
  return [
    { d: xf('M0 20 L-3 12 L-14 14 L-10 4 L-22 -2 L-12 -6 L-16 -18 L-6 -12 L0 -26 L6 -12 L16 -18 L12 -6 L22 -2 L10 4 L14 14 L3 12Z', t) },
    { d: xf('M0 12 L0 -19 M0 8 L-13 0 M0 8 L13 0 M0 0 L-9 -10 M0 0 L9 -10 M0 20 L0 30', t), w: 0.6 },
  ];
}
function oakLeaf(x: number, y: number, s: number, rot: number): Piece[] {
  const t: Tf = { x, y, s, rot };
  const left = 'M0 -26 C-6 -26 -10 -20 -9 -14 C-16 -16 -20 -8 -14 -4 C-22 -2 -20 8 -12 8 C-16 14 -8 20 0 20';
  return [
    { d: xf(sym(left, 0), t) },
    { d: xf('M0 18 L0 -20 M0 10 L-11 4 M0 10 L11 4 M0 0 L-10 -6 M0 0 L10 -6 M0 -10 L-6 -14 M0 -10 L6 -14 M0 18 L0 28', t), w: 0.6 },
  ];
}
function roundLeaf(x: number, y: number, s: number, rot: number): Piece[] {
  const t: Tf = { x, y, s, rot };
  return [
    { d: xf('M0 18 C-18 10 -16 -16 0 -24 C16 -16 18 10 0 18Z', t) },
    { d: xf('M0 16 L0 -16 M0 6 L-8 -2 M0 6 L8 -2 M0 -4 L-6 -10 M0 -4 L6 -10 M0 18 L0 27', t), w: 0.6 },
  ];
}
/** A toadstool: stem, cap with spots, gills. (x, y) is the foot, s the size (1 = 50 tall). */
function mushroom(x: number, y: number, s: number, rot = 0, spots = true): Piece[] {
  const t: Tf = { x, y, s, rot };
  const cap = 'M-30 -30 C-30 -64 30 -64 30 -30 Q0 -22 -30 -30Z';
  const stemD = 'M-9 0 C-6 -8 -7 -20 -9 -30 L9 -30 C7 -20 6 -8 9 0 Q0 4 -9 0Z';
  const out: Piece[] = [{ d: xf(stemD, t), clip: hole(xf(cap, t)) }, { d: xf(cap, t) }];
  if (spots) {
    out.push({ d: xf(circle(-12, -46, 4.5) + ' ' + circle(10, -52, 3.5) + ' ' + circle(14, -40, 4) + ' ' + circle(-2, -38, 2.8) + ' ' + circle(-20, -36, 2.6), t), clip: xf(cap, t) });
  }
  out.push({ d: xf('M-6 -29 L-8 -22 M0 -28 L0 -20 M6 -29 L8 -22', t), w: 0.55 }, { d: xf('M-8 -12 Q0 -9 8 -12', t), w: 0.6 });
  return out;
}
function acorn(x: number, y: number, s: number, rot: number): Piece[] {
  const t: Tf = { x, y, s, rot };
  const nut = 'M-9 -6 C-9 10 -3 18 0 20 C3 18 9 10 9 -6Z';
  const capd = 'M-12 -6 C-12 -18 12 -18 12 -6 Q0 -2 -12 -6Z';
  return [{ d: xf(nut, t), clip: hole(xf(capd, t)) }, { d: xf(capd, t) }, { d: xf('M0 -17 L1 -23', t), w: 1 }, { d: xf('M-8 -9 L-3 -4 M0 -13 L3 -5 M8 -9 L4 -4', t), w: 0.5 }];
}
/** A tree trunk with bark lines, knots and stubs of branches. Left edge xl, right edge xr, from y0 down to y1, flaring at the foot. */
function trunk(xl: number, xr: number, y0: number, y1: number, seed: number, flare = 14): { d: string; bark: Piece[] } {
  const r = rng(seed);
  const wob = () => (r() - 0.5) * 6;
  const d = `M${pt(xl, y0)} L${pt(xr, y0)} C${pt(xr + wob(), y0 + (y1 - y0) * 0.3)} ${pt(xr + wob(), y0 + (y1 - y0) * 0.6)} ${pt(xr - 1, y1 - 30)} C${pt(xr + 2, y1 - 12)} ${pt(xr + flare * 0.8, y1 - 4)} ${pt(xr + flare, y1)} L${pt(xl - flare, y1)} C${pt(xl - flare * 0.8, y1 - 4)} ${pt(xl - 2, y1 - 12)} ${pt(xl + 1, y1 - 30)} C${pt(xl + wob(), y0 + (y1 - y0) * 0.6)} ${pt(xl + wob(), y0 + (y1 - y0) * 0.3)} ${pt(xl, y0)}Z`;
  const bark: Piece[] = [];
  const w = xr - xl;
  const n = Math.max(2, Math.round(w / 15));
  let lines = '';
  for (let i = 1; i < n; i++) {
    const x = xl + (w * i) / n;
    const a = wob(); const b = wob();
    const yb = Math.max(y0, 56);
    lines += `M${pt(x + wob() * 0.5, yb)} C${pt(x + a, yb + (y1 - yb) * 0.3)} ${pt(x + b, yb + (y1 - yb) * 0.65)} ${pt(x + (i % 2 ? -2 : 2), y1 - 6)} `;
  }
  bark.push({ d: lines.trim(), w: 0.8 });
  // short bark cracks between the long lines
  let cr = '';
  for (let k = 0; k < Math.round((y1 - Math.max(y0, 56)) / 34) - 1; k++) {
    const y = Math.max(y0, 56) + 14 + k * 34 + r() * 14;
    const x = xl + 4 + r() * Math.max(2, w - 16);
    cr += `M${pt(x, y)} q${pt(3, 8)} ${pt(-1, 16)} `;
  }
  bark.push({ d: cr.trim(), w: 0.6 });
  return { d, bark };
}

/** a fern: a curved stem with pairs of little leaves */
function fern(x: number, y: number, len: number, ang: number, n = 7): Piece[] {
  const T: Tf = { x, y, rot: ang };
  const out: Piece[] = [{ d: xf(`M0 0 Q${r1(len * 0.12)} ${r1(-len * 0.5)} 0 ${r1(-len)}`, T) }];
  for (let i = 1; i <= n; i++) {
    const t = i / (n + 1);
    const sx = len * 0.12 * 2 * t * (1 - t);
    const sy = -len * t;
    const ll = (len * 0.3) * (1 - t * 0.6);
    for (const s of [-1, 1]) out.push({ d: xf(xf(leafShape(ll, ll * 0.45), { x: sx, y: sy, rot: s * 62 }), T) });
  }
  out.push({ d: xf(xf(leafShape(len * 0.18, len * 0.09), { x: 0, y: -len, rot: 0 }), T) });
  return out;
}

// ============================ 2. the fox in the autumn forest ============================
const FX_HEAD = sym('M200 140 C178 140 152 150 140 170 C126 174 114 188 110 206 C124 204 134 208 140 216 C130 224 127 236 131 248 C146 244 158 248 166 256 C178 270 190 274 200 274');
const FX_WHITE = sym('M200 240 C176 228 158 214 140 216 C130 224 127 236 131 248 C146 244 158 248 166 256 C178 270 190 274 200 274');
const FX_EAR_L = 'M150 168 C138 136 134 100 148 74 C172 84 192 106 198 142Z';
const FX_EAR_R = mirrorX(FX_EAR_L);
const FX_IN_L = 'M156 152 C150 130 148 110 154 94 C168 104 180 120 186 142Z';
const FX_IN_R = mirrorX(FX_IN_L);
const FX_BODY = sym('M200 250 C170 250 146 266 136 296 C122 322 112 348 112 372 C112 388 130 394 160 394 L200 394');
const FX_BIB = sym('M200 262 C178 266 170 290 176 318 C180 340 192 354 200 362');
const FX_LEG_L = 'M170 326 Q181 318 193 326 L193 382 C203 384 204 396 196 397 L168 397 C158 396 159 384 170 382Z';
const FX_LEG_R = mirrorX(FX_LEG_L);
const FX_TAIL = 'M256 376 C300 396 352 372 362 316 C368 272 352 236 340 204 C324 226 312 258 296 290 C284 316 268 334 252 342Z';
const FX_HAUNCH_L = blob(142, 352, 26, 34, 4, 0.04, 8);
const FX_FT: Tf = { x: 36, y: 46, s: 0.82 };

function foxScene(): Lesson {
  const F = (ps: Piece[]): Piece[] => ps.map((p) => mv(p, FX_FT));
  const eye = (x: number, flip: boolean): Piece[] => [
    P(ellipsePath(x, 198, 11.5, 13.5)), P(circle(x, 199, 7.8), 0.8), spot(x + (flip ? -0.8 : 0.8), 201, 3.6), P(circle(x + (flip ? -3.6 : 3.6), 194.8, 1.6), 0.5),
    P(`M${pt(x - 15, 177)} Q${pt(x, 169)} ${pt(x + 15, 176)}`, 0.9),
  ];
  const tailT = xf(FX_TAIL, FX_FT);
  const headS = xf(FX_HEAD, FX_FT);

  // the canopy
  let can = 'M-4 -4 H404 V36';
  const n = 9;
  const step = 408 / n;
  for (let i = 0; i < n; i++) can += ` A${r1(step * 0.62)} ${r1(step * 0.62)} 0 0 1 ${pt(404 - step * (i + 1), 36 + ((i % 3) - 1) * 2)}`;
  can += ' L-4 -4Z';
  const CAN = can;
  // trunks
  const t1 = trunk(-6, 50, -4, 352, 31, 18);
  const t2 = trunk(78, 98, -4, 326, 33, 8);
  const t3 = trunk(354, 410, -4, 356, 35, 18);
  const t4 = trunk(310, 330, -4, 328, 37, 8);
  const trunkFronts = [CAN];
  const GLY = [334, 331, 329, 330, 332, 333, 331, 329, 330, 332, 334, 332, 330, 329, 331, 333, 332, 330, 329, 331, 332, 333];
  const GL = ground(GLY);

  const steps: Piece[][] = [];
  steps.push(F([P(FX_HEAD)]));
  steps.push(F([cut(FX_EAR_L, [FX_HEAD]), cut(FX_EAR_R, [FX_HEAD])]));
  steps.push(F([cut(FX_BODY, [FX_HEAD])]));
  steps.push(F([cut(FX_TAIL, [FX_BODY])]));
  steps.push(F([cut(FX_LEG_L, [FX_HEAD]), cut(FX_LEG_R, [FX_HEAD])]));
  steps.push(F([cut(FX_BIB, [FX_HEAD, FX_LEG_L, FX_LEG_R].slice(0, 1)), P(FX_HAUNCH_L), P(mirrorX(FX_HAUNCH_L))]));
  steps.push(F([cut(FX_IN_L, [FX_HEAD]), cut(FX_IN_R, [FX_HEAD])]));
  steps.push(F([...eye(168, false), ...eye(232, true)]));
  steps.push(F([P('M140 216 C158 214 176 228 200 240'), P(mirrorX('M140 216 C158 214 176 228 200 240')), { d: 'M188 232 Q200 226 212 232 Q210 244 200 249 Q190 244 188 232Z', dot: true }, P('M200 249 V258 M200 258 Q190 268 180 260 M200 258 Q210 268 220 260', 0.9)]));
  steps.push(F([pat.fur(FX_WHITE, 9, 0, 0.55), spot(186, 250, 1.4), spot(176, 246, 1.4), spot(214, 250, 1.4), spot(224, 246, 1.4)]));
  const earHatch = (inn: string): Piece => ({ ...pat.hatch(inn, 70, 4.5, 0.5), clip: inn });
  steps.push(F([earHatch(FX_IN_L), earHatch(FX_IN_R), pat.fur(FX_HEAD, 10, 20, 0.5)].slice(0, 2)));
  steps.push(F([
    P('M160 142 L156 152 M172 138 L170 150 M188 136 L187 148 M212 136 L213 148 M228 138 L230 150 M240 142 L244 152', 0.7),
    P('M118 206 L130 210 M120 232 L134 230', 0.6), P('M282 206 L270 210 M280 232 L266 230', 0.6),
  ]));
  steps.push(F([pat.fur(FX_BIB, 9, 0, 0.55), fur(FX_TAIL, { x: 292, y: 200, w: 80, h: 200 }, 11, 18, 0.55), { d: 'M308 238 Q334 266 366 244', clip: FX_TAIL, w: 0.9 }]));
  const sock = (leg: string, x0: number, x1: number): Piece => {
    let d = '';
    for (let y = 372; y < 398; y += 5) d += `M${x0} ${y} H${x1} `;
    return { d: d.trim(), clip: leg, w: 0.5 };
  };
  steps.push(F([P('M170 370 Q181 374 193 370', 0.9), sock(FX_LEG_L, 150, 206), P(mirrorX('M170 370 Q181 374 193 370'), 0.9), sock(FX_LEG_R, 194, 250), P('M172 392 V397 M181 393 V397 M189 392 V397', 0.5), P('M228 392 V397 M219 393 V397 M211 392 V397', 0.5)]));
  steps.push(F([pat.fur(FX_HAUNCH_L, 9, 30, 0.5), pat.fur(mirrorX(FX_HAUNCH_L), 9, -30, 0.5), P('M132 392 V397 M142 394 V397 M152 394 V397', 0.5), P('M268 392 V397 M258 394 V397 M248 394 V397', 0.5)]));
  // forest
  const t1b = trunk(-6, 38, -4, 342, 31, 10);
  const t3b = trunk(362, 410, -4, 342, 35, 12);
  const t2b = trunk(78, 98, -4, 338, 33, 7);
  const t4b = trunk(310, 330, -4, 338, 37, 7);
  const TAILS = xf(FX_TAIL, FX_FT);
  const BODYS = xf(FX_BODY, FX_FT);
  steps.push([P(CAN), pat.leaves(CAN, 20, 0.55)]);
  steps.push([cut(t1b.d, [CAN]), cut(t3b.d, [CAN]), ...t1b.bark, ...t3b.bark]);
  steps.push([cut(t2b.d, [CAN]), cut(t4b.d, [CAN, TAILS]), ...t2b.bark, ...t4b.bark.map((p) => cut(p.d, [TAILS], p.w))]);
  steps.push([cut(GL, [t1b.d, t2b.d, t3b.d, BODYS, TAILS])]);
  // branches with leaves
  steps.push([
    P('M96 84 C112 86 128 80 142 66 L147 72 C132 92 114 98 96 98'),
    ...roundLeaf(152, 62, 0.5, 60), ...roundLeaf(160, 78, 0.45, 100), ...roundLeaf(142, 58, 0.4, 10),
    P('M311 92 C304 94 296 88 288 74 L283 80 C292 98 302 106 311 106'),
    ...roundLeaf(278, 70, 0.5, -60), ...roundLeaf(270, 86, 0.45, -100), ...roundLeaf(288, 64, 0.4, -10),
  ]);
  // falling leaves
  steps.push([...mapleLeaf(116, 140, 0.8, 30), ...oakLeaf(296, 150, 0.8, -25), ...roundLeaf(60, 170, 0.7, 60)]);
  steps.push([...mapleLeaf(342, 200, 0.7, -40), ...oakLeaf(200, 84, 0.5, 150), ...mapleLeaf(236, 70, 0.45, 20), ...roundLeaf(112, 250, 0.55, -20), ...roundLeaf(304, 196, 0.5, 100)]);
  // the ground
  steps.push([...mushroom(88, 396, 0.95, -6)]);
  steps.push([...mushroom(40, 396, 0.55, 8), ...mushroom(366, 396, 0.75, -8), ...mushroom(130, 398, 0.4, 14, false)]);
    steps.push([...acorn(270, 390, 0.75, 30), ...acorn(294, 388, 0.55, -20), ...mapleLeaf(172, 392, 0.4, 70), ...oakLeaf(232, 392, 0.42, -40), ...roundLeaf(326, 386, 0.45, 40)]);
  steps.push([...fern(24, 356, 44, -15, 6), ...fern(346, 350, 40, 20, 6), tuft(120, 344, 0.7), tuft(300, 346, 0.7)]);
  return { id: 'nature-fox-forest', af: 'Jakkals in die herfsbos', en: 'Fox in the autumn forest', level: 4, size: 400, steps: steps.filter((s) => s.length) };
}

// ---------- garden flowers ----------
/** A tulip: stem, three petals (the middle one in front) and two long leaves. (x, y) is the foot of the stem, h the height of the stem. */
function tulip(x: number, y: number, h: number, s = 1, lean = 0): Piece[] {
  const hx = x + lean;
  const hy = y - h;
  const T: Tf = { x: hx, y: hy, s, rot: lean * 0.6 };
  const Lp = 'M-14 0 C-19 -14 -14 -28 -8 -35 C-4 -26 -2 -12 0 3 C-6 5 -11 4 -14 0Z';
  const Cp = 'M-9 3 C-13 -14 -5 -30 0 -41 C5 -30 13 -14 9 3 C4 7 -4 7 -9 3Z';
  const out: Piece[] = [stem(x, y, hx, hy + 6 * s, lean * 0.5)];
  out.push(cut(xf(Lp, T), [xf(Cp, T)]), cut(xf(Lp, { ...T, flip: true }), [xf(Cp, T)]), { d: xf(Cp, T) });
  out.push({ d: xf('M0 -4 L0 -30 M-5 -6 Q-6 -20 -2 -30 M5 -6 Q6 -20 2 -30', T), w: 0.5 });
  return out;
}
/** A sunflower: round petals ring, a big centre with seeds. */
function sunflower(x: number, y: number, r: number, rot = 0): Piece[] {
  const cr = r * 0.5;
  const dsk = circle(x, y, cr);
  return [...daisy(x, y, r, 15, rot, 0.5).slice(0, 1), P(dsk), P(circle(x, y, cr * 0.55), 0.6), pat.dots(dsk, 6.2, 1.2)];
}
/** A bee. */
function bee(x: number, y: number, s: number, rot = 0): Piece[] {
  const T: Tf = { x, y, s, rot };
  const body = ellipsePath(0, 0, 20, 13);
  const bands = 'M-6 -13 Q-9 0 -6 13 M5 -13 Q8 0 5 13';
  return [
    { d: xf('M-6 -12 C-14 -34 4 -36 6 -14Z', T) }, { d: xf('M4 -12 C6 -34 24 -30 14 -10Z', T) },
    { d: xf(body, T) }, { d: xf(bands, T), clip: xf(body, T), w: 0.9 },
    { d: xf(`M-4 -4 H-4 M-8 -2 L-10 6 M-1 -2 L-3 6`.slice(0, 0) || 'M-19 0 L-27 3 L-19 5', T), w: 0.9 },
    { d: xf(circle(24, -2, 9), T) }, { ...spot(0, 0, 0.1), d: xf(circle(27, -4, 1.8), T), dot: true },
    { d: xf('M30 -9 Q36 -18 41 -14 M26 -10 Q28 -20 34 -22', T), w: 0.8 },
    { d: xf('M26 2 Q30 5 33 1', T), w: 0.7 },
  ];
}
/** A ladybird seen from above. */
function ladybird(x: number, y: number, s: number, rot: number): Piece[] {
  const T: Tf = { x, y, s, rot };
  const body = ellipsePath(0, 0, 11, 9);
  return [
    { d: xf(body, T) }, { d: xf('M-11 0 H11', T), clip: xf(body, T), w: 0.8 }, { d: xf(circle(-4, -4, 1.8) + ' ' + circle(4, -4, 1.8) + ' ' + circle(-5, 4, 1.8) + ' ' + circle(5, 4, 1.8), T), dot: true },
    { d: xf('M11 -4 C17 -4 17 4 11 4Z', T) },
  ];
}
/** A dotted flight path: small dots along a curve. */
function trail(x0: number, y0: number, cx: number, cy: number, x1: number, y1: number, n = 10, r = 1.6): Piece {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const t = i / n; const u = 1 - t;
    const px = u * u * x0 + 2 * u * t * cx + t * t * x1;
    const py = u * u * y0 + 2 * u * t * cy + t * t * y1;
    d += circle(px, py, r) + ' ';
  }
  return { d: d.trim(), dot: true };
}
/** A hedge: a band with a scalloped top between y0 (top of bumps) and y1 (bottom). */
function hedgeBand(y0: number, y1: number, n: number, bump = 0.6): string {
  const step = 408 / n;
  let d = `M-4 ${y1} L-4 ${y0 + 10}`;
  for (let i = 0; i < n; i++) d += ` A${r1(step * bump)} ${r1(step * bump)} 0 0 1 ${pt(-4 + step * (i + 1), y0 + 10 + ((i % 3) - 1) * 3)}`;
  return d + ` L404 ${y1}Z`;
}

function butterflyGarden(): Lesson {
  const steps: Piece[][] = [];
  // big butterfly in the middle
  steps.push(butterfly(200, 140, 1.05, 0, 0));
  steps.push(butterflyDetails(200, 140, 1.05, 0, 0, 4));
  steps.push(butterfly(70, 98, 0.5, -24, 1));
  steps.push(butterflyDetails(70, 98, 0.5, -24, 1, 2.6));
  steps.push(butterfly(334, 104, 0.55, 24, 2));
  steps.push(butterflyDetails(334, 104, 0.55, 24, 2, 2.8));
  // sky
  const sun = sunRays(200, 38, 17, 12, 1.7);
  steps.push([P(sun.disc), P(sun.rays), ...sunFace(200, 38, 17)]);
  steps.push([P(cloud(30, 44, 92, 18)), P(cloud(292, 58, 90, 18)), P(cloud(130, 22, 52, 10))]);
  // garden
  const HED = hedgeBand(220, 262, 10, 0.62);
  steps.push([P(HED), pat.leaves(HED, 26, 0.55)]);
  steps.push([...sunflower(44, 186, 29, 0), stem(44, 340, 44, 214, 4)]);
  steps.push([...sunflower(356, 182, 27, 8), stem(356, 340, 356, 209, -4)]);
  steps.push([...leaf(44, 316, -60, 34, 12), ...leaf(44, 290, 62, 30, 11), ...leaf(356, 312, 60, 34, 12), ...leaf(356, 284, -62, 30, 11)]);
  steps.push([...tulip(100, 336, 24, 0.85, -4), ...tulip(152, 334, 22, 0.8, 3), ...tulip(250, 334, 24, 0.85, -3), ...tulip(302, 336, 24, 0.85, 4)]);
  steps.push([...spike(202, 340, 203, 270, 7, 8, 3), ...leaf(202, 338, -60, 24, 8), ...leaf(202, 338, 60, 24, 8)]);
  steps.push([...daisy(64, 306, 14, 8, 5), stem(64, 320, 64, 346, 2), ...daisy(340, 304, 14, 8, 14), stem(340, 318, 340, 346, -2)]);
  steps.push([...leaf(64, 346, -55, 22, 8), ...leaf(64, 346, 55, 22, 8), ...leaf(340, 346, -55, 22, 8), ...leaf(340, 346, 55, 22, 8)]);
  steps.push([...daisy(30, 372, 14, 8, 0), ...daisy(84, 368, 13, 8, 12), ...daisy(130, 374, 12, 8, 20), ...daisy(176, 384, 11, 8, 6)]);
  steps.push([...daisy(228, 380, 14, 8, 8), ...daisy(274, 370, 13, 8, 0), ...daisy(322, 378, 12, 8, 17), ...daisy(372, 368, 14, 8, 4)]);
  steps.push([...leafPair(30, 398, 22, 9, 62), ...leafPair(84, 396, 20, 8, 60), ...leafPair(176, 400, 16, 7, 60), ...leafPair(274, 396, 20, 8, 60), ...leafPair(372, 396, 22, 9, 62)]);
  steps.push([...ladybird(126, 392, 1, 20), ...ladybird(238, 354, 0.8, -30)]);
  steps.push([...bee(112, 196, 0.6, -10), trail(40, 232, 70, 190, 90, 202, 7), ...bee(302, 208, 0.55, 8), trail(250, 188, 270, 224, 280, 210, 6)]);
  steps.push([tuft(110, 266, 0.8), tuft(190, 264, 0.8), tuft(270, 266, 0.8), tuft(14, 266, 0.7), tuft(388, 266, 0.7), tuft(128, 345, 0.7), tuft(205, 358, 0.7), tuft(300, 352, 0.7)]);
  return { id: 'nature-butterfly-garden', af: 'Skoenlappertuin', en: 'Butterfly garden', level: 4, size: 400, steps };
}

// ============================ 4. the peacock ============================
const PC_C: Pt = [200, 296];
const PC_SILH = sym('M200 179 C187 179 179 189 179 201 C179 213 187 221 192 228 C193 238 192 248 188 256 C170 266 158 290 157 322 C156 352 176 374 200 378');
function symOpen(left: string, axis = 200): string {
  return `${left} ${mirrorX(rev(left), axis).replace(/^M[^LCQAZ]*/, '')}`;
}
/** one feather of the fan, pointing at angle a (0 = up), from radius r0 to the tip at r1; returns its outline (open at the base), eye rings and barbs */
function fanFeather(a: number, r0: number, r1: number, wmax: number, eyeAt: number, eyeS: number): { out: string; full: string; eye: Piece[]; barbs: string } {
  const T: Tf = { x: PC_C[0], y: PC_C[1], rot: a };
  const bw = r0 * 0.137;
  const left = `M${-bw} ${-r0} C${r1 * -0.1 - bw * 0.6} ${-(r0 + (r1 - r0) * 0.25)} ${-wmax * 1.05} ${-(r0 + (r1 - r0) * 0.55)} ${-wmax} ${-(r0 + (r1 - r0) * 0.72)} C${-wmax * 0.9} ${-(r0 + (r1 - r0) * 0.88)} ${-wmax * 0.35} ${-r1 + 3} 0 ${-r1}`;
  const outLocal = symOpen(left, 0);
  const eyeY = -eyeAt;
  const eye: Piece[] = [
    { d: xf(ellipsePath(0, eyeY, 12 * eyeS, 16.5 * eyeS), T) },
    { d: xf(ellipsePath(0, eyeY, 7.4 * eyeS, 10.6 * eyeS), T) },
    { d: xf(ellipsePath(0, eyeY + 1, 3.4 * eyeS, 5 * eyeS), T), dot: true },
  ];
  let barbs = '';
  for (let r = r0 + 16; r < eyeAt - 26 * eyeS; r += 17) barbs += `M0 ${-r} L${-12} ${-r - 9} M0 ${-r} L12 ${-r - 9} `;
  return { out: xf(outLocal, T), full: xf(outLocal + 'Z', T), eye, barbs: xf(barbs.trim(), T) };
}
function peacock(): Lesson {
  const steps: Piece[][] = [];
  const N = 13;
  const R0 = 84;
  const fs = Array.from({ length: N }, (_, k) => fanFeather((k - 6) * 13.6, R0, 188 - Math.abs(k - 6) * 1.2, 20.5, 150 - Math.abs(k - 6) * 1.2 + (k === 6 ? 14 : Math.abs(k - 6) === 1 ? 6 : 0), 1));
  const band = `M${pt(PC_C[0] - R0, PC_C[1])} A${R0} ${R0} 0 0 1 ${pt(PC_C[0] + R0, PC_C[1])} A${R0} 36 0 0 1 ${pt(PC_C[0] - R0, PC_C[1])}Z`;
  const WING_L = 'M176 272 C166 294 164 332 172 360 C175 368 181 372 185 369 C183 340 184 300 187 276 C184 270 180 270 176 272Z';
  const WING_R = mirrorX(WING_L);
  const BREAST = sym('M200 246 C192 264 190 294 190 326 C190 350 194 366 200 372');
  const GLY = [350, 348, 349, 351, 352, 350, 349, 351, 352, 350, 349, 348, 350, 352, 351, 349, 350, 352, 351, 350, 349, 349];
  const GL = ground(GLY);
  // body
  steps.push([P(PC_SILH)]);
  steps.push([P('M193 216 L200 232 L207 216Z'), P(circle(191, 204, 3.6), 0.7), P(circle(209, 204, 3.6), 0.7), spot(191, 205, 1.7), spot(209, 205, 1.7), P('M180 196 Q200 186 220 196', 0.7)]);
  steps.push([P('M200 180 L200 166 M197 181 L192 170 M203 181 L208 170'), P(ellipsePath(200, 159, 4.5, 7)), P(ellipsePath(191, 163, 4, 6)), P(ellipsePath(209, 163, 4, 6))]);
  steps.push([P(WING_L), P(WING_R), P(BREAST)]);
  steps.push([pat.fur(WING_L, 9, 8, 0.55), pat.fur(WING_R, 9, -8, 0.55), pat.fur(BREAST, 8, 0, 0.5)]);
  steps.push([P('M186 372 V392 M174 392 H198 M214 372 V392 M202 392 H226', 1), P('M174 392 L168 396 M186 392 L186 398 M198 392 L204 396 M202 392 L196 396 M214 392 L214 398 M226 392 L232 396', 0.9)]);
  // fan, back to front
  const fronts = (k: number): string[] => {
    const f: string[] = [PC_SILH];
    if (k < 6) f.push(fs[k + 1].full);
    else if (k > 6) f.push(fs[k - 1].full);
    return f;
  };
  steps.push([cut(band, [PC_SILH]), { ...pat.scales(band, 17, 0.55), clip: band }]);
  const fanPieces = (ks: number[]): Piece[] => ks.map((k) => cut(fs[k].out, fronts(k)));
  steps.push(fanPieces([6, 5, 7]));
  steps.push(fanPieces([4, 8, 3, 9]));
  steps.push(fanPieces([2, 10, 1, 11, 0, 12]));
  steps.push([...fs[6].eye, ...fs[5].eye, ...fs[7].eye]);
  steps.push([4, 8, 3, 9].flatMap((k) => fs[k].eye));
  steps.push([2, 10, 1, 11, 0, 12].flatMap((k) => fs[k].eye));
  steps.push(fs.map((f) => ({ d: f.barbs, clip: f.full, w: 0.55 })).slice(0, 7));
  steps.push(fs.map((f) => ({ d: f.barbs, clip: f.full, w: 0.55 })).slice(7));
  // the garden
  const bushL = puff(52, 330, 54, 26, 8, 0.62);
  const bushR = puff(350, 334, 56, 24, 8, 0.62);
  steps.push([cut(GL, [PC_SILH, band])]);
  steps.push([P(bushL), pat.leaves(bushL, 16, 0.5), P(bushR), pat.leaves(bushR, 16, 0.5)]);
  steps.push([...spike(22, 308, 20, 232, 8, 9, 5), ...leaf(22, 306, -50, 26, 9), ...spike(382, 314, 380, 240, 8, 9, -5), ...leaf(382, 312, 50, 26, 9)]);
  steps.push([...daisy(110, 340, 12, 10, 0), stem(110, 352, 110, 354, 0), ...daisy(292, 340, 12, 10, 8), ...daisy(250, 366, 10, 9, 0), ...daisy(150, 368, 10, 9, 14), ...daisy(34, 376, 13, 10, 4), ...daisy(368, 376, 13, 10, 12)]);
  steps.push([...pebble(70, 388, 16, 8, 41, 2), ...pebble(104, 384, 11, 7, 42, 1), ...pebble(300, 388, 15, 8, 43, 3), ...pebble(334, 392, 11, 6, 44, 0)]);
  steps.push([tuft(130, 358, 0.8), tuft(270, 358, 0.8), tuft(16, 360, 0.8), tuft(392, 358, 0.8), tuft(86, 366, 0.6), tuft(316, 368, 0.6)]);
  // sky
  const sun = sunRays(54, 52, 22, 12, 1.7);
  steps.push([P(sun.disc), P(sun.rays), ...sunFace(54, 52, 22)]);
  steps.push([P(cloud(250, 62, 100, 20)), P(cloud(128, 38, 70, 14)), P(cloud(332, 112, 56, 12))]);
  steps.push([...peaBranch()]);
  return { id: 'nature-peacock-fan', af: 'Pou met sy groot waaier', en: 'Peacock with a full fan', level: 4, size: 400, steps };
}

/** a blossom branch coming in from the top right */
function peaBranch(): Piece[] {
  const out: Piece[] = [P('M404 14 C370 20 340 30 316 56', 1.2)];
  const fl: Array<[number, number, number]> = [[386, 22, 11], [356, 30, 10], [334, 44, 9]];
  for (const [x, y, r] of fl) out.push(...petalFlower(x, y, r, 5, 12, 0.3));
  out.push(...leaf(372, 24, 150, 22, 9), ...leaf(346, 34, 120, 20, 8), ...leaf(322, 52, 100, 18, 7), ...leaf(380, 18, -20, 18, 7));
  return out;
}

// ============================ 5. the hedgehog among the autumn leaves ============================
/** a spiky arc along an ellipse from angle a0 to a1 (degrees, 270 = top), n spikes, each len long (as a share of the radius) */
function spikyArc(cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n: number, len: number): string {
  const step = (a1 - a0) / n;
  const P2 = (a: number, k: number): string => pt(cx + rx * k * Math.cos(a * RAD), cy + ry * k * Math.sin(a * RAD));
  let d = `M${P2(a0, 1)}`;
  for (let i = 0; i < n; i++) {
    const a = a0 + step * i;
    d += ` L${P2(a + step * 0.5, 1 + len)} L${P2(a + step, 1)}`;
  }
  return d;
}
/** an apple: (x, y) the middle, r the size; returns its shape, its stem+leaf and its shine */
function appleParts(x: number, y: number, r: number, rot = 0): { body: string; extra: Piece[] } {
  const T: Tf = { x, y, rot };
  const k = r;
  const body = `M0 ${-0.62 * k} C${0.5 * k} ${-1.1 * k} ${1.2 * k} ${-0.3 * k} ${0.95 * k} ${0.45 * k} C${0.7 * k} ${1.05 * k} ${0.25 * k} ${1.05 * k} 0 ${0.85 * k} C${-0.25 * k} ${1.05 * k} ${-0.7 * k} ${1.05 * k} ${-0.95 * k} ${0.45 * k} C${-1.2 * k} ${-0.3 * k} ${-0.5 * k} ${-1.1 * k} 0 ${-0.62 * k}Z`;
  const extra: Piece[] = [
    { d: xf(`M0 ${-0.62 * k} Q${0.1 * k} ${-1.0 * k} ${0.28 * k} ${-1.25 * k}`, T), w: 1 },
    { d: xf(`M${0.2 * k} ${-1.05 * k} C${0.5 * k} ${-1.5 * k} ${0.95 * k} ${-1.4 * k} ${1.1 * k} ${-1.2 * k} C${0.9 * k} ${-0.95 * k} ${0.5 * k} ${-0.9 * k} ${0.2 * k} ${-1.05 * k}Z`, T), w: 0.9 },
    { d: xf(`M${-0.62 * k} ${-0.05 * k} Q${-0.66 * k} ${-0.5 * k} ${-0.32 * k} ${-0.68 * k}`, T), w: 0.7 },
  ];
  return { body: xf(body, T), extra };
}
const HH_DOME = (() => {
  const top = spikyArc(214, 302, 120, 126, 180, 360, 17, 0.1);
  return `${top} C322 318 270 326 214 326 C160 326 108 318 94 302Z`;
})();
const HH_FACE = 'M54 298 C62 280 88 264 116 262 C146 260 176 270 186 292 C192 310 178 322 148 324 C112 326 66 318 54 298Z';
const HH_FOOT_F = 'M104 316 C98 332 106 342 124 342 C140 342 146 332 142 318Z';
const HH_FOOT_B = 'M268 318 C262 334 272 342 292 342 C308 342 314 330 308 318Z';

function hedgehog(): Lesson {
  const steps: Piece[][] = [];
  const UP = (ps: Piece[]): Piece[] => ps.map((p) => mv(p, { x: 0, y: -24 }));
  const EAR = ellipsePath(148, 262, 13, 11);
  const A1 = appleParts(190, 164, 22, -6);
  const A2 = appleParts(262, 180, 19, 10);
  const tk = trunk(-6, 30, 56, 338, 51, 14);
  const TRUNK = tk.d;
  const CROWN = puff(34, 62, 94, 52, 9, 0.62);
  const GLY = [338, 336, 335, 336, 338, 337, 335, 336, 338, 337, 335, 336, 338, 337, 336, 336, 338, 337, 336, 336, 337, 337];
  const GL = ground(GLY);
  const hill = spline([[-2, 238], [60, 214], [130, 218], [200, 238], [270, 232], [340, 216], [402, 222]], false);
  const BUSH = puff(378, 312, 36, 34, 8, 0.62);
  // body
  steps.push(UP([cut(HH_DOME, [A1.body, A2.body, HH_FACE, EAR])]));
  steps.push(UP([cut(HH_FACE, [EAR]), P(EAR), P(ellipsePath(148, 263, 6, 5), 0.6)]));
  steps.push(UP([P(circle(112, 283, 9)), spot(110.5, 284.5, 4.6), P(circle(115, 280, 1.6), 0.5), P('M98 270 Q112 262 128 270', 0.8)]));
  steps.push(UP([{ d: 'M49 296 C49 290 54 286 59 287 C65 288 66 297 61 301 C56 304 49 302 49 296Z', dot: true }, P('M62 307 Q88 322 118 310'), P(circle(138, 300, 7), 0.5), spot(78, 296, 1.5), spot(86, 291, 1.5), spot(80, 303, 1.5)]));
  steps.push(UP([cut(HH_FOOT_F, [HH_FACE]), cut(HH_FOOT_B, [HH_DOME]), P('M114 336 V342 M124 338 V343 M134 336 V342', 0.7), P('M278 338 V343 M290 339 V344 M301 337 V342', 0.7)]));
  steps.push(UP([P(A1.body), ...A1.extra, P(A2.body), ...A2.extra]));
  // spines: rows of short quills
  let rows = '';
  const rowK: Array<[number, number, number]> = [[0.3, 0.5, 0], [0.55, 0.76, 3.5], [0.81, 1.0, 0]];
  for (const [k0, k1, off] of rowK) {
    for (let a = 188 + off; a < 356; a += 7) {
      const A = a * RAD;
      rows += `M${pt(214 + 120 * k0 * Math.cos(A), 302 + 126 * k0 * Math.sin(A))} L${pt(214 + 120 * k1 * Math.cos(A + 0.03), 302 + 126 * k1 * Math.sin(A + 0.03))} `;
    }
  }
  steps.push(UP([cut(rows.trim(), [A1.body, A2.body, HH_FACE, EAR], 0.8)]));
  // sky and hills
  const sun = sunRays(336, 52, 24, 12, 1.7);
  steps.push([P(sun.disc), P(sun.rays), ...sunFace(336, 52, 24)]);
  steps.push([P(cloud(166, 46, 92, 20)), P(cloud(264, 110, 70, 14)), P(cloud(96, 128, 60, 12))]);
  steps.push(UP([cut(hill, [HH_DOME, TRUNK, BUSH])]));
  steps.push([P(TRUNK), ...tk.bark, P(ellipsePath(14, 190, 5, 8), 0.8), P('M30 150 C48 146 58 136 68 120 L62 114 C54 128 44 134 30 136', 0.9)]);
  steps.push([P(CROWN), pat.leaves(CROWN, 18, 0.55)]);
  steps.push([...appleHang(20, 86, 9), ...appleHang(60, 100, 8), ...appleHang(92, 70, 8)]);
  steps.push(UP([P(BUSH), pat.leaves(BUSH, 12, 0.5), P(circle(370, 296, 4.5), 0.7), P(circle(388, 308, 4.5), 0.7), P(circle(366, 322, 4.5), 0.7), P(circle(392, 288, 4), 0.7)]));
  steps.push(UP([cut(GL, [HH_FOOT_F, HH_FOOT_B, BUSH])]));
  // ground things
  const ap1 = appleParts(176, 376, 16, 20);
  const ap2 = appleParts(238, 388, 13, -30);
  steps.push([P(ap1.body), ...ap1.extra, P(ap2.body), ...ap2.extra]);
  steps.push([...mushroom(88, 398, 0.95, -4), ...mushroom(330, 398, 0.6, 8)]);
  steps.push([...mapleLeaf(40, 366, 0.6, 30), ...oakLeaf(140, 380, 0.5, -30), ...roundLeaf(214, 366, 0.5, 70), ...mapleLeaf(284, 376, 0.55, -50), ...oakLeaf(368, 372, 0.55, 20), ...roundLeaf(16, 392, 0.45, -10)]);
  steps.push([...mapleLeaf(170, 90, 0.6, 30), ...oakLeaf(236, 76, 0.5, -25), ...roundLeaf(300, 150, 0.55, 60), ...mapleLeaf(110, 118, 0.5, -40), ...roundLeaf(60, 190, 0.5, 20)]);
  steps.push([tuft(150, 322, 0.8), tuft(250, 320, 0.8), tuft(330, 330, 0.7), tuft(58, 330, 0.7), ...daisyBits()]);
  return { id: 'nature-hedgehog-autumn', af: 'Krimpvarkie in die herfs', en: 'Hedgehog in autumn', level: 4, size: 400, steps };
}
/** an apple hanging in a tree: a ring with a stalk */
function appleHang(x: number, y: number, r: number): Piece[] {
  const a = appleParts(x, y, r, 0);
  return [{ d: a.body }, ...a.extra];
}
function daisyBits(): Piece[] {
  return [...daisy(110, 352, 9, 8, 0), ...daisy(300, 350, 8, 8, 10), ...daisy(262, 372, 8, 8, 0)];
}

// ============================ 6. proteas and sugarbirds below Table Mountain ============================
/** A king protea seen from the front: a ring of long pointed bracts, a cup of shorter ones, a furry middle. */
function kingProtea(x: number, y: number, r: number, rot = 0): Piece[] {
  const out: Piece[] = [];
  const bract = (r0: number, r1: number, n: number, k: number, ro: number, spread: number): string => {
    const a = (360 / n) * k + ro - 90;
    const h = (180 / n) * spread;
    const P2 = (rad: number, ang: number): string => pt(x + rad * Math.cos(ang * RAD), y + rad * Math.sin(ang * RAD));
    const rm = r0 + (r1 - r0) * 0.55;
    return `M${P2(r0, a - h * 0.8)} C${P2(rm, a - h * 1.5)} ${P2(r1 * 0.97, a - h * 0.6)} ${P2(r1, a)} C${P2(r1 * 0.97, a + h * 0.6)} ${P2(rm, a + h * 1.5)} ${P2(r0, a + h * 0.8)}Z`;
  };
  const n1c = 14;
  const cupC = circle(x, y, r * 0.5);
  for (let k = 0; k < n1c; k++) {
    const d = bract(r * 0.34, r, n1c, k, rot, 1);
    const next = bract(r * 0.34, r, n1c, (k + 1) % n1c, rot, 1);
    out.push(cut(d, [next, cupC]));
  }
  const n2c = 10;
  const mid = circle(x, y, r * 0.22);
  for (let k = 0; k < n2c; k++) {
    const d = bract(r * 0.16, r * 0.58, n2c, k, rot + 18, 1);
    const next = bract(r * 0.16, r * 0.58, n2c, (k + 1) % n2c, rot + 18, 1);
    out.push(cut(d, [next, mid]));
  }
  out.push({ d: mid });
  out.push({ ...fur(mid, { x: x - r * 0.22, y: y - r * 0.22, w: r * 0.44, h: r * 0.44 }, 4, 20, 0.5), clip: mid });
  return out;
}
function kingProteaFine(x: number, y: number, r: number, rot = 0): Piece[] {
  // little lines down the middle of each outer bract
  let d = '';
  const n = 14;
  for (let k = 0; k < n; k++) {
    const a = ((360 / n) * k + rot - 90) * RAD;
    d += `M${pt(x + r * 0.55 * Math.cos(a), y + r * 0.55 * Math.sin(a))} L${pt(x + r * 0.9 * Math.cos(a), y + r * 0.9 * Math.sin(a))} `;
  }
  return [{ d: d.trim(), w: 0.5 }];
}
/** A pincushion protea: a round middle with pins sticking out, each with a little round end. */
function pincushion(x: number, y: number, r: number): Piece[] {
  const disc = circle(x, y, r * 0.42);
  let pins = '';
  let ends = '';
  const n = 22;
  for (let k = 0; k < n; k++) {
    const a = ((360 / n) * k) * RAD;
    const x0 = x + r * 0.42 * Math.cos(a); const y0 = y + r * 0.42 * Math.sin(a);
    const x1 = x + r * 0.88 * Math.cos(a); const y1 = y + r * 0.88 * Math.sin(a);
    pins += `M${pt(x0, y0)} L${pt(x1, y1)} `;
    ends += circle(x + r * 0.96 * Math.cos(a), y + r * 0.96 * Math.sin(a), r * 0.085) + ' ';
  }
  return [{ d: pins.trim(), w: 0.8 }, { d: ends.trim() }, { d: disc }, { d: circle(x, y, r * 0.2), w: 0.6 }, pat.dots(disc, 6, 1.1)];
}
/** A Cape sugarbird on a perch: facing right, feet at (x, y); s size (1 = about 125 long without the tail). */
function sugarbird(x: number, y: number, s: number, flip = false): { back: Piece[]; body: Piece[]; fine: Piece[]; silh: string } {
  const T: Tf = { x, y, s, flip };
  const SIL = spline([[-34, -30], [-24, -44], [-6, -52], [12, -56], [22, -68], [34, -76], [46, -72], [50, -62], [44, -54], [38, -46], [40, -34], [34, -18], [18, -8], [-2, -6], [-22, -12], [-34, -22]]);
  const silh = xf(SIL, T);
  const tail = (rot: number, len: number): string => {
    const t: Tf = { x: -26, y: -26, rot, flip: false };
    return xf(`M0 -7 C${-len * 0.3} -9 ${-len * 0.65} -2 ${-len} ${len * 0.12} C${-len * 0.66} ${len * 0.09} ${-len * 0.3} ${len * 0.05} 0 7Z`, { x: t.x, y: t.y, rot: t.rot });
  };
  const t1 = xf(tail(-10, 128), T); const t2 = xf(tail(0, 118), T); const t3 = xf(tail(11, 108), T);
  const back = [cut(t1, [t2, silh]), cut(t2, [t3, silh]), cut(t3, [silh])];
  const WING = xf('M-22 -34 C-8 -44 14 -40 22 -26 C14 -14 -6 -10 -24 -16 C-30 -22 -28 -30 -22 -34Z', T);
  const BELLY = xf(ellipsePath(8, -20, 20, 7), T);
  const VENT = xf('M-34 -22 C-38 -16 -32 -10 -24 -12 C-26 -16 -30 -20 -34 -22Z', T);
  const body: Piece[] = [
    { d: silh },
    { d: xf('M46 -67 C62 -70 82 -62 94 -42 C80 -55 62 -59 46 -59Z', T) },
    { d: xf(circle(39, -66, 5.4), T) }, { ...spot(0, 0, 0.1), d: xf(circle(40, -66, 2.6), T), dot: true },
    { d: WING }, { d: BELLY }, { d: VENT },
    { d: xf('M-6 -6 L-8 4 M-12 4 H-2 M8 -8 L10 4 M4 4 H14', T), w: 1 },
  ];
  const fine: Piece[] = [
    pat.feathers(WING, 9, 0.5), { d: xf('M-10 -22 L-8 -17 M-2 -22 L0 -16 M6 -22 L8 -16 M14 -22 L16 -17', T), w: 0.5 },
    { d: xf('M-26 -26 L-130 8 M-26 -26 L-120 16', T), clip: t1, w: 0.5 },
    { d: xf('M-24 -40 C-18 -50 0 -52 12 -50 M20 -62 Q30 -58 36 -48', T), w: 0.6 },
  ];
  return { back, body, fine, silh };
}
function tableMountain(): { d: string; strata: Piece[]; cloud: string } {
  const GYm = (x: number): number => x;
  void GYm;
  const d = 'M18 240 C30 214 40 200 48 186 C56 172 62 164 70 152 C78 138 86 128 96 120 C140 116 190 114 230 114 C262 114 292 116 312 118 C324 130 332 144 342 160 C350 174 360 192 366 206 C372 220 376 230 380 240';
  const r = rng(77);
  let gul = '';
  const xs = [52, 80, 112, 140, 168, 196, 226, 254, 284, 312, 340];
  xs.forEach((x0, k) => {
    const y0 = 128 + (k % 3) * 6;
    const y1 = 190 + ((k * 7) % 5) * 9;
    const dx = k % 2 ? 3 : -3;
    gul += `M${pt(x0, y0)} C${pt(x0 + dx, y0 + (y1 - y0) * 0.35)} ${pt(x0 - dx, y0 + (y1 - y0) * 0.7)} ${pt(x0 + dx * 1.5, y1)} `;
  });
  let ln = '';
  for (const [y, a] of [[176, 5], [204, 6], [226, 4]]) {
    ln += `M18 ${y} C80 ${y - a} 140 ${y + a} 200 ${y} C260 ${y - a} 320 ${y - a} 380 ${y + a / 2} `;
  }
  const cliffs = gul.trim();
  const cloudShape = (() => {
    const pts: Pt[] = [[58, 134], [82, 112], [118, 98], [160, 92], [204, 90], [250, 92], [292, 98], [330, 110], [352, 128]];
    let c = `M${pt(...pts[0])}`;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1]; const b = pts[i];
      const rr = Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.7;
      c += ` A${r1(rr)} ${r1(rr)} 0 0 1 ${pt(...b)}`;
    }
    // the hanging bottom edge, right to left, in round drips
    const bot: Pt[] = [[352, 128], [336, 150], [316, 134], [292, 152], [268, 136], [244, 150], [220, 134], [196, 152], [170, 136], [146, 150], [120, 136], [96, 152], [76, 138], [58, 134]];
    for (let i = 1; i < bot.length; i++) {
      const a = bot[i - 1]; const b = bot[i];
      const rr = Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.62;
      c += ` A${r1(rr)} ${r1(rr)} 0 0 1 ${pt(...b)}`;
    }
    return c + 'Z';
  })();
  return { d, strata: [{ d: ln.trim(), clip: d, w: 0.6 }, { d: cliffs, clip: d, w: 0.8 }], cloud: cloudShape };
}
/** a restio: a tall thin reed with whorls of fine hair */
function restio(x: number, y: number, h: number, lean = 0): Piece[] {
  const out: Piece[] = [stem(x, y, x + lean, y - h, lean * 0.3)];
  for (let i = 0; i < 4; i++) {
    const yy = y - h * (0.5 + i * 0.13);
    const xx = x + lean * (0.5 + i * 0.13);
    out.push({ d: `M${pt(xx, yy)} Q${pt(xx - 6, yy - 8)} ${pt(xx - 10, yy - 8)} M${pt(xx, yy)} Q${pt(xx + 6, yy - 8)} ${pt(xx + 10, yy - 8)}`, w: 0.7 });
  }
  return out;
}
/** an erica twig: a thin stem with little bells hanging on both sides */
function erica(x: number, y: number, len: number, ang: number, n = 5): Piece[] {
  const T: Tf = { x, y, rot: ang };
  const out: Piece[] = [{ d: xf(`M0 0 Q4 ${-len * 0.5} 0 ${-len}`, T), w: 0.9 }];
  const bell = 'M0 0 C-3 2 -4 7 -5 10 Q0 12 5 10 C4 7 3 2 0 0Z';
  for (let i = 1; i <= n; i++) {
    const t = i / (n + 1);
    const sd = i % 2 ? 1 : -1;
    const sy = -len * (0.25 + 0.75 * t);
    out.push({ d: xf(xf(bell, { x: 0, y: 0, s: 0.9 }), { x: 0, y: 0 }) && xf(bell, { x: 0, y: 0 }) ? xf(xf(bell, { x: sd * 7, y: 0 }), { x: 0, y: 0 }) : '' });
    out[out.length - 1] = { d: xf(xf(bell, { x: sd * 6, y: sy }), T) };
  }
  return out;
}

function proteaScene(): Lesson {
  const steps: Piece[][] = [];
  const GY = [206, 204, 203, 202, 204, 206, 205, 203, 202, 204, 205, 206, 204, 203, 202, 204, 205, 206, 205, 204, 203, 204];
  GY[1] = 204; GY[19] = 204;
  const H1 = ground(GY);
  const MT: Tf = { x: 0, y: 86 - 114 * 0.937, sy: 0.937 };
  const mt = tableMountain();
  const mtD = xf(mt.d, MT);
  const mtClip = xf(mt.d + 'Z', MT);
  const mtCloud = xf(mt.cloud, MT);
  const bushes = [puff(28, 214, 30, 15, 7, 0.62), puff(110, 216, 26, 12, 6, 0.62), puff(296, 216, 26, 12, 6, 0.62), puff(374, 214, 30, 15, 7, 0.62)];
  const brA = 'M-4 294 Q70 292 160 282 Q166 287 160 292 Q70 304 -4 304';
  const brB = mirrorX(brA);
  const bA = sugarbird(111, 287, 0.8, false);
  const bB = sugarbird(289, 287, 0.7, true);
  // sky
  const sun = sunRays(50, 40, 18, 12, 1.7);
  steps.push([P(sun.disc), P(sun.rays), ...sunFace(50, 40, 18)]);
  steps.push([P(cloud(120, 38, 76, 15)), P(cloud(290, 34, 84, 16)), P(cloud(6, 100, 50, 10)), P(cloud(346, 96, 52, 10))]);
  // the mountain
  steps.push([cut(mtD, [mtCloud])]);
  steps.push([P(mtCloud)]);
  steps.push(mt.strata.map((p) => ({ ...mv(p, MT), clip: mtClip })));
  steps.push([cut(H1, bushes)]);
  steps.push([...bushes.flatMap((b) => [P(b), pat.leaves(b, 8, 0.5)])]);
  steps.push([...restio(8, 232, 46, 4), ...restio(394, 232, 44, -4)]);
  // birds and branches
  steps.push([P(brA), P(brB)]);
  steps.push([...bA.back, ...bB.back]);
  steps.push([...bA.body]);
  steps.push([...bB.body]);
  steps.push([...bA.fine, ...bB.fine]);
  steps.push([...leaf(30, 294, -70, 22, 8), ...leaf(64, 292, 70, 20, 7), ...leaf(138, 288, 60, 20, 8), ...leaf(370, 294, 70, 22, 8), ...leaf(336, 292, -70, 20, 7), ...leaf(262, 288, -60, 20, 8)]);
  // proteas
  const hA: Pt = [60, 376]; const hB: Pt = [340, 376]; const hC: Pt = [200, 312];
  const behind = (c: Pt, rr: number, n: number, ln: number, a0 = -160, a1 = -20): Piece[] => {
    const out: Piece[] = [];
    for (let i = 0; i < n; i++) {
      const a = a0 + ((a1 - a0) / (n - 1)) * i;
      const lf = leaf(c[0], c[1], a + 90, ln, 14, true);
      out.push(cut(lf[0].d, [circle(c[0], c[1], rr * 0.95)]), { ...lf[1] });
    }
    return out;
  };
  steps.push(behind(hA, 56, 6, 70, -150, -30));
  steps.push(behind(hB, 56, 6, 70, -150, -30));
  steps.push(behind(hC, 34, 6, 56, -170, -10));
  steps.push(kingProtea(hA[0], hA[1], 56, 5));
  steps.push(kingProtea(hB[0], hB[1], 56, 12));
  steps.push(pincushion(hC[0], hC[1], 34));
  steps.push([...kingProteaFine(hA[0], hA[1], 56, 5), ...kingProteaFine(hB[0], hB[1], 56, 12)]);
  steps.push([...pincushion(144, 376, 20), ...pincushion(258, 378, 18), ...restio(176, 400, 40, -4), ...restio(232, 400, 40, 4)]);
  steps.push([...pebble(110, 392, 11, 6, 61, 2), ...pebble(204, 394, 12, 5, 62, 1), ...pebble(292, 392, 11, 6, 63, 0)]);
  return { id: 'nature-protea-sugarbirds', af: 'Proteas en suikervoëls', en: 'Proteas and sugarbirds', level: 4, size: 400, steps };
}

/** keeps every number of a path on the page (the lines that run off the edge stop at the edge) */
const clampD = (d: string): string => d.replace(/-?\d*\.?\d+/g, (m) => { const n = Number(m); return n > 399.9 ? '399.9' : n < -399.9 ? '-399.9' : m; });
/** a step of a lesson has at most 12 pieces: a longer one is cut into steps in the same order */
const chunk = (st: Piece[]): Piece[][] => { const out: Piece[][] = []; for (let i = 0; i < st.length; i += 12) out.push(st.slice(i, i + 12)); return out; };
const clampLesson = (l: Lesson): Lesson => ({ ...l, steps: l.steps.filter((st) => st.length > 0).flatMap((st) => chunk(st.map((p) => ({ ...p, d: clampD(p.d) })))) });

export const SCENES_NATURE: Lesson[] = [
  lazyLesson(['nature-tortoise-rocks', 'Skilpad tussen die klippe', 'Tortoise among the rocks'], 400, () => clampLesson(tortoiseScene())),
  lazyLesson(['nature-fox-forest', 'Jakkals in die herfsbos', 'Fox in the autumn forest'], 400, () => clampLesson(foxScene())),
  lazyLesson(['nature-butterfly-garden', 'Skoenlappertuin', 'Butterfly garden'], 400, () => clampLesson(butterflyGarden())),
  lazyLesson(['nature-peacock-fan', 'Pou met sy groot waaier', 'Peacock with a full fan'], 400, () => clampLesson(peacock())),
  lazyLesson(['nature-hedgehog-autumn', 'Krimpvarkie in die herfs', 'Hedgehog in autumn'], 400, () => clampLesson(hedgehog())),
  lazyLesson(['nature-protea-sugarbirds', 'Proteas en suikervoëls', 'Proteas and sugarbirds'], 400, () => clampLesson(proteaScene()))
];
