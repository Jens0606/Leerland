// The "hero" animals: hand-built, much more detailed models (real head shapes, layered fur clumps, jointed legs with toes and
// hooves, tapered tails ...) for the species that the zoo shows most. They share one kit (torso, legs, neck, tail) and each
// brings its own head and extras. Everything is in picture units of an animal with the nominal length L, x forward, y up,
// z towards the viewer; deterministic and pure like the other builders.
import { B, type Pose } from './build';
import { Mat, type V3 } from './model';
import { add, clamp, ik2, lerp, lerp3, mul, norm, omega, smooth, sub } from './vec';

const rad = (d: number): number => (d * Math.PI) / 180;

export interface Frame {
  H: V3;
  F: V3; U: V3; S: V3;
  /** a point in the head's own axes (forward, up, towards the viewer) */
  hp: (x: number, y: number, z: number) => V3;
  /** a direction in the head's axes */
  dv: (x: number, y: number, z: number) => V3;
}

export const rad_ = rad;
export function frame(H: V3, yaw: number, pitch: number, roll = 0): Frame {
  const cp = Math.cos(pitch), sp = Math.sin(pitch), cy = Math.cos(yaw), sy = Math.sin(yaw);
  const F: V3 = [cp * cy, sp, cp * sy];
  let U: V3 = [-sp * cy, cp, -sp * sy];
  let S: V3 = [-sy, 0, cy];
  if (roll) {
    const c = Math.cos(roll), s = Math.sin(roll);
    const U2: V3 = [U[0] * c + S[0] * s, U[1] * c + S[1] * s, U[2] * c + S[2] * s];
    const S2: V3 = [S[0] * c - U[0] * s, S[1] * c - U[1] * s, S[2] * c - U[2] * s];
    U = U2; S = S2;
  }
  const dv = (x: number, y: number, z: number): V3 => [F[0] * x + U[0] * y + S[0] * z, F[1] * x + U[1] * y + S[1] * z, F[2] * x + U[2] * y + S[2] * z];
  const hp = (x: number, y: number, z: number): V3 => add(H, dv(x, y, z));
  return { H, F, U, S, hp, dv };
}

export type LegKind = 'cat' | 'hoof' | 'cloven' | 'elephant' | 'hippo' | 'rhino';

export interface HeroSpec {
  /** distance between the centres of chest and rump, their radii, the width of the body against its height, the waist tuck */
  len: number; cr: number; rr: number; wid: number; tuck: number;
  /** height of the shoulder joint above the ground (and the rump's: lower gives a back that slopes down) */
  hipY: number; hipYR: number;
  leg: LegKind; legR: number; stance: number;
  /** length of the lower leg below the wrist/hock as a share of the whole leg */
  pastern: number;
  /** the stifle and hock of the hind leg: how much the hind leg bends */
  hind: number;
  neck: number; neckAng: number; neckR0: number; neckR1: number; neckRise?: number;
  head: number;
  tail: { len: number; r0: number; r1: number; n: number; droop: number; tuft?: number; mat?: number };
  /** cats lie down to sleep */
  lies?: boolean;
  /** material of the legs (the panda's are black) */
  legMat?: number;
  /** the head's yaw at rest (towards the viewer) */
  yaw0?: number;
  /** build the head and everything on it */
  headFn: (c: Ctx) => void;
  /** extras on the body (mane, hump, folds ...) */
  bodyFn?: (c: Ctx) => void;
}

export interface Ctx {
  b: B; p: Pose; S: HeroSpec; L: number; fr: Frame; hr: number;
  /** mouth opening 0..1, eyes shut */
  jaw: number; closed: boolean;
  N0: V3; Hc: V3; nk: V3[]; C: V3; R: V3; cr: number; rr: number;
  walk: boolean; eat: boolean; sleep: boolean; ph: number; turn: number;
}

/** A bezier neck from N0 to H bulging towards `ctrl`, as cones of tapering radius. */
export function neckTube(b: B, N0: V3, ctrl: V3, H: V3, r0: number, r1: number, mat: number, n = 8, k = 6): V3[] {
  const pts: V3[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const a = lerp3(N0, ctrl, t), c = lerp3(ctrl, H, t);
    pts.push(lerp3(a, c, t));
  }
  for (let i = 0; i < n; i++) {
    const t0 = i / n, t1 = (i + 1) / n;
    b.cap(pts[i], pts[i + 1], lerp(r0, r1, smooth(t0)), lerp(r0, r1, smooth(t1)), mat, k);
  }
  return pts;
}

/** A tapering tube (a tail, a trunk) along points; radius from r0 to r1. */
export function taper(b: B, pts: V3[], r0: number, r1: number, mat: number, k = 3, pw = 1): void {
  const n = pts.length - 1;
  for (let i = 0; i < n; i++) b.cap(pts[i], pts[i + 1], lerp(r0, r1, Math.pow(i / n, pw)), lerp(r0, r1, Math.pow((i + 1) / n, pw)), mat, k);
}

/** One leg: muscle, joint, lower leg, pastern and the foot of the kind. `lift` is how high the foot is off the ground. */
function leg(b: B, S: HeroSpec, hip: V3, foot: V3, front: boolean, r: number, mat: number, lying: boolean): void {
  const kind = S.leg;
  const fr = r * (kind === 'cat' ? 0.95 : kind === 'hoof' ? 0.62 : kind === 'cloven' ? 0.6 : kind === 'elephant' ? 1.0 : kind === 'hippo' ? 1.0 : 0.95);
  const zs = foot[2];
  const pastern = S.pastern * Math.max(1, hip[1]);
  const wrist: V3 = [foot[0] - (front ? 0 : pastern * 0.25), foot[1] + (kind === 'elephant' || kind === 'hippo' ? fr * 0.9 : pastern), zs];
  const dist = Math.hypot(hip[0] - wrist[0], hip[1] - wrist[1]);
  const slack = front ? 1.015 : 1.0 + S.hind * 0.16;
  const total = dist * slack + 0.2;
  const l1 = total * (front ? 0.47 : 0.5), l2 = total - l1;
  const knee = ik2(hip, wrist, l1, l2, front ? (kind === 'cat' ? [-1, 0.1, 0] : [1, 0, 0]) : [1, 0, 0]);
  // upper leg: a muscle that is thick at the top, a joint, a thinner lower leg
  b.ell(hip, lerp3(hip, knee, 0.95), r * 1.18, r * 1.3, mat, 5);
  b.cap(hip, knee, r * 1.1, r * 0.82, mat, 4);
  // the joint reads as a bump (knee, elbow) and the lower leg is a clearly thinner, tapering shaft
  b.ball(knee, r * 0.88, mat, 1.8);
  if (front && kind !== 'elephant' && kind !== 'hippo' && kind !== 'rhino') b.ball(add(lerp3(hip, knee, 0.22), [-r * 0.7, -r * 0.1, 0]), r * 0.72, mat, 1.5);   // the elbow points back
  b.cap(knee, wrist, r * 0.78, r * (kind === 'elephant' || kind === 'hippo' ? 0.9 : kind === 'cat' ? 0.68 : 0.6), mat, 2);
  if (!front && S.hind > 0.25 && kind !== 'elephant' && kind !== 'hippo' && kind !== 'rhino') {
    // the hock sticks out behind
    b.ball(add(wrist, [-r * 0.25, r * 0.15, 0]), r * 0.66, mat, 1.5);
  }
  const fcol = kind === 'hoof' || kind === 'cloven' ? Mat.Dark : mat;
  if (kind === 'cat') {
    // a broad paw with four toes split by dark gaps and small claws
    b.cap(wrist, [foot[0], foot[1] + fr * 0.55, zs], r * 0.55, r * 0.62, mat, 1.5);
    b.ell([foot[0] - fr * 0.55, foot[1] + 0.2, zs], [foot[0] + fr * 0.8, foot[1] + 0.1, zs], fr * 1.05, fr * 0.8, mat, 1.2);
    for (let i = 0; i < 4; i++) {
      const dz = (i - 1.5) * 0.46;
      b.ball([foot[0] + fr * (1.0 - Math.abs(i - 1.5) * 0.1), foot[1] + fr * 0.38, zs + dz * fr * 0.8], fr * 0.3, mat, 0.5);
      b.ball([foot[0] + fr * (1.28 - Math.abs(i - 1.5) * 0.1), foot[1] + fr * 0.28, zs + dz * fr * 0.8], fr * 0.1 + 0.15, Mat.Bone, 0.1);
    }
    for (let i = 0; i < 3; i++) b.cap([foot[0] + fr * 0.75, foot[1] + fr * 0.5, zs + (i - 1) * 0.46 * fr * 0.8 + 0.23 * fr * 0.8], [foot[0] + fr * 1.3, foot[1] + fr * 0.3, zs + (i - 1) * 0.46 * fr * 0.8 + 0.23 * fr * 0.8], 0.12 * fr + 0.1, 0.08 * fr + 0.08, Mat.Dark, 0.05);
  } else if (kind === 'hoof' || kind === 'cloven') {
    // fetlock, the hoof wedge in dark horn
    b.cap(wrist, [foot[0] - fr * 0.1, foot[1] + fr * 1.7, zs], r * 0.5, r * 0.5, mat, 1.5);   // the pastern joins the cannon bone to the fetlock
    b.ball([foot[0] - fr * 0.1, foot[1] + fr * 1.7, zs], r * 0.52, mat, 1.5);
    b.cap([foot[0] - fr * 0.1, foot[1] + fr * 1.7, zs], [foot[0] + fr * 0.15, foot[1] + fr * 0.9, zs], r * 0.5, r * 0.5, mat, 1.5);
    if (kind === 'hoof') b.cap([foot[0] + fr * 0.1, foot[1] + fr * 1.0, zs], [foot[0] + fr * 0.45, Math.max(0.2, foot[1] - 0.1), zs], fr * 0.95, fr * 1.12, fcol, 0.6);
    else for (const dz of [-0.55, 0.55]) b.cap([foot[0] + fr * 0.05, foot[1] + fr * 1.0, zs + dz * fr], [foot[0] + fr * 0.5, Math.max(0.2, foot[1] - 0.1), zs + dz * fr * 1.05], fr * 0.62, fr * 0.7, fcol, 0.5);
  } else if (kind === 'elephant') {
    b.cap([foot[0], foot[1] + fr * 1.1, zs], [foot[0] + fr * 0.1, 0.6, zs], fr * 0.98, fr * 1.12, mat, 1.5);
    for (let i = 0; i < 4; i++) b.ell([foot[0] + fr * 1.0, 1.9, zs + (i - 1.5) * fr * 0.5], [foot[0] + fr * 1.18, 1.0, zs + (i - 1.5) * fr * 0.55], fr * 0.2, fr * 0.3, Mat.Bone, 0.5);
  } else if (kind === 'hippo') {
    b.cap([foot[0], foot[1] + fr * 1.0, zs], [foot[0] + fr * 0.1, 0.6, zs], fr * 0.95, fr * 1.1, mat, 1.5);
    for (let i = 0; i < 4; i++) b.ball([foot[0] + fr * 1.0, 1.4, zs + (i - 1.5) * fr * 0.46], fr * 0.36, Mat.Dark, 0.5);
  } else {
    b.cap([foot[0], foot[1] + fr * 1.1, zs], [foot[0] + fr * 0.1, 0.6, zs], fr * 0.9, fr * 1.05, mat, 1.5);
    for (const dz of [-0.55, 0, 0.55]) b.ball([foot[0] + fr * 0.95, 1.2, zs + dz * fr * 0.9], fr * 0.4, Mat.Dark, 0.5);
  }
  void lying;
}

