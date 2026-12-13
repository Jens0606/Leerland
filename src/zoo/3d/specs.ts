// The proportions of every family of animals and the changes that a species makes to them (a mane for the lion, a hump
// for the camel, antlers for deer ...). Sizes are in units of L, the nominal length of the size class. Pure data and rules.
import type { BirdSpec } from './bird';
import type { CrawlSpec } from './crawl';
import type { MiscSpec } from './misc';
import { Mat } from './model';
import type { QuadSpec } from './quad';
import type { SwimSpec } from './swim';

export type Model =
  | { k: 'quad'; q: QuadSpec }
  | { k: 'bird'; q: BirdSpec }
  | { k: 'swim'; q: SwimSpec }
  | { k: 'crawl'; q: CrawlSpec }
  | { k: 'misc'; q: MiscSpec };

const Q0: QuadSpec = { len: 0.44, chest: 0.14, rump: 0.13, wid: 0.8, leg: 0.25, legR: 0.045, stance: 0.06, slope: 0, foot: 'paw', hock: 0.3, neck: 0.1, neckAng: 30, neckR0: 0.09, neckR1: 0.08, head: 0.1, snout: 0.5, snoutR: 0.55, snoutDrop: 0.3, cheek: 0.5, ear: 'round', earSize: 0.045, tail: 'short', tailLen: 0.3, mane: 'none', maneSize: 1 };
const q = (o: Partial<QuadSpec>): QuadSpec => ({ ...Q0, ...o });

const QUAD: Record<string, QuadSpec> = {
  cat: q({ len: 0.4, chest: 0.12, rump: 0.11, leg: 0.2, legR: 0.04, stance: 0.052, head: 0.11, snout: 0.3, ear: 'point', earSize: 0.055, tail: 'whip', tailLen: 0.55, neckR0: 0.09, neckR1: 0.08 }),
  bigcat: q({ len: 0.42, chest: 0.15, rump: 0.13, leg: 0.2, legR: 0.055, stance: 0.065, slope: 0.01, neck: 0.1, neckR0: 0.105, neckR1: 0.095, head: 0.115, snout: 0.45, cheek: 0.6, ear: 'round', earSize: 0.045, tail: 'tuft', tailLen: 0.55 }),
  bear: q({ len: 0.4, chest: 0.19, rump: 0.18, wid: 0.9, leg: 0.12, legR: 0.07, stance: 0.085, slope: 0.03, foot: 'bear', hock: 0, neck: 0.1, neckAng: 28, neckR0: 0.14, neckR1: 0.11, head: 0.12, snout: 0.5, snoutR: 0.6, cheek: 0.55, ear: 'round', earSize: 0.04, tail: 'stub', tailLen: 0.1 }),
  hoofed: q({ len: 0.44, chest: 0.15, rump: 0.145, wid: 0.78, leg: 0.34, legR: 0.044, stance: 0.055, slope: 0.02, foot: 'hoof', hock: 0.32, neck: 0.24, neckAng: 50, neckR0: 0.095, neckR1: 0.055, head: 0.08, snout: 1.3, snoutR: 0.62, snoutDrop: 0.45, cheek: 0.3, ear: 'long', earSize: 0.06, tail: 'horse', tailLen: 0.3, mane: 'horse', sleepHead: 'back' }),
  tall: q({ len: 0.4, chest: 0.12, rump: 0.11, wid: 0.7, leg: 0.5, legR: 0.038, stance: 0.055, slope: 0.1, foot: 'hoof', hock: 0.3, neck: 0.62, neckAng: 62, neckR0: 0.075, neckR1: 0.038, head: 0.055, snout: 1.1, snoutR: 0.6, snoutDrop: 0.35, cheek: 0.2, ear: 'leaf', earSize: 0.03, horn: { kind: 'ossicone', size: 0.08 }, tail: 'tuft', tailLen: 0.4, mane: 'short', maneSize: 0.5, sleepHead: 'back' }),
  elephant: q({ len: 0.46, chest: 0.2, rump: 0.2, leg: 0.27, legR: 0.062, stance: 0.105, foot: 'pad', hock: 0, neck: 0.15, neckAng: 8, neckY: -0.2, neckR0: 0.15, neckR1: 0.14, head: 0.15, snout: 0.1, snoutR: 0.6, snoutDrop: 0.2, cheek: 0.6, ear: 'big', earSize: 0.14, tail: 'tuft', tailLen: 0.34, trunk: true, tusks: 1, belly: 0.03 }),
  rhino: q({ len: 0.5, chest: 0.23, rump: 0.22, wid: 0.85, leg: 0.14, legR: 0.08, stance: 0.115, foot: 'pad', hock: 0, neck: 0.09, neckAng: 8, neckR0: 0.17, neckR1: 0.15, head: 0.13, snout: 1.1, snoutR: 0.7, snoutDrop: 0.45, cheek: 0.4, ear: 'leaf', earSize: 0.045, horn: { kind: 'twin-nose', size: 0.12 }, tail: 'tuft', tailLen: 0.28, belly: 0.04 }),
  hippo: q({ len: 0.46, chest: 0.24, rump: 0.24, wid: 0.95, leg: 0.07, legR: 0.085, stance: 0.13, foot: 'pad', hock: 0, neck: 0.1, neckAng: 0, neckY: 0.1, neckR0: 0.2, neckR1: 0.19, head: 0.17, snout: 0.7, snoutR: 1.0, snoutDrop: 0.25, cheek: 0.5, ear: 'small', earSize: 0.035, tail: 'stub', tailLen: 0.1, belly: 0.05 }),
  pig: q({ len: 0.4, chest: 0.15, rump: 0.145, wid: 0.9, leg: 0.1, legR: 0.045, stance: 0.06, foot: 'cloven', hock: 0.15, neck: 0.05, neckAng: 20, neckR0: 0.12, neckR1: 0.11, head: 0.11, snout: 0.5, snoutR: 0.85, snoutDrop: 0.25, ear: 'floppy', earSize: 0.06, tail: 'rat', tailLen: 0.15, belly: 0.03 }),
  dog: q({ len: 0.42, chest: 0.12, rump: 0.11, wid: 0.75, leg: 0.25, legR: 0.04, stance: 0.05, neck: 0.1, neckAng: 40, neckR0: 0.085, neckR1: 0.07, head: 0.085, snout: 1.0, snoutR: 0.45, snoutDrop: 0.3, cheek: 0.4, ear: 'point', earSize: 0.065, tail: 'bushy', tailLen: 0.4 }),
  camel: q({ len: 0.46, chest: 0.15, rump: 0.14, wid: 0.75, leg: 0.4, legR: 0.04, stance: 0.06, foot: 'pad', hock: 0.25, neck: 0.36, neckAng: 55, neckR0: 0.08, neckR1: 0.05, head: 0.075, snout: 0.8, snoutR: 0.6, snoutDrop: 0.4, ear: 'small', earSize: 0.03, tail: 'short', tailLen: 0.2, sleepHead: 'front' }),
  otter: q({ len: 0.46, chest: 0.1, rump: 0.095, wid: 0.9, leg: 0.05, legR: 0.035, stance: 0.04, neck: 0.04, neckR0: 0.09, neckR1: 0.085, head: 0.09, snout: 0.3, snoutR: 0.65, ear: 'small', earSize: 0.025, tail: 'fat', tailLen: 0.4, hock: 0.1 }),
  rodent: q({ len: 0.3, chest: 0.11, rump: 0.11, wid: 0.9, leg: 0.06, legR: 0.03, stance: 0.04, neck: 0.04, neckAng: 25, neckR0: 0.09, neckR1: 0.08, head: 0.09, snout: 0.4, snoutR: 0.6, ear: 'round', earSize: 0.045, tail: 'rat', tailLen: 0.3, hock: 0.15 }),
  marsupial: q({ len: 0.38, chest: 0.13, rump: 0.14, wid: 0.85, leg: 0.12, legR: 0.045, stance: 0.055, neck: 0.1, neckAng: 50, neckR0: 0.09, neckR1: 0.07, head: 0.09, snout: 0.6, snoutR: 0.55, ear: 'round', earSize: 0.05, tail: 'fat', tailLen: 0.35, hock: 0.2 }),
  primate: q({ len: 0.3, chest: 0.1, rump: 0.09, wid: 0.85, leg: 0.13, legR: 0.03, stance: 0.045, slope: 0.01, neck: 0.05, neckAng: 40, neckR0: 0.075, neckR1: 0.07, head: 0.09, snout: 0.35, snoutR: 0.6, ear: 'round', earSize: 0.04, tail: 'whip', tailLen: 0.6, hock: 0.1 }),
  ape: q({ len: 0.28, chest: 0.14, rump: 0.12, wid: 0.9, leg: 0.1, legR: 0.055, stance: 0.07, slope: 0.1, foot: 'bear', hock: 0, neck: 0.04, neckAng: 25, neckR0: 0.12, neckR1: 0.11, head: 0.1, snout: 0.3, snoutR: 0.75, cheek: 0.6, ear: 'small', earSize: 0.03, tail: 'none', tailLen: 0 }),
  sloth: q({ len: 0.32, chest: 0.13, rump: 0.13, wid: 0.9, leg: 0.13, legR: 0.035, stance: 0.06, slope: 0.02, foot: 'bear', hock: 0, neck: 0.05, neckR0: 0.08, neckR1: 0.07, head: 0.085, snout: 0.15, snoutR: 0.8, ear: 'none', tail: 'stub', tailLen: 0.06 }),
  armadillo: q({ len: 0.34, chest: 0.12, rump: 0.12, wid: 0.9, leg: 0.05, legR: 0.03, stance: 0.055, foot: 'bear', hock: 0, neck: 0.04, neckR0: 0.08, neckR1: 0.07, head: 0.07, snout: 0.9, snoutR: 0.45, ear: 'long', earSize: 0.04, tail: 'rat', tailLen: 0.3, shell: 0.9 }),
  spiny: q({ len: 0.3, chest: 0.11, rump: 0.11, wid: 0.95, leg: 0.03, legR: 0.025, stance: 0.04, foot: 'bear', hock: 0, neck: 0.03, neckR0: 0.08, neckR1: 0.075, head: 0.07, snout: 0.8, snoutR: 0.45, ear: 'small', earSize: 0.02, tail: 'stub', tailLen: 0.05, quills: 8 }),
  sauropod: q({ len: 0.5, chest: 0.19, rump: 0.2, wid: 0.8, leg: 0.28, legR: 0.075, stance: 0.115, foot: 'pad', hock: 0, neck: 0.78, neckAng: 50, neckR0: 0.12, neckR1: 0.04, head: 0.055, snout: 0.35, snoutR: 0.7, ear: 'none', tail: 'whip', tailLen: 0.95, tailN: 7, belly: 0.03 }),
  ceratopsian: q({ len: 0.42, chest: 0.19, rump: 0.19, wid: 0.85, leg: 0.1, legR: 0.07, stance: 0.1, foot: 'pad', hock: 0, neck: 0.06, neckAng: 5, neckR0: 0.15, neckR1: 0.14, head: 0.13, snout: 0.9, snoutR: 0.7, snoutDrop: 0.4, ear: 'none', horn: { kind: 'twin-nose', size: 0.14 }, frill: 0.18, tail: 'whip', tailLen: 0.35 }),
  armored: q({ len: 0.45, chest: 0.17, rump: 0.19, wid: 0.85, leg: 0.12, legR: 0.065, stance: 0.1, slope: -0.07, foot: 'pad', hock: 0, neck: 0.12, neckAng: -10, neckR0: 0.1, neckR1: 0.07, head: 0.07, snout: 1.0, snoutR: 0.55, ear: 'none', tail: 'whip', tailLen: 0.5, plates: 7, spikes: true }),
  hadrosaur: q({ len: 0.4, chest: 0.15, rump: 0.16, wid: 0.75, leg: 0.28, legR: 0.055, stance: 0.07, slope: -0.04, foot: 'pad', hock: 0.25, neck: 0.2, neckAng: 55, neckR0: 0.1, neckR1: 0.065, head: 0.075, snout: 1.4, snoutR: 0.85, snoutDrop: 0.35, ear: 'none', tail: 'whip', tailLen: 0.7, tailN: 5 }),
};

