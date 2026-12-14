// Sea animals, part two: bony fish (clownfish, blue tang), seals and sea lions, the manatee, rays, and the swimming reptiles.
import { bodyAlong, hfin, type Spine, sweptFin, teeth, vfin } from './anat';
import { Mat, type V3 } from './model';
import { eyes, type Build, paint, scale, surf, swimmer } from './sea';
import { SHOW } from './showcase';
import { add, lerp, lerp3, omega, sub } from './vec';

// ---------------------------------------------------------------------------------------------------------- bony fish
interface FishO { len: number; deep: number; wide: number; tang?: boolean }

function fish(o: FishO): Build {
  return (b, p, L) => {
    const Lb = o.len * L;
    const ryK: Array<[number, number]> = o.tang
      ? [[0, 0.06], [0.04, 0.5], [0.15, 0.82], [0.4, 1], [0.62, 0.9], [0.8, 0.5], [0.92, 0.22], [1, 0.2]]
      : [[0, 0.1], [0.03, 0.55], [0.12, 0.85], [0.35, 1], [0.6, 0.86], [0.8, 0.5], [0.92, 0.3], [1, 0.26]];
    const w = swimmer(b, p, Lb, L, scale(ryK, o.deep), scale(ryK, o.wide), { amp: 0.06, lag: 3.4, cy: Lb * 0.35 });
    const { P, ry, rz } = w;
    bodyAlong(b, w.S, 9, Mat.Body, Lb * 0.06);
    const top = (t: number): V3 => [P(t)[0], P(t)[1] + ry(t) * 0.92, P(t)[2]];
    const bot = (t: number): V3 => [P(t)[0], P(t)[1] - ry(t) * 0.92, P(t)[2]];
    const finLeaf = (t0: number, t1: number, h: number, lean: number, belly: boolean, mat: number): void => {
      const A = belly ? bot(t0) : top(t0), C = belly ? bot(t1) : top(t1);
      const sg = belly ? -1 : 1;
      b.ell([A[0], A[1] + sg * h * 0.35, A[2]], [C[0] - lean, C[1] + sg * h * 0.35, C[2]], 0.3, h * 0.65, mat, 0.5);
    };
    if (o.tang) {
      // a high, round-backed disc: big dorsal and anal fins running most of the length, a crescent tail and a dark palette on the flank
      paint(w, [[0.22, 0.62], [0.4, 0.74], [0.58, 0.6], [0.74, 0.34], [0.88, 0.12]], ry(0.4) * 0.17, Mat.Dark);
      paint(w, [[0.36, 0.55], [0.4, 0.15], [0.48, -0.18], [0.6, -0.12], [0.72, 0.05]], ry(0.4) * 0.12, Mat.Dark);
      for (const z of [1, -1]) {
        const pf = surf(w, 0.26, -0.3, 0.85 * z);
        hfin(b, pf, [pf[0] - Lb * 0.1, pf[1] - Lb * 0.035, pf[2] + z * Lb * 0.08], Lb * 0.045, 0.3, Mat.Accent, 0.3);
      }
      finLeaf(0.2, 0.8, Lb * 0.12, Lb * 0.06, false, Mat.Alt);
      finLeaf(0.42, 0.8, Lb * 0.1, Lb * 0.05, true, Mat.Alt);
    } else {
      // dorsal fin: a spiny front part and a lower soft part behind it; anal fin; pectorals and pelvics, all edged in the body's orange
      finLeaf(0.15, 0.4, Lb * 0.17, Lb * 0.04, false, Mat.Accent);
      finLeaf(0.4, 0.8, Lb * 0.11, Lb * 0.05, false, Mat.Accent);
      finLeaf(0.58, 0.8, Lb * 0.1, Lb * 0.04, true, Mat.Accent);
      for (const z of [1, -1]) {
        const pf = surf(w, 0.3, -0.25, 0.85 * z);
        hfin(b, pf, [pf[0] - Lb * 0.07, pf[1] - Lb * 0.03, pf[2] + z * Lb * 0.06], Lb * 0.06, 0.3, Mat.Accent, 0.3);
        const pv = surf(w, 0.4, -0.85, 0.5 * z);
        hfin(b, pv, [pv[0] - Lb * 0.05, pv[1] - Lb * 0.05, pv[2] + z * Lb * 0.03], Lb * 0.025, 0.25, Mat.Accent, 0.3);
      }
    }
    // the eye: large, close to the snout; a small mouth that opens a little when eating
    const er = Math.max(ry(0.1) * (o.tang ? 0.2 : 0.3), 0.95);
    eyes(w, 0.1, 0.22, 0.84, er);
    const m = P(0.0);
    b.ell([m[0] + 0.2, m[1] - ry(0.04) * 0.3, m[2]], [m[0] - Lb * 0.04, m[1] - ry(0.05) * 0.35, m[2]], rz(0.04) * 0.6, 0.35, Mat.Dark, 0.1);
    if (o.tang) { const t = P(0.0); b.cap([t[0] - Lb * 0.02, t[1], t[2]], [t[0] + Lb * 0.05, t[1] - ry(0.05) * 0.25, t[2]], ry(0.06) * 0.35, ry(0.02) * 0.3, Mat.Body, 0.4); }
    // the gill cover: a curved ridge behind the eye
    for (const z of [1, -1]) {
      const a = surf(w, 0.19, 0.6, 0.96 * z), c = surf(w, 0.2, -0.5, 0.96 * z);
      b.cap(a, c, 0.3, 0.3, Mat.Dark, 0.1);
    }
    // the tail: a fan of rays (round for the clownfish, a crescent with two points for the tang)
    const R = P(0.95);
    const sw = Math.sin(w.ph - 3.4 + 0.6) * Lb * 0.04 * (w.walk ? 1 : 0.3);
    const tl = Lb * (o.tang ? 0.2 : 0.2);
    if (o.tang) {
      vfin(b, [R[0] + 0.3, R[1], R[2]], [R[0] - tl * 0.8, R[1] + tl * 0.95, R[2] - sw], Lb * 0.03, 0.3, Mat.Accent, 0.5);
      vfin(b, [R[0] + 0.3, R[1], R[2]], [R[0] - tl * 0.8, R[1] - tl * 0.95, R[2] - sw], Lb * 0.03, 0.3, Mat.Accent, 0.5);
      vfin(b, [R[0] + 0.3, R[1], R[2]], [R[0] - tl * 0.5, R[1], R[2] - sw * 0.7], Lb * 0.025, 0.3, Mat.Accent, 0.5);
    } else {
      for (let i = -2; i <= 2; i++) vfin(b, [R[0] + 0.3, R[1], R[2]], [R[0] - tl * (1 - Math.abs(i) * 0.12), R[1] + i * tl * 0.3, R[2] - sw], Lb * 0.03, 0.28, Mat.Accent, 0.6);
    }
  };
}