/** Builds a hero quadruped. */
export function buildHero(b: B, S: HeroSpec, p: Pose, Lpx: number): void {
  const L = Lpx;
  const walk = p.name === 'walk', eat = p.name === 'eat', sleep = p.name === 'sleep';
  const lying = sleep && !!S.lies;
  const ph = p.t * omega(Lpx);
  const len = S.len * L, cr = S.cr * L, rr = S.rr * L, legR = S.legR * L, stance = S.stance * L;
  const breath = Math.sin(p.t * 2.3 + p.seed * 6) * 0.5 + 0.5;
  const bob = walk ? Math.cos(ph * 2) * 0.01 * L : 0;
  let hipY = S.hipY * L, hipYR = S.hipYR * L;
  let dip = 0;
  if (eat && S.neck * L > 0) dip = S.cr * L * 0.0;
  if (eat && S.leg === 'cat') dip = hipY * 0.38;
  if (lying) { hipY = cr * 0.55; hipYR = rr * 0.55; }
  const C: V3 = [len / 2, hipY + cr * 0.25 + bob - dip + breath * 0.3, 0];
  const R: V3 = [-len / 2, hipYR + rr * 0.25 + bob + (walk ? Math.sin(ph) * 0.004 * L : 0), 0];

  // ---------- torso: a chain of ellipsoids with a deep chest, a tucked waist and strong haunches ----------
  const N = 7;
  for (let i = 0; i < N; i++) {
    const t0 = i / N, t1 = (i + 1) / N, tm = (t0 + t1) / 2;
    const w = Math.sin(tm * Math.PI);
    const r = lerp(rr, cr, smooth(tm)) * (1 - S.tuck * w * w * (1 - Math.abs(tm - 0.5) * 0.4)) * (1 + breath * 0.008);
    const c0 = lerp3(R, C, t0), c1 = lerp3(R, C, t1);
    const lift = S.tuck * r * 0.55 * w * w;
    const xo = (len / N) * 0.62;
    b.ell([c0[0] - xo, c0[1] + lift, 0], [c1[0] + xo, c1[1] + lift, 0], r * S.wid, r, Mat.Body, 9);
  }
  // pale belly: a strip under the chest and the barrel (a separate material so that countershading has a hard edge too)
  b.ell([R[0] * 0.55, lerp(R[1], C[1], 0.45) - rr * 0.5, 0], [C[0] * 0.8, C[1] - cr * 0.62, 0], Math.min(cr, rr) * S.wid * 0.62, Math.min(cr, rr) * 0.42, Mat.Alt, 5);
  // shoulders and haunches
  for (const z of [1, -1]) {
    b.ell([C[0] - cr * 0.5, C[1] - cr * 0.1, z * cr * S.wid * 0.72], [C[0] + cr * 0.45, C[1] - cr * 0.55, z * cr * S.wid * 0.72], cr * 0.42, cr * 0.62, Mat.Body, 6);
    b.ell([R[0] - rr * 0.35, R[1] + rr * 0.05, z * rr * S.wid * 0.74], [R[0] + rr * 0.5, R[1] - rr * 0.7, z * rr * S.wid * 0.7], rr * 0.5, rr * 0.7, Mat.Body, 6);
  }

  // ---------- legs ----------
  const duty = 0.62;
  const legLen = hipY;
  const stride = legLen * 0.6;
  const footR = legR * 0.8;
  for (let i = 0; i < 4; i++) {
    const front = i < 2, near = i % 2 === 0;
    const zs = (near ? 1 : -1) * stance;
    const base = front ? C : R;
    const rd = front ? cr : rr;
    const hip: V3 = [base[0] + (front ? -rd * 0.1 : rd * 0.0), base[1] - rd * 0.35, zs];
    const offs = front ? (near ? 0 : 0.5) : (near ? 0.75 : 0.25);
    const foot: V3 = [hip[0] + (front ? 0 : 0), footR, zs];
    if (walk) {
      const f = ((ph / (Math.PI * 2) + offs) % 1 + 1) % 1;
      if (f < duty) foot[0] = hip[0] + stride * (0.5 - f / duty);
      else {
        const sw = (f - duty) / (1 - duty);
        foot[0] = hip[0] - stride * 0.5 + stride * smooth(sw);
        foot[1] += Math.sin(sw * Math.PI) * legLen * 0.2;
      }
    }
    if (lying) {
      if (front) { foot[0] = hip[0] + cr * 1.05; foot[1] = footR; foot[2] = zs * 0.9; }
      else { foot[0] = hip[0] + rr * 0.55; foot[1] = footR; foot[2] = zs + (near ? 1 : -1) * rr * 0.55; }
      // a lying cat: the legs are short folded limbs
      const hh: V3 = [hip[0], Math.max(hip[1], footR * 2), hip[2]];
      if (front) { b.cap(hh, foot, legR * 1.1, legR * 0.8, Mat.Body, 3); b.ell([foot[0] - footR, footR, foot[2]], [foot[0] + footR * 1.3, footR * 0.9, foot[2]], footR * 0.9, footR * 0.85, Mat.Body, 1.5); }
      else { b.ell([hh[0] - rr * 0.6, footR * 1.5, hh[2]], [foot[0] + footR * 1.5, footR, foot[2]], rr * 0.4, rr * 0.5, Mat.Body, 2); }
      continue;
    }
    if (eat && front && S.leg === 'cat') { foot[0] += legLen * 0.15; }
    leg(b, S, hip, foot, front, legR, S.legMat ?? Mat.Body, lying);
  }

  // ---------- neck and head ----------
  const neckLen = S.neck * L;
  const N0: V3 = [C[0] + cr * 0.45, C[1] + cr * 0.25 + (S.neckRise ?? 0) * L, 0];
  let nAng = rad(S.neckAng);
  let pitch = 0, yaw = S.yaw0 ?? 0.55, jaw = 0;
  const turn = p.name === 'idle' && p.t > 0 ? Math.sin((Math.PI * p.t) / 2) : 0;
  if (p.name === 'idle') { yaw += turn * (p.seed > 0.5 ? 0.5 : 0.3); pitch = turn * 0.05; nAng += turn * 0.04; }
  else if (walk) { yaw = (S.yaw0 ?? 0.55) * 0.3; pitch = Math.sin(ph * 2) * 0.03; nAng += Math.sin(ph) * 0.03; }
  else if (eat) { nAng = rad(-55); pitch = -0.7; jaw = (Math.sin(p.t * 7) * 0.5 + 0.5) * 0.8; yaw += Math.sin(p.t * 0.8) * 0.15; }
  else if (sleep) { nAng = rad(S.lies ? -12 : Math.max(5, S.neckAng - 20)); pitch = -0.2; yaw = S.lies ? 0.45 : 0.1; }
  let Hc: V3 = [N0[0] + Math.cos(nAng) * neckLen, N0[1] + Math.sin(nAng) * neckLen, 0];
  if (lying) Hc = [C[0] + cr * 0.9 + S.head * L * 1.1, S.head * L * 0.95 + 1.5, stance * 0.35];
  // the neck bends from where it leaves the shoulders (the control point keeps its base direction)
  const c0 = add(N0, mul([Math.cos(rad(S.neckAng) * 0.8 + 0.1), Math.sin(rad(S.neckAng) * 0.8 + 0.1), 0], neckLen * 0.55));
  const ctrl: V3 = eat ? add(N0, [neckLen * 0.5, neckLen * 0.35, 0]) : lying ? add(N0, [neckLen * 0.3, -neckLen * 0.1, 0]) : c0;
  const nk = neckTube(b, N0, ctrl, Hc, S.neckR0 * L, S.neckR1 * L, Mat.Body, 9, 7);
  const fr = frame(Hc, yaw, pitch);
  const hr = S.head * L;
  const closed = sleep || (p.name === 'idle' && p.t < 0);
  const ctx: Ctx = { b, p, S, L, fr, hr, jaw, closed, N0, Hc, nk, C, R, cr, rr, walk, eat, sleep, ph, turn };
  S.headFn(ctx);
  S.bodyFn?.(ctx);

  // ---------- tail ----------
  const T = S.tail;
  if (T.len > 0) {
    const tl = T.len * L;
    const sway = Math.sin(p.seed * 7) * 0.25 + (walk ? Math.sin(ph) * 0.3 : 0) + Math.sin(p.t * 1.1 + p.seed * 4) * 0.08;
    const base: V3 = [R[0] - rr * 0.85, R[1] + rr * 0.45, 0];
    const pts: V3[] = [base];
    let a = rad(lying ? -25 : 30) - T.droop * 0.3, yw = sway * 0.3;
    let q = base;
    for (let i = 0; i < T.n; i++) {
      a -= T.droop * 0.5 / T.n * 2 + (lying ? 0.1 : 0);
      yw += sway * 0.18;
      const seg = tl / T.n;
      q = [q[0] - Math.cos(a) * Math.cos(yw) * seg, Math.max(1.0, q[1] + Math.sin(a) * seg), q[2] + Math.sin(yw) * seg + (lying ? 0.5 : 0)];
      pts.push(q);
    }
    taper(b, pts, T.r0 * L, T.r1 * L, T.mat ?? Mat.Body, 3, 0.8);
    if (T.tuft) {
      // a shaped tuft: a fan of dark pointed locks round the tip
      const e = pts[T.n], d = norm(sub(e, pts[T.n - 1]));
      const side: V3 = norm([-d[2], 0, d[0]]);
      const tl2 = T.tuft * L;
      for (let i = 0; i < 5; i++) {
        const o = (i - 2) / 2;
        const dir = norm(add(d, add(mul(side, o * 0.5), [0, -Math.abs(o) * 0.15 - 0.15, 0])));
        const st = add(e, mul(d, -tl2 * 0.25));
        b.ell(st, add(st, mul(dir, tl2 * (1.35 - Math.abs(o) * 0.3))), T.r1 * L * 0.55 + 0.3, T.r1 * L * 0.5 + 0.25, i % 2 ? Mat.Dark : Mat.Accent, 0.8);
      }
      b.ell(add(e, mul(d, -tl2 * 0.3)), add(e, mul(d, tl2 * 0.2)), T.r1 * L * 0.9 + 0.4, T.r1 * L * 0.5 + 0.3, Mat.Accent, 1.0);
    }
  }
  void clamp;
}

// =====================================================================================================================
// heads
// =====================================================================================================================

/** whiskers: thin pale hairs from the muzzle sides */
function whiskers(c: Ctx, x: number, y: number, side: number, n: number, len: number): void {
  const { b, fr, hr } = c;
  for (let i = 0; i < n; i++) {
    const a = (i - (n - 1) / 2) * 0.28;
    const s = fr.hp(x, y - i * 0.05 * hr, side * 0.34 * hr);
    const e = fr.hp(x + len * 0.35 * hr * (1 - Math.abs(a) * 0.2), y - hr * 0.1 + a * hr * 0.6 - len * 0.2 * hr, side * (0.34 + len) * hr);
    b.cap(s, e, 0.22, 0.1, Mat.Bone, 0.1);
  }
}