const B0: BirdSpec = { len: 0.5, h: 0.17, wid: 0.75, tilt: 25, leg: 0.1, legR: 0.012, stance: 0.4, neck: 0.12, neckR: 0.06, neckA: 60, neckS: 0.2, head: 0.11, beak: 0.09, beakR: 0.03, beakKind: 'cone', tail: 0.3, tailW: 0.06, wing: 0.35, wingW: 0.07 };
const bd = (o: Partial<BirdSpec>): BirdSpec => ({ ...B0, ...o });
const BIRD: Record<string, BirdSpec> = {
  bird: bd({}),
  bigbird: bd({ len: 0.5, h: 0.2, wid: 0.7, tilt: 12, leg: 0.6, legR: 0.025, stance: 0.35, neck: 0.55, neckR: 0.04, neckA: 75, neckS: 0.35, head: 0.06, beak: 0.1, beakR: 0.03, wing: 0.2, wingW: 0.1, tail: 0.15, tailW: 0.1 }),
  waterbird: bd({ len: 0.34, h: 0.1, wid: 0.62, tilt: 22, leg: 0.5, legR: 0.016, stance: 0.35, wade: true, neck: 0.46, neckR: 0.03, neckA: 78, neckS: 0.55, head: 0.055, beak: 0.12, beakR: 0.026, beakKind: 'bent', tail: 0.1, tailW: 0.05, wing: 0.3, wingW: 0.05 }),
  penguin: bd({ len: 0.56, h: 0.16, wid: 0.8, tilt: 78, leg: 0.02, legR: 0.02, stance: 0.5, waddle: true, neck: 0, neckR: 0.1, neckA: 80, neckS: 0, head: 0.095, beak: 0.1, beakR: 0.03, tail: 0.1, tailW: 0.04, wing: 0.3, wingW: 0.03, flipper: true, front: 1, beakMat: Mat.Accent, legMat: Mat.Accent, headMat: Mat.Body }),
  theropod: bd({ len: 0.5, h: 0.14, wid: 0.65, tilt: 14, leg: 0.3, legR: 0.04, stance: 0.4, neck: 0.12, neckR: 0.07, neckA: 40, neckS: 0.2, head: 0.1, beak: 0.2, beakR: 0.055, beakKind: 'big', tail: 0.55, tailW: 0.07, wing: 0.1, wingW: 0.03, legMat: Mat.Body, beakMat: Mat.Body, wingMat: Mat.Body, toes: true }),
};

