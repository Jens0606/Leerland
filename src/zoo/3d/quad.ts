// The four-legged animals: one rigged body (spine, four legs with a walk cycle, neck, head, tail) whose proportions and
// extras (mane, horns, trunk, hump, ears ...) come from a spec. Everything is in units of L, the nominal length of
// the animal's size, and in an animal space with x forward, y up and z towards the viewer.
import { B, type Pose, tube } from './build';
import { Mat, type V3 } from './model';
import { add, clamp, ik2, lerp, mul, norm, omega, smooth, sub } from './vec';

export type Ear = 'none' | 'round' | 'point' | 'long' | 'floppy' | 'big' | 'small' | 'leaf';
export type FootKind = 'paw' | 'hoof' | 'pad' | 'cloven' | 'bear';
export type TailKind = 'none' | 'whip' | 'tuft' | 'short' | 'bushy' | 'rat' | 'horse' | 'stub' | 'fat';
export type ManeKind = 'none' | 'lion' | 'horse' | 'ruff' | 'bison' | 'short' | 'hyena';

export interface Horn { kind: 'straight' | 'curve' | 'lyre' | 'spiral' | 'bull' | 'ibex' | 'ossicone' | 'nose' | 'twin-nose' | 'antler' | 'tusk'; size: number; mat?: number }

export interface QuadSpec {
  /** shoulder to hip distance, the radius of the chest and of the rump, the clearance under the belly, thickness of the leg at the top */
  len: number; chest: number; rump: number; leg: number; legR: number;
  /** legs sideways apart (half), and the share of the leg that is the lower bone */
  stance: number;
  /** the back slopes: positive = shoulders higher than the rump */
  slope: number;
  /** width of the body compared to its height */
  wid?: number;
  foot: FootKind;
  /** hind legs: share of the leg that is the long thin part above the foot (cats, dogs, horses ...) */
  hock: number;
  neck: number; neckAng: number; neckY?: number; neckR0: number; neckR1: number;
  head: number; snout: number; snoutR: number; snoutDrop: number; cheek: number;
  ear: Ear; earSize: number;
  horn?: Horn;
  tail: TailKind; tailLen: number;
  mane: ManeKind; maneSize: number;
  hump?: number;
  trunk?: boolean;
  tusks?: number;
  /** a rounder, heavier belly */
  belly?: number;
  /** how the head rests when asleep */
  sleepHead?: 'front' | 'back' | 'up';
  /** lies down to sleep (else stands) */
  lies?: boolean;
  /** skin colour stops 'accent' for feet/ears/tail: which parts use the accent material */
  accentEars?: boolean; accentLegs?: boolean; accentTail?: boolean; accentMuzzle?: boolean; accentMane?: boolean;
  big?: number;
  /** dinosaur and armour extras */
  plates?: number; frill?: number; club?: boolean; spikes?: boolean; quills?: number; shell?: number; tailN?: number; beak?: boolean; crest?: number;
  /** a primate: arms longer than legs, tail held up in an S */
  arms?: number;
}

const rad = (d: number): number => (d * Math.PI) / 180;


