// Ground tiles, paths and fences of the zoo, in the angled view. A tile is a
// diamond 64 wide and 32 high; (x, y) is its top corner (see iso.ts toIso).
import { type Ctx, type Pt, P, ball, box, hash, oval, poly, shade, stroke } from './kit';

export const TERRAIN_KINDS = [
  'grass', 'savanna', 'forest', 'jungle', 'desert', 'snow', 'rock', 'mud', 'wetland', 'ice',
  'water-shallow', 'water-deep', 'path-dirt', 'path-stone', 'path-brick', 'path-boardwalk', 'plaza',
] as const;
export type TerrainKind = (typeof TERRAIN_KINDS)[number];

const BASE: Record<TerrainKind, string[]> = {
  grass: ['#8fcf5a', '#86c850', '#97d462', '#8ccb57'],
  savanna: ['#c8b45a', '#c0ac52', '#d0bc62', '#c4b05a'],
  forest: ['#5a9a48', '#528f42', '#62a24e', '#589544'],
  jungle: ['#2f8a3c', '#2a8038', '#369444', '#2d843a'],
  desert: ['#eed596', '#e8cd8c', '#f2dca2', '#ecd392'],
  snow: ['#f2f8fc', '#e8f2f8', '#f6fafd', '#ecf4fa'],
  rock: ['#9a968e', '#928e86', '#a29e96', '#96928a'],
  mud: ['#7a5a38', '#725232', '#82603c', '#765636'],
  wetland: ['#6a9a58', '#628f50', '#72a25e', '#68964f'],
  ice: ['#cfeaf6', '#c4e4f2', '#d8f0fa', '#cae6f4'],
  'water-shallow': ['#7ad0ec', '#72c8e6', '#84d6f0', '#78ccea'],
  'water-deep': ['#2f86c8', '#2a7cc0', '#3490d0', '#2e82c4'],
  'path-dirt': ['#c8a774', '#c0a06c', '#d0af7c', '#c4a470'],
  'path-stone': ['#b8b4ac', '#b0aca4', '#c0bcb4', '#b4b0a8'],
  'path-brick': ['#b86a4a', '#b0644a', '#c07250', '#b46a48'],
  'path-boardwalk': ['#a8743c', '#a06c38', '#b07c44', '#a47038'],
  plaza: ['#d8d2c4', '#d0cabc', '#e0dacc', '#d4cec0'],
};

/** What a tile's colour is without any detail (for minimaps and the like). */
export const terrainColour = (kind: string): string => (BASE as Record<string, string[]>)[kind]?.[0] ?? '#8fcf5a';

function diamond(ctx: Ctx, fill: string): void {
  poly(ctx, [P(0, 0), P(1, 0), P(1, 1), P(0, 1)], fill);
}
function clipDiamond(ctx: Ctx): void {
  ctx.beginPath();
  const pts = [P(0, 0), P(1, 0), P(1, 1), P(0, 1)];
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (const p of pts.slice(1)) ctx.lineTo(p[0], p[1]);
  ctx.closePath();
  ctx.clip();
}
/** A point in the tile (u, v in 0..1) as picture coordinates. */
const at = (u: number, v: number): Pt => P(u, v);

/** While on, every tile of a kind has the same base colour (the zoo's ground blends tiles into each other with soft patches instead). */
let uniform = false;
export const uniformGround = (on: boolean): void => { uniform = on; };

