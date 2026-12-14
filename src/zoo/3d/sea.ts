// The animals of the water, rebuilt from their anatomy: sharks, bony fish, dolphins and whales, rays, seals and sea lions, the
// manatee, the swimming reptiles of the Mesozoic. Each is a body along a spine (cross-sections from nose to tail), the head with its
// eye, mouth and teeth, and the fins as flat leaves. x forward (the nose), y up, z towards the viewer's side; one unit a picture
// pixel. They hang in the water (the picture is centred on the body by the game) and swim with the beat of the tail (sharks, fish:
// sideways; whales, dolphins, seals, rays: up and down) when the pose is a walk.
import { B, type Pose } from './build';
import { along, bodyAlong, hfin, prof, type Spine, sweptFin, teeth, vfin } from './anat';
import { SHOW } from './showcase';
import { Mat, type V3 } from './model';
import { add, lerp, lerp3, omega, sub } from './vec';

export type Build = (b: B, p: Pose, L: number) => void;

export interface Sw {
  b: B; Lb: number; cy: number; ph: number; closed: boolean; walk: boolean;
  S: Spine; X: (t: number) => number; P: (t: number) => V3;
  ry: (t: number) => number; rz: (t: number) => number;
}

/** The swimming set-up: a spine from the nose (t 0) to the tail tip (t 1) that bends with the beat (sideways or up and down). */
export function swimmer(b: B, p: Pose, Lb: number, L: number, ry: Array<[number, number]>, rz: Array<[number, number]>, o: { vertical?: boolean; amp?: number; lag?: number; cy?: number; y0?: (t: number) => number } = {}): Sw {
  const walk = p.name === 'walk';
  const ph = p.t * omega(L);
  const A = Lb * (o.amp ?? 0.04) * (walk ? 1 : 0.35);
  const lag = o.lag ?? 3.2;
  const fy = prof(ry), fz = prof(rz);
  const rY = (t: number): number => fy(t) * Lb, rZ = (t: number): number => fz(t) * Lb;
  const cy = o.cy ?? Lb * 0.24;
  const bend = (t: number): number => Math.sin(ph - lag * t + 0.6) * A * Math.pow(t, 1.5) + (walk ? 0 : Math.sin(p.seed * 7) * A * 0.6 * t * t);
  const X = (t: number): number => Lb / 2 - t * Lb;
  const P = (t: number): V3 => (o.vertical ? [X(t), cy + bend(t) + (o.y0 ? o.y0(t) * Lb : 0), 0] : [X(t), cy + (o.y0 ? o.y0(t) * Lb : 0), bend(t)]);
  const S: Spine = { at: P, ry: rY, rz: rZ };
  return { b, Lb, cy, ph, closed: p.name === 'sleep' || (p.name === 'idle' && p.t < 0), walk, S, X, P, ry: rY, rz: rZ };
}

/** the point on the body's surface at section t, `up` of the way from the middle to the top (negative: to the belly), `side` of the way out (1 = the surface). */
export const surf = (w: Sw, t: number, up: number, side: number): V3 => { const c = w.P(t); return [c[0], c[1] + w.ry(t) * up, c[2] + w.rz(t) * side]; };

export function eyes(w: Sw, t: number, up: number, side: number, r: number, gaze: V3 = [0.5, 0.1, 0.85]): void {
  for (const z of [1, -1]) {
    const q = surf(w, t, up, side * z);
    w.b.eye(q, Math.max(r, 0.85), [gaze[0], gaze[1], gaze[2] * z], w.closed);
  }
}

/** paints a stroke on both flanks: balls of radius r on the surface along the points (t, up), joined by interpolation */
export function paint(w: Sw, pts: Array<[number, number]>, r: number, mat: number, side = 0.97, r1?: number): void {
  const n = pts.length;
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < 4; j++) {
    const f = j / 4;
    const t = lerp(pts[i][0], pts[i + 1][0], f), up = lerp(pts[i][1], pts[i + 1][1], f);
    const rr = r1 === undefined ? r : lerp(r, r1, (i + f) / (n - 1));
    for (const z of [1, -1]) w.b.ball(surf(w, t, up, side * z), rr, mat, rr * 0.4);
  }
}

