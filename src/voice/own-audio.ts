// Makes a clip of what the microphone heard: the quiet (and the tap of the finger) cut off, the same loudness as
// the built-in voice, and written as a WAV file. Pure arithmetic: no screen, no microphone.

/** The sample rate of the built-in voice. */
export const OWN_RATE = 22050;
const FRAME = 0.01;
const PEAK = 0.89; // as in scripts/make-voice.py

/** How loud each hundredth of a second is. */
export function loudness(audio: Float32Array, rate: number): Float32Array {
  const size = Math.max(1, Math.round(rate * FRAME));
  const out = new Float32Array(Math.floor(audio.length / size));
  for (let i = 0; i < out.length; i++) {
    let sum = 0;
    for (let k = i * size; k < (i + 1) * size; k++) sum += audio[k] * audio[k];
    out[i] = Math.sqrt(sum / size);
  }
  return out;
}

/** Where the sound starts and ends (in samples), or null when there is nothing but the room. */
export function findVoice(audio: Float32Array, rate: number): { from: number; to: number } | null {
  const loud = loudness(audio, rate);
  if (loud.length < 8) return null;
  const sorted = [...loud].sort((a, b) => a - b);
  const room = sorted[Math.floor(sorted.length * 0.1)];
  const top = sorted[sorted.length - 1];
  if (top < 0.004 || top < room * 3) return null;
  // (soft ends, the "s" of "es", are far below the loudest part: the limit stays close to the room's own noise)
  const limit = Math.min(Math.max(room * 2.2, top * 0.03), top * 0.25);
  const runs: Array<{ a: number; b: number; peak: number }> = [];
  for (let i = 0; i < loud.length; i++) {
    if (loud[i] < limit) continue;
    const last = runs[runs.length - 1];
    if (last && i - last.b <= 12) { last.b = i; last.peak = Math.max(last.peak, loud[i]); } // (the closure of a "t" or "k" inside a word)
    else runs.push({ a: i, b: i, peak: loud[i] });
  }
  // The voice is the run that holds the most sound. A short click away from it (a finger on the glass) is not part of it.
  const weight = (r: { a: number; b: number }) => { let n = 0; for (let i = r.a; i <= r.b; i++) n += loud[i]; return n; };
  const main = runs.reduce((x, y) => (weight(y) > weight(x) ? y : x));
  if (main.b - main.a < 3) return null;
  let { a, b } = main;
  for (const r of runs) {
    const gap = r.b < a ? a - r.b : r.a > b ? r.a - b : 0;
    if (r.b - r.a >= 6 && gap <= 35) { a = Math.min(a, r.a); b = Math.max(b, r.b); }
  }
  const size = Math.max(1, Math.round(rate * FRAME));
  return { from: Math.max(0, (a - 4) * size), to: Math.min(audio.length, (b + 8) * size) };
}

/** The clip itself, or null when nothing was said. */
export function cleanVoice(audio: Float32Array, rate: number): Float32Array | null {
  const at = findVoice(audio, rate);
  if (!at) return null;
  const out = audio.slice(at.from, at.to);
  let mean = 0;
  for (const v of out) mean += v;
  mean /= out.length || 1;
  let peak = 0;
  for (let i = 0; i < out.length; i++) { out[i] -= mean; peak = Math.max(peak, Math.abs(out[i])); }
  if (peak < 1e-4) return null;
  const gain = PEAK / peak;
  const fade = Math.min(Math.round(0.01 * rate), out.length >> 1);
  for (let i = 0; i < out.length; i++) out[i] *= gain * Math.min(1, (i + 1) / fade, (out.length - i) / fade);
  return out;
}

/** One channel, 16 bits. */
export function toWav(audio: Float32Array, rate: number): ArrayBuffer {
  const buf = new ArrayBuffer(44 + audio.length * 2);
  const v = new DataView(buf);
  const text = (at: number, s: string) => { for (let i = 0; i < s.length; i++) v.setUint8(at + i, s.charCodeAt(i)); };
  text(0, 'RIFF'); v.setUint32(4, 36 + audio.length * 2, true); text(8, 'WAVEfmt ');
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
  text(36, 'data'); v.setUint32(40, audio.length * 2, true);
  for (let i = 0; i < audio.length; i++) v.setInt16(44 + i * 2, Math.round(Math.max(-1, Math.min(1, audio[i])) * 32767), true);
  return buf;
}

/** How long a WAV of our own lasts, in ms; 0 when it is not one (a file from somewhere else is not trusted to be what its name says). */
export function wavMs(wav: ArrayBuffer): number {
  if (wav.byteLength < 46) return 0;
  const v = new DataView(wav);
  const is = (at: number, s: string) => [...s].every((c, i) => v.getUint8(at + i) === c.charCodeAt(0));
  if (!is(0, 'RIFF') || !is(8, 'WAVEfmt ') || !is(36, 'data') || v.getUint16(20, true) !== 1) return 0;
  const perSecond = v.getUint32(28, true);
  return perSecond ? Math.round((1000 * Math.min(v.getUint32(40, true), wav.byteLength - 44)) / perSecond) : 0;
}
