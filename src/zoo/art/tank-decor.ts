// Things for the bottom of a water tank: a forest of kelp, an anemone, a treasure chest, a rock arch.
// Same conventions as decor.ts (origin in the middle of the footprint on the ground).
import { type Ctx, type Pt, ball, blob, curve, oval, poly, shade, shadowAt, stroke, taper } from './kit';
import type { DecorDef } from './decor';

function kelp(ctx: Ctx, t: number): void {
  shadowAt(ctx, 0, 1, 12, 4.5, 0.18);
  oval(ctx, 0, 0, 9, 3.5, '#8a7a58');
  for (let i = -2; i <= 2; i++) {
    const h = 34 + ((i + 2) % 3) * 7;
    const pts: Pt[] = [];
    for (let k = 0; k <= 7; k++) pts.push([i * 3.4 + Math.sin(t * 1.3 + k * 0.7 + i * 1.1) * (k * 0.9), -k * (h / 7)]);
    curve(ctx, pts, ['#4c8a2e', '#5a9c36', '#3c7a28'][(i + 2) % 3], 2.6);
    // leaves along the stem
    for (let k = 2; k <= 6; k += 2) {
      const [px, py] = pts[k];
      const s = k % 4 === 0 ? 1 : -1;
      poly(ctx, [[px, py], [px + s * 6, py - 5], [px + s * 2, py - 1.5]], '#6aae3c');
    }
    ball(ctx, pts[7][0], pts[7][1], 1.8, '#79bc48', 0);
  }
}

function anemone(ctx: Ctx, t: number): void {
  shadowAt(ctx, 0, 1, 11, 4, 0.2);
  oval(ctx, 0, -1, 8, 3.4, '#7a4a7a');
  oval(ctx, 0, -4, 6.5, 6, '#a85a9a');
  const cols = ['#ff8ab8', '#ffb3d6', '#ff6fa6'];
  for (let i = 0; i < 13; i++) {
    const a = (i / 12) * Math.PI - Math.PI;
    const sway = Math.sin(t * 2 + i * 0.8) * 2;
    const bx = Math.cos(a) * 5.5;
    const tx = Math.cos(a) * 11 + sway;
    const ty = -8 - Math.sin(-a) * 10 - (i % 2) * 3;
    stroke(ctx, [[bx, -5], [(bx + tx) / 2 + sway * 0.4, ty * 0.6 - 2], [tx, ty]], cols[i % 3], 2);
    ball(ctx, tx, ty, 1.8, '#ffe0ef', 0);
  }
}

function chest(ctx: Ctx, t: number): void {
  shadowAt(ctx, 0, 2, 15, 5.5, 0.22);
  const wood = '#8a5a2c';
  // the lid, open a little: gold inside
  poly(ctx, [[-11, -10], [11, -10], [12, -19], [-12, -19]], shade(wood, 0.8), 'rgba(40,24,8,0.5)');
  blob(ctx, [[-11, -10], [-9, -22], [0, -25], [9, -22], [11, -10]], wood, 'rgba(40,24,8,0.5)');
  stroke(ctx, [[-4, -24], [-4, -10]], '#caa54a', 2);
  stroke(ctx, [[4, -24], [4, -10]], '#caa54a', 2);
  // the base
  poly(ctx, [[-12, -10], [12, -10], [12, 2], [-12, 2]], wood, 'rgba(40,24,8,0.5)');
  stroke(ctx, [[-12, -5], [12, -5]], 'rgba(0,0,0,0.25)', 1);
  stroke(ctx, [[-7, -10], [-7, 2]], '#caa54a', 2);
  stroke(ctx, [[7, -10], [7, 2]], '#caa54a', 2);
  ball(ctx, 0, -4, 2.4, '#f2d24a', 0.2);
  // the gold heaped on the top and a few coins that glint
  for (const [x, y, r] of [[-5, -12, 2.6], [0, -14, 3], [5, -12, 2.6], [2, -11, 2.2]] as const) ball(ctx, x, y, r, '#f6d54a', 0.25);
  const k = Math.sin(t * 3) * 0.5 + 0.5;
  ctx.globalAlpha = k;
  stroke(ctx, [[-1, -19], [1, -15]], '#ffffff', 1);
  stroke(ctx, [[-2, -17], [2, -17]], '#ffffff', 1);
  ctx.globalAlpha = 1;
}

function arch(ctx: Ctx): void {
  shadowAt(ctx, 0, 3, 34, 11, 0.2);
  const rock = '#7c7a74';
  // two pillars and a span over them; the footprint is two tiles along x
  blob(ctx, [[-30, 6], [-28, -14], [-22, -30], [-14, -32], [-10, -14], [-8, 6]], rock, 'rgba(20,20,20,0.35)');
  blob(ctx, [[8, 6], [10, -14], [14, -30], [24, -33], [29, -14], [31, 6]], shade(rock, 0.92), 'rgba(20,20,20,0.35)');
  blob(ctx, [[-26, -22], [-14, -40], [0, -46], [14, -42], [26, -26], [22, -16], [8, -28], [-6, -31], [-18, -16]], shade(rock, 1.08), 'rgba(20,20,20,0.35)');
  for (const [x, y, r] of [[-20, -20, 3], [20, -24, 3.4], [-2, -39, 3], [-26, -6, 4], [27, -6, 3.4]] as const) oval(ctx, x, y, r, r * 0.6, 'rgba(255,255,255,0.18)');
  // a little weed on top
  for (const x of [-12, 4, 16]) taper(ctx, [x, -40], [x + 2, -50], 2, 0.6, '#3c9a52');
}

export const TANK_DECOR: Record<string, DecorDef> = {
  kelp: { w: 1, d: 1, draw: kelp },
  anemone: { w: 1, d: 1, draw: anemone },
  'treasure-chest': { w: 1, d: 1, draw: chest },
  'rock-arch': { w: 2, d: 1, draw: arch },
};
