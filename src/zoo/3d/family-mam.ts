// Mammals on four legs that are not cats, bears or hoofed animals: dogs and hyenas, mustelids and otters, pigs and tapirs,
// rodents, marsupials, sloths, monkeys and apes. One template with a head that takes a few options; species are numbers.
import { HERO, type Ctx, type HeroSpec } from './hero';
import { Mat, type V3 } from './model';
import { add, lerp3, mul, norm, sub } from './vec';

export type EarKind = 'point' | 'round' | 'big' | 'long' | 'small' | 'none' | 'floppy';
export interface MamSpec {
  len?: number; cr?: number; rr?: number; wid?: number; tuck?: number; hip?: number; hipR?: number; legR?: number; hind?: number;
  neck?: number; ang?: number; head: number;
  /** the head */
  snout?: number; snoutR?: number; ear?: EarKind; earS?: number; bare?: boolean; brow?: number; mask?: boolean; cheek?: number; pale?: boolean;
  tusk?: boolean; proboscis?: boolean; crest?: boolean; bill?: boolean; nose?: number; yaw?: number;
  /** tail: length, radius, tuft (0 none), droop */
  tail?: number; tailR?: number; tuft?: number; tailDroop?: number;
  cloven?: boolean; legKind?: 'cat' | 'cloven';
  /** body extras */
  shag?: number; hump?: number; stripe?: boolean; slope?: number;
  armour?: boolean; quills?: boolean;
}

const hsh = (i: number): number => { const t = Math.sin(i * 127.1 + 311.7) * 43758.5453; return t - Math.floor(t); };

