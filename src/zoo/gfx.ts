// The polish of the zoo's picture: the graphics level (normal / light), the sun (where shadows fall),
// the colour of the light through the day, the vignette, soft shadow blobs, outlined sprites and the
// little particles (dust, sparkles, hearts, confetti, steam). Everything here is cheap on purpose:
// things that do not change are drawn once into a canvas and stamped after that.
import { toIso } from '../farm/iso';
import { hash } from './art/kit';

type G = CanvasRenderingContext2D;

// ----- the level: "normal" has every effect, "light" is for weak tablets -----

export type GfxLevel = 'normal' | 'light';
const STORE = 'leerland-zoo-gfx';
let level: GfxLevel = 'normal';
try { if (typeof localStorage !== 'undefined' && localStorage.getItem(STORE) === 'light') level = 'light'; } catch { /* no storage */ }
const listeners = new Set<() => void>();
export const gfxLevel = (): GfxLevel => level;
/** Whether the extra effects (particles, cast shadows, sway, rim light, glow) are on. */
export const fancy = (): boolean => level === 'normal';
export function setGfxLevel(l: GfxLevel): void {
  if (l === level) return;
  level = l;
  shadowPics.clear();
  try { localStorage.setItem(STORE, l); } catch { /* no storage */ }
  parts.length = 0;
  for (const f of listeners) f();
}
export const onGfxChange = (f: () => void): (() => void) => { listeners.add(f); return () => listeners.delete(f); };

// ----- noise -----

const smoothstep = (t: number): number => t * t * (3 - 2 * t);
/** Smooth value noise 0..1 (a soft, slowly changing number over the ground). */
export function vnoise(x: number, y: number, seed = 0): number {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = smoothstep(x - x0);
  const fy = smoothstep(y - y0);
  const a = hash(x0, y0, seed);
  const b = hash(x0 + 1, y0, seed);
  const c = hash(x0, y0 + 1, seed);
  const d = hash(x0 + 1, y0 + 1, seed);
  return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
}

// ----- the sun -----

export interface Sun {
  /** the slant of a shadow along the screen (per pixel of height; + falls to the right) */
  kx: number;
  /** how far a shadow comes towards the viewer (per pixel of height) */
  ky: number;
  /** how dark the shadows are, 0..1 */
  alpha: number;
  /** 1 at noon: the length factor of shadows is 1 - noon */
  len: number;
}
const sun: Sun = { kx: 0, ky: 0.2, alpha: 0.2, len: 0.5 };
let sunMinute = -1;
/** Where the sun is at a minute of the day: shadows are long and slanted in the morning and evening, short at noon, faint at night. */
export function sunAt(minute: number): Sun {
  if (Math.abs(minute - sunMinute) < 2) return sun;
  sunMinute = minute;
  const s = Math.max(-1, Math.min(1, (minute - 12.75 * 60) / (6.9 * 60)));
  const len = 0.42 + 0.95 * s * s;
  const day = Math.max(0, Math.min(1, Math.min(minute - 5.2 * 60, 20.2 * 60 - minute) / 70));
  sun.kx = -s * len * 1.15;
  sun.ky = 0.1 + 0.12 * len;
  sun.len = len;
  sun.alpha = 0.06 + 0.17 * day;
  return sun;
}

const mirrored: Sun = { kx: 0, ky: 0, alpha: 0, len: 0 };
/** The same sun for a flipped (mirrored) picture: the picture is mirrored after drawing, so the slant is drawn the other way round and shadows keep falling the same way on the screen. */
export function sunMirrored(s: Sun): Sun {
  mirrored.kx = -s.kx; mirrored.ky = s.ky; mirrored.alpha = s.alpha; mirrored.len = s.len;
  return mirrored;
}

// ----- the colour of the light (multiplied over the picture) -----

