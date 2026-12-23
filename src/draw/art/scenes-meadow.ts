// @ts-nocheck -- generated-style art code: shapes are checked by the picture tests and by looking at them
// Birds and nature scenes: large pictures on a square of 400 (level 4). Each is a whole scene:
// a main character, a foreground, a middle ground and a sky. The steps are the order a child draws in;
// all the steps together are the colouring page, so every shape that is to be coloured is closed.
import { dots, ellipsePath, feathers, fur, hatch, leaves, scales, stripes, waves } from '../pattern';
import type { Lesson, Piece } from '../lessons';
import { lazyScenes } from './lazy';

// The pictures are built together the first time one of them is opened (see lazy.ts); until then the list knows their names.
function build(): Lesson[] {

// ---------------------------------------------------------------- path tools
type Pt = [number, number];
type M6 = [number, number, number, number, number, number];
interface Seg {
  c: string;
  v: number[];
}
const f = (n: number): string => String(Math.round(n * 10) / 10);
const ARGN: Record<string, number> = { M: 2, L: 2, C: 6, Q: 4, A: 7, Z: 0 };

/** The commands of an absolute path (M L C Q A Z), one segment each. */
function segs(d: string): Seg[] {
  const out: Seg[] = [];
  const re = /([MLCQAZ])([^MLCQAZ]*)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(d))) {
    const c = m[1];
    if (c === 'Z') {
      out.push({ c, v: [] });
      continue;
    }
    const nums = (m[2].match(/-?\d*\.?\d+(?:e-?\d+)?/g) ?? []).map(Number);
    for (let i = 0; i < nums.length; i += ARGN[c]) out.push({ c: c === 'M' && i > 0 ? 'L' : c, v: nums.slice(i, i + ARGN[c]) });
  }
  return out;
}
const join = (ss: Seg[]): string => ss.map((s) => s.c + s.v.map(f).join(' ')).join(' ');

/** Moves, turns, scales (and mirrors) a path. */
function xf(d: string, m: M6): string {
  const [a, b, c, dd, e, g] = m;
  const det = a * dd - b * c;
  const sc = Math.sqrt(Math.abs(det));
  const rot = (Math.atan2(b, a) * 180) / Math.PI;
  return join(
    segs(d).map((s) => {
      if (s.c === 'Z') return s;
      if (s.c === 'A') {
        const [rx, ry, r0, la, sw, x, y] = s.v;
        return { c: 'A', v: [rx * sc, ry * sc, r0 + rot, la, det < 0 ? 1 - sw : sw, a * x + c * y + e, b * x + dd * y + g] };
      }
      const v: number[] = [];
      for (let i = 0; i < s.v.length; i += 2) v.push(a * s.v[i] + c * s.v[i + 1] + e, b * s.v[i] + dd * s.v[i + 1] + g);
      return { c: s.c, v };
    }),
  );
}
const mat = (x: number, y: number, s = 1, rot = 0, flip = false): M6 => {
  const r = (rot * Math.PI) / 180;
  const co = Math.cos(r) * s;
  const si = Math.sin(r) * s;
  const fx = flip ? -1 : 1;
  return [co * fx, si * fx, -si, co, x, y];
};
/** A path put at (x, y), scaled by s, turned by rot degrees (clockwise) and optionally mirrored first. */
const T = (d: string, x: number, y: number, s = 1, rot = 0, flip = false): string => xf(d, mat(x, y, s, rot, flip));
/** Mirrors a path left–right across the middle of the page. */
const mirror = (d: string): string => xf(d, [-1, 0, 0, 1, 400, 0]);

interface Poly {
  pts: Pt[];
  closed: boolean;
}
/** A path as lists of points, about `step` apart. */
function flat(d: string, step = 2): Poly[] {
  const out: Poly[] = [];
  let cur: Pt[] = [];
  let sx = 0;
  let sy = 0;
  let px = 0;
  let py = 0;
  const add = (n: number, fn: (t: number) => Pt): void => {
    for (let i = 1; i <= n; i++) cur.push(fn(i / n));
  };
  for (const s of segs(d)) {
    const v = s.v;
    if (s.c === 'M') {
      if (cur.length > 1) out.push({ pts: cur, closed: false });
      cur = [[v[0], v[1]]];
      sx = px = v[0];
      sy = py = v[1];
    } else if (s.c === 'L') {
      const n = Math.max(1, Math.ceil(Math.hypot(v[0] - px, v[1] - py) / step));
      const [x0, y0] = [px, py];
      add(n, (t) => [x0 + (v[0] - x0) * t, y0 + (v[1] - y0) * t]);
      px = v[0];
      py = v[1];
    } else if (s.c === 'C') {
      const n = Math.max(2, Math.ceil((Math.hypot(v[0] - px, v[1] - py) + Math.hypot(v[2] - v[0], v[3] - v[1]) + Math.hypot(v[4] - v[2], v[5] - v[3])) / step));
      const [x0, y0] = [px, py];
      add(n, (t) => {
        const u = 1 - t;
        return [u * u * u * x0 + 3 * u * u * t * v[0] + 3 * u * t * t * v[2] + t * t * t * v[4], u * u * u * y0 + 3 * u * u * t * v[1] + 3 * u * t * t * v[3] + t * t * t * v[5]];
      });
      px = v[4];
      py = v[5];
    } else if (s.c === 'Q') {
      const n = Math.max(2, Math.ceil((Math.hypot(v[0] - px, v[1] - py) + Math.hypot(v[2] - v[0], v[3] - v[1])) / step));
      const [x0, y0] = [px, py];
      add(n, (t) => {
        const u = 1 - t;
        return [u * u * x0 + 2 * u * t * v[0] + t * t * v[2], u * u * y0 + 2 * u * t * v[1] + t * t * v[3]];
      });
      px = v[2];
      py = v[3];
    } else if (s.c === 'A') {
      let r = v[0];
      const [x1, y1, x2, y2] = [px, py, v[5], v[6]];
      const hx = (x1 - x2) / 2;
      const hy = (y1 - y2) / 2;
      const q = hx * hx + hy * hy;
      if (q > r * r) r = Math.sqrt(q);
      const coef = (v[3] === v[4] ? -1 : 1) * Math.sqrt(Math.max(0, (r * r - q) / (q || 1)));
      const cx = coef * hy + (x1 + x2) / 2;
      const cy = -coef * hx + (y1 + y2) / 2;
      const t1 = Math.atan2((hy - -coef * hx) / r, (hx - coef * hy) / r);
      const t2 = Math.atan2((-hy + coef * hx) / r, (-hx - coef * hy) / r);
      let dt = t2 - t1;
      if (v[4] === 0 && dt > 0) dt -= 2 * Math.PI;
      if (v[4] === 1 && dt < 0) dt += 2 * Math.PI;
      const n = Math.max(2, Math.ceil((Math.abs(dt) * r) / step));
      add(n, (t) => [cx + r * Math.cos(t1 + dt * t), cy + r * Math.sin(t1 + dt * t)]);
      px = x2;
      py = y2;
    } else if (s.c === 'Z') {
      cur.push([sx, sy]);
      out.push({ pts: cur, closed: true });
      cur = [];
      px = sx;
      py = sy;
    }
  }
  if (cur.length > 1) out.push({ pts: cur, closed: false });
  return out;
}
const inPoly = (poly: Pt[], x: number, y: number): boolean => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};

/** The parts of a line that are not behind any of the closed shapes `fronts` (what a front shape hides is not drawn). */
function hide(d: string, fronts: string[]): string {
  if (!fronts.length) return d;
  const polys = fronts.flatMap((fr) => flat(fr, 1.5).map((p) => p.pts));
  // (a point outside the box round a polygon is outside it: most polygons are ruled out without a look at their edges)
  const boxes = polys.map((p) => {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const [x, y] of p) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    return [x0, y0, x1, y1];
  });
  const inside = (x: number, y: number): boolean => polys.some((p, k) => x >= boxes[k][0] && x <= boxes[k][2] && y >= boxes[k][1] && y <= boxes[k][3] && inPoly(p, x, y));
  const subs: Seg[][] = [];
  for (const s of segs(d)) {
    if (s.c === 'M' || !subs.length) subs.push([s]);
    else subs[subs.length - 1].push(s);
  }
  const out: string[] = [];
  for (const sub of subs) {
    const text = join(sub);
    const pts = flat(text, 1)[0]?.pts ?? [];
    const flags = pts.map(([x, y]) => inside(x, y));
    if (!flags.some(Boolean)) {
      out.push(text);
      continue;
    }
    let run: Pt[] = [];
    const flush = (): void => {
      if (run.length > 1) out.push('M' + run.map((p) => `${f(p[0])} ${f(p[1])}`).join(' L'));
      run = [];
    };
    const edge = (a: Pt, b: Pt, aIn: boolean): Pt => {
      let lo = a;
      let hi = b;
      for (let k = 0; k < 7; k++) {
        const mid: Pt = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2];
        if (inside(mid[0], mid[1]) === aIn) lo = mid;
        else hi = mid;
      }
      return aIn ? hi : lo;
    };
    pts.forEach((p, i) => {
      if (!flags[i]) {
        if (i > 0 && flags[i - 1]) run.push(edge(pts[i - 1], p, true));
        run.push(p);
      } else if (i > 0 && !flags[i - 1]) {
        run.push(edge(pts[i - 1], p, false));
        flush();
      }
    });
    flush();
  }
  return out.join(' ');
}
/** A line piece that stays out from behind other shapes. */
const hp = (d: string, fronts: string[], w?: number): Piece => ({ d: hide(d, fronts), ...(w ? { w } : {}) });

// ---------------------------------------------------------------- shapes
const K = 0.5523;
/** An ellipse (a closed outline of four curves, going clockwise). */
const ell = (cx: number, cy: number, rx: number, ry = rx): string =>
  `M${f(cx + rx)} ${f(cy)} C${f(cx + rx)} ${f(cy + K * ry)} ${f(cx + K * rx)} ${f(cy + ry)} ${f(cx)} ${f(cy + ry)} C${f(cx - K * rx)} ${f(cy + ry)} ${f(cx - rx)} ${f(cy + K * ry)} ${f(cx - rx)} ${f(cy)} C${f(cx - rx)} ${f(cy - K * ry)} ${f(cx - K * rx)} ${f(cy - ry)} ${f(cx)} ${f(cy - ry)} C${f(cx + K * rx)} ${f(cy - ry)} ${f(cx + rx)} ${f(cy - K * ry)} ${f(cx + rx)} ${f(cy)}Z`;