export function mamHead(c: Ctx, o: MamSpec): void {
  const { b, fr, hr } = c;
  const hp = fr.hp;
  const jo = c.jaw * hr * 0.5;
  const sn = o.snout ?? 0.8, snR = o.snoutR ?? 0.45;
  const sM = o.pale ? Mat.Alt : Mat.Body;
  b.ell(hp(-0.5 * hr, 0.05 * hr, 0), hp(0.5 * hr, 0.05 * hr, 0), (sn > 0.85 ? 0.84 : 0.98) * hr, (sn > 0.85 ? 0.78 : 0.9) * hr, Mat.Body, 5);
  if (o.cheek) for (const z of [1, -1]) b.ell(hp(-0.1 * hr, -0.25 * hr, z * 0.85 * hr), hp(0.6 * hr, -0.5 * hr, z * 0.6 * hr), 0.3 * hr * o.cheek, 0.36 * hr * o.cheek, Mat.Alt, 3);
  const sl = (0.7 + 1.1 * sn) * hr;
  const tipY = -0.15 * hr - 0.25 * hr * sn;
  b.cap(hp(0.3 * hr, 0.0, 0), hp(0.3 * hr + sl, tipY, 0), snR * 1.15 * hr, snR * (o.proboscis ? 0.45 : 0.62) * hr, o.bare ? (o.pale ? Mat.Flesh : Mat.Dark) : sM, 3);
  const nx = 0.3 * hr + sl;
  b.ball(hp(nx + 0.05 * hr, tipY + 0.03 * hr, 0), (o.nose ?? 0.18) * hr + 0.2, Mat.Dark, 0.5);   // the nose
  if (o.tusk) for (const z of [1, -1]) b.cap(hp(nx - 0.4 * hr, tipY - 0.1 * hr, z * 0.45 * hr), hp(nx - 0.2 * hr, tipY + 0.9 * hr, z * 0.6 * hr), 0.1 * hr + 0.2, 0.03 * hr + 0.1, Mat.Bone, 0.2);
  b.cap(hp(nx, tipY - 0.12 * hr, 0), hp(nx - sl * 0.35, tipY - 0.25 * hr - jo * 0.3, 0.25 * hr), 0.035 * hr + 0.12, 0.03 * hr + 0.1, Mat.Dark, 0.1);   // the mouth line
  b.ell(hp(0.1 * hr, -0.5 * hr - jo * 0.3, 0), hp(nx - 0.1 * hr, tipY - 0.35 * hr - jo, 0), 0.34 * hr, 0.2 * hr, o.pale ? Mat.Alt : Mat.Body, 2.5);   // the lower jaw
  if (c.jaw > 0.15) b.ell(hp(0.5 * hr, -0.4 * hr - jo * 0.3, 0), hp(nx - 0.2 * hr, tipY - 0.25 * hr - jo * 0.5, 0), 0.2 * hr, 0.07 * hr + jo * 0.25, Mat.Flesh, 0.3);
  const er = Math.max(0.16 * hr, 0.9);
  for (const z of [1, -1]) {
    b.ell(hp(0.3 * hr, 0.4 * hr + (o.brow ?? 0) * 0.1 * hr, z * 0.55 * hr), hp(0.85 * hr, 0.36 * hr, z * 0.64 * hr), 0.18 * hr * (1 + (o.brow ?? 0)), 0.16 * hr * (1 + (o.brow ?? 0)), Mat.Body, 1.5);
    if (o.mask) b.ell(hp(0.4 * hr, 0.3 * hr, z * 0.62 * hr), hp(1.0 * hr, -0.05 * hr, z * 0.45 * hr), 0.2 * hr, 0.26 * hr, Mat.Dark, 0.6);
    if (o.bare) b.ell(hp(0.5 * hr, 0.1 * hr, z * 0.45 * hr), hp(0.9 * hr, -0.1 * hr, z * 0.4 * hr), 0.3 * hr, 0.34 * hr, o.pale ? Mat.Flesh : Mat.Dark, 1.2);
    b.eye(hp(0.55 * hr, 0.24 * hr, z * 0.64 * hr), er, fr.dv(0.5, 0.1, z * 0.85), c.closed);
    const es = (o.earS ?? 1) * hr;
    switch (o.ear ?? 'point') {
      case 'point': b.cap(hp(-0.25 * hr, 0.62 * hr, z * 0.58 * hr), hp(-0.4 * hr, 0.7 * hr + 2.3 * es, z * 0.85 * hr), 0.52 * hr, 0.09 * hr, Mat.Body, 0.6); b.cap(hp(-0.14 * hr, 0.7 * hr, z * 0.6 * hr), hp(-0.28 * hr, 0.7 * hr + 1.9 * es, z * 0.82 * hr), 0.34 * hr, 0.05 * hr, Mat.Alt, 0.3); break;
      case 'big': b.cap(hp(-0.25 * hr, 0.62 * hr, z * 0.6 * hr), hp(-0.5 * hr, 0.7 * hr + 1.9 * es, z * 1.15 * hr), 0.5 * hr, 0.12 * hr, Mat.Body, 0.6); b.cap(hp(-0.14 * hr, 0.7 * hr, z * 0.62 * hr), hp(-0.38 * hr, 0.7 * hr + 1.6 * es, z * 1.1 * hr), 0.34 * hr, 0.06 * hr, Mat.Alt, 0.3); break;
      case 'long': b.ell(hp(-0.3 * hr, 0.6 * hr, z * 0.6 * hr), hp(-1.3 * hr, 0.9 * hr + 0.4 * es, z * 0.9 * hr), 0.25 * hr, 0.08 * hr, Mat.Body, 1.0); break;
      case 'round': b.ball(hp(-0.3 * hr, 0.9 * hr, z * 0.72 * hr), 0.4 * es + 0.3, Mat.Body, 0.6); b.ball(hp(-0.16 * hr, 0.92 * hr, z * 0.7 * hr), 0.24 * es + 0.2, Mat.Alt, 0.3); break;
      case 'small': b.ball(hp(-0.3 * hr, 0.65 * hr, z * 0.8 * hr), 0.2 * es + 0.25, Mat.Body, 0.8); break;
      case 'floppy': b.ell(hp(-0.2 * hr, 0.6 * hr, z * 0.65 * hr), hp(-0.6 * hr, 0.0, z * 1.1 * hr), 0.35 * hr, 0.08 * hr, Mat.Body, 1.0); break;
      default: break;
    }
  }
  if (o.crest) for (let i = 0; i < 6; i++) b.ell(hp((0.3 - i * 0.4) * hr, 0.9 * hr, 0), hp((-0.1 - i * 0.4) * hr, 1.5 * hr, 0), 0.15 * hr + 0.2, 0.08 * hr + 0.2, Mat.Accent, 0.6);
}

