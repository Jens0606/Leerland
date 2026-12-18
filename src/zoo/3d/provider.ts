// The 3D sprite factory (loaded on demand): renders an animal in a pose at a moment of its cycle once, keeps the picture in
// a cache under a memory budget, and renders a few new ones a frame at most (the 2D art stands in until a picture is ready).
import { type Look, paramsFor, sceneFor } from './params';
import type { Pose, PoseName } from './build';
import { bounds, screenRect, type Scene } from './model';
import { Renderer } from './renderer';
import { type MeshAsset, MeshRenderer, assetOf, loadMesh, loadState, optsOf } from './mesh';
import { MESH_MODELS, NEUTRAL, hasMesh, meshPose } from './meshmodels';

export interface Pic3 { c: HTMLCanvasElement; ox: number; oy: number; w: number; h: number; shownAt: number }
export interface OldBox { x0: number; y0: number; x1: number; y1: number }

interface Job { key: string; sp: Look; pose: PoseName; tq: number; res: number; under: boolean; fit: Fit; wanted: number; flip: boolean }
interface Fit { k: number; dy: number }

let renderer: Renderer | null | undefined;
interface Entry { pic: Pic3; bytes: number; /** when it was last asked for (ms): what is on the screen is not given up */ used: number; /** never given up (the standing picture of an animal: the last thing to fall back on) */ keep: boolean }
const cache = new Map<string, Entry>();
/** The keys in the cache of each animal (and water or land), for finding the nearest picture when the right one is not there yet. */
const index = new Map<string, Set<string>>();
const kept = new Set<string>();
/** Pictures asked for in the last few seconds are not evicted (unless there is nothing else to evict). */
const PROTECT_MS = 5000;
/** Goes up when the cache is emptied (what the hook knows about it is then out of date). */
export let epoch = 0;
const queue = new Map<string, Job>();
const fits = new Map<string, Fit>();
let bytes = 0;
let frameNo = 0;
let scheduled = false;
/** Memory budget for all the finished pictures (bytes of pixels). */
export const BUDGET = 150 * 1024 * 1024;
export const stats = { renders: 0, ms: 0, maxMs: 0, evicted: 0, failed: 0, mesh: 0, meshMs: 0 };
/** Highest resolution allowed; lowered when the cache thrashes. */
let resCap = 4;

/** Whether the 3D renderer can run here (decided once). */
export function available(): boolean {
  if (renderer === undefined) renderer = Renderer.create();
  return !!renderer && !renderer.lost;
}

// ---------- real 3D models (GLB, see meshmodels.ts): drawn into the same pictures, kept in the same cache ----------
let meshR: MeshRenderer | null | undefined;
const units = new Map<string, number>();

/** 'none': the species has no model (the shapes draw it); 'loading' (the model's file is being fetched; the 2D art stands in); 'ready'; 'failed' (the shapes draw it). Starts the fetch the first time it is asked. */
export function meshStatus(id: string): 'none' | 'loading' | 'ready' | 'failed' {
  if (!hasMesh(id)) return 'none';
  if (meshR === undefined) meshR = MeshRenderer.create();
  if (!meshR || meshR.lost) return 'failed';
  const st = loadState.get(id);
  if (st === 'ready') return 'ready';
  if (st === 'failed') return 'failed';
  if (!st) loadMesh(id, MESH_MODELS[id].url).catch(() => { /* the state says failed */ });
  return 'loading';
}

/** Picture units a unit of the file so that the model is about as big on the screen as the shapes' animal of the species would be. */
function unitOf(sp: Look, a: MeshAsset, fit: Fit, store = true): number {
  const hit = units.get(sp.id);
  if (hit !== undefined) return hit;
  const m = MESH_MODELS[sp.id];
  const bb = bounds(sceneFor(sp, stand).prims, 0);
  const r = screenRect(bb, camera0);
  const ref = Math.max(1, (r.x1 - r.x0) * (r.y1 - r.y0)) * fit.k * fit.k;
  const mr = meshR!.frame(a, NEUTRAL, optsOf(m, 1, 1, false)).rect;
  const u = Math.sqrt(ref / Math.max(1e-6, (mr.x1 - mr.x0) * (mr.y1 - mr.y0))) * m.scale;
  if (store) units.set(sp.id, u);
  return u;
}