/** The same going the other way round (to cut a hole in a filled spot). */
const ellCCW = (cx: number, cy: number, r: number): string =>
  `M${f(cx + r)} ${f(cy)} C${f(cx + r)} ${f(cy - K * r)} ${f(cx + K * r)} ${f(cy - r)} ${f(cx)} ${f(cy - r)} C${f(cx - K * r)} ${f(cy - r)} ${f(cx - r)} ${f(cy - K * r)} ${f(cx - r)} ${f(cy)} C${f(cx - r)} ${f(cy + K * r)} ${f(cx - K * r)} ${f(cy + r)} ${f(cx)} ${f(cy + r)} C${f(cx + K * r)} ${f(cy + r)} ${f(cx + r)} ${f(cy + K * r)} ${f(cx + r)} ${f(cy)}Z`;
const circ = (x: number, y: number, r: number, w?: number): Piece => ({ d: ell(x, y, r), ...(w ? { w } : {}) });
const spot = (x: number, y: number, r: number): Piece => ({ d: ell(x, y, r), dot: true });
const line = (d: string, w?: number): Piece => ({ d, ...(w ? { w } : {}) });

/** A big shiny eye: the white (a ring) and a dark pupil with a highlight cut out of it. */
function eye(x: number, y: number, r: number, lx = 0.2, ly = 0.1): Piece[] {
  const pr = r * 0.66;
  const px = x + lx * r;
  const py = y + ly * r;
  const hr = Math.max(3.4, pr * 0.3);
  return [circ(x, y, r), { d: `${ell(px, py, pr)} ${ellCCW(px - pr * 0.3, py - pr * 0.32, hr)}`, dot: true }];
}
/** A small eye: a dark spot with a highlight. */
const eyeSmall = (x: number, y: number, r: number): Piece => ({ d: `${ell(x, y, r)} ${ellCCW(x - r * 0.3, y - r * 0.35, Math.max(1.8, r * 0.32))}`, dot: true });

type C3 = [number, number, number];
/** The outline of a chain or ring of circles (a cloud, a bush, a crown). With `base` the shape has a flat bottom at that height. */
function bumpy(cs: C3[], base?: number): string {
  const n = cs.length;
  const cen: Pt = [cs.reduce((a, c) => a + c[0], 0) / n, cs.reduce((a, c) => a + c[1], 0) / n];
  const hit = (a: C3, b: C3): Pt => {
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const dd = Math.hypot(dx, dy);
    const l = (a[2] * a[2] - b[2] * b[2] + dd * dd) / (2 * dd);
    const h = Math.sqrt(Math.max(0, a[2] * a[2] - l * l));
    const mx = a[0] + (dx * l) / dd;
    const my = a[1] + (dy * l) / dd;
    const p1: Pt = [mx - (dy * h) / dd, my + (dx * h) / dd];
    const p2: Pt = [mx + (dy * h) / dd, my - (dx * h) / dd];
    const far = (p: Pt): number => (base === undefined ? Math.hypot(p[0] - cen[0], p[1] - cen[1]) : -p[1]);
    return far(p1) > far(p2) ? p1 : p2;
  };
  const arc = (c: C3, a: Pt, b: Pt): string => {
    let da = Math.atan2(b[1] - c[1], b[0] - c[0]) - Math.atan2(a[1] - c[1], a[0] - c[0]);
    while (da < 0) da += 2 * Math.PI;
    return `A${f(c[2])} ${f(c[2])} 0 ${da > Math.PI ? 1 : 0} 1 ${f(b[0])} ${f(b[1])}`;
  };
  if (base === undefined) {
    const pts = cs.map((c, i) => hit(c, cs[(i + 1) % n]));
    let d = `M${f(pts[n - 1][0])} ${f(pts[n - 1][1])}`;
    cs.forEach((c, i) => {
      d += ' ' + arc(c, pts[(i + n - 1) % n], pts[i]);
    });
    return d + 'Z';
  }
  const first = cs[0];
  const last = cs[n - 1];
  const e0: Pt = [first[0] - Math.sqrt(Math.max(0, first[2] ** 2 - (base - first[1]) ** 2)), base];
  const e1: Pt = [last[0] + Math.sqrt(Math.max(0, last[2] ** 2 - (base - last[1]) ** 2)), base];
  const pts = cs.slice(0, -1).map((c, i) => hit(c, cs[i + 1]));
  let d = `M${f(e0[0])} ${f(e0[1])}`;
  cs.forEach((c, i) => {
    d += ' ' + arc(c, i === 0 ? e0 : pts[i - 1], i === n - 1 ? e1 : pts[i]);
  });
  return d + ` L${f(e0[0])} ${f(e0[1])}Z`;
}

const CLOUDS: C3[][] = [
  [[10, -12, 12], [30, -25, 18], [56, -31, 22], [79, -20, 16], [92, -10, 10]],
  [[9, -9, 9], [26, -20, 15], [47, -22, 14], [64, -30, 19], [84, -18, 14], [95, -9, 9]],
  [[11, -11, 11], [34, -22, 17], [60, -24, 17], [83, -13, 13]],
];
/** A fluffy cloud with a flat bottom: left edge x, bottom y, width w; `v` picks one of three shapes. */
const cloud = (x: number, y: number, w: number, v = 0, flip = false): string => {
  const d = bumpy(CLOUDS[v % 3], 0);
  return flip ? T(d, x + w, y, w / 100, 0, true) : T(d, x, y, w / 100);
};

/** A leaf: from (x, y) towards ang (degrees, 0 = right, 90 = down), length len, half width wid. */
const leafD = (len: number, wid: number): string => `M0 0 C${f(len * 0.25)} ${f(-wid * 1.1)} ${f(len * 0.7)} ${f(-wid)} ${f(len)} 0 C${f(len * 0.7)} ${f(wid)} ${f(len * 0.25)} ${f(wid * 1.1)} 0 0Z`;
const leafO = (x: number, y: number, ang: number, len: number, wid = len * 0.32): string => T(leafD(len, wid), x, y, 1, ang);
/** A leaf with its vein (two pieces). */
const leaf = (x: number, y: number, ang: number, len: number, wid = len * 0.32): Piece[] => [
  { d: leafO(x, y, ang, len, wid) },
  { d: T(`M${f(len * 0.12)} 0 L${f(len * 0.72)} 0`, x, y, 1, ang), w: 0.6 },
];

/** A tuft of grass: three curved blades standing on (x, y). */
const tuft = (x: number, y: number, s = 1, lean = 0): Piece => ({
  d: `M${f(x - 7 * s)} ${f(y)} Q${f(x - 5 * s + lean)} ${f(y - 8 * s)} ${f(x - 10 * s + lean)} ${f(y - 15 * s)} M${f(x)} ${f(y)} Q${f(x + lean)} ${f(y - 10 * s)} ${f(x + 1 * s + lean * 1.4)} ${f(y - 19 * s)} M${f(x + 7 * s)} ${f(y)} Q${f(x + 6 * s + lean)} ${f(y - 8 * s)} ${f(x + 11 * s + lean)} ${f(y - 14 * s)}`,
  w: 0.9,
});

const heartD = 'M0 11 C-17 -1 -13 -17 0 -8 C13 -17 17 -1 0 11Z';
const heart = (x: number, y: number, s = 1, rot = 0): Piece => ({ d: T(heartD, x, y, s, rot) });

/** A star with five points. */
const starD = (x: number, y: number, r: number, rot = 0): string => {
  const pts: string[] = [];
  for (let k = 0; k < 10; k++) {
    const a = ((rot - 90 + k * 36) * Math.PI) / 180;
    const rr = k % 2 ? r * 0.45 : r;
    pts.push(`${f(x + rr * Math.cos(a))} ${f(y + rr * Math.sin(a))}`);
  }
  return `M${pts.join(' L')}Z`;
};
const star = (x: number, y: number, r: number, rot = 0): Piece => ({ d: starD(x, y, r, rot) });

/** A sun: the disc, a smiling face and long pointed rays, each a closed shape of its own. */
function sunPieces(x: number, y: number, r: number, n = 12): { disc: Piece; rays: Piece; face: Piece[] } {
  const parts: string[] = [];
  for (let k = 0; k < n; k++) {
    const a = (k * 2 * Math.PI) / n - Math.PI / 2;
    const half = 0.17;
    const long = k % 2 ? r * 1.5 : r * 1.78;
    const p = (rr: number, aa: number): string => `${f(x + rr * Math.cos(aa))} ${f(y + rr * Math.sin(aa))}`;
    parts.push(`M${p(r, a - half)} Q${p(r * 1.28, a - half * 0.7)} ${p(long, a)} Q${p(r * 1.28, a + half * 0.7)} ${p(r, a + half)}`);
  }
  return {
    disc: circ(x, y, r),
    rays: { d: parts.join(' ') },
    face: [
      spot(x - r * 0.33, y - r * 0.12, r * 0.1),
      spot(x + r * 0.33, y - r * 0.12, r * 0.1),
      line(`M${f(x - r * 0.4)} ${f(y + r * 0.2)} Q${f(x)} ${f(y + r * 0.72)} ${f(x + r * 0.4)} ${f(y + r * 0.2)}`),
      circ(x - r * 0.58, y + r * 0.2, r * 0.13, 0.7),
      circ(x + r * 0.58, y + r * 0.2, r * 0.13, 0.7),
    ],
  };
}

