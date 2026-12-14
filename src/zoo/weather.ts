// The weather and the seasons, as a picture: rain with puddles and a darker light, snow that lies on the ground, a warm sunny glow, wind in the trees,
// autumn leaves (the trees turn colour and leaves lie on the grass), summer flowers and spring blossoms, snow that always falls gently in the
// arctic pens, umbrellas. Everything is cheap on purpose: a few dozen strokes a frame in all, the trees are recoloured once per kind and season
// (a cached picture), and in the "light" graphics level only the falling specks and the tint are drawn (fewer of them).
import { TH, TW, toIso } from '../farm/iso';
import { hash } from './art/kit';
import type { Weather } from './day';
import { fancy } from './gfx';
import { key, type Layout } from './layout';
import type { Sprite } from './sprites';
import type { Zoo } from './types';

/** How hard the wind blows on a kind of day (a multiplier for how far trees sway). */
export const WIND: Record<Weather, number> = { sun: 1, cloud: 1.3, rain: 2, snow: 0.6, leaves: 3, petals: 2 };
export const windOf = (w: Weather | undefined): number => (w ? WIND[w] : 1);

/** The most specks a frame draws (rain, snow, leaves, petals) in the normal and the light level. */
export const SPECKS = { normal: 70, light: 26 } as const;
/** The most things lying on the ground that a frame draws (puddles, flowers, leaves) and the most flakes in all arctic pens together. */
export const GROUND_MAX = 110;
export const PUDDLE_MAX = 16;
export const PEN_FLAKES_MAX = 36;

export interface WeatherCtx {
  zoo: Zoo;
  L: Layout;
  /** visible tiles */
  v: { x0: number; y0: number; x1: number; y1: number };
  isOwned: (x: number, y: number) => boolean;
  /** tiles that are not plain ground (the floor of a tank) */
  skip: ReadonlySet<string>;
  t: number;
  weather: Weather;
  season: 0 | 1 | 2 | 3;
  far: boolean;
}

const SKIP_GROUND = new Set(['water', 'ocean']);
const FLOWERS = ['#ff5a6e', '#ffd23f', '#ff9ec4', '#b57cf0', '#ffffff', '#ff8a3d', '#6ec3ff'];
const BLOSSOM = ['#ffffff', '#ffd9e6', '#fff3b0', '#e8d6ff'];
const LEAVES = ['#d9772b', '#b8432a', '#e3b13a', '#9a5a2a'];