export function terrainTile(ctx: Ctx, kind: string, seed = 0, t = 0): void {
  const k = (kind in BASE ? kind : 'grass') as TerrainKind;
  const list = BASE[k];
  const r = (n: number) => hash(seed, n, 11);
  diamond(ctx, uniform ? list[0] : list[Math.floor(r(0) * list.length)]);
  ctx.save();
  clipDiamond(ctx);
  const base = list[0];
  switch (k) {
    case 'grass':
      for (let i = 0; i < 9; i++) { const [x, y] = at(0.1 + r(i + 1) * 0.8, 0.1 + r(i + 20) * 0.8); stroke(ctx, [[x, y], [x - 1.4, y - 4.2]], shade(base, 0.82), 1.2); stroke(ctx, [[x + 2.5, y + 0.5], [x + 3.4, y - 3.4]], shade(base, 0.86), 1.2); }
      if (r(40) > 0.8) { const [x, y] = at(0.3 + r(41) * 0.4, 0.3 + r(42) * 0.4); ball(ctx, x, y - 1.5, 1.6, r(43) > 0.5 ? '#fff6a8' : '#ffffff', 0); }
      break;
    case 'savanna':
      for (let i = 0; i < 10; i++) { const [x, y] = at(0.1 + r(i + 1) * 0.8, 0.1 + r(i + 20) * 0.8); stroke(ctx, [[x, y], [x - 1, y - 6]], '#e0cc78', 1.1); stroke(ctx, [[x + 1.4, y], [x + 2.8, y - 5]], '#a8963e', 1.1); stroke(ctx, [[x + 3, y + 0.5], [x + 2, y - 5.5]], '#d8c46c', 1); }
      for (let i = 0; i < 4; i++) { const [x, y] = at(0.15 + r(i + 60) * 0.7, 0.15 + r(i + 70) * 0.7); ball(ctx, x, y, 1.1, '#8a7a3a', 0); }
      break;
    case 'forest':
      for (let i = 0; i < 9; i++) { const [x, y] = at(0.1 + r(i + 1) * 0.8, 0.1 + r(i + 20) * 0.8); oval(ctx, x, y, 2.4, 1.2, i % 3 ? '#8a6a3a' : '#b0802e', r(i) * 3); }
      for (let i = 0; i < 4; i++) { const [x, y] = at(0.2 + r(i + 80) * 0.6, 0.2 + r(i + 90) * 0.6); ball(ctx, x, y - 1, 1.7, '#7ab860', 0); ball(ctx, x + 2, y, 1.5, '#7ab860', 0); }
      break;
    case 'jungle':
      for (let i = 0; i < 5; i++) { const [x, y] = at(0.15 + r(i + 1) * 0.7, 0.15 + r(i + 20) * 0.7); for (const a of [-0.8, 0, 0.8]) stroke(ctx, [[x, y], [x + Math.sin(a) * 6, y - 3 - Math.cos(a) * 2]], i % 2 ? '#48b04e' : '#58c058', 2.2); }
      for (let i = 0; i < 4; i++) { const [x, y] = at(0.1 + r(i + 50) * 0.8, 0.1 + r(i + 60) * 0.8); oval(ctx, x, y, 4, 1.8, '#1f6a2c'); }
      if (r(99) > 0.75) { const [x, y] = at(0.5, 0.5); ball(ctx, x, y - 2, 1.6, '#e8442a', 0); }
      break;
    case 'desert':
      for (let i = 0; i < 3; i++) { const [x, y] = at(0.12, 0.25 + i * 0.28); const [x2, y2] = at(0.88, 0.25 + i * 0.28 - 0.1); ctx.strokeStyle = 'rgba(190,150,80,0.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo((x + x2) / 2, (y + y2) / 2 - 3 + r(i) * 2, x2, y2); ctx.stroke(); }
      for (let i = 0; i < 3; i++) { const [x, y] = at(0.2 + r(i + 30) * 0.6, 0.2 + r(i + 40) * 0.6); ball(ctx, x, y, 1.1, '#b8a070', 0); }
      break;
    case 'snow':
      for (let i = 0; i < 4; i++) { const [x, y] = at(0.15 + r(i + 1) * 0.7, 0.15 + r(i + 9) * 0.7); oval(ctx, x, y + 1, 7, 2.4, 'rgba(150,190,220,0.35)'); }
      for (let i = 0; i < 5; i++) { const [x, y] = at(0.1 + r(i + 30) * 0.8, 0.1 + r(i + 40) * 0.8); const s = 0.5 + Math.sin(t * 3 + i * 2) * 0.5; ball(ctx, x, y, 0.9 + s * 0.4, '#ffffff', 0); }
      break;
    case 'rock':
      for (let i = 0; i < 4; i++) { const [x, y] = at(0.15 + r(i + 1) * 0.7, 0.15 + r(i + 9) * 0.7); poly(ctx, [[x - 4, y + 1], [x - 2, y - 2], [x + 3, y - 2], [x + 4, y + 1], [x, y + 2.5]], i % 2 ? '#b0aca4' : '#8a867e'); }
      stroke(ctx, [at(0.2 + r(70) * 0.3, 0.2), at(0.5, 0.45), at(0.7, 0.5 + r(71) * 0.2)], 'rgba(60,58,54,0.4)', 1);
      break;
    case 'mud':
      for (let i = 0; i < 3; i++) { const [x, y] = at(0.2 + r(i + 1) * 0.6, 0.2 + r(i + 9) * 0.6); oval(ctx, x, y, 6, 2.2, '#5a3e22'); oval(ctx, x - 1, y - 0.8, 3, 0.9, 'rgba(255,230,180,0.3)'); }
      for (let i = 0; i < 4; i++) { const [x, y] = at(0.1 + r(i + 30) * 0.8, 0.1 + r(i + 40) * 0.8); ball(ctx, x, y, 1, '#94704a', 0); }
      break;
    case 'wetland':
      for (let i = 0; i < 2; i++) { const [x, y] = at(0.2 + r(i + 1) * 0.6, 0.25 + r(i + 9) * 0.5); oval(ctx, x, y, 7, 2.6, '#6aa8c0'); oval(ctx, x - 1, y - 0.6, 3.4, 0.9, 'rgba(255,255,255,0.4)'); }
      for (let i = 0; i < 5; i++) { const [x, y] = at(0.1 + r(i + 30) * 0.8, 0.1 + r(i + 40) * 0.8); stroke(ctx, [[x, y], [x - 0.5, y - 7]], '#4f8a3a', 1.1); if (i % 2) oval(ctx, x - 0.5, y - 8, 1.1, 2.6, '#7a4a22'); }
      break;
    case 'ice':
      stroke(ctx, [at(0.1, 0.4), at(0.4, 0.5), at(0.55, 0.3), at(0.9, 0.45)], 'rgba(255,255,255,0.8)', 1);
      stroke(ctx, [at(0.4, 0.5), at(0.5, 0.8)], 'rgba(255,255,255,0.7)', 1);
      poly(ctx, [at(0.2, 0.7), at(0.45, 0.6), at(0.38, 0.8)], 'rgba(255,255,255,0.35)');
      break;
    case 'water-shallow':
    case 'water-deep': {
      const deep = k === 'water-deep';
      if (!deep) { ctx.strokeStyle = 'rgba(232,210,150,0.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(...at(0, 0)); ctx.lineTo(...at(1, 0)); ctx.lineTo(...at(1, 1)); ctx.lineTo(...at(0, 1)); ctx.closePath(); ctx.stroke(); }
      for (let i = 0; i < 3; i++) {
        const ph = (t * 0.5 + r(i + 5) + i * 0.33) % 1;
        const [x, y] = at(0.2 + r(i + 1) * 0.6, 0.2 + r(i + 9) * 0.6);
        ctx.strokeStyle = `rgba(255,255,255,${deep ? 0.28 : 0.55} )`;
        ctx.globalAlpha = Math.sin(ph * Math.PI);
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.ellipse(x, y, 3 + ph * 7, (3 + ph * 7) * 0.45, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.globalAlpha = 1;
      }
      const s = Math.sin(t * 2 + r(50) * 6);
      if (s > 0.5) { const [x, y] = at(0.3 + r(51) * 0.4, 0.3 + r(52) * 0.4); stroke(ctx, [[x - 2, y], [x + 2, y]], '#fff', 0.9); stroke(ctx, [[x, y - 2], [x, y + 2]], '#fff', 0.9); }
      break;
    }
    case 'path-dirt':
      for (let i = 0; i < 8; i++) { const [x, y] = at(0.1 + r(i + 1) * 0.8, 0.1 + r(i + 20) * 0.8); ball(ctx, x, y, 1 + r(i + 40) * 0.8, i % 2 ? '#a88858' : '#dcc090', 0); }
      stroke(ctx, [at(0.2, 0.55), at(0.5, 0.45), at(0.8, 0.6)], 'rgba(120,90,50,0.25)', 1.2);
      break;
    case 'path-stone': {
      const ln = 'rgba(70,66,60,0.5)';
      stroke(ctx, [at(0.5, 0), at(0.5, 0.5), at(1, 0.5)], ln, 1);
      stroke(ctx, [at(0, 0.5), at(0.5, 0.5)], ln, 1);
      stroke(ctx, [at(0.25, 0.5), at(0.25, 1)], ln, 1);
      stroke(ctx, [at(0.75, 0.5), at(0.75, 1)], ln, 1);
      stroke(ctx, [at(0.5, 0), at(0.5, 0)], ln, 1);
      for (const [u, v] of [[0.25, 0.25], [0.75, 0.25], [0.12, 0.75], [0.5, 0.75], [0.88, 0.75]] as const) { const [x, y] = at(u, v); oval(ctx, x, y - 0.6, 5, 1.6, 'rgba(255,255,255,0.18)'); }
      break;
    }
    case 'path-brick': {
      const ln = 'rgba(70,30,20,0.55)';
      for (let i = 1; i < 6; i++) stroke(ctx, [at(0, i / 6), at(1, i / 6)], ln, 0.9);
      for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) { const u = ((i % 2) * 0.25) + j * 0.5; stroke(ctx, [at(u, i / 6), at(u, (i + 1) / 6)], ln, 0.9); }
      for (let i = 0; i < 6; i++) { const [x, y] = at(0.2 + r(i + 5) * 0.6, (i + 0.5) / 6); oval(ctx, x, y, 3, 1, 'rgba(255,255,255,0.12)'); }
      break;
    }
    case 'path-boardwalk': {
      for (let i = 0; i < 8; i++) { const v0 = i / 8; poly(ctx, [at(0, v0), at(1, v0), at(1, v0 + 0.11), at(0, v0 + 0.11)], i % 2 ? '#b07c44' : '#a47038'); stroke(ctx, [at(0, v0 + 0.11), at(1, v0 + 0.11)], 'rgba(40,20,5,0.5)', 0.9); }
      for (let i = 0; i < 8; i++) { const [x, y] = at(0.06, i / 8 + 0.05); ball(ctx, x, y, 0.7, '#4a3a2a', 0); const [x2, y2] = at(0.94, i / 8 + 0.05); ball(ctx, x2, y2, 0.7, '#4a3a2a', 0); }
      break;
    }
    case 'plaza':
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) poly(ctx, [at(i / 2 + 0.02, j / 2 + 0.02), at(i / 2 + 0.48, j / 2 + 0.02), at(i / 2 + 0.48, j / 2 + 0.48), at(i / 2 + 0.02, j / 2 + 0.48)], (i + j) % 2 ? '#e2dccf' : '#cfc9bb');
      break;
  }
  ctx.restore();
}

export function drawTerrain(ctx: Ctx, kind: string, x: number, y: number, scale = 1, seed = 0, t = 0): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  terrainTile(ctx, kind, seed, t);
  ctx.restore();
}