/** five gill slits as thin dark lines on both flanks */
export function gills(w: Sw, t0: number, t1: number, n: number, up: number, len: number): void {
  for (const z of [1, -1]) for (let i = 0; i < n; i++) {
    const t = lerp(t0, t1, n > 1 ? i / (n - 1) : 0);
    const c = surf(w, t, up, 0.96 * z);
    w.b.ell([c[0] - 0.2, c[1] + w.ry(t) * len * 0.5, c[2]], [c[0] - 0.2, c[1] - w.ry(t) * len * 0.5, c[2]], 0.3, 0.3, Mat.Dark, 0.05);
  }
}

// ---------------------------------------------------------------------------------------------------------- sharks
interface SharkO {
  len: number;
  /** half height and half width of the cross-section at the keys (shares of the body length) */
  ry: Array<[number, number]>; rz: Array<[number, number]>;
  dorsal: number; dorsalAt?: number; dorsal2?: number;
  pect: number; hammer?: number; wide?: boolean; whale?: boolean; sand?: boolean; white?: boolean;
  tailUp?: number;
}
const sharkBody: Array<[number, number]> = [[0, 0.02], [0.03, 0.4], [0.1, 0.78], [0.28, 1], [0.5, 0.86], [0.7, 0.48], [0.86, 0.2], [0.94, 0.17], [1, 0.12]];
const sharkBodyW: Array<[number, number]> = [[0, 0.02], [0.03, 0.4], [0.1, 0.78], [0.3, 1], [0.5, 0.82], [0.7, 0.44], [0.86, 0.17], [0.94, 0.13], [1, 0.1]];
export const scale = (k: Array<[number, number]>, f: number): Array<[number, number]> => k.map(([t, v]) => [t, v * f]);

