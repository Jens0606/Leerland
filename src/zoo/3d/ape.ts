// The apes: chimpanzee, gorilla, orangutan and gibbon. A heavy barrel torso that slopes up to broad shoulders, arms longer than the legs
// that end in knuckles, a head set forward of the shoulders with a bare face of its own colour: a heavy brow ridge, a muzzle with a
// mouth and nostrils, ears, and the species marks (the gorilla's crest, the orangutan's cheek flanges and long hair, the gibbon's
// white face ring). The head is clearly separate from the body, with a short thick neck between.
import { type B, type Pose } from './build';
import { frame } from './hero';
import { Mat, type V3 } from './model';
import { SHOW } from './showcase';
import { add, ik2, lerp, omega } from './vec';

interface ApeO {
  torso: number; chest: number; arm: number; leg: number; head: number;
  muzzle: number; brow: number; crest: number; ear: number; flange: number; mask: boolean; lean: number;
  hair: number;
}

export function ape(o: ApeO): (b: B, p: Pose, L: number) => void {
  return (b, p, L) => {
    const walk = p.name === 'walk', eat = p.name === 'eat', sleep = p.name === 'sleep';
    const closed = sleep || (p.name === 'idle' && p.t < 0);
    const ph = p.t * omega(L);
    const turn = p.name === 'idle' && p.t > 0 ? Math.sin((Math.PI * p.t) / 2) : 0;
    const armL = o.arm * L, legL = o.leg * L;
    const bob = walk ? Math.abs(Math.sin(ph)) * L * 0.015 : 0;
    // the hips are low behind, the shoulders high in front
    const hipY = legL * (sleep ? 0.55 : 1.0) + bob;
    const P: V3 = [-o.torso * L * 0.5, hipY, 0];
    const C: V3 = [o.torso * L * 0.45, hipY + L * o.lean * (sleep ? 0.2 : 1) + (eat ? -L * 0.04 : 0), 0];
    const cr = o.chest * L;
    b.ell(P, C, cr * 0.85, cr * 0.82, Mat.Body, cr * 0.4);                                           // the barrel
    b.ell(add(P, [L * 0.03, -cr * 0.2, 0]), add(C, [-L * 0.02, -cr * 0.35, 0]), cr * 0.78, cr * 0.65, Mat.Alt, cr * 0.4);   // the belly
    b.ell(add(C, [-L * 0.1, cr * 0.25, 0]), add(C, [L * 0.07, cr * 0.1, 0]), cr * 1.08, cr * 0.7, Mat.Body, cr * 0.4);   // the shoulder hump
    // the legs: short, bent, the foot flat
    for (const z of [1, -1]) {
      const sw = walk ? Math.sin(ph + (z > 0 ? 0 : Math.PI)) : 0;
      const lift = walk ? Math.max(0, Math.cos(ph + (z > 0 ? 0 : Math.PI))) * L * 0.04 : 0;
      const hip: V3 = [P[0] + L * 0.02, P[1] - cr * 0.15, z * cr * 0.55];
      const foot: V3 = [hip[0] + L * 0.03 + sw * L * 0.08, 0.7 + lift, z * cr * 0.6];
      const knee = ik2(hip, foot, legL * 0.55, legL * 0.55, [1, 0, z * 0.1]);
      b.cap(hip, knee, cr * 0.42, cr * 0.28, Mat.Body, cr * 0.2);
      b.cap(knee, foot, cr * 0.26, cr * 0.17, Mat.Body, cr * 0.15);
      b.ell([foot[0] - L * 0.02, 0.6 + lift, foot[2]], [foot[0] + L * 0.06, 0.5 + lift, foot[2]], cr * 0.2, cr * 0.1, Mat.Dark, 0.3);
    }
    // the arms: long, to the knuckles
    for (const z of [1, -1]) {
      const sw = walk ? Math.sin(ph + (z > 0 ? Math.PI : 0)) : 0;
      const lift = walk ? Math.max(0, Math.cos(ph + (z > 0 ? Math.PI : 0))) * L * 0.05 : 0;
      const sh: V3 = [C[0] + L * 0.01, C[1] + cr * 0.2, z * cr * 0.88];
      const hand: V3 = [sh[0] + L * 0.1 + sw * L * 0.1, Math.max(0.8, sh[1] - armL * (sleep ? 0.75 : 0.93)) + lift, z * cr * 1.0];
      const el = ik2(sh, hand, armL * 0.5, armL * 0.5, [-1, 0.1, z * 0.6]);
      b.cap(sh, el, cr * 0.4, cr * 0.28, Mat.Body, cr * 0.2);
      b.cap(el, hand, cr * 0.28, cr * 0.2, Mat.Body, cr * 0.15);
      b.ball(hand, cr * 0.24, Mat.Dark, 0.3);
      for (let i = -1; i <= 1; i++) b.cap(hand, [hand[0] + L * 0.03, Math.max(0.5, hand[1] - cr * 0.1), hand[2] + i * cr * 0.14], cr * 0.1 + 0.2, cr * 0.08 + 0.15, Mat.Dark, 0.1);
    }
    // the head: set forward and a little low, a short neck between
    const hr = o.head * L;
    const Hc: V3 = [C[0] + L * 0.1 + hr * 0.5, C[1] + cr * 0.75 - (eat ? hr * 0.6 : 0) - (sleep ? hr * 0.4 : 0), 0];
    b.cap(add(C, [L * 0.02, cr * 0.4, 0]), [Hc[0] - hr * 0.3, Hc[1] - hr * 0.15, 0], cr * 0.5, hr * 0.7, Mat.Body, hr * 0.2);   // the neck
    const fr = frame(Hc, turn * 0.7, eat ? -0.45 : 0.05 - (sleep ? 0.4 : 0));
    const hp = fr.hp;
    b.ell(hp(-hr * 0.7, 0, 0), hp(hr * 0.4, 0, 0), hr * 0.8, hr * 0.85, Mat.Body, hr * 0.4);     // the skull
    if (o.hair > 0) b.ell(hp(-hr * 0.9, hr * 0.15, 0), hp(hr * 0.2, hr * 0.5, 0), hr * 0.9 * o.hair, hr * 0.85 * o.hair, Mat.Body, hr * 0.4);   // the hair over the crown
    // the face: a bare oval, the muzzle sticking out below the brow
    b.ell(hp(hr * 0.0, -hr * 0.05, 0), hp(hr * 0.75, -hr * 0.1, 0), hr * 0.62, hr * 0.62, Mat.Alt, hr * 0.3);
    b.ell(hp(hr * 0.35, -hr * 0.3, 0), hp(hr * (0.75 + o.muzzle), -hr * 0.42, 0), hr * 0.46, hr * 0.38, Mat.Alt, hr * 0.2);   // the muzzle
    const jo = eat ? (Math.sin(p.t * 6) * 0.5 + 0.5) * hr * 0.2 : 0;
    b.ell(hp(hr * 0.5, -hr * 0.6 - jo * 0.3, 0), hp(hr * (0.8 + o.muzzle * 0.8), -hr * 0.6 - jo, 0), hr * 0.38, hr * 0.12, Mat.Alt, hr * 0.1);   // the chin
    b.cap(hp(hr * (0.85 + o.muzzle), -hr * 0.4, -hr * 0.3), hp(hr * (0.85 + o.muzzle), -hr * 0.4, hr * 0.3), hr * 0.04 + 0.12, hr * 0.04 + 0.12, Mat.Dark, 0.05);   // the mouth line
    for (const z of [1, -1]) b.ball(hp(hr * (0.95 + o.muzzle), -hr * 0.28, z * hr * 0.14), hr * 0.08 + 0.15, Mat.Dark, 0.05);   // nostrils
    // brow ridge and the deep-set eyes
    b.cap(hp(hr * 0.5, hr * 0.32, -hr * 0.6), hp(hr * 0.5, hr * 0.32, hr * 0.6), hr * (0.15 + o.brow * 0.1), hr * (0.15 + o.brow * 0.1), Mat.Body, hr * 0.1);
    for (const z of [1, -1]) {
      b.eye(hp(hr * 0.5, hr * 0.12, z * hr * 0.32), Math.max(hr * 0.15, 0.8), fr.dv(0.4, 0.1, z * 0.7), closed);
      if (o.ear > 0) b.ell(hp(-hr * 0.2, 0, z * hr * 0.8), hp(-hr * 0.25, hr * 0.1, z * hr * (0.9 + o.ear)), hr * 0.3 * o.ear, hr * 0.38 * o.ear, Mat.Alt, hr * 0.1);
      if (o.flange > 0) b.ell(hp(hr * 0.1, -hr * 0.1, z * hr * 0.75), hp(hr * 0.35, -hr * 0.45, z * hr * (0.8 + o.flange * 0.3)), hr * 0.25 * o.flange, hr * 0.45 * o.flange, Mat.Alt, hr * 0.15);
    }
    if (o.crest > 0) b.ell(hp(-hr * 0.7, hr * 0.5, 0), hp(hr * 0.3, hr * (0.8 + o.crest * 0.5), 0), hr * 0.18, hr * 0.35 * o.crest, Mat.Body, hr * 0.15);   // the sagittal crest
    if (o.mask) b.ell(hp(hr * 0.2, hr * 0.5, 0), hp(hr * 0.2, hr * 0.8, 0), hr * 0.62, hr * 0.12, Mat.Bone, hr * 0.05);   // the white brow band
    void lerp;
  };
}

Object.assign(SHOW, {
  'chimpanzee': ape({ torso: 0.5, chest: 0.13, arm: 0.5, leg: 0.4, head: 0.14, muzzle: 0.35, brow: 0.8, crest: 0, ear: 1.2, flange: 0, mask: false, lean: 0.19, hair: 0 }),
  'western-gorilla': ape({ torso: 0.52, chest: 0.19, arm: 0.5, leg: 0.36, head: 0.15, muzzle: 0.22, brow: 1.3, crest: 1, ear: 0.4, flange: 0, mask: false, lean: 0.2, hair: 0 }),
  'bornean-orangutan': ape({ torso: 0.5, chest: 0.16, arm: 0.66, leg: 0.36, head: 0.14, muzzle: 0.25, brow: 0.6, crest: 0, ear: 0.4, flange: 1.0, mask: false, lean: 0.19, hair: 1.1 }),
  'white-handed-gibbon': ape({ torso: 0.4, chest: 0.1, arm: 0.7, leg: 0.36, head: 0.12, muzzle: 0.15, brow: 0.5, crest: 0, ear: 0.4, flange: 0, mask: true, lean: 0.22, hair: 0 }),
});
