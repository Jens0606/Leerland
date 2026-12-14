// Batch 4 things: a shade sail (shade for guests), a photo spot (a painted board with holes to put your face in) and the petting corner
// (a little barn with hay bales and a heart on the sign). Drawn like the other decor: the origin is the middle of the footprint.
import type { DecorDef } from './decor';
import { type Ctx, P, ball, blob, box, colours, oval, poly, shade, shadowAt, stroke } from './kit';

function shadeSail(ctx: Ctx, t: number): void {
  shadowAt(ctx, 0, 3, 30, 11, 0.16);
  const post = '#6a5a4a';
  const sw = Math.sin(t * 1.2) * 0.8;
  const a = P(-0.9, 0.1, 0);
  const b = P(0.9, -0.1, 0);
  stroke(ctx, [a, P(-0.9, 0.1, 34)], post, 2.6);
  stroke(ctx, [b, P(0.9, -0.1, 30)], post, 2.6);
  const t1 = P(-0.9, 0.1, 34);
  const t2 = P(0.9, -0.1, 30);
  const low = P(0.2, 0.55, 22);
  poly(ctx, [t1, t2, [low[0] + sw, low[1]]], 'rgba(46,168,176,0.9)', 'rgba(20,80,90,0.6)');
  poly(ctx, [t1, [(t1[0] + t2[0]) / 2, (t1[1] + t2[1]) / 2], [low[0] + sw, low[1]]], 'rgba(255,255,255,0.18)');
  stroke(ctx, [t1, [low[0] + sw, low[1]]], 'rgba(20,80,90,0.5)', 0.8);
}

function photoSpot(ctx: Ctx): void {
  shadowAt(ctx, 0, 2, 17, 6, 0.2);
  stroke(ctx, [P(-0.28, 0.05, 0), P(-0.28, 0.05, 12)], '#6a4a2a', 2.4);
  stroke(ctx, [P(0.28, -0.05, 0), P(0.28, -0.05, 12)], '#6a4a2a', 2.4);
  const bl = P(-0.4, 0.07, 8);
  const br = P(0.4, -0.07, 8);
  const tl = P(-0.4, 0.07, 40);
  const tr = P(0.4, -0.07, 40);
  poly(ctx, [bl, br, tr, tl], '#f2c24a', 'rgba(90,50,10,0.7)');
  // a lion's mane round two faces cut out of the board
  const cx = (bl[0] + br[0]) / 2;
  const cy = (bl[1] + tl[1]) / 2;
  ball(ctx, cx - 5.5, cy + 1, 7.2, '#c8741f', 0.1);
  ball(ctx, cx + 6, cy - 1, 6.4, '#e8903a', 0.1);
  oval(ctx, cx - 5.5, cy + 1, 3.7, 4.4, '#cfe9f6', 0, 'rgba(90,50,10,0.8)');
  oval(ctx, cx + 6, cy - 1, 3.4, 4, '#cfe9f6', 0, 'rgba(90,50,10,0.8)');
  stroke(ctx, [[tl[0] + 3, tl[1] + 3], [tr[0] - 3, tr[1] + 3]], '#e8445a', 1.4);
  ball(ctx, cx, tl[1] + 6, 1.6, '#e8445a', 0);
}

function petCorner(ctx: Ctx): void {
  shadowAt(ctx, 0, 4, 44, 17, 0.2);
  // a little barn at the back, two hay bales and a sign with a heart in front
  box(ctx, -0.85, -0.85, 1.1, 0.8, 22, colours('#c24a3a'), 0, true);
  const l = P(-0.85, -0.05, 22);
  const m = P(-0.85, -0.45, 36);
  const r = P(0.25, -0.45, 36);
  const rr = P(0.25, -0.85, 22);
  poly(ctx, [l, m, r, rr, P(0.25, -0.05, 22)], shade('#8a5a3a', 1), 'rgba(40,20,10,0.5)');
  poly(ctx, [P(-0.85, -0.05, 22), P(0.25, -0.05, 22), P(0.25, -0.05, 4), P(-0.85, -0.05, 4)], '#c24a3a');
  poly(ctx, [P(-0.45, -0.05, 4), P(-0.05, -0.05, 4), P(-0.05, -0.05, 15), P(-0.45, -0.05, 15)], '#5a2a1a');
  for (const [x, y] of [[0.3, 0.3], [0.7, 0.55]] as const) {
    box(ctx, x - 0.25, y - 0.2, 0.5, 0.4, 8, colours('#e8c85a'), 0, true);
    stroke(ctx, [P(x - 0.25, y + 0.2, 4), P(x + 0.25, y + 0.2, 4)], '#b8962a', 0.8);
  }
  const sp = P(-0.6, 0.6, 0);
  stroke(ctx, [sp, [sp[0], sp[1] - 18]], '#6a4a2a', 2.2);
  poly(ctx, [[sp[0] - 11, sp[1] - 16], [sp[0] + 11, sp[1] - 16], [sp[0] + 11, sp[1] - 30], [sp[0] - 11, sp[1] - 30]], '#fff2c8', 'rgba(90,50,10,0.7)');
  blob(ctx, [[sp[0], sp[1] - 19], [sp[0] - 5, sp[1] - 26], [sp[0] - 2, sp[1] - 29], [sp[0], sp[1] - 27], [sp[0] + 2, sp[1] - 29], [sp[0] + 5, sp[1] - 26]], '#e8445a', false);
}

const mk = (w: number, d: number, draw: (ctx: Ctx, t: number) => void): DecorDef => ({ w, d, draw });
export const DECOR_B4: Record<string, DecorDef> = {
  'shade-sail': mk(2, 1, shadeSail),
  'photo-spot': mk(1, 1, photoSpot),
  'pet-corner': mk(2, 2, petCorner),
};
