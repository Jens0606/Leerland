// The ground of the zoo, baked in chunks of 6 by 6 tiles: every ground type melts softly into its
// neighbour, paths get a kerb and a soft shade on the grass beside them, water gets a wet shore and
// foam, and the grass has tufts and flowers. A chunk is drawn once (at most a few per frame) and then
// stamped; the water tiles (they move) are the only ground drawn live. Land outside the fence is a
// mottled meadow with the odd pond, so that the zoo does not float on a flat colour.
import { fromIso, toIso } from '../farm/iso';
import { sprite, stamp } from './sprites';
import { drawTerrain, terrainColour, uniformGround } from './art/terrain';
import { ball, hash, mix, shade, stroke } from './art/kit';
import { fancy, vnoise } from './gfx';

type G = CanvasRenderingContext2D;

/** a chunk is a rectangle of the picture, 512 by 256 pixels (so that every pixel of it is ground) */
const CW = 512;
const CHH = 256;
const MAX_CHUNKS = 80;
/** how far (in tiles) the meadow reaches beyond the land that belongs to the zoo */
export const MEADOW = 14;

export interface GroundSrc {
  /** the art kind of a tile ('grass', 'path-brick', 'water-deep' ...), or '' when it is outside the zoo */
  kindAt(x: number, y: number): string;
}

const isWater = (k: string): boolean => k.startsWith('water');
const isPath = (k: string): boolean => k.startsWith('path-') || k === 'plaza';
const RANK: Record<string, number> = { meadow: -1, grass: 0, forest: 1, savanna: 2, wetland: 3, jungle: 4, mud: 5, desert: 6, rock: 7, snow: 8, ice: 9 };

/** What lies beyond the fence: a meadow, with a pond here and there. */
export function outsideKind(x: number, y: number): string {
  const n = vnoise(x / 5 + 3.1, y / 5 + 7.7, 5) * 0.65 + vnoise(x / 2.2 + 9.1, y / 2.2 + 1.3, 6) * 0.35;
  if (n > 0.7) return n > 0.78 ? 'water-deep' : 'water-shallow';
  if (n > 0.665) return 'desert';
  return 'meadow';
}

interface Chunk {
  base: HTMLCanvasElement;
  top: HTMLCanvasElement | null;
  water: Array<[number, number, string]>;
  sig: number;
  res: number;
  /** made without the fine details (tufts, patches): for a picture seen from far */
  lo: boolean;
  used: number;
  stale: boolean;
  cx: number;
  cy: number;
}
const chunks = new Map<string, Chunk>();
let frameNo = 0;
let lastCheck = -9;
let forced = true;

/** The ground changed (something was built, bought or painted): look again at what is on screen. */
export function groundChanged(): void {
  forced = true;
}
export function resetGround(): void {
  chunks.clear();
  forced = true;
}

const kindId = new Map<string, number>();
const idOf = (k: string): number => {
  let n = kindId.get(k);
  if (n === undefined) { n = kindId.size + 1; kindId.set(k, n); }
  return n;
};
/** The tiles that touch the chunk (cx, cy), with a one tile margin. */
function tilesOf(cx: number, cy: number): Array<[number, number]> {
  const X0 = cx * CW;
  const Y0 = cy * CHH;
  const out: Array<[number, number]> = [];
  const f = [fromIso(X0 - 34, Y0 - 34), fromIso(X0 + CW + 34, Y0 - 34), fromIso(X0 - 34, Y0 + CHH + 34), fromIso(X0 + CW + 34, Y0 + CHH + 34)];
  const x0 = Math.floor(Math.min(...f.map((q) => q.x))) - 1;
  const x1 = Math.ceil(Math.max(...f.map((q) => q.x))) + 1;
  const y0 = Math.floor(Math.min(...f.map((q) => q.y))) - 1;
  const y1 = Math.ceil(Math.max(...f.map((q) => q.y))) + 1;
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const px = (x - y) * 32;
      const py = (x + y) * 16;
      if (px + 32 <= X0 || px - 32 >= X0 + CW || py + 32 <= Y0 || py >= Y0 + CHH) continue;
      out.push([x, y]);
    }
  }
  return out;
}
function signature(src: GroundSrc, tiles: Array<[number, number]>): number {
  let h = 7;
  for (const [x, y] of tiles) h = (Math.imul(h, 31) + idOf(src.kindAt(x, y))) | 0;
  return h;
}