export interface CatOpts { mane: boolean; ruff: boolean; stripesBrow: boolean; maneScale?: number; sabre?: boolean; muz?: number; tuftEars?: boolean; round?: number; tear?: boolean }
/** The small and big cats (not the maned lions): a round skull, a clear muzzle with a nose and a mouth line, big eyes, two ears that stand up. */
function catFace(c: Ctx, o: CatOpts): void {
  const { b, fr, hr } = c;
  const hp = fr.hp;
  const jo = c.jaw * hr * 0.55;
  const V = (x: number, y: number, z: number): V3 => hp(x * hr, y * hr, z * hr);
  // the skull: a round dome, with fat cheeks that make the face wide
  b.ell(V(-0.5, 0.02, 0), V(0.35, 0.05, 0), 0.95 * hr, 0.86 * hr, Mat.Body, 5);
  for (const z of [1, -1]) b.ball(V(0.3, -0.3, z * 0.62), 0.46 * hr, o.ruff ? Mat.Alt : Mat.Body, 3);
  // the muzzle: a nose bridge, two plump whisker pads and a small chin, all pale and standing out of the face
  b.cap(V(0.6, 0.2, 0), V(1.5, 0.0, 0), 0.3 * hr, 0.27 * hr, Mat.Body, 2.5);
  for (const z of [1, -1]) b.ball(V(1.22, -0.3, z * 0.27), 0.37 * hr, Mat.Alt, 1.4);
  b.ball(V(1.3, -0.12, 0), 0.3 * hr, Mat.Alt, 1.6);
  b.cap(V(0.2, -0.5 - jo / hr * 0.3, 0), V(1.15, -0.62 - jo / hr, 0), 0.34 * hr, 0.22 * hr, Mat.Alt, 2.5);
  b.ball(V(1.2, -0.62 - jo / hr, 0), 0.2 * hr, Mat.Alt, 1.4);
  if (c.jaw > 0.15) {
    b.ell(V(0.4, -0.38 - jo / hr * 0.4, 0), V(1.2, -0.4 - jo / hr * 0.5, 0), 0.26 * hr, 0.1 * hr + jo * 0.3, Mat.Flesh, 0.5);
    for (const z of [1, -1]) b.cap(V(1.0, -0.36, z * 0.2), V(1.0, -0.6 - jo / hr * 0.3, z * 0.2), 0.05 * hr, 0.02 * hr, Mat.Bone, 0.2);
  }
  // the nose: a big dark bean on the end of the bridge, a line down to the lip, and the mouth line running back along each pad
  b.ell(V(1.68, 0.1, -0.2), V(1.68, 0.1, 0.2), 0.12 * hr, 0.12 * hr, Mat.Flesh, 0.8);
  b.cap(V(1.66, 0.0, 0), V(1.55, -0.34, 0), 0.04 * hr + 0.16, 0.04 * hr + 0.12, Mat.Dark, 0.1);
  for (const z of [1, -1]) b.cap(V(1.55, -0.34, 0), V(0.95, -0.5, z * 0.5), 0.035 * hr + 0.13, 0.03 * hr + 0.1, Mat.Dark, 0.1);
  // whisker dots on the pads
  for (const z of [1, -1]) for (let i = 0; i < 6; i++) {
    const rw = i < 3 ? 0 : 1, cl = i % 3;
    const d: V3 = norm([0.75 - cl * 0.08, 0.15 - rw * 0.4, z * (0.4 + cl * 0.22)]);
    const q: V3 = [1.22 + d[0] * 0.37, -0.3 + d[1] * 0.37, z * 0.27 * 0 + d[2] * 0.37 + z * 0.27];
    b.ball(hp(q[0] * hr, q[1] * hr, q[2] * hr), Math.max(0.03 * hr, 0.35), Mat.Dark, 0.1);
  }
  // big eyes, set wide and a little high, with a dark rim for the lids
  const er = Math.max(0.2 * hr, 1.2);
  for (const z of [1, -1]) b.eye(V(0.72, 0.22, z * 0.55), er, fr.dv(0.6, 0.1, z * 0.8), c.closed);
  // ears: two clear rounded ears that stand up out of the skull's outline (fur outside, pale inner, dark rim)
  for (const z of [1, -1]) {
    const e0 = (o.tuftEars ? 0.4 : 0.46) * hr, e1 = 0.17 * hr;
    b.cap(V(-0.2, 0.72, z * 0.58), V(-0.34, 1.72, z * 0.95), e0, e1, Mat.Body, 0.6);
    b.cap(V(-0.08, 0.82, z * 0.62), V(-0.2, 1.55, z * 0.92), e0 * 0.66, e1 * 0.5, Mat.Alt, 0.3);
    b.ball(V(-0.36, 1.68, z * 0.96), e1 * 1.05, Mat.Dark, 0.2);
    // the lynx's and caracal's black ear tufts
    if (o.tuftEars) b.cap(V(-0.36, 1.7, z * 0.96), V(-0.44, 2.35, z * 1.02), 0.13 * hr, 0.03 * hr, Mat.Dark, 0.2);
  }
  if (o.stripesBrow) {
    // the tiger and the wildcat: pale brows, dark forehead stripes and cheek stripes
    for (const z of [1, -1]) {
      b.ell(V(0.45, 0.5, z * 0.5), V(0.95, 0.46, z * 0.7), 0.12 * hr + 0.2, 0.1 * hr + 0.2, Mat.Alt, 0.6);
      for (let i = 0; i < 3; i++) {
        const zz = (0.18 + i * 0.22) * z;
        b.cap(V(0.55 - i * 0.12, 0.92 - i * 0.06, zz), V(-0.15 - i * 0.1, 0.98 - i * 0.05, zz * 1.15), 0.045 * hr + 0.2, 0.04 * hr + 0.15, Mat.Accent, 0.15);
      }
      b.cap(V(0.5, 0.0, z * 0.9), V(-0.1, -0.12, z * 1.02), 0.06 * hr + 0.22, 0.04 * hr + 0.15, Mat.Accent, 0.15);
      b.cap(V(0.45, -0.2, z * 0.88), V(-0.05, -0.4, z * 1.0), 0.05 * hr + 0.22, 0.04 * hr + 0.15, Mat.Accent, 0.15);
    }
  }
  if (o.tear) for (const z of [1, -1]) b.cap(V(0.72, 0.05, z * 0.62), V(1.15, -0.42, z * 0.4), 0.06 * hr + 0.25, 0.05 * hr + 0.2, Mat.Dark, 0.15);   // the cheetah's tear marks
  if (o.sabre) for (const z of [1, -1]) b.cap(V(1.1, -0.38, z * 0.34), V(1.22, -1.5 - jo / hr, z * 0.36), 0.11 * hr + 0.2, 0.03 * hr + 0.1, Mat.Bone, 0.2);
  if (o.ruff) {
    // the cheek ruff of the tiger and the lynx: tufts of long pale hair that hang from the cheeks
    for (let i = 0; i < 5; i++) for (const z of [1, -1]) {
      const a = (i / 4) * 1.2 - 0.6;
      b.ell(V(0.15, -0.2 + a * 0.6, z * 0.85), V(-0.3, -0.55 + a * 0.6, z * 1.12), 0.2 * hr, 0.17 * hr, Mat.Alt, 1.5);
    }
  }
}

