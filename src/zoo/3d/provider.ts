// The 3D sprite factory (loaded on demand): renders an animal in a pose at a moment of its cycle once, keeps the picture in
// a cache under a memory budget, and renders a few new ones a frame at most (the 2D art stands in until a picture is ready).
import { type Look, paramsFor, sceneFor } from './params';
import type { Pose, PoseName } from './build';
import { bounds, screenRect, type Scene } from './model';
import { Renderer } from './renderer';

export interface Pic3 { c: HTMLCanvasElement; ox: number; oy: number; w: number; h: number; shownAt: number }
export interface OldBox { x0: number; y0: number; x1: number; y1: number }

interface Job { key: string; sp: Look; pose: PoseName; tq: number; res: number; under: boolean; fit: Fit; wanted: number; flip: boolean }
interface Fit { k: number; dy: number }

let renderer: Renderer | null | undefined;
const cache = new Map<string, { pic: Pic3; bytes: number }>();
const queue = new Map<string, Job>();
const fits = new Map<string, Fit>();
let bytes = 0;
let frameNo = 0;
let scheduled = false;
/** Memory budget for all the finished pictures (bytes of pixels). */
export const BUDGET = 150 * 1024 * 1024;
export const stats = { renders: 0, ms: 0, maxMs: 0, evicted: 0, failed: 0 };
/** Highest resolution allowed; lowered when the cache thrashes. */
let resCap = 4;

/** Whether the 3D renderer can run here (decided once). */
export function available(): boolean {
  if (renderer === undefined) renderer = Renderer.create();
  return !!renderer && !renderer.lost;
}

const scaled = (sc: Scene, k: number): Scene => {
  if (k === 1) return sc;
  const m = (v: [number, number, number]): [number, number, number] => [v[0] * k, v[1] * k, v[2] * k];
  return { ...sc, prims: sc.prims.map((p) => ({ ...p, a: m(p.a), b: m(p.b), ra: p.ra * k, rb: p.rb * k, k: p.k * k })) };
};

const stand: Pose = { name: 'idle', t: 0, under: false, seed: 0 };
/** How much to scale the model so that it takes up about as much of the picture as the 2D art of the species does, and (for swimmers) how far to move it so that the middles line up. */
function fitOf(sp: Look, under: boolean, old: OldBox | null): Fit {
  const k = `${sp.id}${under ? 'u' : ''}`;
  const hit = fits.get(k);
  if (hit) return hit;
  let f: Fit = { k: 1, dy: 0 };
  if (old) {
    const bb = bounds(sceneFor(sp, { ...stand, under }).prims, 0);
    const r = screenRect(bb, camera0);
    const rw = Math.max(1, r.x1 - r.x0), rh = Math.max(1, r.y1 - r.y0);
    const ow = Math.max(1, old.x1 - old.x0), oh = Math.max(1, old.y1 - old.y0);
    const kk = Math.max(0.75, Math.min(1.5, Math.sqrt((ow * oh) / (rw * rh))));
    const dy = paramsFor(sp).swims ? (old.y0 + old.y1) / 2 - ((r.y0 + r.y1) / 2) * kk : 0;
    f = { k: kk, dy };
  }
  fits.set(k, f);
  return f;
}
import { camera } from './model';
const camera0 = camera();

/** The picture for this key if it is ready (and marks it as used), else queues it and says null. */
export function lookup(sp: Look, pose: PoseName, fi: number, tq: number, res: number, under: boolean, old: OldBox | null, flip = false): Pic3 | null {
  if (!available()) return null;
  const rs = Math.min(res, resCap);
  const key = `${sp.id}${under ? 'u' : ''}${flip ? 'f' : ''}:${pose}:${fi}:${rs}`;
  const hit = cache.get(key);
  if (hit) {
    cache.delete(key);
    cache.set(key, hit);
    if (!hit.pic.shownAt) hit.pic.shownAt = performance.now();
    return hit.pic;
  }
  const q = queue.get(key);
  if (q) q.wanted = frameNo;
  else queue.set(key, { key, sp, pose, tq, res: rs, under, fit: fitOf(sp, under, old), wanted: frameNo, flip });
  kick();
  return null;
}

function kick(): void {
  if (scheduled || typeof requestAnimationFrame === 'undefined') return;
  scheduled = true;
  requestAnimationFrame(pump);
}

/** Renders the waiting pictures, newest wanted first, for at most a few milliseconds (but always at least one). */
function pump(): void {
  scheduled = false;
  frameNo++;
  const t0 = performance.now();
  let n = 0;
  while (queue.size && renderer) {
    // the most recently wanted job first; jobs nobody has asked for lately are dropped
    let best: Job | null = null;
    for (const j of queue.values()) {
      if (frameNo - j.wanted > 90) { queue.delete(j.key); continue; }
      if (!best || j.wanted > best.wanted) best = j;
    }
    if (!best) break;
    queue.delete(best.key);
    renderJob(best);
    n++;
    if (performance.now() - t0 > BUDGET_MS || n >= 3) break;
  }
  if (queue.size) kick();
}
const BUDGET_MS = 7;
const SLOW_MS = 120;
let slow = 0;

function renderJob(j: Job): void {
  const r = renderer;
  if (!r || r.lost) return;
  const t0 = performance.now();
  try {
    const scene = scaled({ ...sceneFor(j.sp, { name: j.pose, t: j.tq, under: j.under, seed: 0.3 }), flip: j.flip }, j.fit.k);
    const out = r.render(scene, j.res);
    if (!out) { stats.failed++; return; }
    const b = out.c.width * out.c.height * 4;
    cache.set(j.key, { pic: { c: out.c, ox: out.ox, oy: out.oy - j.fit.dy, w: out.w, h: out.h, shownAt: 0 }, bytes: b });
    bytes += b;
    while (bytes > BUDGET && cache.size > 1) {
      const k = cache.keys().next().value as string;
      const e = cache.get(k);
      cache.delete(k);
      if (e) { bytes -= e.bytes; e.pic.c.width = 1; e.pic.c.height = 1; }
      stats.evicted++;
      // thrashing: fewer pixels a picture from now on
      if (stats.evicted % 200 === 199 && resCap > 2) resCap -= 0.5;
    }
  } catch {
    stats.failed++;
  }
  const dt = performance.now() - t0;
  // quality tier: a device that needs long for a picture gets fewer pixels a picture (and a shorter wait for everything else)
  slow = dt > SLOW_MS ? slow + 1 : Math.max(0, slow - 1);
  if (slow >= 4 && resCap > 3) { resCap -= 0.5; slow = 0; }
  stats.renders++;
  stats.ms += dt;
  stats.maxMs = Math.max(stats.maxMs, dt);
}

/** Renders a picture right now (tests and the book): not cached. */
export function renderNow(sp: Look, pose: PoseName, tq: number, res: number, under = false, old: OldBox | null = null): Pic3 | null {
  if (!available() || !renderer) return null;
  const fit = fitOf(sp, under, old);
  const scene = scaled(sceneFor(sp, { name: pose, t: tq, under, seed: 0.3 }), fit.k);
  const out = renderer.render(scene, res);
  return out ? { c: out.c, ox: out.ox, oy: out.oy - fit.dy, w: out.w, h: out.h, shownAt: 0 } : null;
}

export function clear(): void {
  for (const e of cache.values()) { e.pic.c.width = 1; e.pic.c.height = 1; }
  cache.clear();
  queue.clear();
  bytes = 0;
}

export const info = (): { pics: number; mb: number; queued: number } => ({ pics: cache.size, mb: Math.round(bytes / 1048576), queued: queue.size });
