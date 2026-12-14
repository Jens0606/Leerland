// Lizards and crocodiles, built from their anatomy: a spine from the snout to the tip of the tail that bends as the animal walks,
// four sprawling legs on two-bone joints with their toes, and a head with the features of the species (a dewlap and crest, a bearded
// throat, turreted eyes and a casque, a long snout with its teeth). x forward, y up, z towards the viewer; one unit a picture pixel.
import { type B, type Pose } from './build';
import { bodyAlong, prof, type Spine, teeth } from './anat';
import { frame } from './hero';
import { Mat, type V3 } from './model';
import { SHOW, step } from './showcase';
import { add, ik2, lerp, lerp3, mul, norm, omega, sub } from './vec';

type Build = (b: B, p: Pose, L: number) => void;

/** the toes of a foot: `n` caps fanning forward from the foot, each with a claw (or a pad when `pad`) */
export function toes(b: B, foot: V3, side: number, n: number, len: number, r: number, mat: number, claw: boolean, spread = 0.9, fwd = 1): void {
  for (let i = 0; i < n; i++) {
    const f = n > 1 ? i / (n - 1) - 0.5 : 0;
    const tip: V3 = [foot[0] + len * fwd * (1 - Math.abs(f) * 0.3), Math.max(foot[1], 0.3), foot[2] + side * 0 + len * f * 2 * spread];
    b.cap([foot[0], foot[1] + r * 0.4, foot[2]], tip, r, r * 0.7, mat, r * 0.4);
    if (claw) b.cap(tip, [tip[0] + len * 0.28 * fwd, Math.max(0.2, tip[1] - r * 0.3), tip[2] + len * f * 0.5], r * 0.55, 0.08, Mat.Bone, 0.05);
    else b.ball(tip, r * 1.25, mat, r * 0.3);
  }
}

/** One sprawling leg from a hip on the body to a foot on the ground: the elbow or knee points out and a little back. */
function sprawl(b: B, hip: V3, foot: V3, side: number, l1: number, l2: number, r: number, mat: number, back: boolean): V3 {
  const knee = ik2(hip, foot, l1, l2, [back ? 0.5 : -0.3, 0.25, side]);
  b.ell(hip, lerp3(hip, knee, 0.8), r * 1.25, r * 1.4, mat, r * 0.8);
  b.cap(hip, knee, r * 1.15, r * 0.85, mat, r * 0.6);
  b.ball(knee, r * 0.82, mat, 0.5);
  b.cap(knee, foot, r * 0.78, r * 0.6, mat, r * 0.4);
  return knee;
}

interface LizO {
  /** total length (share of L) and the part of it from snout to vent (share of the total) */
  tot: number; svl: number;
  /** half height and half width of the trunk (share of the total length) */
  ry: number; rz: number;
  /** head length (share of the total) and its half width against the trunk's */
  head: number; headW: number; headH: number; snout: number;
  /** leg length from the body's underside to the ground (share of the total), the length of the leg bones */
  legH: number; legLen: number; legR: number;
  /** tail: thickness at the base against the trunk, and how it ends */
  tailK: number; curl?: boolean;
  crest?: number; dewlap?: number; beard?: number; casque?: number; spines?: number; turret?: boolean; zygo?: boolean; fork?: boolean;
  bands?: boolean; cheek?: number; ground?: boolean; foldy?: boolean;
  eyeK?: number; tailW?: number; gills?: boolean; fin?: number; folds?: boolean; fingers?: number; clawless?: boolean;
  croc?: { snoutW: number; teeth: number; ghara?: boolean; scutes: number };
}

