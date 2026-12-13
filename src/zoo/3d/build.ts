// The sheet that a builder draws on: adds shapes, with the little rules that keep blends sane.
import type { Prim, V3 } from './model';
import { len } from './vec';

export type PoseName = 'idle' | 'walk' | 'eat' | 'sleep';
export interface Pose {
  name: PoseName;
  /** seconds (the walk cycle, blinking, breathing run on it) */
  t: number;
  /** when swimming in a tank the animal floats instead of standing */
  under: boolean;
  /** number between 0 and 1 that is fixed for the species (small differences between animals) */
  seed: number;
}

export class B {
  prims: Prim[] = [];

  /** a round cone from a to b */
  cap(a: V3, b: V3, ra: number, rb: number, mat = 0, k = 4): void {
    const l = len([a[0] - b[0], a[1] - b[1], a[2] - b[2]]);
    if (l < Math.abs(ra - rb) + 0.05) {
      // one end swallows the other: a sphere will do
      this.ball(ra >= rb ? a : b, Math.max(ra, rb), mat, k);
      return;
    }
    this.prims.push({ t: 0, a, ra, b, rb, mat, k: Math.min(k, Math.min(ra, rb) * 1.1) });
  }

  /** an ellipsoid whose long axis runs a -> b, half width w (sideways) and half height h */
  ell(a: V3, b: V3, w: number, h: number, mat = 0, k = 4): void {
    if (len([a[0] - b[0], a[1] - b[1], a[2] - b[2]]) < 0.05) b = [b[0] + 0.05, b[1], b[2]];
    this.prims.push({ t: 1, a, ra: w, b, rb: h, mat, k: Math.min(k, Math.min(w, h) * 1.1) });
  }

  ball(c: V3, r: number, mat = 0, k = 4): void {
    this.prims.push({ t: 2, a: c, ra: r, b: c, rb: r, mat, k: Math.min(k, r * 1.1) });
  }

  /** an eye looking along `gaze`; closed eyes become a flat dark lens */
  eye(c: V3, r: number, gaze: V3, closed: boolean): void {
    if (closed) {
      this.prims.push({ t: 1, a: [c[0] - r * 0.9, c[1], c[2]], ra: r * 0.28, b: [c[0] + r * 0.9, c[1] - r * 0.1, c[2]], rb: r * 0.28, mat: 3, k: 0 });
      return;
    }
    this.prims.push({ t: 4, a: c, ra: r, b: gaze, rb: r, mat: 4, k: 0 });
  }
}

/** A curve through points: cones between neighbours, radii eased from r0 to r1. */
export function tube(b: B, pts: V3[], r0: number, r1: number, mat = 0, k = 4, bulge = 0): void {
  for (let i = 0; i < pts.length - 1; i++) {
    const t0 = i / (pts.length - 1);
    const t1 = (i + 1) / (pts.length - 1);
    const rr = (t: number): number => r0 + (r1 - r0) * t + bulge * Math.sin(t * Math.PI) * Math.max(r0, r1);
    b.cap(pts[i], pts[i + 1], rr(t0), rr(t1), mat, k);
  }
}
