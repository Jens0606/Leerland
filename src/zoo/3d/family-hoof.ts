// Hoofed animals (antelopes, deer, wild cattle, sheep and goats, wild horses, camels): one template with a head that takes a
// horn/antler kind, and species that are a handful of numbers. See hero.ts for the shared kit.
import type { B } from './build';
import { HERO, type Ctx, type HeroSpec, taper } from './hero';
import { Mat, type V3 } from './model';
import { add, lerp, lerp3, norm, sub } from './vec';

export type HornKind = 'none' | 'lyre' | 'straight' | 'spiral' | 'wilde' | 'ibex' | 'antler' | 'boss' | 'short' | 'ram' | 'prong' | 'palm';

export interface HoofSpec {
  /** body */
  len?: number; cr?: number; rr?: number; hip?: number; hipR?: number; legR?: number; wid?: number; tuck?: number; hind?: number;
  /** neck length, angle (degrees above horizontal), neck radius at the shoulder */
  neck?: number; ang?: number; neckR?: number; rise?: number;
  head: number;
  /** muzzle length (head radii), how wide the muzzle is, ear length factor and angle (0 = sideways, 1 = upright) */
  face?: number; muzzle?: number; ear?: number; earUp?: number;
  horn: HornKind; horns?: number;
  /** horn colour: bone-coloured or dark */
  pale?: boolean;
  /** looks */
  paleFace?: boolean; mane?: number; beard?: number; hump?: number; shag?: number; dewlap?: number; roman?: number; boss?: number; bell?: number;
  tail?: number; tailTuft?: number; tailUp?: boolean;
  cloven?: boolean; yaw?: number;
  /** camel-like: very long S neck */
  s?: boolean;
}

const hsh = (i: number): number => { const t = Math.sin(i * 127.1 + 311.7) * 43758.5453; return t - Math.floor(t); };

/** the polyline (in head radii, x forward, y up, z side, for the +z side) of one horn kind */
function hornPts(kind: HornKind, k: number): V3[][] {
  const s = k;
  switch (kind) {
    case 'lyre': return [[[0, 0.7, 0.35], [-0.15, 1.6 * s, 0.55], [-0.2, 2.5 * s, 0.7], [0.0, 3.2 * s, 0.55], [0.3, 3.6 * s, 0.35]]];
    case 'straight': return [[[0, 0.7, 0.3], [-0.5 * s, 1.6 * s, 0.35], [-1.0 * s, 2.5 * s, 0.4], [-1.6 * s, 3.5 * s, 0.45]]];
    case 'spiral': {
      const pts: V3[] = [];
      for (let i = 0; i <= 12; i++) { const t = i / 12, a = t * 6.3 * 1.3; pts.push([-0.3 * t * s + Math.sin(a) * 0.35 * (1 - t * 0.3), 0.7 + 3.4 * t * s, 0.35 + t * 0.6 + Math.cos(a) * 0.3 * (1 - t * 0.3)]); }
      return [pts];
    }
    case 'wilde': return [[[0, 0.6, 0.4], [0.1, 0.7, 1.2 * s], [0.3, 0.5, 1.9 * s], [0.4, 1.2, 2.2 * s], [0.2, 2.1 * s, 2.0 * s]]];
    case 'ibex': return [[[0, 0.7, 0.3], [-0.5, 1.8 * s, 0.35], [-1.5 * s, 2.7 * s, 0.4], [-2.6 * s, 2.7 * s, 0.45], [-3.1 * s, 2.0 * s, 0.5]]];
    case 'boss': return [[[0, 0.6, 0.3], [0.1, 0.5, 1.5 * s], [0.3, 0.2, 2.4 * s], [0.4, 0.9, 3.0 * s], [0.2, 1.8, 2.9 * s]]];
    case 'short': return [[[0, 0.6, 0.55], [0, 0.9, 1.1], [0.1, 1.7 * s, 1.3], [0.3, 2.3 * s, 1.15]]];
    case 'ram': return [[[0, 0.5, 0.45], [-0.8 * s, 0.9, 0.9], [-1.1 * s, 0.1, 1.3], [-0.5 * s, -0.6, 1.5], [0.5 * s, -0.5, 1.4]]];
    case 'prong': return [[[0, 0.7, 0.4], [-0.1, 1.5, 0.5], [-0.2, 2.2, 0.6], [0.3, 2.7, 0.55]]];
    default: return [];
  }
}