type Rgb = [number, number, number];
const KEYS: Array<[number, Rgb]> = [
  [0, [104, 118, 184]], [5 * 60, [106, 120, 184]], [6 * 60, [214, 176, 190]], [7 * 60, [255, 226, 196]], [8.5 * 60, [255, 249, 238]],
  [11 * 60, [255, 255, 255]], [16 * 60, [255, 252, 244]], [17.5 * 60, [255, 233, 198]], [18.6 * 60, [255, 190, 142]], [19.5 * 60, [196, 142, 156]],
  [20.5 * 60, [110, 120, 184]], [24 * 60, [104, 118, 184]],
];
/** The colour the picture is multiplied with at a minute of the day (white: no change). */
export function lightAt(minute: number): Rgb {
  const m = ((minute % 1440) + 1440) % 1440;
  for (let i = 1; i < KEYS.length; i++) {
    if (m <= KEYS[i][0]) {
      const [t0, a] = KEYS[i - 1];
      const [t1, b] = KEYS[i];
      const f = smoothstep((m - t0) / (t1 - t0));
      return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
    }
  }
  return [255, 255, 255];
}
/** 0 in daylight .. 1 in the dark of night (how much the lamps shine). */
export function darkness(minute: number): number {
  const c = lightAt(minute);
  return Math.max(0, Math.min(1, (255 - c[0]) / 160));
}

// ----- the vignette (a dark rim, drawn once per size) -----

let vig: HTMLCanvasElement | null = null;
let vigKey = '';
export function drawVignette(g: G, w: number, h: number, strength: number): void {
  if (typeof document === 'undefined' || strength <= 0.01) return;
  const k = `${Math.round(w / 8)}x${Math.round(h / 8)}`;
  if (!vig || vigKey !== k) {
    vig = document.createElement('canvas');
    vig.width = 160;
    vig.height = Math.max(40, Math.round((160 * h) / w));
    const v = vig.getContext('2d');
    if (v) {
      // four soft edges, each fading to nothing by a fifth of the way in (so that only the rim needs drawing)
      const W = vig.width;
      const H = vig.height;
      const edge = (x0: number, y0: number, x1: number, y1: number, rx: number, ry: number, rw: number, rh: number) => {
        const grad = v.createLinearGradient(x0, y0, x1, y1);
        grad.addColorStop(0, 'rgba(18,24,40,0.9)');
        grad.addColorStop(0.45, 'rgba(18,24,40,0.3)');
        grad.addColorStop(1, 'rgba(18,24,40,0)');
        v.fillStyle = grad;
        v.fillRect(rx, ry, rw, rh);
      };
      const bx = Math.round(W * 0.2);
      const by = Math.round(H * 0.2);
      edge(0, 0, 0, by, 0, 0, W, by);
      edge(0, H, 0, H - by, 0, H - by, W, by);
      edge(0, 0, bx, 0, 0, 0, bx, H);
      edge(W, 0, W - bx, 0, W - bx, 0, bx, H);
    }
    vigKey = k;
  }
  // only the rim is drawn (a fifth of each side), which is all that shows of it
  g.globalAlpha = strength;
  const vw = vig.width;
  const vh = vig.height;
  const bx = Math.round(vw * 0.2);
  const by = Math.round(vh * 0.2);
  const dx = (w * bx) / vw;
  const dy = (h * by) / vh;
  g.drawImage(vig, 0, 0, vw, by, 0, 0, w, dy);
  g.drawImage(vig, 0, vh - by, vw, by, 0, h - dy, w, dy);
  g.drawImage(vig, 0, by, bx, vh - 2 * by, 0, dy, dx, h - 2 * dy);
  g.drawImage(vig, vw - bx, by, bx, vh - 2 * by, w - dx, dy, dx, h - 2 * dy);
  g.globalAlpha = 1;
}

// ----- soft shadow blob (a cached radial gradient, stamped and stretched) -----

