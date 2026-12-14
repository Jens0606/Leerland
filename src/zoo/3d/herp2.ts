// Snakes, turtles and tortoises, frogs: the other half of the reptile and amphibian models (see herp.ts for the lizards).
import { type B, type Pose } from './build';
import { prof, teeth } from './anat';
import { frame } from './hero';
import { Mat, type V3 } from './model';
import { SHOW, spline, step } from './showcase';
import { toes } from './herp';
import { add, clamp, ik2, lerp, lerp3, norm, omega, sub } from './vec';

type Build = (b: B, p: Pose, L: number) => void;

// ---------------------------------------------------------------------------------------------------------- snakes
interface SnakeO {
  /** total length (share of L), body radius at its thickest (share of the length) */
  tot: number; r: number;
  /** head length (share of the length), half width and half height against its length */
  hl: number; hw: number; hh: number;
  /** how high the front of the body is held (share of the length), the hood, the eye size */
  rise?: number; hood?: number; eye?: number; waves?: number; amp?: number;
  /** a thick, short body with the tail suddenly thin, a ridge of keeled scales */
  stout?: boolean; horns?: boolean; lump?: boolean;
}

function snake(o: SnakeO): Build {
  return (b, p, L) => {
    const Lt = o.tot * L;
    const r0 = o.r * Lt;
    const walk = p.name === 'walk', eat = p.name === 'eat', sleep = p.name === 'sleep';
    const closed = sleep || (p.name === 'idle' && p.t < 0);
    const ph = p.t * omega(L);
    const turn = p.name === 'idle' && p.t > 0 ? Math.sin((Math.PI * p.t) / 2) : 0;
    const rise = sleep ? 0 : (o.rise ?? 0.04) * Lt * (eat ? 0.6 : 1);
    const n = 38;
    const rf = prof([[0, 0.5], [0.025, 0.72], [0.06, 0.62], [0.12, 0.72 + (o.hood ? -0.1 : 0)], [o.stout ? 0.3 : 0.4, 1], [o.stout ? 0.62 : 0.7, 0.88], [o.stout ? 0.8 : 0.88, o.stout ? 0.55 : 0.5], [0.95, 0.2], [1, 0.06]]);
    // the path on the ground: the heading wanders in a wave that runs down the body (or a coil when asleep)
    const pts: V3[] = [];
    const sr = rise > 0 ? 0.2 : 0;   // the part of the body that is lifted
    const waves = o.waves ?? 1.5;
    const A = (o.amp ?? 0.6) * (walk ? 1.35 : 1.15);
    let x = 0, z = 0;
    const gp: Array<[number, number]> = [];
    const ds = Lt / (n - 1);
    for (let i = 0; i < n; i++) {
      const s = i / (n - 1);
      gp.push([x, z]);
      let th: number;
      if (sleep) th = s * 2.0 * Math.PI * 1.9 + Math.PI * 0.2;
      else th = Math.sin(s * Math.PI * 2 * waves - (walk ? ph : 0) + p.seed * 6) * A * (0.25 + 0.75 * Math.min(1, s * 2.5)) * (1 - (s < sr ? (1 - s / sr) * 0.6 : 0)) + turn * 0.2 * (1 - s);
      const step2 = sleep ? ds * (0.45 + 0.4 * (1 - s)) : ds;
      x -= Math.cos(th) * step2 * (s < sr ? 0.35 : 1);
      z += Math.sin(th) * step2 * (s < sr ? 0.35 : 1);
    }
    const mx = gp.reduce((a, q) => a + q[0], 0) / n, mz = gp.reduce((a, q) => a + q[1], 0) / n;
    const baseIdx = Math.max(1, Math.round(sr * (n - 1)));
    for (let i = 0; i < n; i++) {
      const s = i / (n - 1);
      const rr = Math.max(rf(s) * r0, 0.35);
      let yy = rr + (sleep ? (i / n) * r0 * 1.8 : 0);
      let xx = gp[i][0] - mx, zz = gp[i][1] - mz;
      if (i < baseIdx) {
        const u = i / baseIdx;           // 0 at the head, 1 at the base of the lifted part
        yy = rr + rise * (1 - Math.pow(u, 1.5));
        xx = gp[baseIdx][0] - mx + rise * 0.3 * Math.pow(1 - u, 2.4);
        zz = gp[baseIdx][1] - mz + (gp[i][1] - gp[baseIdx][1]) * 0.4;
      }
      pts.push([xx, yy, zz]);
    }
    for (let i = 0; i < n - 1; i++) {
      const s0 = i / (n - 1), s1 = (i + 1) / (n - 1);
      b.cap(pts[i], pts[i + 1], Math.max(rf(s0) * r0, 0.35), Math.max(rf(s1) * r0, 0.3), Mat.Body, r0 * 0.5);
    }
    // the pale belly scutes show on the lower side
    for (let i = 4; i < n - 3; i += 2) { const s = i / (n - 1); b.ball([pts[i][0], Math.max(0.3, pts[i][1] - rf(s) * r0 * 0.72), pts[i][2]], rf(s) * r0 * 0.5, Mat.Alt, 0.3); }
    if (o.lump) for (let i = 8; i < 14; i++) b.ball(add(pts[i], [0, rf(i / (n - 1)) * r0 * 0.3, 0]), rf(i / (n - 1)) * r0 * 0.9, Mat.Body, r0 * 0.4);   // a recent meal
    // the head: wedge-shaped, with the eye, the nostril, the mouth line and the forked tongue
    const Hp = pts[0];
    const tg = norm(sub(pts[0], pts[3]));
    const yaw = Math.atan2(tg[2], tg[0]), pitch = Math.asin(clamp(tg[1], -0.9, 0.9)) * 0.8 - (eat ? 0.5 : 0) - (sleep ? 0.2 : 0);
    const hl = o.hl * Lt * 1.6;
    const fr = frame(Hp, yaw, pitch);
    const hp = fr.hp;
    const hw = hl * o.hw, hh = hl * o.hh;
    const jo = eat ? (Math.sin(p.t * 6) * 0.5 + 0.5) * hh * 0.7 : 0;
    b.ell(hp(-hl * 0.55, 0, 0), hp(hl * 0.35, -hh * 0.05, 0), hw, hh, Mat.Body, hh * 0.5);                       // the skull
    b.ell(hp(hl * 0.1, -hh * 0.1, 0), hp(hl * 0.62, -hh * 0.3, 0), hw * 0.72, hh * 0.72, Mat.Body, hh * 0.4);     // the snout
    b.ell(hp(-hl * 0.3, -hh * 0.65 - jo * 0.5, 0), hp(hl * 0.6, -hh * 0.62 - jo, 0), hw * 0.7, hh * 0.32, Mat.Alt, hh * 0.3);   // the lower jaw
    if (o.horns) for (const zz of [1, -1]) b.cap(hp(hl * 0.55, hh * 0.35, zz * hw * 0.25), hp(hl * 0.6, hh * 1.0, zz * hw * 0.25), 0.25, 0.08, Mat.Alt, 0.1);
    for (const zz of [1, -1]) {
      b.cap(hp(hl * 0.5, -hh * 0.45, zz * hw * 0.2), hp(-hl * 0.25, -hh * 0.5 - jo * 0.4, zz * hw * 0.9), 0.2, 0.2, Mat.Dark, 0.05);
      b.ball(hp(hl * 0.5, hh * 0.1, zz * hw * 0.22), 0.2, Mat.Dark, 0.05);
      b.ell(hp(hl * 0.05, hh * 0.52, zz * hw * 0.74), hp(hl * 0.42, hh * 0.46, zz * hw * 0.78), hh * 0.2, hh * 0.18, Mat.Body, 0.4);   // the brow scale
      b.eye(hp(hl * 0.22, hh * 0.3, zz * hw * 0.82), Math.max(hh * (o.eye ?? 0.34) * 0.75, 0.5), fr.dv(0.4, 0.2, zz * 0.9), closed);
    }
    if (eat || turn > 0.2 || (p.name === 'idle' && p.t > 0)) {
      const m0 = hp(hl * 0.5, -hh * 0.4, 0), m1 = hp(hl * 0.5 + hl * 0.5, -hh * 0.45, 0);
      b.cap(m0, m1, 0.25, 0.16, Mat.Flesh, 0.05);
      for (const zz of [1, -1]) b.cap(m1, add(m1, [fr.F[0] * hl * 0.2, fr.F[1] * hl * 0.2, zz * hl * 0.12]), 0.14, 0.07, Mat.Flesh, 0.05);
    }
    if (o.hood) {
      // the hood: the ribs of the neck spread into a broad flat fan behind the head
      const hs = o.hood * Lt;
      const c = pts[Math.round(baseIdx * 0.1)];
      b.ell([c[0] - hl * 0.3, c[1] + hs * 0.1, c[2]], [c[0] - hl * 0.3 - hs * 0.1, c[1] - hs * 1.0, c[2]], hs * 0.52, hs * 0.1, Mat.Body, hs * 0.08);
      b.ell([c[0] - hl * 0.2, c[1] - hs * 0.1, c[2]], [c[0] - hl * 0.25, c[1] - hs * 0.8, c[2]], hs * 0.4, hs * 0.08, Mat.Alt, hs * 0.06);
    }
  };
}