// ---------------------------------------------------------------------------------------------------------- seals
interface SealO {
  len: number; ry: number; rz: number;
  /** head radius and muzzle length, as shares of the body length */
  head: number; snout: number; neck: number;
  fore: number; ears?: boolean; tusks?: boolean; whisk?: number; leopard?: boolean; walrus?: boolean;
}

function seal(o: SealO): Build {
  return (b, p, L) => {
    const Lb = o.len * L;
    const hk = o.head / o.ry;
    const nk = Math.max(0.62, hk * o.neck);
    const ryK: Array<[number, number]> = [[0, 0.1 * hk], [0.05, 0.4 * hk], [0.11, nk * 0.8], [0.2, 0.88], [0.42, 1], [0.62, 0.94], [0.8, 0.56], [0.94, 0.3], [1, 0.22]];
    const rzK: Array<[number, number]> = ryK.map(([t, v]) => [t, v * (o.rz / o.ry) * (t < 0.12 ? 0.92 : 1)] as [number, number]);
    const w = swimmer(b, p, Lb, L, scale(ryK, o.ry), scale(rzK, o.ry), { vertical: true, amp: 0.03, lag: 2.8, cy: Lb * 0.24 });
    const { P, ry, rz } = w;
    bodyAlong(b, w.S, 11, Mat.Body, Lb * 0.05);
    // a pale belly and throat
    const S2: Spine = { at: (t) => add(P(t), [0, -ry(t) * 0.5, 0]), ry: (t) => ry(t) * 0.55, rz: (t) => rz(t) * 0.98 + 0.1 };
    bodyAlong(b, S2, 8, Mat.Alt, Lb * 0.03, 0.12, 0.85);
    // the head: a muzzle with the whisker pad, the nose, the mouth line
    const hr = o.head * Lb;
    const H = add(P(0.07), [0, hr * 0.12, 0]);
    const mz = o.snout * Lb;
    b.ell([H[0] + hr * 0.75, H[1], 0], [H[0] - hr * 0.8, H[1] - hr * 0.1, 0], hr * 0.95, hr * 1.0, Mat.Body, hr * 0.4);
    b.ell([H[0] + hr * 0.1, H[1] - hr * 0.1, 0], [H[0] + hr * 0.5 + mz, H[1] - hr * (o.leopard ? 0.2 : 0.3), 0], hr * (o.walrus ? 0.9 : o.leopard ? 0.75 : 0.62), hr * (o.leopard ? 0.5 : 0.6), Mat.Body, hr * 0.35);
    const tip: V3 = [H[0] + hr * 0.5 + mz * 1.0, H[1] - hr * 0.28, 0];
    b.ell([tip[0] - hr * 0.25, tip[1] - hr * 0.05, 0], [tip[0] + hr * 0.05, tip[1] - hr * 0.1, 0], hr * 0.55, hr * 0.28, Mat.Alt, hr * 0.15);   // the pad that carries the whiskers
    b.ell([tip[0] + hr * 0.12, tip[1] + hr * 0.14, -hr * 0.18], [tip[0] + hr * 0.12, tip[1] + hr * 0.14, hr * 0.18], hr * 0.12 + 0.2, hr * 0.13 + 0.2, Mat.Dark, hr * 0.05);   // the nose
    for (const z of [1, -1]) {
      b.cap([tip[0], tip[1] - hr * 0.25, z * hr * 0.1], [H[0] + hr * 0.15, H[1] - hr * 0.5, z * hr * 0.55], 0.28, 0.28, Mat.Dark, 0.05);   // the mouth line
      const er = Math.max(hr * (o.walrus ? 0.16 : o.leopard ? 0.14 : 0.22), 0.95);
      b.eye([H[0] + hr * (o.leopard ? 0.25 : 0.45), H[1] + hr * 0.22, z * hr * 0.76], er, [0.5, 0.1, z * 0.85], w.closed);
      // whiskers
      const wl = (o.whisk ?? 0.8) * hr;
      for (let i = 0; i < 4; i++) b.cap([tip[0] - hr * 0.2 + i * 0.04 * hr, tip[1] - hr * 0.08 + (i - 1.5) * hr * 0.1, z * hr * 0.4], [tip[0] - hr * 0.1 - wl * 0.5, tip[1] - hr * 0.15 + (i - 1.5) * wl * 0.3, z * (hr * 0.4 + wl * 0.8)], 0.22, 0.1, Mat.Bone, 0.05);
      if (o.ears) b.cap([H[0] - hr * 0.2, H[1] + hr * 0.55, z * hr * 0.7], [H[0] - hr * 0.7, H[1] + hr * 0.75, z * hr * 0.85], hr * 0.2, hr * 0.06, Mat.Body, 0.1);
      if (o.tusks) b.cap([tip[0] - hr * 0.5, tip[1] - hr * 0.25, z * hr * 0.4], [tip[0] - hr * 0.5 - hr * 0.35, tip[1] - hr * 2.3, z * hr * 0.5], hr * 0.2, hr * 0.07, Mat.Bone, 0.1);
    }
    if (o.walrus) for (let i = 0; i < 4; i++) b.ball([H[0] - hr * 0.3 - i * hr * 0.5, H[1] - hr * 0.3, 0], hr * 0.8, Mat.Body, hr * 0.4);   // the folds of the neck
    // flippers: fore flippers out to the side and back, hind flippers trailing together
    const fl = o.fore * Lb;
    for (const z of [1, -1]) {
      const r = surf(w, 0.2, -0.55, 0.8 * z);
      const beat = Math.sin(w.ph * 0.9 + (z > 0 ? 0 : 1)) * (w.walk ? fl * 0.1 : 0);
      hfin(b, r, [r[0] - fl * 0.75, r[1] - fl * 0.28 + beat, r[2] + z * fl * 0.7], fl * (o.walrus ? 0.25 : 0.2), Math.max(0.35, Lb * 0.007), Mat.Body, 0.5);
      const Rr = P(0.97);
      const hl = Lb * 0.17;
      hfin(b, [Rr[0] + 1.5, Rr[1], Rr[2]], [Rr[0] - hl, Rr[1] + Math.sin(w.ph) * (w.walk ? hl * 0.1 : 0), z * hl * 0.55], hl * 0.28, 0.35, Mat.Body, 0.6);
    }
  };
}