const SWIM: Record<string, SwimSpec> = {
  fish: { len: 0.7, h: 0.17, wid: 0.45, peak: 0.4, nose: 0.35, tail: 'fish', tailSize: 0.3, dorsal: 0.9, dorsalPos: 0.35, pect: 0.2, pelvic: 0.15 },
  shark: { len: 1.0, h: 0.12, wid: 0.9, peak: 0.35, nose: 0.2, tail: 'shark', tailSize: 0.4, dorsal: 1.4, dorsalPos: 0.38, pect: 0.3, pelvic: 0.1, mouthUnder: true, finMat: Mat.Body },
  dolphin: { len: 0.9, h: 0.12, wid: 0.85, peak: 0.4, nose: 0.3, tail: 'fluke', tailSize: 0.32, dorsal: 0.9, dorsalPos: 0.45, pect: 0.2, pelvic: 0, beak: 0.12, finMat: Mat.Body },
  whale: { len: 1.15, h: 0.17, wid: 0.9, peak: 0.5, nose: 0.35, tail: 'fluke', tailSize: 0.4, dorsal: 0.3, dorsalPos: 0.62, pect: 0.3, pelvic: 0, finMat: Mat.Body },
  seal: { len: 0.7, h: 0.1, wid: 0.9, peak: 0.35, nose: 0.55, tail: 'seal', tailSize: 0.2, dorsal: 0, dorsalPos: 0, pect: 0.18, pelvic: 0.16, finMat: Mat.Body, whiskers: true, lift: 0.2 },
  manatee: { len: 0.8, h: 0.15, wid: 0.9, peak: 0.4, nose: 0.5, tail: 'paddle', tailSize: 0.3, dorsal: 0, dorsalPos: 0, pect: 0.14, pelvic: 0, finMat: Mat.Body },
  ray: { len: 0.55, h: 0.12, wid: 1.0, peak: 0.4, nose: 0.5, tail: 'ray', tailSize: 0.7, dorsal: 0, dorsalPos: 0, pect: 0.4, pelvic: 0, flat: true, wing: 0.55, finMat: Mat.Body, lift: 0.1 },
  'marine-reptile': { len: 0.9, h: 0.12, wid: 0.8, peak: 0.45, nose: 0.3, tail: 'fish', tailSize: 0.3, dorsal: 0.7, dorsalPos: 0.4, pect: 0.3, pelvic: 0.22, beak: 0.2, finMat: Mat.Body },
};

const CRAWL: Record<string, CrawlSpec> = {
  reptile: { kind: 'lizard', len: 0.3, h: 0.06, wid: 0.9, head: 0.06, snout: 0.8, leg: 0.03, legR: 0.018, tail: 0.5 },
  snake: { kind: 'snake', len: 0.9, h: 0.03, wid: 1, head: 0.05, snout: 1, leg: 0, legR: 0, tail: 0 },
  croc: { kind: 'croc', len: 0.5, h: 0.07, wid: 0.9, head: 0.07, snout: 2.4, leg: 0.03, legR: 0.025, tail: 0.5 },
  turtle: { kind: 'turtle', len: 0.4, h: 0.1, wid: 0.9, head: 0.045, snout: 0.5, leg: 0.03, legR: 0.025, tail: 0.04, shell: 1.0, longNeck: 0.1 },
  frog: { kind: 'frog', len: 0.3, h: 0.09, wid: 0.9, head: 0.075, snout: 0.4, leg: 0.02, legR: 0.025, tail: 0, longNeck: 0.02 },
};

const MISC: Record<string, MiscSpec> = {
  jelly: { kind: 'jelly', size: 1.1 }, octopus: { kind: 'octopus', size: 1.1 }, starfish: { kind: 'starfish', size: 1 }, seahorse: { kind: 'seahorse', size: 1 },
  insect: { kind: 'insect', size: 1 }, spider: { kind: 'spider', size: 1 }, bat: { kind: 'bat', size: 1 }, pterosaur: { kind: 'pterosaur', size: 1 },
};

const has = (id: string, ...k: string[]): boolean => k.some((x) => id.includes(x));

/** The model of a species: the family's proportions, changed by what the species is. */
export function modelFor(id: string, shape: string): Model {
  if (QUAD[shape] || ['cat', 'otter', 'rodent', 'marsupial'].includes(shape)) return { k: 'quad', q: quadFor(id, shape) };
  if (BIRD[shape]) return { k: 'bird', q: birdFor(id, shape) };
  if (SWIM[shape]) return { k: 'swim', q: swimFor(id, shape) };
  if (CRAWL[shape]) return { k: 'crawl', q: crawlFor(id, shape) };
  if (MISC[shape]) return { k: 'misc', q: miscFor(id, shape) };
  return { k: 'quad', q: quadFor(id, 'cat') };
}

