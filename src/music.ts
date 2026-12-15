// Soft background music, played on the spot from short tunes written out
// below (there are no sound files): a thumb piano over a quiet bass. It
// plays on the map and on the farm, never during a game, steps back while
// the voice is speaking, and can be switched off in the parents' area.
import { audio } from './audio';

/** A note: [step it starts on, pitch as a MIDI number, how many steps it rings]. A step is half a beat. */
export type Note = readonly [step: number, pitch: number, length: number];

export interface Tune {
  /** beats a minute */
  bpm: number;
  /** steps in the loop */
  steps: number;
  melody: readonly Note[];
  bass: readonly Note[];
}

const C3 = 48, D3 = 50, E3 = 52, F3 = 53, G3 = 55, A3 = 57, B3 = 59;
const C4 = 60, D4 = 62, E4 = 64, G4 = 67, A4 = 69, B4 = 71;
const C5 = 72, D5 = 74, E5 = 76, G5 = 79, A5 = 81, C6 = 84;
const G2 = 43, A2 = 45, B2 = 47, E2 = 40;
const F4s = 66, F5s = 78, B5 = 83, F3s = 54;

/** A row of pitches, one for every step; 0 is a rest. Each note rings until the next one. */
function line(row: number[], ring = 3): Note[] {
  const out: Note[] = [];
  row.forEach((pitch, step) => {
    if (pitch) out.push([step, pitch, ring]);
  });
  return out;
}

export const TUNES = {
  // the islands: calm, in C
  map: {
    bpm: 88,
    steps: 64,
    melody: line([
      E5, 0, G5, 0, A5, 0, G5, 0, E5, 0, D5, 0, C5, 0, 0, 0,
      D5, 0, E5, 0, G5, 0, E5, 0, D5, 0, 0, 0, 0, 0, G4, 0,
      E5, 0, G5, 0, A5, 0, C6, 0, A5, 0, G5, 0, E5, 0, 0, 0,
      D5, 0, E5, 0, D5, 0, C5, 0, C5, 0, 0, 0, 0, 0, 0, 0,
    ]),
    bass: line([
      C3, 0, 0, G3, 0, 0, E4, 0, A2, 0, 0, E3, 0, 0, C4, 0,
      F3, 0, 0, C4, 0, 0, A3, 0, G3, 0, 0, D4, 0, 0, B3, 0,
      C3, 0, 0, G3, 0, 0, E4, 0, A2, 0, 0, E3, 0, 0, C4, 0,
      F3, 0, 0, C4, G3, 0, 0, D4, C3, 0, 0, G3, 0, 0, E4, 0,
    ], 5),
  },
  // the farm: a little faster, with a spring in its step, in G
  farm: {
    bpm: 104,
    steps: 64,
    melody: line([
      G4, B4, D5, B4, G4, B4, D5, 0, E5, D5, B4, 0, A4, 0, 0, 0,
      G4, B4, D5, B4, E5, D5, B4, 0, A4, 0, G4, 0, 0, 0, D4, 0,
      D5, 0, E5, D5, B4, 0, A4, 0, G4, A4, B4, 0, D5, 0, 0, 0,
      E5, D5, B4, A4, G4, 0, A4, 0, G4, 0, 0, 0, 0, 0, 0, 0,
    ], 2),
    bass: line([
      G2, 0, D3, 0, G2, 0, D3, 0, E2, 0, B2, 0, E2, 0, B2, 0,
      C3, 0, G3, 0, C3, 0, G3, 0, D3, 0, A3, 0, D3, 0, A3, 0,
      G2, 0, D3, 0, G2, 0, D3, 0, E2, 0, B2, 0, E2, 0, B2, 0,
      C3, 0, G3, 0, D3, 0, A3, 0, G2, 0, D3, 0, G2, 0, 0, 0,
    ], 2),
  },
  // the zoo: a bright, bouncy little tune in D (a cousin of the farm tune), and a slower, softer one for the night
  zoo: {
    bpm: 96,
    steps: 64,
    melody: line([
      D5, 0, F5s, 0, A5, 0, F5s, 0, E5, 0, D5, 0, B4, 0, 0, 0,
      A4, 0, B4, 0, D5, 0, B4, 0, A4, 0, 0, 0, F4s, 0, 0, 0,
      D5, 0, F5s, 0, A5, 0, B5, 0, A5, 0, F5s, 0, E5, 0, 0, 0,
      D5, 0, E5, 0, D5, 0, B4, 0, A4, 0, 0, 0, 0, 0, 0, 0,
    ], 2),
    bass: line([
      D3, 0, 0, 0, A3, 0, 0, 0, D3, 0, 0, 0, A3, 0, 0, 0,
      B2, 0, 0, 0, F3s, 0, 0, 0, B2, 0, 0, 0, F3s, 0, 0, 0,
      G2, 0, 0, 0, D3, 0, 0, 0, A2, 0, 0, 0, E3, 0, 0, 0,
      D3, 0, 0, 0, A3, 0, 0, 0, D3, 0, 0, 0, 0, 0, 0, 0,
    ], 4),
  },
  zoonight: {
    bpm: 76,
    steps: 64,
    melody: line([
      A4, 0, C5, 0, E5, 0, D5, 0, C5, 0, 0, 0, A4, 0, 0, 0,
      E5, 0, G5, 0, E5, 0, D5, 0, C5, 0, D5, 0, 0, 0, 0, 0,
      A4, 0, C5, 0, D5, 0, E5, 0, G5, 0, E5, 0, D5, 0, 0, 0,
      C5, 0, D5, 0, C5, 0, A4, 0, A4, 0, 0, 0, 0, 0, 0, 0,
    ], 5),
    bass: line([
      A2, 0, 0, 0, E3, 0, 0, 0, A2, 0, 0, 0, E3, 0, 0, 0,
      D3, 0, 0, 0, A3, 0, 0, 0, A2, 0, 0, 0, E3, 0, 0, 0,
      F3, 0, 0, 0, C3, 0, 0, 0, G3, 0, 0, 0, D3, 0, 0, 0,
      D3, 0, 0, 0, A3, 0, 0, 0, A2, 0, 0, 0, 0, 0, 0, 0,
    ], 6),
  },
} satisfies Record<string, Tune>;

