// The four-footed dinosaurs, built from the skeleton out: a deep barrel on straight pillar legs with broad padded feet and little
// nails, a neck that leaves the shoulders in a proper curve, a tail that tapers, and for each family its own head and armour:
// the sauropods' small heads on long necks, the triceratops' beak, frill and three horns, the stegosaurus' plates and tail spikes,
// the ankylosaur's studded shield and tail club, the duck-bill's flat bill and hollow crest, the dome-head's bony dome and spikes.
import { type B, type Pose } from './build';
import { frame } from './hero';
import { Mat, type V3 } from './model';
import { SHOW, spline } from './showcase';
import { add, ik2, lerp, omega } from './vec';

type Kind = 'sauro' | 'cera' | 'stego' | 'anky' | 'hadro' | 'pachy';
interface DinoO {
  kind: Kind;
  len: number; h: number; w: number;        // body half length, half height, half width (shares of L)
  leg: number; legT: number; hindUp: number; // leg height share, leg thickness, extra rise of the hips
  neck: number; neckUp: number; neckT: number; head: number;
  tail: number; tailT: number;
}

export function dinoq(o: DinoO): (b: B, p: Pose, L: number) => void {
  return (b, p, L) => {
    const walk = p.name === 'walk', eat = p.name === 'eat', sleep = p.name === 'sleep';
    const closed = sleep || (p.name === 'idle' && p.t < 0);
    const ph = p.t * omega(L) * 0.7;
    const turn = p.name === 'idle' && p.t > 0 ? Math.sin((Math.PI * p.t) / 2) : 0;
    const rx = o.len * L, ry = o.h * L, rz = o.w * L;
    const legH = o.leg * L * (sleep ? 0.45 : 1);
    const cy = legH + ry * 0.75 + (walk ? Math.abs(Math.sin(ph)) * L * 0.006 : 0);
    const P: V3 = [-rx * 0.8, cy + o.hindUp * L, 0], C: V3 = [rx * 0.7, cy - o.hindUp * L * 0.1, 0];
    // barrel, deeper in the middle, lighter belly
    b.ell(P, C, rz, ry, Mat.Body, ry * 0.4);
    b.ell([lerp(P[0], C[0], 0.15), P[1] - ry * 0.5, 0], [lerp(P[0], C[0], 0.9), C[1] - ry * 0.55, 0], rz * 0.85, ry * 0.5, Mat.Alt, ry * 0.4);
    b.ball([P[0] - rx * 0.1, P[1] + ry * 0.05, 0], ry * 1.0, Mat.Body, ry * 0.4);   // the haunch
    // legs
    for (const [fx, z, fore] of [[0.55, 1, 1], [0.55, -1, 1], [-0.72, 1, 0], [-0.72, -1, 0]] as [number, number, number][]) {
      const q = ph + (fore ? 0 : Math.PI) + (z > 0 ? 0 : Math.PI);
      const sw = walk ? Math.sin(q) : 0, lift = walk ? Math.max(0, Math.cos(q)) * L * 0.035 : 0;
      const hip: V3 = [P[0] + (C[0] - P[0]) * (fx + 0.8) / 1.5 * 0.9 + (fore ? 0 : 0), lerp(P[1], C[1], (fx + 0.8) / 1.5) - ry * 0.25, z * rz * 0.72];
      const foot: V3 = [hip[0] + sw * L * 0.07, 0.5 + lift, z * rz * 0.8];
      const t = o.legT * L * (fore ? 0.85 : 1.1);
      const knee = ik2(hip, [foot[0], foot[1] + 0.2, foot[2]], Math.hypot(hip[0] - foot[0], hip[1] - foot[1]) * 0.53, Math.hypot(hip[0] - foot[0], hip[1] - foot[1]) * 0.53, [fore ? -0.6 : 0.8, 0, 0]);
      b.cap(hip, knee, t * 1.1, t * 0.85, Mat.Body, t * 0.3);
      b.cap(knee, foot, t * 0.85, t * 0.75, Mat.Body, t * 0.3);
      b.ell([foot[0] - t * 0.3, foot[1] + 0.6 + lift * 0.2, foot[2]], [foot[0] + t * 1.1, foot[1] + 0.3 + lift * 0.2, foot[2]], t * 0.85, t * 0.4, Mat.Body, t * 0.2);   // the padded foot
      for (let i = -1; i <= 1; i++) b.ball([foot[0] + t * 1.2, foot[1] + 0.5 + lift * 0.2, foot[2] + i * t * 0.5], Math.max(0.35, t * 0.17), Mat.Bone, 0.05);
    }
    // tail
    const tl = o.tail * L, sway = Math.sin(p.seed * 5) * 0.15 + (walk ? Math.sin(ph) * 0.18 : 0);
    const tp: V3[] = [[P[0] - rx * 0.05, P[1] + ry * 0.1, 0]];
    for (let i = 1; i <= 6; i++) { const t = i / 6; tp.push([P[0] - tl * t, Math.max(L * 0.05, P[1] + ry * 0.1 - tl * 0.18 * t * t + (o.kind === 'stego' || o.kind === 'anky' ? 0 : tl * 0.05 * t)), sway * tl * t * t]); }
    const tr = o.tailT * L;
    for (let i = 0; i < 6; i++) b.cap(tp[i], tp[i + 1], lerp(tr, tr * 0.12, i / 6), lerp(tr, tr * 0.12, (i + 1) / 6), Mat.Body, tr * 0.3);
    const te = tp[6];
    // neck and head
    const nl = o.neck * L;
    const nk: V3[] = [[C[0] - rx * 0.1, C[1] + ry * 0.3, 0], [C[0] + rx * 0.15 + nl * 0.2, C[1] + ry * 0.4 + nl * o.neckUp * 0.4, 0], [C[0] + rx * 0.2 + nl * 0.6, C[1] + ry * 0.3 + nl * o.neckUp * 0.8, 0], [C[0] + rx * 0.2 + nl, C[1] + ry * 0.2 + nl * o.neckUp - (eat ? L * 0.2 + nl * 0.4 : 0) - (sleep ? L * 0.05 : 0), 0]];
    const ns = spline(nk, 4);
    const nt = o.neckT * L;
    for (let i = 0; i < ns.length - 1; i++) b.cap(ns[i], ns[i + 1], lerp(nt, nt * 0.45, i / ns.length), lerp(nt, nt * 0.45, (i + 1) / ns.length), Mat.Body, nt * 0.3);
    const Hc = ns[ns.length - 1];
    const hr = o.head * L;
    const sauro = o.kind === 'sauro';
    const fr = frame(Hc, turn * 0.5, (eat ? -0.5 : sauro ? -0.15 : -0.2) - (sleep ? 0.3 : 0));
    const hp = fr.hp;
    const jo = eat ? (Math.sin(p.t * 6) * 0.5 + 0.5) * hr * 0.2 : 0;
    const eye = (x: number, y: number, z: number, r: number): void => { b.eye(hp(x, y, z), Math.max(r, 0.8), fr.dv(0.4, 0.1, Math.sign(z) * 0.8), closed); };
    if (sauro) {
      b.ell(hp(-hr * 0.6, 0, 0), hp(hr * 0.5, -hr * 0.05, 0), hr * 0.5, hr * 0.5, Mat.Body, hr * 0.25);
      b.ell(hp(hr * 0.2, -hr * 0.05, 0), hp(hr * 1.2, -hr * 0.25, 0), hr * 0.42, hr * 0.38, Mat.Body, hr * 0.2);
      b.ell(hp(hr * 0.2, -hr * 0.4 - jo * 0.3, 0), hp(hr * 1.1, -hr * 0.42 - jo, 0), hr * 0.34, hr * 0.12, Mat.Alt, hr * 0.1);
      b.ball(hp(hr * 1.2, -hr * 0.1, 0), hr * 0.27, Mat.Body, hr * 0.1);
      for (const z of [1, -1]) { b.ball(hp(hr * 1.1, hr * 0.15, z * hr * 0.2), hr * 0.07 + 0.2, Mat.Dark, 0.05); eye(-hr * 0.0, hr * 0.28, z * hr * 0.42, hr * 0.16); }
    } else if (o.kind === 'cera') {
      b.ell(hp(-hr * 0.9, 0, 0), hp(hr * 0.5, -hr * 0.1, 0), hr * 0.75, hr * 0.8, Mat.Body, hr * 0.3);
      b.ell(hp(hr * 0.1, -hr * 0.1, 0), hp(hr * 1.1, -hr * 0.3, 0), hr * 0.5, hr * 0.5, Mat.Body, hr * 0.2);
      b.cap(hp(hr * 0.9, -hr * 0.05, 0), hp(hr * 1.5, -hr * 0.3 - jo * 0.3, 0), hr * 0.25, hr * 0.08, Mat.Bone, hr * 0.1);   // the beak
      b.cap(hp(hr * 0.9, -hr * 0.55 - jo * 0.4, 0), hp(hr * 1.35, -hr * 0.55 - jo, 0), hr * 0.18, hr * 0.06, Mat.Bone, hr * 0.05);
      // the frill: a broad shield behind the skull, with a rim of bony knobs
      b.ell(hp(-hr * 0.7, hr * 0.3, 0), hp(-hr * 1.5, hr * 1.9, 0), hr * 1.45, hr * 0.14, Mat.Accent, hr * 0.15);
      b.ell(hp(-hr * 0.7, -hr * 0.1, 0), hp(-hr * 1.3, hr * 1.5, 0), hr * 1.3, hr * 0.2, Mat.Body, hr * 0.15);
      for (let i = 0; i < 9; i++) { const a = -1.3 + i * 0.325; b.ball(hp(-hr * 1.4 - Math.cos(a) * hr * 0.05, hr * (0.9 + 1.0 * Math.cos(a * 0.9)), Math.sin(a) * hr * 1.4), hr * 0.1 + 0.2, Mat.Bone, 0.05); }
      for (const z of [1, -1]) {
        b.cap(hp(hr * 0.2, hr * 0.5, z * hr * 0.45), hp(hr * 0.75, hr * 1.55, z * hr * 0.4), hr * 0.17, hr * 0.03, Mat.Bone, hr * 0.05);   // the brow horns
        eye(hr * 0.25, hr * 0.25, z * hr * 0.62, hr * 0.12);
      }
      b.cap(hp(hr * 1.0, hr * 0.15, 0), hp(hr * 1.3, hr * 0.6, 0), hr * 0.15, hr * 0.03, Mat.Bone, hr * 0.05);   // the nose horn
    } else if (o.kind === 'stego') {
      b.ell(hp(-hr * 0.7, 0, 0), hp(hr * 0.5, -hr * 0.05, 0), hr * 0.5, hr * 0.45, Mat.Body, hr * 0.2);
      b.ell(hp(hr * 0.2, -hr * 0.05, 0), hp(hr * 1.4, -hr * 0.3, 0), hr * 0.32, hr * 0.28, Mat.Body, hr * 0.15);
      b.cap(hp(hr * 1.2, -hr * 0.25, 0), hp(hr * 1.6, -hr * 0.4, 0), hr * 0.16, hr * 0.05, Mat.Bone, hr * 0.05);
      for (const z of [1, -1]) eye(hr * 0.15, hr * 0.15, z * hr * 0.42, hr * 0.14);
      // the plates: two staggered rows of leaf-shaped plates along the back
      for (let i = 0; i < 9; i++) {
        const t = i / 8, big = 0.45 + Math.sin(t * Math.PI) * 0.8;
        for (const z of [1, -1]) {
          const x = lerp(C[0] - rx * 0.1, P[0] - rx * 0.3, t), y = lerp(C[1] + ry * 0.6, P[1] + ry * 0.5, Math.sin(t * Math.PI * 0.5) * 0.6 + t * 0.3) + (i % 2 ? 0 : 0);
          b.ell([x, y - ry * 0.1, z * rz * 0.28 * (i % 2 ? 1 : -0.3)], [x - ry * 0.35, y + ry * big * 1.3, z * rz * 0.28 * (i % 2 ? 1 : -0.3)], ry * 0.14, ry * 0.09, Mat.Accent, ry * 0.05);
        }
      }
      for (const z of [1, -1]) { b.cap(add(te, [tl * 0.3, tr * 0.3, z * tr * 0.4]), add(te, [-tl * 0.08, tr * 2.2 + L * 0.04, z * tr * 1.3]), tr * 0.22, 0.12, Mat.Bone, 0.05); b.cap(add(te, [tl * 0.5, tr * 0.3, z * tr * 0.3]), add(te, [tl * 0.12, tr * 1.6 + L * 0.04, z * tr * 0.9]), tr * 0.2, 0.12, Mat.Bone, 0.05); }
    } else if (o.kind === 'anky') {
      b.ell(hp(-hr * 0.7, 0, 0), hp(hr * 0.6, -hr * 0.05, 0), hr * 0.8, hr * 0.5, Mat.Body, hr * 0.2);
      b.ell(hp(hr * 0.2, -hr * 0.05, 0), hp(hr * 1.2, -hr * 0.15, 0), hr * 0.55, hr * 0.35, Mat.Body, hr * 0.15);
      for (const z of [1, -1]) { b.cap(hp(-hr * 0.4, hr * 0.2, z * hr * 0.6), hp(-hr * 0.9, hr * 0.5, z * hr * 1.1), hr * 0.2, hr * 0.04, Mat.Bone, hr * 0.05); eye(hr * 0.35, hr * 0.15, z * hr * 0.6, hr * 0.12); }
      // the armoured back: rows of studs, spikes along the flanks, the club
      for (let i = 0; i < 8; i++) for (let j = -2; j <= 2; j++) {
        const t = i / 7, x = lerp(C[0], P[0] - rx * 0.1, t);
        const zz = j * rz * 0.38, y = lerp(C[1], P[1], t) + ry * Math.sqrt(Math.max(0.1, 1 - (j / 2.4) ** 2)) * 0.95;
        b.ell([x + ry * 0.2, y - ry * 0.05, zz], [x - ry * 0.2, y + ry * 0.08, zz], ry * 0.2, ry * 0.08, (i + j) % 2 ? Mat.Accent : Mat.Alt, ry * 0.08);
      }
      for (let i = 0; i < 6; i++) for (const z of [1, -1]) { const t = i / 5, x = lerp(C[0] - rx * 0.1, P[0], t), y = lerp(C[1], P[1], t); b.cap([x, y, z * rz * 0.9], [x - ry * 0.1, y + ry * 0.2, z * (rz + ry * 0.45)], ry * 0.12, 0.1, Mat.Bone, 0.05); }
      b.ell(add(te, [tl * 0.16, 0, tr * 1.2]), add(te, [-tr * 0.7, 0, -tr * 1.2]), tr * 2.2, tr * 1.7, Mat.Accent, tr * 0.5);
      b.ball(add(te, [tl * 0.1, 0, tr * 2.2]), tr * 0.9, Mat.Accent, 0.2); b.ball(add(te, [tl * 0.1, 0, -tr * 2.2]), tr * 0.9, Mat.Accent, 0.2);
    } else if (o.kind === 'hadro') {
      b.ell(hp(-hr * 0.8, 0, 0), hp(hr * 0.4, -hr * 0.05, 0), hr * 0.55, hr * 0.55, Mat.Body, hr * 0.25);
      b.ell(hp(hr * 0.1, -hr * 0.05, 0), hp(hr * 1.1, -hr * 0.15, 0), hr * 0.45, hr * 0.4, Mat.Body, hr * 0.2);
      b.ell(hp(hr * 1.0, -hr * 0.1 - jo * 0.2, 0), hp(hr * 1.75, -hr * 0.2 - jo * 0.2, 0), hr * 0.62, hr * 0.17, Mat.Alt, hr * 0.1);   // the flat bill
      b.ell(hp(hr * 0.9, -hr * 0.4 - jo, 0), hp(hr * 1.6, -hr * 0.4 - jo, 0), hr * 0.5, hr * 0.1, Mat.Alt, hr * 0.1);
      const cr0 = hp(hr * 0.5, hr * 0.5, 0), cr1 = hp(-hr * 1.6, hr * 1.0, 0), cr2 = hp(-hr * 2.6, hr * 0.6, 0);
      b.cap(cr0, cr1, hr * 0.32, hr * 0.3, Mat.Accent, hr * 0.1); b.cap(cr1, cr2, hr * 0.3, hr * 0.2, Mat.Accent, hr * 0.1);   // the hollow crest
      for (const z of [1, -1]) eye(hr * 0.35, hr * 0.2, z * hr * 0.5, hr * 0.13);
    } else {
      // dome-head: a thick bony dome ringed with knobs, a small blunt snout
      b.ell(hp(-hr * 0.7, hr * 0.1, 0), hp(hr * 0.5, hr * 0.1, 0), hr * 0.75, hr * 0.85, Mat.Body, hr * 0.3);
      b.ell(hp(-hr * 0.5, hr * 0.5, 0), hp(hr * 0.5, hr * 0.6, 0), hr * 0.6, hr * 0.6, Mat.Bone, hr * 0.3);
      b.ell(hp(hr * 0.2, -hr * 0.15, 0), hp(hr * 1.2, -hr * 0.3, 0), hr * 0.42, hr * 0.38, Mat.Body, hr * 0.15);
      for (let i = 0; i < 7; i++) { const a = -1.4 + i * 0.47; b.ball(hp(-hr * 0.95 - Math.abs(a) * 0.05, hr * 0.15, Math.sin(a) * hr * 0.85), hr * 0.13 + 0.2, Mat.Bone, 0.05); }
      for (let i = 0; i < 5; i++) for (const z of [1, -1]) if (i) b.ball(hp(hr * (0.3 + i * 0.2), -hr * 0.1, z * hr * 0.55), hr * 0.08 + 0.2, Mat.Bone, 0.05);
      for (const z of [1, -1]) eye(hr * 0.35, hr * 0.2, z * hr * 0.5, hr * 0.13);
    }
  };
}

