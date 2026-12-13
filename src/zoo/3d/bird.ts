// Birds on two legs (perching birds, parrots, raptors, waders, flightless runners, penguins): an egg-shaped body tilted
// from horizontal (a penguin is nearly upright), an S-shaped neck, a head with a beak, folded wings, a tail and
// thin legs that walk, wade (one leg tucked) or fold under a sleeping bird.
import { B, type Pose, tube } from './build';
import { Mat, type V3 } from './model';
import { add, clamp, ik2, lerp, smooth } from './vec';

export type BeakKind = 'cone' | 'hook' | 'long' | 'spoon' | 'flat' | 'bent' | 'big' | 'pouch' | 'dagger' | 'curved' | 'shoebill';

export interface BirdSpec {
  len: number; h: number; wid: number; tilt: number;
  leg: number; legR: number; stance: number; wade?: boolean; toes?: boolean; waddle?: boolean;
  neck: number; neckR: number; neckA: number; neckS: number;
  head: number; beak: number; beakR: number; beakKind: BeakKind;
  tail: number; tailW: number; tailUp?: number;
  wing: number; wingW: number;
  crest?: number; wattle?: boolean; ruff?: number;
  /** an extra colour patch (the pale front of a penguin) */
  front?: number;
  legMat?: number; beakMat?: number; wingMat?: number; headMat?: number; neckMat?: number;
  flipper?: boolean;
  /** body riding in the water */
  swimmer?: boolean;
}

const rad = (d: number): number => (d * Math.PI) / 180;

