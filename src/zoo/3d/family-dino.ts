// Prehistoric reptiles: two-legged predators (a builder of their own), and the four-legged giants on the hero kit with dinosaur
// heads (sauropod, ceratopsian, armoured, duck-billed, dome-headed). Species are numbers.
import { B, type Pose } from './build';
import { frame, HERO, type Ctx, type HeroSpec, taper } from './hero';
import { HERO_BIRDS } from './hero-bird';
import { Mat, type V3 } from './model';
import { add, ik2, lerp, lerp3, mul, norm, omega, smooth, sub } from './vec';

// ---------------------------------------------------------------- theropods
interface Thero {
  /** body length, depth, leg length (hip to ground), arm length, tail length: shares of L */
  len: number; depth: number; leg: number; arm: number; tail: number;
  /** head length, depth, neck length */
  head: number; hd: number; neck: number;
  /** options */
  snout?: number; snoutW?: number; teeth?: number; sail?: number; feathers?: boolean; claw?: boolean; horns?: boolean; crest?: boolean; fingers?: number; stance?: number;
}

function theropod(b: B, p: Pose, Lpx: number, T: Thero): void {
  const L = Lpx;
  const walk = p.name === 'walk', eat = p.name === 'eat', sleep = p.name === 'sleep';
  const ph = p.t * omega(L) * 0.85;
  const breath = Math.sin(p.t * 2.2 + p.seed * 6) * 0.5 + 0.5;
  const bob = walk ? Math.abs(Math.sin(ph)) * 0.012 * L : 0;
  const legL = T.leg * L;
  const d = T.depth * L;
  const hipY = legL * 0.92 + bob - (sleep ? legL * 0.5 : 0);
  const P: V3 = [-0.02 * L, hipY, 0];
  const C: V3 = [P[0] + T.len * L, hipY + 0.05 * L, 0];
  // trunk: pelvis, belly, chest
  b.ell(add(P, [-0.05 * L, 0, 0]), lerp3(P, C, 0.5), d * 0.95, d, Mat.Body, 8);
  b.ell(lerp3(P, C, 0.35), add(C, [0.02 * L, 0.01 * L, 0]), d * (0.95 + breath * 0.01), d * 0.95, Mat.Body, 8);
  b.ell(add(lerp3(P, C, 0.15), [0, -d * 0.35, 0]), add(lerp3(P, C, 0.9), [0, -d * 0.4, 0]), d * 0.6, d * 0.7, Mat.Alt, 4);
  // the tail: long, tapering, a little S, counterbalancing the head
  const sway = Math.sin(p.t * 1.3 + p.seed * 4) * 0.03 * L + (walk ? Math.sin(ph) * 0.04 * L : 0);
  const tp: V3[] = [];
  const n = 8;
  for (let i = 0; i <= n; i++) { const t = i / n; tp.push([P[0] - 0.04 * L - t * T.tail * L, Math.max(1.0, hipY + d * 0.15 - t * t * hipY * 0.45 + 0), sway * Math.sin(t * 3)]); }
  taper(b, tp, d * 0.85, 0.5, Mat.Body, 3, 0.8);
  if (T.feathers) for (let i = 4; i <= n; i++) for (const z of [1, -1]) b.ell(tp[i], add(tp[i], [-0.03 * L, -0.015 * L, z * 0.03 * L]), 0.5 + 0.02 * L, 0.3, Mat.Accent, 0.4);
  // legs: big thigh, shin, a long foot with three toes and claws
  const duty = 0.6;
  for (const side of [1, -1]) {
    const z = side * d * 0.75 * (T.stance ?? 1);
    const hip: V3 = [P[0] + 0.03 * L, hipY - d * 0.3, z];
    const F: V3 = [hip[0] + 0.02 * L, 0.7, z];
    if (walk) {
      const f = (((ph / (Math.PI * 2)) + (side > 0 ? 0 : 0.5)) % 1 + 1) % 1;
      const st = legL * 0.8;
      if (f < duty) F[0] += st * (0.5 - f / duty);
      else { const sw = (f - duty) / (1 - duty); F[0] += -st * 0.5 + st * smooth(sw); F[1] += Math.sin(sw * Math.PI) * legL * 0.18; }
    }
    const ankle: V3 = [F[0] - 0.01 * L, F[1] + legL * 0.2, z];
    const l1 = legL * 0.55, l2 = legL * 0.5;
    const knee = ik2(hip, ankle, l1, l2, [1, 0.1, 0]);
    b.ell(add(hip, [0, d * 0.2, 0]), lerp3(hip, knee, 0.9), d * 0.55, d * 0.6, Mat.Body, 4);
    b.ball(knee, d * 0.3, Mat.Body, 1.5);
    b.cap(knee, ankle, d * 0.3, d * 0.2, Mat.Body, 2);
    b.ball(ankle, d * 0.2, Mat.Body, 1.2);
    const fl = legL * 0.35;
    for (const dz of [-0.55, 0, 0.55]) {
      const toe: V3 = [ankle[0] + fl, F[1] * 0.4 + 0.4, z + dz * d * 0.45];
      b.cap(ankle, toe, d * 0.17, d * 0.11, Mat.Body, 0.5);
      b.cap(toe, add(toe, [d * 0.25, -0.2, 0]), d * 0.08 + 0.15, 0.1, Mat.Bone, 0.1);
    }
    if (T.claw) b.cap(add(ankle, [fl * 0.4, -0.1, z * 0]), add(ankle, [fl * 0.9, legL * 0.2, 0]), d * 0.07 + 0.15, 0.1, Mat.Bone, 0.1);
  }
  // little arms with two or three claws (or longer ones for the raptor)
  for (const side of [1, -1]) {
    const sh: V3 = [C[0] - 0.01 * L, C[1] - d * 0.5, side * d * 0.85];
    const hand: V3 = [sh[0] + T.arm * L * 0.55, sh[1] - T.arm * L * 0.7, side * d * 0.95];
    const el: V3 = lerp3(sh, hand, 0.5);
    b.cap(sh, el, d * 0.2, d * 0.14, Mat.Body, 1.5);
    b.cap(el, hand, d * 0.14, d * 0.1, Mat.Body, 1.0);
    for (let i = 0; i < (T.fingers ?? 2); i++) b.cap(hand, add(hand, [d * 0.35, -d * 0.1, (i - 0.5) * d * 0.15]), d * 0.06 + 0.12, 0.1, Mat.Bone, 0.1);
    if (T.feathers) b.ell(sh, add(sh, [-T.arm * L * 0.9, -T.arm * L * 0.3, side * d * 0.4]), 0.8 + 0.01 * L, 0.5, Mat.Accent, 0.6);
  }
  // neck, head
  const turn = p.name === 'idle' && p.t > 0 ? Math.sin((Math.PI * p.t) / 2) : 0;
  const nl = T.neck * L;
  const u = T.head * L;
  const q = T.hd / T.head;
  // the neck is an S: it leaves the chest forward, rises steeply and arches forward under the head (it dips down to the ground to eat)
  const A: V3 = [C[0] - 0.005 * L, C[1] + d * 0.3, 0];
  const rel: V3[] = eat ? [[0, 0, 0], [0.35, 0.05, 0], [0.7, -0.2, 0], [1.0, -0.55, 0]]
    : sleep ? [[0, 0, 0], [0.3, 0.1, 0], [0.55, 0.15, 0], [0.8, 0.0, 0]]
    : [[0, 0, 0], [0.32, 0.2, 0], [0.5, 0.75, 0], [0.92, 1.02, 0]];
  const cp: V3[] = rel.map((r) => [A[0] + r[0] * nl * 1.15, A[1] + r[1] * nl * 1.15, r[2]]);
  const nk: V3[] = [];
  const NS = 10;
  for (let i = 0; i <= NS; i++) {
    // a cubic bezier through the four points
    const t = i / NS, w = 1 - t;
    const k0 = w * w * w, k1 = 3 * w * w * t, k2 = 3 * w * t * t, k3 = t * t * t;
    nk.push([k0 * cp[0][0] + k1 * cp[1][0] + k2 * cp[2][0] + k3 * cp[3][0], k0 * cp[0][1] + k1 * cp[1][1] + k2 * cp[2][1] + k3 * cp[3][1], 0]);
  }
  const hh = 0.38 * q * u;                                  // half height of the back of the skull
  const sw = Math.min(1.3, T.snoutW ?? 1);
  const Hc: V3 = nk[NS];
  for (let i = 0; i < NS; i++) {
    const r0 = lerp(d * 0.95, hh * 0.8, smooth(i / NS)), r1 = lerp(d * 0.95, hh * 0.8, smooth((i + 1) / NS));
    b.cap(nk[i], nk[i + 1], r0, r1, Mat.Body, 5);
  }
  const fr = frame(Hc, 0.55 + turn * 0.4, eat ? -0.45 : sleep ? -0.4 : -0.08);
  const hp = fr.hp;
  const sn = T.snout ?? 1;
  const tipX = (0.92 + 0.2 * sn) * u;
  // the skull: deep and wide at the back; the snout: a long, rounded box that runs to the nose
  b.ell(hp(0.02 * u, 0.04 * hh, 0), hp(0.52 * u, 0.02 * hh, 0), hh * 1.05 * sw, hh * 1.0, Mat.Body, 4);
  const sl = sn > 1.2 ? 0.62 : 1;
  b.ell(hp(0.38 * u, -0.05 * hh, 0), hp(tipX, -0.1 * hh, 0), hh * 0.78 * sw * sl, hh * 0.66 * (sn > 1.2 ? 0.8 : 1), Mat.Body, 2.5);
  b.ball(hp(tipX, -0.1 * hh, 0), hh * 0.5 * sw * sl, Mat.Body, 1.5);
  // the lower jaw (a pale chin) that opens when eating
  const jo = (eat ? (Math.sin(p.t * 6) * 0.5 + 0.5) : 0) * hh * 0.7;
  b.ell(hp(0.08 * u, -0.72 * hh - jo * 0.3, 0), hp(tipX - 0.04 * u, -0.78 * hh - jo, 0), hh * 0.6 * sw * sl, hh * 0.3, Mat.Alt, 2);
  // small teeth: a row along the upper lip, a few on the lower jaw
  const nt = T.teeth ?? 6;
  for (let i = 0; i < nt; i++) for (const z of [1, -1]) {
    const x = (0.32 + (i / Math.max(1, nt - 1)) * 0.62) * tipX;
    const zz = z * hh * (0.62 * sw * sl + 0.1);
    b.cap(hp(x, -0.42 * hh, zz), hp(x + 0.01 * u, -0.72 * hh - jo * 0.3, zz), hh * 0.07 + 0.2, 0.12, Mat.Bone, 0.1);
  }
  // the mouth line: a small smile that curls up at the back
  for (const z of [1, -1]) {
    b.cap(hp(tipX * 0.98, -0.4 * hh, z * hh * 0.3), hp(tipX * 0.6, -0.5 * hh, z * hh * 0.7 * sw * sl + 0.2), 0.03 * hh + 0.15, 0.03 * hh + 0.12, Mat.Dark, 0.1);
    b.cap(hp(tipX * 0.6, -0.5 * hh, z * hh * 0.7 * sw * sl + 0.2), hp(0.3 * u, -0.28 * hh, z * hh * 0.98 * sw), 0.03 * hh + 0.15, 0.03 * hh + 0.12, Mat.Dark, 0.1);
  }
  if (T.horns) for (const z of [1, -1]) b.cap(hp(0.35 * u, 0.9 * hh, z * 0.5 * hh), hp(0.42 * u, 1.9 * hh, z * 0.55 * hh), hh * 0.2 + 0.2, 0.15, Mat.Bone, 0.3);
  if (T.crest) b.ell(hp(0.2 * u, 1.0 * hh, 0), hp(0.8 * u, 1.0 * hh, 0), 0.15 * hh + 0.2, 0.5 * hh, Mat.Accent, 1.0);
  const er = Math.max(0.26 * hh, 0.9);
  const closed = sleep || (p.name === 'idle' && p.t < 0);
  for (const z of [1, -1]) {
    b.ell(hp(0.28 * u, 0.62 * hh, z * 0.72 * hh * sw), hp(0.55 * u, 0.58 * hh, z * 0.78 * hh * sw), hh * 0.3, hh * 0.22, Mat.Body, 1.2);   // the brow ridge
    b.eye(hp(0.4 * u, 0.4 * hh, z * 0.92 * hh * sw), er, fr.dv(0.4, 0.1, z * 0.9), closed);
    b.ball(hp(tipX * 0.96, 0.2 * hh, z * 0.28 * hh * sw * sl), 0.1 * hh + 0.2, Mat.Dark, 0.2);   // the nostrils
  }
  // the sail or back plates
  if (T.sail) for (let i = 0; i < 9; i++) {
    const t = i / 8, q = lerp3(add(P, [0.02 * L, d * 0.6, 0]), add(C, [-0.02 * L, d * 0.6, 0]), t);
    b.ell(q, add(q, [-0.01 * L, T.sail * L * Math.sin(t * Math.PI) + 0.5, 0]), 0.5, 0.5 + 0.01 * L, Mat.Accent, 0.4);
  }
}

