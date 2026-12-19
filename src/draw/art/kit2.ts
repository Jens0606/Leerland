// Kit for the second batch of dense pictures (vehicles, cities, mandalas, ornate animals, doodle pages ...).
//
// A picture is a stack of layers, back to front. A layer has an outline (drawn, and it hides what lies behind it)
// and details (patterns, lines, spots) that are cut to the inside of the outline. Everything that a layer in front
// covers is removed from the layers behind it, so every shape stays closed and every area can be coloured.
// The cutting is done here, on points of the lines (see `cut`), so a pattern keeps its visible part exactly.
// The picture is built the first time somebody asks for its steps (the catalogue has many pictures).
import type { Lesson, Piece } from '../lessons';
import { circleRing, dotRing, drops, petals, scallops, spokes, starRing } from '../pattern';
import { bricks, dots, feathers, fur, grid, hatch, leaves, scales, shingles, stripes, waves } from '../pattern';
import { boxOf, flatten, inShape, shapeOf, smooth, tf } from './scenes-reef';
import type { Pt, SP } from './scenes-reef';

export type { Pt, SP };
const r1 = (n: number): string => String(Math.round(n * 20) / 20);
const rad = (d: number): number => (d * Math.PI) / 180;
type Shape = ReturnType<typeof shapeOf>;

// ------------------------------------------------------------------------------------------ shapes