let blob: HTMLCanvasElement | null = null;
function blobCanvas(): HTMLCanvasElement | null {
  if (blob || typeof document === 'undefined') return blob;
  blob = document.createElement('canvas');
  blob.width = 64;
  blob.height = 64;
  const v = blob.getContext('2d');
  if (v) {
    const grad = v.createRadialGradient(32, 32, 2, 32, 32, 31);
    grad.addColorStop(0, 'rgba(24,30,40,0.62)');
    grad.addColorStop(0.55, 'rgba(24,30,40,0.34)');
    grad.addColorStop(1, 'rgba(24,30,40,0)');
    v.fillStyle = grad;
    v.fillRect(0, 0, 64, 64);
  }
  return blob;
}
/** A soft directional shadow under something standing at (x, y) that is `height` tall and `r` wide (picture pixels). */
export function blobShadow(g: G, x: number, y: number, r: number, height: number, sn: Sun): void {
  const b = blobCanvas();
  if (!b) return;
  const lean = sn.kx * height * 0.5;
  const rx = r * (1 + Math.abs(sn.kx) * 0.55) * (0.8 + sn.len * 0.3);
  const ry = r * 0.5 * (0.9 + sn.ky);
  g.globalAlpha = Math.min(1, sn.alpha * 3.4);
  g.drawImage(b, x + lean - rx, y + sn.ky * height * 0.35 - ry, rx * 2, ry * 2);
  g.globalAlpha = 1;
}

/** A soft dark pool around a footprint (w by h tiles) with its top corner at (x, y): the occlusion under a building or a tree. */
const aoCache = new Map<string, HTMLCanvasElement | null>();
export function ambientOcclusion(g: G, x: number, y: number, w: number, h: number, strength = 1): void {
  const k = `${w}x${h}`;
  let c = aoCache.get(k);
  if (c === undefined) {
    if (typeof document === 'undefined') c = null;
    else {
      const pad = 18;
      const W = (w + h) * 32 + pad * 2;
      const H = (w + h) * 16 + pad * 2;
      c = document.createElement('canvas');
      c.width = W;
      c.height = H;
      const v = c.getContext('2d');
      if (v) {
        v.translate(pad + h * 32, pad);
        // in tile coordinates a radial gradient is an ellipse on the ground
        v.save();
        v.transform(32, 16, -32, 16, 0, 0);
        const cx = w / 2;
        const cy = h / 2;
        const r = Math.max(w, h) / 2 + 0.35;
        v.translate(cx, cy);
        v.scale(w / Math.max(w, h), h / Math.max(w, h));
        const grad = v.createRadialGradient(0, 0, r * 0.45, 0, 0, r);
        grad.addColorStop(0, 'rgba(30,36,20,0.34)');
        grad.addColorStop(0.7, 'rgba(30,36,20,0.16)');
        grad.addColorStop(1, 'rgba(30,36,20,0)');
        v.fillStyle = grad;
        v.fillRect(-r, -r, r * 2, r * 2);
        v.restore();
      }
    }
    aoCache.set(k, c);
  }
  if (!c) return;
  g.globalAlpha = strength;
  g.drawImage(c, x - (h * 32 + 18), y - 18);
  g.globalAlpha = 1;
}

// ----- sprites that pop from the ground: a dark outline and a warm rim on the sunny side -----

/**
 * Wraps what is already drawn on a sprite canvas with a soft dark outline and (in "normal") a thin
 * light rim on the upper right. Done once per cached picture; the shadow under an animal (a faint
 * shape) is left out of the outline by looking at how solid each pixel is.
 */