export function buildBird(b: B, s: BirdSpec, p: Pose, Lpx: number): void {
  const L = Lpx;
  const walk = p.name === 'walk', eat = p.name === 'eat', sleep = p.name === 'sleep';
  const len = s.len * L, h = s.h * L, wid = s.wid * h;
  const ph = p.t * 8 * (1.0 - clamp(L / 80, 0, 0.3));
  const breath = Math.sin(p.t * 2.6 + p.seed * 6) * 0.5 + 0.5;
  const legL = s.leg * L;
  const tilt = rad(s.tilt);
  const bob = walk ? Math.abs(Math.sin(ph)) * 0.012 * L : 0;
  const lying = sleep && !s.wade && !s.waddle;
  let cy = legL + h * 0.85 + bob + (lying ? -legL + h * 0.1 : 0);
  if (sleep && s.waddle) cy -= 0; // penguins sleep standing
  const c: V3 = [0, cy, 0];
  const dir: V3 = [Math.cos(tilt), Math.sin(tilt), 0];
  const hl = len / 2;
  const F: V3 = [c[0] + dir[0] * hl, c[1] + dir[1] * hl, 0];
  const R: V3 = [c[0] - dir[0] * hl, c[1] - dir[1] * hl, 0];
  const bodyMat = Mat.Body;
  b.ell(R, F, wid * (1 + breath * 0.02), h * (1 + breath * 0.012), bodyMat, 6);
  if (s.front) {
    // the pale front: a flatter egg on the belly side
    const f1: V3 = [R[0] + dir[0] * len * 0.22 + 0.9 * h * 0.0, R[1] + dir[1] * len * 0.22 - h * 0.05, 0];
    const f2: V3 = [F[0] - dir[0] * len * 0.08 + wid * 0.0, F[1] - dir[1] * len * 0.08, 0];
    b.ell([f1[0] + h * 0.3, f1[1], 0], [f2[0] + h * 0.3, f2[1], 0], wid * 0.8, h * 1.0, Mat.Alt, 3);
  }
  // legs
  const legMat = s.legMat ?? Mat.Accent;
  const toeR = Math.max(s.legR * L * 0.8, 0.5);
  const lr = Math.max(s.legR * L, 0.7);
  for (const side of [1, -1]) {
    const z = side * wid * (s.stance);
    const hip: V3 = [c[0] + len * 0.02, c[1] - h * 0.55, z];
    const k = (side > 0 ? 0 : 0.5);
    let foot: V3 = [hip[0], 0.6, z];
    let tucked = false;
    if (walk) {
      const f = (((ph / (Math.PI * 2)) + k) % 1 + 1) % 1;
      const st = legL * 0.55;
      if (f < 0.55) foot[0] = hip[0] + st * (0.5 - f / 0.55);
      else { const sw = (f - 0.55) / 0.45; foot[0] = hip[0] - st * 0.5 + st * smooth(sw); foot[1] += Math.sin(sw * Math.PI) * legL * 0.3; }
    }
    if (s.wade && (p.name === 'idle' || sleep) && side < 0) { tucked = true; foot = [hip[0] + 2, hip[1] - legL * 0.35, z * 0.5]; }
    if (lying) { foot = [hip[0] + len * 0.1, 0.8, z]; }
    const l1 = Math.max((hip[1] - foot[1]) * 0.55, 1), l2 = Math.max((hip[1] - foot[1]) * 0.55, 1);
    const knee = ik2(hip, foot, l1, l2, tucked ? [-1, 0.3, 0] : [-1, 0, 0]);
    if (s.leg > 0.02 || lying) {
      b.cap(hip, knee, lr * 1.2, lr, legMat, 1);
      b.cap(knee, foot, lr, lr * 0.85, legMat, 1);
      if (s.toes !== false) {
        const fw = Math.max(lr * 3.2, 2.0);
        b.cap(foot, [foot[0] + fw, foot[1] - 0.1, z + side * fw * 0.25], toeR, toeR * 0.7, legMat, 0.5);
        b.cap(foot, [foot[0] + fw * 0.9, foot[1] - 0.1, z - side * fw * 0.3], toeR, toeR * 0.7, legMat, 0.5);
        b.cap(foot, [foot[0] - fw * 0.4, foot[1] - 0.1, z], toeR, toeR * 0.6, legMat, 0.5);
      }
    } else {
      b.ell([foot[0] - 1, foot[1] + 0.3, z], [foot[0] + len * 0.2, foot[1] + 0.3, z * 1.1], Math.max(wid * 0.25, 1.5), 0.9, legMat, 1);
    }
  }
  // wings (folded on the sides)
  const wl = s.wing * L;
  const wm = s.wingMat ?? Mat.Body;
  for (const side of [1, -1]) {
    const sh: V3 = [c[0] + dir[0] * hl * 0.35, c[1] + h * (s.flipper ? -0.1 : 0.3), side * wid * 0.82];
    if (s.flipper) {
      const flap = walk ? Math.sin(ph) * 0.35 * side : (eat ? 0.5 : 0.1);
      b.ell(sh, [sh[0] - wl * 0.55, sh[1] - wl * 0.85, side * (wid * 1.0 + wl * (0.35 + flap * 0.3))], h * 0.09, wl * 0.2, wm, 1.5);
    } else {
      const tipc: V3 = [sh[0] - wl * 0.95 * Math.cos(tilt * 0.6), sh[1] - wl * 0.2 - Math.sin(tilt) * wl * 0.3, side * wid * 0.9];
      b.ell(sh, tipc, s.wingW * L, h * 0.55, wm, 2);
    }
  }
  // tail
  if (s.tail > 0) {
    const tl = s.tail * L;
    const t0: V3 = [R[0] + dir[0] * len * 0.05, R[1] + dir[1] * len * 0.05, 0];
    const up = s.tailUp ?? 0;
    b.ell(t0, [R[0] - tl * Math.cos(tilt * 0.4), R[1] - tl * 0.35 + up * tl, 0], s.tailW * L, h * 0.12, s.wingMat ?? Mat.Body, 3);
  }

  // neck: an S from the front of the body
  const nBase: V3 = [F[0] - dir[0] * h * 0.4 + h * 0.15, F[1] + dir[1] * 0.0 + h * 0.15, 0];
  const nl = s.neck * L;
  const nseg = 6;
  let a0 = rad(s.neckA);
  let S = s.neckS;
  let headDown = 0;
  let yaw = 0;
  if (eat) { a0 = rad(lerp(-30, -85, clamp(s.neck / 0.4, 0, 1))); S = s.neckS * 0.3; headDown = 0.9; }
  if (p.name === 'idle' && p.t > 0) { const tn = Math.sin((Math.PI * p.t) / 2); a0 += tn * 0.12; yaw = tn * 0.6; }
  if (walk) a0 += Math.sin(ph * 2) * 0.05;
  const pts: V3[] = [nBase];
  let q = nBase;
  let ang = a0;
  for (let i = 0; i < nseg; i++) {
    const t = (i + 0.5) / nseg;
    ang = a0 + S * Math.sin(t * Math.PI * 2) * (eat ? 0.5 : 1);
    if (sleep) ang = rad(120) + t * rad(100);
    q = [q[0] + Math.cos(ang) * (nl / nseg), q[1] + Math.sin(ang) * (nl / nseg), q[2]];
    pts.push(q);
  }
  let H = q;
  if (sleep) {
    // the head tucked back into the shoulder feathers
    H = [c[0] + dir[0] * hl * 0.3, c[1] + h * 0.95, wid * 0.3];
    pts.length = 0;
    pts.push(nBase, [nBase[0] + h * 0.1, nBase[1] + h * 0.5, wid * 0.1], [c[0] + hl * 0.45, c[1] + h * 1.1, wid * 0.25], H);
  }
  const nm = s.neckMat ?? Mat.Body;
  if (nl > 0.5) tube(b, pts, s.neckR * L, s.neckR * L * 0.82, nm, 3);
  else b.ball(add(nBase, [0, h * 0.2, 0]), h * 0.55, nm, 3);
  // head
  const hr = s.head * L;
  const hm = s.headMat ?? nm;
  const hp = (x: number, y: number, z: number): V3 => {
    const cp = Math.cos(-headDown * 0.9), sp = Math.sin(-headDown * 0.9);
    const cyw = Math.cos(yaw), syw = Math.sin(yaw);
    const lx = x * cp - y * sp, ly = x * sp + y * cp;
    return [H[0] + lx * cyw - z * syw, H[1] + ly, H[2] + lx * syw + z * cyw];
  };
  b.ball(hp(0, 0, 0), hr, hm, 4);
  const bl = s.beak * L, br = s.beakR * L;
  const bm = s.beakMat ?? Mat.Alt;
  const bk = s.beakKind;
  const tip: V3 = hp(hr * 0.6 + bl, bk === 'bent' ? -hr * 0.85 : bk === 'hook' ? -hr * 0.2 : -hr * 0.15, 0);
  const jawOpen = eat ? Math.sin(p.t * 8) * 0.5 + 0.5 : 0;
  if (bk === 'long' || bk === 'dagger') {
    b.cap(hp(hr * 0.5, -hr * 0.05, 0), tip, br, br * 0.35, bm, 0.5);
  } else if (bk === 'bent') {
    const mid = hp(hr * 0.6 + bl * 0.55, -hr * 0.15, 0);
    b.cap(hp(hr * 0.5, 0, 0), mid, br * 1.2, br * 1.0, Mat.Alt, 0.8);
    b.cap(mid, tip, br * 1.0, br * 0.55, Mat.Dark, 0.5);
  } else if (bk === 'spoon' || bk === 'flat') {
    b.ell(hp(hr * 0.4, -hr * 0.05, 0), hp(hr * 0.6 + bl, -hr * 0.12, 0), br * (bk === 'spoon' ? 1.5 : 1.3), br * 0.5, bm, 0.8);
  } else if (bk === 'hook' || bk === 'curved') {
    const mid = hp(hr * 0.6 + bl * 0.6, hr * 0.0, 0);
    b.cap(hp(hr * 0.45, 0, 0), mid, br, br * 0.8, bm, 0.8);
    b.cap(mid, hp(hr * 0.6 + bl, -hr * 0.45, 0), br * 0.75, br * 0.18, bm, 0.5);
  } else if (bk === 'big') {
    b.cap(hp(hr * 0.35, 0.1 * hr, 0), tip, br * 1.4, br * 0.6, bm, 1);
    b.cap(hp(hr * 0.5, -hr * 0.25 - jawOpen * hr * 0.2, 0), hp(hr * 0.5 + bl * 0.9, -hr * 0.35 - jawOpen * hr * 0.3, 0), br * 0.9, br * 0.45, bm, 0.5);
  } else {
    b.cap(hp(hr * 0.4, 0, 0), tip, br * 1.15, br * 0.28, bm, 0.8);
  }
  const ep: [number, number, number] = [hr * 0.45, hr * 0.28, hr * 0.78];
  const closed = sleep || (p.name === 'idle' && p.t < 0);
  const er = Math.max(hr * 0.24, 0.95);
  for (const z of [1, -1]) b.eye(hp(ep[0], ep[1], z * ep[2]), er, [0.5, 0.1, z * 0.85], closed);
  if (s.crest) {
    const cl = s.crest * L;
    for (let i = 0; i < 3; i++) tube(b, [hp(-hr * 0.2 - i * hr * 0.15, hr * 0.7, 0), hp(-hr * 0.5 - i * hr * 0.3, hr * 0.8 + cl * (1 - i * 0.2), 0)], hr * 0.22, hr * 0.05, s.headMat ?? Mat.Accent, 0.5);
  }
  if (s.ruff) {
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; b.ball(hp(-hr * 0.3, Math.sin(a) * hr * 0.8, Math.cos(a) * hr * 0.95), hr * 0.45 * s.ruff, hm, 2); }
  }
}