function lizard(o: LizO): Build {
  return (b, p, L) => {
    const Lt = o.tot * L;
    const walk = p.name === 'walk', eat = p.name === 'eat', sleep = p.name === 'sleep';
    const closed = sleep || (p.name === 'idle' && p.t < 0);
    const ph = p.t * omega(L);
    const turn = p.name === 'idle' && p.t > 0 ? Math.sin((Math.PI * p.t) / 2) : 0;
    const hd = o.head, sv = o.svl;
    const R = o.ry * Lt, W = o.rz * Lt;
    const lh = o.legH * Lt;
    const hy = sleep ? 0.25 : 1;
    // cross-sections
    const ryf = prof([[0, 0.3 * R], [hd * 0.5, Math.max(0.5 * R, hd * Lt * 0.5 * o.headH * 0.9)], [hd, 0.75 * R], [hd * 1.5, 0.82 * R], [(hd + sv) / 2, R], [sv, R * o.tailK], [sv + (1 - sv) * 0.35, R * o.tailK * 0.5], [sv + (1 - sv) * 0.7, R * o.tailK * 0.22], [1, 0.4]]);
    const rzf = prof([[0, 0.3 * W], [hd * 0.5, hd * Lt * 0.5 * o.headW * 0.85], [hd, hd * Lt * 0.5 * o.headW * 0.9], [hd * 1.5, 0.82 * W], [(hd + sv) / 2, W], [sv, W * o.tailK * (o.tailW ?? 1)], [sv + (1 - sv) * 0.35, W * o.tailK * 0.55 * (o.tailW ?? 1)], [sv + (1 - sv) * 0.7, W * o.tailK * 0.25 * (o.tailW ?? 1)], [1, 0.3]]);
    const bendA = Lt * (walk ? 0.05 : 0.02);
    const wv = (t: number): number => (walk ? Math.sin(ph - t * 7.0) * bendA * (0.35 + t * 1.2) : Math.sin(t * 4.2 + p.seed * 6) * bendA * 2.2 * t * t);
    // centre line heights: the trunk rides on its legs, the tail sinks to the ground, the head sits a little up
    const yb = lh + R;
    const yf = prof([[0, yb * 0.92 + R * 0.1], [hd * 1.2, yb * 0.98], [sv * 0.5, yb], [sv, yb * 0.95], [sv + 0.1, Math.max(ryf(sv + 0.1) + 0.5, yb * 0.55)], [sv + (1 - sv) * 0.5, ryf(0.7) + 0.6], [1, ryf(1) + 0.5]]);
    const X = (t: number): number => Lt / 2 - t * Lt;
    const c0 = sv + (1 - sv) * 0.3;
    const tailUp = (t: number): number => (o.curl && t > c0 ? Math.sin(Math.min(1, (t - c0) / (1 - c0)) * Math.PI * 1.0) * Lt * 0.09 : 0);
    const P = (t: number): V3 => [X(t) - (o.curl && t > sv + (1 - sv) * 0.3 ? Math.sin(Math.min(1, (t - sv - (1 - sv) * 0.3) / ((1 - sv) * 0.7)) * Math.PI) * Lt * 0.05 : 0), yf(t) * hy + tailUp(t), wv(t)];
    const S: Spine = { at: P, ry: ryf, rz: rzf };
    bodyAlong(b, S, Math.round(16 + Lt / 6), Mat.Body, Math.max(R, 1.5) * 0.7);
    // the pale belly
    bodyAlong(b, { at: (t) => add(P(t), [0, -ryf(t) * 0.45, 0]), ry: (t) => ryf(t) * 0.58, rz: (t) => rzf(t) * 0.97 + 0.1 }, 7, Mat.Alt, R * 0.5, hd * 1.4, sv * 0.95);
    // a crest of soft spines down the neck, back and tail
    if (o.crest) {
      const n = Math.round(10 + Lt / 4);
      for (let i = 0; i < n; i++) {
        const t = hd * 1.5 + (i / (n - 1)) * (sv + (1 - sv) * 0.5 - hd * 1.5);
        const c = P(t), h = o.crest * R * (1.0 - Math.abs(i / (n - 1) - 0.35) * 0.9) * (t > sv ? 0.5 : 1);
        b.cap([c[0], c[1] + ryf(t) * 0.9, c[2]], [c[0] - h * 0.5, c[1] + ryf(t) * 0.9 + h, c[2]], R * 0.14 + 0.2, 0.08, Mat.Accent, 0.1);
      }
    }
    // rows of small spines along the flanks (bearded dragon)
    if (o.spines) for (const z of [1, -1]) for (let i = 0; i < 9; i++) {
      const t = hd * 1.2 + (i / 8) * (sv - hd * 1.4);
      const c = P(t);
      b.cap([c[0], c[1] + ryf(t) * 0.3, c[2] + z * rzf(t) * 0.97], [c[0] - 0.2, c[1] + ryf(t) * 0.35 + o.spines * R * 0.3, c[2] + z * (rzf(t) + o.spines * R * 0.6)], R * 0.1 + 0.15, 0.06, Mat.Accent, 0.05);
    }
    // tail bands
    if (o.bands) for (let i = 0; i < 8; i++) {
      const t = sv + 0.03 + i * (1 - sv) * 0.1;
      if (t > 0.95) break;
      b.ell(add(P(t), [Lt * 0.012, 0, 0]), add(P(t), [-Lt * 0.012, 0, 0]), rzf(t) + 0.15, ryf(t) + 0.15, Mat.Dark, 0.15);
    }
    // legs
    const stride = o.legLen * Lt * 1.0;
    const legR = o.legR * Lt;
    for (const z of [1, -1]) for (const front of [true, false]) {
      const t = front ? hd * 1.7 : sv * 0.82;
      const c = P(t);
      const hip: V3 = [c[0], c[1] - ryf(t) * 0.35, c[2] + z * rzf(t) * 0.8];
      const diag = front === (z > 0);
      let fx = c[0] + (front ? Lt * 0.02 : -Lt * 0.015), fy = 0.25;
      if (walk) { const s = step(ph, diag ? 0 : 0.5, 0.62); fx += s.dx * stride * 0.9; fy += s.lift * o.legLen * Lt * 0.35; }
      const lat = o.ground ? rzf(t) * 0.6 : (o.legLen * Lt * 0.5 + legR);
      const foot: V3 = [fx, fy, c[2] + z * (rzf(t) * 0.9 + lat)];
      const l1 = o.legLen * Lt * 0.55, l2 = o.legLen * Lt * 0.6;
      sprawl(b, hip, foot, z, l1, l2, legR, Mat.Body, !front);
      const fl = Math.max(1.2, legR * 2.8);
      if (o.zygo) {
        // the chameleon's grasping foot: two toes forward, three back, in a pair of mittens
        for (const dir of [1, -1]) {
          for (let i = 0; i < (dir > 0 ? 2 : 3); i++) { const f = (i - (dir > 0 ? 0.5 : 1)) * 0.5; b.cap([foot[0], foot[1] + 0.5, foot[2]], [foot[0] + dir * fl * 0.9, 0.5, foot[2] + f * fl * 0.5], legR * 0.8, legR * 0.55, Mat.Body, 0.3); }
        }
      } else toes(b, foot, z, o.fingers ?? 5, fl, legR * 0.5 + 0.1, Mat.Body, !o.clawless, 0.8);
    }
    // the head: a flat wedge of skull, a snout, the lower jaw, brow, eye, nostril and mouth line, all sized from the head's length
    const hr = o.head * Lt * 0.5;
    const hw = hr * o.headW, hh = hr * o.headH;
    const Hc = add(P(hd * 0.55), [0, 0, 0]);
    const yaw = turn * 0.55 + (p.name === 'idle' ? Math.sin(p.seed * 5) * 0.15 : 0);
    const pitch = eat ? -0.38 : sleep ? -0.15 : o.casque ? 0.08 : 0.05;
    const fr = frame(Hc, yaw, pitch);
    const hp = fr.hp;
    const jo = eat ? (Math.sin(p.t * 6) * 0.5 + 0.5) * hr * 0.3 : 0;
    const sn = o.snout;
    const tipX = hr * (1.0 + 0.5 * sn);
    b.ell(hp(-hr * 0.95, 0.0, 0), hp(hr * 0.35, -hh * 0.05, 0), hw, hh, Mat.Body, hh * 0.5);   // the skull
    if (o.croc) {
      // the long upper jaw with its nostril bump, the lower jaw with the row of interlocking teeth, the bulging eyes on top
      const c = o.croc;
      const sw = hw * c.snoutW;
      b.ell(hp(-hr * 0.1, -hh * 0.1, 0), hp(tipX, -hh * 0.18, 0), sw, hh * 0.62, Mat.Body, hh * 0.4);
      b.ell(hp(-hr * 0.4, -hh * 0.62 - jo * 0.5, 0), hp(tipX * 0.97, -hh * 0.56 - jo, 0), sw * 0.9, hh * 0.3, Mat.Alt, hh * 0.3);
      if (c.ghara) b.ball(hp(tipX * 0.96, hh * 0.18, 0), sw * 1.5, Mat.Body, hh * 0.3);
      else b.ell(hp(tipX * 0.93, hh * 0.1, 0), hp(tipX * 1.03, hh * 0.12, 0), sw * 0.9, hh * 0.28, Mat.Body, hh * 0.2);
      for (const z of [1, -1]) {
        const up0 = hp(tipX * 0.98, -hh * 0.46, z * sw * 0.7), up1 = hp(hr * 0.1, -hh * 0.5, z * hw * 0.82);
        teeth(b, up0, up1, c.teeth, Math.max(hh * 0.22, 0.6), fr.dv(0.1, -1, 0), Mat.Bone);
        const lo0 = hp(tipX * 0.95, -hh * 0.5 - jo * 0.8, z * sw * 0.8), lo1 = hp(hr * 0.0, -hh * 0.52 - jo * 0.8, z * hw * 0.85);
        teeth(b, lo0, lo1, Math.round(c.teeth * 0.8), Math.max(hh * 0.2, 0.55), fr.dv(0.1, 1, 0), Mat.Bone);
        b.ball(hp(hr * 0.12, hh * 0.9, z * hw * 0.55), hh * 0.42, Mat.Body, 0.4);   // the eye bulge
        b.ball(hp(tipX * 0.99, hh * 0.28, z * sw * 0.3), Math.max(hh * 0.07, 0.35), Mat.Dark, 0.05);
      }
    } else {
      b.ell(hp(hr * 0.0, -hh * 0.05, 0), hp(tipX, -hh * 0.25, 0), hw * 0.7, hh * 0.62, Mat.Body, hh * 0.4);   // the snout
      b.ell(hp(-hr * 0.5, -hh * 0.62 - jo * 0.5, 0), hp(tipX * 0.96, -hh * 0.6 - jo, 0), hw * 0.62, hh * 0.3, Mat.Alt, hh * 0.3);   // the lower jaw
    }
    for (const z of [1, -1]) {
      b.cap(hp(tipX * 0.96, -hh * 0.42, z * hw * 0.2), hp(-hr * 0.4, -hh * 0.52 - jo * 0.4, z * hw * 0.85), 0.25, 0.25, Mat.Dark, 0.05);   // the mouth line
      if (!o.croc) b.ball(hp(tipX * 0.97, hh * 0.1, z * hw * 0.2), Math.max(hh * 0.08, 0.3), Mat.Dark, 0.05);   // the nostril
      const er = Math.max(hh * (o.turret ? 0.5 : 0.24) * (o.eyeK ?? 1), 0.7);
      if (o.turret) {
        // the chameleon's eye sits in a turret of scaly skin
        b.ball(hp(hr * 0.1, hh * 0.45, z * hw * 0.8), hh * 0.62, Mat.Body, 0.4);
        b.eye(hp(hr * 0.22, hh * 0.5, z * hw * 1.15), er, fr.dv(0.4, 0.2, z * 0.9), closed);
      } else if (o.croc) {
        b.eye(hp(hr * 0.2, hh * 1.15, z * hw * 0.6), Math.max(hh * 0.2, 0.75), fr.dv(0.2, 0.5, z * 0.8), closed);
      } else {
        b.ell(hp(-hr * 0.15, hh * 0.5, z * hw * 0.75), hp(hr * 0.5, hh * 0.46, z * hw * 0.8), hh * 0.2, hh * 0.2, Mat.Body, 0.5);   // brow
        b.eye(hp(hr * 0.22, hh * 0.38, z * hw * 0.86), er, fr.dv(0.4, 0.2, z * 0.9), closed);
      }
      if (o.cheek) b.ball(hp(-hr * 0.55, -hh * 0.3, z * hw * 0.9), hh * 0.45 * o.cheek, Mat.Alt, 0.5);
      if (o.fork && (eat || (p.name === 'idle' && p.t > 0))) {
        const m0 = hp(tipX * 0.96, -hh * 0.45, 0), m1 = hp(tipX * 0.96 + Lt * 0.07, -hh * 0.55, 0);
        b.cap(m0, m1, 0.3, 0.2, Mat.Flesh, 0.1);
        for (const zz of [1, -1]) b.cap(m1, [m1[0] + Lt * 0.025, m1[1] + 0.1, m1[2] + zz * Lt * 0.012], 0.2, 0.1, Mat.Flesh, 0.05);
      }
    }
    if (o.casque) {
      // the high helmet on the back of the head and the pointed snout
      b.ell(hp(-hr * 0.5, hh * 0.5, 0), hp(-hr * 1.35, hh * (0.6 + o.casque * 1.6), 0), 0.8 + hw * 0.25, hh * 0.5, Mat.Body, 0.8);
      b.cap(hp(hr * 0.9, hh * 0.3, 0), hp(hr * 1.15, hh * 0.55, 0), 0.4, 0.3, Mat.Accent, 0.1);
    }
    if (o.dewlap) {
      // the loose flap of skin under the throat
      b.ell(hp(hr * 0.1, -hh * 0.9, 0), hp(-hr * 1.3, -hh * 0.9 - R * o.dewlap * 1.4, 0), 0.5, R * 0.9, Mat.Accent, 0.6);
    }
    if (o.beard) {
      // the beard: a pouch of skin edged in spikes, puffed out when the dragon looks round
      const puff = 0.8 + 0.5 * turn;
      b.ell(hp(hr * 0.2, -hh * 0.7, 0), hp(-hr * 0.8, -hh * 0.95, 0), hw * o.beard * puff * 1.1, hh * 0.7, Mat.Accent, 1.0);
      for (let i = 0; i < 9; i++) {
        const a = (i / 8 - 0.5) * Math.PI;
        const q = hp(-hr * 0.4 - Math.cos(a) * hr * 0.5, -hh * 0.9, Math.sin(a) * hw * o.beard * puff * 1.0);
        b.cap(q, add(q, mul(fr.dv(-0.4, -0.5, Math.sin(a) * 0.7), hh * 0.7)), hh * 0.1 + 0.12, 0.05, Mat.Accent, 0.05);
      }
      for (const z of [1, -1]) for (let i = 0; i < 3; i++) b.cap(hp(-hr * (0.1 + i * 0.4), hh * 0.3, z * hw * 0.95), hp(-hr * (0.15 + i * 0.4), hh * 0.35, z * hw * 1.5), hh * 0.1 + 0.12, 0.05, Mat.Accent, 0.05);
    }
    if (o.foldy) for (let i = 0; i < 3; i++) for (const z of [1, -1]) b.ball(hp(-hr * (0.9 + i * 0.5), -hh * 0.5, z * hw * 0.8), hh * 0.5, Mat.Body, 0.5);
    if (o.croc) {
      // two rows of raised bony scutes down the back that join into one crest on the tail
      const n = 17;
      for (let i = 0; i < n; i++) {
        const t = hd * 1.5 + (i / (n - 1)) * (0.93 - hd * 1.5);
        const c = P(t), sz = Math.max(ryf(t) * 0.24, 0.35);
        const two = t < sv + (1 - sv) * 0.4;
        for (const z of two ? [1, -1] : [0]) b.cap([c[0] + sz, c[1] + ryf(t) * 0.82, c[2] + z * rzf(t) * (two ? 0.45 : 0)], [c[0] - sz * 0.8, c[1] + ryf(t) * 0.82 + sz * (two ? 1.0 : 1.9), c[2] + z * rzf(t) * (two ? 0.45 : 0)], sz * 0.75, sz * 0.2, Mat.Accent, 0.2);
      }
    }
    if (o.gills) {
      // three feathery external gills a side, sweeping back from behind the head
      for (const z of [1, -1]) for (let i = 0; i < 3; i++) {
        const a = hp(-hr * 0.95, hh * (0.3 - i * 0.25), z * hw * 0.8);
        const e = hp(-hr * (1.7 + i * 0.1), hh * (1.1 - i * 0.55) + Math.sin(ph + i) * hh * 0.1, z * hw * (1.6 + i * 0.15));
        b.cap(a, e, hh * 0.08 + 0.18, 0.1, Mat.Accent, 0.1);
        for (let j = 0; j < 3; j++) b.cap(lerp3(a, e, 0.35 + j * 0.2), add(lerp3(a, e, 0.45 + j * 0.2), [-0.3, hh * 0.28, 0]), 0.14, 0.06, Mat.Accent, 0.05);
      }
    }
    if (o.fin) {
      // the fin that runs down the back and round the tail
      for (let i = 0; i < 7; i++) {
        const t = hd * 1.8 + (i / 6) * (0.92 - hd * 1.8);
        const c = P(t), c2 = P(t + 0.07);
        b.ell([c[0], c[1] + ryf(t) * 0.85, c[2]], [c2[0], c2[1] + ryf(t) * 0.85 + o.fin * R * 0.4, c2[2]], 0.18, o.fin * R * 0.6, Mat.Accent, 0.4);
      }
    }
    if (o.folds) for (const z of [1, -1]) for (let i = 0; i < 5; i++) {
      const t = hd * 1.2 + i * 0.07;
      const c = P(t);
      b.ball([c[0], c[1] - ryf(t) * 0.15, c[2] + z * rzf(t) * 0.9], ryf(t) * 0.28, Mat.Body, 0.4);
    }
    void lerp; void norm; void sub;
  };
}

