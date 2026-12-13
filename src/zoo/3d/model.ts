// What the 3D renderer is given: a list of soft shapes (round cones, ellipsoids, spheres) in the animal's own space
// (x forward, y up, z towards the viewer's side; one unit is one picture pixel at scale 1), the colours of its
// materials and its pattern. Pure data: the builders make it, shader.ts draws it.
export type V3 = [number, number, number];

export const Mat = { Body: 0, Alt: 1, Accent: 2, Dark: 3, Eye: 4, Bone: 5, Flesh: 6, Body2: 7 } as const;
export const Surf = { Smooth: 0, Fur: 1, Skin: 2, Scales: 3, Feathers: 4, Soft: 5 } as const;
export const Pat = { None: 0, Stripes: 1, Spots: 2, Rosettes: 3, Giraffe: 4, Patches: 5, Speckle: 6, Rings: 7, Diamonds: 8, Bars: 9, Saddle: 10 } as const;

/** t: 0 round cone a->b (radii ra, rb), 1 ellipsoid with its long axis a->b (ra: half width, rb: half height), 2 sphere (a, ra), 4 eye (a, ra; b is the gaze). */
export interface Prim { t: 0 | 1 | 2 | 4; a: V3; ra: number; b: V3; rb: number; mat: number; k: number }

export interface MatDef { col: string; patterned: boolean; surf: number; bump: number; gloss: number; fuzz: number }

export interface PatternDef { kind: number; scale: number; contrast: number; seed: number; col: string }

export interface Scene {
  prims: Prim[];
  mats: MatDef[];
  pattern: PatternDef;
  eyeCol: string;
  /** belly lightness (0..1), wetness, brightness gain */
  belly: number;
  gloss: number;
  gain: number;
  /** the picture will be mirrored when drawn: light it from the other side so that it still comes from the left on the screen */
  flip?: boolean;
}

/** The shape texture is 1024 texels wide (256 shapes a row of 4 texels each), so any number of rows fits whatever the device's texture limit. */
export const MAX_PRIMS = 768;
export const PRIM_ROW = 256;

// ---------- camera: the angled view of the zoo (a tile is a diamond twice as wide as high: 30 degrees above the ground) ----------
export const ELEV = Math.PI / 6;
/** Where the camera stands round the animal: 90 degrees is straight at its side, less is more from the front. */
export const AZIM = (68 * Math.PI) / 180;

export interface Cam { r: V3; u: V3; c: V3 }
export function camera(azim = AZIM, elev = ELEV): Cam {
  const c: V3 = [Math.cos(azim) * Math.cos(elev), Math.sin(elev), Math.sin(azim) * Math.cos(elev)];
  let r: V3 = [c[2], 0, -c[0]];
  const l = Math.hypot(r[0], r[1], r[2]);
  r = [r[0] / l, 0, r[2] / l];
  const u: V3 = [c[1] * r[2] - c[2] * r[1], c[2] * r[0] - c[0] * r[2], c[0] * r[1] - c[1] * r[0]];
  return { r, u, c };
}

/** Axis-aligned box round all the shapes (with a margin for the blend). */
export function bounds(prims: Prim[], pad = 2): { min: V3; max: V3 } {
  const min: V3 = [1e9, 1e9, 1e9];
  const max: V3 = [-1e9, -1e9, -1e9];
  // smooth blends swell the union of many overlapping shapes beyond any one of them
  let kmax = 0;
  for (const p of prims) kmax = Math.max(kmax, p.k);
  pad = Math.max(pad, 1 + kmax * 0.75);
  for (const p of prims) {
    const e = p.t === 2 || p.t === 4 ? p.ra : p.t === 1 ? Math.max(p.ra, p.rb) : Math.max(p.ra, p.rb);
    for (const q of p.t === 2 || p.t === 4 ? [p.a] : [p.a, p.b]) {
      for (let i = 0; i < 3; i++) {
        min[i] = Math.min(min[i], q[i] - e - pad);
        max[i] = Math.max(max[i], q[i] + e + pad);
      }
    }
  }
  return { min, max };
}

/** The rectangle (picture units, relative to the point on the ground below the animal, y down) that the box takes up on the screen. */
export function screenRect(b: { min: V3; max: V3 }, cam: Cam): { x0: number; y0: number; x1: number; y1: number } {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (let i = 0; i < 8; i++) {
    const p: V3 = [i & 1 ? b.max[0] : b.min[0], i & 2 ? b.max[1] : b.min[1], i & 4 ? b.max[2] : b.min[2]];
    const x = p[0] * cam.r[0] + p[1] * cam.r[1] + p[2] * cam.r[2];
    const y = -(p[0] * cam.u[0] + p[1] * cam.u[1] + p[2] * cam.u[2]);
    x0 = Math.min(x0, x); x1 = Math.max(x1, x);
    y0 = Math.min(y0, y); y1 = Math.max(y1, y);
  }
  return { x0, y0, x1, y1 };
}
