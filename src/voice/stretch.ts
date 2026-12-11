// Changes how long a recording lasts without changing its pitch (WSOLA:
// waveform-similarity overlap-add). Web Audio's playbackRate would make the
// voice high or low, so a clip is stretched once, here, and the stretched
// copy is played at normal rate.

/**
 * Stretches one channel. `speed` above 1 is faster (shorter), below 1 slower.
 * The result is about `input.length / speed` samples long.
 */
export function stretchChannel(input: Float32Array, speed: number, sampleRate: number): Float32Array {
  if (speed === 1 || input.length < 64) return input;
  const win = Math.max(64, Math.round(sampleRate * 0.03)); // 30 ms windows
  const half = win >> 1; // output hop (50 % overlap)
  const tol = Math.max(8, Math.round(sampleRate * 0.01)); // look up to 10 ms either way
  const outLen = Math.max(1, Math.round(input.length / speed));
  const out = new Float32Array(outLen + win);
  const norm = new Float32Array(outLen + win);
  const hann = new Float32Array(win);
  for (let i = 0; i < win; i++) hann[i] = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / win);
  // where the next window would start in the input if nothing were adjusted
  const hopIn = half * speed;
  // the natural continuation of the previously chosen window
  let prev = 0;
  const step = 2; // correlate on every second sample: half the work, the same choice
  for (let o = 0, n = 0; o < outLen; o += half, n++) {
    const ideal = Math.round(n * hopIn);
    let at = ideal;
    if (n > 0) {
      // the input that would follow the previous window naturally
      const want = prev + half;
      let bestScore = -Infinity;
      const lo = Math.max(0, ideal - tol);
      const hi = Math.min(input.length - win, ideal + tol);
      for (let c = lo; c <= hi; c += 1) {
        let s = 0;
        for (let i = 0; i < win; i += step) {
          const a = want + i;
          if (a >= input.length) break;
          s += input[a] * input[c + i];
        }
        if (s > bestScore) {
          bestScore = s;
          at = c;
        }
      }
      if (hi < lo) at = Math.max(0, Math.min(input.length - win, ideal));
    }
    prev = at;
    for (let i = 0; i < win; i++) {
      const v = at + i < input.length ? input[at + i] : 0;
      out[o + i] += v * hann[i];
      norm[o + i] += hann[i];
    }
  }
  const res = new Float32Array(outLen);
  for (let i = 0; i < outLen; i++) res[i] = norm[i] > 1e-3 ? out[i] / norm[i] : out[i];
  return res;
}

/** Stretches every channel of a clip (the voice clips are mono; each channel is done on its own). */
export function stretchChannels(channels: Float32Array[], speed: number, sampleRate: number): Float32Array[] {
  return channels.map((c) => stretchChannel(c, speed, sampleRate));
}