/** One ground tile of a kind (the same colour for every tile of it), stamped from a small cached picture. */
function tilePic(g: G, art: string, seed: number, x: number, y: number): void {
  const p = toIso(x, y);
  const sp = sprite(`gt:${art}:${seed}`, 76, 52, 38, 14, (gg) => {
    uniformGround(true);
    try { drawTerrain(gg, art, 0, 0, 1, seed, 0); } finally { uniformGround(false); }
  });
  if (sp) stamp(g, sp, p.x, p.y);
  else drawTerrain(g, art, p.x, p.y, 1, seed, 0);
}

const tileSeed = (x: number, y: number): number => {
  let n = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) % 12;
};

/** Sets the drawing to a tile's own picture (u and v in 0..1 along its two edges) and clips to it. */
function inTile(g: G, x: number, y: number): void {
  const p = toIso(x, y);
  g.save();
  g.translate(p.x, p.y);
  g.transform(32, 16, -32, 16, 0, 0);
  g.beginPath();
  g.rect(0, 0, 1, 1);
  g.clip();
}

/** The four edges of a tile as [dx, dy, edge point (u, v), the way inwards (du, dv), the direction along the edge]. */
const EDGES: Array<[number, number, number, number, number, number, number, number]> = [
  [1, 0, 1, 0.5, -1, 0, 0, 1],
  [0, 1, 0.5, 1, 0, -1, 1, 0],
  [-1, 0, 0, 0.5, 1, 0, 0, 1],
  [0, -1, 0.5, 0, 0, 1, 1, 0],
];

/** A soft, uneven band along one edge of a tile (in tile coordinates), a bit of colour that fades inwards. */
function band(g: G, e: (typeof EDGES)[number], colour: string, alpha: number, depth: number, seed: number, blobs = true): void {
  const [, , px, py, ix, iy, ax, ay] = e;
  const x0 = px;
  const y0 = py;
  const grad = g.createLinearGradient(x0, y0, x0 + ix * depth, y0 + iy * depth);
  grad.addColorStop(0, colour.replace('A', String(alpha)));
  grad.addColorStop(1, colour.replace('A', '0'));
  g.fillStyle = grad;
  g.fillRect(0, 0, 1, 1);
  if (!blobs) return;
  for (let i = 0; i < 4; i++) {
    const t = (i + 0.3 + hash(seed, i, 3) * 0.5) / 4;
    const cx = x0 - ax * 0.5 + ax * t;
    const cy = y0 - ay * 0.5 + ay * t;
    const r = depth * (0.9 + hash(seed, i, 9) * 0.9);
    const rg = g.createRadialGradient(cx, cy, 0, cx, cy, r);
    rg.addColorStop(0, colour.replace('A', String(alpha * 0.9)));
    rg.addColorStop(1, colour.replace('A', '0'));
    g.fillStyle = rg;
    g.fillRect(cx - r, cy - r, r * 2, r * 2);
  }
}
const rgba = (hex: string): string => {
  const m = mix(hex, hex, 0);
  return m.replace('rgb(', 'rgba(').replace(')', ',A)');
};