export function catHead(c: Ctx, o: CatOpts): void {
  if (!o.mane) { catFace(c, o); return; }
  const { b, fr, hr } = c;
  const hp = fr.hp;
  const jo = c.jaw * hr * 0.55;
  const lionH = o.mane;
  // the skull: a broad, slightly flattened dome (rounder for the tiger)
  b.ell(hp(-0.55 * hr, 0.02 * hr, 0), hp((lionH ? 0.5 : 0.3) * hr, 0.05 * hr, 0), (lionH ? 0.98 : 1.0) * hr, (lionH ? 0.86 : 0.92) * hr, Mat.Body, 5);
  // heavy brow ridges that shade the eyes, with a deep notch between them and the nose bridge
  for (const z of [1, -1]) b.ell(hp(0.15 * hr, 0.46 * hr, z * 0.5 * hr), hp(0.95 * hr, 0.38 * hr, z * 0.64 * hr), 0.27 * hr, 0.24 * hr, Mat.Body, 1.6);
  // (the small cats' muzzle sits further out of the skull: inside the swollen head it showed through like glass)
  const hm = (x: number, y: number, z: number): V3 => hp(x + (lionH ? 0 : 0.3 * hr), y, z);
  // the nose bridge and the muzzle: a broad pale box with a defined upper lip
  b.cap(hm(0.35 * hr, 0.2 * hr, 0), hm(1.2 * hr, -0.02 * hr, 0), 0.36 * hr, 0.32 * hr, Mat.Body, 3);
  b.ell(hm(0.5 * hr, -0.2 * hr, 0), hm(1.32 * hr, -0.22 * hr, 0), (lionH ? 0.6 : 0.68) * hr, (lionH ? 0.46 : 0.5) * hr, Mat.Alt, 2.4);
  for (const z of [1, -1]) b.ball(hm(0.98 * hr, -0.3 * hr, z * 0.33 * hr), 0.3 * hr, Mat.Alt, 1.8);   // whisker pads
  // whisker dots: rows of dark specks on the pads
  for (const z of [1, -1]) for (let i = 0; i < 6; i++) {
    const rw = i < 3 ? 0 : 1, cl = i % 3;
    b.ball(hm((0.92 + cl * 0.1) * hr, (-0.24 - rw * 0.1) * hr, z * (0.5 + cl * 0.02) * hr), Math.max(0.028 * hr, 0.35), Mat.Dark, 0.1);
  }
  // the nose: a big dark pad with a pale bridge line above it, nostrils and the philtrum
  b.ell(hm(1.42 * hr, 0.06 * hr, -0.26 * hr), hm(1.42 * hr, 0.06 * hr, 0.26 * hr), 0.13 * hr, 0.14 * hr, Mat.Dark, 0.8);
  b.cap(hm(1.4 * hr, -0.02 * hr, 0), hm(1.36 * hr, -0.3 * hr, 0), 0.04 * hr + 0.16, 0.04 * hr + 0.12, Mat.Dark, 0.1);
  // the mouth line running back along the muzzle
  for (const z of [1, -1]) b.cap(hm(1.34 * hr, -0.3 * hr, 0), hm(0.7 * hr, -0.42 * hr, z * 0.4 * hr), 0.035 * hr + 0.12, 0.03 * hr + 0.1, Mat.Dark, 0.1);
  // lower jaw: a strong chin that sits under the muzzle
  b.cap(hm(0.1 * hr, -0.5 * hr - jo * 0.3, 0), hm(1.05 * hr, -0.58 * hr - jo, 0), 0.38 * hr, 0.24 * hr, Mat.Alt, 2.5);
  b.ball(hm(1.12 * hr, -0.54 * hr - jo, 0), 0.2 * hr, Mat.Alt, 1.6);
  if (c.jaw > 0.15) {
    b.ell(hm(0.35 * hr, -0.3 * hr - jo * 0.4, 0), hm(1.05 * hr, -0.34 * hr - jo * 0.5, 0), 0.26 * hr, 0.1 * hr + jo * 0.3, Mat.Flesh, 0.5);
    for (const z of [1, -1]) b.cap(hm(0.95 * hr, -0.3 * hr, z * 0.24 * hr), hm(0.95 * hr, -0.55 * hr - jo * 0.3, z * 0.24 * hr), 0.05 * hr, 0.02 * hr, Mat.Bone, 0.2);
  }
  // cheeks: fur ruff (a big white one for the tiger)
  for (const z of [1, -1]) b.ell(hp(-0.1 * hr, -0.2 * hr, z * 0.8 * hr), hp(0.55 * hr, -0.45 * hr, z * 0.62 * hr), 0.3 * hr, 0.36 * hr, lionH ? Mat.Body : Mat.Alt, 3);
  // eyes
  const er = Math.max(0.15 * hr, 1.05);
  for (const z of [1, -1]) b.eye(hp(0.62 * hr, 0.17 * hr, z * 0.6 * hr), er, fr.dv(0.6, 0.1, z * 0.8), c.closed);
  // ears: two clear rounded ears that stand up from the top of the skull and out of its outline (fur outside, pale inner, dark rim)
  for (const z of [1, -1]) {
    const e0 = (o.tuftEars ? 0.4 : 0.46) * hr, e1 = 0.17 * hr;
    const base = hp(-0.2 * hr, 0.72 * hr, z * 0.58 * hr), tip = hp(-0.34 * hr, 1.72 * hr, z * 0.95 * hr);
    b.cap(base, tip, e0, e1, Mat.Body, 0.6);
    b.cap(hp(-0.08 * hr, 0.82 * hr, z * 0.62 * hr), hp(-0.2 * hr, 1.55 * hr, z * 0.92 * hr), e0 * 0.66, e1 * 0.5, Mat.Alt, 0.3);
    if (!lionH) b.ball(hp(-0.36 * hr, 1.68 * hr, z * 0.96 * hr), e1 * 1.05, Mat.Dark, 0.2);
  }
  if (o.stripesBrow) {
    // white eyebrows and chin, the dark forehead stripes with the "king" mark, the facial stripes and white spots on the ear backs
    for (const z of [1, -1]) {
      b.ell(hp(0.35 * hr, 0.5 * hr, z * 0.55 * hr), hp(0.95 * hr, 0.46 * hr, z * 0.68 * hr), 0.1 * hr + 0.2, 0.1 * hr + 0.2, Mat.Alt, 0.6);
      b.ball(hp(-0.5 * hr, 0.86 * hr, z * 0.92 * hr), 0.12 * hr + 0.2, Mat.Alt, 0.4);
      for (let i = 0; i < 3; i++) {
        const zz = (0.16 + i * 0.22) * z;
        b.cap(hp((0.55 - i * 0.12) * hr, (0.96 - i * 0.08) * hr, zz * hr), hp((-0.15 - i * 0.1) * hr, (1.02 - i * 0.06) * hr, (zz * 1.15) * hr), 0.05 * hr + 0.22, 0.04 * hr + 0.18, Mat.Accent, 0.15);
      }
      b.cap(hp(0.5 * hr, 0.12 * hr, z * 0.88 * hr), hp(-0.1 * hr, -0.1 * hr, z * 1.02 * hr), 0.045 * hr + 0.2, 0.03 * hr + 0.15, Mat.Accent, 0.15);
      b.cap(hp(0.45 * hr, -0.05 * hr, z * 0.85 * hr), hp(-0.05 * hr, -0.32 * hr, z * 1.0 * hr), 0.04 * hr + 0.2, 0.03 * hr + 0.15, Mat.Accent, 0.15);
      b.cap(hp(1.05 * hr, 0.1 * hr, z * 0.28 * hr), hp(0.6 * hr, 0.45 * hr, z * 0.36 * hr), 0.04 * hr + 0.2, 0.04 * hr + 0.2, Mat.Accent, 0.15);   // the line down the bridge to the eye
    }
    b.cap(hp(0.5 * hr, 1.0 * hr, -0.1 * hr), hp(0.5 * hr, 1.0 * hr, 0.1 * hr), 0.05 * hr + 0.2, 0.05 * hr + 0.2, Mat.Accent, 0.15);
  }
  if (o.sabre) for (const z of [1, -1]) b.cap(hp(1.1 * hr, -0.38 * hr, z * 0.34 * hr), hp(1.22 * hr, -1.5 * hr - jo, z * 0.36 * hr), 0.11 * hr + 0.2, 0.03 * hr + 0.1, Mat.Bone, 0.2);   // the long sabre canines
  if (o.tear) for (const z of [1, -1]) b.cap(hp(0.62 * hr, 0.08 * hr, z * 0.64 * hr), hp(1.15 * hr, -0.45 * hr, z * 0.4 * hr), 0.05 * hr + 0.25, 0.05 * hr + 0.2, Mat.Dark, 0.15);   // the cheetah's tear marks
  if (o.tuftEars) for (const z of [1, -1]) b.cap(hp(-0.55 * hr, 1.0 * hr, z * 0.84 * hr), hp(-0.62 * hr, 1.55 * hr, z * 0.88 * hr), 0.06 * hr + 0.2, 0.02 * hr + 0.1, Mat.Dark, 0.2);
  void o.stripesBrow;
  void whiskers;

  if (o.ruff) {
    // the tiger's white ruff: tufts of long hair round the cheeks
    for (let i = 0; i < 7; i++) {
      const a = (i / 6) * Math.PI - Math.PI / 2;
      for (const z of [1, -1]) {
        const s = hp(0.05 * hr, -0.15 * hr + Math.sin(a) * 0.5 * hr, z * 0.85 * hr);
        const e = hp(-0.35 * hr, -0.3 * hr + Math.sin(a) * 0.75 * hr, z * (1.1 + Math.cos(a) * 0.08) * hr);
        b.ell(s, e, 0.24 * hr, 0.2 * hr, Mat.Alt, 2);
      }
    }
  }
  if (o.mane) {
    // the lion's mane: a thick cape of long clumps that starts round the face, sweeps back over the neck and shoulders and hangs
    // down the chest; every clump lies back and down, dark at the root, rusty in the middle and black at the tips
    const hsh = (i: number): number => { const t = Math.sin(i * 127.1 + 311.7) * 43758.5453; return t - Math.floor(t); };
    let ci = 0;
    const clump = (sx: number, sy: number, sz: number, dx: number, dy: number, dz: number, len: number, w: number, mat: number): void => {
      const h1 = hsh(++ci), h2 = hsh(ci * 3.7), h3 = hsh(ci * 7.9);
      const s0 = hp(sx * hr, sy * hr, sz * hr);
      // jitter the flow, the length and the width so that no two clumps match
      const d: V3 = [dx + (h1 - 0.5) * 0.5, dy + (h2 - 0.5) * 0.5, dz + (h3 - 0.5) * 0.5];
      const dl = Math.hypot(d[0], d[1], d[2]) || 1;
      const ln = len * (0.7 + h2 * 0.6) * hr * (o.maneScale ?? 1);
      const e = add(s0, [d[0] / dl * ln, d[1] / dl * ln, d[2] / dl * ln]);
      const m = mat === Mat.Accent ? (h3 < 0.25 ? Mat.Dark : h3 > 0.93 ? Mat.Body : Mat.Accent) : mat;
      b.ell(s0, e, w * (0.75 + h1 * 0.5) * hr, w * 0.7 * hr, m, 2.2);
    };
    // a pale tawny frill close round the face so that the face reads against the dark mane
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2 + 0.3;
      const ca = Math.cos(a), sa = Math.sin(a);
      clump(0.05, sa * 0.95, ca * 1.0, -1.0, -0.3 + sa * 0.3, ca * 0.3, 0.8, 0.28, Mat.Body);
    }
    const rings = [
      { x: -0.2, rho: 1.15, n: 20, len: 1.6, w: 0.44 },
      { x: -0.65, rho: 1.45, n: 22, len: 2.0, w: 0.5 },
      { x: -1.15, rho: 1.7, n: 20, len: 2.3, w: 0.54 },
      { x: -1.7, rho: 1.85, n: 18, len: 2.5, w: 0.56 },
    ];
    rings.forEach((r, j) => {
      for (let i = 0; i < r.n; i++) {
        const a = ((i + (hsh(i + j * 31) - 0.5) * 0.6) / r.n) * Math.PI * 2 + j * 0.4;
        const ca = Math.cos(a), sa = Math.sin(a);
        const sag = sa < 0 ? 0.45 : 0.0;
        clump(r.x, sa * r.rho, ca * r.rho, -1.0, -0.3 - sag + sa * 0.35, ca * 0.3, r.len * (sa < 0 ? 1.2 : sa > 0.4 ? 0.65 : 1.0), r.w, Mat.Accent);
      }
    });
    // the hang over the chest: long clumps under the chin, in rows
    for (let k = 0; k < 3; k++) for (let i = 0; i < 7; i++) {
      const z = (i - 3) * 0.33;
      clump(-0.5 - k * 0.45, -0.9 - k * 0.1, z * 1.1, -0.55, -1.0, z * 0.2, 1.5 + k * 0.2, 0.36, Mat.Accent);
    }
    // darker tips and a dark layer on top of the neck
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2 + 0.2;
      const sa = Math.sin(a), ca = Math.cos(a);
      clump(-1.4, sa * 1.3, ca * 1.35, -1.0, -0.5 + sa * 0.1, ca * 0.3, 1.1, 0.3, Mat.Dark);
    }
    for (let i = 0; i < 7; i++) clump(-1.0 - i * 0.2, 1.2, (i - 3) * 0.3, -1.0, -0.35, 0.0, 1.3, 0.32, Mat.Dark);
    // stray long locks that break the silhouette, and a darker back layer
    for (let i = 0; i < 14; i++) {
      const a = hsh(i * 5.1) * Math.PI * 2, sa = Math.sin(a), ca = Math.cos(a);
      clump(-1.2 - hsh(i) * 1.0, sa * 1.75, ca * 1.75, -0.7, -0.8 - (sa < 0 ? 0.5 : 0), ca * 0.35, 1.5 + hsh(i * 2.3) * 0.8, 0.4, i % 4 ? Mat.Accent : Mat.Dark);
    }
    // long hair down the chest and a fringe along the belly
    for (let i = 0; i < 6; i++) clump(-0.9 - i * 0.25, -1.35, (i - 2.5) * 0.35, -0.5, -1.0, 0.0, 1.7 + hsh(i) * 0.6, 0.42, i % 3 ? Mat.Accent : Mat.Dark);
  }
}

function hornTube(b: B, pts: V3[], r0: number, r1: number, mat: number): void { taper(b, pts, r0, r1, mat, 0.8, 0.9); }

/** Horse-like head (zebra): wedge of skull, long muzzle, jowl, nostrils, upright ears. */
function horseHead(c: Ctx): void {
  const { b, fr, hr } = c;
  const hp = fr.hp;
  const jo = c.jaw * hr * 0.5;
  b.ell(hp(-0.7 * hr, 0.1 * hr, 0), hp(0.6 * hr, 0.05 * hr, 0), 0.88 * hr, 0.85 * hr, Mat.Body, 4);
  b.ell(hp(0.4 * hr, -0.05 * hr, 0), hp(2.3 * hr, -0.55 * hr, 0), 0.46 * hr, 0.46 * hr, Mat.Body, 3);   // the long face
  b.ell(hp(2.0 * hr, -0.4 * hr, 0), hp(2.75 * hr, -0.62 * hr, 0), 0.5 * hr, 0.42 * hr, Mat.Accent, 2);  // the soft muzzle
  for (const z of [1, -1]) b.ball(hp(2.7 * hr, -0.38 * hr, z * 0.24 * hr), 0.14 * hr, Mat.Dark, 0.4);
  b.ell(hp(0.2 * hr, -0.55 * hr - jo * 0.3, 0), hp(2.3 * hr, -0.85 * hr - jo, 0), 0.36 * hr, 0.3 * hr, Mat.Accent, 2.5);
  for (const z of [1, -1]) b.ell(hp(-0.15 * hr, -0.2 * hr, z * 0.62 * hr), hp(0.6 * hr, -0.6 * hr, z * 0.55 * hr), 0.3 * hr, 0.38 * hr, Mat.Body, 3);
  if (c.jaw > 0.15) b.ell(hp(1.2 * hr, -0.55 * hr - jo * 0.4, 0), hp(2.4 * hr, -0.7 * hr - jo * 0.5, 0), 0.3 * hr, 0.1 * hr + jo * 0.3, Mat.Flesh, 0.4);
  const er = Math.max(0.17 * hr, 1.0);
  for (const z of [1, -1]) {
    b.ell(hp(0.3 * hr, 0.45 * hr, z * 0.62 * hr), hp(0.85 * hr, 0.4 * hr, z * 0.7 * hr), 0.2 * hr, 0.18 * hr, Mat.Body, 1.5);
    b.eye(hp(0.55 * hr, 0.26 * hr, z * 0.74 * hr), er, fr.dv(0.4, 0.1, z * 0.9), c.closed);
    b.cap(hp(-0.3 * hr, 0.75 * hr, z * 0.45 * hr), hp(-0.5 * hr, 2.0 * hr, z * 0.55 * hr), 0.3 * hr, 0.1 * hr, Mat.Body, 1.5);
    b.cap(hp(-0.5 * hr, 1.75 * hr, z * 0.55 * hr), hp(-0.52 * hr, 2.1 * hr, z * 0.56 * hr), 0.1 * hr, 0.07 * hr, Mat.Accent, 0.4);
  }
  // forelock and the stiff mane along the neck's crest
  b.ell(hp(-0.2 * hr, 0.85 * hr, 0), hp(0.7 * hr, 0.8 * hr, 0), 0.12 * hr, 0.28 * hr, Mat.Accent, 1.5);
  const { nk } = c;
  for (let i = 0; i < nk.length; i++) {
    const q = nk[i];
    const r = lerp(c.S.neckR0, c.S.neckR1, i / (nk.length - 1)) * c.L;
    const t = i < nk.length - 1 ? sub(nk[i + 1], q) : sub(q, nk[i - 1]);
    const up: V3 = norm([-t[1], t[0], 0]);
    const o = add(q, mul(up, r * 0.85));
    b.ell(add(o, mul(up, -r * 0.2)), add(o, mul(norm(add(mul(up, 1), [0.25, 0, 0])), r * 0.95)), 0.55 + hr * 0.1, r * 0.25, Mat.Accent, 1.5);
  }
}

