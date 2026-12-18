// Birds of prey and owls, perched: a deep breast on feathered thighs and strong yellow legs with long black talons, the wings folded
// to the rump with the long flight feathers laid over the tail, and the head of each family: the eagle's flat brow, big hooked beak with
// a coloured cere; the vulture's small bare head on a bare neck above a ruff; the owl's round head with a flat facial disc, big forward
// eyes, a tiny hooked beak and (in the eagle owls) ear tufts.
import { type B, type Pose } from './build';
import { frame } from './hero';
import { Mat, type V3 } from './model';
import { SHOW, spline } from './showcase';
import { add, lerp, omega } from './vec';

interface RapO {
  kind: 'eagle' | 'vulture' | 'owl';
  tilt: number;       // 0 horizontal .. 1 upright
  body: number;       // breast radius share of L
  head: number; beak: number; neck: number; tail: number; wing: number;
  shrink?: number; white?: boolean; whiteBreast?: boolean; tufts?: boolean; ruff?: boolean; crest?: boolean; feathered?: boolean; bare?: boolean;
}

export function raptor(o: RapO): (b: B, p: Pose, L: number) => void {
  return (b, p, L0) => {
    const L = L0 * (o.shrink ?? 1);
    const walk = p.name === 'walk', eat = p.name === 'eat', sleep = p.name === 'sleep';
    const closed = sleep || (p.name === 'idle' && p.t < 0);
    const ph = p.t * omega(L);
    const turn = p.name === 'idle' && p.t > 0 ? Math.sin((Math.PI * p.t) / 2) : 0;
    const R = o.body * L;
    const legH = L * (o.kind === 'owl' ? 0.08 : 0.1) * (sleep ? 0.7 : 1);
    const bob = walk ? Math.abs(Math.sin(ph)) * L * 0.012 : 0;
    const y0 = legH + bob;
    const up = o.tilt;
    const rump: V3 = [-L * 0.16 * (1.2 - up * 0.4), y0 + L * 0.1, 0];
    const chest: V3 = [L * 0.04 + up * 0, y0 + L * (0.14 + up * 0.28) + R * 0.4, 0];
    // body and the pale breast
    b.ell(rump, chest, R * 0.95, R, Mat.Body, R * 0.5);
    b.ell(add(rump, [L * 0.04, R * 0.15, 0]), add(chest, [L * 0.02, -R * 0.1, 0]), R * 0.82, R * 0.85, o.white && !o.whiteBreast ? Mat.Body : Mat.Alt, R * 0.5);
    // trousers and legs
    const fl = o.feathered;
    for (const z of [1, -1]) {
      const q = ph + (z > 0 ? 0 : Math.PI);
      const sw = walk ? Math.sin(q) * L * 0.04 : 0, lift = walk ? Math.max(0, Math.cos(q)) * L * 0.025 : 0;
      const hip: V3 = [rump[0] + L * 0.12, rump[1] - R * 0.1, z * R * 0.55];
      const knee: V3 = [hip[0] + L * 0.03, hip[1] - L * 0.05, hip[2]];
      const foot: V3 = [hip[0] + L * 0.03 + sw, 0.4 + lift, z * R * 0.55];
      b.ell(add(hip, [-L * 0.02, R * 0.45, 0]), knee, R * 0.7, R * 0.7, fl ? Mat.Alt : Mat.Body, R * 0.3);
      b.cap(knee, foot, R * 0.26, R * 0.22, fl ? Mat.Alt : Mat.Flesh, 0.2);
      for (const a of [-0.5, 0, 0.5]) {
        const t: V3 = [foot[0] + L * 0.07, 0.3 + lift * 0.6, foot[2] + a * R * 0.5];
        b.cap(foot, t, R * 0.1 + 0.25, R * 0.07 + 0.2, fl ? Mat.Alt : Mat.Flesh, 0.1);
        b.cap(t, [t[0] + L * 0.015, 0.3 + lift * 0.6 - 0.2, t[2]], R * 0.06 + 0.15, 0.08, Mat.Dark, 0.05);   // the talon
      }
      b.cap(foot, [foot[0] - L * 0.05, 0.4 + lift, foot[2]], R * 0.09 + 0.2, R * 0.06 + 0.15, fl ? Mat.Alt : Mat.Flesh, 0.1);
    }
    // wings folded, tail
    const wl = o.wing * L;
    for (const z of [1, -1]) {
      const sh: V3 = [chest[0] - L * 0.02, chest[1] + R * 0.35, z * R * 0.78];
      const tip: V3 = [rump[0] - wl * 0.7, rump[1] - wl * 0.25 * (1 - up * 0.5) - L * 0.03, z * R * 0.55];
      b.ell(sh, tip, R * 0.55, R * 0.28, Mat.Accent, R * 0.2);
      b.ell(add(sh, [-wl * 0.15, -R * 0.2, z * 0.2]), add(tip, [L * 0.02, R * 0.25, 0]), R * 0.42, R * 0.18, Mat.Body, R * 0.15);
      b.cap(add(tip, [wl * 0.1, R * 0.4, 0]), add(tip, [-wl * 0.2, -R * 0.1, 0]), R * 0.16, R * 0.06, Mat.Dark, 0.1);   // the primaries
    }
    const tl = o.tail * L;
    b.ell(add(rump, [-L * 0.03, -R * 0.1, 0]), [rump[0] - tl, rump[1] - tl * 0.55 * (1 - up * 0.3) - R * 0.1, 0], R * 0.38, R * 0.1, o.white ? Mat.Alt : Mat.Accent, R * 0.1);
    // neck and head
    const hr = o.head * L;
    const lowered = eat ? 1 : 0;
    const sunk = sleep ? 1 : 0;
    const nl = o.neck * L;
    const base: V3 = [chest[0] + L * 0.01, chest[1] + R * 0.5, 0];
    const Hc: V3 = [base[0] + L * 0.06 + nl * 0.4 + lowered * L * 0.12, base[1] + nl + hr * 0.6 - lowered * (nl + L * 0.18) - sunk * (nl + hr * 0.5), 0];
    const nk = spline([base, [base[0] + nl * 0.1, base[1] + nl * 0.5, 0], [Hc[0] - hr * 0.4, Hc[1] - hr * 0.7, 0]], 3);
    for (let i = 0; i < nk.length - 1; i++) {
      const bare = o.kind === 'vulture';
      b.cap(nk[i], nk[i + 1], lerp(R * 0.7, hr * (bare ? 0.35 : 0.65), i / nk.length), lerp(R * 0.7, hr * (bare ? 0.35 : 0.65), (i + 1) / nk.length), bare && i > 0 ? Mat.Flesh : o.white ? Mat.Alt : Mat.Body, R * 0.2);
    }
    const fr = frame(Hc, turn * 0.8, (o.kind === 'owl' ? 0 : -0.25) - lowered * 0.5);
    const hp = fr.hp;
    const eye = (x: number, y: number, z: number, r: number, gz = 0.8): void => { b.eye(hp(x, y, z), Math.max(r, 0.9), fr.dv(0.5, 0, Math.sign(z) * gz), closed); };
    if (o.kind === 'owl') {
      b.ell(hp(-hr * 0.5, 0, 0), hp(hr * 0.3, 0, 0), hr * 1.0, hr * 0.92, Mat.Body, hr * 0.5);                    // the round head
      b.ell(hp(hr * 0.5, 0, -hr * 0.02), hp(hr * 0.85, 0, hr * 0.02), hr * 0.85, hr * 0.8, Mat.Alt, hr * 0.15);   // the facial disc
      for (const z of [1, -1]) {
        eye(hr * 0.8, hr * 0.08, z * hr * 0.42, hr * 0.3, 0.3);
        b.ball(hp(hr * 0.72, hr * 0.06, z * hr * 0.42), hr * 0.36, Mat.Accent, hr * 0.05);
        if (o.tufts) b.cap(hp(-hr * 0.1, hr * 0.7, z * hr * 0.55), hp(-hr * 0.3, hr * 1.75, z * hr * 0.75), hr * 0.2, hr * 0.04, Mat.Body, hr * 0.05);
      }
      b.cap(hp(hr * 0.95, -hr * 0.12, 0), hp(hr * 1.25, -hr * 0.3, 0), hr * 0.13, hr * 0.05, Mat.Dark, hr * 0.03);
    } else {
      b.ell(hp(-hr * 0.8, 0, 0), hp(hr * 0.5, -hr * 0.05, 0), hr * 0.62, hr * (o.kind === 'vulture' ? 0.5 : 0.58), o.kind === 'vulture' ? Mat.Flesh : o.white ? Mat.Alt : Mat.Body, hr * 0.3);
      const bl = o.beak * L;
      b.cap(hp(hr * 0.3, -hr * 0.05, 0), hp(hr * 0.3 + bl, -hr * 0.05, 0), hr * 0.5, hr * 0.32, Mat.Flesh, hr * 0.1);                  // the cere
      b.cap(hp(hr * 0.3 + bl, -hr * 0.05, 0), hp(hr * 0.35 + bl * 1.65, -hr * 0.5, 0), hr * 0.3, hr * 0.06, Mat.Bone, hr * 0.05);       // the hooked tip
      b.cap(hp(hr * 0.3, -hr * 0.4, 0), hp(hr * 0.3 + bl * 1.3, -hr * 0.4, 0), hr * 0.22, hr * 0.08, Mat.Bone, hr * 0.04);
      if (o.kind === 'eagle') b.cap(hp(hr * 0.2, hr * 0.38, -hr * 0.55), hp(hr * 0.2, hr * 0.38, hr * 0.55), hr * 0.2, hr * 0.2, o.white ? Mat.Alt : Mat.Body, hr * 0.1);   // the brow
      for (const z of [1, -1]) eye(hr * 0.35, hr * 0.12, z * hr * 0.5, hr * 0.17);
      if (o.ruff) b.ell(add(base, [-L * 0.02, R * 0.1, 0]), add(base, [L * 0.04, R * 0.2, 0]), R * 0.95, R * 0.55, Mat.Alt, R * 0.4);
      if (o.crest) for (let i = -2; i <= 2; i++) b.cap(hp(-hr * 0.5, hr * 0.4, i * hr * 0.1), hp(-hr * 1.2, hr * 1.3, i * hr * 0.22), hr * 0.1, 0.1, Mat.Body, 0.05);
    }
  };
}