const TUFT_GRASS = ['#6fb23f', '#a6dd6e'];
function tufts(g: G, kind: string, x: number, y: number): void {
  const p = toIso(x, y);
  const r = (n: number) => hash(x * 7 + 3, y * 13 + 5, n);
  const at = (u: number, v: number): [number, number] => [p.x + (u - v) * 32, p.y + (u + v) * 16];
  const leafy = kind === 'grass' || kind === 'meadow' || kind === 'wetland' || kind === 'forest';
  const dry = kind === 'savanna';
  if (leafy || dry) {
    const nT = r(1) > 0.45 ? 2 : r(2) > 0.5 ? 1 : 0;
    for (let i = 0; i < nT; i++) {
      const [cx, cy] = at(0.2 + r(10 + i) * 0.6, 0.2 + r(20 + i) * 0.6);
      const dark = dry ? '#a08a34' : kind === 'forest' ? '#3f7d36' : TUFT_GRASS[0];
      const light = dry ? '#e6d27e' : kind === 'forest' ? '#78b45c' : TUFT_GRASS[1];
      for (let b = -2; b <= 2; b++) {
        stroke(g, [[cx + b * 1.5, cy], [cx + b * 2.2 + (b % 2 ? 0.7 : -0.5), cy - 4.5 - (2 - Math.abs(b)) * 1.1]], b % 2 ? dark : light, 1.25);
      }
    }
  }
  if ((kind === 'grass' || kind === 'meadow') && r(3) > 0.82) {
    const cols = [['#ffffff', '#ffe066'], ['#ff8fb1', '#fff3a0'], ['#ffd54a', '#ffffff'], ['#b39dff', '#fff3a0']][Math.floor(r(4) * 4)];
    const n = 2 + Math.floor(r(5) * 3);
    const [cx, cy] = at(0.3 + r(6) * 0.4, 0.3 + r(7) * 0.4);
    for (let i = 0; i < n; i++) {
      const fx = cx + (hash(x, y, 30 + i) - 0.5) * 11;
      const fy = cy + (hash(x, y, 40 + i) - 0.5) * 5;
      stroke(g, [[fx, fy], [fx, fy - 3]], '#4f9a38', 0.9);
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2;
        ball(g, fx + Math.cos(a) * 1.35, fy - 3.6 + Math.sin(a) * 0.9, 1.05, cols[0], 0);
      }
      ball(g, fx, fy - 3.6, 0.8, cols[1], 0);
    }
  }
  if (kind === 'forest' && r(8) > 0.9) {
    const [cx, cy] = at(0.35 + r(11) * 0.3, 0.35 + r(12) * 0.3);
    stroke(g, [[cx, cy], [cx, cy - 2.2]], '#f1e6cf', 1.2);
    g.fillStyle = '#d8553f';
    g.beginPath(); g.ellipse(cx, cy - 2.6, 2.2, 1.3, 0, Math.PI, 0); g.fill();
    ball(g, cx - 0.6, cy - 3.2, 0.45, '#fff', 0);
  }
  if ((kind === 'savanna' || kind === 'desert' || kind === 'rock' || kind === 'mud') && r(9) > 0.8) {
    const [cx, cy] = at(0.25 + r(13) * 0.5, 0.25 + r(14) * 0.5);
    g.fillStyle = 'rgba(40,30,20,0.18)';
    g.beginPath(); g.ellipse(cx + 1, cy + 0.8, 3.2, 1.3, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = kind === 'mud' ? '#8a6a48' : '#b8a888';
    g.beginPath(); g.ellipse(cx, cy, 3, 1.7, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.35)';
    g.beginPath(); g.ellipse(cx - 0.8, cy - 0.6, 1.4, 0.6, 0, 0, Math.PI * 2); g.fill();
  }
}

