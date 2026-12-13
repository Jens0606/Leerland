// Animals that crawl or squat: snakes, lizards and crocodiles, turtles and tortoises, frogs and salamanders.
import { B, type Pose, tube } from './build';
import { Mat, type V3 } from './model';
import { lerp, omega } from './vec';

export interface CrawlSpec {
  kind: 'snake' | 'lizard' | 'croc' | 'turtle' | 'frog' | 'newt';
  len: number; h: number; wid: number;
  head: number; snout: number;
  leg: number; legR: number; tail: number;
  /** the shell, as a share of the body height; 0 no shell */
  shell?: number;
  /** flippers instead of feet */
  flippers?: boolean;
  crest?: number; frill?: number; horns?: number; hood?: number;
  /** rattle, bands, colours of the head: material for the head */
  headMat?: number;
  bulge?: boolean;
  longNeck?: number;
  spines?: number;
}

export function buildCrawl(b: B, s: CrawlSpec, p: Pose, Lpx: number): void {
  const L = Lpx;
  const walk = p.name === 'walk';
  const len = s.len * L, h = s.h * L;
  const ph = p.t * omega(L);
  const sleep = p.name === 'sleep';
  const eat = p.name === 'eat';
  const turn = p.name === 'idle' && p.t > 0 ? Math.sin((Math.PI * p.t) / 2) : 0;
  const closed = sleep || (p.name === 'idle' && p.t < 0);
  if (s.kind === 'snake') return snake(b, s, p, L, ph, closed, turn);
  const hm = s.headMat ?? Mat.Body;
  const lift = s.kind === 'frog' ? h * 0.9 : s.leg * L + h * 0.8;
  const hy = sleep ? h * 0.7 : lift;
  // body
  const R: V3 = [-len / 2, hy, 0], F: V3 = [len / 2, hy + (s.kind === 'frog' ? h * 0.2 : 0), 0];
  const wob = walk ? Math.sin(ph) * 0.06 * len : 0;
  if (s.kind === 'turtle') {
    const sh = s.shell ?? 1;
    b.ell([R[0] - h * 0.2, hy - h * 0.1, 0], [F[0] + h * 0.1, hy - h * 0.1, 0], h * s.wid * 0.95, h * 0.5, Mat.Alt, 4);
    b.ell([R[0] - h * 0.5, hy + h * 0.15, 0], [F[0] - h * 0.1, hy + h * 0.2, 0], h * s.wid, h * sh * 1.05, Mat.Accent, 5);
    // scutes: a ridge of plates down the back and a row of rim bumps on each side
    const top = hy + h * (0.2 + sh * 1.0);
    for (let i = 0; i < 5; i++) { const t = (i + 0.5) / 5; b.ball([lerp(R[0] - h * 0.2, F[0] - h * 0.3, t), top - 0.3 * h - Math.abs(t - 0.5) * h * 0.6, 0], h * 0.22 * Math.min(sh, 1) + 0.3, Mat.Body2, 0.5); }
    for (const z of [1, -1]) for (let i = 0; i < 6; i++) { const t = (i + 0.5) / 6; b.ball([lerp(R[0] - h * 0.3, F[0] - h * 0.2, t), hy + h * 0.05, z * h * s.wid * 0.92], h * 0.14 + 0.3, Mat.Body2, 0.4); }
  } else {
    b.ell([R[0], hy, 0], [F[0] + h * 0.2, F[1], 0], h * s.wid, h, Mat.Body, 6);
    if (s.bulge) b.ball([0, hy + h * 0.1, 0], h * 1.0, Mat.Body, 5);
  }
  // tail
  if (s.tail > 0 && s.kind !== 'frog') {
    const tl = s.tail * L;
    const pts: V3[] = [];
    for (let i = 0; i <= 5; i++) {
      const t = i / 5;
      pts.push([R[0] - t * tl, Math.max(hy - h * 0.2 * t - (s.kind === 'croc' ? 0 : 0), h * 0.3), Math.sin(ph - t * 3) * tl * 0.08 * t + (walk ? 0 : Math.sin(p.seed * 9) * tl * 0.1 * t)]);
    }
    tube(b, pts, h * 0.7, h * 0.1, Mat.Body, 3);
  }
  // legs
  const lr = s.legR * L;
  const legs = s.kind === 'newt' ? 4 : 4;
  for (let i = 0; i < legs; i++) {
    const front = i < 2;
    const side = i % 2 === 0 ? 1 : -1;
    const x = front ? F[0] - h * 0.7 : R[0] + h * 0.9;
    const z = side * h * s.wid * 0.8;
    const off = (front ? 0 : 0.5) + (i % 2 ? 0.5 : 0);
    const st = Math.sin(ph + off * Math.PI * 2);
    let foot: V3 = [x + (walk ? st * len * 0.12 : 0), 0.8, z + side * h * (s.kind === 'croc' || s.kind === 'lizard' || s.kind === 'newt' ? 0.9 : 0.2)];
    if (walk && Math.cos(ph + off * Math.PI * 2) > 0.3) foot[1] += s.leg * L * 0.4;
    if (s.flippers) foot = [x - h * 0.3 + (walk ? st * len * 0.1 : 0), hy - h * 0.4, z + side * h * (front ? 1.6 : 0.9)];
    const hip: V3 = [x, hy - h * 0.3, z * 0.8];
    if (s.flippers) { b.ell(hip, foot, lr * (front ? 2.5 : 1.6), lr * 0.5, Mat.Body, 1); continue; }
    const knee: V3 = [(hip[0] + foot[0]) / 2, Math.max((hip[1] + foot[1]) / 2, foot[1] + 1), (hip[2] + foot[2]) / 2 + side * h * 0.3];
    b.cap(hip, knee, lr * 1.3, lr, Mat.Body, 2);
    b.cap(knee, foot, lr, lr * 0.9, Mat.Body, 2);
    b.ell([foot[0] - lr * 0.5, foot[1], foot[2]], [foot[0] + lr * 2.2, foot[1], foot[2] + side * lr * 0.5], lr * 1.1, lr * 0.55, Mat.Body, 1);
  }
  // neck and head
  const hr = s.head * L;
  const nl = (s.longNeck ?? 0.12) * L;
  const up = eat ? -0.6 : sleep ? -0.2 : 0.18 + turn * 0;
  const yaw = turn * 0.6;
  const N0: V3 = [F[0] + h * 0.2, F[1] + h * 0.1, 0];
  const H: V3 = [N0[0] + Math.cos(up) * nl, Math.max(N0[1] + Math.sin(up) * nl, hr * 0.8), 0];
  tube(b, [N0, [(N0[0] + H[0]) / 2, (N0[1] + H[1]) / 2, 0], H], h * 0.75, hr * 0.85, Mat.Body, 3);
  const cy = Math.cos(yaw), sy = Math.sin(yaw);
  const hp = (x: number, y: number, z: number): V3 => [H[0] + x * cy - z * sy, H[1] + y, H[2] + x * sy + z * cy];
  b.ball(hp(0, 0, 0), hr, hm, 3);
  const snl = s.snout * hr;
  const open = eat ? (Math.sin(p.t * 7) * 0.5 + 0.5) * 0.4 : 0;
  if (s.kind === 'croc') {
    b.cap(hp(hr * 0.3, -hr * 0.1, 0), hp(hr * 0.5 + snl, -hr * 0.2 + open * hr, 0), hr * 0.8, hr * 0.5, hm, 2);
    b.cap(hp(hr * 0.2, -hr * 0.45, 0), hp(hr * 0.5 + snl * 0.95, -hr * 0.55 - open * hr, 0), hr * 0.55, hr * 0.4, Mat.Alt, 2);
    b.ball(hp(hr * 0.5 + snl, -hr * 0.05, 0), hr * 0.32, hm, 1);
    for (let i = 0; i < 7; i++) for (const z of [1, -1]) { const x = hr * (0.4 + (i / 6) * 0.9) + snl * (i / 6) * 0.9; b.cap(hp(x, -hr * 0.4 - open * hr * 0.5, z * hr * 0.5), hp(x, -hr * 0.1, z * hr * 0.5), 0.3, 0.12, Mat.Bone, 0.1); }
    for (const z of [1, -1]) b.ball(hp(hr * 0.45, hr * 0.7, z * hr * 0.55), hr * 0.28, hm, 0.6);
    for (let i = 0; i < 9; i++) for (const z of [1, -1]) { const t = i / 8; b.ball([lerp(F[0] - h * 0.3, R[0] - len * 0.1, t), hy + h * 0.8, z * h * 0.3], h * 0.1 + 0.25, Mat.Body2, 0.4); }
  } else {
    b.cap(hp(hr * 0.2, -hr * 0.1, 0), hp(hr * 0.4 + snl, -hr * 0.3, 0), hr * 0.75, hr * 0.5, hm, 2);
  }
  const eyeY = s.kind === 'frog' ? hr * 0.75 : hr * 0.55;
  for (const z of [1, -1]) b.eye(hp(hr * 0.4, eyeY, z * hr * 0.7), Math.max(hr * (s.kind === 'frog' ? 0.38 : 0.28), 1), [0.5, 0.2, z * 0.8], closed);
  if (s.crest) for (let i = 0; i < 5; i++) b.cap([lerp(H[0], R[0], i / 5), hy + h * 0.9, 0], [lerp(H[0], R[0], i / 5) - 1, hy + h * (1 + s.crest), 0], h * 0.1, h * 0.02, Mat.Accent, 0.4);
  if (s.frill) b.ell(hp(-hr * 0.5, 0, 0), hp(-hr * 1.1, hr * 0.2, 0), hr * s.frill, hr * s.frill * 0.9, Mat.Accent, 1);
  if (s.horns) for (const z of [1, -1]) b.cap(hp(-hr * 0.2, hr * 0.6, z * hr * 0.5), hp(-hr * 0.9, hr * (0.6 + s.horns), z * hr * 0.9), hr * 0.15, hr * 0.03, Mat.Bone, 0.3);
  void wob;
}