Object.assign(SHOW, {
  'golden-eagle': raptor({ shrink: 0.82, kind: 'eagle', tilt: 0.6, body: 0.13, head: 0.09, beak: 0.07, neck: 0.07, tail: 0.3, wing: 0.42 }),
  'bald-eagle': raptor({ shrink: 0.82, white: true, kind: 'eagle', tilt: 0.6, body: 0.13, head: 0.095, beak: 0.08, neck: 0.07, tail: 0.28, wing: 0.42 }),
  'african-fish-eagle': raptor({ white: true, whiteBreast: true, kind: 'eagle', tilt: 0.65, body: 0.12, head: 0.09, beak: 0.07, neck: 0.06, tail: 0.24, wing: 0.38 }),
  'harpy-eagle': raptor({ shrink: 0.82, kind: 'eagle', tilt: 0.75, body: 0.14, head: 0.105, beak: 0.07, neck: 0.06, tail: 0.34, wing: 0.38, crest: true, feathered: true }),
  'cape-vulture': raptor({ kind: 'vulture', tilt: 0.6, body: 0.14, head: 0.075, beak: 0.07, neck: 0.1, tail: 0.2, wing: 0.38, ruff: true }),
  'bearded-vulture': raptor({ kind: 'vulture', tilt: 0.55, body: 0.12, head: 0.08, beak: 0.06, neck: 0.07, tail: 0.34, wing: 0.42 }),
  'andean-condor': raptor({ kind: 'vulture', tilt: 0.6, body: 0.14, head: 0.075, beak: 0.07, neck: 0.1, tail: 0.22, wing: 0.42, ruff: true }),
  'california-condor': raptor({ kind: 'vulture', tilt: 0.6, body: 0.13, head: 0.07, beak: 0.07, neck: 0.1, tail: 0.22, wing: 0.4, ruff: true }),
  'eurasian-eagle-owl': raptor({ kind: 'owl', tilt: 0.85, body: 0.17, head: 0.13, beak: 0.05, neck: 0.0, tail: 0.18, wing: 0.3, tufts: true, feathered: true }),
  'verreauxs-eagle-owl': raptor({ kind: 'owl', tilt: 0.85, body: 0.17, head: 0.13, beak: 0.05, neck: 0.0, tail: 0.18, wing: 0.3, tufts: true, feathered: true }),
  'snowy-owl': raptor({ kind: 'owl', tilt: 0.8, body: 0.18, head: 0.13, beak: 0.05, neck: 0.0, tail: 0.18, wing: 0.3, feathered: true }),
});