/** A flower seen from the front: a round middle and n petals, each a closed shape that ends on the middle. */
function flowerD(x: number, y: number, rc: number, rp: number, n: number, rot = 0, wide = 0.42): { mid: string; petals: string } {
  const parts: string[] = [];
  const p = (r: number, a: number): string => `${f(x + r * Math.cos(a))} ${f(y + r * Math.sin(a))}`;
  for (let k = 0; k < n; k++) {
    const a = ((rot + (k * 360) / n) * Math.PI) / 180;
    const h = (Math.PI / n) * 0.95;
    parts.push(`M${p(rc, a - h * 0.5)} C${p(rc + (rp - rc) * 0.5, a - h * wide * 2.2)} ${p(rp * 1.02, a - h * wide)} ${p(rp, a)} C${p(rp * 1.02, a + h * wide)} ${p(rc + (rp - rc) * 0.5, a + h * wide * 2.2)} ${p(rc, a + h * 0.5)}`);
  }
  return { mid: ell(x, y, rc), petals: parts.join(' ') };
}
const flower = (x: number, y: number, rc: number, rp: number, n = 6, rot = 0): Piece[] => {
  const d = flowerD(x, y, rc, rp, n, rot);
  return [{ d: d.petals }, { d: d.mid }];
};

/** An ellipse a little turned (a pebble, an egg). */
const pebble = (x: number, y: number, rx: number, ry: number, rot = 0): string => T(ell(0, 0, rx, ry), x, y, 1, rot);
/** The ground under a line: closes the line down to the bottom of the page. */
const under = (top: string, x0 = -10, x1 = 410, y1 = 410): string => `${top} L${x1} ${y1} L${x0} ${y1}Z`;
const box = (x: number, y: number, w: number, h: number): { x: number; y: number; w: number; h: number } => ({ x, y, w, h });

// @@PICTURES
// ================================================================ 1. A chubby bird on a grassy hill
/** y of a line (a path from left to right) at x. */
function yAt(d: string, x: number): number {
  const pts = flat(d, 2).flatMap((p) => p.pts);
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    if ((x0 <= x && x <= x1) || (x1 <= x && x <= x0)) return x1 === x0 ? y0 : y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  }
  return pts[pts.length - 1][1];
}
/** a tree: a trunk that stands on y = yb, a round crown (a ring of circles) with its centre cy and radius rad. */
function crownD(cx: number, cy: number, rad: number, n = 7, seed = 0): string {
  const cs: C3[] = [];
  for (let k = 0; k < n; k++) {
    const a = ((k * 360) / n - 90 + seed * 9) * (Math.PI / 180);
    const rr = rad * (0.4 + 0.04 * ((k * 7 + seed) % 3));
    cs.push([cx + rad * 0.62 * Math.cos(a) * 1.08, cy + rad * 0.62 * Math.sin(a) * 0.95, rr]);
  }
  return bumpy(cs);
}
/** a cluster of leaves: three little bumps, a closed shape. */
const clusterD = (x: number, y: number, r: number, rot = 0): string => {
  const cs: C3[] = [];
  for (let k = 0; k < 5; k++) {
    const a = ((k * 72 + rot) * Math.PI) / 180;
    cs.push([r * 0.6 * Math.cos(a), r * 0.6 * Math.sin(a), r * 0.5]);
  }
  return T(bumpy(cs), x, y);
};

const BM = mat(39.25, 24, 0.85);
const B = (d: string): string => xf(d, BM);
const bp = (p: Piece): Piece => ({ ...p, d: B(p.d), ...(p.clip ? { clip: B(p.clip) } : {}) });

const BH_BODY = 'M290 158 C284 132 256 112 224 118 C196 124 178 142 164 166 C140 196 112 214 106 252 C100 290 128 326 176 332 C224 338 276 322 296 286 C310 258 300 222 288 192 Q308 190 326 178 Q331 170 322 166 Q306 160 290 158Z';
const BH_BELLY = pebble(246, 281, 41, 40, -12);
const BH_WING = 'M182 198 C214 206 220 252 200 290 C184 316 148 320 122 296 C140 272 150 238 160 216 C164 205 172 197 182 198Z';
const featherD = (len: number, w: number): string => `M0 0 C${f(len * 0.3)} ${f(-w * 1.1)} ${f(len * 0.75)} ${f(-w * 1.3)} ${f(len * 0.95)} ${f(-w * 0.6)} Q${f(len * 1.05)} 0 ${f(len * 0.95)} ${f(w * 0.6)} C${f(len * 0.75)} ${f(w * 1.3)} ${f(len * 0.3)} ${f(w * 1.1)} 0 0Z`;
const BH_TAIL = [150, 172, 194, 216, 238].map((a) => T(featherD(98, 13), 132, 276, 1, a));
const BH_FOOT = (x: number): string => T(bumpy([[-13, -8, 7], [0, -12, 7], [13, -8, 7]], 0), x, 345, 1, 180);

const sun1 = sunPieces(336, 68, 34, 12);
const bushCircles = (x0: number, base: number, rs: number[]): C3[] => {
  let x = x0;
  return rs.map((r, i): C3 => {
    const c: C3 = [x + r, base - r * 0.55 - (i % 2) * 6, r];
    x += r * 1.45;
    return c;
  });
};
const HILL_F = 'M-10 362 C60 342 130 331 205 330 C280 329 350 339 410 354';
const HILL_L = 'M-10 296 C30 270 80 262 130 276 C160 284 190 300 215 318 L240 346';
const HILL_R = 'M258 346 C270 312 300 288 340 290 C370 292 395 300 410 306';
const HF_AREA = under(HILL_F);
const bushL = bumpy(bushCircles(8, 356, [16, 21, 19, 15]), 356);
const bushR = bumpy(bushCircles(318, 354, [14, 20, 22, 16]), 354);
const tree1 = { x: 64, yb: yAt(HILL_L, 64), cy: 184, rad: 58 };
const tree2 = { x: 354, yb: yAt(HILL_R, 354), cy: 228, rad: 46 };
const crown1 = crownD(tree1.x, tree1.cy, tree1.rad, 7, 1);
const crown2 = crownD(tree2.x, tree2.cy, tree2.rad, 7, 3);
const trunkSides = (t: { x: number; yb: number; cy: number; rad: number }, w: number): string =>
  `M${f(t.x - w)} ${f(t.yb + 1)} C${f(t.x - w * 0.7)} ${f(t.yb - 30)} ${f(t.x - w * 0.5)} ${f(t.cy + 30)} ${f(t.x - w * 0.5)} ${f(t.cy + 8)} L${f(t.x + w * 0.5)} ${f(t.cy + 8)} C${f(t.x + w * 0.5)} ${f(t.cy + 30)} ${f(t.x + w * 0.7)} ${f(t.yb - 30)} ${f(t.x + w)} ${f(t.yb + 1)}`;


const FEET = [172, 232];
const BH_FEET = FEET.map(BH_FOOT);
const BH_LEGS = FEET.map((x) => `M${x - 5} 322 L${x - 5} 346 M${x + 5} 322 L${x + 5} 346`);
/** a box of the bird's own coordinates, on the page */
const bb = (x: number, y: number, w: number, h: number): { x: number; y: number; w: number; h: number } => ({ x: 39.25 + x * 0.85, y: 24 + y * 0.85, w: w * 0.85, h: h * 0.85 });
const BIRD_ALL = [BH_BODY, ...BH_TAIL].map(B);

/** a tree's steps: the trunk, the crown, the branches, the clusters of leaves */
function treeSteps(t: { x: number; yb: number; cy: number; rad: number }, crown: string, hidden: string[], cl: Array<[number, number, number]>, rot0 = 0): Piece[][] {
  const { x, cy, rad } = t;
  const trunk = hp(trunkSides(t, rad * 0.2), [crown, ...hidden]);
  const br = (d: string): Piece => ({ d, w: 0.9 });
  return [
    [{ d: hide(crown, hidden) }],
    [trunk, br(`M${x} ${cy + 16} Q${x - 1} ${cy} ${f(x + rad * 0.02)} ${f(cy - rad * 0.2)}`), br(`M${x} ${cy + 10} Q${f(x - rad * 0.2)} ${f(cy + 2)} ${f(x - rad * 0.3)} ${f(cy - rad * 0.0)}`), br(`M${x} ${cy + 10} Q${f(x + rad * 0.2)} ${f(cy + 2)} ${f(x + rad * 0.3)} ${f(cy - rad * 0.0)}`)],
    [...cl.map(([dx, dy, r], k) => ({ d: clusterD(x + dx * rad, cy + dy * rad, r, rot0 + k * 23) })), ...cl.map(([dx, dy]) => spot(x + dx * rad, cy + dy * rad, 2))],
  ];
}
const HW = (d: string, w = 0.9): Piece => ({ d, w });
const flowerStem = (x: number, y: number, rp: number, bend: number): Piece[] => [
  HW(`M${x} ${f(y + rp)} Q${x + bend} ${f(y + rp + 14)} ${f(x + bend * 0.5)} 410`),
  ...leaf(x + bend * 0.3, y + rp + 12, -155, 14, 4.2),
  ...leaf(x + bend * 0.4, y + rp + 17, -25, 14, 4.2),
];
const FLOW_TOP = [bushL, bushR];
void FLOW_TOP;
const bird3 = (x: number, y: number, s = 1): Piece => ({ d: `M${x} ${y} Q${f(x + 6 * s)} ${f(y - 7 * s)} ${f(x + 12 * s)} ${f(y)} Q${f(x + 18 * s)} ${f(y - 7 * s)} ${f(x + 24 * s)} ${y}`, w: 0.9 });

/** a butterfly at (x, y): two wings each side and a body */
const butterfly = (x: number, y: number, s = 1, rot = 0): Piece[] => {
  const up = 'M0 0 C8 -20 28 -24 30 -11 C31 -2 14 4 0 0Z';
  const lo = 'M0 2 C12 4 24 8 20 19 C15 27 2 17 0 2Z';
  const m = (d: string, flip: boolean): string => T(d, x, y, s, rot, flip);
  return [{ d: `${m(up, false)} ${m(up, true)}` }, { d: `${m(lo, false)} ${m(lo, true)}` }, { d: T(ell(0, 5, 2, 10), x, y, s, rot), dot: true }, { d: `${T('M0 -4 Q-3 -12 -7 -13 M0 -4 Q3 -12 7 -13', x, y, s, rot)}`, w: 0.7 }];
};