const mkT = (t: Thero) => (b: B, p: Pose, L: number): void => theropod(b, p, L, t);
Object.assign(HERO_BIRDS, {
  'tyrannosaurus-rex': mkT({ len: 0.3, depth: 0.1, leg: 0.42, arm: 0.075, tail: 0.5, head: 0.27, hd: 0.14, neck: 0.17, teeth: 8, fingers: 2, stance: 0.9, snoutW: 1.35 }),
  'spinosaurus': mkT({ len: 0.34, depth: 0.085, leg: 0.36, arm: 0.12, tail: 0.5, head: 0.26, hd: 0.075, neck: 0.15, teeth: 8, snout: 1.6, sail: 0.18, fingers: 3 }),
  'velociraptor': mkT({ len: 0.3, depth: 0.065, leg: 0.28, arm: 0.1, tail: 0.5, head: 0.16, hd: 0.045, neck: 0.1, teeth: 6, feathers: true, claw: true, fingers: 3, snout: 1.1 }),
  'compsognathus': mkT({ len: 0.26, depth: 0.05, leg: 0.28, arm: 0.1, tail: 0.5, head: 0.14, hd: 0.04, neck: 0.14, teeth: 5, fingers: 3, snout: 1.1 }),
});

// ---------------------------------------------------------------- the four-legged ones
export interface DinoHead { kind: 'sauro' | 'cera' | 'stego' | 'ankylo' | 'duck' | 'dome'; horns?: number; frill?: number; crest?: number; plates?: boolean; club?: boolean }

