// The "glossy soft cartoon" pass over every animal: after a builder has made its shapes, the head is swollen a little
// (a smooth warp round the eyes, so nothing tears), the eyes are made bigger, and the colours are made warmer and a
// touch richer. It works on the finished list of shapes, so every species gets it at once; the look of the light
// itself (rim, gloss, soft shadows) lives in shader.ts.
import type { MatDef, Prim, V3 } from './model';
import { Surf } from './model';

/** Strength of the pass per family: how much bigger the head gets, and how much bigger the eyes. */
interface Tune { head: number; eye: number }
const BASE: Tune = { head: 0.28, eye: 1.3 };
const BY_FAMILY: Record<string, Tune> = {
  // long or flat creatures: a milder head, they would look odd otherwise
  snake: { head: 0.1, eye: 1.3 }, frog: { head: 0.05, eye: 1.0 }, croc: { head: 0.1, eye: 1.4 }, shark: { head: 0.08, eye: 1.5 }, fish: { head: 0.06, eye: 1.4 },
  whale: { head: 0.06, eye: 1.4 }, ray: { head: 0.05, eye: 1.3 }, sauropod: { head: 0.16, eye: 1.4 }, pterosaur: { head: 0.1, eye: 1.4 },
  theropod: { head: 0.14, eye: 1.4 }, tall: { head: 0.3, eye: 1.35 }, elephant: { head: 0.24, eye: 1.5 }, hippo: { head: 0.12, eye: 1.6 },
  rhino: { head: 0.12, eye: 1.6 }, dolphin: { head: 0.1, eye: 1.5 }, turtle: { head: 0.2, eye: 1.5 }, penguin: { head: 0.16, eye: 1.4 },
  bird: { head: 0.2, eye: 1.4 }, bigbird: { head: 0.18, eye: 1.4 }, waterbird: { head: 0.18, eye: 1.4 },
};

/** The most visible species get their own head and eye size: small and round ones the biggest head. */
const CUTE: [RegExp, Tune][] = [
  [/koala|meerkat|red-panda|rabbit|hare|lamb|kid|chick|piglet|kitten|cub|squirrel|hamster|lemur|sloth|otter/, { head: 0.36, eye: 1.4 }],
  [/giant-panda|polar|bear|panda/, { head: 0.32, eye: 1.3 }],
  [/chimpanzee|gorilla|orangutan|gibbon|monkey|baboon|mandrill/, { head: 0.3, eye: 1.3 }],
  [/serval|cheetah|ocelot|lynx|pallas|leopard|jaguar|puma|tiger|caracal|wildcat/, { head: 0.12, eye: 1.2 }],
  [/lion|tiger|leopard|cheetah|jaguar|puma|lynx|wolf|fox|dog|hyena|sheep|goat|pig|cow|horse|zebra|deer|springbok|kangaroo|wallaby/, { head: 0.26, eye: 1.25 }],
  [/penguin|parrot|macaw|flamingo|toucan|owl|chicken|duck|goose|swan/, { head: 0.3, eye: 1.35 }],
  [/tyrannosaurus|triceratops|stegosaurus/, { head: 0.22, eye: 1.5 }],
  [/mosasaurus|plesiosaurus|elasmosaurus|ichthyosaurus/, { head: 0.08, eye: 1.15 }],
  [/dolphin|green-sea-turtle|loggerhead/, { head: 0.2, eye: 1.5 }],
];
function tuneOf(family: string, id: string): Tune {
  for (const [re, t] of CUTE) if (re.test(id)) return t;
  return BY_FAMILY[family] ?? BASE;
}

/** Warm, rich colours for the most visible species (replace the body and alt tones of the earlier palettes). */
const WARM: Record<string, Partial<Record<'body' | 'alt' | 'accent', string>>> = {
  'african-lion': { body: '#d99a3e', alt: '#f4dca6', accent: '#8a4a1c' },
  'siberian-tiger': { body: '#f08a22', alt: '#fff3de' },
  'african-elephant': { body: '#a09da8', alt: '#c9b4ae' },
  'hippo': { body: '#a58c9e', alt: '#dcaaa4' },
  'white-rhino': { body: '#a39aa2', alt: '#c9b4ad' },
  'giraffe': { body: '#f2d27a' },
  'nile-crocodile': { body: '#6c8f3e', alt: '#d2d68e' },
  'tyrannosaurus-rex': { body: '#5b9a58', alt: '#d6dc94' },
  'koala': { body: '#a9a4b0', alt: '#e8e2e6' },
  'meerkat': { body: '#d6a45c', alt: '#f4dcae' },
  'chimpanzee': { body: '#5a4034', alt: '#d6aa90' },
  'bottlenose-dolphin': { body: '#7a9fc2', alt: '#f1eee6' },
  'great-white-shark': { body: '#7a9ab4', alt: '#f6f4ee' },
  'green-sea-turtle': { body: '#7b9a4c', alt: '#e6d894' },
  'cheetah': { body: '#eec060', alt: '#fbf0d0' },
};