function quadFor(id: string, shape: string): QuadSpec {
  const o = { ...(QUAD[shape] ?? QUAD.cat) };
  const h = (...k: string[]): boolean => has(id, ...k);
  switch (shape) {
    case 'cat':
      if (h('lynx', 'bobcat')) { o.tail = 'stub'; o.tailLen = 0.12; o.ear = 'point'; o.earSize = 0.065; o.leg = 0.26; }
      if (h('caracal', 'serval')) { o.ear = 'big'; o.earSize = 0.07; o.leg = 0.3; o.snout = 0.25; }
      if (h('cheetah')) { o.leg = 0.3; o.len = 0.46; o.chest = 0.11; o.head = 0.09; o.tailLen = 0.6; }
      if (h('red-panda')) { o.tail = 'bushy'; o.tailLen = 0.5; o.leg = 0.12; o.ear = 'round'; o.accentLegs = true; o.accentMuzzle = false; o.snout = 0.2; }
      if (h('pallas')) { o.ear = 'small'; o.tail = 'bushy'; o.tailLen = 0.35; o.leg = 0.12; o.snout = 0.15; }
      break;
    case 'bigcat':
      if (h('lion') && !h('asiatic')) { o.mane = 'lion'; o.maneSize = 1.0; o.head = 0.12; }
      if (h('asiatic-lion')) { o.mane = 'lion'; o.maneSize = 0.7; }
      if (h('tiger')) { o.len = 0.45; o.chest = 0.16; }
      if (h('smilodon')) { o.tusks = 1; o.tail = 'stub'; o.tailLen = 0.15; o.chest = 0.17; o.leg = 0.15; }
      if (h('leopard', 'jaguar', 'puma')) { o.len = 0.4; o.leg = 0.17; }
      if (h('clouded')) { o.tailLen = 0.7; o.leg = 0.15; }
      break;
    case 'bear':
      if (h('polar')) { o.neck = 0.12; o.head = 0.1; o.snout = 0.7; o.chest = 0.19; o.len = 0.46; }
      if (h('panda')) { o.accentLegs = true; o.accentEars = true; o.head = 0.14; o.snout = 0.35; o.cheek = 0.8; o.tail = 'stub'; }
      if (h('binturong')) { o.len = 0.36; o.chest = 0.13; o.rump = 0.12; o.leg = 0.1; o.tail = 'bushy'; o.tailLen = 0.4; o.head = 0.1; o.ear = 'round'; o.foot = 'paw'; o.legR = 0.04; }
      if (h('sun-bear', 'sloth-bear', 'spectacled')) { o.chest = 0.16; o.rump = 0.15; o.len = 0.36; o.legR = 0.055; if (h('sloth')) o.snout = 0.8; }
      if (h('cave', 'grizzly', 'brown')) { o.slope = 0.05; o.chest = 0.21; o.rump = 0.18; }
      break;
    case 'hoofed':
      hoofed(o, id);
      break;
    case 'tall':
      if (h('okapi')) { o.neck = 0.28; o.neckAng = 55; o.leg = 0.3; o.head = 0.07; o.slope = 0.05; o.accentLegs = false; o.ear = 'leaf'; o.earSize = 0.045; }
      break;
    case 'elephant':
      if (h('asian')) { o.ear = 'leaf'; o.earSize = 0.1; o.tusks = 0; o.head = 0.155; o.slope = -0.04; }
      if (h('mammoth')) { o.tusks = 2; o.slope = 0.05; o.head = 0.16; o.ear = 'leaf'; o.earSize = 0.07; }
      if (h('mastodon')) { o.tusks = 2; o.slope = 0.0; o.ear = 'leaf'; o.earSize = 0.08; }
      break;
    case 'rhino':
      if (h('indian', 'white')) o.horn = { kind: 'nose', size: 0.15 };
      if (h('woolly')) o.horn = { kind: 'nose', size: 0.2 };
      if (h('sumatran')) { o.chest = 0.18; o.rump = 0.17; o.leg = 0.12; o.len = 0.42; o.ear = 'round'; }
      if (h('white')) { o.slope = 0.05; o.neck = 0.14; o.head = 0.15; }
      break;
    case 'pig':
      if (h('warthog')) { o.mane = 'hyena'; o.maneSize = 0.8; o.tusks = 0; o.leg = 0.14; o.head = 0.12; o.horn = { kind: 'tusk', size: 0.05 }; o.tail = 'tuft'; o.tailLen = 0.25; }
      if (h('boar')) { o.mane = 'hyena'; o.maneSize = 0.6; o.horn = { kind: 'tusk', size: 0.04 }; o.leg = 0.13; o.slope = 0.03; }
      if (h('tapir')) { o.snout = 1.3; o.snoutR = 0.55; o.ear = 'round'; o.leg = 0.14; o.len = 0.44; o.foot = 'pad'; o.legR = 0.05; o.head = 0.11; o.tail = 'stub'; o.tailLen = 0.08; }
      if (h('aardvark')) { o.snout = 1.4; o.snoutR = 0.4; o.ear = 'long'; o.earSize = 0.08; o.tail = 'fat'; o.tailLen = 0.35; o.leg = 0.1; o.slope = -0.04; }
      if (h('anteater')) { o.snout = 2.8; o.snoutR = 0.3; o.ear = 'small'; o.tail = 'bushy'; o.tailLen = 0.55; o.leg = 0.13; o.len = 0.44; o.foot = 'bear'; o.head = 0.07; o.slope = 0.03; o.accentTail = true; }
      if (h('pot-bellied')) { o.belly = 0.1; o.leg = 0.05; }
      break;
    case 'dog':
      if (h('hyena')) { o.slope = 0.07; o.mane = 'hyena'; o.maneSize = 0.9; o.ear = 'round'; o.earSize = 0.06; o.tail = 'tuft'; o.tailLen = 0.2; o.head = 0.1; o.snout = 0.7; }
      if (h('fennec')) { o.ear = 'big'; o.earSize = 0.07; o.len = 0.3; o.leg = 0.18; }
      if (h('bat-eared')) { o.ear = 'big'; o.earSize = 0.07; o.len = 0.32; }
      if (h('maned')) { o.leg = 0.4; o.ear = 'big'; o.earSize = 0.06; o.mane = 'short'; o.maneSize = 0.8; o.tail = 'bushy'; }
      if (h('fox', 'aardwolf', 'jackal', 'coyote', 'dingo')) { o.snout = 1.1; }
      if (h('wolf', 'dhole', 'dingo', 'coyote', 'wild-dog')) { o.len = 0.44; o.leg = 0.27; }
      if (h('dire')) { o.len = 0.48; o.chest = 0.14; o.head = 0.1; }
      if (h('thylacine')) { o.tail = 'whip'; o.tailLen = 0.5; o.ear = 'round'; o.snout = 1.0; o.slope = 0; }
      if (h('arctic')) { o.ear = 'small'; o.earSize = 0.04; o.snout = 0.7; }
      break;
    case 'camel':
      if (h('dromedary')) o.hump = 0.12;
      if (h('bactrian')) o.hump = 0.1;
      if (h('alpaca', 'llama')) { o.ear = 'long'; o.earSize = 0.06; o.foot = 'cloven'; o.leg = 0.3; o.neck = 0.3; o.snout = 0.5; o.snoutR = 0.65; o.tail = 'short'; o.tailLen = 0.15; }
      break;
    case 'otter':
      if (h('skunk')) { o.tail = 'bushy'; o.tailLen = 0.4; o.leg = 0.08; o.len = 0.36; o.chest = 0.11; o.snout = 0.35; }
      if (h('badger', 'wolverine')) { o.len = 0.38; o.chest = 0.14; o.rump = 0.13; o.leg = 0.07; o.tail = 'short'; o.tailLen = 0.2; o.snout = 0.5; o.legR = 0.045; }
      if (h('marten')) { o.len = 0.44; o.leg = 0.07; o.tail = 'bushy'; o.tailLen = 0.4; }
      if (h('platypus')) { o.snout = 0.6; o.snoutR = 1.5; o.snoutDrop = 0.1; o.ear = 'none'; o.tail = 'fat'; o.len = 0.4; o.leg = 0.03; o.accentMuzzle = true; }
      if (h('sea-otter')) { o.leg = 0.04; o.tail = 'fat'; o.len = 0.5; }
      break;
    case 'rodent':
      if (h('rabbit', 'hare')) { o.ear = 'long'; o.earSize = 0.1; o.leg = 0.1; o.len = 0.3; o.tail = 'stub'; o.tailLen = 0.06; o.hock = 0.4; o.chest = 0.1; o.rump = 0.12; o.slope = -0.03; o.snout = 0.3; }
      if (h('squirrel', 'chipmunk')) { o.tail = 'bushy'; o.tailLen = 0.5; o.len = 0.26; o.leg = 0.07; o.ear = 'point'; o.earSize = 0.035; }
      if (h('capybara')) { o.len = 0.5; o.chest = 0.17; o.rump = 0.17; o.leg = 0.1; o.snout = 0.5; o.snoutR = 0.9; o.head = 0.13; o.ear = 'small'; o.tail = 'none'; o.legR = 0.05; }
      if (h('beaver')) { o.tail = 'fat'; o.tailLen = 0.3; o.len = 0.34; o.chest = 0.13; o.rump = 0.14; o.leg = 0.06; o.head = 0.1; o.ear = 'small'; }
      if (h('guinea', 'hamster', 'chinchilla', 'marmot', 'prairie')) { o.tail = 'stub'; o.tailLen = 0.05; o.len = 0.24; o.chest = 0.12; o.rump = 0.12; }
      if (h('chinchilla')) { o.ear = 'round'; o.earSize = 0.07; o.tail = 'bushy'; o.tailLen = 0.2; }
      if (h('raccoon')) { o.tail = 'bushy'; o.tailLen = 0.4; o.len = 0.34; o.leg = 0.09; o.snout = 0.6; o.chest = 0.12; o.rump = 0.12; o.accentLegs = true; }
      if (h('meerkat')) { o.len = 0.26; o.leg = 0.1; o.tail = 'whip'; o.tailLen = 0.3; o.snout = 0.6; o.ear = 'small'; o.accentEars = true; }
      if (h('muskrat')) { o.tail = 'rat'; o.tailLen = 0.35; }
      if (h('bilby')) { o.ear = 'long'; o.earSize = 0.1; o.snout = 0.9; o.tail = 'tuft'; o.tailLen = 0.4; }
      break;
    case 'marsupial':
      if (h('kangaroo', 'wallaby')) { o.len = 0.34; o.chest = 0.12; o.rump = 0.16; o.leg = 0.3; o.legR = 0.05; o.neckAng = 70; o.neck = 0.14; o.neckR0 = 0.08; o.head = 0.08; o.snout = 0.8; o.ear = 'long'; o.earSize = 0.08; o.tail = 'fat'; o.tailLen = 0.55; o.slope = 0.12; o.hock = 0.5; }
      if (h('koala')) { o.ear = 'round'; o.earSize = 0.08; o.snout = 0.25; o.snoutR = 0.9; o.tail = 'none'; o.leg = 0.07; o.head = 0.12; o.accentEars = false; }
      if (h('wombat')) { o.len = 0.34; o.chest = 0.17; o.rump = 0.17; o.leg = 0.05; o.snout = 0.3; o.snoutR = 0.8; o.ear = 'small'; o.tail = 'stub'; o.tailLen = 0.05; }
      if (h('devil')) { o.len = 0.3; o.leg = 0.07; o.tail = 'rat'; o.tailLen = 0.2; o.ear = 'round'; o.earSize = 0.05; o.snout = 0.4; }
      if (h('opossum', 'sugar', 'quokka')) { o.len = 0.28; o.leg = 0.07; o.tail = 'rat'; o.tailLen = 0.3; o.snout = 0.8; o.ear = 'round'; }
      if (h('diprotodon')) { o.len = 0.45; o.chest = 0.2; o.rump = 0.2; o.leg = 0.14; o.legR = 0.07; o.head = 0.12; o.snout = 0.6; }
      break;
    case 'primate':
      if (h('baboon', 'mandrill', 'macaque')) { o.snout = 0.9; o.snoutR = 0.6; o.len = 0.34; o.leg = 0.14; o.tailLen = 0.3; o.tail = 'whip'; }
      if (h('lemur')) { o.tail = 'bushy'; o.tailLen = 0.7; o.snout = 0.7; o.accentTail = true; }
      if (h('loris', 'tarsier')) { o.tail = 'stub'; o.tailLen = 0.05; o.head = 0.1; o.ear = 'big'; o.earSize = 0.04; o.len = 0.24; o.snout = 0.2; }
      if (h('proboscis')) { o.snout = 0.7; o.snoutR = 0.8; o.head = 0.1; }
      if (h('howler', 'spider-monkey')) { o.tailLen = 0.75; }
      break;
    case 'ape':
      if (h('gorilla')) { o.chest = 0.17; o.rump = 0.14; o.len = 0.3; o.head = 0.11; o.snout = 0.25; }
      if (h('orangutan')) { o.chest = 0.14; o.slope = 0.08; }
      if (h('gibbon', 'siamang')) { o.chest = 0.09; o.rump = 0.08; o.len = 0.22; o.leg = 0.15; o.legR = 0.03; o.slope = 0.05; o.head = 0.085; }
      if (h('chimp')) { o.ear = 'round'; o.earSize = 0.05; }
      break;
    case 'sloth':
      if (h('ground')) { o.len = 0.42; o.chest = 0.18; o.rump = 0.18; o.leg = 0.18; o.legR = 0.06; o.head = 0.1; o.slope = 0.06; o.tail = 'fat'; o.tailLen = 0.3; }
      break;
    case 'armadillo':
      if (h('pangolin')) { o.tail = 'fat'; o.tailLen = 0.4; o.snout = 0.6; o.ear = 'none'; o.len = 0.34; }
      if (h('glyptodon')) { o.len = 0.45; o.chest = 0.2; o.rump = 0.2; o.leg = 0.07; o.legR = 0.06; o.shell = 1.0; o.club = true; o.tail = 'fat'; o.tailLen = 0.35; o.head = 0.07; o.snout = 0.4; }
      break;
    case 'spiny':
      if (h('hedgehog')) { o.quills = 7; }
      if (h('porcupine')) { o.quills = 9; o.len = 0.36; o.chest = 0.14; o.rump = 0.14; o.leg = 0.06; o.snout = 0.4; o.snoutR = 0.7; o.tail = 'rat'; o.tailLen = 0.12; }
      if (h('echidna')) { o.snout = 1.2; o.snoutR = 0.3; o.quills = 6; }
      break;
    case 'ceratopsian':
      break;
    case 'armored':
      if (h('ankylosaurus')) { o.plates = 0; o.spikes = false; o.club = true; o.shell = 1.0; o.slope = 0; o.len = 0.4; o.chest = 0.2; o.rump = 0.2; o.leg = 0.07; o.head = 0.09; o.snout = 0.6; o.snoutR = 0.8; }
      break;
    case 'hadrosaur':
      if (h('parasaurolophus')) o.crest = 0.9;
      if (h('pachycephalo')) { o.head = 0.1; o.snout = 0.5; o.snoutR = 0.7; o.horn = { kind: 'nose', size: 0.01 }; }
      break;
  }
  return o;
}