/** Things lying on the ground, drawn in the world picture right after the ground: snow, puddles, flowers, leaves. Returns the number drawn (for tests). */
export function groundWeather(g: CanvasRenderingContext2D, c: WeatherCtx): number {
  if (c.far || !fancy()) return 0;
  const { zoo, L, v, t, weather, season } = c;
  let n = 0;
  // snow lies on the land (and a little on the paths) on a snowy day; in autumn the grass turns straw-coloured
  const washed = weather === 'snow' || season === 2;
  if (washed) {
    const grass: Array<[number, number]> = [];
    const paths: Array<[number, number]> = [];
    for (let y = v.y0; y <= v.y1; y++) for (let x = v.x0; x <= v.x1; x++) {
      if (!c.isOwned(x, y)) continue;
      const k = key(x, y);
      if (c.skip.has(k) || SKIP_GROUND.has(zoo.ground[k] ?? '')) continue;
      (zoo.paths[k] ? paths : grass).push([x, y]);
    }
    for (const [list, col] of [[grass, weather === 'snow' ? 'rgba(248,251,255,0.62)' : 'rgba(214,138,36,0.3)'], [paths, weather === 'snow' ? 'rgba(248,251,255,0.3)' : 'rgba(0,0,0,0)']] as const) {
      if (!list.length || list === paths && weather !== 'snow') continue;
      g.beginPath();
      for (const [x, y] of list) addDiamond(g, x, y);
      g.fillStyle = col;
      g.fill();
    }
  }
  // sparse things on the ground: a hash of the tile says which tiles get one
  const dens = weather === 'rain' ? 0 : season === 1 ? 7 : season === 2 ? 6 : season === 0 ? 16 : 0;
  let puddles = 0;
  for (let y = v.y0; y <= v.y1 && n < GROUND_MAX; y++) {
    for (let x = v.x0; x <= v.x1 && n < GROUND_MAX; x++) {
      if (!c.isOwned(x, y)) continue;
      const k = key(x, y);
      if (c.skip.has(k) || zoo.fences[k]) continue;
      const gr = zoo.ground[k] ?? 'grass';
      if (SKIP_GROUND.has(gr)) continue;
      const h = hash(x, y, 77);
      const i = L.cover[(y - L.minY) * L.w + (x - L.minX)];
      if (x >= L.minX && y >= L.minY && x < L.minX + L.w && y < L.minY + L.h && i >= 0) continue;
      const p = toIso(x + 0.15 + hash(x, y, 5) * 0.7, y + 0.15 + hash(x, y, 6) * 0.7);
      if (weather === 'rain') {
        if (puddles < PUDDLE_MAX && h < 0.085) { puddle(g, p.x, p.y, t, hash(x, y, 9)); puddles++; n++; }
        continue;
      }
      if (zoo.paths[k] || dens === 0 || h * dens >= 1 || weather === 'snow') continue;
      if (gr === 'snow' || gr === 'ice' || gr === 'sand' || gr === 'rock') continue;
      if (season === 2) leaf(g, p.x, p.y, hash(x, y, 3));
      else flower(g, p.x, p.y, t, hash(x, y, 3), season === 0);
      n++;
    }
  }
  return n;
}

function addDiamond(p: CanvasRenderingContext2D, x: number, y: number): void {
  const a = toIso(x, y);
  p.moveTo(a.x, a.y);
  p.lineTo(a.x + TW / 2, a.y + TH / 2);
  p.lineTo(a.x, a.y + TH);
  p.lineTo(a.x - TW / 2, a.y + TH / 2);
  p.closePath();
}

function puddle(g: CanvasRenderingContext2D, x: number, y: number, t: number, r: number): void {
  const rx = 13 + r * 9;
  g.fillStyle = 'rgba(96,132,178,0.5)';
  g.beginPath();
  g.ellipse(x, y, rx, rx * 0.42, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = 'rgba(214,230,250,0.45)';
  g.beginPath();
  g.ellipse(x - rx * 0.2, y - 1, rx * 0.55, rx * 0.17, 0, 0, Math.PI * 2);
  g.fill();
  // a ring spreads where a drop lands
  const f = (t * 0.9 + r * 7) % 1;
  g.strokeStyle = `rgba(235,244,255,${0.7 * (1 - f)})`;
  g.lineWidth = 1;
  g.beginPath();
  g.ellipse(x + (r - 0.5) * rx * 0.6, y, 2 + f * rx * 0.5, (2 + f * rx * 0.5) * 0.42, 0, 0, Math.PI * 2);
  g.stroke();
}

function flower(g: CanvasRenderingContext2D, x: number, y: number, t: number, r: number, spring: boolean): void {
  const sway = Math.sin(t * 1.8 + r * 40) * 1.2;
  const h = 5 + r * 3;
  g.strokeStyle = '#4f8f3a';
  g.lineWidth = 1.2;
  g.beginPath();
  g.moveTo(x, y);
  g.lineTo(x + sway, y - h);
  g.stroke();
  const pal = spring ? BLOSSOM : FLOWERS;
  g.fillStyle = pal[Math.floor(r * 97) % pal.length];
  const s = spring ? 1.5 : 1.9;
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + r * 3;
    g.beginPath();
    g.arc(x + sway + Math.cos(a) * s, y - h + Math.sin(a) * s * 0.8, s * 0.8, 0, Math.PI * 2);
    g.fill();
  }
  g.fillStyle = spring ? '#f2b84a' : '#ffe27a';
  g.beginPath();
  g.arc(x + sway, y - h, 1.1, 0, Math.PI * 2);
  g.fill();
}