/** Giraffe head: small, long, with a bumped forehead, big dark eyes, two ossicones and horizontal ears. */
export function giraffeHead(c: Ctx): void {
  const { b, fr, hr } = c;
  const hp = fr.hp;
  const jo = c.jaw * hr * 0.5;
  b.ell(hp(-0.5 * hr, 0.05 * hr, 0), hp(0.7 * hr, 0.05 * hr, 0), 0.8 * hr, 0.8 * hr, Mat.Body, 3);
  b.ell(hp(0.4 * hr, 0.0, 0), hp(2.1 * hr, -0.45 * hr, 0), 0.5 * hr, 0.5 * hr, Mat.Body, 3);
  b.ell(hp(1.8 * hr, -0.3 * hr, 0), hp(2.55 * hr, -0.5 * hr, 0), 0.5 * hr, 0.42 * hr, Mat.Accent, 2);
  for (const z of [1, -1]) b.ball(hp(2.5 * hr, -0.3 * hr, z * 0.22 * hr), 0.12 * hr, Mat.Dark, 0.4);
  b.ell(hp(0.2 * hr, -0.5 * hr - jo * 0.3, 0), hp(2.15 * hr, -0.75 * hr - jo, 0), 0.38 * hr, 0.3 * hr, Mat.Accent, 2.5);
  const er = Math.max(0.2 * hr, 1.0);
  for (const z of [1, -1]) {
    b.ell(hp(0.2 * hr, 0.5 * hr, z * 0.55 * hr), hp(0.8 * hr, 0.42 * hr, z * 0.7 * hr), 0.22 * hr, 0.2 * hr, Mat.Body, 1.5);
    b.eye(hp(0.5 * hr, 0.28 * hr, z * 0.7 * hr), er, fr.dv(0.4, 0.1, z * 0.9), c.closed);
    // ossicones: skin-covered horns with a dark tuft
    b.cap(hp(0.1 * hr, 0.7 * hr, z * 0.3 * hr), hp(0.0, 1.9 * hr, z * 0.3 * hr), 0.17 * hr, 0.13 * hr, Mat.Body, 1.2);
    b.ball(hp(0.0, 2.0 * hr, z * 0.3 * hr), 0.3 * hr, Mat.Accent, 1.2);
    // ears: wide leaves that stick out sideways
    b.ell(hp(-0.5 * hr, 0.35 * hr, z * 0.7 * hr), hp(-0.85 * hr, 0.55 * hr, z * 1.9 * hr), 0.32 * hr, 0.12 * hr, Mat.Body, 1.2);
  }
  b.ball(hp(0.35 * hr, 0.75 * hr, 0), 0.22 * hr, Mat.Body, 1);
  // the short dark mane along the back of the neck
  const { nk } = c;
  for (let i = 0; i < nk.length; i++) {
    const q = nk[i];
    const r = lerp(c.S.neckR0, c.S.neckR1, i / (nk.length - 1)) * c.L;
    const t = i < nk.length - 1 ? sub(nk[i + 1], q) : sub(q, nk[i - 1]);
    const up: V3 = norm([-t[1], t[0], 0]);
    b.ball(add(q, mul(up, r * 0.95)), r * 0.28 + 0.4, Mat.Accent, 1);
  }
}

/** Elephant: a high domed forehead, cheeks, a long wrinkled trunk, big ears and tusks. */
export interface ElOpts { ear?: number; tusk?: number; curl?: number; dome?: number; hair?: boolean }
export function elephantHead(c: Ctx, o: ElOpts = {}): void {
  const { b, fr, hr, p } = c;
  const hp = fr.hp;
  b.ell(hp(-0.8 * hr, 0.1 * hr, 0), hp(0.7 * hr, 0.0, 0), 1.0 * hr, 1.0 * hr, Mat.Body, 6);
  b.ball(hp(0.05 * hr, (0.78 + (o.dome ?? 0) * 0.3) * hr, 0), (0.72 + (o.dome ?? 0) * 0.15) * hr, Mat.Body, 6);
  for (const z of [1, -1]) {
    b.ball(hp(0.55 * hr, -0.25 * hr, z * 0.62 * hr), 0.5 * hr, Mat.Body, 4);
    b.ball(hp(0.4 * hr, 0.35 * hr, z * 0.5 * hr), 0.4 * hr, Mat.Body, 4);   // temple
  }
  b.ell(hp(0.5 * hr, -0.55 * hr, 0), hp(1.05 * hr, -0.95 * hr, 0), 0.5 * hr, 0.4 * hr, Mat.Body, 3);
  const er = Math.max(0.1 * hr, 1.0);
  for (const z of [1, -1]) {
    b.eye(hp(0.62 * hr, 0.22 * hr, z * 0.88 * hr), er, fr.dv(0.2, 0.0, z * 1.0), c.closed);
    b.ell(hp(0.5 * hr, 0.32 * hr, z * 0.8 * hr), hp(0.85 * hr, 0.3 * hr, z * 0.86 * hr), 0.16 * hr, 0.12 * hr, Mat.Body, 1.5);
    // the big ear: a thin wide sheet hanging from the top of the head, thicker at the rim
    b.ell(hp(-0.25 * hr, 0.7 * hr, z * 0.85 * hr), hp(-1.25 * hr, -1.2 * (o.ear ?? 1) * hr, z * (0.85 + 1.05 * (o.ear ?? 1)) * hr), 0.95 * (o.ear ?? 1) * hr, 0.12 * hr, Mat.Alt, 1.8);
    b.ell(hp(-0.4 * hr, 0.6 * hr, z * 1.0 * hr), hp(-1.1 * hr, -0.9 * (o.ear ?? 1) * hr, z * (1.0 + 0.75 * (o.ear ?? 1)) * hr), 0.75 * (o.ear ?? 1) * hr, 0.07 * hr, Mat.Body, 1.2);
    // the tusks
    const ts = o.tusk ?? 1;
    if (ts > 0) {
      const a = hp(0.7 * hr, -0.55 * hr, z * 0.5 * hr), m = hp((0.7 + 0.8 * ts) * hr, (-0.55 - 0.65 * ts) * hr, z * (0.5 + 0.3 * ts) * hr), e = hp((0.7 + 1.7 * ts) * hr, (-0.55 - 0.25 * ts + (o.curl ?? 0) * 1.4) * hr, z * (0.5 + 0.2 * ts - (o.curl ?? 0) * 0.3) * hr);
      taper(b, [a, lerp3(a, m, 0.5), m, lerp3(m, e, 0.5), e], 0.2 * hr, 0.04 * hr, Mat.Bone, 0.4);
    }
  }
  // the trunk: ringed, tapering, curling up at the tip (it swings a little when walking, curls to the mouth when eating)
  const n = 11;
  const total = 3.9 * hr;
  const seg = total / n;
  const swing = Math.sin(p.t * 1.3 + p.seed * 5);
  let a = c.eat ? -0.2 : -1.25;
  let x = 0.95 * hr, y = -0.35 * hr;
  const pts: V3[] = [hp(x, y, 0)];
  for (let i = 0; i < n; i++) {
    const t = (i + 1) / n;
    a += c.eat ? 0.2 : (t < 0.45 ? 0.02 : 0.17) + swing * 0.015;
    x += Math.cos(a) * seg * 0.9;
    y += Math.sin(a) * seg;
    pts.push(hp(x, y, swing * seg * 0.1 * t));
  }
  taper(b, pts, 0.5 * hr, 0.17 * hr, Mat.Body, 2.5, 0.9);
  const e = pts[n];
  b.ell(e, add(e, mul(norm(sub(e, pts[n - 1])), 0.45 * hr)), 0.19 * hr, 0.14 * hr, Mat.Alt, 1);
  b.ball(add(e, [0, 0.0, 0]), 0.1 * hr, Mat.Dark, 0.2);
}

function hippoHead(c: Ctx): void {
  const { b, fr, hr } = c;
  const hp = fr.hp;
  const jo = c.jaw * hr * 0.6;
  b.ell(hp(-0.5 * hr, 0.1 * hr, 0), hp(0.8 * hr, 0.05 * hr, 0), 1.02 * hr, 0.9 * hr, Mat.Body, 5);
  b.ell(hp(0.4 * hr, -0.0, 0), hp(1.9 * hr, -0.1 * hr, 0), 0.98 * hr, 0.66 * hr, Mat.Body, 4);   // the huge square muzzle
  for (const z of [1, -1]) {
    b.ball(hp(1.9 * hr, -0.2 * hr, z * 0.55 * hr), 0.46 * hr, Mat.Body, 2.5);
    b.ball(hp(1.95 * hr, 0.42 * hr, z * 0.36 * hr), 0.27 * hr, Mat.Body, 1.5);
    b.ball(hp(2.1 * hr, 0.5 * hr, z * 0.36 * hr), 0.14 * hr, Mat.Dark, 0.3);   // nostril
    // eyes sit on bumps, high on the head
    b.ball(hp(0.55 * hr, 0.68 * hr, z * 0.64 * hr), 0.36 * hr, Mat.Body, 2);
    b.ball(hp(0.56 * hr, 0.55 * hr, z * 0.7 * hr), 0.1 * hr + 0.2, Mat.Dark, 0.3);   // the dark lid under the eye
    b.eye(hp(0.68 * hr, 0.78 * hr, z * 0.68 * hr), Math.max(0.15 * hr, 1.0), fr.dv(0.5, 0.2, z * 0.8), c.closed);
    b.ell(hp(-0.3 * hr, 0.8 * hr, z * 0.6 * hr), hp(-0.4 * hr, 1.3 * hr, z * 0.8 * hr), 0.27 * hr, 0.34 * hr, Mat.Body, 1);
    b.ell(hp(-0.28 * hr, 0.9 * hr, z * 0.6 * hr), hp(-0.36 * hr, 1.2 * hr, z * 0.72 * hr), 0.14 * hr, 0.2 * hr, Mat.Alt, 0.5);
  }
  // the lower jaw, the lip line and the tusks
  b.ell(hp(0.5 * hr, -0.65 * hr - jo * 0.4, 0), hp(2.0 * hr, -0.6 * hr - jo, 0), 0.9 * hr, 0.38 * hr, Mat.Alt, 3);
  b.ell(hp(0.9 * hr, -0.34 * hr - jo * 0.2, 0), hp(2.0 * hr, -0.34 * hr - jo * 0.4, 0), 0.92 * hr, 0.09 * hr + jo * 0.25, c.jaw > 0.15 ? Mat.Flesh : Mat.Dark, 0.2);
  for (const z of [1, -1]) {
    // the lower canines: big pale tusks that stand out of the lip at the sides of the mouth
    b.cap(hp(1.75 * hr, -0.5 * hr - jo, z * 0.93 * hr), hp(1.9 * hr, 0.42 * hr - jo * 0.2, z * 1.02 * hr), 0.2 * hr + 0.3, 0.07 * hr + 0.2, Mat.Bone, 0.3);
    // the wide mouth line running back to the cheek
    b.cap(hp(2.0 * hr, -0.34 * hr - jo * 0.3, z * 0.7 * hr), hp(0.7 * hr, -0.3 * hr - jo * 0.3, z * 0.95 * hr), 0.05 * hr + 0.2, 0.05 * hr + 0.2, Mat.Dark, 0.1);
  }
}

