// Records one short sound with the microphone, and stops by itself when the voice has stopped. The microphone is on
// only while a sound is being recorded.
import { audio } from '../audio';
import { OWN_RATE, cleanVoice, toWav } from './own-audio';

/** Nothing is recorded for longer than this. */
const LONGEST = 5000;
/** The first moment holds the tap of the finger; the screen says "now" after it. */
const SETTLE = 350;
/** So long must it be quiet after the voice before the recording stops by itself. */
const QUIET = 750;

export type RecordProblem = 'denied' | 'none' | 'busy' | 'quiet' | 'failed';
export type RecordResult = { ok: true; wav: ArrayBuffer } | { ok: false; why: RecordProblem | 'stopped' };

export interface Recording {
  /** the parent says it is done */
  stop(): void;
  /** throw it away */
  cancel(): void;
  result: Promise<RecordResult>;
}

export const canRecord = (): boolean => typeof MediaRecorder !== 'undefined' && Boolean(navigator.mediaDevices?.getUserMedia);

function problem(e: unknown): RecordProblem {
  const name = (e as { name?: string } | null)?.name ?? '';
  if (name === 'NotAllowedError' || name === 'SecurityError') return 'denied';
  if (name === 'NotFoundError' || name === 'OverconstrainedError') return 'none';
  if (name === 'NotReadableError' || name === 'AbortError') return 'busy';
  return 'failed';
}

export function record(on: { ready: () => void; level: (l: number) => void }): Recording {
  let finish: (keep: boolean) => void = () => undefined;
  let early: boolean | null = null; // (asked to stop before the microphone was open)
  const result = (async (): Promise<RecordResult> => {
    let stream: MediaStream | null = null;
    try {
      // (cleaning by the browser is off: it takes a held "mmm" or "sss" for noise and wipes it out)
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      if (early !== null) return { ok: false, why: 'stopped' };
      const ctx = audio();
      if (!ctx) return { ok: false, why: 'failed' };
      if (ctx.state === 'suspended') await ctx.resume();
      const { blob, keep, settled } = await capture(ctx, stream, on, (f) => { finish = f; });
      if (!keep) return { ok: false, why: 'stopped' };
      stream.getTracks().forEach((t) => t.stop());
      const wav = await toClip(ctx, blob, settled);
      return wav ? { ok: true, wav } : { ok: false, why: 'quiet' };
    } catch (e) {
      return { ok: false, why: problem(e) };
    } finally {
      stream?.getTracks().forEach((t) => t.stop());
    }
  })();
  const end = (keep: boolean) => { early ??= keep; finish(keep); };
  return { stop: () => end(true), cancel: () => end(false), result };
}

function capture(ctx: AudioContext, stream: MediaStream, on: { ready: () => void; level: (l: number) => void }, control: (f: (keep: boolean) => void) => void): Promise<{ blob: Blob; keep: boolean; settled: number }> {
  return new Promise((resolve, reject) => {
    const rec = new MediaRecorder(stream, { audioBitsPerSecond: 128_000 });
    const parts: Blob[] = [];
    const source = ctx.createMediaStreamSource(stream);
    const meter = ctx.createAnalyser();
    meter.fftSize = 1024;
    source.connect(meter);
    const wave = new Float32Array(meter.fftSize);
    const started = performance.now();
    let settled = 0;
    let room = Infinity;
    let top = 0;
    let lastVoice = 0;
    let keep = true;
    const look = setInterval(() => {
      const t = performance.now() - started;
      meter.getFloatTimeDomainData(wave);
      const l = Math.sqrt(wave.reduce((n, v) => n + v * v, 0) / wave.length);
      if (t < SETTLE) return;
      if (!settled) { settled = t; on.ready(); }
      on.level(Math.min(1, l * 6));
      room = Math.min(room, l);
      top = Math.max(top, l);
      if (l > Math.max(room * 3, 0.006, top * 0.08)) lastVoice = t;
      if (lastVoice ? t - lastVoice > QUIET : false) stop(true);
      if (t > LONGEST) stop(true);
    }, 40);
    const stop = (k: boolean) => {
      if (rec.state === 'inactive') return;
      keep = k;
      clearInterval(look);
      source.disconnect();
      rec.stop();
    };
    control(stop);
    rec.ondataavailable = (e) => { if (e.data.size) parts.push(e.data); };
    rec.onstop = () => { clearInterval(look); resolve({ blob: new Blob(parts, { type: rec.mimeType }), keep, settled }); };
    rec.onerror = () => { clearInterval(look); source.disconnect(); reject(new Error('recorder')); };
    // (another app took the microphone, or the tablet went to sleep)
    stream.getAudioTracks()[0]?.addEventListener('ended', () => stop(keep));
    rec.start();
  });
}

async function toClip(ctx: AudioContext, blob: Blob, settled: number): Promise<ArrayBuffer | null> {
  const heard = await ctx.decodeAudioData(await blob.arrayBuffer());
  const from = Math.min(Math.max(0, settled - 150) / 1000, heard.duration / 2);
  const length = Math.ceil((heard.duration - from) * OWN_RATE);
  if (length < OWN_RATE / 20) return null;
  // one channel at the rate of the built-in voice, without the rumble below any voice
  const off = new OfflineAudioContext(1, length, OWN_RATE);
  const src = off.createBufferSource();
  src.buffer = heard;
  const low = off.createBiquadFilter();
  low.type = 'highpass';
  low.frequency.value = 70;
  src.connect(low).connect(off.destination);
  src.start(0, from);
  const clean = cleanVoice((await off.startRendering()).getChannelData(0), OWN_RATE);
  return clean && toWav(clean, OWN_RATE);
}