/** Builds the animal into `b`. */
export function buildQuad(b: B, s: QuadSpec, p: Pose, Lpx: number): void {
  const L = Lpx;
  const walk = p.name === 'walk';
  const eat = p.name === 'eat';
  const sleep = p.name === 'sleep';
  const ph = p.t * omega(Lpx);
  const len = s.len * L, chest = s.chest * L, rump = s.rump * L, legL = s.leg * L + s.chest * L * 0.75, legR = s.legR * L, stance = s.stance * L;
  const breath = Math.sin(p.t * 2.3 + p.seed * 6) * 0.5 + 0.5;
  const bodyMat = Mat.Body;

  // ---------- the spine ----------
  const lying = sleep;
  let hy = s.leg * L + chest; // height of the centre of the chest (s.leg is the clearance under the belly)
  let hyR = hy - s.slope * L;
  const bob = walk ? Math.cos(ph * 2) * 0.012 * L : 0;
  let dip = 0;
  // eating: the front dips so the head reaches the ground
  const neckLen = s.neck * L;
  const headR = s.head * L;
  if (eat && !s.trunk) {
    const reach = hy + chest * 0.2 + neckLen * Math.sin(rad(-70)) - headR * 1.1;
    dip = clamp(-reach * 0.9, 0, legL * 0.5);
    if (s.neck < 0.15) dip = clamp(legL * 0.4 + chest * 0.3, 0, legL * 0.55);
  }
  if (lying) { hy = chest * 0.85; hyR = rump * 0.85; }
  const C: V3 = [len / 2, hy + bob - dip + breath * 0.3, 0]; // chest centre
  const R: V3 = [-len / 2, hyR + bob + (walk ? Math.sin(ph) * 0.005 * L : 0), 0]; // rump centre
  const cr = chest * (1 + breath * 0.012), rr = rump;
  const belly = (s.belly ?? 0) * L;
  const wid = s.wid ?? 0.85;
  // the barrel: a chest and a rump (ellipsoids, narrower than they are high) joined by a belly
  b.ell([C[0] - cr * 0.2 - cr * 1.15, C[1], 0], [C[0] + cr * 0.2 + cr * 1.1, C[1] + cr * 0.05, 0], cr * wid, cr, bodyMat, 8);
  b.ell([R[0] - rr * 1.15, R[1], 0], [R[0] + rr * 1.3, R[1], 0], rr * wid * 1.02, rr, bodyMat, 8);
  const mid: V3 = [(C[0] + R[0]) / 2, (C[1] + R[1]) / 2 - belly * 0.12, 0];
  const mr = Math.max(cr, rr) * 0.95 + belly * 0.2;
  b.ell([mid[0] - len * 0.3, mid[1], 0], [mid[0] + len * 0.3, mid[1], 0], mr * wid, mr, bodyMat, 8);
  // shoulders and thighs
  b.ball([C[0] - cr * 0.2, C[1] - cr * 0.25, cr * wid * 0.62], cr * 0.5, bodyMat, 6);
  b.ball([C[0] - cr * 0.2, C[1] - cr * 0.25, -cr * wid * 0.62], cr * 0.5, bodyMat, 6);
  b.ball([R[0] + rr * 0.1, R[1] - rr * 0.2, rr * wid * 0.6], rr * 0.58, bodyMat, 6);
  b.ball([R[0] + rr * 0.1, R[1] - rr * 0.2, -rr * wid * 0.6], rr * 0.58, bodyMat, 6);
  if (s.hump) b.ball([C[0] - cr * 0.3, C[1] + cr * 0.75, 0], s.hump * L, bodyMat, 7);

  // ---------- legs ----------
  const legMat = s.accentLegs ? Mat.Accent : bodyMat;
  const duty = 0.62;
  const stride = (legL * 0.62) * (s.foot === 'paw' ? 1.0 : 0.9);
  const footR = legR * (s.foot === 'pad' ? 1.0 : s.foot === 'hoof' || s.foot === 'cloven' ? 0.62 : 0.8);
  for (let i = 0; i < 4; i++) {
    const front = i < 2;
    const near = i % 2 === 0;
    const zs = (near ? 1 : -1) * stance;
    const hipBase = front ? C : R;
    const rad0 = front ? cr : rr;
    const hip: V3 = [hipBase[0] + (front ? -rad0 * 0.12 : rad0 * 0.1), hipBase[1] - rad0 * 0.25, zs];
    // gait phase: the diagonal pairs move together (a walk is offset a quarter at a time)
    const offs = front ? (near ? 0 : 0.5) : (near ? 0.75 : 0.25);
    let foot: V3 = [hip[0], footR, zs];
    let lift = 0;
    if (walk) {
      const f = (((ph / (Math.PI * 2)) + offs) % 1 + 1) % 1;
      if (f < duty) foot[0] = hip[0] + stride * (0.5 - f / duty);
      else {
        const sw = (f - duty) / (1 - duty);
        foot[0] = hip[0] - stride * 0.5 + stride * smooth(sw);
        lift = Math.sin(sw * Math.PI) * legL * 0.28;
      }
      foot[1] += lift;
    }
    let bend: V3;
    if (lying) {
      // legs tucked: the front ones forward like a sphinx, the hind ones beside the body
      if (front) { foot = [hip[0] + cr * 1.0 + footR, footR, zs * 0.8]; bend = [0, 1, 0]; }
      else { foot = [hip[0] + rr * 0.3, footR, zs + (near ? 1 : -1) * rr * 0.25]; bend = [0, 1, 0]; }
    } else if (eat && front && dip > 0) {
      bend = [1, 0.2, 0];
    } else bend = front ? [1, 0, 0] : [1, 0, 0];
    const reachLen = Math.hypot(hip[0] - foot[0], hip[1] - foot[1]);
    const total = Math.max((hip[1] - footR * 1.5) * 1.025, reachLen * 1.01);
    const upper = total * (front ? 0.5 : 0.5);
    if (!front && s.hock > 0 && !lying) {
      // hind leg: thigh + shin down to the hock, then the long thin part to the foot
      const meta = s.hock * total;
      const hockP: V3 = [foot[0] - meta * 0.22, foot[1] + meta * 0.94, zs];
      const l1 = (total - meta) * 0.52, l2 = (total - meta) * 0.52;
      const knee = ik2(hip, hockP, l1, l2, [1, 0, 0]);
      b.cap(hip, knee, legR * 1.25, legR * 0.85, legMat, 5);
      b.cap(knee, hockP, legR * 0.85, legR * 0.62, legMat, 4);
      b.cap(hockP, [foot[0], foot[1] + footR * 0.4, zs], legR * 0.62, legR * 0.55, legMat, 3);
    } else {
      const knee = ik2(hip, [foot[0], foot[1] + footR * 0.5, zs], upper, total - upper, front ? [-0.3, 0.0, 0] : bend);
      const kk: V3 = lying ? ik2(hip, foot, upper, total - upper, bend) : knee;
      b.cap(hip, kk, legR * 1.2, legR * 0.8, legMat, 5);
      b.cap(kk, [foot[0], foot[1] + footR * 0.4, zs], legR * 0.8, legR * 0.6, legMat, 3);
    }
    // the foot
    const fm = s.foot === 'paw' || s.foot === 'bear' ? (s.accentLegs ? Mat.Accent : bodyMat) : s.foot === 'hoof' || s.foot === 'cloven' ? Mat.Dark : bodyMat;
    if (s.foot === 'paw' || s.foot === 'bear') b.ell([foot[0] - footR * 0.4, foot[1], zs], [foot[0] + footR * 1.0, foot[1] - footR * 0.1, zs], footR * 0.95, footR * 0.8, fm, 2);
    else if (s.foot === 'pad') b.cap([foot[0], foot[1] + footR * 1.6, zs], [foot[0], footR * 0.45, zs], footR * 1.0, footR * 1.2, legMat, 2);
    else b.cap([foot[0], foot[1] + footR * 1.0, zs], [foot[0] + footR * 0.3, Math.max(foot[1] - footR * 0.1, 0.01), zs], footR * 0.75, footR * 0.95, fm, 1);
  }

  // ---------- neck and head ----------
  const N0: V3 = [C[0] + cr * 0.7, C[1] + cr * (s.neckY ?? 0.4), 0];
  let nAng = rad(s.neckAng);
  let headPitch = 0;
  let yaw = 0;
  let jaw = 0;
  let headTarget: V3 | null = null;
  const turn = p.name === 'idle' && p.t > 0 ? Math.sin((Math.PI * p.t) / 2) : 0;
  if (p.name === 'idle') {
    // a look round to the viewer's side (tq 0..2 is one turn; 0 is facing front)
    yaw = turn * (p.seed > 0.5 ? 0.6 : 0.45);
    headPitch = turn * 0.08;
    nAng += turn * 0.05;
  } else if (walk) {
    headPitch = Math.sin(ph * 2) * 0.04;
    nAng += Math.sin(ph) * 0.03;
  } else if (eat) {
    nAng = rad(-62);
    headPitch = -0.5;
    jaw = (Math.sin(p.t * 7) * 0.5 + 0.5) * 0.7;
    yaw = Math.sin(p.t * 0.8) * 0.2;
  } else if (sleep) {
    nAng = rad(-20);
    headPitch = -0.15;
    yaw = s.sleepHead === 'back' ? 0 : 0.4;
  }
  const hj = (a: number): V3 => [N0[0] + Math.cos(a) * neckLen, N0[1] + Math.sin(a) * neckLen, 0];
  let H = hj(nAng);
  if (sleep) {
    if (s.sleepHead === 'back') {
      // the neck curls back along the flank and the head rests on the rump
      headTarget = [R[0] + rr * 0.2, R[1] + rr * 0.55, rr * 0.9];
    } else if (s.sleepHead === 'up') {
      headTarget = null; nAng = rad(s.neckAng - 5); H = hj(nAng); headPitch = -0.2;
    } else {
      headTarget = [C[0] + cr + headR * 0.9, headR * 0.95 + 0.5, stance * 0.45];
    }
    if (headTarget) H = headTarget;
  }
  if (eat && s.trunk) { nAng = rad(s.neckAng - 8); H = hj(nAng); }
  const nk: V3[] = [];
  for (let i = 0; i <= 3; i++) {
    const t = i / 3;
    const q = add(N0, mul(sub(H, N0), t));
    // the neck arches a little (up in the middle) unless it hangs down
    const arch = Math.sin(t * Math.PI) * neckLen * (sleep ? 0.0 : 0.1);
    nk.push([q[0], q[1] + arch, q[2] + (sleep && headTarget ? (headTarget[2] * t) : 0)]);
  }
  tube(b, nk, s.neckR0 * L, s.neckR1 * L, bodyMat, 6);
  // mane along the neck
  if (s.mane === 'horse' || s.mane === 'hyena' || s.mane === 'short' || s.mane === 'bison') {
    const n = s.mane === 'short' ? 3 : 5;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const q = add(N0, mul(sub(H, N0), t));
      const r = (s.neckR0 + (s.neckR1 - s.neckR0) * t) * L;
      b.ball([q[0] - r * 0.15, q[1] + r * 0.75 + (Math.sin(t * Math.PI) * neckLen * 0.1), 0], r * 0.5 * s.maneSize + 0.5, s.accentMane ? Mat.Accent : Mat.Accent, 3);
    }
  }
  // head (in a frame that turns with the pitch and the yaw)
  const pitch = headPitch + (nAng - rad(s.neckAng)) * 0 + (eat ? 0 : 0);
  const cp = Math.cos(pitch), sp2 = Math.sin(pitch), cy = Math.cos(yaw), sy = Math.sin(yaw);
  const F: V3 = [cp * cy, sp2, cp * sy];
  const U: V3 = [-sp2 * cy, cp, -sp2 * sy];
  const S: V3 = [-sy, 0, cy];
  const hp = (x: number, y: number, z: number): V3 => [H[0] + F[0] * x + U[0] * y + S[0] * z, H[1] + F[1] * x + U[1] * y + S[1] * z, H[2] + F[2] * x + U[2] * y + S[2] * z];
  const hr = headR;
  const dirv = (x: number, y: number, z: number): V3 => norm([F[0] * x + U[0] * y + S[0] * z, F[1] * x + U[1] * y + S[1] * z, F[2] * x + U[2] * y + S[2] * z]);
  b.ball(hp(0, 0, 0), hr, bodyMat, 6);
  if (s.mane === 'lion') {
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      b.ball(hp(-hr * 0.55 - (i % 2) * hr * 0.2, Math.sin(a) * hr * 1.02, Math.cos(a) * hr * 1.0), hr * 0.5 * s.maneSize, Mat.Accent, 3);
    }
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.5;
      b.ball(hp(-hr * 1.15, Math.sin(a) * hr * 0.75, Math.cos(a) * hr * 0.8), hr * 0.62 * s.maneSize, Mat.Accent, 3);
    }
    b.ball([C[0] + cr * 0.1, C[1] + cr * 0.1, 0], cr * 0.85, Mat.Accent, 4);
  }
  if (s.mane === 'ruff') {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      b.ball(hp(-hr * 0.5, Math.sin(a) * hr * 0.8, Math.cos(a) * hr * 0.95), hr * 0.38 * s.maneSize, bodyMat, 2);
    }
  }

  if (s.cheek > 0) {
    b.ball(hp(hr * 0.2, -hr * 0.3, hr * 0.5), hr * s.cheek, bodyMat, 5);
    b.ball(hp(hr * 0.2, -hr * 0.3, -hr * 0.5), hr * s.cheek, bodyMat, 5);
  }
  const sx = hr * (0.4 + s.snout), sr = hr * s.snoutR;
  const snoutEnd = hp(sx, -hr * s.snoutDrop, 0);
  const muzMat = s.accentMuzzle ? Mat.Accent : bodyMat;
  b.cap(hp(hr * 0.2, -hr * 0.1, 0), snoutEnd, hr * 0.7, sr, muzMat, 5);
  // lower jaw
  if (s.snout > 0.05 && !s.trunk) {
    const jo = jaw * 0.35 * hr;
    b.cap(hp(hr * 0.1, -hr * 0.55 - jo * 0.3, 0), hp(sx * 0.9, -hr * (s.snoutDrop + 0.28) - jo, 0), hr * 0.45, sr * 0.7, muzMat, 3);
    if (jaw > 0.2) b.cap(hp(sx * 0.35, -hr * 0.3 - jo * 0.5, 0), hp(sx * 0.85, -hr * 0.32 - jo * 0.6, 0), sr * 0.25, sr * 0.3, Mat.Flesh, 0);
  }
  // nose
  if (!s.trunk) b.ball(hp(sx + sr * 0.45, -hr * s.snoutDrop + sr * 0.3, 0), Math.max(sr * 0.55, 1.3), Mat.Dark, 1.2);
  // eyes
  const eyeR = Math.max(hr * 0.13, 1.0);
  const closed = p.name === 'sleep' || (p.name === 'idle' && p.t < 0);
  for (const z of [1, -1]) b.eye(hp(hr * 0.48, hr * 0.28, z * hr * 0.72), eyeR, dirv(0.55, 0.15, z * 0.82), closed);
  // ears
  const eSize = s.earSize * L;
  const earMat = s.accentEars ? Mat.Accent : bodyMat;
  for (const z of [1, -1]) {
    const base = hp(-hr * 0.2, hr * 0.7, z * hr * 0.55);
    if (s.ear === 'round') b.ell(hp(-hr * 0.15, hr * 0.75, z * hr * 0.5), hp(-hr * 0.2, hr * 1.12, z * hr * 0.7), eSize * 0.55, eSize * 0.4, earMat, 2);
    else if (s.ear === 'point') b.cap(base, hp(-hr * 0.25, hr * 0.7 + eSize * 1.4, z * hr * 0.6), eSize * 0.55, eSize * 0.12, earMat, 2);
    else if (s.ear === 'long') b.cap(base, hp(-hr * 0.5 - eSize * 0.3, hr * 0.7 + eSize * 1.6, z * hr * 0.75), eSize * 0.4, eSize * 0.16, earMat, 2);
    else if (s.ear === 'floppy') b.cap(hp(-hr * 0.1, hr * 0.5, z * hr * 0.75), hp(-hr * 0.4, -hr * 0.35, z * hr * 1.05), eSize * 0.5, eSize * 0.4, earMat, 2);
    else if (s.ear === 'big') b.ell(hp(-hr * 0.35, hr * 0.55, z * hr * 0.75), hp(-hr * 1.5, -hr * 0.6, z * (hr * 0.9 + eSize * 1.3)), eSize * 0.9, eSize * 0.12, earMat, 1.5);
    else if (s.ear === 'small') b.ball(hp(-hr * 0.15, hr * 0.75, z * hr * 0.55), eSize * 0.55, earMat, 2);
    else if (s.ear === 'leaf') b.ell(base, hp(-hr * 0.5, hr * 0.7 + eSize * 0.4, z * (hr * 0.55 + eSize * 1.5)), eSize * 0.7, eSize * 0.2, earMat, 2);
  }
  if (s.frill) b.ell(hp(-hr * 0.4, hr * 0.2, 0), hp(-hr * 0.9, hr * 0.9 + s.frill * L * 0.5, 0), s.frill * L * 0.65, s.frill * L * 0.06 + 0.8, Mat.Accent, 1.5);
  if (s.crest) b.cap(hp(-hr * 0.1, hr * 0.8, 0), hp(-hr * 1.9, hr * (0.9 + s.crest), 0), hr * 0.18, hr * 0.12, Mat.Accent, 1);
  // horns
  if (s.horn) hornsOf(b, s.horn, hp, dirv, hr, L);
  if (s.trunk) trunkOf(b, hp, hr, L, p, eat, s);
  if (s.tusks) {
    for (const z of [1, -1]) {
      const a = hp(hr * 0.5, -hr * 0.55, z * hr * 0.45);
      const m = hp(hr * 1.2, -hr * 1.0, z * hr * 0.7);
      const e = hp(hr * 1.9, -hr * 0.55, z * hr * 0.55);
      tube(b, [a, m, e], hr * 0.16, hr * 0.04, Mat.Bone, 0.5);
    }
  }

  // ---------- tail ----------
  tailOf(b, s, p, R, rr, L, ph, walk, lying);
  // ---------- extras of the armoured, the spiny and the plated ----------
  if (s.plates) {
    const n = s.plates;
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      const x = R[0] + (C[0] - R[0]) * (0.1 + t * 0.9) - rr * 0.4;
      const y = lerp(R[1], C[1], t) + lerp(rr, cr, t) * 0.95;
      const big = Math.sin(t * Math.PI) * 0.7 + 0.5;
      b.ell([x, y - 1, 0], [x - 1.2, y + big * cr * 0.9, 0.3], cr * 0.1, cr * 0.6 * big, Mat.Accent, 1);
    }
  }
  if (s.quills) {
    for (let i = 0; i < s.quills; i++) {
      const t = i / s.quills;
      const x = lerp(R[0] - rr * 0.5, C[0] + cr * 0.5, t);
      const y = lerp(R[1], C[1], t);
      const r0 = lerp(rr, cr, t);
      for (const z of [-0.55, 0, 0.55]) b.cap([x, y + r0 * (0.75 - Math.abs(z) * 0.35), z * r0], [x - r0 * 0.6, y + r0 * (1.25 - Math.abs(z) * 0.2), z * r0 * 1.5], r0 * 0.12, r0 * 0.02, Mat.Accent, 0.5);
    }
  }
  if (s.shell) {
    b.ell([R[0] - rr * 0.8, R[1] + rr * 0.3, 0], [C[0] + cr * 0.6, C[1] + cr * 0.3, 0], cr * s.shell * 0.85, cr * 0.95 * s.shell, Mat.Accent, 3);
  }
  if (s.club) {
    const e = tailEnd(R, rr, s, L);
    b.ball(e, rr * 0.5, Mat.Bone, 1);
  }
  if (s.spikes) {
    const e = tailEnd(R, rr, s, L);
    for (const z of [1, -1]) b.cap([e[0] + 1, e[1], z * 1], [e[0] - rr * 0.5, e[1] + rr * 0.5, z * rr * 0.6], rr * 0.12, rr * 0.02, Mat.Bone, 0.5);
  }
}