/** A closed smooth curve through points (a third number 1 = a sharp corner). */
export const bz = (pts: SP[], k = 1): string => smooth(pts, true, k);
/** An open smooth curve through points. */
export const curve = (pts: SP[], k = 1): string => smooth(pts, false, k);
export const poly = (pts: Pt[], close = true): string => `M${pts.map(([x, y]) => `${r1(x)} ${r1(y)}`).join(' L')}${close ? 'Z' : ''}`;
/** A rectangle with round corners (radius r). */
export const rr = (x: number, y: number, w: number, h: number, r = 0): string => {
  const q = Math.min(r, w / 2, h / 2);
  if (q <= 0) return `M${r1(x)} ${r1(y)} H${r1(x + w)} V${r1(y + h)} H${r1(x)}Z`;
  return `M${r1(x + q)} ${r1(y)} H${r1(x + w - q)} Q${r1(x + w)} ${r1(y)} ${r1(x + w)} ${r1(y + q)} V${r1(y + h - q)} Q${r1(x + w)} ${r1(y + h)} ${r1(x + w - q)} ${r1(y + h)} H${r1(x + q)} Q${r1(x)} ${r1(y + h)} ${r1(x)} ${r1(y + h - q)} V${r1(y + q)} Q${r1(x)} ${r1(y)} ${r1(x + q)} ${r1(y)}Z`;
};
export const circ = (x: number, y: number, r: number): string => `M${r1(x - r)} ${r1(y)} A${r1(r)} ${r1(r)} 0 1 0 ${r1(x + r)} ${r1(y)} A${r1(r)} ${r1(r)} 0 1 0 ${r1(x - r)} ${r1(y)}Z`;
export const ell = (x: number, y: number, rx: number, ry: number, rot = 0): string => {
  const d = `M${r1(x - rx)} ${r1(y)} A${r1(rx)} ${r1(ry)} 0 1 0 ${r1(x + rx)} ${r1(y)} A${r1(rx)} ${r1(ry)} 0 1 0 ${r1(x - rx)} ${r1(y)}Z`;
  return rot ? turn(d, x, y, rot) : d;
};
/** Moves, scales (about the origin), turns and mirrors a path. */
export const xf = (d: string, x = 0, y = 0, s = 1, rot = 0, fx = false): string => tf(d, { x, y, s, rot, fx });
/** Turns a path about a point (degrees), optionally scaling about it. */
export const turn = (d: string, cx: number, cy: number, rot: number, s = 1): string => tf(tf(d, { x: -cx, y: -cy }), { x: cx, y: cy, rot, s });
/** Mirrors a path left to right about the vertical line x = cx. */
export const mirror = (d: string, cx: number): string => tf(tf(d, { x: -cx }), { x: cx, fx: true });
/** Places a shape drawn around (0,0). */
export const at = (d: string, x: number, y: number, s = 1, rot = 0, fx = false): string => tf(d, { x, y, s, rot, fx });
/** n copies of a path turned about a point. */
export const rep = (d: string, cx: number, cy: number, n: number, start = 0): string[] => Array.from({ length: n }, (_, k) => turn(d, cx, cy, start + (360 / n) * k));
/** A ring sector (a band between two radii and two angles). */
export const sector = (cx: number, cy: number, ra: number, rb: number, a0: number, a1: number): string => {
  const p = (r: number, a: number): string => `${r1(cx + r * Math.cos(rad(a)))} ${r1(cy + r * Math.sin(rad(a)))}`;
  const big = a1 - a0 > 180 ? 1 : 0;
  return `M${p(ra, a0)} A${r1(ra)} ${r1(ra)} 0 ${big} 1 ${p(ra, a1)} L${p(rb, a1)} A${r1(rb)} ${r1(rb)} 0 ${big} 0 ${p(rb, a0)}Z`;
};
/** A gear outline: teeth on radius r, the root at r - depth. */
export const gear = (cx: number, cy: number, r: number, teeth: number, depth: number): string => {
  const pts: Pt[] = [];
  for (let k = 0; k < teeth; k++) {
    const a = (360 / teeth) * k;
    const w = 360 / teeth;
    for (const [o, rr2] of [[0.0, r - depth], [0.12, r - depth], [0.22, r], [0.52, r], [0.62, r - depth]] as Array<[number, number]>) pts.push([cx + rr2 * Math.cos(rad(a + w * o)), cy + rr2 * Math.sin(rad(a + w * o))]);
  }
  return poly(pts);
};
/** A teardrop / petal from (0,0) up to (0,-len), width w; place with `at`. */
export const petal = (len: number, w: number): string => `M0 0 C${r1(w)} ${r1(-len * 0.25)} ${r1(w * 0.8)} ${r1(-len * 0.75)} 0 ${r1(-len)} C${r1(-w * 0.8)} ${r1(-len * 0.75)} ${r1(-w)} ${r1(-len * 0.25)} 0 0Z`;
/** A leaf with a pointed tip from (0,0) to (len,0) (pointing right), width w. */
export const leaf = (len: number, w: number): string => `M0 0 C${r1(len * 0.25)} ${r1(-w)} ${r1(len * 0.7)} ${r1(-w * 0.8)} ${r1(len)} 0 C${r1(len * 0.7)} ${r1(w * 0.8)} ${r1(len * 0.25)} ${r1(w)} 0 0Z`;
/** A five-or-more pointed star. */
export const star = (cx: number, cy: number, R: number, r: number, n = 5, rot = -90): string => {
  const pts: Pt[] = [];
  for (let k = 0; k < n * 2; k++) pts.push([cx + (k % 2 ? r : R) * Math.cos(rad(rot + (180 / n) * k)), cy + (k % 2 ? r : R) * Math.sin(rad(rot + (180 / n) * k))]);
  return poly(pts);
};
/** A scalloped cloud-like band: n bumps along a straight line, closed below by `base`. */
export const bumps = (x0: number, x1: number, y: number, n: number, h: number, base: number): string => {
  const w = (x1 - x0) / n;
  let d = `M${r1(x0)} ${r1(base)} L${r1(x0)} ${r1(y)}`;
  for (let k = 0; k < n; k++) d += ` Q${r1(x0 + w * (k + 0.5))} ${r1(y - h * 2)} ${r1(x0 + w * (k + 1))} ${r1(y)}`;
  return `${d} L${r1(x1)} ${r1(base)}Z`;
};
export const bboxOf = (d: string | string[]): [number, number, number, number] => boxOf((Array.isArray(d) ? d : [d]).flatMap((s) => flatten(s, 12)));
export const centreOf = (d: string): Pt => {
  const [x0, y0, x1, y1] = bboxOf(d);
  return [(x0 + x1) / 2, (y0 + y1) / 2];
};

// ------------------------------------------------------------------------------------------ fills (patterns)

export interface Dt {
  d: string;
  w?: number;
  dot?: boolean;
  /** not cut to the inside of the outline */
  free?: boolean;
  /** also cut to the inside of this shape (what fill() sets) */
  within?: string;
}
export type Any = Dt | Piece | Array<Dt | Piece | Any> | null | undefined | false;