const D = (o: DinoO): ((b: B, p: Pose, L: number) => void) => dinoq(o);
Object.assign(SHOW, {
  'brachiosaurus': D({ kind: 'sauro', len: 0.34, h: 0.17, w: 0.15, leg: 0.3, legT: 0.055, hindUp: 0, neck: 0.5, neckUp: 1.2, neckT: 0.07, head: 0.06, tail: 0.5, tailT: 0.06 }),
  'diplodocus': D({ kind: 'sauro', len: 0.34, h: 0.12, w: 0.11, leg: 0.22, legT: 0.045, hindUp: 0.02, neck: 0.58, neckUp: 0.4, neckT: 0.055, head: 0.045, tail: 0.75, tailT: 0.05 }),
  'triceratops': D({ kind: 'cera', len: 0.34, h: 0.18, w: 0.17, leg: 0.17, legT: 0.055, hindUp: 0, neck: 0.1, neckUp: -0.2, neckT: 0.1, head: 0.09, tail: 0.3, tailT: 0.06 }),
  'stegosaurus': D({ kind: 'stego', len: 0.36, h: 0.16, w: 0.15, leg: 0.17, legT: 0.045, hindUp: 0.05, neck: 0.12, neckUp: -0.45, neckT: 0.06, head: 0.055, tail: 0.38, tailT: 0.06 }),
  'ankylosaurus': D({ kind: 'anky', len: 0.36, h: 0.12, w: 0.2, leg: 0.1, legT: 0.045, hindUp: 0, neck: 0.1, neckUp: -0.2, neckT: 0.09, head: 0.08, tail: 0.38, tailT: 0.045 }),
  'parasaurolophus': D({ kind: 'hadro', len: 0.34, h: 0.13, w: 0.1, leg: 0.22, legT: 0.045, hindUp: 0.05, neck: 0.2, neckUp: 0.9, neckT: 0.06, head: 0.075, tail: 0.46, tailT: 0.06 }),
  'pachycephalosaurus': D({ kind: 'pachy', len: 0.3, h: 0.12, w: 0.1, leg: 0.22, legT: 0.045, hindUp: 0.05, neck: 0.15, neckUp: 0.7, neckT: 0.06, head: 0.07, tail: 0.4, tailT: 0.055 }),
});
