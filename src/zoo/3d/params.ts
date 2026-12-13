// From a species of the zoo to what the renderer draws: the family decides the builder and the base proportions,
// the id of the species and its colours adjust them (stripes for the zebra, a mane for the lion, a hump for the camel ...).
// Pure and deterministic: the same species is always the same animal.
import { B, type Pose } from './build';
import { type MatDef, Pat, type PatternDef, type Scene, Surf } from './model';
import { buildBird, type BirdSpec } from './bird';
import { Mat } from './model';
import { buildQuad, type QuadSpec } from './quad';
import { seedOf } from './vec';

/** The part of a Species that the 3D art needs. */
export interface Look { id: string; shape: string; size: 1 | 2 | 3 | 4; colours: [string, string] }

export const SIZE_PX = [19, 28, 39, 54];

// ---------- colour helpers ----------
const parse = (c: string): [number, number, number] => {
  let h = c.replace('#', '');
  if (h.length === 3) h = h.split('').map((x) => x + x).join('');
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
export const rgb = (r: number, g: number, b: number): string => '#' + [r, g, b].map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
export const mixc = (a: string, b: string, t: number): string => { const x = parse(a), y = parse(b); return rgb(x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t); };
export const shade = (c: string, k: number): string => { const x = parse(c); return rgb(x[0] * k, x[1] * k, x[2] * k); };
const dist = (a: string, b: string): number => { const x = parse(a), y = parse(b); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]) / 441; };

export interface Params {
  family: string;
  quad?: QuadSpec;
  bird?: BirdSpec;
  mats: MatDef[];
  pattern: PatternDef;
  eyeCol: string;
  belly: number;
  gloss: number;
  gain: number;
  L: number;
  seed: number;
}

const QUAD: Record<string, QuadSpec> = {
  bigcat: { len: 0.42, chest: 0.15, rump: 0.13, wid: 0.8, leg: 0.2, legR: 0.05, stance: 0.062, slope: 0.01, foot: 'paw', hock: 0.3, neck: 0.1, neckAng: 32, neckR0: 0.105, neckR1: 0.095, head: 0.115, snout: 0.45, snoutR: 0.55, snoutDrop: 0.3, cheek: 0.6, ear: 'round', earSize: 0.045, tail: 'tuft', tailLen: 0.55, mane: 'none', maneSize: 1 },
  elephant: { len: 0.46, chest: 0.2, rump: 0.2, wid: 0.8, leg: 0.27, legR: 0.062, stance: 0.105, slope: 0, foot: 'pad', hock: 0, neck: 0.15, neckAng: 8, neckY: -0.2, neckR0: 0.15, neckR1: 0.14, head: 0.15, snout: 0.1, snoutR: 0.6, snoutDrop: 0.2, cheek: 0.6, ear: 'big', earSize: 0.14, tail: 'tuft', tailLen: 0.34, mane: 'none', maneSize: 1, trunk: true, tusks: 1, belly: 0.03 },
  tall: { len: 0.4, chest: 0.12, rump: 0.11, wid: 0.7, leg: 0.5, legR: 0.038, stance: 0.055, slope: 0.1, foot: 'hoof', hock: 0.3, neck: 0.62, neckAng: 62, neckR0: 0.075, neckR1: 0.038, head: 0.055, snout: 1.1, snoutR: 0.6, snoutDrop: 0.35, cheek: 0.2, ear: 'leaf', earSize: 0.03, horn: { kind: 'ossicone', size: 0.08 }, tail: 'tuft', tailLen: 0.4, mane: 'short', maneSize: 0.5, sleepHead: 'back', lies: true },
  hoofed: { len: 0.44, chest: 0.15, rump: 0.145, wid: 0.78, leg: 0.34, legR: 0.044, stance: 0.055, slope: 0.02, foot: 'hoof', hock: 0.32, neck: 0.22, neckAng: 50, neckR0: 0.095, neckR1: 0.055, head: 0.08, snout: 1.3, snoutR: 0.62, snoutDrop: 0.45, cheek: 0.3, ear: 'long', earSize: 0.07, tail: 'horse', tailLen: 0.32, mane: 'horse', maneSize: 1, sleepHead: 'back' },
  hippo: { len: 0.46, chest: 0.24, rump: 0.24, wid: 0.95, leg: 0.07, legR: 0.085, stance: 0.13, slope: 0, foot: 'pad', hock: 0, neck: 0.05, neckAng: 5, neckR0: 0.2, neckR1: 0.19, head: 0.17, snout: 0.7, snoutR: 1.0, snoutDrop: 0.25, cheek: 0.5, ear: 'small', earSize: 0.035, tail: 'stub', tailLen: 0.1, mane: 'none', maneSize: 1, belly: 0.05 },
  rhino: { len: 0.5, chest: 0.23, rump: 0.22, wid: 0.85, leg: 0.14, legR: 0.08, stance: 0.115, slope: 0, foot: 'pad', hock: 0, neck: 0.09, neckAng: 8, neckR0: 0.17, neckR1: 0.15, head: 0.13, snout: 1.1, snoutR: 0.7, snoutDrop: 0.45, cheek: 0.4, ear: 'leaf', earSize: 0.045, horn: { kind: 'twin-nose', size: 0.12 }, tail: 'tuft', tailLen: 0.28, mane: 'none', maneSize: 1, belly: 0.04 },
};

