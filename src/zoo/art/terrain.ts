// Ground tiles, paths and fences of the zoo, in the angled view. A tile is a
// diamond 64 wide and 32 high; (x, y) is its top corner (see iso.ts toIso).
import { parseWall, wallBack, wallFront } from './walls';
import { type Ctx, type Pt, P, ball, box, hash, oval, poly, shade, stroke } from './kit';

export const TERRAIN_KINDS = [
  'grass', 'savanna', 'forest', 'jungle', 'desert', 'snow', 'rock', 'mud', 'wetland', 'ice',
  'water-shallow', 'water-deep', 'path-dirt', 'path-stone', 'path-brick', 'path-boardwalk', 'plaza',
] as const;
export type TerrainKind = (typeof TERRAIN_KINDS)[number];

const BASE: Record<TerrainKind, string[]> = {
  grass: ['#6cbc3a', '#66b436', '#74c443', '#69b83a'],
  savanna: ['#d2b25a', '#cba952', '#dabb66', '#cfb057'],
  forest: ['#4c9c40', '#46933b', '#55a748', '#4a9a3e'],
  jungle: ['#2a8238', '#257834', '#318c40', '#287e36'],
  desert: ['#e9cb8c', '#e3c384', '#eed298', '#e7c88a'],
  snow: ['#f0f6fb', '#e6f0f8', '#f5f9fd', '#eaf3fa'],
  rock: ['#9a968e', '#928e86', '#a29e96', '#96928a'],
  mud: ['#7a5a38', '#725232', '#82603c', '#765636'],
  wetland: ['#66964f', '#5e8b48', '#6e9e56', '#649250'],
  ice: ['#cfeaf6', '#c4e4f2', '#d8f0fa', '#cae6f4'],
  'water-shallow': ['#7ad0ec', '#72c8e6', '#84d6f0', '#78ccea'],
  'water-deep': ['#2f86c8', '#2a7cc0', '#3490d0', '#2e82c4'],
  'path-dirt': ['#e9ae4a', '#e3a843', '#efb956', '#e7ab47'],
  'path-stone': ['#c2b497', '#bcae92', '#c8ba9e', '#beb094'],
  'path-brick': ['#b86a4a', '#b0644a', '#c07250', '#b46a48'],
  'path-boardwalk': ['#a8743c', '#a06c38', '#b07c44', '#a47038'],
  plaza: ['#d8d2c4', '#d0cabc', '#e0dacc', '#d4cec0'],
};

/**
 * Paving as irregular slabs: a jittered grid of (nu by nu) stones, joints between, a lit edge up left and a shaded one down right,
 * a speckle of grit on each and moss in some joints. The points on the tile's own edge stay put, so the joints meet the next tile's.
 */