function hoofed(o: QuadSpec, id: string): void {
  const h = (...k: string[]): boolean => has(id, ...k);
  const deer = h('deer', 'elk', 'moose', 'reindeer', 'caribou', 'irish');
  const goat = h('goat', 'ibex', 'tahr', 'markhor', 'chamois', 'klipspringer');
  const sheep = h('sheep', 'mouflon', 'bighorn');
  const cow = h('cow', 'longhorn', 'yak', 'bison', 'buffalo', 'aurochs', 'gaur', 'musk-ox', 'takin', 'eland', 'nilgai');
  const horse = h('horse', 'pony', 'zebra', 'quagga', 'mustang', 'donkey');
  const antelope = h('springbok', 'impala', 'blesbok', 'gemsbok', 'kudu', 'nyala', 'wildebeest', 'blackbuck', 'saiga', 'sable', 'pronghorn', 'eland');
  if (horse) {
    o.horn = undefined;
    if (h('donkey')) { o.ear = 'long'; o.earSize = 0.1; o.mane = 'short'; o.tail = 'tuft'; o.len = 0.4; o.leg = 0.3; }
    else if (h('pony', 'shetland')) { o.len = 0.38; o.leg = 0.2; o.chest = 0.15; o.neck = 0.18; o.mane = 'horse'; o.maneSize = 1.3; o.ear = 'small'; o.earSize = 0.045; }
    else if (h('zebra', 'quagga')) { o.ear = 'round'; o.earSize = 0.05; o.tail = 'tuft'; o.accentMane = true; }
    else { o.ear = 'point'; o.earSize = 0.05; }
    return;
  }
  if (deer) {
    o.ear = 'leaf'; o.earSize = 0.05; o.tail = 'stub'; o.tailLen = 0.08; o.mane = 'none'; o.leg = 0.36; o.snout = 1.0;
    const stag = !h('roe', 'chamois');
    if (stag) o.horn = { kind: 'antler', size: h('moose', 'irish', 'elk', 'red-deer') ? 0.17 : 0.12 };
    if (h('moose')) { o.len = 0.5; o.chest = 0.19; o.leg = 0.42; o.head = 0.1; o.snout = 1.5; o.snoutR = 0.85; o.neck = 0.2; o.neckR0 = 0.12; o.slope = 0.06; o.horn = { kind: 'antler', size: 0.2 }; }
    if (h('reindeer')) { o.len = 0.42; o.leg = 0.3; o.mane = 'short'; o.maneSize = 0.8; o.horn = { kind: 'antler', size: 0.15 }; }
    if (h('irish')) { o.len = 0.5; o.leg = 0.4; o.horn = { kind: 'antler', size: 0.22 }; }
    return;
  }
  if (goat) {
    o.mane = 'none'; o.ear = 'leaf'; o.earSize = 0.045; o.tail = 'stub'; o.tailLen = 0.06; o.horn = { kind: 'ibex', size: 0.1 }; o.leg = 0.26; o.foot = 'cloven'; o.snout = 0.9; o.len = 0.38;
    if (h('markhor')) o.horn = { kind: 'spiral', size: 0.14 };
    if (h('chamois', 'klipspringer')) o.horn = { kind: 'straight', size: 0.06 };
    if (h('pygmy')) { o.len = 0.3; o.leg = 0.16; }
    return;
  }
  if (sheep) {
    o.mane = 'none'; o.ear = 'small'; o.tail = 'stub'; o.tailLen = 0.1; o.leg = 0.24; o.foot = 'cloven'; o.snout = 0.8; o.horn = { kind: 'bull', size: 0.1 }; o.chest = 0.17; o.rump = 0.16; o.belly = 0.04;
    if (h('dorper')) o.horn = undefined;
    return;
  }
  if (h('sheep')) return;
  if (cow) {
    o.mane = 'none'; o.ear = 'leaf'; o.earSize = 0.05; o.tail = 'tuft'; o.tailLen = 0.35; o.leg = 0.24; o.foot = 'cloven'; o.snout = 0.9; o.snoutR = 0.8; o.chest = 0.18; o.rump = 0.17; o.head = 0.095; o.horn = { kind: 'bull', size: 0.1 }; o.belly = 0.03; o.neckAng = 25; o.neck = 0.14;
    if (h('bison')) { o.hump = 0.13; o.mane = 'bison'; o.maneSize = 1.2; o.head = 0.12; o.chest = 0.2; o.slope = 0.06; o.horn = { kind: 'bull', size: 0.06 }; }
    if (h('yak', 'musk', 'highland')) { o.mane = 'bison'; o.maneSize = 1.0; o.belly = 0.08; }
    if (h('longhorn')) o.horn = { kind: 'bull', size: 0.18 };
    if (h('eland', 'nilgai', 'takin')) { o.horn = { kind: 'spiral', size: 0.1 }; o.leg = 0.3; }
    if (h('water-buffalo', 'cape-buffalo', 'gaur')) o.horn = { kind: 'bull', size: 0.15 };
    return;
  }
  if (antelope || h('blesbok', 'wildebeest')) {
    o.mane = h('wildebeest') ? 'bison' : 'none'; o.ear = 'leaf'; o.tail = 'tuft'; o.tailLen = 0.25; o.leg = 0.36; o.foot = 'hoof';
    o.horn = { kind: h('springbok', 'impala', 'sable', 'blackbuck') ? 'lyre' : h('kudu', 'nyala') ? 'spiral' : h('gemsbok') ? 'straight' : 'bull', size: 0.11 };
    if (h('saiga')) { o.snout = 0.9; o.snoutR = 1.0; o.leg = 0.28; }
    return;
  }
  // an unknown hoofed one: a small deer-like animal
  o.horn = undefined;
}