function leaf(g: CanvasRenderingContext2D, x: number, y: number, r: number): void {
  g.fillStyle = LEAVES[Math.floor(r * 91) % LEAVES.length];
  g.beginPath();
  g.ellipse(x, y, 3.6, 1.8, r * 6, 0, Math.PI * 2);
  g.fill();
  if (r > 0.5) {
    g.beginPath();
    g.ellipse(x + 5, y + 1.5, 3, 1.5, r * 4, 0, Math.PI * 2);
    g.fill();
  }
}

/** Snow that always falls in the arctic pens (ground of snow or ice), on any weather. Returns the number of flakes drawn. */
export function penSnow(g: CanvasRenderingContext2D, c: WeatherCtx): number {
  if (c.far || !fancy()) return 0;
  const { L, v, t } = c;
  let n = 0;
  for (const ex of L.exhibits) {
    if (n >= PEN_FLAKES_MAX) break;
    const white = (ex.terrain.snow ?? 0) + (ex.terrain.ice ?? 0);
    if (!ex.tiles.length || white * 2 < ex.tiles.length) continue;
    const [bx, by] = ex.tiles[0];
    if (bx < v.x0 - 12 || bx > v.x1 + 12 || by < v.y0 - 12 || by > v.y1 + 12) continue;
    const k = Math.min(12, 3 + Math.floor(ex.tiles.length / 3));
    for (let i = 0; i < k && n < PEN_FLAKES_MAX; i++) {
      const [tx, ty] = ex.tiles[Math.floor(hash(ex.id, i, 1) * ex.tiles.length)];
      const p = toIso(tx + hash(ex.id, i, 2), ty + hash(ex.id, i, 3));
      const f = (t * (0.12 + hash(ex.id, i, 4) * 0.1) + hash(ex.id, i, 5)) % 1;
      const fy = p.y - 70 + f * 70;
      const fx = p.x + Math.sin(t * 1.1 + i * 2) * 6;
      g.fillStyle = `rgba(255,255,255,${0.9 * Math.min(1, f * 6, (1 - f) * 3 + 0.2)})`;
      g.beginPath();
      g.arc(fx, fy, 1.5 + hash(ex.id, i, 6) * 1.1, 0, Math.PI * 2);
      g.fill();
      n++;
    }
  }
  return n;
}

/** An umbrella over a guest's head (x, y is where the feet stand). */
export function umbrella(g: CanvasRenderingContext2D, x: number, y: number, top: number, id: number): void {
  const cols = ['#e53935', '#1e88e5', '#fdd835', '#43a047', '#ab47bc', '#fb8c00'];
  const cy = y - top - 7;
  g.strokeStyle = '#5a4a3a';
  g.lineWidth = 1.2;
  g.beginPath();
  g.moveTo(x + 2, cy);
  g.lineTo(x + 2, y - top * 0.55);
  g.stroke();
  g.fillStyle = cols[id % cols.length];
  g.beginPath();
  g.ellipse(x + 2, cy, 13, 7, 0, Math.PI, Math.PI * 2);
  g.closePath();
  g.fill();
  g.fillStyle = 'rgba(255,255,255,0.35)';
  g.beginPath();
  g.ellipse(x - 3, cy - 3, 4, 2, -0.3, 0, Math.PI * 2);
  g.fill();
}

/** The glow of a sunny day: warm light from the upper left, with a few soft beams. It is laid over the ground only (drawn before the things standing on it, so that
 *  the colours of buildings, signs and animals stay as they are). Call it with the plain (not zoomed or mirrored) transform. */