// ---------------------------------------------------------------------------------------------------------- turtles
interface TurtO {
  /** shell length (share of L), half width and half height against the half length */
  len: number; w: number; h: number;
  sea?: boolean; neck: number; head: number; legH?: number; legR?: number; keel?: boolean; spur?: number; high?: boolean;
}

function turtle(o: TurtO): Build {
  return (b, p, L) => {
    const Ls = o.len * L, hl = Ls / 2;
    const Ws = hl * o.w, Hs = hl * o.h;
    const walk = p.name === 'walk', eat = p.name === 'eat', sleep = p.name === 'sleep';
    const closed = sleep || (p.name === 'idle' && p.t < 0);
    const ph = p.t * omega(L) * (o.sea ? 1 : 0.8);
    const turn = p.name === 'idle' && p.t > 0 ? Math.sin((Math.PI * p.t) / 2) : 0;
    const lh = o.sea ? Hs * 0.9 + 1 : (o.legH ?? 0.18) * Ls;
    const hy = lh + Hs * (o.sea ? 0.3 : 0.55) + (walk && !o.sea ? Math.abs(Math.sin(ph)) * 0.2 : 0);
    // the shell: a domed carapace over a flat plastron, the horny scutes as low bumps in rows
    b.ell([-hl, hy, 0], [hl, hy, 0], Ws, Hs, Mat.Body, Ws * 0.3);
    b.ell([-hl * 0.97, hy - Hs * 0.35, 0], [hl * 0.97, hy - Hs * 0.35, 0], Ws * 1.02, Hs * 0.62, Mat.Body2, Ws * 0.2);
    b.ell([-hl * 0.85, hy - Hs * 0.62, 0], [hl * 0.85, hy - Hs * 0.62, 0], Ws * 0.88, Hs * 0.3, Mat.Alt, Ws * 0.15);
    if (o.sea) b.ell([-hl * 0.6, hy, 0], [-hl * 1.08, hy - Hs * 0.25, 0], Ws * 0.45, Hs * 0.7, Mat.Body, Ws * 0.2);
    const top = (x: number, z: number): number => hy + Hs * Math.sqrt(Math.max(0.02, 1 - (x / hl) * (x / hl) - (z / Ws) * (z / Ws)));
    const sr = Math.max(hl * 0.13, 0.8);
    for (const x of [0.58, 0.29, 0, -0.29, -0.58]) b.ball([x * hl, top(x * hl, 0) - sr * 0.8, 0], sr * 1.0, Mat.Body, sr * 0.5);
    for (const z of [1, -1]) {
      for (const x of [0.42, 0.14, -0.14, -0.42]) b.ball([x * hl, top(x * hl, z * Ws * 0.55) - sr * 0.8, z * Ws * 0.55], sr * 1.0, Mat.Body, sr * 0.5);
      for (let i = 0; i < 8; i++) { const x = lerp(0.8, -0.8, i / 7) * hl; const zz = z * Ws * Math.sqrt(Math.max(0.05, 1 - (x / hl) * (x / hl))) * 0.93; b.ball([x, hy + Hs * 0.0, zz], sr * 0.6, Mat.Accent, sr * 0.3); }
    }
    if (o.keel) for (const x of [0.58, 0.29, 0, -0.29, -0.58]) b.ell([x * hl + hl * 0.1, top(x * hl, 0) + sr * 0.1, 0], [x * hl - hl * 0.1, top(x * hl, 0) + sr * 0.35, 0], 0.4, sr * 0.55, Mat.Body, 0.2);
    // the head on its neck: pulled in a little when asleep, stretched forward and down to eat
    const nl = o.neck * Ls * (sleep ? 0.5 : eat ? 1.15 : 1);
    const N0: V3 = [hl * 0.88, hy + Hs * 0.1, 0];
    const dir = eat ? [0.9, -0.35] : sleep ? [0.9, 0.0] : o.high ? [0.55, 0.75] : [0.85, 0.2];
    const yaw = turn * 0.5;
    const H: V3 = [N0[0] + dir[0] * nl * Math.cos(yaw), Math.max(N0[1] + dir[1] * nl, o.head * Ls), Math.sin(yaw) * nl * dir[0]];
    const mid: V3 = lerp3(N0, H, 0.5);
    const nr = o.head * Ls * (o.sea ? 0.75 : 0.65);
    b.cap(N0, mid, nr * 1.1, nr * 0.95, Mat.Accent, nr * 0.5);
    b.cap(mid, H, nr * 0.95, nr * 0.85, Mat.Accent, nr * 0.5);
    const hr = o.head * Ls;
    const fr = frame(H, yaw * 0.6, dir[1] * 0.5);
    const hp = fr.hp;
    b.ell(hp(-hr * 0.7, 0, 0), hp(hr * 0.6, -hr * 0.05, 0), hr * 0.8, hr * 0.78, Mat.Accent, hr * 0.4);   // the skull
    b.ell(hp(hr * 0.3, -hr * 0.1, 0), hp(hr * 1.0, -hr * 0.2, 0), hr * 0.55, hr * 0.5, Mat.Accent, hr * 0.3);   // the snout
    b.ell(hp(hr * 0.5, -hr * 0.35, 0), hp(hr * 1.1, -hr * 0.4, 0), hr * 0.45, hr * 0.28, Mat.Bone, hr * 0.1);   // the horny beak
    for (const z of [1, -1]) {
      b.cap(hp(hr * 1.05, -hr * 0.35, z * hr * 0.1), hp(hr * 0.1, -hr * 0.45, z * hr * 0.7), 0.2, 0.2, Mat.Dark, 0.05);
      b.ball(hp(hr * 1.0, hr * 0.12, z * hr * 0.2), 0.22, Mat.Dark, 0.05);
      b.eye(hp(hr * 0.35, hr * 0.28, z * hr * 0.68), Math.max(hr * 0.2, 0.7), fr.dv(0.4, 0.2, z * 0.9), closed);
    }
    // limbs: flippers (sea turtles: big paddles beating under the shell) or columns with scaly skin and blunt claws
    if (o.sea) {
      for (const z of [1, -1]) {
        const flap = Math.sin(ph * 0.9 + (z > 0 ? 0 : 0.4)) * (walk ? 1 : 0.2);
        const r0: V3 = [hl * 0.35, hy - Hs * 0.15, z * Ws * 0.85];
        const tip: V3 = [hl * 0.05, hy - Hs * 0.1 + flap * hl * 0.45, z * (Ws + hl * 0.8)];
        b.ell(r0, tip, hl * 0.2, 0.6 + hl * 0.03, Mat.Accent, 0.8);
        b.ell(lerp3(r0, tip, 0.15), lerp3(r0, tip, 0.85), hl * 0.12, 0.45, Mat.Alt, 0.3);
        b.ball(lerp3(r0, tip, 0.98), 0.5, Mat.Bone, 0.05);   // the claw
        const r1: V3 = [-hl * 0.6, hy - Hs * 0.2, z * Ws * 0.6];
        b.ell(r1, [-hl * 0.95, hy - Hs * 0.2 - flap * hl * 0.06, z * (Ws * 0.9 + hl * 0.3)], hl * 0.1, 0.5, Mat.Accent, 0.5);
      }
      b.cap([-hl * 0.9, hy - Hs * 0.2, 0], [-hl * 1.1, hy - Hs * 0.3, 0], hl * 0.07, hl * 0.02, Mat.Accent, 0.2);
    } else {
      const legR = (o.legR ?? 0.14) * Ls;
      for (const z of [1, -1]) for (const front of [true, false]) {
        const hx = front ? hl * 0.55 : -hl * 0.55;
        const hip: V3 = [hx, hy - Hs * 0.45, z * Ws * 0.62];
        let fx = hx + (front ? hl * 0.08 : -hl * 0.02), fy = 0.2;
        if (walk) { const s = step(ph, front === (z > 0) ? 0 : 0.5, 0.72); fx += s.dx * hl * 0.45; fy += s.lift * lh * 0.4; }
        const foot: V3 = [fx, fy, z * (Ws * 0.78)];
        b.ell(hip, foot, legR * 1.1, legR * 1.15, Mat.Accent, legR * 0.5);
        b.cap(hip, [foot[0], foot[1] + legR * 0.4, foot[2]], legR * 1.15, legR * 1.0, Mat.Accent, legR * 0.6);
        for (let i = 0; i < 4; i++) b.ball([foot[0] + legR * 0.9, foot[1] + legR * 0.45, foot[2] + (i - 1.5) * legR * 0.5], legR * 0.3, Mat.Bone, 0.1);
        for (let i = 0; i < 3; i++) b.ball([hip[0] + legR * 0.5, lerp(hip[1], foot[1], 0.25 + i * 0.22), hip[2] + z * legR * 0.6], legR * 0.4, Mat.Body2, 0.2);   // scales on the leg
      }
      b.cap([-hl * 0.95, hy - Hs * 0.5, 0], [-hl * 1.12, hy - Hs * 0.7, 0], hl * 0.07, hl * 0.02, Mat.Accent, 0.2);
    }
  };
}

