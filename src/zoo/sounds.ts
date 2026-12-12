// Short animal calls made on the spot with Web Audio (no sound files), played softly when the child taps an animal:
// a roar, a trumpet, a chirp, a bark, a splash, a hiss, a moo and so on, by the kind of animal. They follow the
// parents' sound-effects switch, never play louder than the other effects, and are cheap (a few oscillators).
import { audio } from '../audio';
import { sfxLog, sfxOn } from '../sfx';
import type { Species } from './types';

export type CallKind =
  | 'roar' | 'growl' | 'meow' | 'bark' | 'howl' | 'trumpet' | 'moo' | 'bleat' | 'neigh' | 'grunt' | 'chirp' | 'hoot' | 'screech' | 'squawk' | 'quack' | 'honk' | 'bray'
  | 'hiss' | 'ribbit' | 'splash' | 'whistle' | 'whalesong' | 'chatter' | 'squeak' | 'buzz' | 'oink' | 'snuffle' | 'laugh';

interface Tone { k: 't'; f: number; to?: number; at: number; len: number; vol: number; type?: OscillatorType; vib?: [number, number]; lp?: number; bp?: number }
interface Noise { k: 'n'; at: number; len: number; vol: number; f: number; to?: number; type?: BiquadFilterType; q?: number }
type Part = Tone | Noise;

const t = (f: number, at: number, len: number, vol: number, o: Partial<Tone> = {}): Tone => ({ k: 't', f, at, len, vol, ...o });
const n = (f: number, at: number, len: number, vol: number, o: Partial<Noise> = {}): Noise => ({ k: 'n', f, at, len, vol, ...o });