export function rimLight(c: HTMLCanvasElement, scale: number, rim = fancy(), outline = 'rgba(58,40,24,0.62)'): void {
  const W = c.width;
  const H = c.height;
  const g = c.getContext('2d', { willReadFrequently: true });
  if (!g || W < 4 || H < 4) return;
  let img: ImageData;
  try { img = g.getImageData(0, 0, W, H); } catch { return; }
  const d = img.data;
  // solid pixels only (the faint ground shadow is not part of the body)
  const body = document.createElement('canvas');
  body.width = W;
  body.height = H;
  const bg = body.getContext('2d');
  if (!bg) return;
  const bi = bg.createImageData(W, H);
  for (let i = 3; i < d.length; i += 4) {
    if (d[i] > 120) { bi.data[i - 3] = 255; bi.data[i - 2] = 255; bi.data[i - 1] = 255; bi.data[i] = d[i]; }
  }
  bg.putImageData(bi, 0, 0);
  const copy = document.createElement('canvas');
  copy.width = W;
  copy.height = H;
  const cg = copy.getContext('2d');
  if (!cg) return;
  cg.drawImage(c, 0, 0);
  // outline: the body silhouette in dark, nudged to every side
  const o = document.createElement('canvas');
  o.width = W;
  o.height = H;
  const og = o.getContext('2d');
  if (!og) return;
  const r = Math.max(1, 1.1 * scale);
  for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1], [-0.7, -0.7], [0.7, -0.7], [-0.7, 0.7], [0.7, 0.7]]) og.drawImage(body, dx * r, dy * r);
  og.globalCompositeOperation = 'source-in';
  og.fillStyle = outline;
  og.fillRect(0, 0, W, H);
  g.clearRect(0, 0, W, H);
  g.drawImage(o, 0, 0);
  g.drawImage(copy, 0, 0);
  if (rim) {
    const rm = document.createElement('canvas');
    rm.width = W;
    rm.height = H;
    const rg = rm.getContext('2d');
    if (rg) {
      rg.drawImage(body, 0, 0);
      rg.globalCompositeOperation = 'destination-out';
      rg.drawImage(body, -1.5 * scale, 1.3 * scale);
      rg.globalCompositeOperation = 'source-in';
      rg.fillStyle = '#fff4d0';
      rg.fillRect(0, 0, W, H);
      g.globalAlpha = 0.5;
      g.drawImage(rm, 0, 0);
      g.globalAlpha = 1;
    }
  }
}

// ----- cast shadows of things (a tinted copy of the cached picture, sheared along the ground) -----

interface Sil { c: HTMLCanvasElement; pad: number }
const sils = new WeakMap<object, Sil | null>();
/** A dark, slightly blurred copy of a cached sprite canvas (made once). */
export function silhouette(key: object, src: HTMLCanvasElement, scale: number): Sil | null {
  const hit = sils.get(key);
  if (hit !== undefined) return hit;
  let out: Sil | null = null;
  if (typeof document !== 'undefined') {
    const pad = Math.ceil(5 * scale);
    const c = document.createElement('canvas');
    c.width = src.width + pad * 2;
    c.height = src.height + pad * 2;
    const g = c.getContext('2d');
    if (g) {
      if ('filter' in g) g.filter = `blur(${(1.6 * scale).toFixed(1)}px)`;
      g.drawImage(src, pad, pad);
      g.filter = 'none';
      g.globalCompositeOperation = 'source-in';
      g.fillStyle = 'rgb(34,44,66)';
      g.fillRect(0, 0, c.width, c.height);
      out = { c, pad };
    }
  }
  sils.set(key, out);
  return out;
}
interface ShadowPic { c: HTMLCanvasElement; x: number; y: number; w: number; h: number }
const shadowPics = new Map<string, ShadowPic | null>();
const lastShadow = new Map<string, ShadowPic | null>();
let shadowBucket = -1;
let shadowBudget = 0;
/** Forgets the cast shadows made so far (they are made again as the frames need them). */
export function resetShadows(): void {
  shadowPics.clear();
  lastShadow.clear();
}
/** Call once a frame: the number of shadow pictures that may be made this frame, and which hour-bucket of the sun is meant. */
export function shadowFrame(sn: Sun, minute: number): void {
  const b = Math.round(minute / 25);
  if (b !== shadowBucket) {
    shadowBucket = b;
    shadowPics.clear();
  }
  shadowBudget = 5;
  void sn;
}
/**
 * The shadow of a sprite thrown on the ground, sheared by the sun and made once per picture and per
 * stretch of the day (so that a frame only stamps it). (ox, oy) is where the sprite's origin is,
 * (w, h) its size, `baseY` the picture y of the line it stands on (all relative to the sprite's origin).
 */