const boxFor = (d: string | string[]): { x: number; y: number; w: number; h: number } => {
  const [x0, y0, x1, y1] = bboxOf(d);
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
};

export type Kind = 'hatch' | 'cross' | 'scales' | 'feathers' | 'fur' | 'dots' | 'bricks' | 'shingles' | 'diamonds' | 'grid' | 'waves' | 'leaves' | 'stripes' | 'rings' | 'lotus' | 'chevron' | 'arches' | 'zig';
/** A pattern that fills the shape d (it is cut to the shape's inside when the layer is built). a = size, b = angle / second size. */
export function fill(d: string | string[], kind: Kind, a = 8, b = 0, w = 0.6): Dt {
  return { ...fill0(d, kind, a, b, w), within: Array.isArray(d) ? d.join(' ') : d };
}
function fill0(d: string | string[], kind: Kind, a: number, b: number, w: number): Dt {
  const bx = boxFor(d);
  const e = 'M0 0Z';
  let p: Piece;
  switch (kind) {
    case 'hatch': p = hatch(e, bx, b, a, w); break;
    case 'cross': return { d: `${hatch(e, bx, 45, a, w).d} ${hatch(e, bx, -45, a, w).d}`, w };
    case 'scales': p = scales(e, bx, a, w); break;
    case 'feathers': p = feathers(e, bx, a, w); break;
    case 'fur': p = fur(e, bx, a, b || 25, w); break;
    case 'dots': p = dots(e, bx, a, b || 1.2); break;
    case 'bricks': p = bricks(e, bx, a, b || a / 2, w); break;
    case 'shingles': p = shingles(e, bx, a, b || a * 0.75, w); break;
    case 'diamonds': p = grid(e, bx, a, w, 45); break;
    case 'grid': p = grid(e, bx, a, w, b); break;
    case 'waves': p = waves(e, bx, a, b || a * 0.75, w); break;
    case 'leaves': p = leaves(e, bx, a, w); break;
    case 'stripes': p = stripes(e, bx, a, b || 80, 3, 2); break;
    case 'rings': {
      const parts: string[] = [];
      const gap = a * 2.1;
      for (let j = 0, y = bx.y; y < bx.y + bx.h + gap; j++, y += gap * 0.87) for (let x = bx.x + (j % 2 ? gap / 2 : 0); x < bx.x + bx.w + gap; x += gap) parts.push(circ(x, y, a));
      return { d: parts.join(' '), w };
    }
    case 'lotus': {
      // overlapping circles on a hexagonal lattice (flower of life)
      const parts: string[] = [];
      const gap = a;
      for (let j = 0, y = bx.y; y < bx.y + bx.h + gap; j++, y += gap * 0.87) for (let x = bx.x + (j % 2 ? gap / 2 : 0); x < bx.x + bx.w + gap; x += gap) parts.push(circ(x, y, gap));
      return { d: parts.join(' '), w };
    }
    case 'chevron': {
      const parts: string[] = [];
      for (let y = bx.y; y < bx.y + bx.h + a; y += a) {
        let s = `M${r1(bx.x - a)} ${r1(y)}`;
        for (let x = bx.x - a; x < bx.x + bx.w + a * 2; x += a * 2) s += ` L${r1(x + a)} ${r1(y + a * 0.8)} L${r1(x + a * 2)} ${r1(y)}`;
        parts.push(s);
      }
      return { d: parts.join(' '), w };
    }
    case 'zig': {
      const parts: string[] = [];
      for (let x = bx.x; x < bx.x + bx.w + a; x += a) {
        let s = `M${r1(x)} ${r1(bx.y - a)}`;
        for (let y = bx.y - a; y < bx.y + bx.h + a * 2; y += a * 2) s += ` L${r1(x + a * 0.5)} ${r1(y + a)} L${r1(x)} ${r1(y + a * 2)}`;
        parts.push(s);
      }
      return { d: parts.join(' '), w };
    }
    case 'arches': {
      const parts: string[] = [];
      for (let j = 0, y = bx.y; y < bx.y + bx.h + a; j++, y += a) for (let x = bx.x - a + (j % 2 ? a / 2 : 0); x < bx.x + bx.w + a; x += a) parts.push(`M${r1(x)} ${r1(y)} V${r1(y - a * 0.4)} A${r1(a / 2)} ${r1(a / 2)} 0 0 1 ${r1(x + a)} ${r1(y - a * 0.4)} V${r1(y)}`);
      return { d: parts.join(' '), w };
    }
  }
  const out: Dt = { d: p.d, w: p.w ?? w };
  if (p.dot) out.dot = true;
  return out;
}