function birdFor(id: string, shape: string): BirdSpec {
  const o = { ...BIRD[shape] };
  const h = (...k: string[]): boolean => has(id, ...k);
  if (shape === 'bird') {
    if (h('owl')) { o.tilt = 62; o.neck = 0.0; o.neckR = 0.1; o.head = 0.14; o.beakKind = 'hook'; o.beak = 0.05; o.beakR = 0.03; o.leg = 0.07; o.wing = 0.38; o.ruff = 1; o.h = 0.2; o.tail = 0.2; o.beakMat = Mat.Bone; o.legMat = Mat.Bone; }
    else if (h('parrot', 'macaw', 'cockatiel', 'budgerigar', 'kea')) { o.tilt = 55; o.beakKind = 'hook'; o.beak = 0.09; o.beakR = 0.04; o.tail = 0.6; o.tailW = 0.05; o.head = 0.12; o.neck = 0.05; o.neckR = 0.08; o.leg = 0.06; o.wing = 0.4; o.wingMat = Mat.Accent; o.beakMat = Mat.Bone; o.legMat = Mat.Dark; if (h('cockatiel')) o.crest = 0.12; }
    else if (h('eagle', 'hawk', 'vulture', 'condor', 'harpy', 'secretary')) { o.tilt = 42; o.beakKind = 'hook'; o.beak = 0.11; o.beakR = 0.05; o.head = 0.1; o.h = 0.2; o.len = 0.56; o.neck = 0.08; o.neckR = 0.08; o.leg = 0.12; o.legR = 0.02; o.wing = 0.48; o.wingW = 0.1; o.tail = 0.3; o.tailW = 0.08; o.beakMat = Mat.Bone; o.legMat = Mat.Bone; if (h('vulture', 'condor')) { o.neckMat = Mat.Flesh; o.headMat = Mat.Flesh; o.neck = 0.14; o.ruff = 0.6; } }
    else if (h('toucan', 'hornbill')) { o.beakKind = 'big'; o.beak = 0.26; o.beakR = 0.07; o.tail = 0.35; o.tilt = 35; o.beakMat = Mat.Accent; }
    else if (h('kingfisher', 'kookaburra', 'roller', 'hoopoe')) { o.beakKind = 'dagger'; o.beak = 0.2; o.beakR = 0.04; o.head = 0.13; o.neck = 0.02; o.tail = 0.18; if (h('hoopoe')) { o.crest = 0.12; o.beakKind = 'curved'; } }
    else if (h('hummingbird', 'sugarbird')) { o.beakKind = 'dagger'; o.beak = 0.3; o.beakR = 0.015; o.len = 0.4; o.h = 0.12; o.tilt = 40; o.wing = 0.4; }
    else if (h('peafowl', 'monal', 'paradise')) { o.tail = 0.85; o.tailW = 0.12; o.tilt = 30; o.neck = 0.2; o.neckR = 0.04; o.head = 0.07; o.beakKind = 'cone'; o.crest = 0.1; o.leg = 0.22; o.tailUp = 0.1; o.legMat = Mat.Bone; }
    else if (h('chicken', 'turkey', 'capercaillie')) { o.len = 0.55; o.h = 0.22; o.tilt = 20; o.neck = 0.14; o.neckR = 0.07; o.head = 0.09; o.leg = 0.18; o.legR = 0.022; o.tail = 0.3; o.tailW = 0.14; o.wattle = true; o.crest = h('chicken') ? 0.08 : 0; o.legMat = Mat.Bone; }
    else if (h('puffin')) { o.tilt = 55; o.beakKind = 'big'; o.beak = 0.14; o.beakR = 0.06; o.beakMat = Mat.Accent; o.leg = 0.05; o.neck = 0.02; }
    else if (h('kiwi')) { o.tilt = 30; o.beakKind = 'long'; o.beak = 0.4; o.beakR = 0.025; o.neck = 0.05; o.head = 0.07; o.wing = 0.05; o.tail = 0.02; o.h = 0.2; o.beakMat = Mat.Bone; }
    else if (h('roadrunner')) { o.tilt = 8; o.len = 0.6; o.tail = 0.6; o.leg = 0.22; o.legR = 0.018; o.beak = 0.13; o.crest = 0.07; }
  }
  if (shape === 'bigbird') {
    if (h('ostrich')) { o.neck = 0.62; o.h = 0.22; o.wing = 0.28; o.wingW = 0.12; o.neckMat = Mat.Flesh; o.headMat = Mat.Flesh; o.beakKind = 'flat'; o.beak = 0.07; o.beakR = 0.03; o.beakMat = Mat.Bone; o.legMat = Mat.Flesh; }
    if (h('emu', 'moa', 'cassowary')) { o.neck = 0.4; o.h = 0.22; o.neckR = 0.05; o.beakKind = 'cone'; o.beak = 0.09; o.beakR = 0.03; o.wing = 0.1; if (h('cassowary')) { o.neckMat = Mat.Accent; o.crest = 0.1; } if (h('moa')) o.neck = 0.55; }
    if (h('dodo')) { o.neck = 0.1; o.neckR = 0.09; o.h = 0.25; o.leg = 0.18; o.legR = 0.03; o.head = 0.1; o.beakKind = 'hook'; o.beak = 0.15; o.beakR = 0.06; o.tilt = 35; o.wing = 0.1; o.beakMat = Mat.Bone; }
    if (h('terror', 'gastornis')) { o.neck = 0.2; o.neckR = 0.08; o.h = 0.2; o.leg = 0.5; o.legR = 0.04; o.head = 0.13; o.beakKind = 'hook'; o.beak = 0.22; o.beakR = 0.08; o.beakMat = Mat.Bone; o.wing = 0.08; o.tilt = 20; }
    if (h('secretary')) { o.neck = 0.2; o.h = 0.12; o.leg = 0.55; o.legR = 0.02; o.beakKind = 'hook'; o.beak = 0.09; o.tail = 0.5; o.wing = 0.3; o.beakMat = Mat.Bone; o.crest = 0.08; }
    if (h('ground-hornbill')) { o.neck = 0.18; o.leg = 0.3; o.beakKind = 'big'; o.beak = 0.15; o.beakR = 0.05; o.beakMat = Mat.Dark; o.neckMat = Mat.Accent; o.headMat = Mat.Accent; }
  }
  if (shape === 'waterbird') {
    if (h('duck', 'mallard', 'goose', 'swan')) { o.wade = false; o.leg = 0.07; o.legR = 0.02; o.neck = h('swan') ? 0.4 : h('goose') ? 0.25 : 0.14; o.neckR = h('swan') ? 0.04 : 0.05; o.neckS = h('swan') ? 0.9 : 0.4; o.neckA = h('swan') ? 70 : 55; o.beakKind = h('duck', 'mallard') ? 'flat' : 'cone'; o.beak = 0.1; o.beakR = 0.035; o.len = 0.44; o.h = 0.14; o.tilt = 12; o.head = 0.07; o.tail = 0.2; o.waddle = false; o.wing = 0.34; o.wingW = 0.1; if (h('swan')) { o.beakKind = 'cone'; o.beak = 0.12; } }
    if (h('heron', 'stork', 'crane', 'ibis', 'shoebill', 'spoonbill')) { o.neckS = 0.5; o.beakKind = h('spoonbill') ? 'spoon' : h('ibis') ? 'curved' : h('shoebill') ? 'shoebill' : 'long'; o.beak = h('shoebill') ? 0.14 : h('ibis') ? 0.15 : 0.18; o.beakR = h('shoebill') ? 0.06 : 0.02; o.leg = h('ibis') ? 0.3 : 0.45; o.neck = h('ibis') ? 0.26 : 0.42; o.len = 0.34; o.h = 0.1; o.tilt = 30; if (h('shoebill')) { o.beakKind = 'big'; o.beakMat = Mat.Bone; } }
    if (h('pelican')) { o.beakKind = 'big'; o.beak = 0.3; o.beakR = 0.07; o.leg = 0.1; o.neck = 0.3; o.neckS = 0.7; o.len = 0.48; o.h = 0.16; o.tilt = 15; o.wade = false; o.beakMat = Mat.Bone; }
    if (h('flamingo')) { o.beakKind = 'bent'; o.wingMat = Mat.Body; o.tail = 0.05; }
  }
  if (shape === 'penguin') {
    if (h('emperor', 'king')) { o.len = 0.62; o.head = 0.09; o.beak = 0.12; o.neck = 0.0; }
    if (h('rockhopper')) o.crest = 0.1;
  }
  if (shape === 'theropod') {
    if (h('tyrannosaurus')) { o.h = 0.17; o.head = 0.16; o.beak = 0.2; o.beakR = 0.07; o.wing = 0.06; o.neck = 0.1; o.neckR = 0.1; }
    if (h('compsognathus')) { o.len = 0.4; o.h = 0.1; o.neck = 0.2; o.neckR = 0.04; o.head = 0.08; o.beak = 0.12; o.tail = 0.65; }
    if (h('velociraptor')) { o.h = 0.12; o.neck = 0.14; o.crest = 0; o.tail = 0.6; o.wing = 0.12; }
    if (h('spinosaurus')) { o.h = 0.16; o.beak = 0.26; o.beakR = 0.05; o.beakKind = 'long'; o.crest = 0; }
  }
  return o;
}

