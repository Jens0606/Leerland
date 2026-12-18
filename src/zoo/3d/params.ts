// From a species of the zoo to what the renderer draws: the family decides the builder and the base proportions (specs.ts),
// the id of the species and its colours decide the materials (fur, skin, scales, feathers ...) and the pattern (stripes,
// spots, patches ...). Pure and deterministic: the same species is always the same animal.
import { B, type Pose } from './build';
import { buildBird } from './bird';
import { buildCrawl } from './crawl';
import { buildMisc } from './misc';
import { type MatDef, Pat, type PatternDef, type Scene, Surf } from './model';
import { buildHero, HERO } from './hero';
import { HERO_BIRDS } from './hero-bird';
import { SHOW } from './showcase';
import './family-hoof';
import './family-mam';
import './family-upright';
import './family-bird';
import './family-dino';
import './sea';
import './sea2';
import './sea3';
import './herp';
import './herp2';
import './ptero';
import './armour';
import './ape';
import './dinoq';
import './raptor';
import { buildQuad } from './quad';
import { buildSwim } from './swim';
import { type Model, modelFor } from './specs';
import { seedOf } from './vec';
import { applyPalette } from './palettes';
import { cartoonMats, cartoonShapes } from './cartoon';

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
  model: Model;
  mats: MatDef[];
  pattern: PatternDef;
  eyeCol: string;
  belly: number;
  gloss: number;
  gain: number;
  L: number;
  seed: number;
  /** floats in the water (fish ...): the picture is centred on the body rather than standing on the ground */
  swims: boolean;
}

const SKIN = new Set(['elephant', 'rhino', 'hippo']);
const SCALY = new Set(['reptile', 'snake', 'croc', 'turtle', 'sauropod', 'theropod', 'ceratopsian', 'armored', 'hadrosaur', 'pterosaur', 'marine-reptile', 'armadillo']);
const SLICK = new Set(['fish', 'shark', 'dolphin', 'whale', 'ray', 'manatee', 'frog', 'jelly', 'octopus', 'seahorse', 'starfish', 'seal']);
const FEATHER = new Set(['bird', 'bigbird', 'waterbird', 'penguin']);
const SWIMMERS = new Set(['fish', 'shark', 'dolphin', 'whale', 'ray', 'manatee', 'jelly', 'octopus', 'seahorse', 'marine-reptile', 'seal']);