const BIRD_HILL: Lesson = {
  id: 'meadow-bird-hill', af: 'Die diksak voël op die heuwel', en: 'The chubby bird on the hill', level: 4, size: 400,
  steps: [
    [bp({ d: BH_BODY })],
    [bp(line('M288 160 Q298 176 288 192')), bp(line('M294 176 Q312 177 326 175'))],
    [bp(circ(258, 156, 15))],
    [bp({ d: `${ell(262, 158, 10)} ${ellCCW(259, 154.5, 3.6)}`, dot: true })],
    [bp(circ(276, 192, 8, 0.8)), bp(line('M240 134 Q252 128 266 134', 0.9))],
    [bp({ d: BH_BELLY })],
    [scales(B(BH_BELLY), bb(200, 235, 100, 100), 7.5, 0.6)],
    [bp({ d: BH_WING }), bp({ d: 'M204 226 C196 268 166 298 126 298', clip: BH_WING, w: 0.8 }), bp({ d: 'M190 208 C186 240 162 268 134 284', clip: BH_WING, w: 0.8 })],
    [feathers(B(BH_WING), bb(120, 262, 100, 60), 12, 0.6)],
    [0, 1, 2].map((i) => bp(hp(BH_TAIL[i], [BH_BODY, ...BH_TAIL.slice(i + 1)]))),
    [3, 4].map((i) => bp(hp(BH_TAIL[i], [BH_BODY, ...BH_TAIL.slice(i + 1)]))),
    [bp(hp(T('M0 0 L82 0', 132, 276, 1, 150), [BH_BODY])), bp(hp(T('M0 0 L82 0', 132, 276, 1, 172), [BH_BODY, ...BH_TAIL.slice(2)])), bp(hp(T('M0 0 L82 0', 132, 276, 1, 194), [BH_BODY, ...BH_TAIL.slice(3)])), bp(hp(T('M0 0 L82 0', 132, 276, 1, 216), [BH_BODY, ...BH_TAIL.slice(4)]))],
    [bp(hp(T(leafD(26, 8), 236, 120, 1, -100), [BH_BODY])), bp(hp(T(leafD(30, 9), 232, 120, 1, -80), [BH_BODY])), bp(hp(T(leafD(24, 7), 226, 122, 1, -122), [BH_BODY]))],
    [...BH_LEGS.map((d) => bp(hp(d, [BH_BODY]))), ...BH_FEET.map((d) => bp({ d }))],
    // the grass hill she stands on
    [{ d: hide(HILL_F, [...BH_FEET.map(B), bushL, bushR]) }],
    [tuft(30, 351, 1.1, -2), tuft(300, 335, 1, 3), tuft(390, 352, 1.1, -3), tuft(120, 337, 0.9, 2), tuft(262, 330, 0.8, 0)],
    // hills behind
    [{ d: hide(HILL_L, [HF_AREA, ...BIRD_ALL]) }, { d: hide(HILL_R, [HF_AREA, ...BIRD_ALL]) }],
    ...treeSteps(tree1, crown1, BIRD_ALL, [[-0.42, -0.34, 11], [0.3, -0.42, 11], [-0.02, -0.22, 10], [-0.5, 0.0, 9], [0.45, -0.08, 10]]),
    ...treeSteps(tree2, crown2, [HF_AREA], [[-0.38, -0.3, 9], [0.3, -0.38, 9], [-0.02, -0.15, 8.5], [0.42, 0.0, 8]], 12),
    // bushes
    [{ d: bushL }, { d: bushR }],
    [leaves(bushL, box(0, 310, 120, 52), 13, 0.6), leaves(bushR, box(310, 310, 100, 50), 13, 0.6)],
    // sun, clouds, birds
    [sun1.disc, sun1.rays],
    sun1.face,
    [{ d: cloud(14, 112, 124, 0) }, { d: cloud(152, 66, 110, 1) }, { d: cloud(8, 50, 62, 2, true) }],
    [...butterfly(158, 168, 0.9, -15)],
    [bird3(244, 92, 1), bird3(276, 112, 0.8), bird3(100, 24, 0.9)],
    [tuft(332, 304, 0.9, 2), tuft(284, 322, 0.8, -3), tuft(20, 316, 0.9, 2), tuft(100, 288, 0.8, -2)],
    [...flower(34, 364, 6, 14, 6), ...flowerStem(34, 364, 14, 5), ...flower(124, 370, 5, 12, 5, 20), ...flowerStem(124, 370, 12, -6)].slice(0, 16),
    [...flower(300, 364, 6, 14, 8), ...flowerStem(300, 364, 14, 6), ...flower(376, 372, 5, 12, 5, 10), ...flowerStem(376, 372, 12, -5)].slice(0, 16),
  ],
};

// ================================================================ 2. Mother bird, the nest and three chicks
/** places the bird (drawn on its own square, centre 195 230) so that its centre lies at (px, py) */
const mk = (px: number, py: number, s: number, rot = 0, flip = false) => (d: string): string => T(T(d, -195, -230), px, py, s, rot, flip);
/** a leafy twig: a stem from (x, y) towards ang with n pairs of leaves */
function spray(x: number, y: number, ang: number, n: number, len: number, wid = len * 0.3): { stem: Piece; leaves: Piece; veins: Piece } {
  const a = (ang * Math.PI) / 180;
  const step = (len * 1.6) / n;
  const L: string[] = [];
  const V: string[] = [];
  for (let k = 0; k < n; k++) {
    const px = x + Math.cos(a) * step * (k + 0.8);
    const py = y + Math.sin(a) * step * (k + 0.8);
    const sz = len * (1 - k * 0.05);
    for (const side of [-1, 1]) {
      const an = ang + side * 48;
      L.push(leafO(px, py, an, sz, wid));
      V.push(T(`M${f(sz * 0.12)} 0 L${f(sz * 0.7)} 0`, px, py, 1, an));
    }
  }
  const ex = x + Math.cos(a) * step * (n + 0.5);
  const ey = y + Math.sin(a) * step * (n + 0.5);
  L.push(leafO(ex, ey, ang, len * 0.9, wid));
  V.push(T(`M${f(len * 0.1)} 0 L${f(len * 0.64)} 0`, ex, ey, 1, ang));
  return { stem: { d: `M${f(x)} ${f(y)} L${f(ex)} ${f(ey)}`, w: 0.9 }, leaves: { d: L.join(' ') }, veins: { d: V.join(' '), w: 0.6 } };
}
const MB = mk(118, 130, 0.8);
const mb = (d: string): string => MB(d);
const mp = (p: Piece): Piece => ({ ...p, d: mb(p.d), ...(p.clip ? { clip: mb(p.clip) } : {}) });
const MOTHER_TAIL = [160, 184, 208].map((a) => T(featherD(98, 13), 132, 276, 1, a + 12));
const MB_FOOT = (x: number): string => BH_FOOT(x);
const nest = { cx: 272, cy: 302, rx: 118, ry: 24 };
const NEST_BACK = `M${nest.cx - nest.rx} ${nest.cy} C${nest.cx - nest.rx + 12} ${nest.cy - 34} ${nest.cx - 50} ${nest.cy - 32} ${nest.cx} ${nest.cy - 32} C${nest.cx + 50} ${nest.cy - 32} ${nest.cx + nest.rx - 12} ${nest.cy - 34} ${nest.cx + nest.rx} ${nest.cy}`;
const NEST_BOWL = `M${nest.cx - nest.rx} ${nest.cy} C${nest.cx - nest.rx + 6} ${nest.cy + 70} ${nest.cx - 60} ${nest.cy + 82} ${nest.cx} ${nest.cy + 82} C${nest.cx + 60} ${nest.cy + 82} ${nest.cx + nest.rx - 6} ${nest.cy + 70} ${nest.cx + nest.rx} ${nest.cy} C${nest.cx + 70} ${nest.cy + 26} ${nest.cx - 70} ${nest.cy + 26} ${nest.cx - nest.rx} ${nest.cy}Z`;
const nestRimBack = (): string => NEST_BACK;
/** a chick facing up: head, open beak, throat */
const chickHead = (x: number, y: number, s = 1, rot = 0): { head: string; beak: string; throat: string; eyes: Piece[]; cheeks: Piece[] } => {
  const t = (d: string): string => T(d, x, y, s, rot);
  return {
    head: t(ell(0, 0, 27, 25)),
    beak: t('M-11 1 Q0 -9 11 1 Q9 17 0 18 Q-9 17 -11 1Z'),
    throat: t('M-11 1 L11 1'),
    eyes: [{ d: T(`${ell(-13, -8, 5)} ${ellCCW(-14.5, -10, 1.8)}`, x, y, s, rot), dot: true }, { d: T(`${ell(13, -8, 5)} ${ellCCW(11.5, -10, 1.8)}`, x, y, s, rot), dot: true }, { d: t('M-5 -25 Q-8 -33 -13 -33 M0 -25 Q0 -35 -3 -37 M5 -25 Q8 -33 13 -33'), w: 0.8 }],
    cheeks: [{ d: T(ell(-20, 6, 4.5), x, y, s, rot), w: 0.7 }, { d: T(ell(20, 6, 4.5), x, y, s, rot), w: 0.7 }],
  };
};
const CH = [chickHead(212, 302, 1, -8), chickHead(272, 288, 1.05, 0), chickHead(332, 302, 1, 8)];
const CH_ALL = CH.map((c) => c.head);
const BRANCH_MOM = 'M-10 232 C60 230 130 238 198 238 Q212 246 198 256 C130 254 60 250 -10 252';
const BRANCH_LOW = 'M410 384 C330 378 230 384 140 376 C90 372 40 378 -10 374 M410 404 C330 400 230 402 140 394 C90 390 40 394 -10 390';
const CAT: C3[] = [[232, 108, 8], [237, 122, 8.5], [235, 137, 9], [239, 152, 9], [246, 168, 10.5]];
const CAT_PIECES: Piece[] = [
  ...CAT.map((c, i) => ({ d: hide(ell(c[0], c[1], c[2]), CAT.slice(i + 1).map((n) => ell(n[0], n[1], n[2]))) })),
  eyeSmall(242, 165, 2.6), eyeSmall(251, 165, 2.6),
  { d: 'M242 173 Q246 177 251 173', w: 0.7 },
  { d: 'M242 159 Q240 152 236 150 M250 159 Q252 152 256 151', w: 0.7 },
];
const spr1 = spray(14, 20, 22, 3, 24);
const spr2 = spray(128, 338, -78, 4, 24);
const spr3 = spray(386, 150, 105, 3, 22);
const sun2 = sunPieces(346, 50, 28, 12);