const BIRD: Record<string, BirdSpec> = {
  penguin: { len: 0.56, h: 0.16, wid: 0.8, tilt: 78, leg: 0.02, legR: 0.02, stance: 0.5, waddle: true, neck: 0.0, neckR: 0.1, neckA: 80, neckS: 0, head: 0.095, beak: 0.1, beakR: 0.03, beakKind: 'cone', tail: 0.1, tailW: 0.04, wing: 0.3, wingW: 0.03, flipper: true, front: 1, beakMat: Mat.Accent, legMat: Mat.Accent, wingMat: Mat.Body, headMat: Mat.Body },
  waterbird: { len: 0.34, h: 0.1, wid: 0.62, tilt: 22, leg: 0.5, legR: 0.016, stance: 0.35, wade: true, neck: 0.46, neckR: 0.03, neckA: 78, neckS: 0.55, head: 0.055, beak: 0.12, beakR: 0.026, beakKind: 'bent', tail: 0.1, tailW: 0.05, wing: 0.3, wingW: 0.05, legMat: Mat.Accent, headMat: Mat.Body },
};

function quadFor(sh: string, id: string): QuadSpec {
  const q = { ...(QUAD[sh] ?? QUAD.bigcat) };
  const has = (...k: string[]): boolean => k.some((x) => id.includes(x));
  if (sh === 'bigcat') {
    if (has('lion') && !has('asiatic')) { q.mane = 'lion'; q.maneSize = 1.1; q.head = 0.15; }
    if (has('tiger')) { q.len = 0.6; q.chest = 0.21; }
  }
  if (sh === 'hoofed' && has('zebra', 'quagga')) { q.ear = 'round'; q.earSize = 0.05; q.tail = 'tuft'; q.mane = 'horse'; q.accentMane = true; }
  if (sh === 'rhino' && has('white', 'indian')) q.horn = { kind: 'nose', size: 0.14 };
  return q;
}

function patternFor(id: string, _sh: string, c1: string, c2: string): PatternDef {
  const has = (...k: string[]): boolean => k.some((x) => id.includes(x));
  const seed = seedOf(id) * 40;
  let kind: number = Pat.None;
  let scale = 0.12;
  let col = dist(c1, c2) > 0.12 ? c2 : shade(c1, 0.35);
  let contrast = 1;
  if (has('tiger')) { kind = Pat.Stripes; scale = 0.19; col = '#241a14'; }
  else if (has('zebra', 'quagga')) { kind = Pat.Stripes; scale = 0.22; col = '#1d1b1a'; }
  else if (has('giraffe')) { kind = Pat.Giraffe; scale = 0.12; }
  else if (has('leopard', 'jaguar', 'ocelot')) { kind = Pat.Rosettes; scale = 0.16; col = '#2b2018'; }
  else if (has('cheetah', 'serval', 'hyena')) { kind = Pat.Spots; scale = 0.17; col = '#2b2018'; }
  return { kind, scale, contrast, seed, col };
}

export function paramsFor(sp: Look): Params {
  const id = sp.id;
  const [c1, c2] = sp.colours;
  const pattern = patternFor(id, sp.shape, c1, c2);
  const fur: MatDef = { col: c1, patterned: true, surf: Surf.Fur, bump: 0.35, gloss: 0.1, fuzz: 0.7 };
  const skinned = ['elephant', 'rhino', 'hippo'].includes(sp.shape);
  const body: MatDef = skinned ? { col: c1, patterned: false, surf: Surf.Skin, bump: 0.18, gloss: 0.15, fuzz: 0.1 } : fur;
  const mats: MatDef[] = [
    body,
    { col: mixc(c1, '#fff4dc', 0.5), patterned: false, surf: Surf.Fur, bump: 0.3, gloss: 0.1, fuzz: 0.6 },
    { col: c2, patterned: false, surf: Surf.Fur, bump: 0.5, gloss: 0.1, fuzz: 0.8 },
    { col: shade(c1, 0.3), patterned: false, surf: Surf.Smooth, bump: 0, gloss: 0.7, fuzz: 0 },
    { col: '#101010', patterned: false, surf: Surf.Smooth, bump: 0, gloss: 1, fuzz: sp.shape.includes('bird') || sp.shape === 'penguin' ? 1 : 0.5 },
    { col: '#efe6cf', patterned: false, surf: Surf.Smooth, bump: 0.1, gloss: 0.5, fuzz: 0 },
    { col: '#e58a8a', patterned: false, surf: Surf.Smooth, bump: 0, gloss: 0.6, fuzz: 0 },
    body,
  ];
  if (sp.id.includes('zebra')) { mats[0] = { ...fur, col: '#f4efe6' }; mats[2] = { ...mats[2], col: '#f4efe6' }; }
  return {
    family: sp.shape, quad: QUAD[sp.shape] ? quadFor(sp.shape, id) : undefined, bird: BIRD[sp.shape], mats, pattern, eyeCol: sp.id.includes('lion') || sp.id.includes('tiger') ? '#d6a21e' : '#5a3a1a',
    belly: 0.5, gloss: 0.1, gain: 1, L: SIZE_PX[Math.max(0, Math.min(3, sp.size - 1))], seed: seedOf(id),
  };
}

export function sceneFor(sp: Look, pose: Pose): Scene {
  const p = paramsFor(sp);
  const b = new B();
  if (p.quad) buildQuad(b, p.quad, pose, p.L);
  if (p.bird) buildBird(b, p.bird, pose, p.L);
  return { prims: b.prims, mats: p.mats, pattern: p.pattern, eyeCol: p.eyeCol, belly: p.belly, gloss: p.gloss, gain: p.gain };
}