function pavers(ctx: Ctx, seed: number, cols: readonly string[], joint: string, nu: number, mossy: number, round = 0.12): void {
  const r = (a: number, b: number, c = 0) => hash(seed, a * 17 + b, 31 + c);
  const g: Pt[][] = [];
  for (let i = 0; i <= nu; i++) {
    g.push([]);
    for (let j = 0; j <= nu; j++) {
      let u = i / nu;
      let v = j / nu;
      if (i > 0 && i < nu) u += (r(i, j, 1) - 0.5) * 0.62 / nu;
      if (j > 0 && j < nu) v += (r(i, j, 2) - 0.5) * 0.62 / nu;
      g[i].push([u, v]);
    }
  }
  diamond(ctx, joint);
  for (let i = 0; i < nu; i++) {
    for (let j = 0; j < nu; j++) {
      const q = [g[i][j], g[i + 1][j], g[i + 1][j + 1], g[i][j + 1]];
      const cu = (q[0][0] + q[2][0]) / 2;
      const cv = (q[0][1] + q[2][1]) / 2;
      // the stone is a little smaller than its cell (the joint), but runs to the edge of the tile on the tile's own border
      const pts = q.map(([u, v]) => {
        const eu = u < 0.001 ? -0.012 : u > 0.999 ? 0.012 : 0;
        const ev = v < 0.001 ? -0.012 : v > 0.999 ? 0.012 : 0;
        return at(eu ? u + eu : u + (cu - u) * 0.15, ev ? v + ev : v + (cv - v) * 0.15);
      });
      const base = cols[Math.floor(r(i, j, 3) * cols.length)];
      const f = 0.93 + r(i, j, 4) * 0.14;
      const fill = shade(base, f);
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let k = 1; k < 4; k++) ctx.lineTo(pts[k][0], pts[k][1]);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      // a soft light across the slab (lighter up left)
      const hx = (pts[0][0] + pts[1][0]) / 2;
      const hy = (pts[0][1] + pts[3][1]) / 2;
      ctx.fillStyle = 'rgba(255,255,245,0.12)';
      ctx.beginPath(); ctx.ellipse(hx - 1.5, hy + 1, Math.max(2, Math.abs(pts[1][0] - pts[3][0]) * 0.28), Math.max(1.2, Math.abs(pts[2][1] - pts[0][1]) * 0.2), 0, 0, 6.3); ctx.fill();
      ctx.lineWidth = 0.8;
      ctx.strokeStyle = 'rgba(255,255,250,0.3)';
      ctx.beginPath(); ctx.moveTo(pts[3][0], pts[3][1]); ctx.lineTo(pts[0][0], pts[0][1]); ctx.lineTo(pts[1][0], pts[1][1]); ctx.stroke();
      ctx.strokeStyle = 'rgba(40,30,20,0.26)';
      ctx.beginPath(); ctx.moveTo(pts[1][0], pts[1][1]); ctx.lineTo(pts[2][0], pts[2][1]); ctx.lineTo(pts[3][0], pts[3][1]); ctx.stroke();
      // grit
      for (let k = 0; k < 3; k++) {
        const gu = q[0][0] + (q[2][0] - q[0][0]) * (0.2 + r(i, j, 10 + k) * 0.6);
        const gv = q[0][1] + (q[2][1] - q[0][1]) * (0.2 + r(i, j, 20 + k) * 0.6);
        const [gx, gy] = at(gu, gv);
        ctx.fillStyle = k % 2 ? 'rgba(255,255,255,0.22)' : 'rgba(60,50,40,0.2)';
        ctx.fillRect(gx, gy, 1, 0.8);
      }
      void round;
    }
  }
  // moss in the joints
  if (mossy > 0) {
    for (let i = 1; i < nu; i++) {
      for (let j = 1; j < nu; j++) {
        if (r(i, j, 40) > mossy) continue;
        const [mx, my] = at(g[i][j][0], g[i][j][1]);
        oval(ctx, mx, my, 2.6 + r(i, j, 41) * 2, 1.1 + r(i, j, 42) * 0.7, 'rgba(84,138,58,0.7)');
        oval(ctx, mx + 1.2, my - 0.4, 1.4, 0.6, 'rgba(140,190,90,0.7)');
      }
    }
  }
}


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
    case 'path-dirt': {
      // warm sand: soft lighter and darker drifts, scattered pebbles with a lit side, a few tiny prints
      for (let i = 0; i < 4; i++) { const [x, y] = at(0.15 + r(i + 50) * 0.7, 0.15 + r(i + 55) * 0.7); oval(ctx, x, y, 9 + r(i + 60) * 7, 3.4, i % 2 ? 'rgba(255,226,140,0.24)' : 'rgba(190,110,30,0.18)'); }
      for (let i = 0; i < 14; i++) {
        const [x, y] = at(0.06 + r(i + 1) * 0.88, 0.06 + r(i + 20) * 0.88);
        const s0 = 0.7 + r(i + 40) * 1.1;
        if (i % 4 === 0) ball(ctx, x, y, s0 + 0.2, '#ffe9a6', 0);
        else if (i % 4 === 1) ball(ctx, x, y, s0, '#c98c3c', 0);
        else { oval(ctx, x + 0.5, y + 0.6, s0 * 1.5, s0 * 0.8, 'rgba(120,76,20,0.35)'); oval(ctx, x, y, s0 * 1.4, s0 * 0.8, i % 4 === 2 ? '#d9b27a' : '#bfa07a'); oval(ctx, x - 0.4, y - 0.3, s0 * 0.6, s0 * 0.3, 'rgba(255,255,240,0.55)'); }
      }
      stroke(ctx, [at(0.12, 0.42), at(0.5, 0.32), at(0.88, 0.46)], 'rgba(176,112,40,0.2)', 1.3);
      stroke(ctx, [at(0.12, 0.66), at(0.5, 0.56), at(0.88, 0.7)], 'rgba(176,112,40,0.16)', 1.1);
      break;
    }
    case 'path-stone':
      pavers(ctx, seed, ['#cbbd9f', '#c2b394', '#d2c4a6', '#bcae90', '#c8b79a'], '#756a58', 3, 0.35);
      break;
    case 'path-brick': {
      // cobbles in running bond: each its own warm red, with a lit edge
      const cols = ['#b8694a', '#a95c40', '#c4775a', '#b06448', '#9e5538'];
      diamond(ctx, '#5a3224');
      const rows = 6;
      for (let i = 0; i < rows; i++) {
        for (let j = 0; j < 3; j++) {
          const u0 = (i % 2 ? -0.25 : 0) + j * 0.5;
          const a0 = Math.max(0, u0) + (u0 < 0 ? 0 : 0.012);
          const a1 = Math.min(1, u0 + 0.5) - (u0 + 0.5 > 1 ? 0 : 0.012);
          if (a1 - a0 < 0.05) continue;
          const v0 = i / rows + 0.012;
          const v1 = (i + 1) / rows - 0.012;
          const fill = shade(cols[Math.floor(r(i * 3 + j + 100) * cols.length)], 0.94 + r(i * 3 + j + 120) * 0.12);
          poly(ctx, [at(a0, v0), at(a1, v0), at(a1, v1), at(a0, v1)], fill);
          stroke(ctx, [at(a0, v1), at(a0, v0), at(a1, v0)], 'rgba(255,225,200,0.28)', 0.8);
          stroke(ctx, [at(a1, v0), at(a1, v1), at(a0, v1)], 'rgba(40,10,0,0.3)', 0.8);
        }
      }
      break;
    }
    case 'path-boardwalk': {
      for (let i = 0; i < 8; i++) { const v0 = i / 8; poly(ctx, [at(0, v0), at(1, v0), at(1, v0 + 0.11), at(0, v0 + 0.11)], i % 2 ? '#b07c44' : '#a47038'); stroke(ctx, [at(0, v0 + 0.11), at(1, v0 + 0.11)], 'rgba(40,20,5,0.5)', 0.9); }
      for (let i = 0; i < 8; i++) { const [x, y] = at(0.06, i / 8 + 0.05); ball(ctx, x, y, 0.7, '#4a3a2a', 0); const [x2, y2] = at(0.94, i / 8 + 0.05); ball(ctx, x2, y2, 0.7, '#4a3a2a', 0); }
      break;
    }
    case 'plaza':
      pavers(ctx, seed, ['#ded7c8', '#d6cfbf', '#e4ddce', '#d2cbbb'], '#8a8272', 2, 0.15);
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
  /**
   * How much of the n and w edges is drawn, as a part of the way from this tile's middle to its neighbour's middle ([0, 1] is all of it).
   * A fence that meets a gate stops half way (0.5): the gate's own posts stand there and the fence starts again on the other side.
   */
  rn?: [number, number];
  rw?: [number, number];
}