const MOTHER_BIRD: Lesson = {
  id: 'meadow-mother-nest', af: 'Ma-voël en haar drie kuikens', en: 'Mother bird and her three chicks', level: 4, size: 400,
  steps: [
    [mp({ d: BH_BODY })],
    [mp(line('M288 160 Q298 176 288 192')), mp(line('M294 176 Q312 177 326 175'))],
    [mp(circ(258, 156, 15)), mp({ d: `${ell(262, 158, 10)} ${ellCCW(259, 154.5, 3.6)}`, dot: true })],
    [mp(circ(276, 192, 8, 0.8)), mp(line('M240 134 Q252 128 266 134', 0.9))],
    [mp({ d: BH_BELLY })],
    [scales(mb(BH_BELLY), { x: 100, y: 125, w: 150, h: 140 }, 6, 0.6)],
    [mp({ d: BH_WING }), mp({ d: 'M204 226 C196 268 166 298 126 298', clip: BH_WING, w: 0.8 }), mp({ d: 'M190 208 C186 240 162 268 134 284', clip: BH_WING, w: 0.8 })],
    [feathers(mb(BH_WING), { x: 70, y: 140, w: 120, h: 80 }, 11, 0.6)],
    MOTHER_TAIL.map((t, i) => mp(hp(t, [BH_BODY, ...MOTHER_TAIL.slice(i + 1)]))),
    [mp(hp(T(leafD(26, 8), 236, 120, 1, -100), [BH_BODY])), mp(hp(T(leafD(30, 9), 232, 120, 1, -80), [BH_BODY])), mp(hp(T(leafD(24, 7), 226, 122, 1, -122), [BH_BODY]))],
    [{ d: BRANCH_MOM }, { d: ell(70, 243, 8, 4), w: 0.8 }, { d: 'M110 236 Q118 242 112 250 M150 238 Q156 244 152 252', w: 0.7 }],
    [...[172, 232].map((x) => mp(hp(`M${x - 5} 322 L${x - 5} 346 M${x + 5} 322 L${x + 5} 346`, [BH_BODY]))), ...[172, 232].map((x) => mp({ d: MB_FOOT(x) }))],
    // the nest
    [{ d: NEST_BOWL }],
    [{ d: hide(nestRimBack(), CH_ALL) }],
    [line(`M${nest.cx - nest.rx - 4} ${nest.cy + 4} L${nest.cx - nest.rx - 22} ${nest.cy - 10} M${nest.cx + nest.rx + 4} ${nest.cy + 2} L${nest.cx + nest.rx + 18} ${nest.cy - 12}`, 1.1)],
    [hatch(NEST_BOWL, box(150, 300, 250, 90), 20, 10, 0.6), hatch(NEST_BOWL, box(150, 300, 250, 90), -20, 10, 0.6)],
    // the chicks
    ...CH.map((c) => [{ d: hide(c.head, [NEST_BOWL]) }, { d: hide(c.beak, [NEST_BOWL]) }, { d: c.throat, w: 0.8 }]),
    ...CH.map((c) => [...c.eyes, ...c.cheeks]),
    CAT_PIECES,
    [{ d: BRANCH_LOW }],
    // leaves and hearts
    [spr1.stem, spr1.leaves], [spr1.veins],
    [spr2.stem, spr2.leaves], [spr2.veins],
    [spr3.stem, spr3.leaves, spr3.veins],
    [heart(300, 150, 1.1, -12), heart(340, 200, 1.4, 10), heart(268, 214, 0.8, -8), heart(380, 246, 0.8, 14)],
    [sun2.disc, sun2.rays],
    sun2.face,
    [{ d: hide(cloud(196, 70, 84, 1), [mb(BH_BODY)]) }, { d: cloud(268, 128, 70, 2, true) }],
    [...flower(40, 352, 6, 14, 6), line(`M40 366 Q36 380 42 392`, 0.9), ...flower(84, 346, 5, 11, 5, 18), line(`M84 357 Q88 372 80 392`, 0.9)],
    [tuft(30, 372, 1, -2), tuft(140, 372, 0.9, 3), tuft(250, 134, 0.01, 0)].slice(0, 2),
  ],
};

// ================================================================ 3. A hummingbird at big flowers in a garden
/** a big flower: petals (open, ending on the middle), the middle, closed petal shapes (to hide things behind), veins */
function bigFlower(x: number, y: number, rc: number, rp: number, n: number, rot = 0, wide = 0.5): { petals: string; mid: string; shapes: string[]; veins: string; seeds: Piece } {
  const d = flowerD(x, y, rc, rp, n, rot, wide);
  const shapes = d.petals.split(/(?=M)/).map((p) => p.trim() + 'Z');
  const vs: string[] = [];
  for (let k = 0; k < n; k++) {
    const a = ((rot + (k * 360) / n) * Math.PI) / 180;
    vs.push(`M${f(x + Math.cos(a) * rc * 1.5)} ${f(y + Math.sin(a) * rc * 1.5)} L${f(x + Math.cos(a) * rp * 0.82)} ${f(y + Math.sin(a) * rp * 0.82)}`);
  }
  return { petals: d.petals, mid: d.mid, shapes, veins: vs.join(' '), seeds: dots(d.mid, { x: x - rc, y: y - rc, w: rc * 2, h: rc * 2 }, 7, 1.3) };
}
const HB_BODY = 'M206 142 C200 118 182 110 166 112 C144 116 134 136 136 156 C136 170 140 182 146 192 C140 214 132 240 138 262 C144 276 164 280 180 272 C204 262 214 238 212 214 C212 196 208 178 205 164 L294 178 L206 142Z';
const HB_BELLY = pebble(178, 238, 26, 36, 8);
const hbWing = 'M0 0 C14 -40 78 -64 150 -46 C126 -34 112 -22 96 -12 C70 4 30 12 0 0Z';
const HB_BIB = 'M190 168 Q212 178 210 202 Q182 200 170 180 Z';
const HB_WF = T(hbWing, 162, 204, 0.95, -112, false);
const HB_WB = T(hbWing, 178, 196, 0.8, -62, false);
const HB_TAIL = [78, 98, 118].map((a) => T(featherD(72, 11), 164, 264, 1, a));
const hbWingLines = (x: number, y: number, ang: number, len: number, clip: string, hideBy: string[]): Piece => ({ d: hide([-16, -10, -4, 2, 8].map((da) => T(`M${f(len * 0.18)} 0 L${f(len * 0.95)} 0`, x, y, 1, ang + da)).join(' '), hideBy), clip, w: 0.7 });

const FL1 = bigFlower(322, 262, 16, 68, 5, -90);
const FL2 = bigFlower(92, 300, 14, 54, 6, -80, 0.46);
const FL3 = bigFlower(352, 118, 11, 36, 5, -60);
const FL4 = bigFlower(40, 196, 9, 28, 6, -90);
const FLOWERS = [FL1, FL2, FL3, FL4];
const FLOWER_FRONT = FLOWERS.flatMap((fl) => [...fl.shapes, fl.mid]);
const GROUND3 = 'M-10 338 C80 326 160 344 250 334 C320 326 370 330 410 336';
const fencePicket = (x: number): string => `M${x} 330 L${x} 262 Q${x + 18} 246 ${x + 36} 262 L${x + 36} 330`;
const FENCE = Array.from({ length: 12 }, (_, i) => fencePicket(i * 36 - 18)).join(' ');
const bee = (x: number, y: number, s = 1): Piece[] => [
  { d: T(`${ell(0, 0, 14, 10)}`, x, y, s) },
  { d: T('M-4 -9 Q-6 0 -4 9 M4 -9 Q6 0 4 9', x, y, s), w: 0.9 },
  { d: T('M-2 -9 Q-8 -24 -16 -20 Q-14 -10 -2 -9Z', x, y, s) },
  { d: T('M4 -9 Q4 -26 14 -24 Q16 -12 4 -9Z', x, y, s) },
  { d: T('M-14 0 L-19 0', x, y, s), w: 1.2 },
  eyeSmall(x + 8 * s, y - 2 * s, 2 * s),
];