/** Copies of a shape scaled about its middle: rings inside rings. */
export function nest(d: string, ks: number[], w = 0.7): Dt {
  const [cx, cy] = centreOf(d);
  return { d: ks.map((k) => turn(d, cx, cy, 0, k)).join(' '), w };
}
/** A shape scaled about its middle. */
export const inset = (d: string, k: number): string => {
  const [cx, cy] = centreOf(d);
  return turn(d, cx, cy, 0, k);
};
/** Little round spots at points. */
export const spots = (pts: Array<[number, number]>, r = 1.4): Dt => ({ d: pts.map(([x, y]) => circ(x, y, r)).join(' '), dot: true });
/** Rings at points (rivets, buttons, windows). */
export const rings = (pts: Array<[number, number]>, r: number, w = 0.7): Dt => ({ d: pts.map(([x, y]) => circ(x, y, r)).join(' '), w });
/** Rivets along a path: small circles every `gap` units. */
export function rivets(path: string, gap: number, r = 1.5, filled = false): Dt {
  const pts: string[] = [];
  for (const pl of flatten(path, 40)) {
    let acc = gap / 2;
    for (let i = 1; i < pl.length; i++) {
      const [ax, ay] = pl[i - 1];
      const [bx, by] = pl[i];
      let seg = Math.hypot(bx - ax, by - ay);
      let t0 = 0;
      while (acc <= seg) {
        t0 += acc;
        seg -= acc;
        const t = t0 / (t0 + seg);
        pts.push(circ(ax + (bx - ax) * t, ay + (by - ay) * t, r));
        acc = gap;
      }
      acc -= seg;
    }
  }
  return filled ? { d: pts.join(' '), dot: true } : { d: pts.join(' '), w: 0.7 };
}
/** A line `off` units inside/outside a closed shape is not offset exactly: use nest for that. A dashed seam along a path: short dashes as little lines. */
export const seam = (path: string, gap = 6, len = 3): Dt => {
  const out: string[] = [];
  for (const pl of flatten(path, 40)) {
    let acc = 0;
    for (let i = 1; i < pl.length; i++) {
      const [ax, ay] = pl[i - 1];
      const [bx, by] = pl[i];
      const L = Math.hypot(bx - ax, by - ay) || 1;
      acc += L;
      if (acc >= gap) {
        acc = 0;
        const ux = (bx - ax) / L;
        const uy = (by - ay) / L;
        out.push(`M${r1(bx - ux * len)} ${r1(by - uy * len)} L${r1(bx)} ${r1(by)}`);
      }
    }
  }
  return { d: out.join(' '), w: 0.6 };
};
export { circleRing, dotRing, drops, petals, scallops, spokes, starRing };

// ------------------------------------------------------------------------------------------ cutting

const near = (a: Pt, b: Pt, c: Pt): boolean => Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) < 0.03 * (Math.hypot(c[0] - a[0], c[1] - a[1]) + 0.01);