function dinoHead(c: Ctx, o: DinoHead): void {
  const { b, fr, hr } = c;
  const hp = fr.hp;
  const jo = c.jaw * hr * 0.4;
  const er = Math.max(0.12 * hr, 0.8);
  const eye = (x: number, y: number, z: number): void => { for (const s of [1, -1]) b.eye(hp(x * hr, y * hr, s * z * hr), er, fr.dv(0.4, 0.1, s * 0.9), c.closed); };
  switch (o.kind) {
    case 'sauro': {
      b.ell(hp(-0.4 * hr, 0, 0), hp(0.6 * hr, 0, 0), 0.8 * hr, 0.75 * hr, Mat.Body, 4);
      b.ell(hp(0.3 * hr, -0.1 * hr, 0), hp(1.6 * hr, -0.4 * hr, 0), 0.6 * hr, 0.5 * hr, Mat.Body, 2.5);
      b.ell(hp(0.2 * hr, -0.5 * hr - jo * 0.3, 0), hp(1.4 * hr, -0.65 * hr - jo, 0), 0.4 * hr, 0.22 * hr, Mat.Alt, 2);
      for (const s of [1, -1]) b.ball(hp(0.8 * hr, 0.55 * hr, s * 0.3 * hr), 0.12 * hr + 0.2, Mat.Dark, 0.3);
      eye(0.2, 0.3, 0.7);
      break;
    }
    case 'cera': {
      b.ell(hp(-0.5 * hr, 0.05 * hr, 0), hp(0.7 * hr, 0, 0), 0.95 * hr, 0.9 * hr, Mat.Body, 4);
      b.ell(hp(0.6 * hr, -0.05 * hr, 0), hp(1.5 * hr, -0.3 * hr, 0), 0.5 * hr, 0.6 * hr, Mat.Body, 2.5);   // the beak
      b.cap(hp(1.3 * hr, -0.1 * hr, 0), hp(1.8 * hr, -0.5 * hr, 0), 0.3 * hr, 0.1 * hr + 0.1, Mat.Bone, 0.3);
      b.ell(hp(0.3 * hr, -0.5 * hr - jo * 0.3, 0), hp(1.4 * hr, -0.65 * hr - jo, 0), 0.4 * hr, 0.25 * hr, Mat.Alt, 2);
      const fr2 = o.frill ?? 1;
      // the neck frill: a big bony fan behind the skull with a dark rim and bumps
      b.ell(hp(-0.4 * hr, 0.5 * hr, 0), hp(-1.0 * hr, 2.2 * hr * fr2, 0), 1.3 * hr, 0.2 * hr, Mat.Accent, 1.2);
      for (let i = 0; i < 9; i++) { const a = -0.3 + i * 0.4; b.ball(hp((-1.0 - 0.1 * Math.cos(a)) * hr, (0.9 + 1.5 * fr2 * Math.cos(a * 0.7)) * hr, Math.sin(a) * 1.3 * hr), 0.14 * hr + 0.25, Mat.Bone, 0.2); }
      const hz = o.horns ?? 1;
      for (const s of [1, -1]) b.cap(hp(0.5 * hr, 0.7 * hr, s * 0.5 * hr), hp(1.2 * hr, (0.7 + 2.0 * hz) * hr, s * 0.7 * hr), 0.28 * hr, 0.05 * hr + 0.1, Mat.Bone, 0.4);
      b.cap(hp(1.3 * hr, 0.25 * hr, 0), hp(1.5 * hr, (0.25 + 1.0 * hz) * hr, 0), 0.25 * hr, 0.05 * hr + 0.1, Mat.Bone, 0.3);
      eye(0.5, 0.35, 0.8);
      break;
    }
    case 'stego': {
      b.ell(hp(-0.4 * hr, 0, 0), hp(0.6 * hr, 0, 0), 0.7 * hr, 0.65 * hr, Mat.Body, 4);
      b.ell(hp(0.4 * hr, -0.1 * hr, 0), hp(1.8 * hr, -0.45 * hr, 0), 0.45 * hr, 0.4 * hr, Mat.Body, 2.5);
      b.cap(hp(1.5 * hr, -0.3 * hr, 0), hp(2.0 * hr, -0.55 * hr, 0), 0.25 * hr, 0.1 * hr, Mat.Bone, 0.3);
      b.ell(hp(0.2 * hr, -0.4 * hr - jo * 0.3, 0), hp(1.6 * hr, -0.6 * hr - jo, 0), 0.3 * hr, 0.2 * hr, Mat.Alt, 2);
      eye(0.2, 0.25, 0.62);
      break;
    }
    case 'ankylo': {
      b.ell(hp(-0.4 * hr, 0, 0), hp(0.8 * hr, 0, 0), 1.1 * hr, 0.7 * hr, Mat.Body, 3);
      b.ell(hp(0.6 * hr, -0.1 * hr, 0), hp(1.7 * hr, -0.3 * hr, 0), 0.8 * hr, 0.5 * hr, Mat.Body, 2.5);
      for (const s of [1, -1]) { b.cap(hp(-0.3 * hr, 0.3 * hr, s * 1.0 * hr), hp(-0.9 * hr, 0.1 * hr, s * 1.6 * hr), 0.3 * hr, 0.08 * hr, Mat.Bone, 0.3); b.cap(hp(0.2 * hr, 0.55 * hr, s * 0.7 * hr), hp(0.4 * hr, 1.0 * hr, s * 0.9 * hr), 0.2 * hr, 0.06 * hr, Mat.Bone, 0.3); }
      b.ell(hp(0.3 * hr, -0.5 * hr - jo * 0.3, 0), hp(1.5 * hr, -0.6 * hr - jo, 0), 0.55 * hr, 0.22 * hr, Mat.Alt, 2);
      eye(0.2, 0.3, 0.9);
      break;
    }
    case 'duck': {
      b.ell(hp(-0.5 * hr, 0.05 * hr, 0), hp(0.5 * hr, 0, 0), 0.85 * hr, 0.8 * hr, Mat.Body, 4);
      b.ell(hp(0.4 * hr, -0.1 * hr, 0), hp(2.1 * hr, -0.4 * hr, 0), 0.6 * hr, 0.35 * hr, Mat.Body, 2.5);   // the flat duck bill
      b.ell(hp(1.6 * hr, -0.35 * hr, 0), hp(2.3 * hr, -0.5 * hr, 0), 0.75 * hr, 0.25 * hr, Mat.Body, 1.5);
      b.ell(hp(0.2 * hr, -0.45 * hr - jo * 0.3, 0), hp(2.0 * hr, -0.6 * hr - jo, 0), 0.4 * hr, 0.2 * hr, Mat.Alt, 2);
      if (o.crest) taper(b, [hp(0.2 * hr, 0.7 * hr, 0), hp(-0.6 * hr, 1.8 * hr * o.crest, 0), hp(-1.8 * hr, 2.2 * hr * o.crest, 0), hp(-2.6 * hr, 1.2 * hr * o.crest, 0)], 0.35 * hr, 0.18 * hr, Mat.Accent, 0.8);
      eye(0.3, 0.3, 0.75);
      break;
    }
    case 'dome': {
      b.ell(hp(-0.5 * hr, 0.05 * hr, 0), hp(0.6 * hr, 0, 0), 0.9 * hr, 0.85 * hr, Mat.Body, 4);
      b.ball(hp(0.0, 0.7 * hr, 0), 0.75 * hr, Mat.Alt, 1.5);   // the thick bony dome
      for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; b.ball(hp(-0.5 * hr + Math.cos(a) * 0.1 * hr, (0.2 + 0.2 * Math.sin(a)) * hr, Math.sin(a) * 0.9 * hr), 0.15 * hr + 0.25, Mat.Bone, 0.2); }
      b.ell(hp(0.5 * hr, -0.1 * hr, 0), hp(1.5 * hr, -0.35 * hr, 0), 0.5 * hr, 0.4 * hr, Mat.Body, 2.5);
      b.ell(hp(0.3 * hr, -0.5 * hr - jo * 0.3, 0), hp(1.4 * hr, -0.6 * hr - jo, 0), 0.35 * hr, 0.2 * hr, Mat.Alt, 2);
      eye(0.4, 0.3, 0.8);
      break;
    }
  }
}