const smooth = (a: number, b: number, x: number): number => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/** Swells the head and enlarges the eyes of a finished list of shapes (returns a new list). */
export function cartoonShapes(prims: Prim[], family: string, id = ''): Prim[] {
  const tune = tuneOf(family, id);
  const eyes = prims.filter((p) => p.t === 4);
  if (!eyes.length) return prims;
  // the head sits round the eyes: the middle of the eyes, and a reach taken from the size of the eyes
  const c: V3 = [0, 0, 0];
  let er = 0;
  for (const e of eyes) { c[0] += e.a[0]; c[1] += e.a[1]; c[2] += e.a[2]; er = Math.max(er, e.ra); }
  c[0] /= eyes.length; c[1] /= eyes.length; c[2] /= eyes.length;
  const R = er * 9.5;                     // an eye is about a seventh of a head's radius
  const inner = R * 0.35;
  const f = (p: V3): number => 1 + tune.head * (1 - smooth(inner, R, Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2])));
  const warp = (p: V3): V3 => { const s = f(p); return [c[0] + (p[0] - c[0]) * s, c[1] + (p[1] - c[1]) * s, c[2] + (p[2] - c[2]) * s]; };
  return prims.map((p) => {
    if (p.t === 4) {
      const w = warp(p.a);
      const r0 = p.ra * f(p.a);
      const ra = r0 * tune.eye;
      // the bigger eye sinks into the head, so that its outer edge stays where it was and the painted eye grows rather than bulges
      const gl = Math.hypot(p.b[0], p.b[1], p.b[2]) || 1;
      const sink = r0 * (tune.eye - 1) * 0.85 / gl;
      const a: V3 = [w[0] - p.b[0] * sink, w[1] - p.b[1] * sink, w[2] - p.b[2] * sink];
      return { ...p, a, ra, rb: ra };
    }
    const a = warp(p.a), b = p.t === 2 ? a : warp(p.b);
    const fa = f(p.a), fb = p.t === 2 ? fa : f(p.b);
    if (p.t === 1) { const m = (fa + fb) / 2; return { ...p, a, b, ra: p.ra * m, rb: p.rb * m, k: p.k * m }; }
    return { ...p, a, b, ra: p.ra * fa, rb: p.rb * fb, k: p.k * (fa + fb) / 2 };
  });
}

const hex = (s: string): [number, number, number] => {
  const m = /^#?([0-9a-f]{6})$/i.exec(s.trim());
  if (!m) return [128, 128, 128];
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const toHex = (r: number, g: number, b: number): string => '#' + [r, g, b].map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');

/** Warmer, richer colour: a little more saturation and a little lift (not for very dark or very pale colours, which stay as they are). */
export function juicy(col: string, sat = 1.16, lift = 1.05): string {
  const [r, g, b] = hex(col);
  const l = 0.3 * r + 0.59 * g + 0.11 * b;
  const k = sat * (1 - 0.5 * smooth(200, 250, l)) * (0.6 + 0.4 * smooth(18, 70, l));
  const s = k < 1 ? 1 : k;
  const ml = Math.min(1, lift);
  return toHex((l + (r - l) * s) * ml, (l + (g - l) * s) * ml * 0.995, (l + (b - l) * s) * ml * 0.97 + 0);
}

/** Applies juicy() to the coloured materials (not the eye, bone or dark mouth). */
export function cartoonMats(mats: MatDef[], id = ''): MatDef[] {
  const w = WARM[id];
  return mats.map((m, i) => {
    if (i === 4 || i === 3 || i === 5) return m;
    if (w) { const c = i === 0 || i === 7 ? w.body : i === 1 ? w.alt : i === 2 ? w.accent : undefined; if (c) m = { ...m, col: c }; }
    const soft = m.surf === Surf.Fur || m.surf === Surf.Feathers;
    return { ...m, col: juicy(m.col, 1.08, 1.03), gloss: Math.min(1, m.gloss + (soft ? 0.02 : 0.1)) };
  });
}