export type TuneId = keyof typeof TUNES;

/** The tune that belongs to a screen; null where it is quiet (a game, the parents' area). */
export function tuneFor(screen: string): TuneId | null {
  if (screen === 'farm') return 'farm';
  if (screen === 'zoo') return 'zoo';
  if (screen === 'zoo-night') return 'zoonight';
  if (screen === 'map' || screen === 'island' || screen === 'start' || screen === 'profiles') return 'map';
  return null;
}

export const hertz = (pitch: number) => 440 * 2 ** ((pitch - 69) / 12);

const LOUD = 0.2;
const DUCKED = 0.3;
const AHEAD = 0.45;

let enabled = true;
let wanted: TuneId | null = null;
let playing: TuneId | null = null;
let out: GainNode | null = null;
let timer = 0;
let nextStep = 0;
let nextTime = 0;
let ducked = false;
let notes = 0;

function master(ctx: AudioContext): GainNode {
  if (!out || out.context !== ctx) {
    out = ctx.createGain();
    out.gain.value = 0;
    out.connect(ctx.destination);
  }
  return out;
}

function level(): number {
  return enabled && wanted ? LOUD * (ducked ? DUCKED : 1) : 0;
}

function glide(seconds: number, target = level()): void {
  const ctx = audio();
  if (!ctx || !out) return;
  const now = ctx.currentTime;
  out.gain.cancelScheduledValues(now);
  out.gain.setValueAtTime(out.gain.value, now);
  out.gain.linearRampToValueAtTime(target, now + seconds);
}

/** One plucked note: a quick start and a long fading ring, like a thumb piano. */
function pluck(ctx: AudioContext, to: GainNode, pitch: number, at: number, seconds: number, loud: number, soft: boolean): void {
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(loud, at + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
  gain.connect(to);
  const body = ctx.createOscillator();
  body.type = soft ? 'triangle' : 'sine';
  body.frequency.value = hertz(pitch);
  body.connect(gain);
  body.start(at);
  body.stop(at + seconds + 0.05);
  if (!soft) {
    // the bright "tine" on top, which dies away sooner
    const tine = ctx.createOscillator();
    const tineGain = ctx.createGain();
    tine.type = 'sine';
    tine.frequency.value = hertz(pitch) * 3;
    tineGain.gain.setValueAtTime(0.0001, at);
    tineGain.gain.exponentialRampToValueAtTime(loud * 0.18, at + 0.005);
    tineGain.gain.exponentialRampToValueAtTime(0.0001, at + Math.min(0.25, seconds));
    tine.connect(tineGain).connect(to);
    tine.start(at);
    tine.stop(at + 0.3);
  }
}

function schedule(): void {
  const ctx = audio();
  if (!ctx || ctx.state !== 'running' || !playing) return;
  const tune: Tune = TUNES[playing];
  const stepSeconds = 30 / tune.bpm;
  // after a pause (the tablet slept) the tune picks up from now, not from then
  if (nextTime < ctx.currentTime - 0.2) nextTime = ctx.currentTime + 0.08;
  const to = master(ctx);
  while (nextTime < ctx.currentTime + AHEAD) {
    const step = nextStep % tune.steps;
    for (const [at, pitch, length] of tune.melody) {
      if (at === step) {
        pluck(ctx, to, pitch, nextTime, Math.max(0.35, length * stepSeconds * 1.5), 0.5, false);
        notes++;
      }
    }
    for (const [at, pitch, length] of tune.bass) {
      if (at === step) {
        pluck(ctx, to, pitch, nextTime, Math.max(0.4, length * stepSeconds * 1.3), 0.34, true);
        notes++;
      }
    }
    nextStep++;
    nextTime += stepSeconds;
  }
}

function update(): void {
  const should = enabled ? wanted : null;
  if (should === playing) {
    glide(0.3);
    return;
  }
  // what was playing fades out; the new tune starts from its beginning once it is quiet
  glide(0.3, 0);
  playing = should;
  nextStep = 0;
  const ctx = audio();
  nextTime = ctx ? ctx.currentTime + 0.4 : 0;
  if (playing && !timer) timer = window.setInterval(schedule, 110);
  if (!playing && timer) {
    window.clearInterval(timer);
    timer = 0;
  }
  if (playing) {
    if (ctx) master(ctx);
    const mine = playing;
    window.setTimeout(() => {
      if (playing === mine) glide(0.8);
    }, 400);
  }
}

/** A parent switches the music on or off. */
export function setMusicEnabled(on: boolean): void {
  enabled = on;
  update();
}

/** Tells the music which screen is showing. */
export function musicFor(screen: string): void {
  wanted = tuneFor(screen);
  update();
}

/** How loud the music is right now (0 when it is switched off, or on a screen without music; lower while the voice speaks): other soft sounds of the app follow it. */
export const musicLevel = (): number => level();

/** The voice is speaking (or has finished): the music steps back (or comes forward again). */
export function duckMusic(on: boolean): void {
  if (ducked === on) return;
  ducked = on;
  if (playing) glide(on ? 0.15 : 0.6);
}

/** What the music is doing (for the automatic tests). */
export function musicState(): { enabled: boolean; tune: TuneId | null; ducked: boolean; notes: number } {
  return { enabled, tune: playing, ducked, notes };
}