function patternFor(id: string, c1: string, c2: string): PatternDef {
  const h = (...k: string[]): boolean => k.some((x) => id.includes(x));
  const seed = seedOf(id) * 40;
  let kind: number = Pat.None;
  let scale = 0.12;
  let col = dist(c1, c2) > 0.12 ? c2 : shade(c1, 0.4);
  const contrast = 1;
  if (h('tiger')) { kind = Pat.Stripes; scale = 0.19; col = '#241a14'; }
  else if (h('zebra', 'quagga')) { kind = Pat.Stripes; scale = 0.22; col = '#1d1b1a'; }
  else if (h('okapi')) { kind = Pat.Stripes; scale = 0.25; col = '#2a2420'; }
  else if (h('tabby', 'wildcat', 'thylacine', 'tasmanian')) { kind = Pat.Stripes; scale = 0.2; col = shade(c1, 0.5); }
  else if (h('leopard-seal')) { kind = Pat.Speckle; scale = 0.22; col = '#3c3e42'; }
  else if (h('giraffe')) { kind = Pat.Giraffe; scale = 0.15; col = '#8b4a1b'; }
  else if (h('leopard', 'jaguar', 'ocelot', 'puma-never')) { kind = Pat.Rosettes; scale = 0.16; col = '#2b2018'; }
  else if (h('cheetah', 'serval', 'hyena', 'fishing-cat', 'caracal-never', 'whale-shark', 'poison-dart', 'leopard-gecko', 'leopard-tortoise', 'star-tortoise', 'leopard-seal')) { kind = Pat.Spots; scale = h('whale-shark') ? 0.1 : h('poison-dart') ? 0.12 : 0.17; col = h('whale-shark') ? '#e8eef5' : h('ladybird') ? '#161212' : h('poison-dart') ? '#0b0b1c' : '#2b2018'; }
  else if (h('fallow', 'sika', 'axis', 'mandarin-no', 'trout')) { kind = Pat.Speckle; scale = 0.2; col = '#f4ecd8'; }
  else if (h('nguni', 'longhorn', 'holstein', 'pinto', 'appaloosa')) { kind = Pat.Patches; scale = 0.1; col = shade(c2, 0.9); }
  else if (h('anaconda')) { kind = Pat.Spots; scale = 0.1; col = '#1f2a14'; }
  else if (h('python', 'diamondback', 'adder', 'puff-adder', 'gila')) { kind = Pat.Diamonds; scale = 0.3; }
  else if (h('clownfish', 'blue-tang', 'manta', 'beluga', 'right-whale', 'moon-jelly', 'octopus', 'seahorse', 'sea-star')) kind = Pat.None;
  else if (h('harbour-seal')) { kind = Pat.Speckle; scale = 0.3; col = '#4a4640'; }
  else if (h('barn-owl', 'tawny', 'hawk', 'kookaburra', 'cuckoo', 'capercaillie')) { kind = Pat.Bars; scale = 0.18; col = shade(c1, 0.55); }
  else if (h('striped-skunk', 'chipmunk', 'okapi-no')) { kind = Pat.Stripes; scale = 0.25; col = c2; }
  else if (h('mamba-no')) kind = Pat.None;
  else if (h('boomslang')) kind = Pat.None;
  else if (h('orca')) kind = Pat.None;
  else if (id === 'malayan-tapir') { kind = Pat.Saddle; col = '#efebe3'; }
  else if (id === 'honey-badger') { kind = Pat.Saddle; scale = 0.35; col = '#dcd8cf'; }
  // dinosaurs: a plain green body looks like rubber; every one gets its own gentle markings
  else if (h('tyrannosaurus', 'parasaurolophus')) { kind = Pat.Stripes; scale = 0.3; col = shade(c1, 0.8); }
  else if (h('velociraptor')) { kind = Pat.Stripes; scale = 0.15; col = shade(c1, 0.5); }
  else if (h('triceratops', 'ankylosaurus')) { kind = Pat.Speckle; scale = 0.26; col = shade(c1, 0.68); }
  else if (h('stegosaurus', 'pachycephalosaurus', 'diplodocus')) { kind = Pat.Spots; scale = 0.2; col = shade(c1, 0.7); }
  else if (h('mosasaurus', 'plesiosaurus')) { kind = Pat.Speckle; scale = 0.3; col = '#3a5240'; }
  else if (h('brachiosaurus')) { kind = Pat.Patches; scale = 0.1; col = shade(c1, 0.8); }
  else if (h('armadillo', 'pangolin')) { kind = Pat.Rings; scale = 0.5; col = shade(c1, 0.55); }
  else if (h('hedgehog')) { kind = Pat.Speckle; scale = 0.4; col = '#2a1f17'; }
  else if (id === 'giant-panda') { kind = 11; scale = 7; col = '#1a1a1c'; return { kind, scale, contrast: 4.6, seed, col }; }
  return { kind, scale, contrast, seed, col };
}