function snake(b: B, s: CrawlSpec, p: Pose, L: number, ph: number, closed: boolean, turn: number): void {
  const n = 18;
  const len = s.len * L, h = s.h * L;
  const walk = p.name === 'walk';
  const coil = p.name === 'sleep';
  const pts: V3[] = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const x = len / 2 - t * len * (coil ? 0.45 : 1);
    const amp = h * (coil ? 0 : 1.7) * (0.3 + t * 0.7);
    let z = Math.sin(ph * (walk ? 1 : 0) + t * 9 + p.seed * 6) * amp;
    let xx = x;
    if (coil) { const a = t * Math.PI * 5; xx = Math.cos(a) * h * (2.6 - t * 1.5); z = Math.sin(a) * h * (2.6 - t * 1.5); }
    const rear = s.hood && !coil ? Math.max(0, 1 - t * 5) * h * 7 : 0;
    pts.push([xx - rear * 0.15, h * (coil ? 0.8 + t * 0.9 : 1.0) + rear, z]);
  }
  const r = (t: number): number => h * (0.55 + 0.45 * Math.sin(Math.min(1, t * 1.6) * Math.PI / 2)) * (t > 0.7 ? 1 - (t - 0.7) * 2.4 : 1);
  for (let i = 0; i < n - 1; i++) b.cap(pts[i], pts[i + 1], Math.max(r(i / n), 0.4), Math.max(r((i + 1) / n), 0.3), Mat.Body, 1.2);
  const H = pts[0];
  const up = coil ? 0 : 1;
  const hr = s.head * L;
  b.ell([H[0] - hr * 0.3, H[1] + hr * 0.1 * up, H[2]], [H[0] + hr * 1.2, H[1], H[2]], hr * 0.85 * s.wid, hr * 0.7, s.headMat ?? Mat.Body, 1.5);
  if (s.hood) b.ell([H[0] - hr * 0.9, H[1] - hr * 0.5, H[2]], [H[0] - hr * 1.2, H[1] - hr * 0.5, H[2]], hr * 1.1 * s.hood, hr * 1.5, Mat.Body, 1.2);
  for (const z of [1, -1]) b.eye([H[0] + hr * 0.35, H[1] + hr * 0.35, H[2] + z * hr * 0.62], Math.max(hr * 0.26, 0.8), [0.4, 0.2, z * 0.9], closed);
  if (!coil && turn > 0.2) b.cap([H[0] + hr * 0.3, H[1] - hr * 0.2, H[2]], [H[0] + hr * 1.4, H[1] - hr * 0.2, H[2]], 0.3, 0.2, Mat.Flesh, 0.2);
}