type Edge = 'n' | 'e' | 's' | 'w';
const ENDS: Record<Edge, [Pt, Pt]> = {
  n: [[0, 0], [1, 0]],
  w: [[0, 0], [0, 1]],
  e: [[1, 0], [1, 1]],
  s: [[0, 1], [1, 1]],
};
const HEIGHT: Record<FenceKind, number> = { wire: 16, wood: 18, stone: 12, glass: 17, moat: 0, aviary: 40 };

/** A chunky wooden post: a fat round-topped log, lit on the left, dark on the right, with a ring of grain on its cap. */
function chunkyPost(ctx: Ctx, p: Pt): void {
  const h = HEIGHT.wood + 4;
  const [x0, y0] = P(p[0], p[1], 0);
  const w = 6;
  ctx.fillStyle = 'rgba(20,30,10,0.26)';
  ctx.beginPath(); ctx.ellipse(x0 + 1.5, y0 + 1, w * 0.95, w * 0.42, 0, 0, 6.3); ctx.fill();
  const body = (xo: number, wi: number, col: string): void => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(x0 + xo - wi / 2, y0);
    ctx.lineTo(x0 + xo - wi / 2, y0 - h + 2.5);
    ctx.quadraticCurveTo(x0 + xo, y0 - h - 2.2, x0 + xo + wi / 2, y0 - h + 2.5);
    ctx.lineTo(x0 + xo + wi / 2, y0);
    ctx.closePath();
    ctx.fill();
  };
  body(0, w + 1.4, '#5a3014');
  body(-0.2, w, '#b4702c');
  body(-1.2, w * 0.45, '#e0a456');
  ctx.fillStyle = 'rgba(70,36,12,0.32)';
  ctx.fillRect(x0 + w * 0.12, y0 - h + 3, w * 0.4, h - 3);
  ctx.strokeStyle = 'rgba(60,30,10,0.4)';
  ctx.lineWidth = 0.7;
  for (const z of [4, 9, 14]) { ctx.beginPath(); ctx.moveTo(x0 - 2, y0 - z); ctx.quadraticCurveTo(x0, y0 - z + 1.4, x0 + 2.4, y0 - z - 0.4); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,236,190,0.5)';
  ctx.beginPath(); ctx.ellipse(x0 - 1, y0 - h + 1.2, 1.8, 0.8, -0.3, 0, 6.3); ctx.fill();
}