// ---------------------------------------------------------------------------------------------------------- the manatee
function manatee(): Build {
  return (b, p, L) => {
    const Lb = 0.8 * L;
    const ryK: Array<[number, number]> = [[0, 0.2], [0.03, 0.58], [0.1, 0.82], [0.25, 0.97], [0.5, 1], [0.72, 0.82], [0.88, 0.58], [1, 0.5]];
    const w = swimmer(b, p, Lb, L, scale(ryK, 0.12), scale(ryK, 0.135), { vertical: true, amp: 0.03, lag: 2.5, cy: Lb * 0.22 });
    const { P, ry, rz } = w;
    bodyAlong(b, w.S, 10, Mat.Body, Lb * 0.06);
    // a short downturned snout with a bristly pad and a split upper lip, tiny eyes, the broad round paddle
    const H = P(0.03);
    b.ell([H[0] + Lb * 0.03, H[1] - ry(0.03) * 0.15, 0], [H[0] - Lb * 0.01, H[1] - ry(0.03) * 0.55, 0], rz(0.04) * 0.78, ry(0.04) * 0.7, Mat.Body, Lb * 0.03);
    b.ell([H[0] + Lb * 0.015, H[1] - ry(0.03) * 0.5, 0], [H[0] - Lb * 0.015, H[1] - ry(0.03) * 0.52, 0], rz(0.04) * 0.7, ry(0.04) * 0.25, Mat.Alt, 0.5);
    for (const z of [1, -1]) {
      b.ball([H[0] + Lb * 0.012, H[1] - ry(0.03) * 0.5, z * rz(0.04) * 0.32], Lb * 0.014 + 0.2, Mat.Dark, 0.1);
      const bristle = 5;
      for (let i = 0; i < bristle; i++) b.cap([H[0] + Lb * 0.03, H[1] - ry(0.03) * 0.5, z * rz(0.04) * (0.1 + i * 0.12)], [H[0] + Lb * 0.05, H[1] - ry(0.03) * 0.85, z * rz(0.04) * (0.15 + i * 0.14)], 0.2, 0.08, Mat.Bone, 0.05);
      b.eye(surf(w, 0.11, 0.1, 0.9 * z), Math.max(Lb * 0.008, 0.85), [0.4, 0.1, z * 0.9], w.closed);
      // the flipper: a broad paddle with three small nails
      const r = surf(w, 0.22, -0.6, 0.8 * z);
      const fl = Lb * 0.19;
      const beat = Math.sin(w.ph * 0.9 + (z > 0 ? 0 : 1)) * (w.walk ? fl * 0.08 : 0);
      const tipf: V3 = [r[0] - fl * 0.55, r[1] - fl * 0.5 + beat, r[2] + z * fl * 0.55];
      hfin(b, r, tipf, fl * 0.26, Math.max(0.5, Lb * 0.011), Mat.Body, 0.9);
      for (let i = 0; i < 3; i++) b.ball(lerp3(r, tipf, 0.97), 0.0 + 0.5, Mat.Bone, 0.05), void i;
    }
    // the tail: a flat round paddle
    const R = P(0.92);
    const e = P(1.0);
    b.ell([R[0] + 1, R[1], R[2]], [e[0] - Lb * 0.13, e[1], e[2]], Lb * 0.14, Math.max(0.5, Lb * 0.016), Mat.Body, 1.2);
    void lerp;
  };
}