function antlers(b: B, hp: (x: number, y: number, z: number) => V3, hr: number, z: number, big: number, palm: boolean): void {
  // main beam sweeping up and back, then forward; the tines come off it
  const beam: V3[] = [];
  for (let i = 0; i <= 6; i++) { const t = i / 6; beam.push(hp((-0.1 - 1.1 * big * Math.sin(t * 1.6)) * hr, (0.8 + 2.6 * big * t) * hr, z * (0.4 + 1.0 * big * t + 0.4 * Math.sin(t * 3)) * hr)); }
  taper(b, beam, 0.13 * hr + 0.3, 0.05 * hr + 0.2, Mat.Bone, 0.4);
  const n = Math.round(3 + 2 * big);
  for (let i = 1; i <= n; i++) {
    const t = i / (n + 1), p0 = beam[Math.min(5, Math.floor(t * 6))], p1 = beam[Math.min(6, Math.floor(t * 6) + 1)];
    const q = lerp3(p0, p1, (t * 6) % 1);
    const up = hp(0.5 * hr, (0.8 + 2.6 * big * t + 1.0 * big) * hr, z * (0.7 + t * 1.2 * big) * hr);
    taper(b, [q, lerp3(q, up, 0.5), up], 0.06 * hr + 0.2, 0.025 * hr + 0.1, Mat.Bone, 0.3);
  }
  if (palm) b.ell(hp(-0.4 * hr, 2.2 * big * hr, z * 1.6 * big * hr), hp(0.3 * hr, 3.0 * big * hr, z * 2.4 * big * hr), 0.9 * big * hr, 0.1 * hr, Mat.Bone, 1.0);
}