Object.assign(SHOW, {
  'green-iguana': lizard({ tot: 1.0, svl: 0.32, ry: 0.05, rz: 0.04, head: 0.1, headW: 0.5, headH: 0.42, snout: 0.5, legH: 0.035, legLen: 0.1, legR: 0.014, tailK: 0.6, crest: 1.0, dewlap: 0.9, cheek: 1.0, bands: true }),
  'bearded-dragon': lizard({ tot: 1.0, svl: 0.52, ry: 0.032, rz: 0.075, head: 0.13, headW: 0.62, headH: 0.34, snout: 0.1, legH: 0.02, legLen: 0.1, legR: 0.017, tailK: 0.5, spines: 1.0, beard: 1.0 }),
  'komodo-dragon': lizard({ tot: 1.0, svl: 0.5, ry: 0.066, rz: 0.062, head: 0.13, headW: 0.38, headH: 0.34, snout: 1.0, legH: 0.04, legLen: 0.13, legR: 0.022, tailK: 0.62, fork: true, foldy: true }),
  'cape-dwarf-chameleon': lizard({ tot: 0.9, svl: 0.5, ry: 0.1, rz: 0.04, head: 0.15, headW: 0.4, headH: 0.5, snout: 0.15, legH: 0.07, legLen: 0.13, legR: 0.013, tailK: 0.42, curl: true, casque: 0.6, turret: true, zygo: true, crest: 0.4 }),
  'nile-crocodile': lizard({ tot: 1.0, svl: 0.5, ry: 0.052, rz: 0.062, head: 0.2, headW: 0.4, headH: 0.26, snout: 1.3, legH: 0.012, legLen: 0.08, legR: 0.018, tailK: 0.7, tailW: 0.45, ground: true, croc: { snoutW: 0.7, teeth: 8, scutes: 1 }, bands: true, eyeK: 0.8 }),
  'american-alligator': lizard({ tot: 1.0, svl: 0.5, ry: 0.05, rz: 0.062, head: 0.2, headW: 0.5, headH: 0.24, snout: 1.0, legH: 0.012, legLen: 0.08, legR: 0.018, tailK: 0.7, tailW: 0.45, ground: true, croc: { snoutW: 0.85, teeth: 7, scutes: 1 }, bands: true, eyeK: 0.8 }),
  'gharial': lizard({ tot: 1.0, svl: 0.5, ry: 0.04, rz: 0.05, head: 0.26, headW: 0.26, headH: 0.18, snout: 2.0, legH: 0.008, legLen: 0.06, legR: 0.014, tailK: 0.7, tailW: 0.45, ground: true, croc: { snoutW: 0.45, teeth: 14, ghara: true, scutes: 1 }, eyeK: 0.8 }),
  'axolotl': lizard({ tot: 1.0, svl: 0.5, ry: 0.045, rz: 0.058, head: 0.2, headW: 0.7, headH: 0.26, snout: 0.0, legH: 0.012, legLen: 0.07, legR: 0.011, tailK: 0.6, tailW: 0.4, ground: true, gills: true, fin: 1.0, eyeK: 0.55, fingers: 4, clawless: true }),
  'chinese-giant-salamander': lizard({ tot: 1.0, svl: 0.55, ry: 0.04, rz: 0.075, head: 0.17, headW: 0.8, headH: 0.2, snout: 0.0, legH: 0.008, legLen: 0.06, legR: 0.014, tailK: 0.65, tailW: 0.4, ground: true, folds: true, eyeK: 0.4, fingers: 4, clawless: true }),
});