// ---------------------------------------------------------------------------------------------------------- rays
interface RayO { half: number; chord: number; manta?: boolean; tail: number; thick: number }

function ray(o: RayO): Build {
  return (b, p, L) => {
    const walk = p.name === 'walk';
    const ph = p.t * omega(L);
    const half = o.half * L, ch = o.chord * L;
    const cy = L * 0.18 + o.thick * L;
    const amp = half * 0.2 * (walk ? 1 : 0.25);
    const N = 9;
    const closed = p.name === 'sleep' || (p.name === 'idle' && p.t < 0);
    const flap = (z: number): number => Math.sin(ph - Math.abs(z) / half * 2.4) * amp * Math.pow(Math.abs(z) / half, 1.4) + (walk ? 0 : 0);
    // the disc: strips across the span, each from the leading edge to the trailing edge
    for (let i = -N; i <= N; i++) {
      const f = i / N;
      const z = f * half;
      const af = Math.abs(f);
      const c = ch * (o.manta ? Math.pow(1 - Math.pow(af, 1.7), 0.7) : 1 - Math.pow(af, 1.5)) * 0.5 + 0.8;
      const lead = o.manta ? ch * 0.05 - af * ch * 0.2 : ch * 0.05 - af * ch * 0.22;
      const x0 = lead - c * 2, x1 = lead;
      const y = cy + flap(z);
      const th = o.thick * L * (1 - Math.pow(af, 1.4)) * 0.8 + 0.7;
      b.ell([x0, y, z], [x1, y, z], (half / N) * 1.9, th, Mat.Body, 2.2);
    }
    // the body: a raised middle with the head
    b.ell([-ch * 0.5, cy + 0.2, 0], [ch * 0.12, cy + o.thick * L * 0.35, 0], ch * 0.18, o.thick * L * 1.0, Mat.Body, 2.5);
    // eyes and spiracles on top, the mouth and the gill slits are underneath (the camera sees the back)
    for (const z of [1, -1]) {
      b.eye([ch * (o.manta ? 0.0 : 0.02), cy + o.thick * L * 0.8, z * ch * (o.manta ? 0.26 : 0.17)], Math.max(L * 0.013, 0.95), [0.15, 1, z * 0.3], closed);
      b.ell([ch * -0.12, cy + o.thick * L * 0.9, z * ch * 0.18], [ch * -0.2, cy + o.thick * L * 0.92, z * ch * 0.2], 0.4, 0.28, Mat.Dark, 0.1);
      if (o.manta) {
        // the cephalic horns: two curled fins either side of the wide mouth
        b.ell([ch * 0.1, cy, z * ch * 0.14], [ch * 0.3, cy - ch * 0.03, z * ch * 0.08], 0.7, o.thick * L * 0.5, Mat.Body, 0.8);
        b.ell([ch * 0.07, cy + o.thick * L * 0.2, z * ch * 0.35], [ch * -0.14, cy + o.thick * L * 0.2, z * ch * 0.55], ch * 0.06, o.thick * L * 0.3, Mat.Alt, 0.5);   // a pale shoulder patch
      } else {
        b.ball([ch * 0.08, cy + o.thick * L * 0.2, z * ch * 0.15], 0.5, Mat.Dark, 0.1);   // nostril
      }
    }
    // the tail: a thin whip (with the barbed spine for the stingray)
    const tl = o.tail * L;
    const tp: V3[] = [];
    for (let i = 0; i <= 5; i++) { const t = i / 5; tp.push([-ch * 0.9 - t * tl, cy - t * cy * 0.45 + 0.5, Math.sin(ph - t * 3) * tl * 0.05 * t + (walk ? 0 : Math.sin(p.seed * 8) * tl * 0.05 * t)]); }
    for (let i = 0; i < 5; i++) b.cap(tp[i], tp[i + 1], lerp(o.manta ? 1.0 : 1.9, 0.35, i / 5), lerp(o.manta ? 1.0 : 1.9, 0.35, (i + 1) / 5), Mat.Body, 0.6);
    if (!o.manta) b.cap(lerp3(tp[1], tp[2], 0.3), lerp3(tp[2], tp[3], 0.2), 0.45, 0.12, Mat.Bone, 0.1);   // the stinging spine
    else b.ell(tp[0], lerp3(tp[0], tp[1], 0.9), 0.5, 0.5, Mat.Body, 0.2);
  };
}