export function shadowPic(id: string, sil: Sil, scale: number, ox: number, oy: number, w: number, h: number, baseY: number, sn: Sun): ShadowPic | null {
  const k = `${id}`;
  const hit = shadowPics.get(k);
  if (hit !== undefined) return hit;
  if (shadowBudget <= 0) return lastShadow.get(k) ?? null;
  shadowBudget--;
  const p = sil.pad / scale;
  const x0 = -ox - p;
  const y0 = -oy - p;
  const x1 = x0 + w + p * 2;
  const y1 = y0 + h + p * 2;
  const mapX = (x: number, y: number) => x - sn.kx * y + sn.kx * baseY;
  const mapY = (y: number) => -sn.ky * y + baseY * (1 + sn.ky);
  const xs = [mapX(x0, y0), mapX(x1, y0), mapX(x0, y1), mapX(x1, y1)];
  const ys = [mapY(y0), mapY(y1)];
  const minX = Math.floor(Math.min(...xs));
  const maxX = Math.ceil(Math.max(...xs));
  const minY = Math.floor(Math.min(...ys));
  const maxY = Math.ceil(Math.max(...ys));
  let out: ShadowPic | null = null;
  if (typeof document !== 'undefined' && maxX > minX && maxY > minY) {
    const c = document.createElement('canvas');
    c.width = Math.ceil((maxX - minX) * 1.2);
    c.height = Math.ceil((maxY - minY) * 1.2);
    const g = c.getContext('2d');
    if (g) {
      g.scale(1.2, 1.2);
      g.translate(-minX, -minY);
      g.transform(1, 0, -sn.kx, -sn.ky, sn.kx * baseY, baseY * (1 + sn.ky));
      g.drawImage(sil.c, x0, y0, w + p * 2, h + p * 2);
      out = { c, x: minX, y: minY, w: maxX - minX, h: maxY - minY };
    }
  }
  shadowPics.set(k, out);
  lastShadow.set(k, out);
  return out;
}
/** Stamps a shadow picture (made by shadowPic) with its top-left corner relative to (x, y). */
export function stampShadow(g: G, pic: ShadowPic, x: number, y: number, sn: Sun, alpha = 1): void {
  const a = sn.alpha * alpha * 1.5;
  if (a < 0.02) return;
  g.globalAlpha = a;
  g.drawImage(pic.c, x + pic.x, y + pic.y, pic.w, pic.h);
  g.globalAlpha = 1;
}

// ----- particles -----