export function paramsFor(sp: Look): Params {
  const id = sp.id;
  const sh = sp.shape;
  const [c1, c2] = sp.colours;
  const model = modelFor(id, sh);
  const pattern = patternFor(id, c1, c2);
  if (id === 'clownfish') { pattern.kind = 13; pattern.col = '#fbf7ee'; pattern.scale = 0.62 * SIZE_PX[Math.max(0, Math.min(3, sp.size - 1))]; }
  const light = mixc(c1, '#fff4dc', 0.5);
  const skin = SKIN.has(sh) && !/woolly|mammoth|mastodon|sumatran/.test(id), scaly = SCALY.has(sh), slick = SLICK.has(sh), feather = FEATHER.has(sh);
  const surf = feather ? Surf.Feathers : skin ? Surf.Skin : scaly ? Surf.Scales : slick ? Surf.Smooth : Surf.Fur;
  const body: MatDef = { col: c1, patterned: true, surf, bump: skin ? 0.18 : scaly ? 0.07 : slick ? 0.05 : feather ? 0.3 : 0.35, gloss: slick ? 0.55 : scaly ? 0.3 : skin ? 0.15 : 0.1, fuzz: skin || slick || scaly ? 0.1 : feather ? 0.35 : 0.7 };
  const eyeStyle = feather || sh === 'fish' || sh === 'shark' || SCALY.has(sh) || sh === 'frog' ? 1 : 0.5;
  const accentSurf = feather ? Surf.Feathers : scaly || skin ? surf : Surf.Fur;
  const dark = shade(c1, 0.3);
  const mats: MatDef[] = [
    body,
    { col: feather ? c2 : light, patterned: false, surf: feather ? Surf.Smooth : surf, bump: feather ? 0 : body.bump * 0.8, gloss: feather ? 0.4 : body.gloss, fuzz: body.fuzz },
    { col: c2, patterned: false, surf: accentSurf, bump: body.bump * 1.2, gloss: body.gloss, fuzz: feather ? 0.35 : 0.8 },
    { col: dark, patterned: false, surf: Surf.Smooth, bump: 0, gloss: surf === Surf.Fur ? 0.3 : 0.7, fuzz: 0 },
    { col: '#101010', patterned: false, surf: Surf.Smooth, bump: 0, gloss: 1, fuzz: eyeStyle },
    { col: '#efe6cf', patterned: false, surf: Surf.Smooth, bump: 0.1, gloss: 0.5, fuzz: 0 },
    { col: '#e58a8a', patterned: false, surf: Surf.Smooth, bump: 0, gloss: 0.6, fuzz: 0 },
    body,
  ];
  // species that differ from the data's colours
  if (id.includes('zebra') || id.includes('quagga')) { mats[0] = { ...body, col: '#f4efe6' }; mats[2] = { ...mats[2], col: '#f4efe6' }; mats[1] = { ...mats[1], col: '#f4efe6' }; }
  if (sh === 'penguin') { mats[1] = { ...mats[1], col: '#f6f3ea', surf: Surf.Feathers, bump: 0.25 }; mats[2] = { ...mats[2], col: c2, surf: Surf.Smooth, bump: 0 }; }
  if (id.includes('flamingo')) { mats[3] = { ...mats[3], col: '#1b1214' }; }
  if (id.includes('panda')) { mats[0] = { ...body, col: '#f2efe8' }; mats[2] = { ...mats[2], col: '#1d1b1b' }; }
  if (id.includes('polar')) { mats[0] = { ...body, col: '#f2efe6' }; }
  if (sh === 'elephant' || sh === 'rhino' || sh === 'hippo') mats[1] = { ...mats[1], col: mixc(c1, '#f0d8d0', 0.25) };
  heroMats(id, mats, c1, c2);
  // the small and big cats: a clearly pale muzzle, chin and inner ear
  if ((sh === 'bigcat' || sh === 'cat') && id !== 'african-lion' && id !== 'siberian-tiger' && !id.includes('red-panda')) mats[1] = { ...mats[1], col: mixc(mats[1].col, '#fffaf0', 0.55) };
  const iris = id.includes('red-eyed') ? '#e0301c' : id.includes('poison-dart') ? '#202030' : ['bigcat', 'cat', 'dog'].includes(sh) ? '#d2a62a' : sh === 'bird' && id.includes('owl') ? '#e0a020' : id.includes('chameleon') || scaly ? '#c8a030' : '#5a3a1a';
  const swims = SWIMMERS.has(sh);
  const belly = ['dolphin', 'shark', 'fish', 'whale', 'seal', 'ray'].includes(sh) ? 0.9 : sh === 'penguin' ? 0 : id.includes('orca') ? 1 : 0.5;
  return { family: sh, model, mats, pattern, eyeCol: iris, belly, gloss: slick ? 0.5 : 0.1, gain: id === 'giant-panda' ? 1.16 : 1, L: SIZE_PX[Math.max(0, Math.min(3, sp.size - 1))], seed: seedOf(id), swims };
}

export function sceneFor(sp: Look, pose: Pose): Scene {
  const p = paramsFor(sp);
  const b = new B();
  const po: Pose = { ...pose, seed: p.seed };
  const m = p.model;
  const hero = HERO[sp.id];
  const heroBird = HERO_BIRDS[sp.id];
  const show = SHOW[sp.id];
  if (show) show(b, po, p.L);
  else if (heroBird) heroBird(b, po, p.L);
  else if (hero) buildHero(b, hero, po, p.L);
  else if (m.k === 'quad') buildQuad(b, m.q, po, p.L);
  else if (m.k === 'bird') buildBird(b, m.q, po, p.L);
  else if (m.k === 'swim') buildSwim(b, m.q, po, p.L);
  else if (m.k === 'crawl') buildCrawl(b, m.q, po, p.L);
  else buildMisc(b, m.q, po, p.L);
  const pattern = sp.id === 'giant-panda' && pose.name !== 'walk' ? { ...p.pattern, kind: 12, scale: 0.35 * p.L, contrast: 0.09 * p.L } : p.pattern;
  return { prims: cartoonShapes(b.prims, sp.shape, sp.id), mats: cartoonMats(p.mats, sp.id), pattern, eyeCol: p.eyeCol, belly: p.belly, gloss: p.gloss, gain: p.gain };
}