function tailEnd(R: V3, rr: number, s: QuadSpec, L: number): V3 {
  return [R[0] - rr * 0.8 - s.tailLen * L * 0.92, Math.max(R[1] + rr * 0.3 - s.tailLen * L * 0.2, 2), 0];
}

function tailOf(b: B, s: QuadSpec, p: Pose, R: V3, rr: number, L: number, ph: number, walk: boolean, lying: boolean): void {
  if (s.tail === 'none') return;
  const tl = s.tailLen * L;
  const sway = Math.sin(p.seed * 7) * 0.25 + (walk ? Math.sin(ph) * 0.25 : 0);
  const mat = s.accentTail ? Mat.Accent : Mat.Body;
  const base: V3 = [R[0] - rr * 0.8, R[1] + rr * 0.35, 0];
  const droop = s.tail === 'horse' || s.tail === 'whip' ? 0.9 : s.tail === 'bushy' ? 0.3 : 0.2;
  const n = s.tailN ?? 4;
  const pts: V3[] = [base];
  let a = rad(lying ? -20 : 25) - droop * 0.5;
  let yawA = sway * 0.4;
  let q = base;
  for (let i = 0; i < n; i++) {
    a -= (s.tail === 'whip' ? 0.35 : 0.12) + (lying ? 0.35 : 0);
    yawA += sway * 0.25;
    q = [q[0] - Math.cos(a) * Math.cos(yawA) * (tl / n), q[1] + Math.sin(a) * (tl / n) * 0.9 + 0, q[2] + Math.sin(yawA) * (tl / n) + (lying ? 0.4 : 0)];
    q[1] = Math.max(q[1], 0.8);
    pts.push(q);
  }
  const tr = s.tail === 'rat' ? 0.012 : s.tail === 'fat' ? 0.05 : s.tail === 'bushy' ? 0.06 : s.tail === 'short' || s.tail === 'stub' ? 0.04 : 0.032;
  if (s.tail === 'stub') { b.cap(base, pts[2], tr * L * 1.4, tr * L, mat, 3); return; }
  if (s.tail === 'short') { tube(b, pts.slice(0, 3), tr * L * 1.3, tr * L * 0.6, mat, 3); return; }
  if (s.tail === 'bushy') { tube(b, pts, tr * L, tr * L * 1.1, mat, 4, 0.6); return; }
  tube(b, pts, tr * L, tr * L * 0.6, mat, 3);
  if (s.tail === 'tuft' || s.tail === 'horse') b.ell(pts[n - 1], add(pts[n], mul([0, -1, 0], tl * 0.12)), tr * L * 1.7, tr * L * 1.4, Mat.Accent, 3);
}

