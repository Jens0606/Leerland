// The armoured and the spiny small mammals: hedgehog and echidna (a dome of quills), armadillo (a banded shield) and pangolin
// (overlapping scales). One builder with the body as a plump dome on short legs, a pointed head, and the armour laid on the dome by
// surface coordinates so that every quill, band or scale follows the body.
import { type B, type Pose } from './build';
import { frame } from './hero';
import { Mat, type V3 } from './model';
import { SHOW } from './showcase';
import { add, lerp, omega } from './vec';

interface ArmO {
  kind: 'quills' | 'bands' | 'scales';
  len: number; h: number; w: number;       // dome half length / height / half width, as shares of L
  leg: number;                              // leg height share of L
  snout: number; head: number; ear: number;
  tail: number; tailW: number;
  beak?: boolean;
  quillL: number;
}

export function armoured(o: ArmO): (b: B, p: Pose, L: number) => void {
  return (b, p, L) => {
    const walk = p.name === 'walk', eat = p.name === 'eat', sleep = p.name === 'sleep';
    const closed = sleep || (p.name === 'idle' && p.t < 0);
    const ph = p.t * omega(L);
    const turn = p.name === 'idle' && p.t > 0 ? Math.sin((Math.PI * p.t) / 2) : 0;
    const rx = o.len * L, ry = o.h * L, rz = o.w * L;
    const legH = o.leg * L * (sleep ? 0.3 : 1);
    const cy = legH + ry * 0.8 + (walk ? Math.abs(Math.sin(ph)) * L * 0.01 : 0);
    const cx = -rx * 0.1;
    // the body core and the soft underside
    b.ell([cx - rx * 0.9, cy, 0], [cx + rx * 0.9, cy, 0], rz, ry, Mat.Body, ry * 0.5);
    // a point on the dome: u along the length (-1..1), th around from the top
    const pt = (u: number, th: number, grow = 1): { p: V3; n: V3 } => {
      const f = Math.sqrt(Math.max(0, 1 - u * u));
      const nx = u / rx, ny = f * Math.cos(th) / ry, nz = f * Math.sin(th) / rz;
      const nl = Math.hypot(nx, ny, nz) || 1;
      return { p: [cx + rx * u * grow, cy + ry * f * Math.cos(th) * grow, rz * f * Math.sin(th) * grow], n: [nx / nl, ny / nl, nz / nl] };
    };
    const back = (n: V3, k: number): V3 => {
      const q: V3 = [-k * 0.5 + n[0], n[1] + k * 0.1, n[2]];
      const l = Math.hypot(q[0], q[1], q[2]) || 1;
      return [q[0] / l, q[1] / l, q[2] / l];
    };
    const ql = o.quillL * L;
    if (o.kind === 'quills') {
      const rows = 9, cols = 7;
      for (let i = 0; i < rows; i++) {
        const u = -0.82 + (i / (rows - 1)) * 1.55;
        for (let j = 0; j < cols; j++) {
          const th = (-1.25 + (j / (cols - 1)) * 2.5) + (i % 2) * 0.17;
          const { p: q, n } = pt(u, th, 0.97);
          const d = back(n, 1.4);
          const l = ql * (0.8 + 0.3 * Math.sin(i * 2.1 + j * 1.7));
          b.cap(q, [q[0] + d[0] * l, q[1] + d[1] * l, q[2] + d[2] * l], Math.max(0.45, L * 0.026), 0.12, (i + j) % 3 === 0 ? Mat.Bone : Mat.Accent, 0.05);
        }
      }
    } else if (o.kind === 'bands') {
      // the shell: a front shield, a rear shield and a row of movable bands between them, each a ridge of the dome
      const nb = 12;
      for (let i = 0; i < nb; i++) {
        const u0 = -0.9 + (i / nb) * 1.8, u1 = u0 + (1.8 / nb) * 1.35;
        const a = pt(u0, 0).p, c = pt(Math.min(u1, 0.98), 0).p;
        const mid = (u0 + u1) / 2;
        const f = Math.sqrt(Math.max(0.05, 1 - mid * mid));
        const mat = i % 2 ? Mat.Alt : Mat.Accent;
        b.ell([a[0], cy + ry * f * 0.32, 0], [c[0], cy + ry * f * 0.32, 0], rz * f * 1.04, ry * f * 0.78, mat, (1.8 / nb) * rx * 0.1);
      }
    } else {
      const rows = 9, cols = 9;
      for (let i = 0; i < rows; i++) {
        const u = -0.85 + (i / (rows - 1)) * 1.4;
        for (let j = 0; j < cols; j++) {
          const th = -1.6 + (j / (cols - 1)) * 3.2 + (i % 2) * 0.15;
          const { p: q, n } = pt(u, th, 1.0);
          const d = back(n, 0.9);
          const l = L * 0.1;
          b.ell(q, [q[0] + d[0] * l, q[1] + d[1] * l, q[2] + d[2] * l], L * 0.06, L * 0.02, (i + j) % 2 ? Mat.Accent : Mat.Alt, 0.2);
        }
      }
    }
    // the tail: long, tapered, carried low; for the pangolin it carries scales too
    const T0: V3 = [cx - rx * 0.88, cy - ry * 0.1, 0];
    const tl = o.tail * L, sway = Math.sin(p.seed * 7) * 0.2 + (walk ? Math.sin(ph) * 0.2 : 0);
    const n = 5;
    let q: V3 = T0;
    for (let i = 0; i < n; i++) {
      const t = (i + 1) / n;
      const nq: V3 = [T0[0] - tl * t, Math.max(L * 0.04, T0[1] - tl * 0.25 * t * t - (sleep ? tl * 0.1 : 0)), sway * tl * t * t];
      const r0 = o.tailW * L * (1 - i / n * 0.85), r1 = o.tailW * L * (1 - t * 0.85);
      b.cap(q, nq, r0, r1, Mat.Body, r0 * 0.4);
      if (o.kind === 'scales') for (const z of [0.6, -0.6, 0]) b.ell(add(q, [0, r0 * (z === 0 ? 0.9 : 0.55), z * r0]), add(nq, [0, r1 * (z === 0 ? 0.9 : 0.55), z * r1]), r0 * 0.75, 0.5, i % 2 ? Mat.Accent : Mat.Alt, 0.2);
      if (o.kind === 'bands' && i % 2 === 0) b.ball(nq, r1 * 1.2, Mat.Accent, 0.2);
      q = nq;
    }
    // legs: short and strong, with long claws on the front feet
    const lc = o.kind === 'scales' ? 0.55 : 0.6;
    for (const [fx, z, fore] of [[0.55, 1, 1], [0.55, -1, 1], [-0.6, 1, 0], [-0.6, -1, 0]] as [number, number, number][]) {
      const sw = walk ? Math.sin(ph + (fore ? 0 : Math.PI) + (z > 0 ? 0 : Math.PI)) : 0;
      const lift = walk ? Math.max(0, Math.cos(ph + (fore ? 0 : Math.PI) + (z > 0 ? 0 : Math.PI))) * L * 0.03 : 0;
      const hip: V3 = [cx + rx * fx, cy - ry * 0.35, z * rz * 0.7];
      const foot: V3 = [hip[0] + sw * L * 0.06 + L * 0.02, 0.4 + lift, z * rz * 0.78];
      b.cap(hip, foot, L * 0.05, L * 0.032, Mat.Body, L * 0.02);
      const cl = fore ? L * 0.06 : L * 0.04;
      for (let i = -1; i <= 1; i++) b.cap([foot[0], foot[1] + 0.2, foot[2]], [foot[0] + cl, 0.3, foot[2] + i * L * 0.025], L * 0.014 + 0.1, 0.08, Mat.Bone, 0.05);
    }
    void lc;
    // the head: a wedge with a long snout, small eye, ears
    const Hc: V3 = [cx + rx * (o.kind === 'scales' ? 0.95 : 0.82), cy + ry * (o.kind === 'quills' ? 0.0 : -0.08) - (eat ? ry * 0.3 : 0) - (sleep ? ry * 0.25 : 0), 0];
    const fr = frame(Hc, turn * 0.5, eat ? -0.35 : -0.12 - (sleep ? 0.3 : 0));
    const hp = fr.hp;
    const hr = o.head * L;
    b.ell(hp(-hr * 0.5, 0, 0), hp(hr * 0.5, -hr * 0.1, 0), hr * 0.62, hr * 0.58, Mat.Body, hr * 0.3);
    const sl = o.snout * L;
    b.cap(hp(hr * 0.3, -hr * 0.1, 0), hp(hr * 0.3 + sl, -hr * (o.beak ? 0.3 : 0.2), 0), hr * 0.45, hr * (o.beak ? 0.13 : 0.2), Mat.Body, hr * 0.2);
    b.ball(hp(hr * 0.3 + sl, -hr * (o.beak ? 0.3 : 0.2), 0), hr * (o.beak ? 0.15 : 0.22), Mat.Dark, hr * 0.05);   // the nose
    for (const z of [1, -1]) {
      b.eye(hp(hr * 0.35, hr * 0.2, z * hr * 0.45), Math.max(hr * 0.16, 0.8), fr.dv(0.3, 0.1, z * 0.9), closed);
      if (o.ear > 0) b.ell(hp(-hr * 0.3, hr * 0.35, z * hr * 0.35), hp(-hr * 0.45, hr * (0.35 + o.ear), z * hr * 0.5), hr * 0.2, hr * 0.06, Mat.Alt, hr * 0.05);
    }
  };
}

Object.assign(SHOW, {
  'european-hedgehog': armoured({ kind: 'quills', len: 0.42, h: 0.3, w: 0.3, leg: 0.07, snout: 0.14, head: 0.17, ear: 0.0, tail: 0.04, tailW: 0.04, quillL: 0.12 }),
  'short-beaked-echidna': armoured({ kind: 'quills', len: 0.4, h: 0.25, w: 0.27, leg: 0.06, snout: 0.22, head: 0.14, ear: 0, tail: 0.03, tailW: 0.03, beak: true, quillL: 0.2 }),
  'nine-banded-armadillo': armoured({ kind: 'bands', len: 0.38, h: 0.22, w: 0.2, leg: 0.09, snout: 0.17, head: 0.15, ear: 0.9, tail: 0.38, tailW: 0.045, quillL: 0 }),
  'ground-pangolin': armoured({ kind: 'scales', len: 0.36, h: 0.2, w: 0.17, leg: 0.1, snout: 0.15, head: 0.12, ear: 0, tail: 0.4, tailW: 0.075, quillL: 0 }),
});
void lerp;