export interface RhOpts { h1?: number; h2?: number; ear?: number; hook?: boolean }
function rhinoHead(c: Ctx, o: RhOpts = {}): void {
  const { b, fr, hr } = c;
  const hp = fr.hp;
  const jo = c.jaw * hr * 0.5;
  b.ell(hp(-0.6 * hr, 0.1 * hr, 0), hp(0.6 * hr, 0.0, 0), 0.8 * hr, 0.85 * hr, Mat.Body, 5);
  b.ell(hp(0.2 * hr, -0.0, 0), hp(2.3 * hr, -0.65 * hr, 0), 0.55 * hr, 0.55 * hr, Mat.Body, 4);   // the long head
  b.ell(hp(2.0 * hr, -0.55 * hr, 0), hp(2.6 * hr, -0.78 * hr, 0), 0.58 * hr, 0.4 * hr, Mat.Body, 2.5);   // the wide lip
  b.ell(hp(0.3 * hr, -0.6 * hr - jo * 0.3, 0), hp(2.3 * hr, -0.95 * hr - jo, 0), 0.42 * hr, 0.3 * hr, Mat.Alt, 3);
  for (const z of [1, -1]) {
    b.ball(hp(2.35 * hr, -0.3 * hr, z * 0.3 * hr), 0.16 * hr, Mat.Dark, 0.4);
    b.cap(hp(2.55 * hr, -0.66 * hr, z * 0.2 * hr), hp(0.9 * hr, -0.66 * hr - jo * 0.3, z * 0.5 * hr), 0.045 * hr + 0.12, 0.04 * hr + 0.1, Mat.Dark, 0.1);   // the mouth line
    b.eye(hp(0.5 * hr, 0.3 * hr, z * 0.76 * hr), Math.max(0.12 * hr, 1.0), fr.dv(0.3, 0.1, z * 0.9), c.closed);
    b.ell(hp(0.4 * hr, 0.5 * hr, z * 0.7 * hr), hp(0.85 * hr, 0.42 * hr, z * 0.8 * hr), 0.22 * hr, 0.18 * hr, Mat.Body, 1.2);
    // tubular ears with a dark inside
    b.cap(hp(-0.4 * hr, 0.7 * hr, z * 0.55 * hr), hp(-0.7 * hr, 1.7 * hr, z * 0.8 * hr), 0.36 * hr, 0.16 * hr, Mat.Body, 1.2);
    b.cap(hp(-0.45 * hr, 0.9 * hr, z * 0.62 * hr), hp(-0.65 * hr, 1.45 * hr, z * 0.72 * hr), 0.2 * hr, 0.1 * hr, Mat.Alt, 0.5);
    b.ball(hp(0.5 * hr, 0.22 * hr, z * 0.8 * hr), 0.1 * hr + 0.2, Mat.Dark, 0.3);   // the dark lid under the eye
  }
  // horns: a long front horn curving back and a short second one
  const h1 = [hp(1.65 * hr, 0.25 * hr, 0), hp(1.75 * hr, 0.95 * hr, 0), hp(1.6 * hr, 1.8 * hr, 0), hp(1.2 * hr, (o.h1 ?? 1) * 2.7 * hr, 0)].slice(0, (o.h1 ?? 1) > 0 ? 4 : 0);
  if (h1.length) hornTube(b, h1, 0.5 * hr, 0.07 * hr, Mat.Bone);
  if ((o.h2 ?? 1) > 0) hornTube(b, [hp(0.85 * hr, 0.6 * hr, 0), hp(0.8 * hr, (0.6 + 0.35 * (o.h2 ?? 1)) * hr, 0), hp(0.62 * hr, (0.6 + 0.65 * (o.h2 ?? 1)) * hr, 0)], 0.27 * hr, 0.06 * hr, Mat.Bone);
  // skin folds on the neck and the shoulders
  const { C, cr } = c;
  for (const z of [1, -1]) for (const dx of [-0.55, -0.9]) b.ell([C[0] + cr * dx, C[1] + cr * 0.6, z * cr * 0.8], [C[0] + cr * dx - 0.3, C[1] - cr * 0.6, z * cr * 0.93], cr * 0.1, cr * 0.15, Mat.Body, 1.2);
}

/** Springbok: slim gazelle head, white face with a dark stripe from the eye to the nose, long ears and ridged, lyre-shaped horns. */
function springbokHead(c: Ctx): void {
  const { b, fr, hr } = c;
  const hp = fr.hp;
  const jo = c.jaw * hr * 0.5;
  b.ell(hp(-0.6 * hr, 0.1 * hr, 0), hp(0.6 * hr, 0.05 * hr, 0), 0.78 * hr, 0.8 * hr, Mat.Body, 3);
  b.ell(hp(0.3 * hr, 0.0, 0), hp(2.0 * hr, -0.45 * hr, 0), 0.5 * hr, 0.5 * hr, Mat.Alt, 3);   // the white face
  b.ell(hp(1.7 * hr, -0.3 * hr, 0), hp(2.35 * hr, -0.5 * hr, 0), 0.42 * hr, 0.36 * hr, Mat.Alt, 2);
  b.ball(hp(2.3 * hr, -0.28 * hr, 0), 0.2 * hr, Mat.Dark, 0.5);
  b.ell(hp(0.2 * hr, -0.45 * hr - jo * 0.3, 0), hp(1.95 * hr, -0.7 * hr - jo, 0), 0.34 * hr, 0.28 * hr, Mat.Alt, 2.5);
  const er = Math.max(0.1 * hr, 0.55);
  for (const z of [1, -1]) {
    // the dark stripe running from the eye down the face to the corner of the mouth
    b.ell(hp(0.55 * hr, 0.2 * hr, z * 0.55 * hr), hp(1.9 * hr, -0.55 * hr, z * 0.42 * hr), 0.07 * hr + 0.1, 0.1 * hr, Mat.Accent, 0.3);
    b.eye(hp(0.5 * hr, 0.3 * hr, z * 0.68 * hr), er, fr.dv(0.4, 0.1, z * 0.9), c.closed);
    // long, narrow ears with a pale inside
    b.ell(hp(-0.4 * hr, 0.5 * hr, z * 0.6 * hr), hp(-0.9 * hr, 0.9 * hr, z * 2.3 * hr), 0.4 * hr, 0.1 * hr, Mat.Body, 1.2);
    b.ell(hp(-0.5 * hr, 0.55 * hr, z * 0.8 * hr), hp(-0.9 * hr, 0.9 * hr, z * 2.1 * hr), 0.22 * hr, 0.05 * hr, Mat.Alt, 0.5);
    // the horns: ridged, swept up and back, tips turned in and forward
    const base = hp(0.0, 0.7 * hr, z * 0.35 * hr);
    const pts = [base, hp(-0.15 * hr, 1.6 * hr, z * 0.5 * hr), hp(-0.2 * hr, 2.5 * hr, z * 0.55 * hr), hp(0.0, 3.2 * hr, z * 0.45 * hr), hp(0.3 * hr, 3.7 * hr, z * 0.3 * hr)];
    taper(c.b, pts, 0.2 * hr, 0.05 * hr, Mat.Dark, 0.5, 0.8);
    for (let i = 1; i < pts.length - 1; i++) c.b.ball(lerp3(pts[i], pts[i + 1], 0.3), 0.2 * hr - i * 0.025 * hr, Mat.Dark, 0.3);
  }
  void jo;
}

/** The panda's round white head with black ears and eye patches. */
export function pandaFace(b: B, fr: Frame, hr: number, jaw: number, closed: boolean): void {
  const hp = fr.hp;
  const jo = jaw * hr * 0.4;
  b.ell(hp(-0.4 * hr, 0.05 * hr, 0), hp(0.4 * hr, 0.0, 0), 1.08 * hr, 0.98 * hr, Mat.Body, 5);
  for (const z of [1, -1]) b.ball(hp(0.15 * hr, -0.3 * hr, z * 0.7 * hr), 0.55 * hr, Mat.Body, 4);   // fat cheeks
  b.ell(hp(0.5 * hr, -0.3 * hr, 0), hp(1.1 * hr, -0.42 * hr, 0), 0.46 * hr, 0.38 * hr, Mat.Alt, 3);
  b.ball(hp(1.18 * hr, -0.22 * hr, 0), 0.17 * hr, Mat.Accent, 0.6);
  b.ell(hp(0.45 * hr, -0.55 * hr - jo * 0.3, 0), hp(1.0 * hr, -0.65 * hr - jo, 0), 0.38 * hr, 0.22 * hr, Mat.Alt, 2);
  if (jaw > 0.15) b.ell(hp(0.6 * hr, -0.45 * hr - jo * 0.3, 0), hp(1.0 * hr, -0.5 * hr - jo * 0.5, 0), 0.26 * hr, 0.07 * hr + jo * 0.25, Mat.Flesh, 0.3);
  for (const z of [1, -1]) {
    // black ears and the slanting black patches round the eyes
    b.ball(hp(-0.25 * hr, 0.92 * hr, z * 0.85 * hr), 0.4 * hr, Mat.Accent, 1.0);
    b.ell(hp(0.5 * hr, 0.4 * hr, z * 0.62 * hr), hp(0.6 * hr, -0.18 * hr, z * 0.95 * hr), 0.26 * hr, 0.4 * hr, Mat.Accent, 0.6);
    b.eye(hp(0.62 * hr, 0.12 * hr, z * 0.66 * hr), Math.max(0.11 * hr, 0.9), fr.dv(0.5, 0.1, z * 0.85), closed);
  }
}

// =====================================================================================================================
// the species
// =====================================================================================================================

export interface CatSpec { mane?: boolean | 'small'; ruff?: boolean; marks?: boolean; len?: number; cr?: number; rr?: number; tuck?: number; hip?: number; legR?: number; head?: number; neck?: number; tail?: number; tailR?: number; tuft?: number; sabre?: boolean; tuftEars?: boolean; tear?: boolean; stance?: number; wid?: number }
export const catSpec = (o0: CatSpec): HeroSpec => {
  const mane = o0.mane === true, small = o0.mane === 'small';
  // the cats other than the lion: a slimmer, longer body on longer legs with chunky paws and a longer tail
  const o: CatSpec = mane || small ? o0 : { ...o0, len: (o0.len ?? 0.5) * 1.07, hip: (o0.hip ?? 0.4) * 1.12, legR: (o0.legR ?? 0.05) * 1.12, tuck: (o0.tuck ?? 0.26) + 0.08, tail: (o0.tail ?? 0.52) * 1.1, cr: (o0.cr ?? 0.18) * 0.95 };
  return {
    len: o.len ?? (mane ? 0.42 : 0.5), cr: o.cr ?? (mane ? 0.17 : 0.18), rr: o.rr ?? (mane ? 0.12 : 0.145), wid: o.wid ?? 0.84, tuck: o.tuck ?? (mane ? 0.34 : 0.26),
    hipY: o.hip ?? 0.4, hipYR: (o.hip ?? 0.4) * (mane ? 0.9 : 0.95), leg: 'cat', legR: o.legR ?? (mane ? 0.042 : 0.05), stance: (o.legR ?? (mane ? 0.042 : 0.05)) * 1.55, pastern: 0.22, hind: 0.4,
    neck: o.neck ?? (mane ? 0.14 : 0.12), neckAng: 24, neckR0: 0.105, neckR1: 0.095, neckRise: 0,
    head: o.head ?? (mane ? 0.14 : 0.135),
    tail: { len: o.tail ?? 0.52, r0: o.tailR ?? 0.03, r1: (o.tailR ?? 0.03) * 0.72, n: 8, droop: 0.9, tuft: o.tuft ?? (mane ? 0.14 : 0), mat: mane ? undefined : Mat.Body },
    lies: true, yaw0: 0.85,
    headFn: (c) => catHead(c, { mane: mane || small, ruff: !!o.ruff, stripesBrow: !!o.marks, maneScale: small ? 0.55 : 1, sabre: o.sabre, tuftEars: o.tuftEars, tear: o.tear }),
    bodyFn: mane ? (c) => {
      // the mane flows over the shoulders and along the belly
      const { b, C, cr, L } = c;
      b.ell([C[0] - cr * 0.1, C[1] + cr * 0.55, 0], [C[0] + cr * 0.9, C[1] + cr * 0.35, 0], cr * 0.7, cr * 0.55, Mat.Accent, 4);
      b.ell([C[0] - cr * 0.6, C[1] - cr * 0.55, 0], [C[0] + cr * 0.4, C[1] - cr * 0.75, 0], cr * 0.5, cr * 0.28, Mat.Accent, 3);
      // the belly fringe: a row of hanging, dark-tipped locks along the underside
      for (let i = 0; i < 7; i++) {
        const x = C[0] - cr * (0.3 + i * 0.32), y = C[1] - cr * 0.62 + i * cr * 0.02;
        for (const z of [-1, 1]) b.ell([x, y, z * cr * 0.45], [x - cr * 0.12, y - cr * (0.5 - i * 0.04), z * cr * 0.5], cr * 0.09 + 0.2, cr * 0.06 + 0.2, i % 2 ? Mat.Dark : Mat.Accent, 0.5);
      }
      void L;
    } : undefined,
  };
};
const cat = (mane: boolean, tiger: boolean): HeroSpec => catSpec({ mane, ruff: tiger, marks: tiger, tail: tiger ? 0.55 : 0.52, tailR: tiger ? 0.036 : 0.03, tuft: tiger ? 0 : 0.14 });

