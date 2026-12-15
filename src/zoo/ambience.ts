// The zoo's ambience (batch 5): a soft soundscape made on the spot with Web Audio, no sound files. Five styles (birds, crickets, a stream, the
// savanna wind and a little fairground music box). It follows the app's switches: it is silent when the parents have switched the music or the sound
// effects off, it is as loud as the music is (so it steps back while the voice speaks) and the child's volume (1 to 3) only scales it. Cheap: a
// handful of short oscillators a second, and at most one noise loop.
import { audio } from '../audio';
import { musicLevel } from '../music';
import { sfxOn } from '../sfx';
import type { MusicStyle } from './b5-state';

const STYLE_GAIN: Record<MusicStyle, number> = { birds: 0.5, crickets: 0.45, stream: 0.7, savanna: 0.6, fair: 0.55 };
/** The child's volume steps (soft, medium, loud) against the music's own level. */
export const VOLUME = [0, 0.5, 0.9, 1.4] as const;

let on = false;
let style: MusicStyle = 'birds';
let vol = 2;
let out: GainNode | null = null;
let timer = 0;
let next = 0;
let noise: AudioBufferSourceNode | null = null;
let noiseGain: GainNode | null = null;
let events = 0;
let target = 0;

function noiseBuffer(ctx: AudioContext): AudioBuffer {
  const b = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const d = b.getChannelData(0);
  let last = 0;
  for (let i = 0; i < d.length; i++) {
    last = last * 0.96 + (Math.random() * 2 - 1) * 0.28;
    d[i] = last;
  }
  return b;
}

function blip(ctx: AudioContext, at: number, f0: number, f1: number, len: number, vl: number, type: OscillatorType = 'sine'): void {
  if (!out) return;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f0, at);
  o.frequency.exponentialRampToValueAtTime(Math.max(30, f1), at + len);
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(vl, at + Math.min(0.02, len / 3));
  g.gain.exponentialRampToValueAtTime(0.0001, at + len);
  o.connect(g).connect(out);
  o.start(at);
  o.stop(at + len + 0.05);
  events++;
}

const PENTA = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];

function schedule(): void {
  const ctx = audio();
  if (!ctx || !out || ctx.state !== 'running') return;
  // the level follows the music (its switch and the voice), the sound-effects switch and the child's volume
  target = on && sfxOn() ? musicLevel() * VOLUME[vol] * STYLE_GAIN[style] * 2.2 : 0;
  out.gain.setTargetAtTime(target, ctx.currentTime, 0.25);
  if (noiseGain) noiseGain.gain.setTargetAtTime(style === 'stream' ? 0.9 : style === 'savanna' ? 0.5 : 0, ctx.currentTime, 0.5);
  if (!on || target <= 0.0005) { next = ctx.currentTime + 0.2; return; }
  if (next < ctx.currentTime - 0.3) next = ctx.currentTime + 0.05;
  while (next < ctx.currentTime + 0.5) {
    const at = next;
    if (style === 'birds') {
      const base = 2000 + Math.random() * 1600;
      const n = 2 + Math.floor(Math.random() * 3);
      for (let i = 0; i < n; i++) blip(ctx, at + i * 0.11, base * (1 + i * 0.06), base * (1.3 + Math.random() * 0.3), 0.08, 0.2);
      next += 0.5 + Math.random() * 2.2;
    } else if (style === 'crickets') {
      const f = 4300 + Math.random() * 500;
      for (let i = 0; i < 3; i++) blip(ctx, at + i * 0.09, f, f * 1.02, 0.05, 0.12);
      if (Math.random() < 0.12) { blip(ctx, at + 0.3, 420, 380, 0.35, 0.22); blip(ctx, at + 0.9, 390, 350, 0.45, 0.22); }
      next += 0.5 + Math.random() * 0.7;
    } else if (style === 'stream') {
      if (Math.random() < 0.6) blip(ctx, at, 500 + Math.random() * 700, 1200 + Math.random() * 900, 0.05, 0.07);
      next += 0.22 + Math.random() * 0.5;
    } else if (style === 'savanna') {
      if (Math.random() < 0.35) { blip(ctx, at, 330, 280, 0.5, 0.16, 'triangle'); blip(ctx, at + 0.6, 310, 250, 0.6, 0.16, 'triangle'); }
      next += 1.6 + Math.random() * 3;
    } else {
      const f = PENTA[Math.floor(Math.random() * PENTA.length)];
      blip(ctx, at, f, f * 0.995, 0.5, 0.16, 'triangle');
      blip(ctx, at, f * 2, f * 2, 0.25, 0.05);
      next += 0.3 + (Math.random() < 0.3 ? 0.3 : 0);
    }
  }
}