function shark(o: SharkO): Build {
  return (b, p, L) => {
    const Lb = o.len * L;
    const w = swimmer(b, p, Lb, L, scale(o.ry, 1), scale(o.rz, 1), { amp: 0.045 });
    const { P, ry, rz } = w;
    const n = Math.round(10 + Lb / 8);
    bodyAlong(b, w.S, n, Mat.Body, Lb * 0.045);
    if (!o.whale) {
      // the pale belly, with a crisp line along the flank (great white) or soft (the shader's counter-shading does the rest)
      const S2: Spine = { at: (t) => add(P(t), [0, -ry(t) * 0.5, 0]), ry: (t) => ry(t) * 0.58 + 0.15, rz: (t) => rz(t) * 0.98 + 0.12 };
      bodyAlong(b, S2, n, Mat.Alt, Lb * 0.03, 0.02, 0.8);
    }
    // the head: conical snout and the underslung mouth
    const mt0 = o.hammer ? 0.0 : 0.03, mt1 = o.whale ? 0.0 : 0.115;
    if (o.whale) {
      // a broad flat head with the mouth across the front
      b.ell(add(P(0.0), [-Lb * 0.01, -ry(0.1) * 0.2, 0]), add(P(0.06), [0, -ry(0.1) * 0.2, 0]), rz(0.09) * 1.05, ry(0.09) * 0.6, Mat.Body, 2);
      b.ell(add(P(0.0), [-Lb * 0.004, -ry(0.06) * 0.35, 0]), add(P(0.0), [-Lb * 0.012, -ry(0.06) * 0.35, 0]), rz(0.07) * 0.9, 0.5, Mat.Dark, 0.1);
    } else if (!o.hammer) {
      const A = add(P(mt0), [0, -ry(0.1) * 0.52, 0]), E = add(P(mt1), [0, -ry(0.1) * 0.5, 0]);
      b.ell(A, E, rz(0.07) * 0.78, 0.35, Mat.Dark, 0.1);
      const zj = rz(0.08) * 0.62;
      for (const z of [1, -1]) {
        const T0: V3 = [A[0] - 0.4, A[1], z * zj * 0.4], T1: V3 = [E[0], E[1] + 0.2, z * zj];
        teeth(b, T0, T1, Math.max(5, Math.round(Lb / 9)), o.white || o.sand ? Math.max(1.0, Lb * 0.022) : 0.7, [0.1, -1, 0], Mat.Bone);
      }
    }
    // the eyes: small, round, set behind the corner of the mouth
    const er = o.whale ? 0.8 : Math.max(Lb * 0.012, 0.85);
    if (!o.hammer) eyes(w, o.whale ? 0.055 : 0.1, 0.22, 0.86, er);
    gills(w, 0.16, 0.255, o.whale ? 5 : 5, 0.02, 0.8);
    // the hammer: a flat wing across the front of the head with the eyes and nostrils at its tips
    if (o.hammer) {
      const hw = o.hammer * Lb;
      const c = add(P(0.045), [0, -ry(0.06) * 0.1, 0]);
      b.ell([c[0] + Lb * 0.012, c[1], c[2] - hw], [c[0] + Lb * 0.012, c[1], c[2] + hw], Lb * 0.044, ry(0.06) * 0.48, Mat.Body, 2.5);
      b.ell([c[0] + Lb * 0.012, c[1] - ry(0.06) * 0.3, c[2] - hw * 0.9], [c[0] + Lb * 0.012, c[1] - ry(0.06) * 0.3, c[2] + hw * 0.9], Lb * 0.03, ry(0.06) * 0.2, Mat.Alt, 1.5);
      for (const z of [1, -1]) {
        b.eye([c[0] - Lb * 0.002, c[1] + ry(0.06) * 0.02, c[2] + z * hw * 0.93], Math.max(Lb * 0.013, 0.95), [0.1, 0.1, z * 0.95], w.closed);
        b.ball([c[0] + Lb * 0.048, c[1] - ry(0.06) * 0.1, c[2] + z * hw * 0.78], 0.38, Mat.Dark, 0.05);
      }
      const A = add(P(0.06), [Lb * 0.002, -ry(0.1) * 0.5, 0]);
      b.ell(A, add(P(0.13), [0, -ry(0.1) * 0.5, 0]), rz(0.09) * 0.7, 0.35, Mat.Dark, 0.1);
      for (const z of [1, -1]) teeth(b, [A[0], A[1], z * rz(0.08) * 0.2], add(P(0.125), [0, -ry(0.1) * 0.5, z * rz(0.08) * 0.62]), 6, 0.8, [0.1, -1, 0]);
    }
    // fins
    const dt = o.dorsalAt ?? 0.33;
    const top = (t: number): V3 => [P(t)[0], P(t)[1] + ry(t) * 0.9, P(t)[2]];
    const dh = o.dorsal * Lb;
    const f0 = top(dt), f1 = top(dt + 0.1);
    sweptFin(b, f0, f1, [f0[0] - dh * 0.55, f0[1] + dh, f0[2]], Math.max(0.3, Lb * 0.006), Mat.Body, 0.6);
    if (o.dorsal2) {
      const g0 = top(0.7), g1 = top(0.76);
      sweptFin(b, g0, g1, [g0[0] - o.dorsal2 * Lb * 0.5, g0[1] + o.dorsal2 * Lb, g0[2]], 0.3, Mat.Body, 0.5);
      const a0 = surf(w, 0.7, -0.85, 0), a1 = surf(w, 0.75, -0.85, 0);
      sweptFin(b, a0, a1, [a0[0] - o.dorsal2 * Lb * 0.5, a0[1] - o.dorsal2 * Lb * 0.9, a0[2]], 0.3, Mat.Body, 0.5);
    }
    for (const z of [1, -1]) {
      // pectoral fins: long, swept back and out, slightly down
      const r = surf(w, 0.2, -0.55, 0.8 * z);
      const pl = o.pect * Lb;
      hfin(b, r, [r[0] - pl * 0.78, r[1] - pl * 0.32, r[2] + z * pl * (0.65 + (o.wide ? 0.1 : 0))], pl * 0.22, Math.max(0.25, Lb * 0.006), Mat.Body, 0.5);
      hfin(b, [r[0] - pl * 0.1, r[1] - 0.2, r[2]], [r[0] - pl * 0.62, r[1] - pl * 0.1, r[2] + z * pl * 0.62], pl * 0.17, 0.25, Mat.Alt, 0.3);
      // pelvic fins
      const q = surf(w, 0.58, -0.8, 0.5 * z);
      hfin(b, q, [q[0] - Lb * 0.06, q[1] - Lb * 0.02, q[2] + z * Lb * 0.05], Lb * 0.025, 0.25, Mat.Body, 0.3);
    }
    // the tail: a high upper lobe and a shorter lower one
    const R = P(0.955);
    const up = (o.tailUp ?? 1) * Lb;
    const sw = Math.sin(w.ph - 3.2 + 0.6) * Lb * 0.03 * (w.walk ? 1 : 0.3);
    vfin(b, [R[0] + 0.5, R[1], R[2]], [R[0] - up * 0.2, R[1] + up * 0.2, R[2] - sw * 0.5], Lb * 0.05, Math.max(0.3, Lb * 0.007), Mat.Body, 0.8);
    vfin(b, [R[0] - up * 0.06, R[1] + up * 0.07, R[2]], [R[0] - up * 0.26, R[1] + up * 0.2, R[2] - sw * 0.6], Lb * 0.03, 0.3, Mat.Body, 0.5);
    vfin(b, [R[0] + 0.3, R[1] - 0.3, R[2]], [R[0] - up * 0.14, R[1] - up * 0.1, R[2] - sw * 0.4], Lb * 0.03, Math.max(0.28, Lb * 0.006), Mat.Body, 0.6);
    // a keel along the tail stalk
    const Q = P(0.88);
    b.ell([Q[0] + Lb * 0.03, Q[1], Q[2]], [Q[0] - Lb * 0.04, Q[1], Q[2]], Lb * 0.025, Lb * 0.012, Mat.Body, 0.4);
    if (o.whale) {
      // the pale spots and the three ridges along the flank are painted by the pattern; ridges are raised here
      for (const z of [1, -1]) for (const uu of [0.55, 0.15, -0.3]) {
        const a = surf(w, 0.14, uu, 0.9 * z), c2 = surf(w, 0.7, uu * 0.9, 0.9 * z);
        b.cap(a, c2, 0.5, 0.35, Mat.Body, 0.6);
      }
    }
  };
}