// ---------------------------------------------------------------------------------------------------------- swimming reptiles
function ichthyosaur(): Build {
  return (b, p, L) => {
    const Lb = 0.9 * L;
    const ryK: Array<[number, number]> = [[0, 0.04], [0.03, 0.25], [0.12, 0.62], [0.28, 0.9], [0.45, 1], [0.62, 0.84], [0.8, 0.46], [0.92, 0.22], [1, 0.12]];
    const w = swimmer(b, p, Lb, L, scale(ryK, 0.105), scale(ryK, 0.085), { amp: 0.05, lag: 3.0 });
    const { P, ry, rz } = w;
    bodyAlong(b, w.S, 12, Mat.Body, Lb * 0.05, 0.1, 1);
    // the long beak full of small teeth, the huge eye ringed with bone
    const A = P(0.1);
    b.cap([A[0] + 1, A[1] - ry(0.1) * 0.1, A[2]], [A[0] + Lb * 0.17, A[1] - ry(0.1) * 0.2, A[2]], ry(0.12) * 0.55, ry(0.12) * 0.17, Mat.Body, 1.2);
    b.cap([A[0] + 1, A[1] - ry(0.1) * 0.45, A[2]], [A[0] + Lb * 0.15, A[1] - ry(0.1) * 0.35, A[2]], ry(0.12) * 0.42, ry(0.12) * 0.13, Mat.Alt, 0.8);
    for (const z of [1, -1]) {
      teeth(b, [A[0] + Lb * 0.03, A[1] - ry(0.1) * 0.35, A[2] + z * ry(0.1) * 0.3], [A[0] + Lb * 0.15, A[1] - ry(0.1) * 0.3, A[2] + z * ry(0.1) * 0.12], 7, 0.9, [0, -1, 0]);
      const c = [A[0] - Lb * 0.01, A[1] + ry(0.1) * 0.15, A[2] + z * rz(0.1) * 0.85] as V3;
      b.ball(c, Lb * 0.036, Mat.Bone, 0.3);
      b.eye([c[0] + 0.3, c[1], c[2] + z * 0.8], Math.max(Lb * 0.027, 1.1), [0.3, 0.1, z * 0.9], w.closed);
    }
    // a triangular dorsal fin, paddles and the downturned tail with its tall crescent fluke
    const f0 = [P(0.44)[0], P(0.44)[1] + ry(0.44) * 0.9, P(0.44)[2]] as V3, f1 = [P(0.54)[0], P(0.54)[1] + ry(0.54) * 0.88, P(0.54)[2]] as V3;
    sweptFin(b, f0, f1, [f0[0] - Lb * 0.09, f0[1] + Lb * 0.11, f0[2]], 0.4, Mat.Body, 0.6);
    for (const z of [1, -1]) {
      const r = surf(w, 0.26, -0.6, 0.8 * z);
      hfin(b, r, [r[0] - Lb * 0.12, r[1] - Lb * 0.06, r[2] + z * Lb * 0.12], Lb * 0.04, 0.4, Mat.Body, 0.5);
      const q = surf(w, 0.6, -0.7, 0.6 * z);
      hfin(b, q, [q[0] - Lb * 0.07, q[1] - Lb * 0.03, q[2] + z * Lb * 0.06], Lb * 0.025, 0.3, Mat.Body, 0.4);
    }
    const R = P(0.93);
    const sw = Math.sin(w.ph - 3 + 0.6) * Lb * 0.03 * (w.walk ? 1 : 0.3);
    vfin(b, [R[0], R[1] - 0.3, R[2]], [R[0] - Lb * 0.1, R[1] + Lb * 0.1, R[2] - sw], Lb * 0.04, 0.35, Mat.Body, 0.6);
    vfin(b, [R[0], R[1] - 0.3, R[2]], [R[0] - Lb * 0.1, R[1] - Lb * 0.14, R[2] - sw], Lb * 0.05, 0.35, Mat.Body, 0.6);
  };
}