function cutPath(d: string, okFor: (box: [number, number, number, number]) => (x: number, y: number) => boolean, dot: boolean): string {
  const out: string[] = [];
  for (const part of d.split(/(?=M)/)) {
    if (!part.trim()) continue;
    const pls = flatten(part, 30);
    const ok = okFor(boxOf(pls));
    if (dot) {
      const [x0, y0, x1, y1] = boxOf(pls);
      const cx = (x0 + x1) / 2;
      const cy = (y0 + y1) / 2;
      if (ok(cx, cy) && ok(x0, cy) && ok(x1, cy) && ok(cx, y0) && ok(cx, y1)) out.push(part);
      continue;
    }
    // densify every polyline, test the points, and keep the runs that are visible
    let allOk = true;
    const runs: string[] = [];
    for (const pl of pls) {
      const pts: Pt[] = [pl[0]];
      for (let i = 1; i < pl.length; i++) {
        const n = Math.max(1, Math.ceil(Math.hypot(pl[i][0] - pl[i - 1][0], pl[i][1] - pl[i - 1][1]) / 3.5));
        for (let k = 1; k <= n; k++) pts.push([pl[i - 1][0] + ((pl[i][0] - pl[i - 1][0]) * k) / n, pl[i - 1][1] + ((pl[i][1] - pl[i - 1][1]) * k) / n]);
      }
      const fl = pts.map(([x, y]) => ok(x, y));
      if (fl.every((b) => b)) continue;
      allOk = false;
      const edge = (a: Pt, b: Pt, aOk: boolean): Pt => {
        let [p, q] = [a, b];
        for (let k = 0; k < 9; k++) {
          const m: Pt = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
          if (ok(m[0], m[1]) === aOk) p = m;
          else q = m;
        }
        return p;
      };
      let i = 0;
      while (i < pts.length) {
        if (!fl[i]) {
          i++;
          continue;
        }
        let j = i;
        while (j + 1 < pts.length && fl[j + 1]) j++;
        const run: Pt[] = [];
        if (i > 0) run.push(edge(pts[i], pts[i - 1], true));
        for (let k = i; k <= j; k++) run.push(pts[k]);
        if (j < pts.length - 1) run.push(edge(pts[j], pts[j + 1], true));
        // drop points on a straight stretch
        const keep: Pt[] = [run[0]];
        for (let k = 1; k < run.length - 1; k++) if (!near(keep[keep.length - 1], run[k], run[k + 1])) keep.push(run[k]);
        keep.push(run[run.length - 1]);
        if (keep.length > 1 && Math.hypot(keep[0][0] - keep[keep.length - 1][0], keep[0][1] - keep[keep.length - 1][1]) + keep.length > 0.3) runs.push(`M${keep.map(([x, y]) => `${r1(x)} ${r1(y)}`).join(' L')}`);
        i = j + 1;
      }
    }
    if (allOk) out.push(part);
    else out.push(...runs);
  }
  return out.join(' ');
}

// ------------------------------------------------------------------------------------------ the picture

interface Layer {
  outline: string[];
  shapes: Shape[];
  hide: boolean;
  ow: number;
  dts: Dt[];
  /** a layer with no outline of its own is drawn together with the one before it (same step) */
  join: boolean;
}

const flat = (xs: Any): Dt[] => {
  if (!xs) return [];
  if (Array.isArray(xs)) return xs.flatMap((x) => flat(x as Any));
  const p = xs as Piece & Dt;
  return p.d ? [{ d: p.d, w: p.w, dot: p.dot, free: p.free, within: p.within }] : [];
};

export class Pic {
  layers: Layer[] = [];
  /**
   * A layer: an outline (a path, or several), and what is drawn inside it. `o.hide` false = the outline lets the lines behind it show;
   * `o.w` = the thickness of the outline. null outline = loose details (not cut to an outline, only hidden by layers in front).
   */
  layer(outline: string | string[] | null, details: Any = [], o: { hide?: boolean; w?: number; join?: boolean } = {}): this {
    const outs = outline === null ? [] : Array.isArray(outline) ? outline : [outline];
    this.layers.push({ outline: outs, shapes: outs.map((s) => shapeOf([s])), hide: o.hide !== false, ow: o.w ?? 1.5, dts: flat(details).map((x) => (outline === null ? { ...x, free: true } : x)), join: o.join ?? false });
    return this;
  }
  /** Several layers, in the order given. */
  many(outlines: Array<string | [string, Any] | [string, Any, { hide?: boolean; w?: number }]>): this {
    for (const x of outlines) {
      if (typeof x === 'string') this.layer(x);
      else this.layer(x[0], x[1], x[2]);
    }
    return this;
  }
  steps(): Piece[][] {
    const n = this.layers.length;
    const steps: Piece[][] = [];
    for (let i = 0; i < n; i++) {
      const L = this.layers[i];
      const front = this.layers.slice(i + 1).filter((l) => l.hide).flatMap((l) => l.shapes);
      const own = L.shapes;
      const touch = (list: Shape[], b: [number, number, number, number]): Shape[] => list.filter((s) => !(s.x1 < b[0] - 1 || s.x0 > b[2] + 1 || s.y1 < b[1] - 1 || s.y0 > b[3] + 1));
      const hiddenIn = (b: [number, number, number, number]) => {
        const fs = touch(front, b);
        return (x: number, y: number): boolean => fs.some((s) => inShape(s, x, y));
      };
      const insideIn = (b: [number, number, number, number]) => {
        const os = touch(own, b);
        return (x: number, y: number): boolean => os.some((s) => inShape(s, x, y));
      };
      const step: Piece[] = [];
      for (const d of L.outline) {
        const c = cutPath(d, (b) => { const h = hiddenIn(b); return (x, y) => !h(x, y); }, false);
        if (c && L.ow > 0) step.push({ d: c, w: L.ow });
      }
      for (const t of L.dts) {
        const wsh = t.within ? shapeOf([t.within]) : null;
        const c = cutPath(t.d, (b) => {
          const h = hiddenIn(b);
          if (t.free) return (x, y) => !h(x, y);
          const i = insideIn(b);
          return (x, y) => i(x, y) && !h(x, y) && (!wsh || inShape(wsh, x, y));
        }, !!t.dot);
        if (c) step.push({ d: c, ...(t.dot ? { dot: true } : {}), ...{ w: t.w ?? 0.7 } });
      }
      if (!step.length) continue;
      if (L.join && steps.length) steps[steps.length - 1].push(...step);
      else steps.push(step);
    }
    // a step a child can copy: at most twelve lines
    return steps.flatMap((st) => (st.length <= 16 ? [st] : Array.from({ length: Math.ceil(st.length / 12) }, (_, k) => st.slice(k * 12, k * 12 + 12))));
  }
}