/** A big standing picture of a model for the little pictures of menus and cards (loads the model if need be); null when it cannot. */
export async function meshThumb(sp: Look): Promise<{ c: HTMLCanvasElement } | null> {
  if (!hasMesh(sp.id) || !available()) return null;
  if (meshR === undefined) meshR = MeshRenderer.create();
  if (!meshR || meshR.lost) return null;
  const a = assetOf(sp.id) ?? (await loadMesh(sp.id, MESH_MODELS[sp.id].url).catch(() => null));
  if (!a || meshR.lost) return null;
  const m = MESH_MODELS[sp.id];
  const out = meshR.render(a, NEUTRAL, optsOf(m, unitOf(sp, a, { k: 1, dy: 0 }, false), 3, false));
  return out ? { c: out.c } : null;
}

/** A standing picture of any species made of shapes, for the little pictures of menus, cards and the book (one picture, not cached here). */
export function renderThumb(sp: Look): { c: HTMLCanvasElement } | null {
  if (!available() || !renderer) return null;
  const out = renderer.render(sceneFor(sp, { name: 'idle', t: 0, under: false, seed: 0.3 }), [8, 6, 4.5, 3.5][Math.max(0, Math.min(3, sp.size - 1))]);
  if (!out) return null;
  // cut away the empty edge, so that the animal fills its card
  try {
    const g = out.c.getContext('2d');
    if (g) {
      const { width: W, height: H } = out.c;
      const d = g.getImageData(0, 0, W, H).data;
      let x0 = W, y0 = H, x1 = -1, y1 = -1;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (d[(y * W + x) * 4 + 3] > 12) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      if (x1 > x0 && y1 > y0) {
        const pad = 2, cw = x1 - x0 + 1 + pad * 2, ch = y1 - y0 + 1 + pad * 2;
        const c2 = document.createElement('canvas');
        c2.width = cw; c2.height = ch;
        c2.getContext('2d')?.drawImage(out.c, x0 - pad, y0 - pad, cw, ch, 0, 0, cw, ch);
        return { c: c2 };
      }
    }
  } catch { /* the whole picture then */ }
  return { c: out.c };
}