function swimFor(id: string, shape: string): SwimSpec {
  const o = { ...SWIM[shape] };
  const h = (...k: string[]): boolean => has(id, ...k);
  switch (shape) {
    case 'fish':
      if (h('puffer')) { o.len = 0.5; o.h = 0.26; o.wid = 0.9; o.dorsal = 0.3; o.dorsalPos = 0.6; o.tailSize = 0.18; o.pect = 0.14; }
      if (h('tang')) { o.len = 0.6; o.h = 0.25; o.wid = 0.35; o.dorsal = 0.7; o.dorsalKind = 'long'; o.dorsalPos = 0.5; }
      if (h('clown')) { o.len = 0.6; o.h = 0.16; o.dorsalKind = 'long'; o.dorsal = 0.6; }
      break;
    case 'shark':
      if (h('hammerhead')) o.hammer = 0.16;
      if (h('whale-shark')) { o.h = 0.14; o.wid = 1.2; o.len = 1.1; o.dorsal = 0.8; o.mouthUnder = false; }
      if (h('great-white', 'megalodon')) { o.h = 0.15; o.teeth = true; }
      if (h('ragged')) { o.h = 0.11; }
      break;
    case 'dolphin':
      if (h('beluga')) { o.dorsal = 0; o.beak = 0.05; o.h = 0.15; o.len = 0.8; }
      if (h('narwhal')) { o.dorsal = 0; o.beak = 0.02; o.h = 0.14; o.len = 0.85; o.tusks = false; }
      if (h('orca')) { o.h = 0.15; o.dorsal = 1.6; o.beak = 0.04; o.len = 1.0; o.pect = 0.25; }
      break;
    case 'seal':
      if (h('walrus')) { o.h = 0.18; o.len = 0.7; o.tusks = true; o.nose = 0.7; }
      if (h('elephant-seal')) { o.h = 0.17; o.len = 0.85; }
      if (h('sea-lion', 'fur-seal')) { o.pect = 0.25; o.h = 0.11; }
      break;
    case 'marine-reptile':
      if (h('plesiosaurus', 'elasmosaurus')) { o.neck = h('elasmosaurus') ? 0.6 : 0.35; o.len = 0.55; o.h = 0.15; o.tail = 'paddle'; o.tailSize = 0.2; o.dorsal = 0; o.beak = 0; o.pect = 0.3; o.pelvic = 0.3; o.wid = 1; o.nose = 0.8; }
      if (h('mosasaurus')) { o.len = 1.1; o.h = 0.1; o.beak = 0.2; o.tail = 'fish'; o.teeth = true; o.dorsal = 0.1; }
      break;
  }
  return o;
}