// ---------------------------------------------------------------------------------------------------------- whales, dolphins
interface CetO {
  len: number; ry: Array<[number, number]>; rz: Array<[number, number]>;
  /** the beak (share of the body length), the forehead melon, dorsal fin height and where it stands */
  beak: number; melon: number; dorsal: number; dorsalAt?: number; flipper: number; fluke: number;
  orca?: boolean; beluga?: boolean; right?: boolean; ridge?: boolean;
}

function cetacean(o: CetO): Build {
  return (b, p, L) => {
    const Lb = o.len * L;
    const w = swimmer(b, p, Lb, L, o.ry, o.rz, { vertical: true, amp: 0.055, lag: 2.6 });
    const { P, ry, rz } = w;
    const n = Math.round(11 + Lb / 6);
    bodyAlong(b, w.S, n, Mat.Body, Lb * 0.05);
    // the pale belly (white in an orca, cream in a bottlenose): a band under the whole body that ends with a point on the flank
    if (!o.beluga) {
      const S2: Spine = { at: (t) => add(P(t), [0, -ry(t) * 0.55, 0]), ry: (t) => ry(t) * 0.5 + 0.1, rz: (t) => rz(t) * 0.97 + 0.1 };
      bodyAlong(b, S2, n, Mat.Alt, Lb * 0.03, 0.04, 0.9);
    }
    // the head: the round melon on the forehead, the beak, the mouth line and the lower jaw
    const mh = ry(0.04);
    if (o.melon > 0) b.ell(add(P(0.0), [-Lb * 0.01, mh * 0.35, 0]), add(P(0.09), [0, mh * 0.62, 0]), rz(0.07) * 0.95, mh * (0.85 + o.melon * 0.3), Mat.Body, Lb * 0.03);
    if (o.beak > 0) {
      const bl = o.beak * Lb;
      const A = add(P(0.0), [Lb * 0.01, -mh * 0.3, 0]);
      b.cap(add(A, [-Lb * 0.03, 0, 0]), add(A, [bl, -mh * 0.12, 0]), mh * 0.46, mh * 0.2, Mat.Body, 0.6);
      b.cap(add(A, [-Lb * 0.03, -mh * 0.25, 0]), add(A, [bl * 0.92, -mh * 0.32, 0]), mh * 0.4, mh * 0.16, Mat.Alt, 0.5);
    } else if (!o.right) {
      b.ell(add(P(0.0), [Lb * 0.005, -mh * 0.5, 0]), add(P(0.06), [0, -mh * 0.5, 0]), rz(0.06) * 0.7, mh * 0.3, Mat.Alt, 1.2);
    }
    // the mouth: a long smile from the beak to under the eye
    const mA = add(P(0.0), [o.beak * Lb * 0.9, -mh * 0.36, 0]), mB = add(P(0.085), [0, -mh * 0.55, 0]);
    for (const z of [1, -1]) b.cap([mA[0], mA[1], z * rz(0.02) * 0.62], [mB[0], mB[1] + (o.right ? mh * 0.75 : 0), z * rz(0.08) * 0.9], 0.28, 0.28, Mat.Dark, 0.05);
    if (o.right) {
      // the right whale: a high arched mouth line and the white callosities on the head
      for (const z of [1, -1]) {
        b.cap([P(0)[0] - Lb * 0.01, P(0)[1] - mh * 0.5, z * rz(0.03) * 0.5], [P(0.1)[0], P(0.1)[1] + mh * 0.32, z * rz(0.1) * 0.9], 0.4, 0.4, Mat.Dark, 0.05);
        b.ell([P(0.0)[0] - Lb * 0.01, P(0.0)[1] - mh * 0.5, z * rz(0.03) * 0.6], [P(0.08)[0], P(0.08)[1] - mh * 0.65, z * rz(0.08) * 0.95], rz(0.06) * 0.45, mh * 0.35, Mat.Body, 1);
      }
      for (let i = 0; i < 5; i++) b.ball([P(0.01 + i * 0.012)[0], P(0.0)[1] + mh * (0.85 - i * 0.03), (i % 2 ? 1 : -1) * rz(0.04) * 0.25], 0.9 + (i === 0 ? 0.6 : 0), Mat.Bone, 0.5);
      for (const z of [1, -1]) { b.ball([P(0.075)[0], P(0.075)[1] + mh * 0.32, z * rz(0.075) * 0.7], 1.1, Mat.Bone, 0.4); b.ball([P(0.004)[0], P(0.004)[1] - mh * 0.45, z * rz(0.015) * 0.7], 1.0, Mat.Bone, 0.4); }
    }
    // eyes and blowhole
    const er = Math.max(Lb * (o.right ? 0.008 : 0.0095), 0.95);
    for (const z of [1, -1]) {
      const c = P(0.105);
      b.eye([c[0], c[1] - ry(0.105) * 0.08 + (o.right ? -ry(0.105) * 0.1 : 0), c[2] + z * rz(0.105) * 0.92], er, [0.3, 0.1, z * 0.95], w.closed);
    }
    const bh = P(0.125);
    b.ell([bh[0] + 0.5, bh[1] + ry(0.125) * 0.96, bh[2]], [bh[0] - 0.5, bh[1] + ry(0.125) * 0.96, bh[2]], 0.7, 0.3, Mat.Dark, 0.1);
    if (o.orca) {
      // the white patch above and behind each eye, the pale saddle behind the dorsal fin
      for (const z of [1, -1]) {
        const c = P(0.135);
        b.ell([c[0] + Lb * 0.025, c[1] + ry(0.135) * 0.18, c[2] + z * rz(0.135) * 0.93], [c[0] - Lb * 0.04, c[1] + ry(0.135) * 0.02, c[2] + z * rz(0.135) * 0.95], 0.4, ry(0.135) * 0.17, Mat.Alt, 0.2);
        const s = P(0.42);
        b.ell([s[0] + Lb * 0.035, s[1] + ry(0.42) * 0.55, s[2] + z * rz(0.42) * 0.7], [s[0] - Lb * 0.06, s[1] + ry(0.42) * 0.3, s[2] + z * rz(0.42) * 0.8], rz(0.42) * 0.4, ry(0.42) * 0.3, Mat.Body2, 0.3);
      }
    }
    // dorsal fin: tall and straight for the orca, a curved sickle for a dolphin
    if (o.dorsal > 0) {
      const dt = o.dorsalAt ?? 0.42;
      const f0 = add(P(dt), [0, ry(dt) * 0.88, 0]), f1 = add(P(dt + 0.1), [0, ry(dt + 0.1) * 0.85, 0]);
      const dh = o.dorsal * Lb;
      if (o.orca) sweptFin(b, f0, f1, [f0[0] - dh * 0.35, f0[1] + dh, f0[2]], Math.max(0.5, Lb * 0.01), Mat.Body, 0.8);
      else {
        sweptFin(b, f0, f1, [f0[0] - dh * 0.95, f0[1] + dh, f0[2]], Math.max(0.4, Lb * 0.008), Mat.Body, 0.6);
      }
    } else if (o.ridge) {
      for (let i = 0; i < 4; i++) { const t = 0.5 + i * 0.07; const c = P(t); b.ball([c[0], c[1] + ry(t) * 0.95, c[2]], Lb * 0.012 + 0.3, Mat.Body, 0.5); }
    }
    // flippers: oval paddles low on the flank, held back and out
    for (const z of [1, -1]) {
      const r = add(P(0.2), [0, -ry(0.2) * 0.6, z * rz(0.2) * 0.8]);
      const fl = o.flipper * Lb;
      const fw = o.orca || o.right || o.beluga ? fl * 0.4 : fl * 0.27;
      const beat = Math.sin(w.ph * 0.9 + (z > 0 ? 0 : 1)) * (w.walk ? fl * 0.05 : 0);
      hfin(b, r, [r[0] - fl * 0.8, r[1] - fl * (o.orca ? 0.25 : 0.4) + beat, r[2] + z * fl * 0.62], fw, Math.max(0.35, Lb * 0.008), Mat.Body, 0.7);
      if (!o.beluga && !o.right) hfin(b, [r[0] - fl * 0.1, r[1] - 0.3, r[2]], [r[0] - fl * 0.65, r[1] - fl * 0.28 + beat, r[2] + z * fl * 0.5], fw * 0.6, 0.3, Mat.Alt, 0.4);
    }
    // the tail: a stalk with a keel and the flukes, two broad lobes with a notch
    const R = P(0.93);
    const tail = P(1.0);
    const fk = o.fluke * Lb;
    for (const z of [1, -1]) {
      hfin(b, [R[0] + 0.5, R[1], R[2]], [tail[0] - fk * 0.55, tail[1] - fk * 0.05, tail[2] + z * fk * 0.95], fk * 0.33, Math.max(0.4, Lb * 0.008), Mat.Body, 0.8);
      hfin(b, [tail[0] - fk * 0.15, tail[1], tail[2]], [tail[0] - fk * 0.62, tail[1] - fk * 0.04, tail[2] + z * fk * 0.7], fk * 0.14, 0.4, Mat.Body, 0.4);
    }
    const Q = P(0.88);
    b.ell([Q[0] + Lb * 0.03, Q[1] + ry(0.88) * 0.8, Q[2]], [Q[0] - Lb * 0.04, Q[1] + ry(0.88) * 0.85, Q[2]], 0.3, Lb * 0.014, Mat.Body, 0.5);
  };
}

