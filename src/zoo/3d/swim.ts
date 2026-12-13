// Animals that swim: fish, sharks, dolphins, whales, rays, seals, manatees and the swimming reptiles. A body made of
// overlapping ellipsoids along a wavy spine, with the fins and the tail that fit the kind. They hang in the water (the
// picture is centred on the body), sweeping the tail from side to side.
import { B, type Pose, tube } from './build';
import { omega } from './vec';
import { Mat, type V3 } from './model';

export interface SwimSpec {
  len: number; h: number; wid: number;
  /** where the body is thickest, from the nose (0..1) and how pointed the nose is */
  peak: number; nose: number;
  tail: 'fish' | 'shark' | 'fluke' | 'ray' | 'seal' | 'eel' | 'paddle';
  tailSize: number;
  dorsal: number; dorsalPos: number; dorsalKind?: 'tri' | 'sail' | 'long';
  pect: number; pelvic: number;
  beak?: number; hammer?: number; flat?: boolean; whiskers?: boolean;
  /** swims upright (seahorse) */
  upright?: boolean;
  mouthUnder?: boolean;
  /** neck and small head (plesiosaur) */
  neck?: number;
  tusks?: boolean;
  /** height of the centre of the body above the point of reference */
  lift?: number;
  /** wing-like fins held wide (manta) */
  wing?: number;
  finMat?: number;
  eyeScale?: number;
  teeth?: boolean;
}