// ----- fences -----

export const FENCE_KINDS = ['wire', 'wood', 'stone', 'glass', 'moat', 'aviary'] as const;
export type FenceKind = (typeof FENCE_KINDS)[number];
/** Which sides of the tile have a fence: n is the upper right side, w the upper left, e the lower right, s the lower left. */
export interface FenceEdges {
  n?: boolean;
  e?: boolean;
  s?: boolean;
  w?: boolean;
}

type Edge = 'n' | 'e' | 's' | 'w';
const ENDS: Record<Edge, [Pt, Pt]> = {
  n: [[0, 0], [1, 0]],
  w: [[0, 0], [0, 1]],
  e: [[1, 0], [1, 1]],
  s: [[0, 1], [1, 1]],
};
const HEIGHT: Record<FenceKind, number> = { wire: 16, wood: 15, stone: 12, glass: 17, moat: 0, aviary: 40 };

function post(ctx: Ctx, kind: FenceKind, p: Pt): void {
  const h = HEIGHT[kind];
  const [x0, y0] = P(p[0], p[1], 0);
  const [x1, y1] = P(p[0], p[1], h);
  const col = kind === 'wood' ? '#8a5a30' : kind === 'glass' ? '#9aa8b4' : kind === 'aviary' ? '#6a7a8a' : '#7d8590';
  stroke(ctx, [[x0, y0], [x1, y1]], col, kind === 'aviary' ? 2.6 : kind === 'wood' ? 3.4 : 2.2);
  ball(ctx, x1, y1, kind === 'wood' ? 2.1 : 1.6, shade(col, 1.2), 0);
}