function plesiosaur(): Build {
  return (b, p, L) => {
    const walk = p.name === 'walk';
    const ph = p.t * omega(L);
    const Lb = 0.56 * L;
    const cy = Lb * 0.22;
    const closed = p.name === 'sleep' || (p.name === 'idle' && p.t < 0);
    // a barrel body, a short tapering tail, four long paddles
    b.ell([-Lb * 0.18, cy, 0], [Lb * 0.2, cy + 0.3, 0], Lb * 0.17, Lb * 0.13, Mat.Body, 4);
    b.ell([-Lb * 0.2, cy - Lb * 0.05, 0], [Lb * 0.18, cy - Lb * 0.06, 0], Lb * 0.13, Lb * 0.09, Mat.Alt, 3);
    const sw = Math.sin(ph * 0.7) * Lb * 0.04;
    const tl: V3[] = [[-Lb * 0.18, cy, 0], [-Lb * 0.3, cy + Lb * 0.02, sw * 0.4], [-Lb * 0.42, cy + Lb * 0.02, sw], [-Lb * 0.52, cy, sw * 1.3]];
    for (let i = 0; i < 3; i++) b.cap(tl[i], tl[i + 1], lerp(Lb * 0.1, Lb * 0.014, i / 3), lerp(Lb * 0.1, Lb * 0.014, (i + 1) / 3), Mat.Body, 1.5);
    // the neck: long, S-curved, rising to a small head with a toothy snout
    const nk: V3[] = [];
    const n = 7;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      nk.push([Lb * 0.18 + t * Lb * 0.52, cy + Lb * 0.03 + Math.sin(t * 2.4) * Lb * 0.2 + t * Lb * 0.06, Math.sin(t * 5 + ph * 0.5) * Lb * 0.035]);
    }
    for (let i = 0; i < n; i++) b.cap(nk[i], nk[i + 1], lerp(Lb * 0.11, Lb * 0.03, Math.pow(i / n, 0.7)), lerp(Lb * 0.11, Lb * 0.03, Math.pow((i + 1) / n, 0.7)), Mat.Body, 2.5);
    const H = nk[n];
    b.ell([H[0] - Lb * 0.03, H[1], H[2]], [H[0] + Lb * 0.05, H[1] - 0.2, H[2]], Lb * 0.04, Lb * 0.035, Mat.Body, 1.2);
    b.cap([H[0] + Lb * 0.03, H[1] - 0.2, H[2]], [H[0] + Lb * 0.13, H[1] - Lb * 0.02, H[2]], Lb * 0.028, Lb * 0.014, Mat.Body, 0.5);
    b.cap([H[0] + Lb * 0.03, H[1] - Lb * 0.02, H[2]], [H[0] + Lb * 0.12, H[1] - Lb * 0.035, H[2]], Lb * 0.022, Lb * 0.012, Mat.Alt, 0.4);
    for (const z of [1, -1]) {
      teeth(b, [H[0] + Lb * 0.05, H[1] - Lb * 0.022, H[2] + z * Lb * 0.018], [H[0] + Lb * 0.125, H[1] - Lb * 0.025, H[2] + z * Lb * 0.01], 5, 0.8, [0, -1, 0]);
      b.eye([H[0] + Lb * 0.012, H[1] + Lb * 0.012, H[2] + z * Lb * 0.033], Math.max(Lb * 0.017, 0.85), [0.3, 0.1, z * 0.9], closed);
    }
    // four paddles: the long, narrow flippers, beating like wings (the fore pair and hind pair out of step)
    for (const z of [1, -1]) for (const fore of [true, false]) {
      const x = fore ? Lb * 0.12 : -Lb * 0.12;
      const fl = Lb * (fore ? 0.3 : 0.27);
      const beat = Math.sin(ph * 0.9 + (fore ? 0 : 1.6)) * (walk ? fl * 0.22 : fl * 0.04);
      const r: V3 = [x, cy - Lb * 0.07, z * Lb * 0.12];
      hfin(b, r, [x - fl * 0.5, cy - Lb * 0.09 + beat * 0.5, z * (Lb * 0.12 + fl * 0.85) + 0], fl * 0.17, Math.max(0.4, Lb * 0.012), Mat.Body, 0.7);
      b.ball([x - fl * 0.5, cy - Lb * 0.09 + beat * 0.5, z * (Lb * 0.12 + fl * 0.85)], fl * 0.06, Mat.Body, 0.3);
    }
  };
}