export const mamSpec = (o: MamSpec): HeroSpec => {
  const cr = o.cr ?? 0.12, rr = o.rr ?? 0.11;
  const hip = o.hip ?? 0.3;
  const cloven = o.cloven ?? false;
  const tl = o.tail ?? 0.3;
  return {
    len: o.len ?? 0.42, cr, rr, wid: o.wid ?? 0.8, tuck: o.tuck ?? 0.15, hipY: hip, hipYR: o.hipR ?? hip,
    leg: cloven ? 'cloven' : 'cat', legR: o.legR ?? 0.035, stance: (o.legR ?? 0.035) * 1.5, pastern: cloven ? 0.15 : 0.2, hind: o.hind ?? 0.4,
    neck: o.neck ?? 0.12, neckAng: o.ang ?? 24, neckR0: cr * 0.78, neckR1: (o.head ?? 0.1) * 0.8, neckRise: 0,
    head: o.head, yaw0: o.yaw ?? 0.75, lies: true,
    tail: { len: tl, r0: o.tailR ?? 0.03, r1: (o.tailR ?? 0.03) * 0.5, n: 7, droop: o.tailDroop ?? 0.6, tuft: o.tuft ?? 0, mat: Mat.Body },
    headFn: (c) => mamHead(c, o),
    bodyFn: (o.shag || o.hump || o.stripe || o.slope || o.armour || o.quills) ? (c) => {
      const { b, C, cr: ccr, R, rr: rrr0, } = c;
      if (o.hump) b.ell([C[0] - ccr * 0.4, C[1] + ccr * 0.5, 0], [C[0] + ccr * 0.4, C[1] + ccr * (0.3 + o.hump * 0.3), 0], ccr * 0.6, ccr * (0.3 + o.hump * 0.5), Mat.Body, 4);
      if (o.shag) for (let i = 0; i < 12; i++) {
        const t = i / 11, x = C[0] + (R[0] - C[0]) * t * 0.9, y = C[1] + (R[1] - C[1]) * t - ccr * 0.4;
        const len = o.shag * ccr * (0.5 + hsh(i * 3.1) * 0.7);
        for (const z of [-1, 1]) b.ell([x, y + ccr * 0.3, z * ccr * 0.7], [x - ccr * 0.1, y + ccr * 0.3 - len, z * ccr * 0.74], ccr * 0.14 + 0.25, ccr * 0.1 + 0.2, hsh(i * 2 + z) > 0.7 ? Mat.Dark : Mat.Accent, 0.4);
      }
      if (o.armour) for (let i = 0; i < 6; i++) {
        const t = i / 5, x = C[0] - ccr * 0.4 + (R[0] - C[0] + ccr * 0.8) * t, y = C[1] + (R[1] - C[1]) * t;
        b.ell([x, y + ccr * 0.95, -ccr * 0.6], [x, y + ccr * 0.95, ccr * 0.6], ccr * 0.28, ccr * 0.22, Mat.Accent, 0.5);
      }
      if (o.quills) for (let i = 0; i < 26; i++) {
        const a = (hsh(i) - 0.5) * 3.0, t = hsh(i * 2.3);
        const x = C[0] + (R[0] - C[0]) * t, y = C[1] + (R[1] - C[1]) * t + ccr * 0.3 + Math.cos(a) * ccr * 0.8;
        b.cap([x, y, Math.sin(a) * ccr * 0.9], [x - ccr * 0.5, y + ccr * 0.4, Math.sin(a) * ccr * 1.2], 0.3, 0.12, Mat.Accent, 0.2);
      }
      if (o.stripe) b.ell([C[0] - ccr * 0.2, C[1] + ccr * 0.78, 0], [R[0] + rrr0 * 0.3, R[1] + rrr0 * 0.75, 0], ccr * 0.28, ccr * 0.16, Mat.Alt, 0.8);
      void slopeUnused;
    } : undefined,
  };
};
const slopeUnused = 0;