export const CALLS: Record<CallKind, Part[]> = {
  roar: [t(120, 0, 0.8, 0.55, { to: 70, type: 'sawtooth', vib: [24, 14], lp: 520 }), n(350, 0, 0.7, 0.25, { type: 'bandpass', q: 0.8 })],
  growl: [t(95, 0, 0.55, 0.5, { to: 62, type: 'sawtooth', vib: [30, 14], lp: 380 })],
  meow: [t(620, 0, 0.18, 0.4, { to: 950, type: 'triangle' }), t(950, 0.18, 0.26, 0.4, { to: 560, type: 'triangle' })],
  bark: [t(320, 0, 0.12, 0.5, { to: 200, type: 'square', lp: 900 }), t(300, 0.2, 0.12, 0.5, { to: 190, type: 'square', lp: 900 })],
  howl: [t(380, 0, 0.5, 0.4, { to: 700, vib: [6, 10] }), t(700, 0.5, 0.6, 0.4, { to: 520, vib: [6, 10] })],
  trumpet: [t(300, 0, 0.16, 0.45, { to: 520, type: 'sawtooth', bp: 900 }), t(520, 0.16, 0.36, 0.45, { type: 'sawtooth', vib: [6, 10], bp: 900 }), t(520, 0.52, 0.25, 0.4, { to: 360, type: 'sawtooth', bp: 900 })],
  moo: [t(145, 0, 0.95, 0.5, { to: 105, type: 'sawtooth', vib: [4, 6], lp: 620 })],
  bleat: [t(420, 0, 0.55, 0.4, { to: 380, type: 'sawtooth', vib: [28, 60], bp: 1300 })],
  neigh: [t(520, 0, 0.25, 0.4, { to: 900, type: 'sawtooth', vib: [14, 40], lp: 2000 }), t(900, 0.25, 0.45, 0.4, { to: 380, type: 'sawtooth', vib: [14, 40], lp: 2000 })],
  grunt: [t(105, 0, 0.25, 0.5, { to: 80, type: 'sawtooth', lp: 420 }), t(100, 0.32, 0.25, 0.5, { to: 78, type: 'sawtooth', lp: 420 })],
  chirp: [t(2000, 0, 0.07, 0.3, { to: 3000 }), t(2400, 0.11, 0.07, 0.3, { to: 3300 }), t(1900, 0.24, 0.09, 0.3, { to: 2900 })],
  hoot: [t(430, 0, 0.3, 0.4, { lp: 900 }), t(390, 0.45, 0.45, 0.4, { lp: 900 })],
  screech: [t(1800, 0, 0.4, 0.3, { to: 2700, type: 'sawtooth', bp: 2300 })],
  squawk: [t(720, 0, 0.18, 0.35, { to: 480, type: 'square', bp: 1200 }), t(700, 0.26, 0.22, 0.35, { to: 450, type: 'square', bp: 1200 })],
  quack: [t(460, 0, 0.12, 0.4, { to: 300, type: 'sawtooth', bp: 1000 }), t(450, 0.18, 0.12, 0.4, { to: 290, type: 'sawtooth', bp: 1000 }), t(440, 0.36, 0.12, 0.4, { to: 280, type: 'sawtooth', bp: 1000 })],
  honk: [t(390, 0, 0.32, 0.45, { to: 330, type: 'sawtooth', bp: 750 })],
  bray: [t(310, 0, 0.6, 0.4, { to: 280, type: 'sawtooth', vib: [20, 30], bp: 800 })],
  hiss: [n(4500, 0, 0.7, 0.3, { type: 'highpass', q: 0.5 })],
  ribbit: [t(180, 0, 0.07, 0.4, { to: 230, type: 'square', lp: 650 }), t(190, 0.1, 0.07, 0.4, { to: 240, type: 'square', lp: 650 }), t(170, 0.24, 0.12, 0.4, { to: 120, type: 'square', lp: 650 })],
  splash: [n(800, 0, 0.5, 0.35, { to: 2600, type: 'bandpass', q: 0.9 }), t(420, 0.12, 0.09, 0.25, { to: 900 }), t(520, 0.28, 0.09, 0.25, { to: 1000 })],
  whistle: [t(1500, 0, 0.22, 0.3, { to: 2800 }), t(2800, 0.24, 0.18, 0.3, { to: 1800 }), t(1700, 0.46, 0.16, 0.3, { to: 2500 })],
  whalesong: [t(150, 0, 1.0, 0.45, { to: 310, vib: [3, 10] }), t(310, 0.85, 0.7, 0.4, { to: 200, vib: [3, 10] })],
  chatter: [t(800, 0, 0.05, 0.3, { to: 1100, type: 'square', lp: 2500 }), t(1000, 0.08, 0.05, 0.3, { to: 1300, type: 'square', lp: 2500 }), t(850, 0.16, 0.05, 0.3, { to: 1200, type: 'square', lp: 2500 }), t(1100, 0.24, 0.05, 0.3, { to: 1400, type: 'square', lp: 2500 }), t(900, 0.32, 0.06, 0.3, { to: 1250, type: 'square', lp: 2500 })],
  squeak: [t(1800, 0, 0.08, 0.3, { to: 2400 }), t(2000, 0.13, 0.08, 0.3, { to: 2500 })],
  buzz: [t(190, 0, 0.7, 0.25, { type: 'sawtooth', vib: [45, 20], bp: 420 })],
  oink: [t(160, 0, 0.12, 0.45, { to: 105, type: 'sawtooth', lp: 700 }), t(150, 0.17, 0.14, 0.45, { to: 100, type: 'sawtooth', lp: 700 }), n(600, 0.02, 0.1, 0.15, { type: 'bandpass', q: 1 })],
  snuffle: [n(1500, 0, 0.12, 0.22, { type: 'bandpass', q: 0.8 }), n(1300, 0.2, 0.12, 0.22, { type: 'bandpass', q: 0.8 }), n(1600, 0.4, 0.14, 0.22, { type: 'bandpass', q: 0.8 })],
  laugh: [t(500, 0, 0.1, 0.35, { to: 700, type: 'triangle' }), t(560, 0.14, 0.1, 0.35, { to: 760, type: 'triangle' }), t(520, 0.28, 0.1, 0.35, { to: 700, type: 'triangle' }), t(480, 0.42, 0.14, 0.35, { to: 620, type: 'triangle' })],
};
export const CALL_KINDS = Object.keys(CALLS) as CallKind[];

const BY_ID: Array<[RegExp, CallKind]> = [
  [/owl/, 'hoot'], [/eagle|hawk|vulture|condor|kite|secretary/, 'screech'], [/parrot|macaw|kea|cockatoo|cockatiel|budgerigar|toucan|hornbill|chicken|turkey|cassowary/, 'squawk'],
  [/duck|goose|mallard|swan/, 'quack'], [/flamingo|crane|stork|heron|ibis|pelican|shoebill|spoonbill/, 'honk'], [/goat|sheep|ibex|tahr|markhor|mouflon|chamois|dorper/, 'bleat'],
  [/pony|horse|donkey|mustang|zebra/, 'neigh'], [/wolf|jackal|dhole/, 'howl'], [/hyena/, 'laugh'], [/dolphin|beluga|narwhal|orca/, 'whistle'], [/whale/, 'whalesong'],
  [/seal|sea-lion|walrus/, 'bark'], [/cow|buffalo|bison|yak|musk-ox|gaur|nguni|longhorn|takin/, 'moo'], [/pig|boar|warthog/, 'oink'],
];
const BY_SHAPE: Record<string, CallKind> = {
  bigcat: 'roar', cat: 'meow', bear: 'growl', dog: 'bark', elephant: 'trumpet', rhino: 'grunt', hippo: 'grunt', hoofed: 'moo', tall: 'grunt', camel: 'grunt', pig: 'oink',
  rodent: 'squeak', marsupial: 'squeak', bat: 'squeak', primate: 'chatter', ape: 'chatter', bird: 'chirp', bigbird: 'squawk', waterbird: 'quack', penguin: 'bray',
  reptile: 'hiss', snake: 'hiss', croc: 'hiss', turtle: 'hiss', spider: 'hiss', frog: 'ribbit', fish: 'splash', shark: 'splash', ray: 'splash', jelly: 'splash', seahorse: 'splash',
  starfish: 'splash', octopus: 'splash', manatee: 'splash', otter: 'splash', seal: 'bark', dolphin: 'whistle', whale: 'whalesong', insect: 'buzz', spiny: 'snuffle', armadillo: 'snuffle', sloth: 'snuffle',
};

