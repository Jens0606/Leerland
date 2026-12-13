// The small, always-loaded side of the 3D animals: decides whether to use them (WebGL is looked for once, the 3D code is only
// fetched when the first animal wants a picture), picks the frame of the cycle for a pose and hands back a finished picture.
import type { Look } from './params';
import type { OldBox, Pic3 } from './provider';

type Mod = typeof import('./provider');
let mod: Mod | null = null;
let state: 'idle' | 'loading' | 'ready' | 'off' = 'idle';
let forcedOff = false;

/** Turn the 3D animals off (tests and the light graphics level use this). */
export const set3dOff = (off: boolean): void => { forcedOff = off; };

function load(): void {
  state = 'loading';
  import('./provider').then((m) => {
    if (!m.available()) { state = 'off'; return; }
    mod = m;
    state = 'ready';
  }).catch(() => { state = 'off'; });
}

export interface Shown { pic: Pic3; alpha: number }
export const FADE_MS = 280;

const mod1 = (x: number, m: number): number => ((x % m) + m) % m;

/** Frame number and time inside the cycle for a pose at time t. Walk: 12 frames of one cycle of steps; idle: still, a blink, now and then a look round; eat: 6; sleep: 1. */
export function frameOf(pose: 'idle' | 'walk' | 'eat' | 'sleep', t: number, id: number, size: number): { fi: number; tq: number } {
  if (pose === 'walk') {
    const L = [19, 28, 39, 54][Math.max(0, Math.min(3, size - 1))];
    const per = (Math.PI * 2) / ((9 + (5.5 - 9) * Math.max(0, Math.min(1, L / 54))) * 0.9);
    // small animals take fewer frames of the cycle (their steps are only a few pixels): fewer pictures to render and keep
    const nf = size <= 2 ? 8 : 12;
    const f = Math.floor(mod1(t / per, 1) * nf) % nf;
    return { fi: f, tq: (f * per) / nf };
  }
  if (pose === 'eat') {
    const f = Math.floor(mod1(t / 1.8, 1) * 6) % 6;
    return { fi: f, tq: (f * 1.8) / 6 };
  }
  if (pose === 'sleep') return { fi: 0, tq: 0 };
  // idle: a 14 second round. Seconds 5 to 7 turn the head (6 pictures), a short blink at second 11.
  const u = mod1(t + id * 1.7, 14);
  if (u >= 5 && u < 7) { const k = Math.floor((u - 5) * 3); return { fi: 1 + k, tq: (k + 0.5) / 6 * 2 }; }
  if (u >= 11 && u < 11.18) return { fi: 7, tq: -1 };
  return { fi: 0, tq: 0 };
}

/** The 3D picture of an animal to draw now (with how opaque it is, for the cross-fade from the 2D art), or null while it is not ready or not possible. */
/** Shapes that are drawn in a tank's water by the 3D art (the others keep the 2D art there). */
const UNDER3D = new Set(['fish', 'shark', 'dolphin', 'whale', 'ray', 'manatee', 'seal', 'jelly', 'octopus', 'seahorse', 'starfish', 'marine-reptile', 'turtle']);

export function animal3d(sp: Look, pose: 'idle' | 'walk' | 'eat' | 'sleep', t: number, id: number, res: number, under: boolean, old: OldBox | null, flip = false): Shown | null {
  if (forcedOff || state === 'off') return null;
  if (under && !UNDER3D.has(sp.shape)) return null;
  if (state === 'idle') { load(); return null; }
  if (state === 'loading' || !mod) return null;
  const { fi, tq } = frameOf(pose, t, id, sp.size);
  const pic = mod.lookup(sp, pose, fi, tq, res, under, old, flip);
  if (!pic) return null;
  const a = Math.min(1, (performance.now() - pic.shownAt) / FADE_MS);
  return { pic, alpha: a };
}

/** Whether the 3D animals are in use (for tests and the settings text). */
export const status = (): string => (forcedOff ? 'off' : state);
export const info = (): { pics: number; mb: number; queued: number } | null => (mod ? mod.info() : null);
export const perf = (): { renders: number; ms: number; maxMs: number; evicted: number; failed: number } | null => (mod ? { ...mod.stats } : null);

// a peek for the browser tests and for looking at the cost
if (typeof window !== 'undefined') (window as unknown as { __zoo3d: () => unknown }).__zoo3d = () => ({ status: status(), info: info(), perf: perf() });