export const HERO: Record<string, HeroSpec> = {
  'african-lion': cat(true, false),
  'siberian-tiger': cat(false, true),
  'plains-zebra': {
    len: 0.44, cr: 0.15, rr: 0.145, wid: 0.78, tuck: 0.06, hipY: 0.46, hipYR: 0.46,
    leg: 'hoof', legR: 0.042, stance: 0.05, pastern: 0.2, hind: 0.5,
    neck: 0.3, neckAng: 52, neckR0: 0.09, neckR1: 0.055, neckRise: 0.02, head: 0.088,
    tail: { len: 0.3, r0: 0.022, r1: 0.008, n: 6, droop: 1.2, tuft: 0.12 },
    headFn: horseHead,
  },
  'giraffe': {
    len: 0.38, cr: 0.125, rr: 0.11, wid: 0.7, tuck: 0.05, hipY: 0.6, hipYR: 0.5,
    leg: 'cloven', legR: 0.034, stance: 0.05, pastern: 0.16, hind: 0.45,
    neck: 0.62, neckAng: 66, neckR0: 0.07, neckR1: 0.034, neckRise: 0.04, head: 0.056,
    tail: { len: 0.4, r0: 0.014, r1: 0.007, n: 7, droop: 1.3, tuft: 0.07 },
    headFn: giraffeHead,
  },
  'african-elephant': {
    len: 0.5, cr: 0.19, rr: 0.18, wid: 0.9, tuck: 0.0, hipY: 0.44, hipYR: 0.43,
    leg: 'elephant', legR: 0.066, stance: 0.108, pastern: 0.03, hind: 0.0,
    neck: 0.24, neckAng: -14, neckR0: 0.16, neckR1: 0.15, neckRise: -0.05, head: 0.15, yaw0: 0.35,
    tail: { len: 0.32, r0: 0.018, r1: 0.007, n: 6, droop: 1.0, tuft: 0.08 },
    headFn: elephantHead,
  },
  'hippo': {
    len: 0.55, cr: 0.19, rr: 0.2, wid: 1.0, tuck: 0.0, hipY: 0.21, hipYR: 0.21,
    leg: 'hippo', legR: 0.08, stance: 0.13, pastern: 0.03, hind: 0.0,
    neck: 0.25, neckAng: -22, neckR0: 0.17, neckR1: 0.16, neckRise: -0.06, head: 0.17, yaw0: 0.3,
    tail: { len: 0.1, r0: 0.03, r1: 0.014, n: 3, droop: 0.4 },
    headFn: hippoHead,
  },
  'white-rhino': {
    len: 0.5, cr: 0.18, rr: 0.18, wid: 0.9, tuck: 0.0, hipY: 0.3, hipYR: 0.28,
    leg: 'rhino', legR: 0.072, stance: 0.115, pastern: 0.03, hind: 0.0,
    neck: 0.23, neckAng: -20, neckR0: 0.15, neckR1: 0.13, neckRise: -0.05, head: 0.15, yaw0: 0.3,
    tail: { len: 0.28, r0: 0.02, r1: 0.008, n: 5, droop: 1.0, tuft: 0.08 },
    headFn: rhinoHead,
  },
};

HERO['springbok'] = {
  len: 0.44, cr: 0.1, rr: 0.095, wid: 0.72, tuck: 0.14, hipY: 0.5, hipYR: 0.5,
  leg: 'hoof', legR: 0.027, stance: 0.036, pastern: 0.22, hind: 0.55,
  neck: 0.2, neckAng: 52, neckR0: 0.052, neckR1: 0.032, neckRise: 0.01, head: 0.052, yaw0: 0.7,
  tail: { len: 0.11, r0: 0.014, r1: 0.007, n: 3, droop: 0.6, tuft: 0.03, mat: Mat.Accent },
  headFn: springbokHead,
  bodyFn: (c) => {
    const { b, C, R, cr, rr } = c;
    // the dark brown band along the flank (bold, with a white stripe above it), the white belly and the white patch on the rump
    for (const z of [1, -1]) {
      b.ell([C[0] - cr * 0.9, C[1] - cr * 0.1, z * cr * 0.7], [R[0] + rr * 0.6, R[1] - rr * 0.15, z * rr * 0.68], cr * 0.2 + 0.4, cr * 0.28, Mat.Accent, 0.6);
      b.ell([C[0] - cr * 0.7, C[1] + cr * 0.28, z * cr * 0.6], [R[0] + rr * 0.5, R[1] + rr * 0.3, z * rr * 0.58], cr * 0.1 + 0.2, cr * 0.1, Mat.Alt, 0.6);
      b.ell([C[0] - cr * 0.6, C[1] - cr * 0.62, z * cr * 0.3], [R[0] + rr * 0.3, R[1] - rr * 0.55, z * rr * 0.3], cr * 0.34, cr * 0.26, Mat.Alt, 1.2);
      b.ball([R[0] - rr * 0.45, R[1] + rr * 0.35, z * rr * 0.3], rr * 0.55, Mat.Alt, 2);
    }
    b.ell([R[0] - rr * 0.6, R[1] + rr * 0.5, 0], [R[0] - rr * 0.2, R[1] + rr * 0.9, 0], rr * 0.35, rr * 0.2, Mat.Alt, 1.5);
  },
};

export const PANDA_WALK: HeroSpec = {
  len: 0.36, cr: 0.17, rr: 0.16, wid: 0.92, tuck: 0.0, hipY: 0.27, hipYR: 0.27,
  leg: 'cat', legR: 0.06, stance: 0.09, pastern: 0.12, hind: 0.2, legMat: Mat.Accent,
  neck: 0.1, neckAng: 22, neckR0: 0.15, neckR1: 0.14, neckRise: 0.0, head: 0.12, yaw0: 0.6,
  tail: { len: 0.05, r0: 0.03, r1: 0.02, n: 2, droop: 0.4 },
  headFn: (c) => pandaFace(c.b, c.fr, c.hr, c.jaw, c.closed),
  bodyFn: (c) => {
    // the black band over the shoulders
    const { b, C, cr } = c;
    b.ell([C[0] + cr * 0.2, C[1] + cr * 0.1, -cr * 0.9], [C[0] + cr * 0.2, C[1] + cr * 0.1, cr * 0.9], cr * 0.55, cr * 1.0, Mat.Accent, 1.5);
  },
};

export const hasHero = (id: string): boolean => id in HERO;

// ---- big cats: one template, the species are numbers ----
const bigcats: Record<string, CatSpec> = {
  'bengal-tiger': { ruff: true, marks: true, tail: 0.55, tailR: 0.036 },
  'amur-leopard': { len: 0.5, cr: 0.15, rr: 0.125, legR: 0.04, head: 0.12, tail: 0.62, tailR: 0.028, hip: 0.37, marks: false },
  'african-leopard': { len: 0.5, cr: 0.15, rr: 0.125, legR: 0.042, head: 0.12, tail: 0.62, tailR: 0.028, hip: 0.35 },
  'jaguar': { len: 0.48, cr: 0.17, rr: 0.145, legR: 0.05, head: 0.135, tail: 0.4, tailR: 0.035, hip: 0.34 },
  'snow-leopard': { len: 0.5, cr: 0.16, rr: 0.13, legR: 0.048, head: 0.12, tail: 0.7, tailR: 0.05, hip: 0.35 },
  'clouded-leopard': { len: 0.5, cr: 0.15, rr: 0.13, legR: 0.045, head: 0.115, tail: 0.68, tailR: 0.04, hip: 0.3 },
  'puma': { len: 0.52, cr: 0.15, rr: 0.13, legR: 0.042, head: 0.105, tail: 0.6, tailR: 0.03, hip: 0.38, tuck: 0.3 },
  'asiatic-lion': { mane: 'small', len: 0.44, tail: 0.5, tuft: 0.12 },
  'smilodon': { len: 0.45, cr: 0.19, rr: 0.15, legR: 0.058, head: 0.14, tail: 0.18, tailR: 0.04, hip: 0.32, sabre: true, tuck: 0.2 },
};
Object.assign(bigcats, {
  'cheetah': { len: 0.52, cr: 0.13, rr: 0.115, legR: 0.034, head: 0.095, tail: 0.6, tailR: 0.026, hip: 0.46, tuck: 0.42, tear: true },
  'serval': { len: 0.46, cr: 0.12, rr: 0.11, legR: 0.03, head: 0.1, tail: 0.24, tailR: 0.028, hip: 0.5, tuck: 0.35 },
  'caracal': { len: 0.45, cr: 0.14, rr: 0.12, legR: 0.034, head: 0.11, tail: 0.22, tailR: 0.028, hip: 0.4, tuftEars: true },
  'canada-lynx': { len: 0.42, cr: 0.15, rr: 0.13, legR: 0.045, head: 0.125, tail: 0.1, tailR: 0.035, hip: 0.4, tuftEars: true, ruff: true },
  'eurasian-lynx': { len: 0.44, cr: 0.15, rr: 0.13, legR: 0.045, head: 0.125, tail: 0.1, tailR: 0.035, hip: 0.4, tuftEars: true, ruff: true },
  'iberian-lynx': { len: 0.44, cr: 0.15, rr: 0.13, legR: 0.04, head: 0.125, tail: 0.1, tailR: 0.035, hip: 0.38, tuftEars: true, ruff: true },
  'bobcat': { len: 0.45, cr: 0.15, rr: 0.13, legR: 0.04, head: 0.125, tail: 0.1, tailR: 0.035, hip: 0.36, tuftEars: true },
  'ocelot': { len: 0.5, cr: 0.14, rr: 0.125, legR: 0.038, head: 0.115, tail: 0.5, tailR: 0.03, hip: 0.33 },
  'fishing-cat': { len: 0.5, cr: 0.16, rr: 0.14, legR: 0.045, head: 0.13, tail: 0.3, tailR: 0.04, hip: 0.28 },
  'pallas-cat': { len: 0.44, cr: 0.18, rr: 0.17, legR: 0.045, head: 0.15, tail: 0.42, tailR: 0.06, hip: 0.22, tuck: 0.1 },
  'european-wildcat': { len: 0.5, cr: 0.15, rr: 0.13, legR: 0.04, head: 0.125, tail: 0.4, tailR: 0.04, hip: 0.34, marks: true },
} as Record<string, CatSpec>);
for (const [id, o] of Object.entries(bigcats)) HERO[id] = catSpec(o);

