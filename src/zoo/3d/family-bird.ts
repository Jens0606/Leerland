// Standing birds on one template: body at a tilt (horizontal like an eagle, upright like an owl), a neck (short or a long S),
// a head with a bill of some kind (hooked, straight, parrot, toucan, pouch ...), layered folded wings, a tail of some kind,
// legs with feathered trousers or bare shins. Species are numbers; the existing penguin and flamingo heroes stay as they are.
import { B, type Pose } from './build';
import { frame } from './hero';
import { HERO_BIRDS, buildPenguin } from './hero-bird';
import { Mat, type V3 } from './model';
import { add, ik2, lerp, lerp3, norm, omega, smooth, sub } from './vec';

export type BillKind = 'short' | 'hook' | 'parrot' | 'straight' | 'toucan' | 'hornbill' | 'pouch' | 'shoebill' | 'needle' | 'puffin' | 'kiwi' | 'dagger';
export type TailKind = 'wedge' | 'fan' | 'train' | 'ribbons' | 'short' | 'long' | 'none';
export interface BirdT {
  /** body length, chest and rump radii, tilt of the body axis (0 horizontal, 1 upright), as shares of L */
  len: number; cr: number; rr: number; tilt: number;
  /** leg length (hip to ground) and bare shin share; thickness */
  leg: number; shin?: number; legR?: number; trousers?: boolean;
  /** neck length and how much S-curve (0..1); head radius */
  neck: number; s?: number; head: number;
  bill: BillKind; bl?: number;
  tail: TailKind; tl?: number;
  /** wing tip length beyond the body (primaries over the tail) */
  wing?: number;
  /** features */
  disc?: boolean; tufts?: boolean; bare?: boolean; ruff?: boolean; crest?: number; casque?: boolean; mask?: boolean; wattle?: boolean; bib?: boolean;
  /** walks (true) or hops/waddles; plume colour ignored: palettes come from the catalogue colours */
  yaw?: number;
  /** hurried feeding head height factor */
  droopHead?: number;
}