/** Bakes the chunk (cx, cy). */
function bake(src: GroundSrc, cx: number, cy: number, scale: number, lo: boolean): Chunk | null {
  uniformGround(true);
  try { return bakeChunk(src, cx, cy, scale, lo); } finally { uniformGround(false); }
}
function bakeChunk(src: GroundSrc, cx: number, cy: number, scale: number, lo: boolean): Chunk | null {
  if (typeof document === 'undefined') return null;
  const minX = cx * CW;
  const minY = cy * CHH;
  const base = document.createElement('canvas');
  base.width = Math.ceil(CW * scale);
  base.height = Math.ceil(CHH * scale);
  const g = base.getContext('2d');
  if (!g) return null;
  g.scale(scale, scale);
  g.translate(-minX, -minY);
  const all = tilesOf(cx, cy);
  let top: HTMLCanvasElement | null = null;
  let tg: G | null = null;
  const water: Array<[number, number, string]> = [];
  const tiles: Array<[number, number, string]> = [];
  for (const [x, y] of all) tiles.push([x, y, src.kindAt(x, y)]);
  const art = (k: string): string => (k === 'meadow' ? 'grass' : k);

  // 1. land
  for (const [x, y, k] of tiles) {
    if (isPath(k) || isWater(k)) continue;
    tilePic(g, art(k), tileSeed(x, y), x, y);
  }
  // 2. large soft patches of lighter and darker colour over the land (only where there is ground)
  if (!lo) {
  g.save();
  g.globalCompositeOperation = 'source-atop';
  // (placed on a grid of the whole picture, so that a patch carries on across the edge of a chunk)
  const CELLW = 160;
  const CELLH = 80;
  for (let gy = Math.floor((minY - 190) / CELLH); gy <= Math.floor((minY + CHH + 190) / CELLH); gy++) {
    for (let gx = Math.floor((minX - 190) / CELLW); gx <= Math.floor((minX + CW + 190) / CELLW); gx++) {
      for (let i = 0; i < 3; i++) {
        const big = i === 0;
        const bx = (gx + hash(gx, gy, i * 5 + 1)) * CELLW;
        const by = (gy + hash(gx, gy, i * 5 + 2)) * CELLH;
        const rr = (big ? 1.4 + hash(gx, gy, i * 5 + 3) * 2.4 : 0.5 + hash(gx, gy, i * 5 + 3) * 0.9) * 45;
        const light = big ? vnoise(bx / 90, by / 90, 2) > 0.5 : hash(gx, gy, i * 5 + 4) > 0.5;
        g.save();
        g.translate(bx, by);
        g.scale(1, 0.5);
        const grad = g.createRadialGradient(0, 0, 0, 0, 0, rr);
        grad.addColorStop(0, light ? 'rgba(255,255,190,0.085)' : 'rgba(30,80,20,0.1)');
        grad.addColorStop(1, light ? 'rgba(255,255,190,0)' : 'rgba(30,80,20,0)');
        g.fillStyle = grad;
        g.fillRect(-rr, -rr, rr * 2, rr * 2);
        g.restore();
      }
    }
  }
  g.restore();
  }
  // outside the fence the meadow is a little deeper and quieter
  for (const [x, y, k] of tiles) {
    if (k !== 'meadow') continue;
    inTile(g, x, y);
    g.fillStyle = `rgba(52,110,48,${(0.1 + vnoise(x * 0.3, y * 0.3, 9) * 0.12).toFixed(3)})`;
    g.fillRect(0, 0, 1, 1);
    g.restore();
  }
  // 3. water: smooth colour (no tile outlines), a lighter shallows next to the shore, soft streaks of light
  for (const [x, y, k] of tiles) {
    if (!isWater(k)) continue;
    const deep = k === 'water-deep';
    const p = toIso(x, y);
    const n = vnoise(x * 0.5, y * 0.5, 4);
    g.beginPath();
    g.moveTo(p.x, p.y - 0.8); g.lineTo(p.x + 32.8, p.y + 16); g.lineTo(p.x, p.y + 32.8); g.lineTo(p.x - 32.8, p.y + 16);
    g.closePath();
    g.fillStyle = deep ? mix('#2a7cc2', '#3a98d6', n * 0.8) : mix('#62c4e6', '#86dcf2', n * 0.9);
    g.fill();
    { const mx = (x - y) * 32; const my = (x + y) * 16 + 16; if (mx >= minX && mx < minX + CW && my >= minY && my < minY + CHH) water.push([x, y, k]); }
  }
  for (const [x, y, k] of tiles) {
    if (!isWater(k)) continue;
    for (const e of EDGES) {
      const nk = src.kindAt(x + e[0], y + e[1]);
      if (nk && isWater(nk) && nk === k) continue;
      inTile(g, x, y);
      if (nk && isWater(nk)) band(g, e, 'rgba(120,205,235,A)', 0.55, 0.3, tileSeed(x, y) + 3, false);
      else band(g, e, 'rgba(170,236,244,A)', 0.7, 0.42, tileSeed(x, y) + 3);
      g.restore();
    }
    for (let i = 0; i < 2; i++) {
      const q = toIso(x + 0.2 + hash(x, y, 60 + i) * 0.6, y + 0.2 + hash(x, y, 70 + i) * 0.6);
      stroke(g, [[q.x - 5, q.y], [q.x + 5, q.y - 0.6]], k === 'water-deep' ? 'rgba(180,225,255,0.22)' : 'rgba(255,255,255,0.3)', 1);
    }
  }
  // 4. ground melts into ground, wet sand at the water, soft shade beside paths
  for (const [x, y, k] of tiles) {
    if (isPath(k) || isWater(k)) continue;
    const rk = RANK[k] ?? 0;
    for (const e of EDGES) {
      const nk = src.kindAt(x + e[0], y + e[1]);
      if (!nk || nk === k) continue;
      if (isWater(nk)) {
        inTile(g, x, y);
        const dry = k === 'snow' || k === 'ice';
        band(g, e, dry ? 'rgba(150,185,215,A)' : 'rgba(112,88,50,A)', dry ? 0.35 : 0.42, 0.26, tileSeed(x, y) + 40);
        band(g, e, 'rgba(60,45,25,A)', dry ? 0.1 : 0.28, 0.09, 0, false);
        g.restore();
      } else if (isPath(nk)) {
        inTile(g, x, y);
        band(g, e, 'rgba(30,40,14,A)', 0.26, 0.2, 0, false);
        g.restore();
      } else if ((RANK[nk] ?? 0) > rk) {
        inTile(g, x, y);
        band(g, e, rgba(terrainColour(art(nk))), 0.95, 0.34, tileSeed(x + e[0] * 3, y + e[1] * 5));
        g.restore();
      }
    }
  }
  // 5. tufts, flowers, mushrooms, pebbles
  if (!lo) for (const [x, y, k] of tiles) if (!isPath(k) && !isWater(k)) tufts(g, k, x, y);
  // 6. paths with a kerb
  for (const [x, y, k] of tiles) {
    if (!isPath(k)) continue;
    tilePic(g, k, tileSeed(x, y), x, y);
  }
  for (const [x, y, k] of tiles) {
    if (!isPath(k)) continue;
    const col = terrainColour(k);
    for (const e of EDGES) {
      const nk = src.kindAt(x + e[0], y + e[1]);
      if (nk && isPath(nk)) continue;
      inTile(g, x, y);
      band(g, e, rgba(shade(col, 0.68)), 0.95, 0.075, 0, false);
      band(g, e, 'rgba(255,255,240,A)', 0.0 + 0.32, 0.03, 0, false);
      g.restore();
    }
  }
  // 7. foam where the water meets the land
  for (const [x, y, k] of tiles) {
    if (!isWater(k)) continue;
    for (const e of EDGES) {
      const nk = src.kindAt(x + e[0], y + e[1]);
      if (nk && isWater(nk)) continue;
      if (!top) {
        top = document.createElement('canvas');
        top.width = base.width;
        top.height = base.height;
        tg = top.getContext('2d');
        if (tg) { tg.scale(scale, scale); tg.translate(-minX, -minY); }
      }
      if (!tg) continue;
      inTile(tg, x, y);
      band(tg, e, 'rgba(255,255,255,A)', 0.8, 0.2, tileSeed(x, y) + 7);
      band(tg, e, 'rgba(255,255,255,A)', 0.9, 0.045, 0, false);
      tg.restore();
    }
  }
  return { base, top, water, sig: signature(src, all), res: scale, lo, used: frameNo, stale: false, cx, cy };
}