function hornsOf(b: B, h: Horn, hp: (x: number, y: number, z: number) => V3, dirv: (x: number, y: number, z: number) => V3, hr: number, L: number): void {
  const m = h.mat ?? Mat.Bone;
  const sz = h.size * L;
  if (h.kind === 'nose') {
    const a = hp(hr * 1.4, hr * 0.0, 0);
    b.cap(a, hp(hr * 1.8, hr * 0.9 + sz * 0.7, 0), hr * 0.28, hr * 0.06, m, 2);
    return;
  }
  if (h.kind === 'twin-nose') {
    const a = hp(hr * 1.55, hr * 0.1, 0);
    b.cap(a, hp(hr * 1.85, hr * 0.7 + sz, 0), hr * 0.26, hr * 0.07, m, 2);
    b.cap(hp(hr * 1.05, hr * 0.35, 0), hp(hr * 1.2, hr * 0.7 + sz * 0.45, 0), hr * 0.18, hr * 0.05, m, 2);
    return;
  }
  for (const z of [1, -1]) {
    const base = hp(hr * 0.05, hr * 0.78, z * hr * 0.42);
    if (h.kind === 'ossicone') {
      b.cap(base, hp(-hr * 0.05, hr * 0.78 + sz, z * hr * 0.35), hr * 0.11, hr * 0.09, Mat.Body, 1);
      b.ball(hp(-hr * 0.05, hr * 0.8 + sz, z * hr * 0.35), hr * 0.17, Mat.Accent, 1);
      continue;
    }
    // a curve of cones: start direction (local) and how it turns
    let d0: V3; let pitchTot: number; let outTot: number; let r0 = hr * 0.17;
    switch (h.kind) {
      case 'straight': d0 = [-0.25, 1, z * 0.25]; pitchTot = -0.3; outTot = 0; break;
      case 'lyre': d0 = [-0.1, 1, z * 0.6]; pitchTot = 0.5; outTot = -0.9; break;
      case 'spiral': d0 = [-0.35, 1, z * 0.3]; pitchTot = -0.6; outTot = 0.6; break;
      case 'ibex': d0 = [-0.6, 0.8, z * 0.25]; pitchTot = -1.4; outTot = 0; r0 = hr * 0.2; break;
      case 'bull': d0 = [0, 0.3, z * 1.0]; pitchTot = 1.7; outTot = 0; break;
      case 'antler': d0 = [-0.4, 1, z * 0.35]; pitchTot = 0.7; outTot = 0; r0 = hr * 0.09; break;
      case 'tusk': d0 = [1, -0.5, z * 0.3]; pitchTot = 1.0; outTot = 0; break;
      default: d0 = [-0.2, 1, z * 0.4]; pitchTot = 0.3; outTot = 0;
    }
    const n = 5;
    const seg = sz / n;
    let d = dirv(d0[0], d0[1], d0[2]);
    const pts: V3[] = [base];
    let q = base;
    for (let i = 0; i < n; i++) {
      // turn the direction towards forward (pitchTot > 0) over the length
      const fwd = dirv(1, 0, 0);
      const out = dirv(0, 0, z);
      d = norm(add(add(d, mul(fwd, (pitchTot / n) * (h.kind === 'bull' ? 1 : 0.9))), mul(out, (outTot / n) * 0.8)));
      q = add(q, mul(d, seg));
      pts.push(q);
    }
    tube(b, pts, r0, hr * 0.045, m, 1);
    if (h.kind === 'antler') {
      for (let i = 2; i < pts.length - 1; i++) b.cap(pts[i], add(pts[i], mul(dirv(0.4, 1, z * 0.3), sz * 0.35)), hr * 0.06, hr * 0.025, m, 0.5);
    }
  }
}