function bill(b: B, hp: (x: number, y: number, z: number) => V3, hr: number, o: BirdT, open: number): void {
  const bl = (o.bl ?? 1) * hr;
  const kind = o.bill;
  const up = Mat.Accent, lo = Mat.Accent;
  switch (kind) {
    case 'short': {
      b.cap(hp(0.55 * hr, -0.05 * hr, 0), hp(0.55 * hr + bl * 0.9, -0.2 * hr, 0), 0.34 * hr, 0.07 * hr, up, 0.4);
      break;
    }
    case 'needle': {
      b.cap(hp(0.55 * hr, -0.05 * hr, 0), hp(0.55 * hr + bl * 2.6, -0.3 * hr, 0), 0.2 * hr, 0.04 * hr + 0.1, Mat.Dark, 0.2);
      break;
    }
    case 'dagger': case 'straight': {
      const l2 = bl * (kind === 'dagger' ? 3.2 : 2.6);
      b.cap(hp(0.55 * hr, -0.05 * hr, 0), hp(0.55 * hr + l2, -0.3 * hr, 0), 0.34 * hr, 0.07 * hr + 0.1, up, 0.5);
      b.cap(hp(0.55 * hr, -0.25 * hr, 0), hp(0.55 * hr + l2 * 0.95, -0.34 * hr - open * hr * 0.3, 0), 0.22 * hr, 0.05 * hr + 0.1, lo, 0.4);
      break;
    }
    case 'kiwi': {
      b.cap(hp(0.55 * hr, -0.1 * hr, 0), hp(0.55 * hr + bl * 3, -0.9 * hr, 0), 0.26 * hr, 0.05 * hr + 0.1, Mat.Bone, 0.3);
      break;
    }
    case 'hook': {
      b.cap(hp(0.5 * hr, -0.05 * hr, 0), hp(1.2 * hr, -0.12 * hr, 0), 0.4 * hr, 0.32 * hr, up, 0.5);
      b.cap(hp(1.2 * hr, -0.12 * hr, 0), hp(1.7 * hr, -0.55 * hr, 0), 0.32 * hr, 0.07 * hr + 0.1, up, 0.4);
      b.cap(hp(0.5 * hr, -0.3 * hr, 0), hp(1.4 * hr, -0.4 * hr - open * hr * 0.3, 0), 0.26 * hr, 0.14 * hr, lo, 0.4);
      break;
    }
    case 'parrot': {
      b.cap(hp(0.5 * hr, 0.0, 0), hp(1.2 * hr, -0.15 * hr, 0), 0.55 * hr, 0.5 * hr, Mat.Dark, 0.8);
      b.cap(hp(1.1 * hr, -0.1 * hr, 0), hp(1.35 * hr, -0.85 * hr, 0), 0.45 * hr, 0.1 * hr + 0.1, Mat.Dark, 0.5);
      b.cap(hp(0.6 * hr, -0.4 * hr, 0), hp(1.2 * hr, -0.55 * hr - open * hr * 0.3, 0), 0.34 * hr, 0.2 * hr, Mat.Dark, 0.5);
      break;
    }
    case 'toucan': case 'hornbill': {
      const l2 = bl * 2.4;
      b.cap(hp(0.5 * hr, 0.0, 0), hp(0.5 * hr + l2, -0.5 * hr, 0), 0.75 * hr, 0.22 * hr, up, 0.8);
      b.cap(hp(0.6 * hr, -0.5 * hr, 0), hp(0.5 * hr + l2 * 0.9, -0.8 * hr - open * hr * 0.3, 0), 0.5 * hr, 0.15 * hr, Mat.Alt, 0.6);
      if (kind === 'hornbill') b.ell(hp(0.7 * hr, 0.6 * hr, 0), hp(0.5 * hr + l2 * 0.8, 0.45 * hr, 0), 0.4 * hr, 0.4 * hr, Mat.Alt, 0.8);
      break;
    }
    case 'pouch': {
      const l2 = bl * 3.2;
      b.cap(hp(0.5 * hr, -0.05 * hr, 0), hp(0.5 * hr + l2, -0.3 * hr, 0), 0.4 * hr, 0.09 * hr + 0.1, Mat.Bone, 0.5);
      b.ell(hp(0.6 * hr, -0.5 * hr, 0), hp(0.5 * hr + l2 * 0.9, -0.62 * hr, 0), 0.5 * hr, 0.34 * hr + open * hr * 0.2, Mat.Flesh, 1.0);
      break;
    }
    case 'shoebill': {
      b.ell(hp(0.5 * hr, -0.1 * hr, 0), hp(0.5 * hr + bl * 2.0, -0.5 * hr, 0), 0.8 * hr, 0.8 * hr, Mat.Bone, 1.0);
      b.cap(hp(0.5 * hr + bl * 1.9, -0.5 * hr, 0), hp(0.5 * hr + bl * 2.4, -1.1 * hr, 0), 0.2 * hr, 0.07 * hr + 0.1, Mat.Dark, 0.3);
      break;
    }
    case 'puffin': {
      b.ell(hp(0.5 * hr, -0.1 * hr, 0), hp(1.8 * hr, -0.2 * hr, 0), 0.5 * hr, 0.8 * hr, up, 0.8);
      b.ell(hp(0.9 * hr, -0.05 * hr, 0), hp(1.7 * hr, -0.1 * hr, 0), 0.3 * hr, 0.5 * hr, Mat.Alt, 0.4);
      break;
    }
  }
}