export function buildSwim(b: B, s: SwimSpec, p: Pose, Lpx: number): void {
  const L = Lpx;
  const len = s.len * L, h = s.h * L;
  const ph = p.t * omega(L);
  const N = 8;
  const amp = h * 0.35;
  const cy = (s.lift ?? 0.6) * h + h;
  const sx = (t: number): number => len / 2 - t * len;
  const wave = (t: number): number => Math.sin(ph - t * 3.0) * amp * (s.tail === 'ray' ? 0.2 : 1) * t * t;
  const wob = (t: number): number => Math.sin(ph - t * 3.0 + 0.4) * amp * 0.25 * t;
  const prof = (t: number): number => {
    const k = s.peak;
    const u = t < k ? t / k : (1 - t) / (1 - k);
    const base = Math.pow(Math.sin(Math.min(1, Math.max(0, u)) * Math.PI / 2), 0.75);
    return t < k ? lerpN(s.nose, 1, base) : 0.12 + 0.88 * base;
  };
  const pts: V3[] = [];
  const rr: number[] = [];
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1) * 0.92;
    pts.push([sx(t), cy + wob(t), wave(t)]);
    rr.push(h * prof(t));
  }
  const flat = !!s.flat;
  for (let i = 0; i < N - 1; i++) {
    const a = pts[i], c = pts[i + 1];
    const ext = 0.18 * len / N;
    const r = (rr[i] + rr[i + 1]) / 2;
    b.ell([a[0] + ext, a[1], a[2]], [c[0] - ext, c[1], c[2]], r * s.wid, flat ? r * 0.28 : r, Mat.Body, r * 0.8);
  }
  const head = pts[0];
  const rear = pts[N - 1];
  // belly lighter: handled by the shader's counter-shading. Beak and snout
  if (s.beak) b.cap([head[0] - 1, head[1] - h * 0.12, head[2]], [head[0] + s.beak * L, head[1] - h * 0.18, head[2]], h * 0.2, h * 0.1, Mat.Body, 2);
  if (s.hammer) {
    const hw = s.hammer * L;
    b.ell([head[0] - h * 0.1, head[1], head[2] - hw], [head[0] - h * 0.1, head[1], head[2] + hw], h * 0.3, h * 0.2, Mat.Body, 3);
  }
  if (s.tusks) for (const z of [1, -1]) b.cap([head[0], head[1] - h * 0.3, z * h * 0.2], [head[0] + 1, head[1] - h * 0.95, z * h * 0.25], h * 0.06, h * 0.03, Mat.Bone, 0.3);
  // eyes
  const er = Math.max(h * 0.12 * (s.eyeScale ?? 1), 0.9);
  const ex = lerpN(head[0], pts[1][0], 0.5);
  if (s.neck) {
    const nl = s.neck * L;
    const bob = Math.sin(ph * 0.5) * 0.1;
    const nk: V3[] = [];
    for (let i = 0; i <= 5; i++) { const t = i / 5; nk.push([head[0] + t * nl * 0.75, head[1] + Math.sin(t * 1.8 + bob) * nl * 0.45, Math.sin(t * 3 + ph * 0.4) * nl * 0.05]); }
    tube(b, nk, h * 0.45, h * 0.2, Mat.Body, 3);
    const hd = nk[5];
    b.ball(hd, h * 0.26, Mat.Body, 2);
    b.cap([hd[0], hd[1] - h * 0.03, hd[2]], [hd[0] + h * 0.5, hd[1] - h * 0.1, hd[2]], h * 0.2, h * 0.12, Mat.Body, 1);
    for (const z of [1, -1]) b.eye([hd[0] + h * 0.1, hd[1] + h * 0.1, hd[2] + z * h * 0.2], Math.max(h * 0.08, 0.8), [0.4, 0.1, z * 0.9], false);
  } else {
    for (const z of [1, -1]) {
      const w = rr[1] * s.wid * (flat ? 0.3 : 0.86);
      b.eye([ex, pts[1][1] + (flat ? rr[1] * 0.25 : h * 0.22), pts[1][2] + z * w], er, [0.4, 0.1, z * 0.9], false);
    }
  }
  if (s.mouthUnder || s.teeth) b.ell([head[0] - h * 0.5, head[1] - h * 0.3, head[2]], [head[0] + h * 0.1, head[1] - h * 0.32, head[2]], h * 0.35, h * 0.04, Mat.Dark, 0.3);
  // fins
  const fm = s.finMat ?? Mat.Accent;
  if (s.dorsal > 0) {
    const t = s.dorsalPos;
    const i = Math.min(N - 2, Math.floor(t * (N - 1)));
    const a = pts[i];
    const fh = s.dorsal * h;
    const top = a[1] + rr[i];
    if (s.dorsalKind === 'sail') b.ell([a[0] + len * 0.12, top - 1, a[2]], [a[0] - len * 0.18, top + fh * 0.2, a[2]], h * 0.05 + 0.4, fh, fm, 1.5);
    else if (s.dorsalKind === 'long') b.ell([a[0] + len * 0.2, top - 1, a[2]], [a[0] - len * 0.3, top + fh * 0.4, a[2]], h * 0.05 + 0.4, fh * 0.7, fm, 1.5);
    else b.ell([a[0] + len * 0.05, top - h * 0.1, a[2]], [a[0] - len * 0.14, top + fh * 0.9, a[2]], h * 0.05 + 0.4, fh * 0.55, fm, 1.5);
  }
  if (s.pect > 0) {
    const i = 2;
    const a = pts[i];
    const fl = s.pect * L;
    const flap = Math.sin(ph * 1.0) * 0.25;
    for (const z of [1, -1]) {
      if (s.tail === 'ray') {
        const wl = (s.wing ?? 0.6) * L;
        b.ell([a[0] + len * 0.1, a[1], a[2]], [a[0] - len * 0.2, a[1] + Math.sin(ph + (z > 0 ? 0 : 1.5)) * wl * 0.08, a[2] + z * (wl + h)], h * 0.55 + len * 0.17, h * 0.07, Mat.Body, 3);
      } else {
        b.ell([a[0], a[1] - rr[i] * 0.5, a[2] + z * rr[i] * s.wid * 0.7], [a[0] - fl * 0.8, a[1] - rr[i] * 0.5 - fl * (0.5 + flap), a[2] + z * (rr[i] * s.wid + fl * 0.55)], fl * 0.25 + 0.3, fl * 0.06 + 0.3, fm, 1.2);
      }
    }
  }
  if (s.pelvic > 0) {
    const i = 4;
    const a = pts[i];
    const fl = s.pelvic * L;
    for (const z of [1, -1]) b.ell([a[0], a[1] - rr[i] * 0.8, a[2] + z * rr[i] * 0.3], [a[0] - fl, a[1] - rr[i] - fl * 0.5, a[2] + z * (rr[i] * 0.5 + fl * 0.3)], fl * 0.2 + 0.3, fl * 0.05 + 0.2, fm, 1);
  }
  // the tail
  const ts = s.tailSize * L * 0.7;
  const tail = s.tail;
  const sweep = Math.sin(ph - 2.9) * 0.5;
  if (tail === 'fish' || tail === 'shark') {
    const up = tail === 'shark' ? 1.0 : 0.8;
    b.ell([rear[0] + 1, rear[1], rear[2]], [rear[0] - ts * 0.9, rear[1] + ts * 0.3 * up + sweep * 1, rear[2] + sweep * ts * 0.3], ts * 0.05 + 0.3, ts * 0.55 * up, tail === 'shark' ? Mat.Body : fm, 2);
    if (tail === 'shark') b.ell([rear[0] + 1, rear[1] - ts * 0.1, rear[2]], [rear[0] - ts * 0.6, rear[1] - ts * 0.55, rear[2]], ts * 0.04 + 0.3, ts * 0.22, Mat.Body, 2);
  } else if (tail === 'fluke' || tail === 'seal' || tail === 'paddle') {
    const fz = tail === 'seal' ? 0.65 : 1;
    b.ell([rear[0] + 1, rear[1], rear[2]], [rear[0] - ts * 0.5, rear[1] + sweep * 0 + (tail === 'seal' ? 0 : 0), rear[2]], ts * 0.55 * fz, ts * 0.05 + 0.3, tail === 'fluke' ? Mat.Body : fm, 2);
  } else if (tail === 'ray') {
    const q: V3 = [rear[0] - ts, rear[1], rear[2] + sweep * ts * 0.3];
    b.cap([rear[0] + 2, rear[1], rear[2]], q, h * 0.1 + 0.3, h * 0.03 + 0.2, Mat.Body, 1);
  } else if (tail === 'eel') {
    b.cap([rear[0] + 1, rear[1], rear[2]], [rear[0] - ts, rear[1], rear[2] + sweep * ts * 0.5], rr[N - 1] * 0.8, h * 0.05, Mat.Body, 1);
  }
}

const lerpN = (a: number, b: number, t: number): number => a + (b - a) * t;