const quad = (o: Partial<HeroSpec> & Pick<HeroSpec, 'len' | 'cr' | 'rr' | 'hipY' | 'legR' | 'neck' | 'neckAng' | 'head'>, dh: DinoHead, body?: (c: Ctx) => void): HeroSpec => ({
  wid: 0.85, tuck: 0, hipYR: o.hipY, leg: 'elephant', pastern: 0.03, hind: 0.0, neckR0: o.cr * 0.7, neckR1: o.head * 0.7, neckRise: 0,
  tail: { len: 0.5, r0: o.rr * 0.6, r1: 0.01, n: 8, droop: 0.7 }, yaw0: 0.55,
  ...o, stance: o.stance ?? o.legR * 1.6, headFn: (c) => dinoHead(c, dh), bodyFn: body,
});

const plates = (n: number, h: number) => (c: Ctx): void => {
  const { b, C, R, cr } = c;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), q = lerp3([C[0], C[1] + cr * 0.9, 0], [R[0], R[1] + cr * 0.85, 0], t);
    const s = Math.sin(t * Math.PI * 0.9 + 0.15) * h * c.L;
    for (const z of [0.12, -0.12]) b.ell(add(q, [0, 0, z * c.L * 0.3]), add(q, [-0.01 * c.L, s + 1, z * c.L * 0.3]), 0.4 + 0.01 * c.L, 0.9 + 0.03 * c.L * (t < 0.5 ? 1 : 0.7), Mat.Accent, 0.6);
  }
  // the tail spikes
  const e: V3 = [R[0] - c.rr * 1.6, R[1], 0];
  for (const z of [1, -1]) b.cap(e, add(e, [-0.12 * c.L, 0.06 * c.L, z * 0.04 * c.L]), 0.8, 0.12, Mat.Bone, 0.3);
};
const studs = (c: Ctx): void => {
  const { b, C, R, cr, rr } = c;
  for (let i = 0; i < 12; i++) for (const z of [-1, 1]) {
    const t = i / 11, q = lerp3([C[0], C[1] + cr * 0.75, 0], [R[0], R[1] + rr * 0.75, 0], t);
    b.ball(add(q, [0, 0, z * cr * 0.55]), 1.0 + 0.02 * c.L, Mat.Bone, 0.4);
    b.ball(add(q, [0, 0, 0]), 0.9 + 0.016 * c.L, Mat.Bone, 0.4);
  }
  const e: V3 = [R[0] - rr - 0.26 * c.L, R[1] * 0.75, 0];
  b.ball(e, 0.085 * c.L, Mat.Bone, 1.0);   // the tail club
};