/** A run of tall planks side by side along one edge: rounded tops of uneven height, a dark gap between, grain, the odd knot. */
function planks(ctx: Ctx, a: Pt, b: Pt, h: number, seed: number, n = 3): void {
  const at = (u: number, z: number): Pt => P(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, z);
  // a dark backing so that the gaps read as shade
  poly(ctx, [at(0, 0), at(1, 0), at(1, h - 3), at(0, h - 3)], '#4e2a12');
  for (let i = 0; i < n; i++) {
    const r = (k: number) => hash(seed, i * 11 + k, 5);
    const u0 = i / n + 0.014;
    const u1 = (i + 1) / n - 0.014;
    const hh = h * (0.92 + r(1) * 0.18) + 1.5;
    const bl = at(u0, 0);
    const br = at(u1, 0);
    const tl = at(u0, hh - 2.6);
    const tr = at(u1, hh - 2.6);
    const tc = at((u0 + u1) / 2, hh + 1.6);
    const col = ['#bd7a34', '#b3702e', '#c4823c', '#b87530', '#ba7832'][Math.floor(r(2) * 5)];
    ctx.beginPath();
    ctx.moveTo(bl[0], bl[1]); ctx.lineTo(tl[0], tl[1]); ctx.quadraticCurveTo(tc[0], tc[1], tr[0], tr[1]); ctx.lineTo(br[0], br[1]); ctx.closePath();
    ctx.fillStyle = col; ctx.fill();
    // a darker foot, a lit left edge, a shaded right edge
    poly(ctx, [bl, br, at(u1, 3.4), at(u0, 3.4)], 'rgba(60,30,8,0.2)');
    stroke(ctx, [at(u0 + 0.012, 1), at(u0 + 0.012, hh - 3)], 'rgba(255,224,160,0.62)', 1.1);
    stroke(ctx, [at(u1 - 0.008, 1), at(u1 - 0.008, hh - 3)], 'rgba(70,34,8,0.42)', 1);
    stroke(ctx, [at(u0 + 0.03, hh - 1.4), at((u0 + u1) / 2, hh + 0.4)], 'rgba(255,230,170,0.55)', 0.9);
    // grain
    ctx.strokeStyle = 'rgba(80,42,14,0.3)';
    ctx.lineWidth = 0.6;
    for (let k = 0; k < 2; k++) { const z = 3 + r(10 + k) * (hh - 8); const m = at(u0 + (u1 - u0) * (0.3 + 0.3 * r(14 + k)), z); ctx.beginPath(); ctx.moveTo(m[0] - 1.4, m[1] + 0.5); ctx.quadraticCurveTo(m[0], m[1] - 1.2, m[0] + 1.6, m[1] + 0.3); ctx.stroke(); }
    if (r(20) > 0.8) { const m = at((u0 + u1) / 2, hh * 0.55); ctx.strokeStyle = 'rgba(70,36,10,0.5)'; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.ellipse(m[0], m[1], 1.5, 1.1, 0, 0, 6.3); ctx.stroke(); ctx.beginPath(); ctx.ellipse(m[0], m[1], 0.6, 0.4, 0, 0, 6.3); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(58,28,8,0.55)';
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(bl[0], bl[1]); ctx.lineTo(tl[0], tl[1]); ctx.quadraticCurveTo(tc[0], tc[1], tr[0], tr[1]); ctx.lineTo(br[0], br[1]);
    ctx.stroke();
  }
}

function post(ctx: Ctx, kind: FenceKind, p: Pt): void {
  const h = HEIGHT[kind];
  const [x0, y0] = P(p[0], p[1], 0);
  const [x1, y1] = P(p[0], p[1], h);
  if (kind === 'wood') { chunkyPost(ctx, p); return; }
  const col = kind === 'glass' ? '#9aa8b4' : kind === 'aviary' ? '#6a7a8a' : '#7d8590';
  const w = kind === 'aviary' ? 2.8 : 2.6;
  // a soft shadow at the foot, a shaded post, its lit left edge, grain, and a cap
  ctx.fillStyle = 'rgba(20,30,10,0.22)';
  ctx.beginPath(); ctx.ellipse(x0 + 1, y0 + 0.8, w * 1.1, w * 0.5, 0, 0, 6.3); ctx.fill();
  stroke(ctx, [[x0, y0], [x1, y1]], shade(col, 0.72), w);
  stroke(ctx, [[x0 - w * 0.15, y0], [x1 - w * 0.15, y1]], col, w * 0.66);
  stroke(ctx, [[x0 - w * 0.3, y0 - 1], [x1 - w * 0.3, y1 + 1]], shade(col, 1.35), w * 0.2);
  ball(ctx, x1, y1, w * 0.62, shade(col, 1.25), 0.2);
}

function segment(ctx: Ctx, kind: FenceKind, e: Edge, u0 = 0, u1 = 1): void {
  const [a0, b0] = ENDS[e];
  const a: Pt = [a0[0] + (b0[0] - a0[0]) * u0, a0[1] + (b0[1] - a0[1]) * u0];
  const b: Pt = [a0[0] + (b0[0] - a0[0]) * u1, a0[1] + (b0[1] - a0[1]) * u1];
  const frac = u1 - u0;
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
      planks(ctx, a, b, h, Math.floor(a[0] * 7 + a[1] * 13 + b[0] * 3 + 5) + (e === 'n' ? 1 : e === 'w' ? 2 : e === 'e' ? 3 : 4), frac < 0.75 ? 2 : 3);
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
      const [x, y, w, d] = e === 'n' ? [u0, 0, frac, t] : e === 's' ? [u0, 1 - t, frac, t] : e === 'w' ? [0, u0, t, frac] : [1 - t, u0, t, frac];
      box(ctx, x, y, w, d, h, { top: '#d6d2ca', left: '#b4b0a6', right: '#8a867e' });
      box(ctx, x - 0.015, y - 0.015, w + 0.03, d + 0.03, 2, { top: '#e4e0d6', left: '#c6c2b8', right: '#9a968c' }, h);
      const n = frac < 0.75 ? 2 : 4;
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
  const wl = parseWall(kind);
  if (wl) return wallBack(ctx, wl, x, y, scale, edges);
  const k = (FENCE_KINDS as readonly string[]).includes(kind) ? (kind as FenceKind) : 'wood';
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  if (k === 'moat') moat(ctx, edges);
  else {
    const rn = edges.rn ?? [0, 1];
    const rw = edges.rw ?? [0, 1];
    const nOn = Boolean(edges.n) && rn[1] > rn[0];
    const wOn = Boolean(edges.w) && rw[1] > rw[0];
    if (nOn) segment(ctx, k, 'n', rn[0], rn[1]);
    if (wOn) segment(ctx, k, 'w', rw[0], rw[1]);
    // posts at the back corner and the ends (none where the fence meets a gate: the gate has its own posts)
    if ((nOn && rn[0] <= 0) || (wOn && rw[0] <= 0)) post(ctx, k, [0, 0]);
    if (nOn && rn[1] >= 1) post(ctx, k, [1, 0]);
    if (wOn && rw[1] >= 1) post(ctx, k, [0, 1]);
  }
  ctx.restore();
}

/** The fences in front of the animals (e and s). */
export function drawFenceFront(ctx: Ctx, kind: string, x: number, y: number, scale: number, edges: FenceEdges): void {
  const wl = parseWall(kind);
  if (wl) return wallFront(ctx, wl, x, y, scale, edges);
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