const SUN3 = sunPieces(44, 46, 22, 12);
const HUMMING: Lesson = {
  id: 'meadow-hummingbird', af: 'Kolibrie by die groot blomme', en: 'The hummingbird at the big flowers', level: 4, size: 400,
  steps: [
    [{ d: hide(HB_BODY, [HB_WF]) }],
    [{ d: HB_WF }],
    [{ d: hide(HB_WB, [HB_BODY, HB_WF]) }],
    [hbWingLines(162, 204, -112, 135, HB_WF, []), hbWingLines(178, 196, -62, 115, HB_WB, [HB_BODY, HB_WF])],
    [...eye(172, 142, 12, 0.25, 0.1)],
    [{ d: 'M205 142 Q209 152 205 164', w: 0.9 }, circ(196, 160, 6, 0.7)],
    [{ d: HB_BIB }, scales(HB_BIB, { x: 166, y: 166, w: 50, h: 40 }, 4.5, 0.5)],
    [{ d: HB_BELLY }, feathers(HB_BELLY, { x: 150, y: 202, w: 60, h: 80 }, 11, 0.6)],
    [...[[-100, 22, 112], [-78, 24, 112], [-122, 18, 114]].map(([a, l, y]) => ({ d: hide(T(leafD(l, 6), 166, y, 1, a), [HB_BODY]) }))],
    ...HB_TAIL.map((t, i) => [{ d: hide(t, [HB_BODY, ...HB_TAIL.slice(i + 1)]) }]),
    // the garden fence
    [{ d: hide(FENCE, [HB_BODY, HB_WF, ...HB_TAIL, ...FLOWER_FRONT]) }],
    [{ d: hide('M-10 276 L410 276 M-10 308 L410 308', [HB_BODY, ...HB_TAIL, ...FLOWER_FRONT]), w: 0.9 }],
    [{ d: hide(GROUND3, [...FLOWER_FRONT]) }, tuft(20, 336, 1.1, 2), tuft(150, 340, 1, -3), tuft(250, 334, 0.9, 3), tuft(390, 334, 1.1, -2)],
    // flowers
    ...[FL1, FL2].map((fl) => [{ d: hide(fl.petals, []) }, { d: fl.mid }]),
    [{ d: FL1.veins, w: 0.6 }, { d: FL2.veins, w: 0.6 }, FL1.seeds, FL2.seeds],
    [...[FL3, FL4].flatMap((fl) => [{ d: fl.petals }, { d: fl.mid }]), { d: FL3.veins, w: 0.6 }, { d: FL4.veins, w: 0.6 }],
    [{ d: hide('M322 330 C318 360 330 380 322 410 M92 352 C96 376 86 392 92 410 M352 154 C348 200 340 220 346 262 M40 224 C42 250 36 270 40 300', FLOWER_FRONT), w: 1.1 }],
    [...leaf(318, 366, -140, 34, 9), ...leaf(324, 384, -35, 32, 9), ...leaf(92, 380, -35, 30, 8), ...leaf(90, 392, -150, 28, 8)],
    [SUN3.disc, SUN3.rays],
    SUN3.face,
    [{ d: cloud(214, 62, 100, 0) }, { d: cloud(140, 36, 60, 2, true) }],
    [...butterfly(288, 98, 0.9, 20)],
    bee(240, 190, 0.8),
    [heart(250, 130, 0.7, -10)],
  ],
};

// ================================================================ 4. Ducks on a pond
/** a wavy line from x0 to x1 round the height y (absolute curves) */
function wavy(x0: number, x1: number, y: number, amp: number, per: number, ph = 0): string {
  let d = `M${f(x0)} ${f(y)}`;
  let up = true;
  let x = x0;
  while (x < x1 - 0.5) {
    const xe = Math.min(x + per, x1);
    d += ` Q${f((x + xe) / 2)} ${f(y + (up ? -amp : amp) * 2)} ${f(xe)} ${f(y)}`;
    up = !up;
    x = xe;
  }
  void ph;
  return d;
}
/** a lily pad seen from above: a squashed circle with a notch; (x, y) is the middle */
function padD(x: number, y: number, rx: number, ang: number, sq = 0.45): string {
  const ry = rx * sq;
  const pt = (a: number): string => `${f(x + rx * Math.cos(a))} ${f(y + ry * Math.sin(a))}`;
  const a0 = (ang * Math.PI) / 180;
  return `M${f(x)} ${f(y)} L${pt(a0 - 0.2)} A${f(rx)} ${f(ry)} 0 1 0 ${pt(a0 + 0.2)}Z`;
}
const padVeins = (x: number, y: number, rx: number, ang: number, sq = 0.45): string => {
  const out: string[] = [];
  for (let k = 1; k <= 5; k++) {
    const a = ((ang + 18 + k * 56) * Math.PI) / 180;
    out.push(`M${f(x + rx * 0.2 * Math.cos(a))} ${f(y + rx * 0.2 * sq * Math.sin(a))} L${f(x + rx * 0.72 * Math.cos(a))} ${f(y + rx * 0.72 * sq * Math.sin(a))}`);
  }
  return out.join(' ');
};
/** a water lily: pointed petals in a fan over (x, y) */
const lilyD = (x: number, y: number, s: number): string[] => [-62, -30, 0, 30, 62].map((a) => T(leafD(26, 7.5), x, y, s, a - 90));
/** a dragonfly seen from above at (x, y), nose to the right */
function dragonfly(x: number, y: number, s: number, rot: number): Piece[] {
  const t = (d: string): string => T(d, x, y, s, rot);
  const body = ell(0, 0, 28, 3.6);
  const wings = [[8, -9, -22], [8, 9, 22], [-4, -8, -14], [-4, 8, 14]].map(([wx, wy, a]) => t(T(ell(0, 0, 17, 5.2), wx + 4, wy, 1, a)));
  return [
    { d: wings.map((w) => hide(w, [t(body)])).join(' ') },
    { d: t(body) },
    { d: t('M-14 -3 L-14 3 M-6 -3.5 L-6 3.5 M2 -3.6 L2 3.6 M10 -3.5 L10 3.5 M18 -3.2 L18 3.2'), w: 0.7 },
    { d: t(ell(30, 0, 6)) },
    { d: t(`${ell(32, -2.6, 2.4)} ${ell(32, 2.6, 2.4)}`), dot: true },
  ];
}
const DUCK_BODY = 'M283 84 C280 66 266 58 250 58 C230 58 216 74 216 94 C216 110 222 122 214 132 C196 124 150 118 108 116 C84 114 70 108 56 98 C60 130 68 152 90 170 C124 196 204 204 246 180 C276 164 290 140 274 124 C268 118 278 108 283 102 L283 84Z';
const DUCK_BEAK = 'M283 84 Q312 82 320 93 Q312 106 283 102';
const DUCK_WING = 'M186 142 C218 148 222 170 196 174 C152 180 114 162 96 142 C128 150 156 148 186 142Z';
interface DuckSpec {
  px: number;
  py: number;
  s: number;
  detail: boolean;
}
function duck({ px, py, s, detail }: DuckSpec): { body: Piece; beak: Piece[]; eye: Piece[]; wing: Piece[]; cut: string; wl: string } {
  const D = (d: string): string => T(T(d, -150, -130), px, py, s, 0, true);
  const P = (x: number, y: number): Pt => {
    const q = segs(D(`M${x} ${y}`))[0].v;
    return [q[0], q[1]];
  };
  const wy = py + 44 * s;
  const x0 = px - 150 * s;
  const x1 = px + 104 * s;
  const wl = wavy(x0, x1, wy, 2.2 * Math.max(0.6, s * 1.3), 12 * s + 4);
  const cut = `${wl} L${f(x1)} 450 L${f(x0)} 450Z`;
  const [ex, ey] = P(266, 86);
  const [cx, cy] = P(258, 108);
  return {
    body: { d: hide(D(DUCK_BODY), [cut]) },
    beak: [{ d: D(DUCK_BEAK) }, { d: D('M286 93 Q302 96 318 93'), w: 0.8 }],
    eye: [...eye(ex, ey, (detail ? 9 : 10.5) * s, -0.25, 0.1), { d: ell(cx, cy, 6 * s), w: 0.7 }],
    wing: [{ d: hide(D(DUCK_WING), [cut]) }, ...(detail ? [{ d: D('M180 146 Q172 160 176 174 M154 146 Q148 160 150 172 M126 142 Q122 154 124 162'), w: 0.8 }] : [])],
    cut,
    wl,
  };
}
const dk = [
  duck({ px: 168, py: 256, s: 0.8, detail: true }),
  duck({ px: 290, py: 310, s: 0.28, detail: false }),
  duck({ px: 334, py: 340, s: 0.28, detail: false }),
  duck({ px: 262, py: 372, s: 0.28, detail: false }),
];
const POND_TOP = 'M-10 196 C60 188 130 202 200 194 C270 186 340 198 410 192';
const POND = under(POND_TOP);
const PADS: Array<[number, number, number, number]> = [[116, 344, 38, 200], [170, 388, 26, 300], [372, 384, 24, 20], [200, 318, 20, 60]];
const rippleLines = (x: number, y: number, w: number): string => `${wavy(x, x + w, y, 2, 10)} ${wavy(x + w * 0.2, x + w * 0.8, y + 7, 1.6, 9)}`;
const reed = (x: number, y0: number, y1: number, bend: number): string => `M${x} ${y0} Q${x + bend} ${f((y0 + y1) / 2)} ${f(x + bend * 1.6)} ${y1}`;
const reedsL = [reed(10, 340, 212, 8), reed(32, 348, 240, -6)];
const reedsR = [reed(392, 340, 208, -8), reed(372, 350, 238, 6)];
const reedTop = (d: string): { x: number; y: number } => {
  const v = segs(d)[1].v;
  return { x: v[2], y: v[3] };
};
const HILL_A = 'M-10 178 C40 142 110 134 170 168 C190 180 200 192 212 202';
const HILL_B = 'M150 204 C200 164 300 128 410 162';
const hillTree = (hill: string, x: number, r: number): { crown: string; trunk: string; cy: number } => {
  const yb = yAt(hill, x);
  const cy = yb - r - 14;
  return { crown: crownD(x, cy, r, 6, 2), trunk: `M${x - 4} ${f(cy + r * 0.8)} L${x - 4} ${f(yb)} M${x + 4} ${f(cy + r * 0.8)} L${x + 4} ${f(yb)}`, cy };
};
const t4a = hillTree(HILL_A, 70, 30);
const t4b = hillTree(HILL_B, 322, 26);
const SUN4 = sunPieces(336, 50, 24, 12);
const DUCK_ALL = dk.map((d) => d.body.d);
const duckFronts = [0, 1, 2, 3].map((i) => T(T(DUCK_BODY, -150, -130), [168, 290, 334, 262][i], [256, 310, 340, 372][i], [0.8, 0.28, 0.28, 0.28][i], 0, true));
void DUCK_ALL;

const reedHeads = [...reedsL, ...reedsR].map((d) => reedTop(d));
const cattail = (x: number, y: number, rot: number): string => T(ell(0, 0, 6.5, 19), x, y, 1, rot);
const rippleRing = (x: number, y: number, rx: number): string => wavy(x - rx, x + rx, y, 1.6, rx / 2.5);
const fm = (a: number[]): Piece[] => a.map((v) => ({ d: String(v) }));
void fm;