function crawlFor(id: string, shape: string): CrawlSpec {
  const o = { ...CRAWL[shape] };
  const h = (...k: string[]): boolean => has(id, ...k);
  switch (shape) {
    case 'snake':
      if (h('cobra')) o.hood = 1.2;
      if (h('python', 'anaconda')) { o.h = 0.05; o.head = 0.06; }
      if (h('adder', 'puff')) { o.h = 0.045; o.len = 0.6; o.wid = 1.1; }
      if (h('mamba', 'boomslang', 'grass')) { o.h = 0.025; }
      break;
    case 'reptile':
      if (h('komodo', 'monitor')) { o.len = 0.4; o.h = 0.08; o.head = 0.07; o.snout = 1.2; o.leg = 0.06; o.legR = 0.03; o.tail = 0.55; }
      if (h('iguana')) { o.crest = 0.5; o.len = 0.34; o.leg = 0.05; }
      if (h('chameleon')) { o.len = 0.22; o.h = 0.07; o.wid = 0.5; o.head = 0.07; o.snout = 0.3; o.crest = 0.3; o.tail = 0.3; o.leg = 0.06; }
      if (h('frilled')) { o.frill = 1.7; o.leg = 0.05; }
      if (h('thorny')) { o.horns = 0.6; o.len = 0.2; o.h = 0.06; o.wid = 1.2; }
      if (h('gecko', 'skink', 'bearded', 'gila')) { o.len = 0.26; o.wid = 1.1; o.h = 0.05; if (h('bearded')) o.frill = 1.2; }
      if (h('dimetrodon')) { o.len = 0.45; o.h = 0.09; o.crest = 2.2; o.leg = 0.09; o.legR = 0.035; o.head = 0.075; o.snout = 1.0; o.tail = 0.5; }
      break;
    case 'croc':
      if (h('gharial')) { o.snout = 4.2; o.head = 0.05; }
      if (h('alligator')) o.snout = 1.8;
      break;
    case 'turtle':
      if (h('tortoise')) { o.shell = 1.5; o.len = 0.36; o.leg = 0.05; o.legR = 0.04; o.head = 0.045; o.longNeck = 0.1; }
      if (h('sea-turtle', 'loggerhead', 'leatherback', 'archelon')) { o.flippers = true; o.shell = 0.7; o.len = 0.5; o.leg = 0.0; o.legR = 0.03; o.head = 0.055; }
      if (h('snapping')) { o.tail = 0.25; o.shell = 0.7; o.crest = 0.3; }
      if (h('archelon', 'leatherback')) o.len = 0.7;
      break;
    case 'frog':
      if (h('salamander', 'axolotl', 'newt')) { o.kind = 'newt'; o.len = 0.34; o.h = 0.05; o.tail = 0.4; o.leg = 0.03; o.head = 0.065; o.snout = 0.3; o.legR = 0.015; if (h('chinese-giant')) { o.len = 0.5; o.wid = 1.1; } }
      break;
  }
  return o;
}

function miscFor(id: string, shape: string): MiscSpec {
  const o = { ...MISC[shape] };
  const h = (...k: string[]): boolean => has(id, ...k);
  if (shape === 'insect') {
    o.variant = h('ladybird') ? 'ladybird' : h('butterfly', 'morpho') ? 'butterfly' : h('moth') ? 'moth' : h('dragonfly') ? 'dragonfly' : h('bee', 'cicada', 'firefly') ? 'beetle' : h('mantis') ? 'mantis' : h('stick') ? 'stick' : h('millipede') ? 'millipede' : h('ant') ? 'ant' : 'beetle';
    o.wings = ['butterfly', 'moth'].includes(o.variant) ? 0.4 : o.variant === 'dragonfly' ? 0.45 : h('bee', 'cicada') ? 0.3 : 0;
    o.size = 1.0;
  }
  if (shape === 'spider') o.variant = h('scorpion') ? 'scorpion' : 'spider';
  if (shape === 'bat') o.size = h('flying-fox') ? 1.3 : 1;
  if (shape === 'pterosaur') { o.size = h('quetzalcoatlus') ? 1.2 : 1; o.crest = h('pteranodon') ? 0.15 : 0.0; }
  return o;
}