function meshRender(sp: Look, pose: PoseName, tq: number, res: number, flip: boolean, fit: Fit): { c: HTMLCanvasElement; ox: number; oy: number; w: number; h: number } | null {
  const a = assetOf(sp.id);
  if (!a || !meshR) return null;
  const m = MESH_MODELS[sp.id];
  const t0 = performance.now();
  const out = meshR.render(a, meshPose(pose, tq, sp.size, m), optsOf(m, unitOf(sp, a, fit), res, flip));
  stats.mesh++;
  stats.meshMs += performance.now() - t0;
  return out;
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
const keyOf = (sp: Look, pose: PoseName, fi: number, rs: number, under: boolean, flip: boolean): string => `${sp.id}${under ? 'u' : ''}${flip ? 'f' : ''}:${pose}:${fi}:${rs}`;
const spKey = (sp: Look, under: boolean): string => `${sp.id}${under ? 'u' : ''}`;

export function lookup(sp: Look, pose: PoseName, fi: number, tq: number, res: number, under: boolean, old: OldBox | null, flip = false): Pic3 | null {
  if (!available()) return null;
  const rs = Math.min(res, resCap);
  const key = keyOf(sp, pose, fi, rs, under, flip);
  const hit = cache.get(key);
  if (hit) {
    cache.delete(key);
    cache.set(key, hit);
    hit.used = performance.now();
    if (!hit.pic.shownAt) hit.pic.shownAt = hit.used;
    return hit.pic;
  }
  const q = queue.get(key);
  if (q) q.wanted = frameNo;
  else queue.set(key, { key, sp, pose, tq, res: rs, under, fit: fitOf(sp, under, old), wanted: frameNo, flip });
  kick();
  return null;
}

/**
 * The picture of the same animal that is nearest to the one wanted, for the moments when the right one is not rendered yet (a new
 * frame of the walk, another size after a zoom, the other direction): the same frame at another size, then the nearest frame of the
 * same pose, then the standing picture, then anything of it, and last the other direction. Null only when it has no picture at all.
 */
export function nearest(sp: Look, pose: PoseName, fi: number, nf: number, res: number, under: boolean, flip: boolean): Pic3 | null {
  const keys = index.get(spKey(sp, under));
  if (!keys || !keys.size) return null;
  let best: Entry | null = null;
  let bestScore = Infinity;
  for (const k of keys) {
    const e = cache.get(k);
    if (!e) continue;
    const [name, kf, kp, kfi, kres] = (() => { const c = k.indexOf(':'); const head = k.slice(0, c); const rest = k.slice(c + 1).split(':'); return [head, head.endsWith('f'), rest[0], Number(rest[1]), Number(rest[2])] as const; })();
    void name;
    let score = 0;
    if (kf !== flip) score += 1000;
    if (kp !== pose) score += 100 + (kp === 'idle' && kfi === 0 ? 0 : 50);
    else {
      const d = Math.abs(kfi - fi);
      score += (nf > 0 ? Math.min(d, nf - d) : d) * 3;
    }
    score += Math.abs(kres - res) * 0.5;
    if (score < bestScore) { bestScore = score; best = e; }
  }
  if (!best) return null;
  best.used = performance.now();
  if (!best.pic.shownAt) best.pic.shownAt = best.used;
  return best.pic;
}

/**
 * Whether the whole set that an animal needs before it can be shown in 3D is rendered: the standing picture and one full cycle of the
 * walk, facing the way it faces now. The missing ones are asked for (this is called each frame until it is true). After that the
 * animal never goes back to the 2D art (see hook.ts), whatever else is missing, because `nearest` stands in.
 */
export function ensureSet(sp: Look, under: boolean, flip: boolean, res: number, old: OldBox | null, nf: number, tqOf: (fi: number) => number): boolean {
  if (!available()) return false;
  const rs = Math.min(res, resCap);
  let all = true;
  const need = (pose: PoseName, fi: number, tq: number): void => {
    const key = keyOf(sp, pose, fi, rs, under, flip);
    const hit = cache.get(key);
    if (hit) { hit.used = performance.now(); return; }
    all = false;
    const q = queue.get(key);
    if (q) q.wanted = frameNo;
    else queue.set(key, { key, sp, pose, tq, res: rs, under, fit: fitOf(sp, under, old), wanted: frameNo, flip });
  };
  need('idle', 0, 0);
  for (let f = 0; f < nf; f++) need('walk', f, tqOf(f));
  if (!all) kick();
  return all;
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
    const out = meshStatus(j.sp.id) === 'ready' && !j.under
      ? meshRender(j.sp, j.pose, j.tq, j.res, j.flip, j.fit)
      : r.render(scaled({ ...sceneFor(j.sp, { name: j.pose, t: j.tq, under: j.under, seed: 0.3 }), flip: j.flip }, j.fit.k), j.res);
    if (!out) { stats.failed++; return; }
    const b = out.c.width * out.c.height * 4;
    const now = performance.now();
    // the first standing picture of each animal and direction is kept for good (the last one to fall back on)
    const kk = `${spKey(j.sp, j.under)}${j.flip ? 'f' : ''}`;
    const keep = j.key.includes(':idle:0:') && !kept.has(kk);
    if (keep) kept.add(kk);
    cache.set(j.key, { pic: { c: out.c, ox: out.ox, oy: out.oy - j.fit.dy, w: out.w, h: out.h, shownAt: 0 }, bytes: b, used: now, keep });
    const sk = spKey(j.sp, j.under);
    let set = index.get(sk);
    if (!set) index.set(sk, (set = new Set()));
    set.add(j.key);
    bytes += b;
    while (bytes > BUDGET && cache.size > 1) {
      // the oldest picture that is not on the screen (or standing for its animal); only when everything is in use, the oldest of those
      let k: string | undefined;
      for (const [ck, ce] of cache) { if (!ce.keep && now - ce.used > PROTECT_MS) { k = ck; break; } }
      if (k === undefined) for (const [ck, ce] of cache) { if (!ce.keep && ck !== j.key) { k = ck; break; } }
      if (k === undefined) break;
      const e = cache.get(k);
      cache.delete(k);
      index.get(k.slice(0, k.indexOf(':')).replace(/f$/, ''))?.delete(k);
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
  const out = meshStatus(sp.id) === 'ready' && !under ? meshRender(sp, pose, tq, res, false, fit) : renderer.render(scaled(sceneFor(sp, { name: pose, t: tq, under, seed: 0.3 }), fit.k), res);
  return out ? { c: out.c, ox: out.ox, oy: out.oy - fit.dy, w: out.w, h: out.h, shownAt: 0 } : null;
}

export function clear(): void {
  for (const e of cache.values()) { e.pic.c.width = 1; e.pic.c.height = 1; }
  cache.clear();
  index.clear();
  kept.clear();
  queue.clear();
  bytes = 0;
  epoch++;
}

/** (tests) what state each model's file is in. */
export const meshStates = (): Record<string, string> => Object.fromEntries(loadState);

export const info = (): { pics: number; mb: number; queued: number } => ({ pics: cache.size, mb: Math.round(bytes / 1048576), queued: queue.size });