const DUCKS: Lesson = {
  id: 'meadow-duck-pond', af: 'Eende en eendjies op die dam', en: 'Ducks and ducklings on the pond', level: 4, size: 400,
  steps: [
    [dk[0].body],
    [...dk[0].beak],
    [...dk[0].eye],
    [...dk[0].wing],
    [{ d: dk[0].wl }],
    ...dk.slice(1).map((d) => [d.body, ...d.beak, ...d.eye.slice(0, 2), ...d.wing.slice(0, 1), { d: d.wl }]),
    // the pond and the shore
    [{ d: hide(POND_TOP, duckFronts) }],
    [{ d: hide(`${wavy(-10, 410, 230, 2.5, 18)} ${wavy(-10, 410, 262, 2.5, 18)}`, duckFronts), w: 0.6 }],
    [{ d: hide(HILL_A, [POND]) }, { d: hide(HILL_B, [POND]) }],
    [{ d: t4a.crown }, { d: t4a.trunk }, { d: t4b.crown }, { d: t4b.trunk }],
    // lily pads
    [...PADS.map(([x, y, r, a]) => ({ d: padD(x, y, r, a) }))],
    [...PADS.map(([x, y, r, a]) => ({ d: padVeins(x, y, r, a), w: 0.6 }))],
    [{ d: lilyD(116, 340, 1).join(' ') }, { d: lilyD(170, 384, 0.8).join(' ') }],
    [spot(116, 340, 3), spot(170, 384, 2.4)],
    // reeds
    [...reedsL.map((d) => ({ d, w: 1 })), ...reedsR.map((d) => ({ d, w: 1 }))],
    [...reedHeads.map((h, k) => ({ d: cattail(h.x, h.y + 4, k % 2 ? 8 : -6) })), ...reedHeads.map((h, k) => ({ d: `M${f(h.x)} ${f(h.y - 12)} L${f(h.x + (k % 2 ? 2 : -2))} ${f(h.y - 26)}`, w: 0.8 }))].slice(0, 16),
    [...[[10, 330, -80, 40], [32, 336, -100, 38]].flatMap(([x, y, a, l]) => leaf(x, y, a, l, 5)), ...[[392, 330, -100, 40], [372, 340, -80, 38]].flatMap(([x, y, a, l]) => leaf(x, y, a, l, 5))],
    [{ d: [rippleLines(4, 300, 40), rippleLines(250, 296, 36), rippleLines(300, 392, 70), rippleLines(40, 380, 50), rippleLines(330, 316, 30)].join(' '), w: 0.7 }],
    [{ d: [rippleRing(116, 348, 50), rippleRing(170, 392, 34), rippleRing(372, 388, 30)].join(' '), w: 0.7 }],
    // the sky
    ...[dragonfly(120, 104, 1, -20)].map((d) => d),
    dragonfly(232, 140, 0.8, 12),
    [SUN4.disc, SUN4.rays],
    SUN4.face,
    [{ d: cloud(14, 62, 100, 0) }, { d: cloud(150, 44, 74, 2, true) }, { d: cloud(212, 98, 60, 1) }],
  ],
};

// ================================================================ 5. The owl in the big tree at night
/** a crescent moon: outer circle (cx, cy, R), cut by a circle of radius r2 whose middle is dx to the right */
function crescentD(cx: number, cy: number, R: number, dx: number, r2: number): string {
  const a = (R * R - r2 * r2 + dx * dx) / (2 * dx);
  const h = Math.sqrt(R * R - a * a);
  const top: Pt = [cx + a, cy - h];
  const bot: Pt = [cx + a, cy + h];
  const ang = (p: Pt, c: Pt): number => Math.atan2(p[1] - c[1], p[0] - c[0]);
  let span = ang(top, [cx + dx, cy]) - ang(bot, [cx + dx, cy]);
  while (span < 0) span += 2 * Math.PI;
  return `M${f(top[0])} ${f(top[1])} A${R} ${R} 0 1 0 ${f(bot[0])} ${f(bot[1])} A${r2} ${r2} 0 ${span > Math.PI ? 1 : 0} 1 ${f(top[0])} ${f(top[1])}Z`;
}
const sparkleD = (x: number, y: number, r: number): string => `M${f(x)} ${f(y - r)} Q${f(x + r * 0.12)} ${f(y - r * 0.12)} ${f(x + r)} ${f(y)} Q${f(x + r * 0.12)} ${f(y + r * 0.12)} ${f(x)} ${f(y + r)} Q${f(x - r * 0.12)} ${f(y + r * 0.12)} ${f(x - r)} ${f(y)} Q${f(x - r * 0.12)} ${f(y - r * 0.12)} ${f(x)} ${f(y - r)}Z`;
const pineD = (x: number, y: number, s: number): string => `M${f(x)} ${f(y - 46 * s)} L${f(x + 14 * s)} ${f(y - 24 * s)} L${f(x + 7 * s)} ${f(y - 24 * s)} L${f(x + 20 * s)} ${f(y - 2 * s)} L${f(x + 3 * s)} ${f(y - 2 * s)} L${f(x + 3 * s)} ${f(y + 8 * s)} L${f(x - 3 * s)} ${f(y + 8 * s)} L${f(x - 3 * s)} ${f(y - 2 * s)} L${f(x - 20 * s)} ${f(y - 2 * s)} L${f(x - 7 * s)} ${f(y - 24 * s)} L${f(x - 14 * s)} ${f(y - 24 * s)}Z`;

const OWL_BODY = 'M120 96 L146 130 C170 120 230 120 254 130 L280 96 C292 130 296 160 292 184 C318 210 326 270 300 322 C280 356 240 366 200 366 C160 366 120 356 100 322 C74 270 82 210 108 184 C104 160 108 130 120 96Z';
const OWL_D1 = ell(164, 172, 40);
const OWL_D2 = ell(236, 172, 40);
const OWL_BEAK = 'M189 190 Q200 181 211 190 Q207 208 200 216 Q193 208 189 190Z';
const OWL_BELLY = ell(200, 292, 42, 64);
const OWL_WING_L = 'M114 198 C88 240 92 300 126 336 C150 318 156 262 146 216 C140 202 126 194 114 198Z';
const OWL_WING_R = mirror(OWL_WING_L);
const owlFoot = (x: number): string => T(bumpy([[-13, -8, 7], [0, -12, 7], [13, -8, 7]], 0), x, 372, 1, 180);
const OWL_FEET = [172, 228].map(owlFoot);
const BRANCH5_T = 'M-10 382 C100 376 250 384 346 378';
const BRANCH5_B = 'M-10 402 C100 396 250 404 346 398';
const TRUNK5 = 'M340 412 C344 330 330 250 342 160 C348 100 340 60 332 -12';
const TRUNK5_AREA = 'M340 412 C344 330 330 250 342 160 C348 100 340 60 332 -12 L420 -12 L420 412Z';
const MOON5 = crescentD(62, 76, 46, 24, 38);
const sp5 = spray(12, 366, -32, 3, 24);
const sp6 = spray(338, 64, 196, 3, 22);
const sp7 = spray(342, 262, 164, 3, 22);
const starsList: Array<[number, number, number, number]> = [[132, 36, 13, 10], [214, 62, 8, -8], [262, 28, 11, 6], [312, 86, 8, 0], [24, 150, 9, 12], [30, 218, 8, 0], [160, 20, 6, 0]];

const OWL5: Lesson = {
  id: 'meadow-owl-night', af: 'Uil in die groot boom in die nag', en: 'The owl in the big tree at night', level: 4, size: 400,
  steps: [
    [{ d: OWL_BODY }],
    [{ d: OWL_D1 }, { d: hide(OWL_D2, [OWL_D1]) }],
    [circ(164, 176, 24), circ(236, 176, 24)],
    [{ d: `${ell(168, 178, 15)} ${ellCCW(163, 172, 4.6)}`, dot: true }, { d: `${ell(232, 178, 15)} ${ellCCW(227, 172, 4.6)}`, dot: true }],
    [{ d: OWL_BEAK }],
    [{ d: 'M128 138 Q152 120 182 138 M218 138 Q248 120 272 138', w: 0.9 }, { d: 'M126 108 Q130 122 142 130 M274 108 Q270 122 258 130', w: 0.8 }],
    [{ d: OWL_BELLY }],
    [feathers(OWL_BELLY, { x: 150, y: 222, w: 100, h: 140 }, 11, 0.6)],
    [{ d: OWL_WING_L }, { d: OWL_WING_R }],
    [{ d: 'M130 214 Q104 256 124 322 M138 222 Q124 268 140 318', clip: OWL_WING_L, w: 0.8 }, { d: mirror('M130 214 Q104 256 124 322 M138 222 Q124 268 140 318'), clip: OWL_WING_R, w: 0.8 }],
    [scales(OWL_WING_L, { x: 84, y: 250, w: 80, h: 100 }, 7, 0.55), scales(OWL_WING_R, { x: 236, y: 250, w: 80, h: 100 }, 7, 0.55)],
    [{ d: 'M178 138 Q200 128 222 138', w: 0.8 }, { d: 'M196 118 L200 128 L204 118', w: 0.8 }],
    [...OWL_FEET.map((d) => ({ d })), ...[172, 228].map((x) => ({ d: hide(`M${x - 5} 356 L${x - 5} 374 M${x + 5} 356 L${x + 5} 374`, [OWL_BODY]) }))],
    // the branch and the tree
    [{ d: hide(BRANCH5_T, OWL_FEET) }, { d: BRANCH5_B }, { d: 'M346 378 L346 398', w: 0.8 }],
    [{ d: TRUNK5 }, hatch(TRUNK5_AREA, { x: 330, y: 0, w: 90, h: 412 }, 84, 11, 0.5)],
    [{ d: ell(375, 300, 12, 20), w: 0.8 }, { d: ell(366, 120, 9, 14), w: 0.8 }],
    [sp6.stem, sp6.leaves, sp6.veins, sp7.stem, sp7.leaves, sp7.veins],
    [sp5.stem, sp5.leaves], [sp5.veins],
    // the night
    [{ d: MOON5 }, { d: 'M40 70 Q47 76 54 70', w: 0.9 }, circ(46, 94, 4, 0.7)],
    ...[starsList].map((l) => l.map(([x, y, r, rot]) => star(x, y, r, rot))),
    [{ d: [sparkleD(190, 40, 8), sparkleD(70, 160, 9), sparkleD(318, 120, 7), sparkleD(244, 96, 6)].join(' ') }],
    [{ d: hide(`M-10 330 C40 300 110 296 150 326`, [OWL_BODY]) }],
    [{ d: pineD(40, 310, 1.1) }, { d: pineD(88, 318, 0.8) }],
    [{ d: cloud(8, 236, 62, 2) }],
    [...[[30, 180], [56, 268], [320, 190], [322, 150]].flatMap(([x, y]) => [spot(x, y, 2.4), circ(x, y, 6.5, 0.6)])],
  ],
};