function mosasaur(): Build {
  return (b, p, L) => {
    const Lb = 1.1 * L;
    // a long, low body with a deep, flattened tail that ends in a downturned fluke
    const ryK: Array<[number, number]> = [[0, 0.03], [0.04, 0.38], [0.13, 0.55], [0.2, 0.9], [0.4, 1], [0.6, 0.78], [0.76, 0.62], [0.86, 0.8], [0.94, 0.7], [1, 0.2]];
    const rzK: Array<[number, number]> = [[0, 0.03], [0.04, 0.4], [0.13, 0.55], [0.2, 0.9], [0.4, 1], [0.6, 0.7], [0.76, 0.42], [0.86, 0.2], [0.94, 0.12], [1, 0.1]];
    const w = swimmer(b, p, Lb, L, scale(ryK, 0.06), scale(rzK, 0.06), { amp: 0.09, lag: 4.0 });
    const { P, ry, rz } = w;
    bodyAlong(b, w.S, 16, Mat.Body, Lb * 0.03);
    const S2: Spine = { at: (t) => add(P(t), [0, -ry(t) * 0.5, 0]), ry: (t) => ry(t) * 0.55, rz: (t) => rz(t) * 0.98 + 0.1 };
    bodyAlong(b, S2, 8, Mat.Alt, Lb * 0.02, 0.1, 0.8);
    // the head: a long crocodile-like skull, big jaws with rows of teeth, the eye high on the side
    const H = P(0.07);
    b.ell([H[0] + Lb * 0.02, H[1] + ry(0.07) * 0.1, H[2]], [H[0] - Lb * 0.03, H[1], H[2]], rz(0.1) * 0.9, ry(0.1) * 0.9, Mat.Body, 1.5);
    b.cap([H[0], H[1] + ry(0.1) * 0.1, H[2]], [H[0] + Lb * 0.12, H[1] + ry(0.1) * 0.12, H[2]], ry(0.1) * 0.62, ry(0.1) * 0.3, Mat.Body, 1.2);
    b.cap([H[0], H[1] - ry(0.1) * 0.55, H[2]], [H[0] + Lb * 0.11, H[1] - ry(0.1) * 0.45, H[2]], ry(0.1) * 0.46, ry(0.1) * 0.22, Mat.Alt, 0.8);
    for (const z of [1, -1]) {
      teeth(b, [H[0] + Lb * 0.01, H[1] - ry(0.1) * 0.3, H[2] + z * ry(0.1) * 0.52], [H[0] + Lb * 0.115, H[1] - ry(0.1) * 0.25, H[2] + z * ry(0.1) * 0.25], 9, 1.1, [0, -1, 0]);
      b.eye([H[0] + Lb * 0.015, H[1] + ry(0.07) * 0.62, H[2] + z * rz(0.07) * 0.8], Math.max(Lb * 0.011, 1), [0.3, 0.3, z * 0.9], w.closed);
      b.ball([H[0] + Lb * 0.125, H[1] + ry(0.1) * 0.25, H[2] + z * ry(0.1) * 0.1], 0.5, Mat.Dark, 0.1);
      // four paddles
      for (const fore of [true, false]) {
        const t = fore ? 0.26 : 0.55;
        const r = surf(w, t, -0.6, 0.85 * z);
        const fl = Lb * (fore ? 0.1 : 0.08);
        hfin(b, r, [r[0] - fl * 0.6, r[1] - fl * 0.3, r[2] + z * fl * 0.9], fl * 0.32, 0.4, Mat.Body, 0.5);
      }
    }
    // a low crest along the back
    for (let i = 0; i < 9; i++) { const t = 0.2 + i * 0.07; const c = P(t); b.ball([c[0], c[1] + ry(t) * 0.98, c[2]], 0.5, Mat.Accent, 0.3); }
    // the tail fluke: the deepened end of the tail, with a longer lower lobe
    const R = P(0.95);
    vfin(b, [R[0] + 1, R[1], R[2]], [R[0] - Lb * 0.035, R[1] - Lb * 0.075, R[2]], Lb * 0.03, 0.4, Mat.Body, 0.6);
    vfin(b, [R[0] + 1, R[1], R[2]], [R[0] - Lb * 0.03, R[1] + Lb * 0.04, R[2]], Lb * 0.022, 0.4, Mat.Body, 0.6);
  };
}