/** The palettes of the hero animals: natural tones (the data's colours are a starting point), a pale belly and a darker accent. */
function heroMats(id: string, mats: MatDef[], c1: string, c2: string): void {
  const fur = (m: MatDef, col: string, o: Partial<MatDef> = {}): MatDef => ({ ...m, col, ...o });
  if (id === 'african-lion') {
    mats[0] = fur(mats[0], '#b6824a'); mats[1] = fur(mats[1], '#e4cfa4'); mats[2] = fur(mats[2], '#6a3a17', { bump: 0.3 }); mats[3] = fur(mats[3], '#1c110a', { surf: Surf.Fur, bump: 0.3, gloss: 0.2, fuzz: 0.9 });
  } else if (id === 'siberian-tiger') {
    mats[0] = fur(mats[0], '#dc8a2a'); mats[1] = fur(mats[1], '#f6efe2'); mats[2] = fur(mats[2], '#24180f'); mats[3] = fur(mats[3], '#241a14');
  }
  else if (id === 'plains-zebra') {
    mats[0] = fur(mats[0], '#f3efe6'); mats[1] = fur(mats[1], '#f1ece2'); mats[2] = fur(mats[2], '#2a2522', { bump: 0.2 }); mats[3] = fur(mats[3], '#1f1a18');
  } else if (id === 'giraffe') {
    mats[0] = fur(mats[0], '#ecd08f'); mats[1] = fur(mats[1], '#f1e0b4'); mats[2] = fur(mats[2], '#6a4220', { bump: 0.25 }); mats[3] = fur(mats[3], '#2e1d10');
  } else if (id === 'african-elephant') {
    mats[0] = fur(mats[0], '#948a82', { bump: 0.11 }); mats[1] = fur(mats[1], '#b89e90', { bump: 0.1 }); mats[3] = fur(mats[3], '#3d352f'); mats[2] = fur(mats[2], '#6a6058', { bump: 0.1 });
  } else if (id === 'hippo') {
    mats[0] = fur(mats[0], '#8f7d86'); mats[1] = fur(mats[1], '#c99a96'); mats[3] = fur(mats[3], '#3d2f35');
  } else if (id === 'white-rhino') {
    mats[0] = fur(mats[0], '#9a9188'); mats[1] = fur(mats[1], '#b9a99b'); mats[3] = fur(mats[3], '#3c3631'); mats[2] = fur(mats[2], '#6e655d');
  }
  else if (id === 'giant-panda') {
    mats[0] = fur(mats[0], '#fffdf6', { bump: 0.3 }); mats[1] = fur(mats[1], '#fbf8f0'); mats[2] = fur(mats[2], '#1a1a1c', { bump: 0.3, fuzz: 0.9 }); mats[3] = fur(mats[3], '#111113');
    mats[4] = { ...mats[4], fuzz: 1 }; mats[5] = fur(mats[5], '#efe6cf'); mats[7] = fur(mats[7], '#86ad4e', { surf: Surf.Smooth, bump: 0, gloss: 0.4, fuzz: 0 });
  } else if (id === 'springbok') {
    mats[0] = fur(mats[0], '#c98a48'); mats[1] = fur(mats[1], '#f5eddc'); mats[2] = fur(mats[2], '#4f2d16'); mats[3] = fur(mats[3], '#241812', { gloss: 0.5 });
  } else if (id.endsWith('-penguin')) {
    mats[0] = fur(mats[0], '#262b38', { surf: Surf.Feathers, bump: 0.12, gloss: 0.3, fuzz: 0.4 }); mats[1] = fur(mats[1], '#ffffff', { surf: Surf.Feathers, bump: 0.08, gloss: 0.25, fuzz: 0.4 });
    mats[2] = fur(mats[2], '#f8c540', { surf: Surf.Smooth, bump: 0, gloss: 0.35, fuzz: 0 }); mats[3] = fur(mats[3], '#17181d', { gloss: 0.5 });
  } else if (id === 'greater-flamingo') {
    mats[0] = fur(mats[0], '#f2a2b2', { surf: Surf.Feathers, bump: 0.12, gloss: 0.3, fuzz: 0.4 }); mats[1] = fur(mats[1], '#f7b9c4', { surf: Surf.Feathers, bump: 0.12, gloss: 0.3, fuzz: 0.4 });
    mats[2] = fur(mats[2], '#d8607a', { surf: Surf.Smooth, bump: 0, gloss: 0.4, fuzz: 0 }); mats[3] = fur(mats[3], '#1b1214', { gloss: 0.5 });
  }
  else if (id === 'malayan-tapir' || id === 'honey-badger') {
    mats[0] = fur(mats[0], '#24201e'); mats[1] = fur(mats[1], '#3a3532'); mats[3] = fur(mats[3], '#151211');
  } else if (id === 'red-panda') {
    mats[0] = fur(mats[0], '#b8532a'); mats[1] = fur(mats[1], '#efe3d2'); mats[2] = fur(mats[2], '#7a3418'); mats[3] = fur(mats[3], '#2a1810');
  }
  if (id.endsWith('-penguin')) {
    const bill: Record<string, string> = { king: '#f2993a', gentoo: '#f2843a', emperor: '#f6d060', adelie: '#f0ece4', rockhopper: '#f4d640', african: '#efe6dc' };
    const k = id.replace('-penguin', '');
    if (bill[k]) mats[2] = fur(mats[2], bill[k]);
  }
  applyPalette(id, mats);
  void c1; void c2;
}
