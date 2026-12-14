// Shared pieces of the anatomy-based builders (sea animals, reptiles, amphibians, prehistoric animals): smooth profiles along a
// body, a body made of ellipsoids along a curved spine, flat fins and membranes, teeth, scales. Pure helpers on the shape list.
import type { B } from './build';
import { Mat, type V3 } from './model';
import { add, lerp3, mul, norm, sub } from './vec';

/** A smooth curve through (t, value) keys (Hermite with Catmull-Rom slopes): the radius of a body from nose to tail. */
export function prof(keys: Array<[number, number]>): (t: number) => number {
  const n = keys.length;
  const m: number[] = keys.map((_k, i) => {
    const a = keys[Math.max(0, i - 1)], c = keys[Math.min(n - 1, i + 1)];
    return c[0] === a[0] ? 0 : (c[1] - a[1]) / (c[0] - a[0]);
  });
  return (t) => {
    if (t <= keys[0][0]) return keys[0][1];
    if (t >= keys[n - 1][0]) return keys[n - 1][1];
    let i = 0;
    while (t > keys[i + 1][0]) i++;
    const x0 = keys[i][0], x1 = keys[i + 1][0], h = x1 - x0;
    const u = (t - x0) / h, u2 = u * u, u3 = u2 * u;
    const v = (2 * u3 - 3 * u2 + 1) * keys[i][1] + (u3 - 2 * u2 + u) * h * m[i] + (-2 * u3 + 3 * u2) * keys[i + 1][1] + (u3 - u2) * h * m[i + 1];
    return Math.max(0, v);
  };
}

/** A body along a curved spine: `n` ellipsoids, each from half way to the station before to half way to the one after, sized by the cross-section there. */
export interface Spine {
  /** centre line, t from 0 (nose) to 1 (tail tip) */
  at: (t: number) => V3;
  /** half height and half width of the cross-section (picture units) */
  ry: (t: number) => number;
  rz: (t: number) => number;
}

export function bodyAlong(b: B, s: Spine, n: number, mat: number, k: number, t0 = 0, t1 = 1, over = 1.0): void {
  const dt = (t1 - t0) / n;
  for (let i = 0; i < n; i++) {
    const tc = t0 + (i + 0.5) * dt;
    const ta = Math.max(0, tc - dt * (0.5 + over)), tb = Math.min(1, tc + dt * (0.5 + over));
    b.ell(s.at(ta), s.at(tb), s.rz(tc), s.ry(tc), mat, k);
  }
}

/** A flat fin standing on edge (a dorsal fin, a tail fin, a shark's tail lobe): thin sideways, `chord` high. */
export function vfin(b: B, root: V3, tip: V3, chord: number, thick: number, mat: number, k = 0.8): void {
  b.ell(root, tip, Math.max(thick, 0.18), Math.max(chord, 0.2), mat, k);
}
/** A flat fin lying flat (flipper, fluke, wing): thin vertically, `chord` wide. */
export function hfin(b: B, root: V3, tip: V3, chord: number, thick: number, mat: number, k = 0.8): void {
  b.ell(root, tip, Math.max(chord, 0.2), Math.max(thick, 0.18), mat, k);
}

/** A swept triangular fin on edge: a leading edge ellipsoid from the base front up to the tip and a second leaf closing the trailing edge. */
export function sweptFin(b: B, frontBase: V3, backBase: V3, tip: V3, thick: number, mat: number, k = 0.9): void {
  const w = norm(sub(tip, frontBase));
  const len = Math.hypot(tip[0] - frontBase[0], tip[1] - frontBase[1]);
  const base = Math.hypot(backBase[0] - frontBase[0], backBase[1] - frontBase[1]);
  const ch = Math.max(base * 0.34, len * 0.1);
  // the leaf runs along the leading edge; its width reaches back to the trailing edge
  b.ell(lerp3(frontBase, add(frontBase, mul(w, -len * 0.04)), 0), tip, Math.max(thick, 0.18), ch, mat, k);
  b.ell(lerp3(backBase, tip, 0.05), lerp3(backBase, tip, 0.8), Math.max(thick * 0.8, 0.16), Math.max(ch * 0.55, 0.2), mat, k);
}

/** A row of little teeth along a line (the line is where the lips meet), pointing down by `drop`. */
export function teeth(b: B, from: V3, to: V3, n: number, size: number, drop: V3, mat: number = Mat.Bone): void {
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const p = lerp3(from, to, t);
    b.cap(p, add(p, mul(drop, size * (1 - Math.abs(t - 0.5) * 0.4))), size * 0.2 + 0.1, 0.05, mat, 0.02);
  }
}

/** A row of balls (scutes, studs, scales) along a line with the radius tapering. */
export function studs(b: B, pts: V3[], r0: number, r1: number, mat: number, k = 0.3): void {
  const n = pts.length;
  for (let i = 0; i < n; i++) b.ball(pts[i], r0 + (r1 - r0) * (n > 1 ? i / (n - 1) : 0), mat, k);
}

/** Position on a polyline at fraction t (0..1 along its length). */
export function along(pts: V3[], t: number): V3 {
  const f = Math.max(0, Math.min(1, t)) * (pts.length - 1);
  const i = Math.min(pts.length - 2, Math.floor(f));
  return lerp3(pts[i], pts[i + 1], f - i);
}