HERO['brachiosaurus'] = quad({ len: 0.34, cr: 0.12, rr: 0.13, hipY: 0.42, hipYR: 0.36, legR: 0.05, stance: 0.07, neck: 0.55, neckAng: 62, head: 0.055, neckR0: 0.075, neckR1: 0.025, tail: { len: 0.5, r0: 0.07, r1: 0.008, n: 8, droop: 0.6 } }, { kind: 'sauro' });
HERO['diplodocus'] = quad({ len: 0.38, cr: 0.11, rr: 0.12, hipY: 0.34, hipYR: 0.34, legR: 0.045, stance: 0.065, neck: 0.55, neckAng: 24, head: 0.05, neckR0: 0.07, neckR1: 0.02, tail: { len: 0.75, r0: 0.07, r1: 0.006, n: 9, droop: 0.5 } }, { kind: 'sauro' });
HERO['triceratops'] = quad({ len: 0.36, cr: 0.15, rr: 0.15, hipY: 0.3, hipYR: 0.29, legR: 0.058, stance: 0.09, neck: 0.1, neckAng: -12, head: 0.12, neckR0: 0.13, neckR1: 0.12, tail: { len: 0.26, r0: 0.06, r1: 0.01, n: 5, droop: 0.6 }, leg: 'rhino' }, { kind: 'cera', horns: 1, frill: 1 });
HERO['stegosaurus'] = quad({ len: 0.4, cr: 0.12, rr: 0.15, hipY: 0.3, hipYR: 0.38, legR: 0.05, stance: 0.08, neck: 0.1, neckAng: -25, head: 0.08, neckR0: 0.08, neckR1: 0.06, tail: { len: 0.38, r0: 0.065, r1: 0.012, n: 6, droop: 0.4 }, leg: 'rhino' }, { kind: 'stego' }, plates(7, 0.15));
HERO['ankylosaurus'] = quad({ len: 0.38, cr: 0.13, rr: 0.15, hipY: 0.22, hipYR: 0.22, legR: 0.05, stance: 0.09, neck: 0.06, neckAng: -8, head: 0.09, neckR0: 0.1, neckR1: 0.08, tail: { len: 0.36, r0: 0.07, r1: 0.03, n: 6, droop: 0.5 }, leg: 'rhino', wid: 1.2 }, { kind: 'ankylo' }, studs);
HERO['parasaurolophus'] = quad({ len: 0.36, cr: 0.1, rr: 0.12, hipY: 0.38, hipYR: 0.4, legR: 0.04, stance: 0.06, neck: 0.2, neckAng: 35, head: 0.07, neckR0: 0.07, neckR1: 0.045, tail: { len: 0.5, r0: 0.065, r1: 0.01, n: 7, droop: 0.6 }, leg: 'rhino' }, { kind: 'duck', crest: 1.0 });
HERO['pachycephalosaurus'] = quad({ len: 0.32, cr: 0.1, rr: 0.12, hipY: 0.38, hipYR: 0.4, legR: 0.04, stance: 0.06, neck: 0.14, neckAng: 25, head: 0.07, neckR0: 0.065, neckR1: 0.05, tail: { len: 0.5, r0: 0.06, r1: 0.01, n: 7, droop: 0.6 }, leg: 'rhino' }, { kind: 'dome' });
void mul; void norm; void sub;

