// The pterosaurs (Pteranodon, Quetzalcoatlus): a light body on a long neck, the head with its great beak and crest, and the wings as a
// real membrane: the arm and the enormously long fourth finger form the leading edge, the skin is stretched from it back to the hip in
// a fan of thin strips, so that the wing is one smooth sheet that rises and falls with the beat.
import { type B, type Pose } from './build';
import { frame } from './hero';
import { Mat, type V3 } from './model';
import { SHOW, spline } from './showcase';
import { add, ik2, lerp, lerp3, omega } from './vec';

interface PteroO {
  /** half span of a wing and the size of the body, as shares of L */
  span: number; size: number;
  beak: number; crest: number; neck: number;
}

export function pterosaur(o: PteroO): (b: B, p: Pose, L: number) => void {
  return (b, p, L) => {
    const U = L * o.size;
    const walk = p.name === 'walk', eat = p.name === 'eat', sleep = p.name === 'sleep';
    const closed = sleep || (p.name === 'idle' && p.t < 0);
    const ph = p.t * omega(L) * 0.8;
    const turn = p.name === 'idle' && p.t > 0 ? Math.sin((Math.PI * p.t) / 2) : 0;
    const y0 = U * 0.36;
    // beat of the wings: raised and slowly flapping when walking, half open at rest, folded when asleep
    const flap = sleep ? -0.2 : walk ? 0.12 + Math.sin(ph * 1.3) * 0.45 : 0.16 + Math.sin(p.t * 0.9) * 0.03;
    const fold = sleep ? 0.8 : 0;
    const bob = walk ? Math.abs(Math.sin(ph * 1.3)) * U * 0.03 : 0;
    // the body: a light barrel, the pale belly, a short stiff tail
    b.ell([-U * 0.16, y0 + bob, 0], [U * 0.1, y0 + U * 0.03 + bob, 0], U * 0.075, U * 0.08, Mat.Body, U * 0.04);
    b.ell([-U * 0.13, y0 - U * 0.04 + bob, 0], [U * 0.09, y0 - U * 0.03 + bob, 0], U * 0.06, U * 0.05, Mat.Alt, U * 0.03);
    b.cap([-U * 0.15, y0 + bob, 0], [-U * 0.3, y0 - U * 0.04 + bob, 0], U * 0.035, U * 0.008, Mat.Body, U * 0.02);
    // hind legs: thin, bird-like, a small foot with three toes
    for (const z of [1, -1]) {
      const hip: V3 = [-U * 0.1, y0 - U * 0.05 + bob, z * U * 0.05];
      let fx = -U * 0.08, fy = 0.3;
      if (walk) { const s = Math.sin(ph + (z > 0 ? 0 : Math.PI)); fx += s * U * 0.05; fy += Math.max(0, Math.cos(ph + (z > 0 ? 0 : Math.PI))) * U * 0.06; }
      const foot: V3 = [fx, fy, z * U * 0.06];
      const knee = ik2(hip, [foot[0], foot[1] + 0.5, foot[2]], y0 * 0.55, y0 * 0.55, [1, 0.2, z * 0.2]);
      b.cap(hip, knee, U * 0.026, U * 0.02, Mat.Body, 0.5);
      b.cap(knee, foot, U * 0.018, U * 0.01, Mat.Body, 0.3);
      for (let i = -1; i <= 1; i++) b.cap(foot, [foot[0] + U * 0.04, 0.3, foot[2] + i * U * 0.02], U * 0.008 + 0.15, 0.1, Mat.Dark, 0.05);
    }
    // wings
    const H = o.span * L * (1 - fold * 0.75);
    for (const z of [1, -1]) {
      const S: V3 = [U * 0.05, y0 + U * 0.07 + bob, z * U * 0.07];
      const fz = flap + (z > 0 ? 0 : 0);
      const dirY = Math.sin(fz), dirZ = Math.cos(fz);
      const LE = (u: number): V3 => {
        const xo = u < 0.4 ? U * 0.05 * (u / 0.4) : U * 0.05 - H * 0.5 * Math.pow(u - 0.4, 1.35);
        const lift = H * u * dirY * (0.55 + 0.45 * u) - (sleep ? H * 0.1 * u : 0);
        return [S[0] + xo * (1 - fold * 0.2) - fold * H * 0.6 * u * u, S[1] + lift + (walk ? -H * 0.02 * u : 0), S[2] + z * H * u * dirZ * (1 - fold * 0.7)];
      };
      const hip: V3 = [-U * 0.15, y0 - U * 0.03 + bob, z * U * 0.07];
      const tip = LE(1);
      const N = 7;
      const root0 = LE(0.06), tipTE: V3 = [tip[0] - H * 0.1, tip[1] - H * 0.01, tip[2]];
      for (let i = 0; i <= N; i++) {
        const c = i / N;
        const r: V3 = lerp3(root0, hip, c), t: V3 = lerp3(tip, tipTE, c);
        const cw = Math.hypot(r[0] - hip[0] + (root0[0] - hip[0]) * 0, 0) * 0;
        void cw;
        b.ell(r, t, (Math.hypot(root0[0] - hip[0], root0[1] - hip[1]) + H * 0.2) / N * 0.75 + 0.5, 0.4, Mat.Accent, 0.35);
      }
      // the arm and the long wing finger: bones along the leading edge
      const bones: V3[] = [0, 0.2, 0.4, 0.6, 0.8, 1].map((u) => LE(u));
      b.cap(bones[0], bones[2], U * 0.034, U * 0.026, Mat.Body, 0.6);
      b.ball(bones[2], U * 0.03, Mat.Body, 0.4);
      for (let i = 2; i < 5; i++) b.cap(bones[i], bones[i + 1], U * (0.022 - (i - 2) * 0.004) + 0.2, U * (0.018 - (i - 2) * 0.004) + 0.15, Mat.Body, 0.3);
      for (let i = -1; i <= 1; i++) b.cap(bones[2], add(bones[2], [U * 0.05, U * 0.01 * i, z * U * 0.03 + i * 0.3]), 0.3, 0.08, Mat.Bone, 0.05);
    }
    // the neck and head
    const nk: V3[] = [[U * 0.08, y0 + U * 0.08 + bob, 0], [U * 0.15, y0 + U * 0.17 + bob, 0], [U * (0.19 + o.neck * 0.1), y0 + U * (0.3 + o.neck * 0.2) + bob, 0], [U * (0.23 + o.neck * 0.12), y0 + U * (0.4 + o.neck * 0.22) + bob + (eat ? -U * 0.25 : 0), 0]];
    const nsp = spline(nk, 3);
    for (let i = 0; i < nsp.length - 1; i++) b.cap(nsp[i], nsp[i + 1], lerp(U * 0.05, U * 0.032, i / nsp.length), lerp(U * 0.05, U * 0.032, (i + 1) / nsp.length), Mat.Body, U * 0.02);
    const Hd = nsp[nsp.length - 1];
    const fr = frame(Hd, turn * 0.5, eat ? -0.7 : -0.12);
    const hp = fr.hp;
    const hr = U * 0.055;
    b.ell(hp(-hr * 0.8, 0, 0), hp(hr * 0.7, -hr * 0.05, 0), hr * 0.85, hr * 0.85, Mat.Body, hr * 0.4);
    const bl = o.beak * U;
    b.cap(hp(hr * 0.5, -hr * 0.1, 0), hp(hr * 0.7 + bl, -hr * 0.25, 0), hr * 0.6, hr * 0.12, Mat.Alt, hr * 0.2);          // the upper beak
    b.cap(hp(hr * 0.4, -hr * 0.45, 0), hp(hr * 0.6 + bl * 0.93, -hr * 0.4 - (eat ? hr * 0.25 : 0), 0), hr * 0.38, hr * 0.09, Mat.Alt, hr * 0.15);   // the lower beak
    b.cap(hp(hr * 0.7 + bl * 0.55, -hr * 0.16, 0), hp(hr * 0.7 + bl, -hr * 0.27, 0), hr * 0.18, hr * 0.08, Mat.Dark, hr * 0.05);    // the dark tip
    // the crest: a long blade of bone sweeping back from the skull
    if (o.crest > 0) b.cap(hp(-hr * 0.4, hr * 0.5, 0), hp(-hr * (1.2 + o.crest * 4), hr * (0.9 + o.crest * 1.0), 0), hr * 0.38, hr * 0.06, Mat.Dark, hr * 0.12);
    else b.ell(hp(-hr * 0.3, hr * 0.6, 0), hp(-hr * 1.0, hr * 0.9, 0), hr * 0.12, hr * 0.28, Mat.Dark, hr * 0.1);
    for (const z of [1, -1]) b.eye(hp(hr * 0.1, hr * 0.25, z * hr * 0.75), Math.max(hr * 0.2, 0.8), fr.dv(0.3, 0.1, z * 0.9), closed);
    void lerp3;
  };
}

Object.assign(SHOW, {
  'pteranodon': pterosaur({ span: 0.8, size: 0.85, beak: 0.5, crest: 0.8, neck: 0.4 }),
  'quetzalcoatlus': pterosaur({ span: 0.85, size: 0.85, beak: 0.7, crest: 0.0, neck: 1.0 }),
});