/** One water tile, live: a ripple or two and a glint, each tile on its own beat (cheap: a few strokes). */
export function waterLive(g: G, x: number, y: number, kind: string, t: number): void {
  const c = toIso(x + 0.5, y + 0.5);
  const deep = kind === 'water-deep';
  const h0 = hash(x, y, 91);
  const ph = (t * 0.45 + h0) % 1;
  const rx = 3 + ph * 9;
  g.globalAlpha = Math.sin(ph * Math.PI) * (deep ? 0.3 : 0.5);
  g.strokeStyle = '#ffffff';
  g.lineWidth = 1;
  g.beginPath();
  g.ellipse(c.x + (hash(x, y, 92) - 0.5) * 20, c.y + (hash(x, y, 93) - 0.5) * 8, rx, rx * 0.45, 0, 0, Math.PI * 2);
  g.stroke();
  if (fancy()) {
    const ph2 = (t * 0.33 + hash(x, y, 94)) % 1;
    g.globalAlpha = Math.sin(ph2 * Math.PI) * (deep ? 0.25 : 0.4);
    const rr = 2 + ph2 * 7;
    g.beginPath();
    g.ellipse(c.x + (hash(x, y, 95) - 0.5) * 22, c.y + (hash(x, y, 96) - 0.5) * 10, rr, rr * 0.45, 0, 0, Math.PI * 2);
    g.stroke();
  }
  const s = Math.sin(t * 2.1 + h0 * 6.3);
  if (s > 0.55) {
    const q = (s - 0.55) * 2.2;
    const gx = c.x + (hash(x, y, 97) - 0.5) * 24;
    const gy = c.y + (hash(x, y, 98) - 0.5) * 10;
    g.globalAlpha = Math.min(1, q);
    g.strokeStyle = '#fff';
    g.beginPath();
    g.moveTo(gx - 2.2, gy); g.lineTo(gx + 2.2, gy); g.moveTo(gx, gy - 2.2); g.lineTo(gx, gy + 2.2);
    g.stroke();
  }
  g.globalAlpha = 1;
}