type Kind = 'dust' | 'spark' | 'heart' | 'conf' | 'steam' | 'drop' | 'ring';
interface Part { k: Kind; x: number; y: number; z: number; vx: number; vy: number; vz: number; age: number; life: number; size: number; col: string; rot: number }
const parts: Part[] = [];
const MAX_PARTS = 140;
const CONF = ['#ef5350', '#ffca28', '#66bb6a', '#42a5f5', '#ab47bc', '#ff8a65'];
let seq = 0;
function add(p: Omit<Part, 'age' | 'rot'>): void {
  if (!fancy()) return;
  if (parts.length >= MAX_PARTS) parts.shift();
  parts.push({ ...p, age: 0, rot: seq++ * 1.7 });
}
const rnd = (): number => Math.random();
/** A little puff of dust at a picture position (x, y on the ground). */
export function dust(x: number, y: number, tone = 'rgba(214,190,150,'): void {
  add({ k: 'dust', x, y, z: 1, vx: (rnd() - 0.5) * 8, vy: (rnd() - 0.5) * 3, vz: 7 + rnd() * 5, life: 0.65 + rnd() * 0.3, size: 2.2 + rnd() * 1.6, col: tone });
}
export function sparkles(x: number, y: number, n = 9, colour = '#ffe36a'): void {
  for (let i = 0; i < n; i++) {
    const a = rnd() * Math.PI * 2;
    const s = 14 + rnd() * 26;
    add({ k: 'spark', x, y, z: 10 + rnd() * 18, vx: Math.cos(a) * s, vy: Math.sin(a) * s * 0.4, vz: 10 + rnd() * 26, life: 0.7 + rnd() * 0.5, size: 2.6 + rnd() * 2.4, col: i % 3 === 0 ? '#ffffff' : colour });
  }
}
export function heartAt(x: number, y: number, z: number): void {
  add({ k: 'heart', x: x + (rnd() - 0.5) * 8, y, z, vx: (rnd() - 0.5) * 6, vy: 0, vz: 16 + rnd() * 6, life: 1.5, size: 4 + rnd() * 1.5, col: i2c() });
}
const i2c = (): string => (rnd() > 0.5 ? '#ff5d7a' : '#ff8fa3');
export function confetti(x: number, y: number, z: number, n = 10): void {
  for (let i = 0; i < n; i++) {
    const a = rnd() * Math.PI * 2;
    const s = 10 + rnd() * 22;
    add({ k: 'conf', x, y, z, vx: Math.cos(a) * s, vy: Math.sin(a) * s * 0.4, vz: 22 + rnd() * 24, life: 1.2 + rnd() * 0.8, size: 2.2 + rnd() * 1.4, col: CONF[i % CONF.length] });
  }
}
export function steam(x: number, y: number, z: number): void {
  add({ k: 'steam', x: x + (rnd() - 0.5) * 4, y, z, vx: (rnd() - 0.5) * 3 + 2, vy: 0, vz: 9 + rnd() * 5, life: 1.3 + rnd() * 0.6, size: 3 + rnd() * 2, col: '255,255,255' });
}
export function splash(x: number, y: number): void {
  add({ k: 'ring', x, y, z: 0, vx: 0, vy: 0, vz: 0, life: 0.9, size: 3, col: '255,255,255' });
  for (let i = 0; i < 3; i++) add({ k: 'drop', x, y, z: 2, vx: (rnd() - 0.5) * 14, vy: (rnd() - 0.5) * 4, vz: 16 + rnd() * 10, life: 0.5, size: 1.4, col: '#d6f1ff' });
}
/** World tile coordinates to the picture. */
export const at = (tx: number, ty: number): { x: number; y: number } => toIso(tx, ty);