function segment(ctx: Ctx, kind: FenceKind, e: Edge): void {
  const [a, b] = ENDS[e];
  const h = HEIGHT[kind];
  const pa = (z: number): Pt => P(a[0], a[1], z);
  const pb = (z: number): Pt => P(b[0], b[1], z);
  switch (kind) {
    case 'wire': {
      poly(ctx, [pa(1), pb(1), pb(h), pa(h)], 'rgba(200,210,220,0.14)');
      ctx.strokeStyle = 'rgba(70,80,90,0.7)';
      ctx.lineWidth = 0.7;
      for (let i = 0; i <= 8; i++) { const u = i / 8; const p0 = P(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, 1); const p1 = P(a[0] + (b[0] - a[0]) * Math.min(1, u + 0.125), a[1] + (b[1] - a[1]) * Math.min(1, u + 0.125), h); ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke(); const p2 = P(a[0] + (b[0] - a[0]) * Math.min(1, u + 0.125), a[1] + (b[1] - a[1]) * Math.min(1, u + 0.125), 1); const p3 = P(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, h); ctx.beginPath(); ctx.moveTo(p2[0], p2[1]); ctx.lineTo(p3[0], p3[1]); ctx.stroke(); }
      stroke(ctx, [pa(h), pb(h)], '#7d8590', 1.6);
      stroke(ctx, [pa(1), pb(1)], '#7d8590', 1.2);
      break;
    }
    case 'wood': {
      for (const z of [5, 11]) stroke(ctx, [pa(z), pb(z)], '#b98b55', 2.6);
      for (const z of [5, 11]) stroke(ctx, [pa(z + 0.9), pb(z + 0.9)], 'rgba(255,255,255,0.18)', 0.8);
      for (const u of [0.5]) { const p = P(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, 0); const q = P(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, 12); stroke(ctx, [p, q], '#a67a45', 2.2); }
      break;
    }
    case 'glass': {
      poly(ctx, [pa(1), pb(1), pb(h), pa(h)], 'rgba(170,220,245,0.3)', 'rgba(255,255,255,0.45)');
      const mid = (z: number): Pt => P((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z);
      stroke(ctx, [mid(3), pa(h * 0.6)], 'rgba(255,255,255,0.55)', 1);
      stroke(ctx, [P(a[0] + (b[0] - a[0]) * 0.6, a[1] + (b[1] - a[1]) * 0.6, 3), P(a[0] + (b[0] - a[0]) * 0.8, a[1] + (b[1] - a[1]) * 0.8, h * 0.6)], 'rgba(255,255,255,0.45)', 1);
      stroke(ctx, [pa(h), pb(h)], '#9aa8b4', 1.8);
      stroke(ctx, [pa(1), pb(1)], '#9aa8b4', 1.4);
      break;
    }
    case 'aviary': {
      poly(ctx, [pa(1), pb(1), pb(h), pa(h)], 'rgba(190,210,225,0.12)');
      ctx.strokeStyle = 'rgba(80,95,110,0.55)';
      ctx.lineWidth = 0.6;
      for (let i = 0; i <= 12; i++) { const u = i / 12; const p0 = P(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, 1); const p1 = P(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, h); ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke(); }
      for (let z = 5; z < h; z += 5) { ctx.beginPath(); ctx.moveTo(...pa(z)); ctx.lineTo(...pb(z)); ctx.stroke(); }
      stroke(ctx, [pa(h), pb(h)], '#6a7a8a', 2);
      stroke(ctx, [pa(1), pb(1)], '#6a7a8a', 1.6);
      break;
    }
    case 'stone': {
      // a low wall: a slab along the edge on the inside of the tile
      const t = 0.12;
      const [x, y, w, d] = e === 'n' ? [0, 0, 1, t] : e === 's' ? [0, 1 - t, 1, t] : e === 'w' ? [0, 0, t, 1] : [1 - t, 0, t, 1];
      box(ctx, x, y, w, d, h, { top: '#c8c4bc', left: '#a8a49c', right: '#8a867e' });
      const n = 4;
      for (let i = 1; i < n; i++) { const u = i / n; const [lx, ly] = e === 'n' || e === 's' ? [x + u, y + d] : [x + w, y + u]; stroke(ctx, [P(lx, ly, 1), P(lx, ly, h - 1)], 'rgba(60,56,50,0.35)', 0.8); }
      stroke(ctx, e === 'n' || e === 's' ? [P(x, y + d, h * 0.5), P(x + w, y + d, h * 0.5)] : [P(x + w, y, h * 0.5), P(x + w, y + d, h * 0.5)], 'rgba(60,56,50,0.3)', 0.8);
      break;
    }
    case 'moat':
      break;
  }
}

function moat(ctx: Ctx, edges: FenceEdges): void {
  const w = 0.26;
  const rim = 0.04;
  const strips: Array<[Edge, number, number, number, number]> = [
    ['n', 0, 0, 1, w], ['s', 0, 1 - w, 1, w], ['w', 0, 0, w, 1], ['e', 1 - w, 0, w, 1],
  ];
  const sunk = (x: number, y: number, ww: number, dd: number, fill: string) => poly(ctx, [P(x, y), P(x + ww, y), P(x + ww, y + dd), P(x, y + dd)], fill);
  for (const [e, x, y, ww, dd] of strips) if (edges[e]) sunk(x - (e === 'e' ? rim : 0), y - (e === 's' ? rim : 0), ww + (e === 'n' || e === 's' ? 0 : rim), dd + (e === 'w' || e === 'e' ? 0 : rim), '#8a7a5a');
  for (const [e, x, y, ww, dd] of strips) if (edges[e]) sunk(x + rim * 0.5, y + rim * 0.5, ww - rim, dd - rim, '#3a96d0');
  // corners where two strips meet
  const corner = (a: Edge, b: Edge, x: number, y: number) => { if (edges[a] && edges[b]) sunk(x, y, w, w, '#3a96d0'); };
  corner('n', 'w', 0, 0); corner('n', 'e', 1 - w, 0); corner('s', 'w', 0, 1 - w); corner('s', 'e', 1 - w, 1 - w);
  // sparkle
  for (const e of ['n', 's', 'w', 'e'] as Edge[]) if (edges[e]) { const [x, y, ww, dd] = strips.find((s) => s[0] === e)!.slice(1) as number[]; const [px, py] = P(x + ww * 0.5, y + dd * 0.5); stroke(ctx, [[px - 3, py], [px + 3, py]], 'rgba(255,255,255,0.6)', 0.9); }
}

/** The fences on the sides of a tile that are behind animals standing on it (n and w; the moat is flat so it is all here). */
export function drawFenceBack(ctx: Ctx, kind: string, x: number, y: number, scale: number, edges: FenceEdges): void {
  const k = (FENCE_KINDS as readonly string[]).includes(kind) ? (kind as FenceKind) : 'wood';
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  if (k === 'moat') moat(ctx, edges);
  else {
    if (edges.n) segment(ctx, k, 'n');
    if (edges.w) segment(ctx, k, 'w');
    // posts at the back corner and the ends
    if (edges.n || edges.w) post(ctx, k, [0, 0]);
    if (edges.n) post(ctx, k, [1, 0]);
    if (edges.w) post(ctx, k, [0, 1]);
  }
  ctx.restore();
}

/** The fences in front of the animals (e and s). */
export function drawFenceFront(ctx: Ctx, kind: string, x: number, y: number, scale: number, edges: FenceEdges): void {
  const k = (FENCE_KINDS as readonly string[]).includes(kind) ? (kind as FenceKind) : 'wood';
  if (k === 'moat') return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  if (edges.s) segment(ctx, k, 's');
  if (edges.e) segment(ctx, k, 'e');
  if (edges.s) { post(ctx, k, [0, 1]); post(ctx, k, [1, 1]); }
  if (edges.e) { post(ctx, k, [1, 0]); post(ctx, k, [1, 1]); }
  ctx.restore();
}

/** All the fence of one tile. */
export function drawFence(ctx: Ctx, kind: string, x: number, y: number, scale = 1, edges: FenceEdges = { n: true, e: true, s: true, w: true }): void {
  drawFenceBack(ctx, kind, x, y, scale, edges);
  drawFenceFront(ctx, kind, x, y, scale, edges);
}