/** A lesson whose lines are made the first time they are needed. */
export function lazyPic(id: string, af: string, en: string, build: (p: Pic) => void): Lesson {
  let steps: Piece[][] | null = null;
  const l = { id, af, en, level: 4, size: 400 } as Lesson;
  Object.defineProperty(l, 'steps', {
    enumerable: true,
    configurable: true,
    get: () => {
      if (!steps) {
        const p = new Pic();
        build(p);
        steps = p.steps();
      }
      return steps;
    },
  });
  return l;
}

// ------------------------------------------------------------------------------------------ rings of ornaments

/** An ornament drawn on (0,0) pointing up, repeated n times round (cx, cy) at radius R; ks = smaller copies inside each (rings in rings). */
export function radial(cx: number, cy: number, R: number, n: number, shape: string, ks: number[] = [], o: { start?: number; w?: number; dot?: number } = {}): Dt[] {
  const d0 = at(shape, cx, cy - R);
  const parts = [d0, ...ks.map((k) => inset(d0, k))];
  const out: Dt[] = [{ d: parts.flatMap((p) => rep(p, cx, cy, n, o.start ?? 0)).join(' '), w: o.w }];
  if (o.dot) {
    const [tx, ty] = centreOf(d0);
    out.push({ d: rep(circ(tx, ty, o.dot), cx, cy, n, o.start ?? 0).join(' '), dot: true });
  }
  return out;
}
/** A comma / paisley shape from (0,0) pointing up, length len. */
export const paisley = (len: number, w: number): string => bz([[0, 0, 1], [w * 0.9, -len * 0.25], [w * 0.7, -len * 0.62], [-w * 0.1, -len * 0.82], [-w * 0.55, -len], [-w * 0.2, -len * 0.62], [-w * 0.5, -len * 0.3]]);
/** An arch (a window with a round top) from (0,0) up. */
export const arch = (w: number, h: number): string => `M${r1(-w / 2)} 0 V${r1(-h + w / 2)} A${r1(w / 2)} ${r1(w / 2)} 0 0 1 ${r1(w / 2)} ${r1(-h + w / 2)} V0Z`;
/** A kite / diamond from (0,0) up. */
export const kite = (len: number, w: number, at0 = 0.4): string => `M0 0 L${r1(w)} ${r1(-len * at0)} L0 ${r1(-len)} L${r1(-w)} ${r1(-len * at0)}Z`;
/** A tulip-like bud from (0,0) up with a notch. */
export const bud = (len: number, w: number): string => bz([[0, 0, 1], [w, -len * 0.35], [w * 0.9, -len * 0.8], [w * 0.35, -len * 0.95], [0, -len * 0.78, 1], [-w * 0.35, -len * 0.95], [-w * 0.9, -len * 0.8], [-w, -len * 0.35]]);
/** A circle ring of n small circles of radius r at distance R (as one Dt). */
export const ringDots = (cx: number, cy: number, R: number, n: number, r: number, fillIt = false, start = -90): Dt => ({ d: Array.from({ length: n }, (_, k) => circ(cx + R * Math.cos(rad(start + (360 / n) * k)), cy + R * Math.sin(rad(start + (360 / n) * k)), r)).join(' '), ...(fillIt ? { dot: true } : { w: 0.8 }) });
/** Concentric circles. */
export const circles = (cx: number, cy: number, rs: number[], w = 1): Dt => ({ d: rs.map((r) => circ(cx, cy, r)).join(' '), w });
/** n lines from radius ra to rb. */
export const rays = (cx: number, cy: number, ra: number, rb: number, n: number, start = -90, w = 0.7): Dt => ({ d: Array.from({ length: n }, (_, k) => { const a = rad(start + (360 / n) * k); return `M${r1(cx + ra * Math.cos(a))} ${r1(cy + ra * Math.sin(a))} L${r1(cx + rb * Math.cos(a))} ${r1(cy + rb * Math.sin(a))}`; }).join(' '), w });
/** n arcs (scallops) between radius R points, bulging outward; size relative to the gap. */
export const lace = (cx: number, cy: number, R: number, n: number, bulge = 1, start = -90): Dt => {
  const parts: string[] = [];
  const half = (Math.PI / n) * 1;
  const rr0 = R * Math.sin(half) * bulge;
  for (let k = 0; k < n; k++) {
    const a = rad(start + (360 / n) * k);
    const b = rad(start + (360 / n) * (k + 1));
    parts.push(`M${r1(cx + R * Math.cos(a))} ${r1(cy + R * Math.sin(a))} A${r1(rr0)} ${r1(rr0)} 0 0 1 ${r1(cx + R * Math.cos(b))} ${r1(cy + R * Math.sin(b))}`);
  }
  return { d: parts.join(' '), w: 0.8 };
};