/** The call of a kind of animal (by its name, then by its sort). */
export function callFor(sp: Pick<Species, 'id' | 'shape'>): CallKind {
  for (const [re, k] of BY_ID) if (re.test(sp.id)) return k;
  return BY_SHAPE[sp.shape] ?? 'chirp';
}

let noiseBuf: AudioBuffer | null = null;
let noiseCtx: AudioContext | null = null;
function noiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseBuf && noiseCtx === ctx) return noiseBuf;
  const b = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const d = b.getChannelData(0);
  let s = 12345;
  for (let i = 0; i < d.length; i++) {
    s = (Math.imul(s, 1103515245) + 12345) >>> 0;
    d[i] = (s / 4294967296) * 2 - 1;
  }
  noiseBuf = b;
  noiseCtx = ctx;
  return b;
}

/** The loudest an animal call is (the other sound effects top out at about 0.17). */
const LEVEL = 0.28;

function schedule(ctx: AudioContext, parts: Part[]): void {
  const now = ctx.currentTime + 0.01;
  const out = ctx.createGain();
  out.gain.value = LEVEL;
  out.connect(ctx.destination);
  for (const p of parts) {
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now + p.at);
    gain.gain.exponentialRampToValueAtTime(p.vol, now + p.at + Math.min(0.03, p.len / 3));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + p.at + p.len);
    const node: AudioNode = gain;
    if (p.k === 't') {
      const osc = ctx.createOscillator();
      osc.type = p.type ?? 'sine';
      osc.frequency.setValueAtTime(p.f, now + p.at);
      if (p.to) osc.frequency.exponentialRampToValueAtTime(p.to, now + p.at + p.len);
      if (p.vib) {
        const lfo = ctx.createOscillator();
        const depth = ctx.createGain();
        lfo.frequency.value = p.vib[0];
        depth.gain.value = p.vib[1];
        lfo.connect(depth).connect(osc.frequency);
        lfo.start(now + p.at);
        lfo.stop(now + p.at + p.len + 0.03);
      }
      let src: AudioNode = osc;
      if (p.lp || p.bp) {
        const f = ctx.createBiquadFilter();
        f.type = p.lp ? 'lowpass' : 'bandpass';
        f.frequency.value = p.lp ?? p.bp ?? 1000;
        osc.connect(f);
        src = f;
      }
      src.connect(node);
      osc.start(now + p.at);
      osc.stop(now + p.at + p.len + 0.03);
    } else {
      const src = ctx.createBufferSource();
      src.buffer = noiseBuffer(ctx);
      src.loop = true;
      const f = ctx.createBiquadFilter();
      f.type = p.type ?? 'bandpass';
      f.Q.value = p.q ?? 1;
      f.frequency.setValueAtTime(p.f, now + p.at);
      if (p.to) f.frequency.exponentialRampToValueAtTime(p.to, now + p.at + p.len);
      src.connect(f).connect(node);
      src.start(now + p.at);
      src.stop(now + p.at + p.len + 0.03);
    }
    node.connect(out);
  }
}

let lastAt = 0;
/** The animal calls (when sound effects are on, and not more than about twice a second). Returns the kind of call. */
export function animalCall(sp: Pick<Species, 'id' | 'shape'>): CallKind {
  const kind = callFor(sp);
  sfxLog.push(`animal:${kind}`);
  if (sfxLog.length > 60) sfxLog.shift();
  if (!sfxOn()) return kind;
  const ctx = audio();
  const now = typeof performance !== 'undefined' ? performance.now() : 0;
  if (!ctx || ctx.state !== 'running' || now - lastAt < 400) return kind;
  lastAt = now;
  try {
    schedule(ctx, CALLS[kind]);
  } catch {
    /* a sound that cannot play is simply not heard */
  }
  return kind;
}