// ---- bears ----
interface BearOpts { snout: number; ear: number; paleSnout?: boolean; rings?: boolean; chest?: boolean; hump?: boolean; shaggy?: boolean; tufts?: boolean }
function bearHead(c: Ctx, o: BearOpts): void {
  const { b, fr, hr } = c;
  const hp = fr.hp;
  const jo = c.jaw * hr * 0.5;
  const snM = o.paleSnout || !o.rings ? Mat.Alt : Mat.Body;
  b.ell(hp(-0.5 * hr, 0.05 * hr, 0), hp(0.4 * hr, 0.05 * hr, 0), 1.0 * hr, 0.95 * hr, Mat.Body, 5);
  for (const z of [1, -1]) b.ball(hp(0.0, -0.3 * hr, z * 0.72 * hr), 0.5 * hr, Mat.Body, 3.5);   // cheeks
  const sl = (0.9 + 0.8 * o.snout) * hr;
  b.cap(hp(0.3 * hr, 0.0, 0), hp(0.3 * hr + sl, -0.3 * hr, 0), 0.6 * hr, 0.38 * hr, snM, 3);
  b.ball(hp(0.3 * hr + sl * 1.05, -0.2 * hr, 0), 0.2 * hr, Mat.Dark, 0.5);   // the nose
  b.cap(hp(0.3 * hr + sl * 1.05, -0.2 * hr, 0), hp(0.3 * hr + sl * 0.9, -0.55 * hr - jo * 0.3, 0), 0.04 * hr + 0.15, 0.04 * hr + 0.12, Mat.Dark, 0.1);
  for (const z of [1, -1]) b.cap(hp(0.3 * hr + sl * 0.9, -0.55 * hr, 0), hp(0.4 * hr, -0.5 * hr, z * 0.45 * hr), 0.035 * hr + 0.12, 0.03 * hr + 0.1, Mat.Dark, 0.1);
  b.cap(hp(0.0, -0.55 * hr - jo * 0.3, 0), hp(0.3 * hr + sl * 0.85, -0.6 * hr - jo, 0), 0.38 * hr, 0.2 * hr, snM, 2.5);
  if (c.jaw > 0.15) b.ell(hp(0.5 * hr, -0.42 * hr - jo * 0.3, 0), hp(0.3 * hr + sl * 0.7, -0.45 * hr - jo * 0.5, 0), 0.2 * hr, 0.07 * hr + jo * 0.25, Mat.Flesh, 0.3);
  for (const z of [1, -1]) {
    b.ball(hp(-0.3 * hr, 1.12 * hr, z * 0.76 * hr), 0.5 * o.ear * hr + 0.3, Mat.Body, 0.5);
    b.ball(hp(-0.14 * hr, 1.14 * hr, z * 0.74 * hr), 0.3 * o.ear * hr + 0.2, o.chest ? Mat.Alt : Mat.Dark, 0.3);
    b.ball(hp(0.52 * hr, 0.3 * hr, z * 0.6 * hr), 0.12 * hr + 0.2, Mat.Body, 0.8);   // the brow
    if (o.rings) b.ball(hp(0.55 * hr, 0.25 * hr, z * 0.62 * hr), 0.3 * hr, Mat.Alt, 0.8);
    b.eye(hp(0.55 * hr, 0.25 * hr, z * 0.62 * hr), Math.max(0.16 * hr, 1.0), fr.dv(0.5, 0.1, z * 0.85), c.closed);
    if (o.tufts) b.cap(hp(-0.4 * hr, 0.95 * hr, z * 0.75 * hr), hp(-0.45 * hr, 1.35 * hr, z * 0.8 * hr), 0.07 * hr + 0.2, 0.02 * hr + 0.1, Mat.Dark, 0.2);
  }
  if (o.shaggy) for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    const s0 = hp(-0.2 * hr, Math.sin(a) * 0.9 * hr, Math.cos(a) * 0.9 * hr);
    b.ell(s0, add(s0, [-hr * 0.9, -hr * 0.5, 0]), 0.25 * hr, 0.2 * hr, Mat.Accent, 1.5);
  }
}
export interface BearSpec { len?: number; cr?: number; rr?: number; hip?: number; legR?: number; head?: number; neck?: number; snout: number; ear: number; hump?: boolean; chest?: boolean; paleSnout?: boolean; rings?: boolean; shaggy?: boolean; tufts?: boolean; tail?: number; tailR?: number }
export const bearSpec = (o0: BearSpec): HeroSpec => {
  // a sturdier bear: a shorter body on taller legs and a bigger head (it read as a hog)
  const o: BearSpec = { ...o0, len: (o0.len ?? 0.42) * 0.9, hip: (o0.hip ?? 0.3) * 1.22, head: (o0.head ?? 0.12) * 1.12, legR: (o0.legR ?? 0.06) * 1.05 };
  return {
  len: o.len ?? 0.42, cr: o.cr ?? 0.15, rr: o.rr ?? 0.14, wid: 0.86, tuck: 0.0, hipY: o.hip ?? 0.3, hipYR: (o.hip ?? 0.3) * 0.97,
  leg: 'cat', legR: o.legR ?? 0.06, stance: (o.legR ?? 0.06) * 1.6, pastern: 0.1, hind: 0.2,
  neck: o.neck ?? 0.17, neckAng: 26, neckR0: (o.cr ?? 0.15) * 0.75, neckR1: (o.head ?? 0.12) * 0.7, neckRise: o.hump ? 0.02 : 0, head: o.head ?? 0.12, yaw0: 0.5,
  tail: { len: o.tail ?? 0, r0: o.tailR ?? 0.03, r1: (o.tailR ?? 0.03) * 0.5, n: o.tail && o.tail > 0.2 ? 7 : 2, droop: o.tail && o.tail > 0.2 ? 0.5 : 0.4 },
  lies: true,
  headFn: (c) => bearHead(c, o),
  bodyFn: (c) => {
    const { b, C, cr, R, rr } = c;
    if (o.hump) b.ell([C[0] - cr * 0.3, C[1] + cr * 0.6, 0], [C[0] + cr * 0.5, C[1] + cr * 0.45, 0], cr * 0.65, cr * 0.6, Mat.Body, 5);   // the shoulder hump
    if (o.chest) b.ell([C[0] + cr * 0.55, C[1] - cr * 0.2, 0], [C[0] + cr * 0.7, C[1] - cr * 0.65, 0], cr * 0.6, cr * 0.45, Mat.Alt, 2);   // the pale chest patch
    if (o.shaggy) for (let i = 0; i < 10; i++) {
      const x = R[0] + (C[0] - R[0]) * (i / 9), y = lerp(R[1], C[1], i / 9) - cr * 0.6;
      for (const z of [-1, 1]) b.ell([x, y + cr * 0.4, z * cr * 0.6], [x - cr * 0.1, y - cr * 0.3, z * cr * 0.65], cr * 0.14, cr * 0.12, Mat.Accent, 1.0);
    }
    void rr;
  },
  };
};
const bears: Record<string, BearSpec> = {
  'american-black-bear': { len: 0.44, cr: 0.15, rr: 0.14, hip: 0.3, legR: 0.055, snout: 0.6, ear: 1.0, paleSnout: true, head: 0.13 },
  'asiatic-black-bear': { len: 0.44, cr: 0.15, rr: 0.14, hip: 0.3, legR: 0.055, snout: 0.5, ear: 1.5, chest: true, head: 0.13 },
  'sloth-bear': { len: 0.44, cr: 0.15, rr: 0.14, hip: 0.3, legR: 0.055, snout: 0.9, ear: 1.3, chest: true, shaggy: true, paleSnout: true, head: 0.13 },
  'sun-bear': { len: 0.44, cr: 0.15, rr: 0.14, hip: 0.3, legR: 0.05, snout: 0.35, ear: 1.0, chest: true, paleSnout: true, head: 0.13 },
  'spectacled-bear': { len: 0.44, cr: 0.15, rr: 0.14, hip: 0.3, legR: 0.055, snout: 0.5, ear: 1.1, rings: true, paleSnout: true, head: 0.13 },
  'european-brown-bear': { len: 0.4, cr: 0.2, rr: 0.14, hip: 0.3, legR: 0.062, snout: 0.7, ear: 0.9, hump: true, head: 0.135 },
  'grizzly-bear': { len: 0.4, cr: 0.2, rr: 0.14, hip: 0.3, legR: 0.064, snout: 0.7, ear: 0.9, hump: true, head: 0.135 },
  'cave-bear': { len: 0.44, cr: 0.15, rr: 0.14, hip: 0.3, legR: 0.068, snout: 0.5, ear: 0.9, hump: true, head: 0.15 },
  'polar-bear': { len: 0.44, cr: 0.15, rr: 0.14, hip: 0.3, legR: 0.058, snout: 1.1, ear: 0.6, head: 0.115, neck: 0.22 },
  'binturong': { len: 0.4, cr: 0.15, rr: 0.14, hip: 0.18, legR: 0.045, snout: 0.3, ear: 0.7, tufts: true, shaggy: true, head: 0.12, tail: 0.5, tailR: 0.05 },
};
for (const [id, o] of Object.entries(bears)) HERO[id] = bearSpec(o);

// ---- the big thick-skinned animals: rhinos and elephants ----
const shagSkirt = (amt: number) => (c: Ctx): void => {
  const { b, C, cr, R, rr } = c;
  const hs = (i: number): number => { const t = Math.sin(i * 127.1 + 311.7) * 43758.5453; return t - Math.floor(t); };
  for (let i = 0; i < 16; i++) {
    const t = i / 15, x = lerp(C[0] + cr * 0.4, R[0] + rr * 0.3, t * 0.9) + (hs(i) - 0.5) * cr * 0.2, y = lerp(C[1], R[1], t) - cr * 0.5;
    const len = amt * cr * (0.6 + hs(i * 3.1) * 0.7) * (1 - t * 0.4);
    for (const z of [-1, 1]) {
      const zz = z * cr * (0.78 - t * 0.1);
      b.ell([x, y + cr * 0.3, zz], [x - cr * 0.1, y + cr * 0.3 - len, zz * 1.04], cr * 0.16 + 0.3, cr * 0.1 + 0.2, hs(i * 2 + z) > 0.7 ? Mat.Dark : Mat.Accent, 0.4);
    }
  }
};
const big = (base: string, over: Partial<HeroSpec>, head: (c: Ctx) => void, extra?: (c: Ctx) => void): HeroSpec => {
  const b0 = HERO[base];
  return { ...b0, ...over, tail: { ...b0.tail, ...(over.tail ?? {}) }, headFn: head, bodyFn: extra ?? over.bodyFn };
};
HERO['black-rhino'] = big('white-rhino', { len: 0.46, cr: 0.16, rr: 0.16, hipY: 0.3, head: 0.14, neck: 0.18, neckAng: -8 }, (c) => rhinoHead(c, { h1: 0.85, h2: 0.8 }));
HERO['indian-rhino'] = big('white-rhino', { len: 0.5, cr: 0.19, rr: 0.19, hipY: 0.31, head: 0.14 }, (c) => rhinoHead(c, { h1: 0.5, h2: 0 }), (c) => {
  // the armour plates: heavy folds over the shoulder, the flank and the rump
  const { b, C, cr, R, rr } = c;
  for (const z of [1, -1]) {
    b.ell([C[0] + cr * 0.2, C[1] + cr * 0.7, z * cr * 0.55], [C[0] + cr * 0.2, C[1] - cr * 0.5, z * cr * 0.98], cr * 0.12, cr * 0.2, Mat.Body, 1.0);
    b.ell([R[0] + rr * 0.4, R[1] + rr * 0.7, z * rr * 0.55], [R[0] + rr * 0.4, R[1] - rr * 0.5, z * rr * 0.98], rr * 0.12, rr * 0.2, Mat.Body, 1.0);
    b.ell([R[0] - rr * 0.5, R[1] + rr * 0.4, z * rr * 0.5], [R[0] - rr * 0.5, R[1] - rr * 0.5, z * rr * 0.95], rr * 0.1, rr * 0.18, Mat.Body, 1.0);
  }
});
HERO['sumatran-rhino'] = big('white-rhino', { len: 0.45, cr: 0.15, rr: 0.15, hipY: 0.28, head: 0.13, legR: 0.062 }, (c) => rhinoHead(c, { h1: 0.55, h2: 0.4 }), shagSkirt(0.8));
HERO['woolly-rhino'] = big('white-rhino', { len: 0.52, cr: 0.19, rr: 0.18, hipY: 0.3, head: 0.15 }, (c) => rhinoHead(c, { h1: 1.3, h2: 0.7 }), shagSkirt(1.3));
HERO['asian-elephant'] = big('african-elephant', { cr: 0.18, rr: 0.17, hipY: 0.42, head: 0.14, neck: 0.2, tail: { len: 0.3, r0: 0.018, r1: 0.007, n: 6, droop: 1.0, tuft: 0.07 } }, (c) => elephantHead(c, { ear: 0.55, tusk: 0.4, dome: 1 }));
HERO['woolly-mammoth'] = big('african-elephant', { cr: 0.19, rr: 0.17, hipY: 0.4, hipYR: 0.36, head: 0.15 }, (c) => elephantHead(c, { ear: 0.35, tusk: 1.6, curl: 1, dome: 1.2 }), shagSkirt(1.8));
HERO['mastodon'] = big('african-elephant', { cr: 0.19, rr: 0.18, hipY: 0.38, hipYR: 0.37, head: 0.15 }, (c) => elephantHead(c, { ear: 0.4, tusk: 1.5, curl: 0.5, dome: 0.6 }), shagSkirt(0.9));