function trunkOf(b: B, hp: (x: number, y: number, z: number) => V3, hr: number, _L: number, p: Pose, eat: boolean, s: QuadSpec): void {
  const n = 7;
  const total = hr * 3.3;
  const seg = total / n;
  const swing = Math.sin(p.t * 1.3 + p.seed * 5);
  // direction in the head's frame: forward and down at first, curling up at the tip
  let a = eat ? -0.3 : -1.0;
  let q = hp(hr * 0.75, -hr * 0.1, 0);
  const pts: V3[] = [q];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    a += eat ? 0.32 : (t < 0.55 ? -0.04 : 0.28) + swing * 0.03;
    const c = Math.cos(a), sn = Math.sin(a);
    const nx = hp(hr * 0.75 + 0, 0, 0);
    void nx;
    // advance in head-forward / head-up terms
    const ahead = hp(1, 0, 0), origin = hp(0, 0, 0);
    const fwd: V3 = [ahead[0] - origin[0], ahead[1] - origin[1], ahead[2] - origin[2]];
    const up: V3 = [0, 1, 0];
    q = [q[0] + (fwd[0] * c * 0.8 + up[0] * sn) * seg, q[1] + (fwd[1] * c * 0.8 + sn) * seg, q[2] + fwd[2] * c * seg + swing * seg * 0.12 * t];
    if (q[1] < 1.2) q[1] = 1.2;
    pts.push(q);
  }
  void s;
  tube(b, pts, hr * 0.42, hr * 0.13, Mat.Body, 3);
}