// ---------------------------------------------------------------------------------------------------------- frogs
interface FrogO {
  /** body length (share of L), half height and width as shares of the length */
  len: number; h: number; w: number;
  tree?: boolean; dart?: boolean; eye: number; legK: number; flank?: boolean;
}

function frog(o: FrogO): Build {
  return (b, p, L) => {
    const Lf = o.len * L;
    const walk = p.name === 'walk', eat = p.name === 'eat', sleep = p.name === 'sleep';
    const closed = sleep || (p.name === 'idle' && p.t < 0);
    const ph = p.t * omega(L);
    const turn = p.name === 'idle' && p.t > 0 ? Math.sin((Math.PI * p.t) / 2) : 0;
    const hop = walk ? Math.max(0, Math.sin(ph)) : 0;       // 0 sitting, 1 in the air with the legs stretched
    const H = o.h * Lf, W = o.w * Lf;
    const by = H * (o.dart ? 1.7 : 1.15) + hop * Lf * 0.3 + (sleep ? -H * 0.3 : 0);
    const pitch = o.dart ? 0.3 : 0.18;
    // the body: a plump pear, high at the back, the throat pouch and the belly
    b.ell([-Lf * 0.42, by + Lf * 0.04, 0], [Lf * 0.3, by - Lf * 0.02 + pitch * 0.0 + Lf * 0.04 * (o.dart ? 1 : 0), 0], W, H, Mat.Body, H * 0.8);
    b.ell([-Lf * 0.3, by - H * 0.55, 0], [Lf * 0.3, by - H * 0.5, 0], W * 0.85, H * 0.5, Mat.Alt, H * 0.5);
    const pulse = 1 + Math.sin(p.t * 5) * 0.08;
    b.ell([Lf * 0.2, by - H * 0.5, 0], [Lf * 0.42, by - H * 0.45, 0], W * 0.62 * pulse, H * 0.5 * pulse, Mat.Alt, H * 0.4);   // the throat
    // the head: broad, short, a wide mouth, bulging eyes, a round eardrum behind each
    const Hc: V3 = [Lf * 0.34, by + H * 0.35 + (o.dart ? Lf * 0.05 : 0), 0];
    const hr = Lf * 0.3;
    const yaw = turn * 0.6;
    const fr = frame(Hc, yaw, -0.05 - (eat ? 0.3 : 0));
    const hp = fr.hp;
    b.ell(hp(-hr * 0.7, 0, 0), hp(hr * 0.6, -hr * 0.1, 0), hr * 0.62 * (o.w / 0.28), hr * 0.42, Mat.Body, hr * 0.3);
    b.ell(hp(hr * 0.1, -hr * 0.1, 0), hp(hr * 0.85, -hr * 0.18, 0), hr * 0.46, hr * 0.3, Mat.Body, hr * 0.25);
    const jo = eat ? (Math.sin(p.t * 6) * 0.5 + 0.5) * hr * 0.25 : 0;
    b.ell(hp(hr * 0.0, -hr * 0.34 - jo * 0.4, 0), hp(hr * 0.8, -hr * 0.34 - jo, 0), hr * 0.42, hr * 0.14, Mat.Alt, hr * 0.15);
    for (const z of [1, -1]) {
      b.cap(hp(hr * 0.88, -hr * 0.22, z * hr * 0.1), hp(-hr * 0.3, -hr * 0.28, z * hr * 0.55), 0.2, 0.2, Mat.Dark, 0.05);
      b.ball(hp(hr * 0.85, hr * 0.04, z * hr * 0.18), 0.2, Mat.Dark, 0.05);
      const er = Math.max(hr * o.eye, 0.9);
      b.ball(hp(hr * 0.1, hr * 0.38, z * hr * 0.42), er * 1.08, Mat.Body, er * 0.3);
      if (o.tree) { b.ball(hp(hr * 0.16, hr * 0.4, z * hr * 0.5), er * 1.0, Mat.Flesh, 0.1); b.eye(hp(hr * 0.22, hr * 0.42, z * hr * 0.55), er * 0.82, fr.dv(0.3, 0.3, z * 0.9), closed); }
      else b.eye(hp(hr * 0.2, hr * 0.42, z * hr * 0.5), er * 0.95, fr.dv(0.3, 0.3, z * 0.9), closed);
      b.ball(hp(-hr * 0.2, hr * 0.0, z * hr * 0.66), hr * 0.12 + 0.2, Mat.Alt, 0.05);   // the eardrum
    }
    // the legs: hind legs folded in a Z (thigh forward, shin back, a long webbed foot), front legs straight, four fingers with pads
    const pad = o.tree || o.dart;
    for (const z of [1, -1]) {
      const sw = z * (W + Lf * 0.04);
      const hip: V3 = [-Lf * 0.3, by - H * 0.2, z * W * 0.85];
      const stretch = hop;
      const knee: V3 = [lerp(-Lf * 0.02, -Lf * 0.5, stretch), lerp(by - H * 0.1, by - H * 0.3, stretch), z * (W + Lf * 0.1 * o.legK * (1 - stretch * 0.7))];
      const ankle: V3 = [lerp(-Lf * 0.42, -Lf * 0.78, stretch), lerp(Lf * 0.05, by - H * 0.9, stretch), z * (W + Lf * 0.1 * (1 - stretch * 0.6))];
      b.ell(hip, knee, Lf * 0.085 * o.legK, Lf * 0.1 * o.legK, Mat.Body, Lf * 0.04);
      b.cap(knee, ankle, Lf * 0.055 * o.legK, Lf * 0.035 * o.legK, Mat.Body, Lf * 0.03);
      b.ball(ankle, Lf * 0.035 * o.legK, Mat.Body, 0.4);
      const toe0: V3 = [ankle[0] + Lf * 0.1, Math.max(0.5, ankle[1] * 0.4), ankle[2]];
      const tip: V3 = lerp(0, 1, stretch) > 0.5 ? [ankle[0] - Lf * 0.25, Math.max(0.5, ankle[1] - Lf * 0.1), ankle[2]] : [ankle[0] + Lf * 0.28 * o.legK, 0.6, ankle[2] + z * Lf * 0.04];
      void toe0;
      for (let i = 0; i < 4; i++) { const f = (i - 1.5) * 0.4; const q: V3 = [tip[0] + (tip[0] > ankle[0] ? 1 : -1) * Lf * 0.03, tip[1], tip[2] + f * Lf * 0.1]; b.cap(ankle, q, Lf * 0.014 + 0.15, Lf * 0.012 + 0.12, pad ? Mat.Flesh : Mat.Body, 0.1); if (pad) b.ball(q, Lf * 0.026 + 0.2, Mat.Flesh, 0.1); }
      // front leg and hand
      const sh: V3 = [Lf * 0.2, by - H * 0.3, z * W * 0.8];
      const hand: V3 = [Lf * 0.28 + (hop > 0.4 ? Lf * 0.12 : 0), hop > 0.4 ? by - H * 1.3 : 0.5, z * (W + Lf * 0.03)];
      const el: V3 = [lerp(sh[0], hand[0], 0.4) - Lf * 0.05, lerp(sh[1], hand[1], 0.5), z * (W + Lf * 0.08)];
      b.cap(sh, el, Lf * 0.045, Lf * 0.035, Mat.Body, Lf * 0.03);
      b.cap(el, hand, Lf * 0.035, Lf * 0.028, Mat.Body, Lf * 0.02);
      for (let i = 0; i < 4; i++) { const f = (i - 1.5) * 0.4; const q: V3 = [hand[0] + Lf * 0.07, Math.max(0.4, hand[1] * 0.5), hand[2] + f * Lf * 0.08]; b.cap(hand, q, Lf * 0.012 + 0.12, Lf * 0.01 + 0.1, pad ? Mat.Flesh : Mat.Body, 0.1); if (pad) b.ball(q, Lf * 0.022 + 0.18, Mat.Flesh, 0.1); }
      void sw;
    }
    if (o.flank) for (const z of [1, -1]) {
      // the blue flank with the cream stripes of the red-eyed tree frog
      b.ell([-Lf * 0.3, by - H * 0.05, z * W * 0.93], [Lf * 0.1, by - H * 0.1, z * W * 0.93], 0.4, H * 0.5, Mat.Accent, 0.3);
      for (let i = 0; i < 3; i++) b.ell([-Lf * (0.25 - i * 0.12), by + H * 0.4, z * W * 0.88], [-Lf * (0.25 - i * 0.12), by - H * 0.5, z * W * 0.92], 0.35, 0.3, Mat.Alt, 0.1);
    }
  };
}

