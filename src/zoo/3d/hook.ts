// The small, always-loaded side of the 3D animals: decides whether to use them (WebGL is looked for once, the 3D code is only
// fetched when the first animal wants a picture), picks the frame of the cycle for a pose and hands back a finished picture.
import type { Look } from './params';
import type { OldBox, Pic3 } from './provider';
import { hasMesh } from './meshmodels';

type Mod = typeof import('./provider');
let mod: Mod | null = null;
let state: 'idle' | 'loading' | 'ready' | 'off' = 'idle';
let forcedOff = false;

/** Turn the 3D animals off (tests and the light graphics level use this). */
export const set3dOff = (off: boolean): void => { forcedOff = off; };

const STORE = 'leerland-zoo-3d';
let wanted = true;
try { if (typeof localStorage !== 'undefined' && localStorage.getItem(STORE) === 'off') wanted = false; } catch { /* no storage */ }
/** The child's choice (the tick box in the zoo): animals in 3D (the default) or as flat pictures. Kept on the device. */
export const use3d = (): boolean => wanted;
export function setUse3d(on: boolean): void {
  wanted = on;
  try { localStorage.setItem(STORE, on ? 'on' : 'off'); } catch { /* no storage */ }
  // (every animal starts again from the 2D art if the 3D pictures are switched on later)
  est.clear();
  seen.clear();
}

/** Animals (by kind) whose whole first set is ready: from then on they never go back to the 2D art, whatever the cache does. */
const est = new Set<string>();
/** Animals (by id) that have been drawn in 3D at least once, and what it looked like when one was not (for the browser test). */
const seen = new Set<number>();
let epochSeen = 0;
export const flips: { n: number; shown3d: number; first: Array<{ id: number; sp: string; pose: string }> } = { n: 0, shown3d: 0, first: [] };

function load(): void {
  state = 'loading';
  import('./provider').then((m) => {
    if (!m.available()) { state = 'off'; return; }
    mod = m;
    state = 'ready';
  }).catch(() => { state = 'off'; });
}

const thumbs = new Map<string, HTMLCanvasElement | null>();
/** Pictures waiting to be drawn once their thumbnail is ready (a card or the book opened before it was). */
const waiting = new Map<string, Set<() => void>>();
/** Species (not made of a real model) whose thumbnail is wanted, the newest first: one is drawn at a time, between frames. */
const thumbQueue: Look[] = [];
let thumbBusy = false;

function pumpThumbs(): void {
  if (thumbBusy || !thumbQueue.length) return;
  thumbBusy = true;
  // one picture at a time, a few times a second, and never while the animals on the map still wait for their own pictures
  setTimeout(() => {
    import('./provider').then((m) => {
      if (m.info().queued > 0 && thumbWaits++ < 40) { thumbBusy = false; pumpThumbs(); return; }
      thumbWaits = 0;
      const sp = thumbQueue.pop() as Look;
      try { if (m.available()) { const t = m.renderThumb(sp); if (t) thumbs.set(sp.id, t.c); } } catch { /* the flat art stays */ }
      const cbs = waiting.get(sp.id);
      if (cbs) { waiting.delete(sp.id); for (const f of cbs) { try { f(); } catch { /* a closed card */ } } }
      thumbBusy = false;
      pumpThumbs();
    }).catch(() => { thumbBusy = false; });
  }, 300);
}
let thumbWaits = 0;

/**
 * The picture of a species for the little pictures of menus and cards (drawAnimalPicture): the animal in 3D once it is ready, else null
 * (the flat art is drawn then, and `again` is called when the 3D picture arrives, so that the card can draw itself again).
 * A species with a real 3D model is fetched; the others are drawn from their shapes, one at a time, between frames.
 */