export function hoofHead(c: Ctx, o: HoofSpec): void {
  const { b, fr, hr } = c;
  const hp = fr.hp;
  const jo = c.jaw * hr * 0.5;
  const face = o.face ?? 1.9, mz = o.muzzle ?? 0.45;
  const fm = o.paleFace ? Mat.Alt : Mat.Body;
  b.ell(hp(-0.6 * hr, 0.1 * hr, 0), hp(0.6 * hr, 0.05 * hr, 0), 0.82 * hr, 0.82 * hr, Mat.Body, 4);
  b.ell(hp(0.3 * hr, 0.0, 0), hp(face * hr, -0.5 * hr * (face / 2), 0), (0.5 + (o.roman ?? 0)) * hr, 0.5 * hr, fm, 3);   // the face
  b.ell(hp((face - 0.3) * hr, -0.3 * hr * (face / 2) - 0.05 * hr, 0), hp((face + 0.5) * hr, -0.55 * hr * (face / 2), 0), mz * hr * 1.05, mz * 0.9 * hr, o.paleFace ? Mat.Alt : Mat.Accent, 2);   // the muzzle
  const tipY = -0.5 * hr * (face / 2);
  for (const z of [1, -1]) b.ball(hp((face + 0.45) * hr, tipY + 0.12 * hr, z * mz * 0.55 * hr), 0.13 * hr + 0.15, Mat.Dark, 0.4);   // nostrils
  b.cap(hp((face + 0.5) * hr, tipY - 0.15 * hr, 0), hp((face - 0.5) * hr, tipY - 0.3 * hr - jo * 0.3, 0.3 * hr), 0.035 * hr + 0.12, 0.03 * hr + 0.1, Mat.Dark, 0.1);   // the mouth line
  b.ell(hp(0.2 * hr, -0.5 * hr - jo * 0.3, 0), hp((face + 0.3) * hr, tipY - 0.35 * hr - jo, 0), 0.33 * hr, 0.26 * hr, fm, 2.5);   // the lower jaw
  for (const z of [1, -1]) b.ell(hp(-0.1 * hr, -0.2 * hr, z * 0.6 * hr), hp(0.6 * hr, -0.55 * hr, z * 0.5 * hr), 0.28 * hr, 0.34 * hr, Mat.Body, 3);   // jaw muscle
  if (c.jaw > 0.15) b.ell(hp(1.0 * hr, tipY - 0.2 * hr - jo * 0.4, 0), hp(face * hr, tipY - 0.3 * hr - jo * 0.5, 0), 0.26 * hr, 0.08 * hr + jo * 0.3, Mat.Flesh, 0.4);
  const er = Math.max(0.15 * hr, 0.9);
  const eu = o.earUp ?? 0.4, el = (o.ear ?? 1) * hr;
  for (const z of [1, -1]) {
    b.ell(hp(0.3 * hr, 0.45 * hr, z * 0.6 * hr), hp(0.85 * hr, 0.4 * hr, z * 0.68 * hr), 0.2 * hr, 0.18 * hr, Mat.Body, 1.5);   // the brow
    b.eye(hp(0.55 * hr, 0.28 * hr, z * 0.7 * hr), er, fr.dv(0.4, 0.1, z * 0.9), c.closed);
    b.ball(hp(0.55 * hr, 0.1 * hr, z * 0.72 * hr), 0.12 * hr + 0.2, Mat.Dark, 0.3);   // the dark rim under the eye
    // the ear: a leaf pointing out and up
    const e0 = hp(-0.35 * hr, 0.6 * hr, z * 0.55 * hr), e1 = hp((-0.6 - 0.3 * eu) * hr, (0.6 + 1.7 * eu * (o.ear ?? 1)) * hr, z * (0.55 + 1.7 * (1 - eu) * (o.ear ?? 1)) * hr);
    b.ell(e0, e1, 0.3 * el / hr * hr * 0.9 + 0.2, 0.09 * hr + 0.2, Mat.Body, 1.2);
    b.ell(lerp3(e0, e1, 0.1), lerp3(e0, e1, 0.9), 0.16 * el * 0.9 + 0.15, 0.05 * hr + 0.1, Mat.Alt, 0.5);
  }
  if (o.beard) b.ell(hp(0.4 * hr, -0.7 * hr, 0), hp(0.5 * hr, -(1.0 + o.beard) * hr, 0), 0.14 * hr + 0.2, 0.2 * hr, Mat.Accent, 1.0);
  // horns and antlers
  const n = o.horns ?? 1;
  const hm = o.pale ? Mat.Bone : Mat.Dark;
  for (const z of [1, -1]) {
    if (o.horn === 'antler') antlers(b, hp, hr, z, n, false);
    else if (o.horn === 'palm') antlers(b, hp, hr, z, n, true);
    else for (const line of hornPts(o.horn, n)) {
      const pts = line.map(([x, y, zz]) => hp(x * hr, y * hr, z * zz * hr));
      taper(b, pts, 0.2 * hr + 0.3, 0.04 * hr + 0.12, hm, 0.5, 0.8);
      if (o.horn === 'lyre' || o.horn === 'straight' || o.horn === 'ibex') for (let i = 1; i < pts.length - 1; i++) b.ball(lerp3(pts[i], pts[i + 1], 0.3), (0.2 - i * 0.025) * hr + 0.1, hm, 0.3);   // growth rings
    }
  }
  if (o.boss) for (const z of [1, -1]) b.ell(hp(0.1 * hr, 0.65 * hr, z * 0.1 * hr), hp(0.15 * hr, 0.6 * hr, z * 1.3 * hr), 0.35 * hr, 0.3 * hr, hm, 1.0);
  // forelock and the mane along the neck
  if (o.mane) {
    const { nk } = c;
    for (let i = 0; i < nk.length; i++) {
      const q = nk[i];
      const r = lerp(c.S.neckR0, c.S.neckR1, i / (nk.length - 1)) * c.L;
      const t = i < nk.length - 1 ? sub(nk[i + 1], q) : sub(q, nk[i - 1]);
      const up: V3 = norm([-t[1], t[0], 0]);
      const p = add(q, [up[0] * r * 0.8, up[1] * r * 0.8, 0]);
      b.ell(add(p, [up[0] * -r * 0.2, up[1] * -r * 0.2, 0]), add(p, [up[0] * r * (0.6 + o.mane * 0.6), up[1] * r * (0.6 + o.mane * 0.6) - 0.3 * r, 0]), 0.5 + hr * 0.1, r * 0.22, Mat.Accent, 1.2);
    }
  }
}