// ---------------------------------------------------------------- pterosaurs: wings spread sideways, long bill, crest
function ptero(b: B, p: Pose, L: number, o: { span: number; crest: number; bill: number }): void {
  const sleep = p.name === 'sleep', walk = p.name === 'walk';
  const flap = walk ? Math.sin(p.t * 6) * 0.35 : Math.sin(p.t * 1.2 + p.seed * 5) * 0.06;
  const fold = sleep ? 0.55 : 1;
  const y0 = L * 0.38;
  const P: V3 = [-0.05 * L, y0, 0], C: V3 = [0.1 * L, y0 + 0.02 * L, 0];
  b.ell(P, C, L * 0.07, L * 0.07, Mat.Body, 5);
  b.ell(add(P, [0, -L * 0.03, 0]), add(C, [0, -L * 0.03, 0]), L * 0.05, L * 0.05, Mat.Alt, 3);
  // legs: thin, standing
  for (const z of [1, -1]) { const h: V3 = [P[0], y0 - L * 0.03, z * L * 0.03]; const f: V3 = [P[0] + L * 0.03, 0.6, z * L * 0.04]; b.cap(h, f, L * 0.025 + 0.2, 0.35, Mat.Dark, 1.5); b.cap(f, add(f, [L * 0.04, 0, 0]), 0.3, 0.2, Mat.Dark, 0.5); }
  // neck, head, bill, crest
  const N: V3 = [C[0] + L * 0.03, C[1] + L * 0.02, 0], H: V3 = [C[0] + L * 0.14, C[1] + L * 0.16, 0];
  b.cap(N, H, L * 0.04, L * 0.03, Mat.Body, 4);
  const fr = frame(H, 0.85, 0.0), hp = fr.hp, hr = L * 0.045;
  b.ell(hp(-hr * 0.6, 0, 0), hp(hr * 1.2, 0, 0), hr * 0.8, hr * 0.8, Mat.Body, 3);
  b.cap(hp(hr, 0, 0), hp(hr * (1 + o.bill * 3.4), -hr * 0.25, 0), hr * 0.42, hr * 0.12, Mat.Alt, 1.5);
  b.cap(hp(hr, -hr * 0.3, 0), hp(hr * (1 + o.bill * 3.0), -hr * 0.55, 0), hr * 0.3, hr * 0.1, Mat.Alt, 1.0);
  b.cap(hp(-hr * 0.3, hr * 0.5, 0), hp(-hr * (1 + 2.5 * o.crest), hr * (0.6 + 1.3 * o.crest), 0), hr * 0.3, hr * 0.06, Mat.Accent, 0.8);
  for (const z of [1, -1]) b.eye(hp(hr * 0.4, hr * 0.25, z * hr * 0.7), Math.max(hr * 0.25, 0.7), fr.dv(0.4, 0.1, z * 0.9), sleep);
  // wings: arm, wrist, one long finger; membrane in sections
  const S = L * o.span * fold;
  for (const z of [1, -1]) {
    const sh: V3 = [C[0] - L * 0.02, y0 + L * 0.04, z * L * 0.05];
    const wr: V3 = [sh[0] + L * 0.02, sh[1] + S * 0.07 * (1 + flap * 2), z * S * 0.5];
    const tip: V3 = [sh[0] - S * 0.3, wr[1] + S * 0.04 * (1 + flap * 2), z * S * 1.05];
    b.cap(sh, wr, L * 0.028, L * 0.018, Mat.Body, 2);
    b.cap(wr, tip, L * 0.015, L * 0.006, Mat.Dark, 1);
    const tail: V3 = [P[0] - L * 0.04, y0 - L * 0.01, z * L * 0.02];
    for (let i = 0; i < 5; i++) {
      const t0 = i / 5, t1 = (i + 1) / 5;
      const a = lerp3(wr, tip, t0), c = lerp3(wr, tip, t1);
      const a2 = lerp3(tail, [tail[0] - S * 0.02, tail[1] + 1, z * S * 0.95], t0), c2 = lerp3(tail, [tail[0] - S * 0.02, tail[1] + 1, z * S * 0.95], t1);
      const m0 = lerp3(a, a2, 0.5), m1 = lerp3(c, c2, 0.5);
      b.ell(m0, m1, Math.max(0.8, Math.abs(a[0] - a2[0]) * 0.5), 0.5, Mat.Body2, 1.2);
    }
    b.ell(lerp3(sh, wr, 0.2), lerp3(tail, [tail[0], tail[1], z * S * 0.5], 0.9), L * 0.1, 0.5, Mat.Body2, 1.2);
  }
}
Object.assign(HERO_BIRDS, {
  pteranodon: (b: B, p: Pose, L: number) => ptero(b, p, L, { span: 0.62, crest: 1.0, bill: 1.0 }),
  quetzalcoatlus: (b: B, p: Pose, L: number) => ptero(b, p, L, { span: 0.7, crest: 0.4, bill: 1.5 }),
});
