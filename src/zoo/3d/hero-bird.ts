// Hero birds: the emperor penguin and the greater flamingo, built with real anatomy (flippers, webbed feet, an S neck, a bent
// bill, wing and flight feathers) rather than from the generic bird spec. Same conventions as hero.ts.
import { B, type Pose } from './build';
import { Mat, type V3 } from './model';
import { add, ik2, lerp, lerp3, omega, smooth } from './vec';
import { buildHero, frame, PANDA_WALK, pandaFace } from './hero';

/** points along a smooth curve through `pts` (Catmull-Rom), `n` between each pair */
function spline(pts: V3[], n: number): V3[] {
  const out: V3[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let j = 0; j < n; j++) {
      const t = j / n, t2 = t * t, t3 = t2 * t;
      const q: V3 = [0, 0, 0];
      for (let k = 0; k < 3; k++) q[k] = 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3);
      out.push(q);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

export function buildPenguin(b: B, p: Pose, Lpx: number): void {
  const L = Lpx;
  const walk = p.name === 'walk', eat = p.name === 'eat', sleep = p.name === 'sleep';
  const ph = p.t * omega(L);
  const breath = Math.sin(p.t * 2.6 + p.seed * 6) * 0.5 + 0.5;
  const sway = walk ? Math.sin(ph) * 0.012 * L : 0;
  const lean = walk ? 0.012 * L : 0;
  const bob = walk ? Math.abs(Math.sin(ph)) * 0.008 * L : 0;
  const y = (v: number): number => v * L + bob;
  // body: a fat, upright spindle; the pale front is a slightly smaller ellipsoid pushed forward so that it shows on the chest
  b.ell([-0.015 * L, y(0.16), sway * 0.3], [0.01 * L + lean, y(0.4), sway * 0.9], 0.155 * L * (1 + breath * 0.01), 0.15 * L, Mat.Body, 6);
  b.ell([0.0, y(0.3), sway * 0.8], [0.03 * L + lean, y(0.55), sway], 0.125 * L, 0.115 * L, Mat.Body, 5);
  b.ell([0.06 * L, y(0.14), sway * 0.4], [0.092 * L + lean, y(0.5), sway * 0.9], 0.118 * L, 0.112 * L, Mat.Alt, 2.0);
  // the tail: a short stiff wedge touching the ground
  b.cap([-0.04 * L, y(0.13), 0], [-0.12 * L, y(0.025), 0], 0.035 * L, 0.012 * L, Mat.Body, 3);
  // feet: orange webs, alternately lifted
  for (const side of [1, -1]) {
    const f = walk ? (((ph / (Math.PI * 2)) + (side > 0 ? 0 : 0.5)) % 1 + 1) % 1 : 0;
    const sw = walk ? Math.sin(f * Math.PI * 2) * 0.035 * L : 0;
    const lift = walk ? Math.max(0, Math.cos(f * Math.PI * 2)) * 0.03 * L : 0;
    const z = side * 0.055 * L;
    b.ell([0.0 + sw, y(0.0) + 0.7 + lift, z], [0.1 * L + sw, y(0.0) + 0.5 + lift, z * 1.15], 0.03 * L, 0.012 * L, Mat.Accent, 0.8);
    b.cap([0.015 * L + sw, y(0.0) + 1.5 + lift, z], [0.0 + sw * 0.5, y(0.12), z * 0.9], 0.02 * L, 0.04 * L, Mat.Dark, 2);
  }
  // flippers: dark blades with a pale edge, held out a little and swung when walking
  for (const side of [1, -1]) {
    const flap = walk ? Math.sin(ph) * 0.5 * side : eat ? 0.5 : sleep ? -0.1 : 0.12 + Math.sin(p.t * 1.7 + p.seed * 5) * 0.03;
    const sh: V3 = [0.025 * L, y(0.46), side * 0.125 * L];
    const tip: V3 = [-0.045 * L, y(0.2), side * (0.2 * L + flap * 0.05 * L)];
    b.ell(sh, tip, 0.016 * L, 0.06 * L, Mat.Body, 1.4);
    b.ell(lerp3(sh, tip, 0.1), lerp3(sh, tip, 0.9), 0.007 * L, 0.04 * L, Mat.Alt, 0.5);
  }
  // neck and head
  const turn = p.name === 'idle' && p.t > 0 ? Math.sin((Math.PI * p.t) / 2) : 0;
  let H: V3 = [0.075 * L + lean, y(0.71), sway];
  let pitch = 0.0, yaw = 0.25 + turn * 0.5;
  if (eat) { H = [0.13 * L, y(0.58), 0]; pitch = -0.55; yaw = 0.15; }
  if (sleep) { H = [0.04 * L, y(0.58), 0.045 * L]; pitch = -0.7; yaw = 0.9; }
  const neck0: V3 = [0.02 * L + lean, y(0.46), sway];
  b.cap(neck0, H, 0.088 * L, 0.062 * L, Mat.Body, 4);
  const fr = frame(H, yaw, pitch);
  const hr = 0.066 * L;
  const hp = fr.hp;
  b.ell(hp(-0.5 * hr, 0.05 * hr, 0), hp(0.6 * hr, 0.0, 0), 0.95 * hr, 0.9 * hr, Mat.Body, 3);
  // the golden patches behind the cheeks
  for (const z of [1, -1]) b.ell(hp(-0.4 * hr, -0.2 * hr, z * 0.8 * hr), hp(-0.7 * hr, -1.0 * hr, z * 0.85 * hr), 0.35 * hr, 0.2 * hr, Mat.Accent, 1.5);
  // the yellow-orange bib on the upper chest, fading into the white
  b.ell([0.1 * L, y(0.5), sway], [0.125 * L + lean, y(0.64), sway], 0.07 * L, 0.055 * L, Mat.Accent, 1.2);
  // the long bill: a dark ridge above, an orange stripe along the lower half
  const bl = 1.8 * hr;
  b.cap(hp(0.5 * hr, -0.05 * hr, 0), hp(0.5 * hr + bl, -0.4 * hr, 0), 0.38 * hr, 0.11 * hr, Mat.Dark, 0.6);
  b.cap(hp(0.55 * hr, -0.38 * hr, 0), hp(0.5 * hr + bl * 0.95, -0.62 * hr, 0), 0.26 * hr, 0.07 * hr, Mat.Accent, 0.4);
  b.ell(hp(-0.5 * hr, 0.4 * hr, 0), hp(0.4 * hr, 0.45 * hr, 0), 0.9 * hr, 0.6 * hr, Mat.Dark, 1.5);   // a black cap over the crown
  const closed = sleep || (p.name === 'idle' && p.t < 0);
  for (const z of [1, -1]) b.eye(hp(0.35 * hr, 0.22 * hr, z * 0.76 * hr), Math.max(0.15 * hr, 0.65), fr.dv(0.3, 0.1, z * 0.9), closed);
}

export function buildFlamingo(b: B, p: Pose, Lpx: number): void {
  const L = Lpx;
  const walk = p.name === 'walk', eat = p.name === 'eat', sleep = p.name === 'sleep';
  const ph = p.t * omega(L);
  const breath = Math.sin(p.t * 2.4 + p.seed * 6) * 0.5 + 0.5;
  const bob = walk ? Math.abs(Math.sin(ph)) * 0.012 * L : 0;
  const by = 0.6 * L + bob;
  // the body: an egg with the tail end low, a wing laid on the flank with black flight feathers at its end
  b.ell([-0.15 * L, by - 0.01 * L, 0], [0.12 * L, by + 0.03 * L, 0], 0.088 * L * (1 + breath * 0.01), 0.088 * L, Mat.Body, 4);
  b.ell([-0.2 * L, by - 0.03 * L, 0], [-0.07 * L, by + 0.0, 0], 0.045 * L, 0.05 * L, Mat.Body, 3);   // the rump and the short tail
  for (const z of [1, -1]) {
    b.ell([0.07 * L, by + 0.035 * L, z * 0.074 * L], [-0.17 * L, by - 0.02 * L, z * 0.082 * L], 0.02 * L, 0.062 * L, Mat.Alt, 2);
    b.ell([-0.08 * L, by - 0.005 * L, z * 0.085 * L], [-0.24 * L, by - 0.05 * L, z * 0.075 * L], 0.016 * L, 0.04 * L, Mat.Dark, 1);
  }
  // layered wing feathers: rows of overlapping, slightly darker and paler quills
  for (const z of [1, -1]) for (let i = 0; i < 4; i++) {
    const o = i / 3;
    b.ell([0.05 * L - o * 0.05 * L, by + (0.03 - o * 0.03) * L, z * (0.08 + o * 0.004) * L], [-0.14 * L - o * 0.07 * L, by + (-0.02 - o * 0.035) * L, z * (0.088 + o * 0.004) * L], 0.012 * L + 0.2, 0.034 * L, i % 2 ? Mat.Body : Mat.Alt, 0.6);
  }
  // legs: long, thin and pink, bending backwards at the ankle; one is tucked up when standing still
  const lr = Math.max(0.011 * L, 0.7);
  for (const side of [1, -1]) {
    const z = side * 0.03 * L;
    const hip: V3 = [0.0, by - 0.07 * L, z];
    let foot: V3 = [0.0, 0.6, z];
    let tucked = false;
    if (walk) {
      const f = (((ph / (Math.PI * 2)) + (side > 0 ? 0 : 0.5)) % 1 + 1) % 1;
      const st = 0.2 * L;
      if (f < 0.55) foot[0] = st * (0.5 - f / 0.55);
      else { const sw = (f - 0.55) / 0.45; foot[0] = -st * 0.5 + st * smooth(sw); foot[1] += Math.sin(sw * Math.PI) * 0.12 * L; }
    }
    if ((p.name === 'idle' || sleep) && side < 0) { tucked = true; foot = [0.03 * L, by - 0.2 * L, z * 0.6]; }
    const reach = Math.hypot(hip[0] - foot[0], hip[1] - foot[1]);
    const half = reach * 0.5 * (tucked ? 1.25 : 1.012);
    const knee = ik2(hip, foot, half, half, tucked ? [-1, 0, 0] : [-1, 0.0, 0]);
    b.cap(hip, knee, lr * 1.3, lr, Mat.Accent, 1);
    b.ball(knee, lr * 1.35, Mat.Accent, 0.8);
    b.cap(knee, foot, lr, lr * 0.85, Mat.Accent, 1);
    const fw = 0.05 * L;
    for (const dz of [-0.6, 0, 0.6]) b.cap(foot, [foot[0] + fw, foot[1] - 0.05, z + dz * fw * 0.5], lr * 0.8, lr * 0.55, Mat.Accent, 0.4);
  }
  // neck: a long S, thin, with the head at the top (or down to the water when feeding, curled back over the shoulder when asleep)
  const turn = p.name === 'idle' && p.t > 0 ? Math.sin((Math.PI * p.t) / 2) : 0;
  const base: V3 = [0.1 * L, by + 0.03 * L, 0];
  let ctrl: V3[];
  if (eat) ctrl = [base, [0.2 * L, by + 0.05 * L, 0], [0.3 * L, by - 0.1 * L, 0], [0.34 * L, 0.3 * L, 0], [0.31 * L, 0.12 * L, 0], [0.34 * L, 0.04 * L, 0]];
  else if (sleep) ctrl = [base, [0.17 * L, by + 0.16 * L, 0.01 * L], [0.1 * L, by + 0.28 * L, 0.03 * L], [0.0, by + 0.22 * L, 0.06 * L], [-0.03 * L, by + 0.12 * L, 0.085 * L], [-0.01 * L, by + 0.1 * L, 0.095 * L]];
  else ctrl = [base, [0.19 * L, by + 0.12 * L, 0], [0.16 * L, by + 0.27 * L, 0], [0.08 * L, by + 0.38 * L, 0], [0.1 * L + turn * 0.02 * L, by + 0.5 * L, 0], [0.16 * L + turn * 0.03 * L, by + 0.58 * L, 0]];
  const pts = spline(ctrl, 4);
  for (let i = 0; i < pts.length - 1; i++) {
    const t0 = i / (pts.length - 1), t1 = (i + 1) / (pts.length - 1);
    b.cap(pts[i], pts[i + 1], lerp(0.04 * L, 0.02 * L, t0 * t0), lerp(0.04 * L, 0.02 * L, t1 * t1), Mat.Body, 3);
  }
  const H = pts[pts.length - 1];
  const dirN: V3 = [H[0] - pts[pts.length - 3][0], H[1] - pts[pts.length - 3][1], H[2] - pts[pts.length - 3][2]];
  const pitch = eat ? -1.25 : sleep ? -0.9 : Math.max(-0.4, -0.35 + (dirN[1] < 0 ? 0.2 : 0));
  const fr = frame(H, 0.25 + turn * 0.5 + (sleep ? 0.6 : 0), pitch);
  const hr = 0.036 * L;
  const hp = fr.hp;
  b.ell(hp(-0.4 * hr, 0.0, 0), hp(0.6 * hr, 0.0, 0), 0.85 * hr, 0.85 * hr, Mat.Body, 2);
  // the bill: thick and bent downwards, pale at the base and black at the tip
  const bl = 3.0 * hr;
  const m1 = hp(0.8 * hr + bl * 0.45, -0.0 * hr, 0), m2 = hp(0.8 * hr + bl * 0.8, -0.55 * hr, 0), tip = hp(0.7 * hr + bl, -1.25 * hr, 0);
  b.cap(hp(0.4 * hr, -0.05 * hr, 0), m1, 0.62 * hr, 0.6 * hr, Mat.Body, 0.8);
  b.cap(m1, m2, 0.6 * hr, 0.48 * hr, Mat.Dark, 0.6);
  b.cap(m2, tip, 0.48 * hr, 0.14 * hr, Mat.Dark, 0.4);
  b.cap(hp(0.5 * hr, -0.45 * hr, 0), hp(0.85 * hr + bl * 0.6, -0.65 * hr, 0), 0.34 * hr, 0.28 * hr, Mat.Body, 0.6);
  for (const z of [1, -1]) b.ball(hp(0.3 * hr, 0.3 * hr, z * 0.62 * hr), 0.3 * hr, Mat.Bone, 0.5);   // the pale eye ring
  const closed = sleep || (p.name === 'idle' && p.t < 0);
  for (const z of [1, -1]) b.eye(hp(0.3 * hr, 0.3 * hr, z * 0.72 * hr), Math.max(0.17 * hr, 0.65), fr.dv(0.3, 0.1, z * 0.9), closed);
  void add;
}

/** The giant panda: walks on four legs, but sits upright on its haunches (idle, eating bamboo, sleeping) like in the zoo. */
export function buildPanda(b: B, p: Pose, Lpx: number): void {
  if (p.name === 'walk') { buildHero(b, PANDA_WALK, p, Lpx); return; }
  const L = Lpx;
  const eat = p.name === 'eat', sleep = p.name === 'sleep';
  const breath = Math.sin(p.t * 2.0 + p.seed * 6) * 0.5 + 0.5;
  const turn = p.name === 'idle' && p.t > 0 ? Math.sin((Math.PI * p.t) / 2) : 0;
  const lean = sleep ? 0.05 * L : 0;
  // the big round haunches on the ground and a body leaning back against them
  b.ell([-0.1 * L, 0.13 * L, 0], [0.03 * L, 0.13 * L, 0], 0.17 * L, 0.13 * L, Mat.Body, 6);
  b.ell([-0.06 * L, 0.18 * L, 0], [0.07 * L + lean, 0.4 * L, 0], 0.175 * L, 0.155 * L * (1 + breath * 0.01), Mat.Body, 6);
  b.ell([-0.01 * L, 0.2 * L, 0], [0.09 * L + lean, 0.36 * L, 0], 0.15 * L, 0.15 * L, Mat.Body, 3);
  // the hind legs stretched out in front, black, with the soles turned up
  for (const z of [1, -1]) {
    b.cap([-0.01 * L, 0.1 * L, z * 0.13 * L], [0.15 * L, 0.06 * L, z * 0.12 * L], 0.08 * L, 0.055 * L, Mat.Accent, 3);
    b.ell([0.14 * L, 0.06 * L, z * 0.12 * L], [0.22 * L, 0.08 * L, z * 0.115 * L], 0.05 * L, 0.05 * L, Mat.Accent, 1.5);
  }
  // the arms: resting on the belly, or lifting a bamboo stem to the mouth when eating
  const head: V3 = [0.11 * L + lean, 0.55 * L - (sleep ? 0.04 * L : 0), 0];
  for (const z of [1, -1]) {
    const sh: V3 = [0.06 * L + lean, 0.38 * L, z * 0.155 * L];
    const paw: V3 = eat ? [0.17 * L, 0.45 * L + Math.sin(p.t * 6 + z) * 0.01 * L, z * 0.07 * L] : [0.14 * L, 0.24 * L, z * 0.09 * L];
    const el: V3 = eat ? [0.1 * L, 0.3 * L, z * 0.19 * L] : [0.08 * L, 0.26 * L, z * 0.2 * L];
    b.cap(sh, el, 0.075 * L, 0.06 * L, Mat.Accent, 3);
    b.cap(el, paw, 0.06 * L, 0.05 * L, Mat.Accent, 2);
    b.ball(paw, 0.05 * L, Mat.Accent, 1.5);
    if (eat && z > 0) b.cap([paw[0] - 0.02 * L, paw[1] - 0.12 * L, paw[2]], [paw[0] + 0.12 * L, paw[1] + 0.07 * L, 0.0], 0.012 * L + 0.3, 0.012 * L + 0.3, Mat.Body2, 0.2);
  }
  // neck and head
  b.ball([0.09 * L + lean, 0.46 * L, 0], 0.115 * L, Mat.Body, 5);
  const fr = frame(head, 0.75 + turn * 0.3, eat ? -0.2 : sleep ? -0.45 : -0.08);
  const jaw = eat ? (Math.sin(p.t * 7) * 0.5 + 0.5) * 0.8 : 0;
  pandaFace(b, fr, 0.115 * L, jaw, sleep || (p.name === 'idle' && p.t < 0));
}

export const HERO_BIRDS: Record<string, (b: B, p: Pose, L: number) => void> = {
  'emperor-penguin': buildPenguin,
  'greater-flamingo': buildFlamingo,
  'giant-panda': buildPanda,
};