// ================================================================ 6. A toucan in the rainforest
const TB = (d: string): string => T(T(d, -180, -230), 190, 214, 0.82);
const tbp = (p: Piece): Piece => ({ ...p, d: TB(p.d), ...(p.clip ? { clip: TB(p.clip) } : {}) });
const TC_BODY = 'M140 170 C120 230 150 300 200 338 C240 366 300 350 316 300 C332 250 310 200 270 176 C230 154 170 150 140 170Z';
const TC_HEAD = ell(152, 140, 46);
const TC_BEAK = 'M122 112 C96 96 48 108 18 170 C58 160 92 172 124 176Z';
const TC_BIB = 'M146 186 C142 230 172 262 202 252 C224 244 222 202 206 186 C190 174 158 174 146 186Z';
const TC_WING = 'M222 196 C268 196 304 250 296 322 C272 330 242 300 230 262 C220 240 216 218 222 196Z';
const TC_TAIL = [58, 80, 102].map((a) => T(featherD(92, 12), 262, 330, 1, a));
const tcFoot = (x: number): string => T(bumpy([[-13, -8, 7], [0, -12, 7], [13, -8, 7]], 0), x, 338, 1, 180);
const TC_FEET = [220, 270].map(tcFoot);
const BRANCH6_T = 'M-10 336 C60 330 200 340 360 334';
const BRANCH6_B = 'M-10 362 C60 356 200 366 360 360';
const BRANCH6_FRONT = [...TC_FEET.map(TB)];

/** a monstera leaf: a big heart with slits and holes, its stem at (x, y), pointing along ang */
function monstera(x: number, y: number, s: number, ang: number): { leaf: string; veins: string; holes: string } {
  const body = 'M0 0 C-34 -6 -66 -44 -44 -84 C-34 -102 -14 -100 0 -84 C14 -100 34 -102 44 -84 C66 -44 34 -6 0 0Z';
  const veins = 'M0 -6 L0 -84 M0 -20 L-34 -46 M0 -20 L34 -46 M0 -42 L-38 -72 M0 -42 L38 -72';
  const holes = `${ell(-18, -34, 4, 7)} ${ell(18, -34, 4, 7)} ${ell(-22, -58, 4, 7)} ${ell(22, -58, 4, 7)}`;
  return { leaf: T(body, x, y, s, ang), veins: T(veins, x, y, s, ang), holes: T(holes, x, y, s, ang) };
}
const mon1 = monstera(52, 322, 0.95, 8);
const fr1 = spray(30, 50, 22, 6, 36, 8);
const fr2 = spray(120, -6, 78, 4, 30, 8);
const vineD = (x: number, y1: number, bend: number): string => `M${x} -10 Q${x + bend} ${f(y1 / 2)} ${f(x + bend * 0.3)} ${y1}`;
const vines = [vineD(104, 80, 12), vineD(180, 56, -10)];
const BAN1 = T(leafD(124, 28), 358, 150, 1, 196);
const BAN2 = T(leafD(120, 26), 358, 62, 1, 188);
const TRUNK_L = 'M24 -12 C28 100 14 240 24 336';
const TRUNK_L_AREA = 'M24 -12 C28 100 14 240 24 336 L-20 336 L-20 -12Z';
const vineLeaves = (x: number, y1: number, bend: number): Piece[] => [0.35, 0.55, 0.75, 0.95].flatMap((t, k) => {
  const px = x + bend * (2 * t * (1 - t) * 0.5 + t * t * 0.3);
  const py = y1 * t;
  return [{ d: leafO(px, py, k % 2 ? 30 : 150, 18, 6) }];
});
const FL6a = bigFlower(48, 380, 9, 26, 6, -80);
const FL6b = bigFlower(350, 378, 9, 24, 5, -70);
const TRUNK6_AREA = 'M358 -12 C352 100 366 240 354 340 L420 340 L420 -12Z';

const TOUCAN: Lesson = {
  id: 'meadow-toucan-rainforest', af: 'Toekan in die reënwoud', en: 'The toucan in the rainforest', level: 4, size: 400,
  steps: [
    [tbp({ d: hide(TC_BODY, [TC_HEAD]) })],
    [tbp({ d: hide(TC_HEAD, [TC_BEAK]) })],
    [tbp({ d: TC_BEAK })],
    [tbp({ d: 'M124 148 C92 146 52 156 24 168', w: 0.9 }), tbp({ d: 'M112 104 Q120 140 112 176 M96 100 Q104 140 94 172 M80 106 Q88 144 76 168 M64 118 Q70 148 58 166', clip: TC_BEAK, w: 0.8 })],
    [tbp(circ(112, 130, 3, 0.7)), tbp(circ(150, 130, 20)), ...eye(...(segs(TB('M152 132'))[0].v.slice(0, 2) as [number, number]), 11 * 0.82)],
    [tbp(circ(186, 152, 7, 0.7)), tbp({ d: 'M130 98 Q150 88 170 98', w: 0.9 })],
    [tbp({ d: TC_BIB })],
    [feathers(TB(TC_BIB), { x: 120, y: 170, w: 120, h: 110 }, 9, 0.55)],
    [tbp({ d: TC_WING }), tbp({ d: 'M236 214 Q264 240 270 300 M250 206 Q282 232 284 292', clip: TC_WING, w: 0.8 })],
    [feathers(TB(TC_WING), { x: 200, y: 250, w: 120, h: 90 }, 12, 0.55)],
    ...TC_TAIL.map((t, i) => [tbp({ d: hide(t, [TC_BODY, ...TC_TAIL.slice(i + 1)]) })]),
    [...TC_FEET.map((d) => ({ d: TB(d) })), ...[220, 270].map((x) => ({ d: hide(TB(`M${x - 5} 322 L${x - 5} 340 M${x + 5} 322 L${x + 5} 340`), [TB(TC_BODY)]) }))],
    [{ d: hide(BRANCH6_T, [...BRANCH6_FRONT, ...TC_TAIL.map(TB)]) }, { d: hide(BRANCH6_B, TC_TAIL.map(TB)) }, { d: ell(70, 349, 12, 5), w: 0.8 }, { d: 'M120 340 Q128 350 122 360 M170 340 Q176 350 172 362', w: 0.7 }],
    // the forest
    [{ d: 'M358 -12 C352 100 366 240 354 340' }, hatch(TRUNK6_AREA, { x: 340, y: 0, w: 80, h: 340 }, 86, 10, 0.5)],
    [{ d: mon1.leaf }, { d: mon1.holes }, { d: mon1.veins, w: 0.7 }],
    [fr1.stem, fr1.leaves], [fr1.veins],
    [fr2.stem, fr2.leaves], [fr2.veins],
    [...vines.map((d) => ({ d, w: 0.9 }))],
    [...vineLeaves(104, 80, 12), ...vineLeaves(180, 56, -10)],
    [{ d: BAN1 }, { d: BAN2 }, { d: T('M8 0 L112 0', 358, 150, 1, 196), w: 0.7 }, { d: T('M8 0 L108 0', 358, 62, 1, 188), w: 0.7 }],
    [hatch(BAN1, { x: 230, y: 90, w: 130, h: 80 }, 126, 8, 0.45), hatch(BAN2, { x: 236, y: 20, w: 130, h: 70 }, 118, 8, 0.45)],
    [{ d: TRUNK_L }, hatch(TRUNK_L_AREA, { x: -20, y: 0, w: 60, h: 336 }, 86, 9, 0.5)],
    [...flower(112, 90, 3.5, 11, 5), ...flower(176, 66, 3.5, 11, 5, 18), ...[[86, 40], [124, 56], [160, 30]].map(([x, y]) => spot(x, y, 2.6))],
    [...[FL6a, FL6b].flatMap((fl) => [{ d: fl.petals }, { d: fl.mid }]), { d: FL6a.veins, w: 0.6 }, { d: FL6b.veins, w: 0.6 }],
    [FL6a.seeds, FL6b.seeds],
    [...[[110, 384], [170, 388], [230, 384], [290, 388]].flatMap(([x, y], k) => flower(x, y, 4, 11, 5, k * 20)), tuft(140, 398, 0.8, 2), tuft(260, 398, 0.8, -2)],
    [...butterfly(120, 236, 1, -14)],
  ],
};
void [dots, ellipsePath, feathers, fur, hatch, leaves, scales, stripes, waves, mirror, hp, eyeSmall, eye, line, leaf, tuft, heart, star, sunPieces, flower, pebble, under, box, cloud, spot, circ, starD, leafO];
  return [BIRD_HILL, MOTHER_BIRD, HUMMING, DUCKS, OWL5, TOUCAN];
}

export const SCENES_MEADOW: Lesson[] = lazyScenes([
  ['meadow-bird-hill', 'Die diksak voël op die heuwel', 'The chubby bird on the hill'],
  ['meadow-mother-nest', 'Ma-voël en haar drie kuikens', 'Mother bird and her three chicks'],
  ['meadow-hummingbird', 'Kolibrie by die groot blomme', 'The hummingbird at the big flowers'],
  ['meadow-duck-pond', 'Eende en eendjies op die dam', 'Ducks and ducklings on the pond'],
  ['meadow-owl-night', 'Uil in die groot boom in die nag', 'The owl in the big tree at night'],
  ['meadow-toucan-rainforest', 'Toekan in die reënwoud', 'The toucan in the rainforest']
], build, 400);