let lastT = 0;
/** Moves the particles on to time `t` and draws them (in picture coordinates, over the scene). */
export function drawParticles(g: G, t: number): void {
  const dt = Math.min(0.1, Math.max(0, t - lastT));
  lastT = t;
  if (!parts.length) return;
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i];
    p.age += dt;
    if (p.age >= p.life) { parts.splice(i, 1); continue; }
    const f = p.age / p.life;
    if (p.k === 'conf' || p.k === 'drop') p.vz -= 70 * dt;
    else if (p.k === 'spark') p.vz -= 38 * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.z = Math.max(0, p.z + p.vz * dt);
    const px = p.x + (p.k === 'conf' ? Math.sin(p.age * 7 + p.rot) * 3 : 0);
    const py = p.y - p.z;
    switch (p.k) {
      case 'dust': {
        g.fillStyle = `${p.col}${(0.34 * (1 - f)).toFixed(3)})`;
        g.beginPath();
        g.ellipse(px, py, p.size * (1 + f * 1.8), p.size * (1 + f * 1.8) * 0.7, 0, 0, Math.PI * 2);
        g.fill();
        break;
      }
      case 'steam': {
        g.fillStyle = `rgba(${p.col},${(0.34 * Math.sin(f * Math.PI)).toFixed(3)})`;
        g.beginPath();
        g.arc(px + Math.sin(p.age * 3 + p.rot) * 1.5, py, p.size * (0.7 + f * 1.4), 0, Math.PI * 2);
        g.fill();
        break;
      }
      case 'spark': {
        const s = p.size * (1 - f * 0.6);
        g.fillStyle = p.col;
        g.globalAlpha = Math.min(1, (1 - f) * 1.6);
        g.beginPath();
        g.moveTo(px, py - s * 1.5); g.lineTo(px + s * 0.4, py - s * 0.4); g.lineTo(px + s * 1.5, py); g.lineTo(px + s * 0.4, py + s * 0.4);
        g.lineTo(px, py + s * 1.5); g.lineTo(px - s * 0.4, py + s * 0.4); g.lineTo(px - s * 1.5, py); g.lineTo(px - s * 0.4, py - s * 0.4);
        g.closePath();
        g.fill();
        g.globalAlpha = 1;
        break;
      }
      case 'heart': {
        const s = p.size * (0.6 + Math.min(1, p.age * 4) * 0.4);
        g.globalAlpha = Math.min(1, (1 - f) * 2);
        g.fillStyle = p.col;
        g.beginPath();
        const hx = px + Math.sin(p.age * 3 + p.rot) * 2;
        g.moveTo(hx, py + s * 0.9);
        g.bezierCurveTo(hx - s * 1.5, py - s * 0.1, hx - s * 0.7, py - s * 1.1, hx, py - s * 0.35);
        g.bezierCurveTo(hx + s * 0.7, py - s * 1.1, hx + s * 1.5, py - s * 0.1, hx, py + s * 0.9);
        g.fill();
        g.globalAlpha = 1;
        break;
      }
      case 'conf': {
        g.globalAlpha = Math.min(1, (1 - f) * 2.2);
        g.fillStyle = p.col;
        g.save();
        g.translate(px, py);
        g.rotate(p.age * 6 + p.rot);
        g.fillRect(-p.size, -p.size * 0.5, p.size * 2, p.size);
        g.restore();
        g.globalAlpha = 1;
        break;
      }
      case 'drop': {
        g.fillStyle = p.col;
        g.globalAlpha = 1 - f;
        g.beginPath();
        g.arc(px, py, p.size, 0, Math.PI * 2);
        g.fill();
        g.globalAlpha = 1;
        break;
      }
      case 'ring': {
        g.strokeStyle = `rgba(${p.col},${(0.7 * (1 - f)).toFixed(3)})`;
        g.lineWidth = 1.2;
        g.beginPath();
        g.ellipse(px, py, 3 + f * 12, (3 + f * 12) * 0.5, 0, 0, Math.PI * 2);
        g.stroke();
        break;
      }
    }
  }
}
export const particleCount = (): number => parts.length;

// ----- fur and skin: shading and a fine texture laid over a finished animal picture (only where it is already drawn) -----

let furPattern: HTMLCanvasElement | null = null;
function furTile(scale: number): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  if (furPattern) return furPattern;
  const n = Math.round(56 * Math.max(1, scale));
  const c = document.createElement('canvas');
  c.width = n;
  c.height = n;
  const g = c.getContext('2d');
  if (!g) return null;
  // short slanted hairs in light and dark, many and faint
  let seed = 12345;
  const rnd = () => { seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
  g.lineCap = 'round';
  for (let i = 0; i < 260; i++) {
    const x = rnd() * n;
    const y = rnd() * n;
    const l = (2 + rnd() * 3) * Math.max(1, scale);
    g.strokeStyle = rnd() > 0.5 ? 'rgba(255,248,225,0.22)' : 'rgba(30,18,8,0.2)';
    g.lineWidth = Math.max(0.8, 0.9 * scale);
    for (const ox of [0, -n, n]) for (const oy of [0, -n, n]) { g.beginPath(); g.moveTo(x + ox, y + oy); g.lineTo(x + ox + l * 0.5, y + oy + l); g.stroke(); }
  }
  furPattern = c;
  return c;
}
/** Gives a finished animal picture its own light: brighter on top, darker underneath and on the hind side, with a fine fur texture. */
function furShade(c: HTMLCanvasElement, scale: number): void {
  const g = c.getContext('2d');
  if (!g) return;
  const W = c.width;
  const H = c.height;
  g.save();
  g.globalCompositeOperation = 'source-atop';
  // find the body (solid pixels only) so that the light runs from its own top to its own bottom
  let y0 = H;
  let y1 = 0;
  let x0 = W;
  let x1 = 0;
  try {
    const d = g.getImageData(0, 0, W, H).data;
    for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) if (d[(y * W + x) * 4 + 3] > 200) { if (y < y0) y0 = y; if (y > y1) y1 = y; if (x < x0) x0 = x; if (x > x1) x1 = x; }
  } catch { g.restore(); return; }
  if (y1 <= y0 || x1 <= x0) { g.restore(); return; }
  const lg = g.createLinearGradient(0, y0, 0, y1);
  lg.addColorStop(0, 'rgba(255,248,215,0.26)');
  lg.addColorStop(0.35, 'rgba(255,248,215,0.04)');
  lg.addColorStop(0.6, 'rgba(40,24,30,0.08)');
  lg.addColorStop(1, 'rgba(30,16,30,0.36)');
  g.fillStyle = lg;
  g.fillRect(0, 0, W, H);
  // a soft sheen on the shoulder and a shadow on the haunch
  const cx = (x0 + x1) / 2;
  const cy = y0 + (y1 - y0) * 0.35;
  const rg = g.createRadialGradient(cx - (x1 - x0) * 0.12, cy, 0, cx - (x1 - x0) * 0.12, cy, (x1 - x0) * 0.42);
  rg.addColorStop(0, 'rgba(255,250,225,0.2)');
  rg.addColorStop(1, 'rgba(255,250,225,0)');
  g.fillStyle = rg;
  g.fillRect(0, 0, W, H);
  const tile = furTile(scale);
  if (tile) {
    const pat = g.createPattern(tile, 'repeat');
    if (pat) { g.fillStyle = pat; g.globalAlpha = 0.9; g.fillRect(0, 0, W, H); }
  }
  g.restore();
}