function ensure(): void {
  const ctx = audio();
  if (!ctx) return;
  if (!out || out.context !== ctx) {
    out = ctx.createGain();
    out.gain.value = 0;
    out.connect(ctx.destination);
    noise = null;
    noiseGain = null;
  }
  if (!noise) {
    noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer(ctx);
    noise.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 900;
    f.Q.value = 0.6;
    const lfo = ctx.createOscillator();
    const lg = ctx.createGain();
    lfo.frequency.value = 0.18;
    lg.gain.value = 300;
    lfo.connect(lg).connect(f.frequency);
    lfo.start();
    noiseGain = ctx.createGain();
    noiseGain.gain.value = 0;
    noise.connect(f).connect(noiseGain).connect(out);
    noise.start();
  }
}

/** Sets the ambience (on or off, which style, how loud 1 to 3) and starts or stops the little scheduler. Safe to call often. */
export function setAmbience(s: { on: boolean; style: string; vol: number }): void {
  on = s.on;
  style = (['birds', 'crickets', 'stream', 'savanna', 'fair'] as const).find((x) => x === s.style) ?? 'birds';
  vol = Math.max(1, Math.min(3, Math.round(s.vol)));
  if (typeof window === 'undefined') return;
  if (on) {
    ensure();
    if (!timer) timer = window.setInterval(schedule, 150);
    schedule();
  } else {
    const ctx = audio();
    if (out && ctx) out.gain.setTargetAtTime(0, ctx.currentTime, 0.15);
    if (noiseGain && ctx) noiseGain.gain.setTargetAtTime(0, ctx.currentTime, 0.15);
    if (timer) { window.clearInterval(timer); timer = 0; }
  }
}

/** The zoo screen was left: everything stops. */
export function stopAmbience(): void {
  setAmbience({ on: false, style, vol });
  try { noise?.stop(); } catch { /* already stopped */ }
  noise = null;
  noiseGain = null;
}

/** A short sample of a style (for the style buttons): two or three notes, whatever the switch says, at the child's volume. */
export function previewAmbience(st: string): void {
  const ctx = audio();
  if (!ctx || ctx.state !== 'running') return;
  ensure();
  if (!out) return;
  const was = style;
  style = (['birds', 'crickets', 'stream', 'savanna', 'fair'] as const).find((x) => x === st) ?? was;
  const lvl = Math.max(0.03, musicLevel()) * VOLUME[vol] * 2.2 * STYLE_GAIN[style];
  out.gain.cancelScheduledValues(ctx.currentTime);
  out.gain.setTargetAtTime(sfxOn() ? lvl : 0, ctx.currentTime, 0.05);
  const at = ctx.currentTime + 0.05;
  for (let i = 0; i < 3; i++) blip(ctx, at + i * 0.18, 1800 + i * 300, 2400 + i * 300, 0.09, 0.2);
  style = was;
}

/** What the ambience is doing (for the automatic tests). */
export const ambienceState = (): { on: boolean; style: string; vol: number; target: number; events: number } => ({ on, style, vol, target, events });