export const hoofSpec = (o: HoofSpec): HeroSpec => {
  const cloven = o.cloven ?? o.horn !== 'none';
  const cr = o.cr ?? 0.14, rr = o.rr ?? 0.13;
  return {
    len: o.len ?? 0.44, cr, rr, wid: o.wid ?? 0.78, tuck: o.tuck ?? 0.08, hipY: o.hip ?? 0.46, hipYR: o.hipR ?? o.hip ?? 0.46,
    leg: cloven ? 'cloven' : 'hoof', legR: o.legR ?? 0.034, stance: (o.legR ?? 0.034) * 1.4, pastern: 0.2, hind: o.hind ?? 0.45,
    neck: o.neck ?? 0.25, neckAng: o.ang ?? 40, neckR0: o.neckR ?? cr * 0.62, neckR1: (o.neckR ?? cr * 0.62) * 0.55, neckRise: o.rise ?? 0.02,
    head: o.head, yaw0: o.yaw ?? 0.6,
    tail: { len: o.tail ?? 0.2, r0: 0.02, r1: 0.01, n: 5, droop: o.tailUp ? -0.2 : 1.0, tuft: o.tailTuft ?? 0.05 },
    headFn: (c) => hoofHead(c, o),
    bodyFn: (o.hump || o.shag || o.dewlap || o.bell) ? (c) => {
      const { b, C, cr: ccr, R, rr: rrr } = c;
      if (o.hump && o.hump >= 1 && !o.shag) { for (const dx of o.mane ? [-0.5, 0.6] : [0.0]) b.ell([C[0] + ccr * dx - ccr * 0.3, C[1] + ccr * 1.25, 0], [C[0] + ccr * dx + ccr * 0.3, C[1] + ccr * 1.25, 0], ccr * 0.6, ccr * 0.85, Mat.Body, 2.0); }
      else if (o.hump) b.ell([C[0] - ccr * 0.4, C[1] + ccr * 0.55, 0], [C[0] + ccr * 0.4, C[1] + ccr * (0.35 + o.hump * 0.3), 0], ccr * 0.6, ccr * (0.35 + o.hump * 0.6), Mat.Body, 4);
      if (o.dewlap) b.ell([C[0] + ccr * 0.6, C[1] - ccr * 0.1, 0], [C[0] + ccr * 0.5, C[1] - ccr * (0.6 + o.dewlap), 0], ccr * 0.3, ccr * 0.4, Mat.Body, 2);
      if (o.shag) for (let i = 0; i < 16; i++) {
        const t = i / 15, x = lerp(C[0] + ccr * 0.4, R[0] + rrr * 0.3, t * 0.9) + (hsh(i) - 0.5) * ccr * 0.2, y = lerp(C[1], R[1], t) - ccr * 0.55;
        const len = o.shag * ccr * (0.55 + hsh(i * 3.1) * 0.7) * (1.0 - t * 0.5);
        for (const z of [-1, 1]) {
          const zz = z * ccr * (0.6 - t * 0.12 + (hsh(i * 7 + z) - 0.5) * 0.1);
          b.ell([x, y + ccr * 0.25, zz], [x - ccr * 0.1 * hsh(i * 5), y + ccr * 0.25 - len, zz * 1.04], ccr * 0.16 + 0.3, ccr * 0.1 + 0.2, hsh(i * 2 + z) > 0.7 ? Mat.Dark : Mat.Accent, 0.4);
        }
      }
      void hsh;
    } : undefined,
  };
};