export function sunGlow(g: CanvasRenderingContext2D, W: number, H: number, t: number, day: number): void {
  if (!fancy() || day < 0.1) return;
  g.save();
  g.globalCompositeOperation = 'lighter';
  const r = Math.max(W, H) * 0.9;
  const gr = g.createRadialGradient(W * 0.08, -H * 0.05, 0, W * 0.08, -H * 0.05, r);
  gr.addColorStop(0, `rgba(255,214,120,${0.3 * day})`);
  gr.addColorStop(0.5, `rgba(255,200,110,${0.09 * day})`);
  gr.addColorStop(1, 'rgba(255,200,110,0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, W, H);
  for (let i = 0; i < 3; i++) {
    const a = 0.04 * day * (0.6 + 0.4 * Math.sin(t * 0.5 + i * 2));
    g.fillStyle = `rgba(255,240,190,${a})`;
    const x0 = W * (0.12 + i * 0.17);
    g.beginPath();
    g.moveTo(x0, 0);
    g.lineTo(x0 + W * 0.09, 0);
    g.lineTo(x0 + W * 0.5, H);
    g.lineTo(x0 + W * 0.3, H);
    g.closePath();
    g.fill();
  }
  g.restore();
}

/** Screen-space weather over everything: the tint, the specks that fall, a sunny glow. `n` specks at most (see SPECKS). Returns the number of specks drawn. */
export function screenWeather(g: CanvasRenderingContext2D, w: Weather | undefined, W: number, H: number, t: number): number {
  if (!w) return 0;
  const lite = !fancy();
  if (w === 'sun') return 0; // (the glow of a sunny day is drawn on the ground, see sunGlow)
  if (w === 'cloud') {
    g.fillStyle = 'rgba(90,100,120,0.1)';
    g.fillRect(0, 0, W, H);
    return 0;
  }
  const n = lite ? SPECKS.light : w === 'rain' ? SPECKS.normal : Math.round(SPECKS.normal * 0.7);
  if (w === 'rain') {
    // a darker, bluer light, and drops (long and fast near, short and slow far), a few of them splashing on the ground
    g.fillStyle = lite ? 'rgba(60,80,120,0.18)' : 'rgba(56,74,116,0.26)';
    g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(214,230,255,0.85)';
    g.lineWidth = 2;
    g.beginPath();
    for (let i = 0; i < n; i++) {
      const near = i % 3 === 0;
      const sp = near ? 1.15 : 0.7;
      const x0 = (((i * 131) % 997) / 997) * W;
      const y = ((t * 380 * sp + (((i * 53) % 541) / 541) * H) % (H + 30)) - 15;
      const x = (x0 - y * 0.15 + W) % W;
      g.moveTo(x, y);
      g.lineTo(x - (near ? 5 : 3), y + (near ? 17 : 10));
    }
    g.stroke();
    if (!lite) {
      g.strokeStyle = 'rgba(225,238,255,0.6)';
      g.lineWidth = 1;
      g.beginPath();
      for (let i = 0; i < 14; i++) {
        const f = (t * 1.6 + i * 0.37) % 1;
        const x = hash(i, Math.floor(t * 1.6 + i * 0.37), 8) * W;
        const y = H * (0.3 + hash(i, Math.floor(t * 1.6 + i * 0.37), 9) * 0.7);
        g.moveTo(x + 2 + f * 7, y);
        g.ellipse(x, y, 2 + f * 7, (2 + f * 7) * 0.4, 0, 0, Math.PI * 2);
      }
      g.stroke();
    }
    return n;
  }
  if (w === 'snow') {
    g.fillStyle = 'rgba(210,225,250,0.12)';
    g.fillRect(0, 0, W, H);
  }
  for (let i = 0; i < n; i++) {
    const sp = 0.4 + ((i * 37) % 10) / 14;
    const x0 = (((i * 131) % 997) / 997) * W;
    const y = ((t * (w === 'leaves' ? 70 : 60) * sp + (((i * 53) % 541) / 541) * H) % (H + 20)) - 10;
    const x = (x0 + Math.sin(t * (w === 'leaves' ? 1.9 : 1.3) + i) * (w === 'leaves' ? 30 : 18) + (w === 'leaves' ? y * 0.2 : 0) + W) % W;
    g.fillStyle = w === 'snow' ? 'rgba(255,255,255,0.92)' : w === 'leaves' ? LEAVES[i % LEAVES.length] : (i % 2 ? 'rgba(255,182,205,0.95)' : 'rgba(255,230,240,0.95)');
    g.beginPath();
    if (w === 'snow') g.arc(x, y, i % 4 === 0 ? 3.6 : 2.4, 0, Math.PI * 2);
    else g.ellipse(x, y, w === 'leaves' ? 5 : 4, 2.4, t * (w === 'leaves' ? 2 : 1) + i, 0, Math.PI * 2);
    g.fill();
  }
  return n;
}

// ----- the trees change with the seasons -----

const recoloured = new Map<string, Sprite | null>();
export const clearSeasonTrees = (): void => recoloured.clear();

/**
 * The picture of a tree (or bush) in autumn (leaves turn orange, red and yellow in patches) or winter (snow lies on the leaves in patches). Made once
 * for each picture and season from the cached green one, so a frame only stamps it. Other seasons: the picture itself.
 */
export function seasonTree(k: string, sp: Sprite, season: 0 | 1 | 2 | 3): Sprite {
  if (season === 0 || season === 1 || typeof document === 'undefined') return sp;
  const ck = `${k}:${season}`;
  const hit = recoloured.get(ck);
  if (hit !== undefined) return hit ?? sp;
  let out: Sprite | null = null;
  try {
    const c = document.createElement('canvas');
    c.width = sp.c.width;
    c.height = sp.c.height;
    const g = c.getContext('2d', { willReadFrequently: true });
    if (g) {
      g.drawImage(sp.c, 0, 0);
      const im = g.getImageData(0, 0, c.width, c.height);
      repaint(im.data, c.width, c.height, season);
      g.putImageData(im, 0, 0);
      out = { c, ox: sp.ox, oy: sp.oy, w: sp.w, h: sp.h };
    }
  } catch { out = null; }
  if (recoloured.size > 400) recoloured.clear();
  recoloured.set(ck, out);
  return out ?? sp;
}

/** The pixel work of `seasonTree`: only green pixels change (trunks and stones stay). */
export function repaint(d: Uint8ClampedArray | number[], w: number, h: number, season: 2 | 3): void {
  const cell = 10;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const a = d[i + 3];
      if (a < 20) continue;
      const r = d[i], gr = d[i + 1], b = d[i + 2];
      if (!(gr > r * 1.06 && gr >= b * 1.05)) continue;
      const lum = (r + gr + b) / 3;
      const hv = hash(Math.floor(x / cell), Math.floor(y / cell), season);
      if (season === 2) {
        if (hv < 0.3) { d[i] = Math.min(255, lum * 1.55 + 30); d[i + 1] = lum * 0.95 + 10; d[i + 2] = lum * 0.25; } // orange
        else if (hv < 0.52) { d[i] = Math.min(255, lum * 1.5 + 10); d[i + 1] = lum * 0.5; d[i + 2] = lum * 0.28; } // red
        else if (hv < 0.8) { d[i] = Math.min(255, lum * 1.45 + 25); d[i + 1] = Math.min(255, lum * 1.3 + 15); d[i + 2] = lum * 0.35; } // yellow
        else { d[i] = Math.min(255, r * 1.25 + 20); d[i + 1] = gr * 0.95; d[i + 2] = b * 0.7; } // still half green
      } else if (hv < 0.62) {
        // snow on the leaves (more on the upper part of the picture, where the sky is)
        const m = Math.min(0.92, 0.55 + 0.45 * (1 - y / h));
        d[i] = r + (244 - r) * m; d[i + 1] = gr + (248 - gr) * m; d[i + 2] = b + (255 - b) * m;
      } else {
        // bare, cold leaves: duller
        d[i] = r * 0.8 + lum * 0.2; d[i + 1] = gr * 0.82 + lum * 0.18; d[i + 2] = b * 0.9 + lum * 0.2;
      }
    }
  }
}