function build(b: B, p: Pose, Lpx: number, o: BirdT): void {
  const L = Lpx;
  const walk = p.name === 'walk', eat = p.name === 'eat', sleep = p.name === 'sleep';
  const ph = p.t * omega(L) * 0.9;
  const breath = Math.sin(p.t * 2.4 + p.seed * 6) * 0.5 + 0.5;
  const bob = walk ? Math.abs(Math.sin(ph)) * 0.01 * L : 0;
  const legH = o.leg * L;
  const th = o.tilt * 1.05;
  const dir: V3 = [Math.cos(th * 0.9), Math.sin(th * 0.9), 0];
  const len = o.len * L, cr = o.cr * L, rr = o.rr * L;
  const mid: V3 = [0.0, legH + Math.sin(th * 0.9) * len * 0.35 + rr * 0.4 + bob - (sleep ? legH * 0.45 : 0), 0];
  const Bp: V3 = add(mid, [dir[0] * len * 0.5, dir[1] * len * 0.5, 0]);   // the breast
  const Rp: V3 = add(mid, [-dir[0] * len * 0.5, -dir[1] * len * 0.5, 0]);   // the rump
  // body: rump -> breast, with a pale belly
  b.ell(Rp, lerp3(Rp, Bp, 0.65), rr * 0.9, rr, Mat.Body, 7);
  b.ell(lerp3(Rp, Bp, 0.35), Bp, cr * (1 + breath * 0.01), cr, Mat.Body, 7);
  b.ell(add(lerp3(Rp, Bp, 0.2), [0.0, -rr * 0.35, 0]), add(lerp3(Rp, Bp, 0.95), [0.0, -cr * 0.3, 0]), rr * 0.7, cr * 0.7, Mat.Alt, 3);
  if (o.bib) b.ell(add(Bp, [0, -cr * 0.2, 0]), add(Bp, [dir[0] * -len * 0.15, -cr * 0.9, 0]), cr * 0.7, cr * 0.5, Mat.Accent, 2);
  // the folded wings: layered feathers and long primaries over the tail
  const wl = len * (0.55 + (o.wing ?? 0.3));
  for (const z of [1, -1]) {
    const sh: V3 = add(lerp3(Rp, Bp, 0.72), [0, cr * 0.4, z * cr * 0.85]);
    const tip: V3 = add(sh, [-dir[0] * wl, -dir[1] * wl + (sleep ? 0 : 0.0), z * cr * 0.12]);
    b.ell(sh, tip, cr * 0.3, cr * 0.75, Mat.Body, 2);
    for (let i = 0; i < 3; i++) {
      const o2 = i / 2;
      b.ell(add(sh, [-dir[0] * len * 0.1 * o2, -dir[1] * len * 0.1 * o2 - cr * 0.3 * o2, z * cr * (0.03 + 0.03 * o2)]), add(lerp3(sh, tip, 0.9 + o2 * 0.12), [0, -cr * 0.25 * o2, z * cr * 0.06 * o2]), cr * 0.14 + 0.2, cr * (0.5 - o2 * 0.1), i % 2 ? Mat.Body : Mat.Dark, 0.4);
    }
  }
  // the tail
  const tl = (o.tl ?? 0.3) * L;
  const tb: V3 = add(Rp, [-dir[0] * rr * 0.25, -dir[1] * rr * 0.25, 0]);
  const td: V3 = norm([-dir[0], -dir[1] * 0.6 - 0.2, 0]);
  switch (o.tail) {
    case 'wedge': b.ell(tb, add(tb, [td[0] * tl, td[1] * tl, 0]), rr * 0.55, 0.2 + rr * 0.15, Mat.Dark, 1.5); break;
    case 'short': b.ell(tb, add(tb, [td[0] * tl * 0.6, td[1] * tl * 0.6, 0]), rr * 0.6, 0.3 + rr * 0.2, Mat.Body, 1.5); break;
    case 'fan': for (let i = -2; i <= 2; i++) b.ell(tb, add(tb, [td[0] * tl, td[1] * tl, i * tl * 0.2]), 0.4 + rr * 0.15, 0.3, i % 2 ? Mat.Dark : Mat.Body, 0.5); break;
    case 'long': b.ell(tb, add(tb, [td[0] * tl, td[1] * tl * 0.6, 0]), rr * 0.3 + 0.3, 0.4 + rr * 0.1, Mat.Dark, 0.8); break;
    case 'train': {
      // a train of long plumes, up-curved and trailing behind, with eyes
      for (let i = -3; i <= 3; i++) {
        const e: V3 = add(tb, [-tl * (0.9 + 0.1 * Math.cos(i)), tl * 0.1 + Math.abs(i) * 0.01 * L, i * tl * 0.13]);
        b.cap(tb, e, 0.35 + rr * 0.06, 0.3, Mat.Dark, 0.4);
        b.ball(e, 0.7 + rr * 0.12, Mat.Accent, 0.4);
      }
      break;
    }
    case 'ribbons': for (const z of [1, -1]) b.cap(tb, add(tb, [-tl, -0.1 * L, z * 0.05 * L]), 0.3, 0.25, Mat.Accent, 0.3); b.ell(tb, add(tb, [td[0] * tl * 0.5, td[1] * tl * 0.5, 0]), rr * 0.5, 0.4, Mat.Dark, 1.0); break;
    default: break;
  }
  // legs
  const lr = Math.max((o.legR ?? 0.012) * L * 0.8, 0.45);
  for (const side of [1, -1]) {
    const z = side * rr * 0.55;
    const hip: V3 = [mid[0] - dir[0] * len * 0.05, mid[1] - rr * 0.6, z];
    let foot: V3 = [mid[0] + dir[0] * len * 0.05, 0.4, z];
    if (walk) {
      const f = (((ph / (Math.PI * 2)) + (side > 0 ? 0 : 0.5)) % 1 + 1) % 1;
      const st = Math.min(0.2 * L, len * 0.5);
      if (f < 0.55) foot[0] += st * (0.5 - f / 0.55);
      else { const sw = (f - 0.55) / 0.45; foot[0] += -st * 0.5 + st * smooth(sw); foot[1] += Math.sin(sw * Math.PI) * Math.min(0.1 * L, legH * 0.4); }
    }
    if (sleep) foot = [hip[0] + 0.03 * L, Math.max(0.4, hip[1] - legH * 0.3), z];
    const reach = Math.max(1, Math.hypot(hip[0] - foot[0], hip[1] - foot[1]));
    const half = reach * 0.52;
    const knee = ik2(hip, foot, half, half, [1, 0.1, 0]);
    if (o.trousers !== false) b.ell(hip, lerp3(hip, knee, 0.8), rr * 0.5, rr * 0.55, Mat.Body, 3);
    b.cap(hip, knee, lr * 1.3, lr * 1.1, o.trousers !== false ? Mat.Body : Mat.Accent, 1.5);
    b.cap(knee, foot, lr * 1.1, lr * 0.8, Mat.Accent, 1.0);
    const fw = Math.max(0.05 * L, 1.5);
    for (const dz of [-0.7, 0, 0.7]) b.cap(foot, [foot[0] + fw, foot[1] - 0.1, z + dz * fw * 0.45], lr * 0.8, lr * 0.5, Mat.Accent, 0.3);
    b.cap(foot, [foot[0] - fw * 0.5, foot[1], z], lr * 0.7, lr * 0.45, Mat.Accent, 0.3);
  }
  // neck (an S for the long-necked) and head
  const turn = p.name === 'idle' && p.t > 0 ? Math.sin((Math.PI * p.t) / 2) : 0;
  const nl = o.neck * L;
  const N0: V3 = add(Bp, [-dir[0] * cr * 0.2, dir[1] * cr * 0.3 + 0.0, 0]);
  const s = o.s ?? 0;
  let H: V3 = [N0[0] + nl * (0.35 + 0.1 * dir[0]) , N0[1] + nl * (0.95 - 0.3 * (1 - o.tilt)) , 0];
  if (eat) H = [N0[0] + nl * 0.7 + 0.04 * L, Math.max(rr, N0[1] - nl * 0.6), 0];
  if (sleep) H = [N0[0] + nl * 0.1, N0[1] + nl * 0.2, cr * 0.7];
  const c1: V3 = [N0[0] - nl * 0.15 * s, N0[1] + nl * 0.4, 0], c2: V3 = [H[0] + nl * 0.15 * s, H[1] - nl * 0.3, 0];
  const pts: V3[] = [];
  for (let i = 0; i <= 8; i++) {
    const t = i / 8, u = 1 - t;
    pts.push([u * u * u * N0[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * H[0], u * u * u * N0[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * H[1], 0]);
  }
  const hr = o.head * L;
  const nr0 = o.neck > 0.15 ? Math.max(0.028 * L, 0.8) : cr * 0.75, nr1 = Math.max(hr * 0.5, 0.6);
  for (let i = 0; i < 8; i++) b.cap(pts[i], pts[i + 1], lerp(nr0, nr1, smooth(i / 8)), lerp(nr0, nr1, smooth((i + 1) / 8)), Mat.Body, 4);
  if (o.ruff) b.ell(add(N0, [0, nl * 0.1, 0]), add(N0, [nl * 0.2, nl * 0.4, 0]), cr * 1.0, cr * 0.9, Mat.Alt, 2);
  const yaw = (o.yaw ?? 0.45) + turn * 0.5 + (sleep ? 0.9 : 0);
  const fr = frame(H, yaw, eat ? -0.9 : sleep ? -0.7 : 0.0);
  const hp = fr.hp;
  const closed = sleep || (p.name === 'idle' && p.t < 0);
  b.ell(hp(-0.5 * hr, 0.05 * hr, 0), hp(0.55 * hr, 0.0, 0), 0.95 * hr, 0.9 * hr, o.bare ? Mat.Flesh : Mat.Body, 3);
  if (o.mask) b.ell(hp(0.2 * hr, 0.05 * hr, 0), hp(0.9 * hr, -0.1 * hr, 0), 0.9 * hr, 0.7 * hr, Mat.Dark, 1.2);
  if (o.disc) for (const z of [1, -1]) b.ball(hp(0.4 * hr, 0.0, z * 0.5 * hr), 0.75 * hr, Mat.Alt, 1.2);
  if (o.tufts) for (const z of [1, -1]) b.cap(hp(-0.2 * hr, 0.8 * hr, z * 0.5 * hr), hp(-0.45 * hr, 2.0 * hr, z * 0.7 * hr), 0.2 * hr + 0.3, 0.08 * hr + 0.2, Mat.Dark, 0.5);
  if (o.crest) for (let i = 0; i < 5; i++) b.cap(hp((-0.2 - i * 0.12) * hr, 0.8 * hr, (i - 2) * 0.18 * hr), hp((-0.5 - i * 0.2) * hr, (1.0 + o.crest + (i === 2 ? 0.4 : 0)) * hr, (i - 2) * 0.3 * hr), 0.1 * hr + 0.2, 0.05 * hr + 0.1, Mat.Accent, 0.3);
  if (o.casque) b.ell(hp(0.0, 0.8 * hr, 0), hp(0.7 * hr, 1.6 * hr, 0), 0.25 * hr, 0.5 * hr, Mat.Alt, 1.0);
  if (o.wattle) b.ell(hp(0.6 * hr, -0.4 * hr, 0), hp(0.9 * hr, -1.4 * hr, 0), 0.3 * hr, 0.3 * hr, Mat.Flesh, 1.0);
  const open = eat ? (Math.sin(p.t * 7) * 0.5 + 0.5) : 0;
  bill(b, hp, hr, o, open);
  const er = Math.max(0.17 * hr, 0.7);
  for (const z of [1, -1]) {
    const ez = o.disc ? 0.5 : 0.78;
    b.eye(hp(0.3 * hr, 0.22 * hr, z * ez * hr), er * (o.disc ? 1.4 : 1), fr.dv(0.3, 0.1, z * 0.9), closed);
  }
}

const mk = (o: BirdT) => (b: B, p: Pose, L: number): void => build(b, p, L, o);

/** penguin variants: a spec on top of the hero penguin (size, crest, bib) is done through the palette; here just the plain builder */
const T: Record<string, BirdT> = {
  // raptors and vultures
  'golden-eagle': { len: 0.42, cr: 0.15, rr: 0.12, tilt: 0.45, leg: 0.2, neck: 0.16, head: 0.115, bill: 'hook', tail: 'wedge', tl: 0.3, wing: 0.35, trousers: true, crest: 0 },
  'bald-eagle': { len: 0.42, cr: 0.15, rr: 0.12, tilt: 0.45, leg: 0.2, neck: 0.16, head: 0.115, bill: 'hook', bl: 1.2, tail: 'wedge', tl: 0.28, wing: 0.35, trousers: true },
  'harpy-eagle': { len: 0.42, cr: 0.16, rr: 0.13, tilt: 0.5, leg: 0.22, legR: 0.018, neck: 0.16, head: 0.12, bill: 'hook', tail: 'long', tl: 0.32, wing: 0.3, crest: 0.8, trousers: true },
  'african-fish-eagle': { len: 0.4, cr: 0.14, rr: 0.11, tilt: 0.5, leg: 0.2, neck: 0.16, head: 0.115, bill: 'hook', tail: 'short', tl: 0.18, wing: 0.3, trousers: true },
  'bearded-vulture': { len: 0.44, cr: 0.15, rr: 0.12, tilt: 0.4, leg: 0.18, neck: 0.12, head: 0.09, bill: 'hook', tail: 'wedge', tl: 0.35, wing: 0.4, trousers: true, mask: true },
  'cape-vulture': { len: 0.42, cr: 0.17, rr: 0.13, tilt: 0.4, leg: 0.18, neck: 0.16, head: 0.075, bill: 'hook', tail: 'short', tl: 0.18, wing: 0.3, bare: true, ruff: true },
  'andean-condor': { len: 0.44, cr: 0.17, rr: 0.13, tilt: 0.42, leg: 0.18, neck: 0.16, head: 0.08, bill: 'hook', tail: 'short', tl: 0.2, wing: 0.4, bare: true, ruff: true, wattle: true },
  'california-condor': { len: 0.44, cr: 0.17, rr: 0.13, tilt: 0.42, leg: 0.18, neck: 0.16, head: 0.075, bill: 'hook', tail: 'short', tl: 0.2, wing: 0.4, bare: true, ruff: true },
  // owls
  'snowy-owl': { len: 0.36, cr: 0.17, rr: 0.15, tilt: 0.9, leg: 0.12, neck: 0.02, head: 0.15, bill: 'short', bl: 0.5, tail: 'short', tl: 0.15, wing: 0.15, disc: true, trousers: true, yaw: 0.8 },
  'eurasian-eagle-owl': { len: 0.38, cr: 0.17, rr: 0.15, tilt: 0.85, leg: 0.14, neck: 0.02, head: 0.15, bill: 'short', bl: 0.5, tail: 'short', tl: 0.15, wing: 0.15, disc: true, tufts: true, trousers: true, yaw: 0.8 },
  'verreauxs-eagle-owl': { len: 0.38, cr: 0.17, rr: 0.15, tilt: 0.85, leg: 0.14, neck: 0.02, head: 0.15, bill: 'short', bl: 0.5, tail: 'short', tl: 0.15, wing: 0.15, disc: true, tufts: true, trousers: true, yaw: 0.8 },
  // parrots, toucan, hornbill
  'scarlet-macaw': { len: 0.34, cr: 0.11, rr: 0.09, tilt: 0.8, leg: 0.13, neck: 0.04, head: 0.11, bill: 'parrot', tail: 'long', tl: 0.55, wing: 0.2, mask: false, yaw: 0.8 },
  'hyacinth-macaw': { len: 0.36, cr: 0.12, rr: 0.1, tilt: 0.8, leg: 0.13, neck: 0.04, head: 0.115, bill: 'parrot', tail: 'long', tl: 0.55, wing: 0.2, yaw: 0.8 },
  'african-grey-parrot': { len: 0.32, cr: 0.12, rr: 0.1, tilt: 0.75, leg: 0.12, neck: 0.03, head: 0.115, bill: 'parrot', tail: 'short', tl: 0.2, wing: 0.15, yaw: 0.8 },
  'toco-toucan': { len: 0.32, cr: 0.11, rr: 0.1, tilt: 0.6, leg: 0.14, neck: 0.05, head: 0.09, bill: 'toucan', bl: 1.3, tail: 'long', tl: 0.25, wing: 0.1, yaw: 0.7 },
  'great-hornbill': { len: 0.36, cr: 0.12, rr: 0.11, tilt: 0.55, leg: 0.16, neck: 0.06, head: 0.095, bill: 'hornbill', bl: 1.3, casque: false, tail: 'long', tl: 0.3, wing: 0.2, yaw: 0.7 },
  // small birds
  'atlantic-puffin': { len: 0.3, cr: 0.12, rr: 0.1, tilt: 0.7, leg: 0.1, neck: 0.03, head: 0.11, bill: 'puffin', tail: 'short', tl: 0.1, wing: 0.1, mask: true, yaw: 0.7 },
  'lilac-breasted-roller': { len: 0.34, cr: 0.1, rr: 0.09, tilt: 0.5, leg: 0.12, neck: 0.04, head: 0.09, bill: 'short', bl: 1.2, tail: 'fan', tl: 0.3, wing: 0.2, bib: true },
  'hummingbird': { len: 0.3, cr: 0.09, rr: 0.07, tilt: 0.5, leg: 0.06, neck: 0.03, head: 0.08, bill: 'needle', bl: 1.0, tail: 'fan', tl: 0.18, wing: 0.15 },
  'bird-of-paradise': { len: 0.32, cr: 0.1, rr: 0.09, tilt: 0.45, leg: 0.12, neck: 0.05, head: 0.09, bill: 'short', bl: 1.0, tail: 'ribbons', tl: 0.55, wing: 0.15, bib: true, crest: 0.5 },
  'brown-kiwi': { len: 0.34, cr: 0.15, rr: 0.14, tilt: 0.2, leg: 0.1, neck: 0.05, head: 0.07, bill: 'kiwi', bl: 1.2, tail: 'none', wing: 0, yaw: 0.7, trousers: true },
  'indian-peafowl': { len: 0.34, cr: 0.1, rr: 0.1, tilt: 0.4, leg: 0.2, neck: 0.18, s: 0.8, head: 0.06, bill: 'short', bl: 0.9, tail: 'train', tl: 0.65, wing: 0.15, crest: 0.6 },
  // big flightless and ground birds
  'ostrich': { len: 0.36, cr: 0.14, rr: 0.15, tilt: 0.25, leg: 0.45, neck: 0.42, s: 0.8, head: 0.05, bill: 'short', bl: 1.0, tail: 'short', tl: 0.1, wing: 0.1, trousers: false, legR: 0.02, yaw: 0.6 },
  'emu': { len: 0.36, cr: 0.14, rr: 0.15, tilt: 0.25, leg: 0.36, neck: 0.3, s: 0.5, head: 0.05, bill: 'short', bl: 1.0, tail: 'none', wing: 0, trousers: false, legR: 0.02, yaw: 0.6 },
  'southern-cassowary': { len: 0.34, cr: 0.15, rr: 0.15, tilt: 0.3, leg: 0.3, neck: 0.25, s: 0.4, head: 0.06, bill: 'short', bl: 1.2, casque: true, wattle: true, bare: true, tail: 'none', wing: 0, trousers: false, legR: 0.024, yaw: 0.6 },
  'secretary-bird': { len: 0.3, cr: 0.09, rr: 0.08, tilt: 0.45, leg: 0.48, neck: 0.1, head: 0.06, bill: 'hook', bl: 0.8, tail: 'long', tl: 0.45, wing: 0.2, trousers: true, crest: 0.8, mask: true, legR: 0.014 },
  'southern-ground-hornbill': { len: 0.34, cr: 0.12, rr: 0.11, tilt: 0.4, leg: 0.3, neck: 0.1, head: 0.075, bill: 'hornbill', bl: 1.2, bare: true, tail: 'short', tl: 0.15, wing: 0.1, trousers: false, legR: 0.018, yaw: 0.7 },
  'dodo': { len: 0.34, cr: 0.18, rr: 0.17, tilt: 0.3, leg: 0.12, neck: 0.1, head: 0.09, bill: 'hook', bl: 1.5, tail: 'short', tl: 0.1, wing: 0.05, trousers: false, legR: 0.02, yaw: 0.7 },
  // waders
  'red-crowned-crane': { len: 0.3, cr: 0.09, rr: 0.09, tilt: 0.3, leg: 0.5, neck: 0.42, s: 0.8, head: 0.045, bill: 'straight', bl: 0.8, tail: 'short', tl: 0.1, wing: 0.1, legR: 0.012, trousers: false },
  'blue-crane': { len: 0.3, cr: 0.09, rr: 0.09, tilt: 0.3, leg: 0.5, neck: 0.38, s: 0.8, head: 0.05, bill: 'straight', bl: 0.8, tail: 'long', tl: 0.25, wing: 0.1, legR: 0.012, trousers: false },
  'white-stork': { len: 0.3, cr: 0.09, rr: 0.09, tilt: 0.3, leg: 0.5, neck: 0.34, s: 0.6, head: 0.045, bill: 'dagger', bl: 1.0, tail: 'short', tl: 0.1, wing: 0.1, legR: 0.012, trousers: false },
  'great-white-pelican': { len: 0.4, cr: 0.14, rr: 0.13, tilt: 0.15, leg: 0.15, neck: 0.26, s: 0.9, head: 0.06, bill: 'pouch', bl: 1.2, tail: 'short', tl: 0.1, wing: 0.1, legR: 0.016, trousers: false },
  'shoebill': { len: 0.3, cr: 0.11, rr: 0.1, tilt: 0.5, leg: 0.38, neck: 0.18, s: 0.3, head: 0.08, bill: 'shoebill', bl: 1.0, tail: 'short', tl: 0.1, wing: 0.1, legR: 0.016, trousers: false },
};
for (const [id, o] of Object.entries(T)) HERO_BIRDS[id] = mk(o);

// ---- penguins: the emperor's builder, scaled and with a few features per species ----
for (const id of ['adelie-penguin', 'gentoo-penguin', 'king-penguin', 'rockhopper-penguin', 'african-penguin']) HERO_BIRDS[id] = buildPenguin;
void sub;