Object.assign(SHOW, {
  'king-cobra': snake({ tot: 1.0, r: 0.032, hl: 0.055, hw: 0.45, hh: 0.34, rise: 0.3, hood: 0.15, waves: 1.2, amp: 0.5, eye: 0.3 }),
  'black-mamba': snake({ tot: 1.0, r: 0.02, hl: 0.06, hw: 0.32, hh: 0.3, rise: 0.1, waves: 1.6, amp: 0.55, eye: 0.38 }),
  'puff-adder': snake({ tot: 0.8, r: 0.055, hl: 0.075, hw: 0.62, hh: 0.34, rise: 0.0, waves: 1.0, amp: 0.7, stout: true, horns: true, eye: 0.28 }),
  'southern-african-python': snake({ tot: 1.0, r: 0.04, hl: 0.06, hw: 0.45, hh: 0.34, rise: 0.05, waves: 1.3, amp: 0.65, stout: true, lump: true, eye: 0.26 }),
  'reticulated-python': snake({ tot: 1.1, r: 0.03, hl: 0.055, hw: 0.4, hh: 0.3, rise: 0.04, waves: 1.8, amp: 0.55, eye: 0.28 }),
  'green-anaconda': snake({ tot: 1.0, r: 0.048, hl: 0.06, hw: 0.5, hh: 0.34, rise: 0.04, waves: 1.2, amp: 0.7, stout: true, eye: 0.24 }),
  'green-sea-turtle': turtle({ len: 0.52, w: 0.78, h: 0.36, sea: true, neck: 0.14, head: 0.095 }),
  'loggerhead-turtle': turtle({ len: 0.52, w: 0.72, h: 0.4, sea: true, neck: 0.12, head: 0.115, keel: true }),
  'leopard-tortoise': turtle({ len: 0.4, w: 0.72, h: 0.6, neck: 0.2, head: 0.09, legH: 0.16, legR: 0.1 }),
  'galapagos-tortoise': turtle({ len: 0.5, w: 0.74, h: 0.55, neck: 0.3, head: 0.08, legH: 0.2, legR: 0.095, high: true }),
  'red-eyed-tree-frog': frog({ len: 0.5, h: 0.13, w: 0.14, tree: true, eye: 0.16, legK: 1.0, flank: true }),
  'poison-dart-frog': frog({ len: 0.42, h: 0.12, w: 0.12, dart: true, eye: 0.14, legK: 0.9 }),
});
void lerp3; void clamp; void toes; void teeth; void ik2; void spline;