/** The finish of a building picture: light from above, a darker foot, a fine plaster grain, a soft outline and a rim of sunlight. */
export function buildingFinish(c: HTMLCanvasElement, scale: number): void {
  if (!fancy()) return;
  const g = c.getContext('2d');
  if (!g) return;
  const W = c.width;
  const H = c.height;
  g.save();
  g.globalCompositeOperation = 'source-atop';
  const lg = g.createLinearGradient(0, 0, 0, H);
  lg.addColorStop(0, 'rgba(255,246,214,0.16)');
  lg.addColorStop(0.5, 'rgba(255,246,214,0)');
  lg.addColorStop(1, 'rgba(40,30,50,0.2)');
  g.fillStyle = lg;
  g.fillRect(0, 0, W, H);
  const tile = furTile(scale);
  const pat = tile ? g.createPattern(tile, 'repeat') : null;
  if (pat) { g.fillStyle = pat; g.globalAlpha = 0.5; g.fillRect(0, 0, W, H); }
  g.restore();
  rimLight(c, scale, true, 'rgba(58,40,24,0.34)');
}

// ----- a small cache of sprites with a least-recently-used limit (guests: many looks, few frames each) -----

export interface Pic { c: HTMLCanvasElement; ox: number; oy: number; w: number; h: number }
const lru = new Map<string, Pic | null>();
export function lruPic(key: string, w: number, h: number, ox: number, oy: number, scale: number, draw: (g: G) => void, limit = 1500, fur = false): Pic | null {
  const hit = lru.get(key);
  if (hit !== undefined) {
    lru.delete(key);
    lru.set(key, hit);
    return hit;
  }
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = Math.ceil(w * scale);
  c.height = Math.ceil(h * scale);
  // (a canvas in the processor's memory: its pixels are read once for the outline, and it is small)
  const g = c.getContext('2d', { willReadFrequently: true });
  if (!g) return null;
  g.scale(scale, scale);
  g.translate(ox, oy);
  try { draw(g); } catch { /* left blank */ }
  if (fur && fancy()) furShade(c, scale);
  rimLight(c, scale);
  const p = { c, ox, oy, w, h };
  lru.set(key, p);
  if (lru.size > limit) {
    const first = lru.keys().next().value;
    if (first !== undefined) lru.delete(first);
  }
  return p;
}
export const clearPics = (): void => lru.clear();
onGfxChange(clearPics);