const M: Record<string, MamSpec> = {
  // dogs and hyenas
  'grey-wolf': { len: 0.46, cr: 0.12, rr: 0.105, hip: 0.4, legR: 0.03, head: 0.085, snout: 1.0, snoutR: 0.42, ear: 'point', earS: 0.8, cheek: 0.8, tail: 0.34, tailR: 0.04, tuft: 0.1, neck: 0.14, ang: 18, wid: 0.72 },
  'arctic-wolf': { len: 0.46, cr: 0.125, rr: 0.11, hip: 0.38, legR: 0.032, head: 0.085, snout: 0.9, snoutR: 0.42, ear: 'point', earS: 0.6, cheek: 0.9, tail: 0.32, tailR: 0.045, tuft: 0.1, neck: 0.13, ang: 18, wid: 0.72 },
  'dingo': { len: 0.44, cr: 0.11, rr: 0.1, hip: 0.36, legR: 0.028, head: 0.08, snout: 0.9, snoutR: 0.4, ear: 'point', earS: 0.8, tail: 0.3, tailR: 0.035, neck: 0.12, wid: 0.72 },
  'red-fox': { len: 0.42, cr: 0.1, rr: 0.09, hip: 0.32, legR: 0.024, head: 0.075, snout: 1.1, snoutR: 0.36, ear: 'point', earS: 1.0, cheek: 0.8, pale: true, tail: 0.42, tailR: 0.05, tuft: 0.12, neck: 0.1, wid: 0.7 },
  'arctic-fox': { len: 0.38, cr: 0.11, rr: 0.1, hip: 0.28, legR: 0.026, head: 0.075, snout: 0.7, snoutR: 0.38, ear: 'round', earS: 0.8, cheek: 1.0, tail: 0.36, tailR: 0.055, neck: 0.1, wid: 0.78 },
  'maned-wolf': { len: 0.42, cr: 0.1, rr: 0.09, hip: 0.5, legR: 0.024, head: 0.08, snout: 1.1, snoutR: 0.36, ear: 'big', earS: 0.7, crest: true, tail: 0.28, tailR: 0.04, neck: 0.15, ang: 30, wid: 0.66 },
  'african-wild-dog': { len: 0.44, cr: 0.11, rr: 0.1, hip: 0.4, legR: 0.028, head: 0.085, snout: 0.7, snoutR: 0.42, ear: 'big', earS: 0.8, mask: true, tail: 0.3, tailR: 0.04, tuft: 0.1, neck: 0.12, wid: 0.68 },
  'spotted-hyena': { len: 0.44, cr: 0.14, rr: 0.1, hip: 0.4, hipR: 0.3, legR: 0.034, head: 0.095, snout: 0.6, snoutR: 0.5, ear: 'round', earS: 1.0, crest: true, tail: 0.14, tailR: 0.03, neck: 0.16, ang: 15, wid: 0.72, cheek: 0.4 },
  'brown-hyena': { len: 0.44, cr: 0.14, rr: 0.1, hip: 0.4, hipR: 0.3, legR: 0.034, head: 0.095, snout: 0.6, snoutR: 0.5, ear: 'point', earS: 1.0, crest: true, shag: 0.9, tail: 0.18, tailR: 0.035, neck: 0.16, ang: 15, wid: 0.72 },
  // mustelids, otters, raccoon
  'honey-badger': { len: 0.34, cr: 0.11, rr: 0.11, hip: 0.18, legR: 0.034, head: 0.08, snout: 0.5, snoutR: 0.45, ear: 'none', tail: 0.3, tailR: 0.025, neck: 0.1, wid: 0.9, stripe: true },
  'eurasian-otter': { len: 0.425, cr: 0.09, rr: 0.1, hip: 0.18, legR: 0.03, head: 0.08, snout: 0.35, snoutR: 0.6, ear: 'small', tail: 0.3, tailR: 0.045, neck: 0.1, wid: 0.9, pale: true, cheek: 0.6 },
  'american-river-otter': { len: 0.425, cr: 0.09, rr: 0.1, hip: 0.18, legR: 0.03, head: 0.08, snout: 0.35, snoutR: 0.6, ear: 'small', tail: 0.3, tailR: 0.045, neck: 0.1, wid: 0.9, pale: true, cheek: 0.6 },
  'small-clawed-otter': { len: 0.374, cr: 0.09, rr: 0.1, hip: 0.18, legR: 0.03, head: 0.085, snout: 0.3, snoutR: 0.6, ear: 'small', tail: 0.3, tailR: 0.04, neck: 0.1, wid: 0.9, pale: true, cheek: 0.6 },
  'sea-otter': { len: 0.391, cr: 0.11, rr: 0.11, hip: 0.18, legR: 0.03, head: 0.09, snout: 0.25, snoutR: 0.65, ear: 'small', tail: 0.3, tailR: 0.04, neck: 0.1, wid: 0.9, pale: true, cheek: 0.8 },
  'platypus': { len: 0.391, cr: 0.1, rr: 0.1, hip: 0.18, legR: 0.03, head: 0.075, snout: 0.8, snoutR: 0.7, bill: true, ear: 'none', tail: 0.3, tailR: 0.05, neck: 0.1, wid: 0.9 },
  'raccoon': { len: 0.42, cr: 0.11, rr: 0.12, hip: 0.22, legR: 0.033, head: 0.085, snout: 0.6, snoutR: 0.42, ear: 'round', earS: 0.8, mask: true, tail: 0.38, tailR: 0.05, tuft: 0.05, neck: 0.08, wid: 0.9 },
  // pigs, tapirs and other odd long-nosed mammals
  'warthog': { len: 0.42, cr: 0.15, rr: 0.14, hip: 0.3, legR: 0.04, head: 0.11, snout: 0.9, snoutR: 0.65, ear: 'point', earS: 0.8, tusk: true, crest: true, shag: 0.5, tail: 0.2, tailR: 0.015, tuft: 0.08, cloven: true, neck: 0.1, ang: 15, wid: 0.85, cheek: 0.7 },
  'malayan-tapir': { len: 0.46, cr: 0.16, rr: 0.16, hip: 0.3, legR: 0.045, head: 0.11, snout: 1.0, snoutR: 0.55, proboscis: true, ear: 'round', earS: 0.8, tail: 0.04, tailR: 0.03, cloven: true, neck: 0.1, ang: 12, wid: 0.9 },
  'south-american-tapir': { len: 0.46, cr: 0.16, rr: 0.16, hip: 0.3, legR: 0.045, head: 0.11, snout: 1.0, snoutR: 0.55, proboscis: true, ear: 'round', earS: 0.8, crest: true, tail: 0.04, tailR: 0.03, cloven: true, neck: 0.1, ang: 12, wid: 0.9 },
  'aardvark': { len: 0.44, cr: 0.13, rr: 0.15, hip: 0.26, hipR: 0.3, legR: 0.04, head: 0.09, snout: 1.3, snoutR: 0.5, proboscis: true, ear: 'long', earS: 1.2, tail: 0.3, tailR: 0.04, neck: 0.08, ang: 10, wid: 0.85 },
  'giant-anteater': { len: 0.46, cr: 0.12, rr: 0.12, hip: 0.3, legR: 0.036, head: 0.075, snout: 2.3, snoutR: 0.35, proboscis: true, ear: 'small', tail: 0.45, tailR: 0.07, shag: 1.3, neck: 0.12, ang: 5, wid: 0.8, stripe: true },
  // rodents and marsupials on four legs
  'capybara': { len: 0.44, cr: 0.13, rr: 0.14, hip: 0.18, legR: 0.034, head: 0.1, snout: 0.45, snoutR: 0.7, ear: 'small', tail: 0.01, tailR: 0.01, neck: 0.06, wid: 0.9, nose: 0.25, brow: 0.6 },
  'prairie-dog': { len: 0.34, cr: 0.11, rr: 0.11, hip: 0.14, legR: 0.026, head: 0.085, snout: 0.35, snoutR: 0.6, ear: 'small', tail: 0.1, tailR: 0.02, neck: 0.05, wid: 0.9 },
  'common-wombat': { len: 0.4, cr: 0.14, rr: 0.15, hip: 0.14, legR: 0.04, head: 0.095, snout: 0.35, snoutR: 0.7, ear: 'round', earS: 0.6, tail: 0.02, tailR: 0.02, neck: 0.05, wid: 0.95 },
  'tasmanian-devil': { len: 0.4, cr: 0.12, rr: 0.12, hip: 0.2, legR: 0.033, head: 0.095, snout: 0.5, snoutR: 0.6, ear: 'round', earS: 1.0, tail: 0.26, tailR: 0.04, neck: 0.07, wid: 0.9, cheek: 0.5 },
  // sloths, armoured, spiny
  'three-toed-sloth': { len: 0.34, cr: 0.12, rr: 0.12, hip: 0.18, legR: 0.03, head: 0.08, snout: 0.15, snoutR: 0.8, ear: 'none', mask: true, tail: 0.02, tailR: 0.02, neck: 0.05, wid: 0.9, shag: 0.8 },
  'giant-ground-sloth': { len: 0.44, cr: 0.19, rr: 0.2, hip: 0.3, legR: 0.06, head: 0.1, snout: 0.5, snoutR: 0.55, ear: 'small', tail: 0.3, tailR: 0.07, neck: 0.1, ang: 12, wid: 0.95, shag: 1.4 },
  'nine-banded-armadillo': { len: 0.38, cr: 0.11, rr: 0.12, hip: 0.12, legR: 0.028, head: 0.07, snout: 0.9, snoutR: 0.45, ear: 'long', earS: 0.8, tail: 0.28, tailR: 0.03, neck: 0.04, wid: 0.95, armour: true },
  'ground-pangolin': { len: 0.38, cr: 0.11, rr: 0.12, hip: 0.12, legR: 0.03, head: 0.065, snout: 0.9, snoutR: 0.45, ear: 'none', tail: 0.3, tailR: 0.05, neck: 0.04, wid: 0.95, armour: true },
  'european-hedgehog': { len: 0.3, cr: 0.11, rr: 0.12, hip: 0.09, legR: 0.022, head: 0.065, snout: 0.9, snoutR: 0.45, ear: 'round', earS: 0.5, tail: 0.02, tailR: 0.02, neck: 0.03, wid: 0.95, quills: true },
  // monkeys and apes
  'vervet-monkey': { len: 0.36, cr: 0.09, rr: 0.085, hip: 0.3, legR: 0.024, head: 0.098, snout: 0.4, snoutR: 0.55, ear: 'round', earS: 0.6, bare: true, pale: true, brow: 0.5, tail: 0.5, tailR: 0.022, neck: 0.12, ang: 30, wid: 0.8, cheek: 0.5 },
  'japanese-macaque': { len: 0.34, cr: 0.11, rr: 0.1, hip: 0.26, legR: 0.03, head: 0.111, snout: 0.45, snoutR: 0.55, ear: 'round', earS: 0.6, bare: true, pale: true, brow: 0.6, tail: 0.06, tailR: 0.025, neck: 0.12, ang: 30, wid: 0.85, shag: 0.5 },
  'chacma-baboon': { len: 0.42, cr: 0.12, rr: 0.1, hip: 0.34, legR: 0.034, head: 0.124, snout: 1.0, snoutR: 0.5, ear: 'small', bare: true, pale: true, brow: 1.0, tail: 0.38, tailR: 0.025, neck: 0.12, ang: 20, wid: 0.8, cheek: 0.5 },
  'ring-tailed-lemur': { len: 0.34, cr: 0.09, rr: 0.085, hip: 0.26, legR: 0.022, head: 0.091, snout: 0.9, snoutR: 0.35, ear: 'round', earS: 0.8, mask: true, pale: true, tail: 0.7, tailR: 0.032, neck: 0.12, ang: 30, wid: 0.75 },
  'tarsier': { len: 0.26, cr: 0.08, rr: 0.08, hip: 0.22, legR: 0.02, head: 0.111, snout: 0.15, snoutR: 0.55, ear: 'big', earS: 0.6, tail: 0.55, tailR: 0.012, neck: 0.12, wid: 0.8 },
  'chimpanzee': { len: 0.32, cr: 0.13, rr: 0.1, hip: 0.36, hipR: 0.24, legR: 0.04, head: 0.124, snout: 0.5, snoutR: 0.55, ear: 'round', earS: 1.4, bare: true, brow: 0.9, tail: 0.0, tailR: 0.01, neck: 0.12, ang: 15, wid: 0.85 },
  'western-gorilla': { len: 0.34, cr: 0.17, rr: 0.15, hip: 0.4, hipR: 0.26, legR: 0.055, head: 0.13, snout: 0.35, snoutR: 0.65, ear: 'small', bare: true, brow: 1.2, crest: true, tail: 0.0, tailR: 0.01, neck: 0.12, ang: 10, wid: 0.95 },
  'bornean-orangutan': { len: 0.32, cr: 0.15, rr: 0.13, hip: 0.4, hipR: 0.22, legR: 0.045, head: 0.124, snout: 0.35, snoutR: 0.65, ear: 'small', bare: true, brow: 0.7, tail: 0.0, tailR: 0.01, shag: 1.3, neck: 0.12, ang: 12, wid: 0.9, cheek: 1.0 },
  'white-handed-gibbon': { len: 0.26, cr: 0.09, rr: 0.08, hip: 0.4, hipR: 0.2, legR: 0.022, head: 0.091, snout: 0.35, snoutR: 0.55, ear: 'small', bare: true, mask: true, tail: 0.0, tailR: 0.01, neck: 0.12, ang: 20, wid: 0.75 },
};
for (const [id, o] of Object.entries(M)) HERO[id] = mamSpec(o);
void add; void lerp3; void mul; void norm; void sub;
export type { V3 };