// ---------- the species ----------
const H: Record<string, HoofSpec> = {
  // antelopes
  'impala': { len: 0.44, cr: 0.11, rr: 0.1, hip: 0.5, legR: 0.026, head: 0.055, neck: 0.22, horn: 'lyre', face: 2.0, ear: 1.2, earUp: 0.2, paleFace: false, tail: 0.14 },
  'blesbok': { len: 0.46, cr: 0.13, rr: 0.12, hip: 0.46, legR: 0.03, head: 0.062, horn: 'prong', paleFace: true, face: 2.0, tail: 0.14, horns: 0.9 },
  'klipspringer': { len: 0.36, cr: 0.1, rr: 0.1, hip: 0.36, legR: 0.02, head: 0.06, neck: 0.15, horn: 'prong', horns: 0.5, face: 1.6, tail: 0.04, ear: 1.3, earUp: 0.5 },
  'eland': { len: 0.5, cr: 0.17, rr: 0.15, hip: 0.46, legR: 0.04, head: 0.075, neck: 0.2, ang: 30, horn: 'spiral', horns: 0.8, dewlap: 0.5, hump: 0.3, tail: 0.28, tailTuft: 0.07, pale: true },
  'gemsbok': { len: 0.5, cr: 0.15, rr: 0.14, hip: 0.5, legR: 0.036, head: 0.08, neck: 0.22, ang: 32, horn: 'straight', horns: 1.1, face: 2.3, mane: 0.5, tail: 0.3, tailTuft: 0.08 },
  'kudu': { len: 0.5, cr: 0.15, rr: 0.14, hip: 0.5, legR: 0.034, head: 0.078, neck: 0.26, ang: 40, horn: 'spiral', horns: 1.1, beard: 0.5, ear: 1.4, earUp: 0.2, mane: 0.4, tail: 0.25 },
  'nyala': { len: 0.46, cr: 0.14, rr: 0.13, hip: 0.46, legR: 0.03, head: 0.07, neck: 0.22, horn: 'lyre', horns: 0.9, mane: 0.9, shag: 0.7, tail: 0.25, pale: true },
  'sable-antelope': { len: 0.48, cr: 0.16, rr: 0.14, hip: 0.46, legR: 0.036, head: 0.08, neck: 0.22, horn: 'ibex', horns: 1.2, mane: 0.8, paleFace: true, face: 2.0, tail: 0.28 },
  'blue-wildebeest': { len: 0.44, cr: 0.17, rr: 0.12, hip: 0.5, hipR: 0.42, legR: 0.034, head: 0.095, neck: 0.18, ang: 18, horn: 'wilde', horns: 0.9, beard: 0.9, mane: 0.9, face: 2.0, muzzle: 0.6, ear: 0.7, tail: 0.3, tailTuft: 0.1 },
  'nilgai': { len: 0.46, cr: 0.16, rr: 0.13, hip: 0.5, hipR: 0.44, legR: 0.034, head: 0.075, neck: 0.25, ang: 40, horn: 'prong', horns: 0.5, beard: 0.6, mane: 0.5, tail: 0.25 },
  'blackbuck': { len: 0.42, cr: 0.12, rr: 0.11, hip: 0.46, legR: 0.026, head: 0.06, neck: 0.22, horn: 'spiral', horns: 1.2, paleFace: true, tail: 0.1, pale: false },
  'pronghorn': { len: 0.44, cr: 0.13, rr: 0.12, hip: 0.5, legR: 0.026, head: 0.065, neck: 0.22, horn: 'prong', horns: 0.9, tail: 0.06, ear: 1.1 },
  'saiga': { len: 0.4, cr: 0.14, rr: 0.13, hip: 0.4, legR: 0.03, head: 0.075, neck: 0.16, horn: 'prong', horns: 0.5, face: 1.5, muzzle: 0.7, roman: 0.35, tail: 0.06, pale: true },
  // deer
  'roe-deer': { len: 0.42, cr: 0.11, rr: 0.11, hip: 0.46, legR: 0.026, head: 0.062, neck: 0.22, horn: 'antler', horns: 0.5, ear: 1.3, earUp: 0.4, tail: 0.04 },
  'fallow-deer': { len: 0.44, cr: 0.12, rr: 0.12, hip: 0.46, legR: 0.028, head: 0.066, neck: 0.24, horn: 'palm', horns: 0.8, tail: 0.15 },
  'sika-deer': { len: 0.44, cr: 0.12, rr: 0.12, hip: 0.44, legR: 0.028, head: 0.066, neck: 0.24, horn: 'antler', horns: 0.8, tail: 0.1 },
  'white-tailed-deer': { len: 0.44, cr: 0.12, rr: 0.12, hip: 0.48, legR: 0.028, head: 0.066, neck: 0.26, horn: 'antler', horns: 0.9, tail: 0.18, tailTuft: 0.08 },
  'red-deer': { len: 0.46, cr: 0.14, rr: 0.13, hip: 0.5, legR: 0.032, head: 0.078, neck: 0.3, ang: 45, horn: 'antler', horns: 1.1, mane: 0.7, tail: 0.1 },
  'elk': { len: 0.48, cr: 0.15, rr: 0.14, hip: 0.52, legR: 0.034, head: 0.082, neck: 0.32, ang: 45, horn: 'antler', horns: 1.3, mane: 0.9, tail: 0.08 },
  'moose': { len: 0.46, cr: 0.17, rr: 0.14, hip: 0.56, hipR: 0.5, legR: 0.036, head: 0.1, neck: 0.22, ang: 25, horn: 'palm', horns: 1.3, face: 2.6, muzzle: 0.6, roman: 0.2, bell: 1, hump: 0.4, tail: 0.04 },
  'reindeer': { len: 0.44, cr: 0.14, rr: 0.13, hip: 0.44, legR: 0.034, head: 0.075, neck: 0.22, horn: 'antler', horns: 1.3, mane: 0.5, beard: 0.4, tail: 0.04 },
  'irish-elk': { len: 0.48, cr: 0.17, rr: 0.15, hip: 0.54, legR: 0.038, head: 0.095, neck: 0.28, horn: 'palm', horns: 1.8, hump: 0.4, tail: 0.06 },
  // wild cattle, bison and relatives
  'american-bison': { len: 0.42, cr: 0.21, rr: 0.14, hip: 0.4, hipR: 0.34, legR: 0.044, head: 0.1, neck: 0.12, ang: 10, horn: 'short', horns: 0.7, hump: 0.9, shag: 1.1, beard: 0.7, mane: 1.0, tail: 0.18, tailTuft: 0.07, face: 1.5, muzzle: 0.6 },
  'european-bison': { len: 0.42, cr: 0.2, rr: 0.14, hip: 0.42, hipR: 0.36, legR: 0.042, head: 0.098, neck: 0.12, ang: 10, horn: 'short', horns: 0.7, hump: 0.8, shag: 0.8, beard: 0.5, mane: 0.8, tail: 0.18, tailTuft: 0.07, face: 1.5, muzzle: 0.6 },
  'musk-ox': { len: 0.4, cr: 0.19, rr: 0.16, hip: 0.3, legR: 0.044, head: 0.095, neck: 0.1, ang: 10, horn: 'boss', horns: 0.5, boss: 1, shag: 1.8, tail: 0.04, face: 1.4, muzzle: 0.6 },
  'yak': { len: 0.42, cr: 0.18, rr: 0.16, hip: 0.34, legR: 0.042, head: 0.095, neck: 0.12, ang: 10, horn: 'short', horns: 0.9, hump: 0.4, shag: 1.8, tail: 0.2, tailTuft: 0.08, face: 1.5, muzzle: 0.6 },
  'takin': { len: 0.4, cr: 0.18, rr: 0.15, hip: 0.34, legR: 0.044, head: 0.1, neck: 0.12, ang: 12, horn: 'short', horns: 0.6, roman: 0.4, face: 1.6, muzzle: 0.7, shag: 0.5, tail: 0.04, ear: 0.7 },
  'water-buffalo': { len: 0.44, cr: 0.18, rr: 0.16, hip: 0.36, legR: 0.046, head: 0.1, neck: 0.14, ang: 8, horn: 'boss', horns: 0.8, pale: false, face: 1.7, muzzle: 0.6, ear: 1.0, earUp: 0.1, tail: 0.25, tailTuft: 0.06 },
  'cape-buffalo': { len: 0.44, cr: 0.19, rr: 0.16, hip: 0.38, legR: 0.046, head: 0.105, neck: 0.12, ang: 8, horn: 'boss', horns: 1.0, boss: 1, face: 1.6, muzzle: 0.6, ear: 1.1, earUp: 0.05, tail: 0.25, tailTuft: 0.06 },
  'gaur': { len: 0.44, cr: 0.2, rr: 0.16, hip: 0.4, legR: 0.046, head: 0.1, neck: 0.12, ang: 12, horn: 'short', horns: 1.0, hump: 0.7, paleFace: false, face: 1.6, muzzle: 0.6, tail: 0.25, tailTuft: 0.06 },
  'aurochs': { len: 0.46, cr: 0.18, rr: 0.16, hip: 0.42, legR: 0.044, head: 0.1, neck: 0.14, ang: 12, horn: 'short', horns: 1.5, hump: 0.3, face: 1.8, tail: 0.25, tailTuft: 0.06 },
  // goats and sheep of the mountains
  'alpine-ibex': { len: 0.38, cr: 0.13, rr: 0.12, hip: 0.34, legR: 0.032, head: 0.068, neck: 0.14, ang: 20, horn: 'ibex', horns: 1.1, beard: 0.5, face: 1.5, tail: 0.05 },
  'himalayan-tahr': { len: 0.38, cr: 0.14, rr: 0.12, hip: 0.34, legR: 0.034, head: 0.068, neck: 0.14, ang: 20, horn: 'short', horns: 0.7, shag: 0.9, mane: 0.8, beard: 0.3, tail: 0.05 },
  'markhor': { len: 0.38, cr: 0.14, rr: 0.12, hip: 0.34, legR: 0.032, head: 0.07, neck: 0.15, ang: 22, horn: 'spiral', horns: 0.9, beard: 0.9, shag: 1.1, mane: 0.7, tail: 0.05, pale: true },
  'mountain-goat': { len: 0.38, cr: 0.14, rr: 0.13, hip: 0.32, legR: 0.034, head: 0.068, neck: 0.12, ang: 15, horn: 'prong', horns: 0.6, beard: 0.7, shag: 0.7, tail: 0.04, paleFace: true },
  'chamois': { len: 0.36, cr: 0.12, rr: 0.11, hip: 0.36, legR: 0.026, head: 0.062, neck: 0.15, ang: 22, horn: 'prong', horns: 0.5, tail: 0.03, paleFace: true },
  'mouflon': { len: 0.36, cr: 0.13, rr: 0.12, hip: 0.32, legR: 0.03, head: 0.065, neck: 0.14, ang: 20, horn: 'ram', horns: 0.9, tail: 0.04, cloven: true },
  'bighorn-sheep': { len: 0.4, cr: 0.15, rr: 0.13, hip: 0.34, legR: 0.036, head: 0.075, neck: 0.15, ang: 20, horn: 'ram', horns: 1.2, tail: 0.04, cloven: true },
  // wild horses
  'przewalskis-horse': { len: 0.44, cr: 0.15, rr: 0.145, hip: 0.4, legR: 0.04, head: 0.092, neck: 0.26, ang: 35, horn: 'none', face: 2.4, muzzle: 0.5, ear: 0.6, earUp: 0.95, mane: 0.5, tail: 0.3, tailTuft: 0.1, wid: 0.8 },
  'quagga': { len: 0.44, cr: 0.15, rr: 0.145, hip: 0.44, legR: 0.04, head: 0.09, neck: 0.28, ang: 45, horn: 'none', face: 2.4, muzzle: 0.5, ear: 0.6, earUp: 0.95, mane: 0.6, tail: 0.3, tailTuft: 0.1 },
  'cape-mountain-zebra': { len: 0.44, cr: 0.15, rr: 0.145, hip: 0.44, legR: 0.04, head: 0.09, neck: 0.28, ang: 45, horn: 'none', face: 2.4, muzzle: 0.5, ear: 0.6, earUp: 0.95, mane: 0.6, tail: 0.3, tailTuft: 0.1, dewlap: 0.3 },
  // camels
  'llama': { len: 0.4, cr: 0.13, rr: 0.12, hip: 0.5, legR: 0.03, head: 0.065, neck: 0.4, ang: 65, horn: 'none', face: 1.8, muzzle: 0.45, ear: 1.3, earUp: 0.9, tail: 0.1, cloven: true, shag: 0.6, yaw: 0.7 },
  'alpaca': { len: 0.38, cr: 0.13, rr: 0.12, hip: 0.44, legR: 0.03, head: 0.065, neck: 0.34, ang: 62, horn: 'none', face: 1.4, muzzle: 0.45, ear: 1.0, earUp: 0.9, tail: 0.1, cloven: true, shag: 0.9, yaw: 0.7 },
  'dromedary': { len: 0.46, cr: 0.15, rr: 0.13, hip: 0.55, legR: 0.036, head: 0.075, neck: 0.42, ang: 55, horn: 'none', face: 2.0, muzzle: 0.55, ear: 0.4, earUp: 0.6, hump: 1.0, tail: 0.15, cloven: true, yaw: 0.7 },
  'bactrian-camel': { len: 0.46, cr: 0.16, rr: 0.14, hip: 0.5, legR: 0.04, head: 0.078, neck: 0.4, ang: 50, horn: 'none', face: 2.0, muzzle: 0.55, ear: 0.4, earUp: 0.6, hump: 1.0, shag: 0, mane: 1.0, beard: 0.9, tail: 0.15, cloven: true, yaw: 0.7 },
};
for (const [id, o] of Object.entries(H)) HERO[id] = hoofSpec(o);

HERO['okapi'] = { ...HERO['giraffe'], len: 0.4, cr: 0.13, rr: 0.12, hipY: 0.5, hipYR: 0.46, neck: 0.36, neckAng: 58, neckR0: 0.075, neckR1: 0.04, head: 0.062, legR: 0.034 };