export function thumb3d(sp: Look, again?: () => void): HTMLCanvasElement | null {
  if (forcedOff || !wanted) return null;
  const hit = thumbs.get(sp.id);
  if (hit !== undefined) {
    if (hit === null && again) { let w = waiting.get(sp.id); if (!w) waiting.set(sp.id, (w = new Set())); w.add(again); }
    return hit;
  }
  if (again) { let w = waiting.get(sp.id); if (!w) waiting.set(sp.id, (w = new Set())); w.add(again); }
  thumbs.set(sp.id, null);
  if (hasMesh(sp.id)) {
    import('./provider').then(async (m) => {
      const t = await m.meshThumb(sp);
      if (t) thumbs.set(sp.id, t.c);
      const cbs = waiting.get(sp.id);
      if (cbs) { waiting.delete(sp.id); for (const f of cbs) { try { f(); } catch { /* a closed card */ } } }
    }).catch(() => { /* the flat art stays */ });
  } else { thumbQueue.push(sp); pumpThumbs(); }
  return null;
}

export interface Shown { pic: Pic3; alpha: number }
/** How many pictures of the walk a kind of animal has (see frameOf). */
const walkFrames = (size: number): number => (size <= 2 ? 8 : 12);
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
  if (forcedOff || !wanted || state === 'off') return null;
  if (under && !UNDER3D.has(sp.shape)) return null;
  if (state === 'idle') { load(); return null; }
  if (state === 'loading' || !mod) return null;
  // a species with a real 3D model (meshmodels.ts) keeps showing the flat art until the model's file is loaded (no flicker between two 3D looks)
  if (!under && mod.meshStatus(sp.id) === 'loading') return null;
  if (mod.epoch !== epochSeen) { epochSeen = mod.epoch; est.clear(); }
  const { fi, tq } = frameOf(pose, t, id, sp.size);
  const k = `${sp.id}${under ? 'u' : ''}`;
  let fade = 1;
  if (!est.has(k)) {
    // the first time: nothing is shown in 3D until the standing picture and a whole cycle of the walk (in the direction it faces) are rendered,
    // so that the animal does not flicker back to the flat art when the next step is not ready
    const nf = walkFrames(sp.size);
    const per = (Math.PI * 2) / ((9 + (5.5 - 9) * Math.max(0, Math.min(1, [19, 28, 39, 54][Math.max(0, Math.min(3, sp.size - 1))] / 54))) * 0.9);
    if (!mod.ensureSet(sp, under, flip, res, old, nf, (f) => (f * per) / nf)) { if (seen.has(id)) noteFlip(id, sp.id, pose); return null; }
    est.add(k);
    firstAt.set(k, performance.now());
  }
  let pic = mod.lookup(sp, pose, fi, tq, res, under, old, flip);
  if (!pic) pic = mod.nearest(sp, pose, fi, pose === 'walk' ? walkFrames(sp.size) : 0, res, under, flip);
  if (!pic) { if (seen.has(id)) noteFlip(id, sp.id, pose); est.delete(k); return null; }
  // a short cross-fade from the flat art only for an animal that was not in 3D before (and only just after its kind became ready)
  if (!seen.has(id)) {
    const since = performance.now() - (firstAt.get(k) ?? 0);
    fade = since < FADE_MS ? Math.min(1, (performance.now() - pic.shownAt) / FADE_MS) : 1;
    if (fade >= 1) { seen.add(id); flips.shown3d++; }
  }
  return { pic, alpha: fade };
}
const firstAt = new Map<string, number>();
function noteFlip(id: number, sp: string, pose: string): void {
  flips.n++;
  if (flips.first.length < 20) flips.first.push({ id, sp, pose });
}

/** Whether the 3D animals are in use (for tests and the settings text). */
export const status = (): string => (forcedOff ? 'off' : state);
export const info = (): { pics: number; mb: number; queued: number } | null => (mod ? mod.info() : null);
export const perf = (): { renders: number; ms: number; maxMs: number; evicted: number; failed: number; mesh: number; meshMs: number } | null => (mod ? { ...mod.stats } : null);

// a peek for the browser tests and for looking at the cost
if (typeof window !== 'undefined') (window as unknown as { __zoo3d: () => unknown }).__zoo3d = () => ({ status: status(), info: info(), perf: perf(), flips: { ...flips, first: [...flips.first] }, use3d: wanted, thumbs: [...thumbs.values()].filter(Boolean).length, meshes: mod ? mod.meshStates() : null });