type ShapeFn = (len: number, hw: number) => string;
const SHAPES: Record<string, ShapeFn> = {
  petal: (l, w) => petal(l, w),
  arch: (l, w) => arch(w * 2, l),
  kite: (l, w) => kite(l, w, 0.4),
  bud: (l, w) => bud(l, w),
  paisley: (l, w) => paisley(l, w * 1.4),
  leaf: (l, w) => `M0 0 C${r1(w * 1.1)} ${r1(-l * 0.2)} ${r1(w * 0.5)} ${r1(-l * 0.7)} 0 ${r1(-l)} C${r1(-w * 0.5)} ${r1(-l * 0.7)} ${r1(-w * 1.1)} ${r1(-l * 0.2)} 0 0Z`,
  tri: (l, w) => `M${r1(-w)} 0 L0 ${r1(-l)} L${r1(w)} 0Z`,
  round: (l, w) => `M${r1(-w)} 0 V${r1(-l + w)} A${r1(w)} ${r1(w)} 0 0 1 ${r1(w)} ${r1(-l + w)} V0Z`,
  drop: (l, w) => bz([[0, -l, 1], [w * 0.75, -l * 0.45], [w, -l * 0.2], [0, 0], [-w, -l * 0.2], [-w * 0.75, -l * 0.45]]),
  oval: (l, w) => ell(0, -l / 2, w, l / 2),
};
/** A ring of n ornaments filling the band between radii r0 and r1 (grown from r0 outwards; inward = grown from r1 towards the middle). */
export function band(cx: number, cy: number, r0: number, r1_: number, n: number, kind: keyof typeof SHAPES, ks: number[] = [], o: { start?: number; fw?: number; inward?: boolean; w?: number; dot?: number } = {}): Dt[] {
  const len = r1_ - r0;
  const base = o.inward ? r1_ : r0;
  const hw = (o.fw ?? 0.92) * (Math.PI * base) / n;
  let shape = SHAPES[kind](len, Math.min(hw, len * 1.2));
  if (o.inward) shape = xf(shape, 0, 0, 1, 180);
  return radial(cx, cy, base, n, shape, ks, o);
}