export interface GroundView {
  /** the part of the picture on the screen (picture pixels) */
  px: { x0: number; y0: number; x1: number; y1: number };
  /** the land of the zoo: its bounds in tiles */
  land: { x0: number; y0: number; x1: number; y1: number };
  t: number;
  /** a function that draws one live water tile (the caller caches it) */
  water: (x: number, y: number, art: string) => void;
  far: boolean;
  zoom: number;
}

/**
 * Draws the ground under everything: the baked chunks, then the live water, then the foam.
 * (The chunks are made a few at a time, so that a big zoo does not stall a frame.)
 */
export function drawGround(g: G, src: GroundSrc, gv: GroundView): void {
  frameNo++;
  // sharper pictures when zoomed in, lighter ones when zoomed out (old ones stay on screen until the new ones are ready)
  const wantLo = gv.zoom < 0.55;
  const want = wantLo ? 0.75 : !fancy() ? 1 : gv.zoom < 1.2 ? 1.5 : 2;
  const { px, land } = gv;
  const cx0 = Math.floor(px.x0 / CW);
  const cx1 = Math.floor(px.x1 / CW);
  const cy0 = Math.floor(px.y0 / CHH);
  const cy1 = Math.floor(px.y1 / CHH);
  const now = typeof performance !== 'undefined' ? performance.now() : 0;
  const check = forced || now - lastCheck > 700;
  if (check) { lastCheck = now; forced = false; }
  let budget = 4;
  const vis: Chunk[] = [];
  for (let cy = cy0; cy <= cy1; cy++) {
    for (let cx = cx0; cx <= cx1; cx++) {
      // only where there is land or meadow near it
      const f = [fromIso(cx * CW, cy * CHH), fromIso((cx + 1) * CW, cy * CHH), fromIso(cx * CW, (cy + 1) * CHH), fromIso((cx + 1) * CW, (cy + 1) * CHH)];
      if (Math.max(...f.map((q) => q.x)) < land.x0 - MEADOW || Math.min(...f.map((q) => q.x)) > land.x1 + MEADOW || Math.max(...f.map((q) => q.y)) < land.y0 - MEADOW || Math.min(...f.map((q) => q.y)) > land.y1 + MEADOW) continue;
      const kk = `${cx},${cy}`;
      let c = chunks.get(kk);
      if (c && check && !c.stale && signature(src, tilesOf(cx, cy)) !== c.sig) c.stale = true;
      if ((!c || c.stale || (!wantLo && (c.lo || (c.res !== want && Math.abs(c.res - want) > (want > c.res ? 0.1 : 0.6))))) && budget > 0) {
        const n = bake(src, cx, cy, want, wantLo);
        budget--;
        if (n) { chunks.set(kk, n); c = n; }
      }
      if (c) {
        c.used = frameNo;
        vis.push(c);
      } else {
        for (const [x, y] of tilesOf(cx, cy)) {
          const k = src.kindAt(x, y);
          const a = toIso(x, y);
          g.beginPath();
          g.moveTo(a.x, a.y); g.lineTo(a.x + 32, a.y + 16); g.lineTo(a.x, a.y + 32); g.lineTo(a.x - 32, a.y + 16);
          g.closePath();
          g.fillStyle = terrainColour(k === 'meadow' ? 'grass' : k || 'grass');
          g.fill();
        }
      }
    }
  }
  if (chunks.size > MAX_CHUNKS) {
    const old = [...chunks.entries()].sort((a, b) => a[1].used - b[1].used).slice(0, chunks.size - MAX_CHUNKS + 8);
    for (const [k] of old) chunks.delete(k);
  }
  for (const c of vis) g.drawImage(c.base, c.cx * CW, c.cy * CHH, CW + 0.6, CHH + 0.6);
  if (!gv.far) for (const c of vis) for (const [x, y, k] of c.water) gv.water(x, y, k);
  const pulse = 0.82 + (fancy() ? Math.sin(gv.t * 1.6) * 0.14 : 0);
  g.globalAlpha = pulse;
  for (const c of vis) if (c.top) g.drawImage(c.top, c.cx * CW, c.cy * CHH, CW + 0.6, CHH + 0.6);
  g.globalAlpha = 1;
}