// ---------------------------------------------------------------------------------------------------------- whales and the rest
const dolphinRy: Array<[number, number]> = [[0, 0.03], [0.04, 0.45], [0.12, 0.8], [0.34, 1], [0.55, 0.9], [0.75, 0.52], [0.9, 0.2], [1, 0.12]];
const dolphinRz: Array<[number, number]> = [[0, 0.03], [0.04, 0.35], [0.12, 0.7], [0.34, 0.86], [0.55, 0.76], [0.75, 0.44], [0.9, 0.16], [1, 0.08]];

Object.assign(SHOW, {
  'great-white-shark': shark({ len: 1.0, ry: scale(sharkBody, 0.105), rz: scale(sharkBodyW, 0.092), dorsal: 0.13, pect: 0.21, dorsal2: 0.04, white: true, tailUp: 0.33 }),
  'hammerhead-shark': shark({ len: 1.0, ry: scale(sharkBody, 0.088), rz: scale(sharkBodyW, 0.075), dorsal: 0.16, pect: 0.2, hammer: 0.15, dorsal2: 0.04, dorsalAt: 0.36, tailUp: 0.33 }),
  'whale-shark': shark({ len: 1.1, ry: scale(sharkBody, 0.1), rz: scale(sharkBodyW, 0.12), dorsal: 0.1, pect: 0.19, dorsal2: 0.035, whale: true, wide: true, dorsalAt: 0.4, tailUp: 0.28 }),
  'ragged-tooth-shark': shark({ len: 0.92, ry: scale(sharkBody, 0.1), rz: scale(sharkBodyW, 0.088), dorsal: 0.1, pect: 0.17, dorsal2: 0.095, sand: true, dorsalAt: 0.4, tailUp: 0.3 }),
  'bottlenose-dolphin': cetacean({ len: 0.9, ry: scale(dolphinRy, 0.12), rz: scale(dolphinRz, 0.1), beak: 0.07, melon: 1, dorsal: 0.12, flipper: 0.17, fluke: 0.16 }),
  'orca': cetacean({ len: 1.0, ry: scale(dolphinRy, 0.145), rz: scale(dolphinRz, 0.12), beak: 0, melon: 0.4, dorsal: 0.2, dorsalAt: 0.36, flipper: 0.19, fluke: 0.2, orca: true }),
  'beluga': cetacean({ len: 0.8, ry: scale(dolphinRy, 0.14), rz: scale(dolphinRz, 0.12), beak: 0.02, melon: 1.5, dorsal: 0, flipper: 0.15, fluke: 0.17, beluga: true, ridge: true }),
  'southern-right-whale': cetacean({ len: 1.15, ry: scale([[0, 0.03], [0.05, 0.5], [0.15, 0.85], [0.4, 1], [0.6, 0.95], [0.78, 0.6], [0.9, 0.22], [1, 0.12]], 0.17), rz: scale([[0, 0.03], [0.05, 0.45], [0.15, 0.8], [0.4, 1], [0.6, 0.95], [0.78, 0.58], [0.9, 0.2], [1, 0.1]], 0.155), beak: 0, melon: 0, dorsal: 0, flipper: 0.15, fluke: 0.25, right: true }),
});
void lerp3; void sub; void along;