Object.assign(SHOW, {
  'clownfish': fish({ len: 0.62, deep: 0.2, wide: 0.12 }),
  'blue-tang': fish({ len: 0.6, deep: 0.3, wide: 0.09, tang: true }),
  'harbour-seal': seal({ len: 0.7, ry: 0.135, rz: 0.13, head: 0.09, snout: 0.03, neck: 0.9, fore: 0.11, whisk: 0.7 }),
  'cape-fur-seal': seal({ len: 0.72, ry: 0.125, rz: 0.115, head: 0.08, snout: 0.055, neck: 0.8, fore: 0.19, ears: true, whisk: 1.2 }),
  'california-sea-lion': seal({ len: 0.76, ry: 0.125, rz: 0.115, head: 0.08, snout: 0.06, neck: 0.85, fore: 0.2, ears: true, whisk: 1.1 }),
  'walrus': seal({ len: 0.7, ry: 0.19, rz: 0.19, head: 0.11, snout: 0.01, neck: 1.0, fore: 0.14, tusks: true, whisk: 0.8, walrus: true }),
  'leopard-seal': seal({ len: 0.8, ry: 0.11, rz: 0.1, head: 0.085, snout: 0.075, neck: 0.85, fore: 0.14, leopard: true, whisk: 0.6 }),
  'manatee': manatee(),
  'southern-stingray': ray({ half: 0.34, chord: 0.5, tail: 0.5, thick: 0.045 }),
  'manta-ray': ray({ half: 0.52, chord: 0.38, manta: true, tail: 0.34, thick: 0.04 }),
  'ichthyosaurus': ichthyosaur(),
  'plesiosaurus': plesiosaur(),
  'mosasaurus': mosasaur(),
});
void sub;
