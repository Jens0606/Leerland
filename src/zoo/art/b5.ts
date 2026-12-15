// Batch 5 things: the little zoo train (a loop of track with a small train going round), lamps in two more styles, two more statues, a bed of tulips
// and a paw sign. Drawn like the other decor (the origin is the middle of the footprint). Only the train moves; the rest are drawn once and kept.
import type { DecorDef } from './decor';
import { type Ctx, type Pt, P, ball, blob, box, colours, curve, oval, poly, shade, shadowAt, stroke } from './kit';

/** The little train: a loop of 3 by 2 tiles with two cars and an engine going round it. Cheap: a handful of shapes. */
function zooTrain(ctx: Ctx, t: number): void {
  shadowAt(ctx, 0, 6, 56, 22, 0.14);
  const corners: Array<[number, number]> = [[-1.2, -0.7], [1.2, -0.7], [1.2, 0.7], [-1.2, 0.7]];
  const loop: Pt[] = [...corners.map(([x, y]) => P(x, y)), P(corners[0][0], corners[0][1])];
  stroke(ctx, loop, '#6a5a4a', 4.6);
  stroke(ctx, loop, '#d8c8a8', 2.6);
  for (const [x, y] of [[-0.6, -0.7], [0.6, -0.7], [0.6, 0.7], [-0.6, 0.7], [-1.2, 0], [1.2, 0]] as const) stroke(ctx, [P(x - 0.05, y, 0), P(x + 0.05, y, 0)], '#6a5a4a', 3);
  // the station: a little platform with a roof at the back of the loop
  box(ctx, -0.5, -1.05, 1.0, 0.28, 5, colours('#cdb68a'));
  box(ctx, -0.5, -1.05, 1.0, 0.28, 2, colours('#d94a3a'), 20);
  for (const x of [-0.45, 0.45]) stroke(ctx, [P(x, -0.9, 5), P(x, -0.9, 20)], '#7a5a3a', 1.6);
  const len = 2 * (2.4 + 1.4);
  const at = (s: number): [number, number, number] => {
    s = ((s % len) + len) % len;
    if (s < 2.4) return [-1.2 + s, -0.7, 0];
    s -= 2.4;
    if (s < 1.4) return [1.2, -0.7 + s, 1];
    s -= 1.4;
    if (s < 2.4) return [1.2 - s, 0.7, 0];
    s -= 2.4;
    return [-1.2, 0.7 - s, 1];
  };
  const head = (t * 0.55) % len;
  const cars = [0, 0.55, 1.1].map((off, i) => ({ p: at(head - off), i }));
  cars.sort((a, b) => a.p[0] + a.p[1] - (b.p[0] + b.p[1]));
  for (const { p, i } of cars) {
    const [x, y, v] = p;
    const w = v ? 0.2 : 0.4;
    const d = v ? 0.4 : 0.2;
    box(ctx, x - w / 2, y - d / 2, w, d, i === 0 ? 11 : 8, colours(i === 0 ? '#2e9a5a' : i === 1 ? '#f2c22a' : '#e8644a'), 2);
    if (i === 0) {
      const [cx, cy] = P(x, y, 18);
      ball(ctx, cx, cy, 2.4, '#2a2a30', 0);
      ball(ctx, cx + 1.5, cy - 4, 1.6, '#e8e8ec', 0.1);
    }
  }
}

function lampLantern(ctx: Ctx): void {
  shadowAt(ctx, 1, 1, 8, 3.5, 0.2);
  stroke(ctx, [[0, 0], [0, -38]], '#5a3a22', 2.8);
  stroke(ctx, [[0, -38], [9, -42]], '#5a3a22', 2);
  poly(ctx, [[5, -41], [13, -41], [12, -50], [6, -50]], '#ffd27a', '#5a3a22');
  poly(ctx, [[4, -50], [14, -50], [9, -55]], '#5a3a22');
  stroke(ctx, [[9, -41], [9, -50]], 'rgba(90,58,34,0.6)', 0.8);
}
function lampGlobe(ctx: Ctx): void {
  shadowAt(ctx, 1, 1, 8, 3.5, 0.2);
  stroke(ctx, [[0, 0], [0, -34]], '#2a4a6a', 2.8);
  ball(ctx, 0, -42, 8, '#fff4c0', 0.3);
  ctx.strokeStyle = '#2a4a6a';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(0, -42, 8, 0, Math.PI * 2);
  ctx.stroke();
  poly(ctx, [[-4, -34], [4, -34], [3, -37], [-3, -37]], '#2a4a6a');
}

function statueGiraffe(ctx: Ctx): void {
  shadowAt(ctx, 1, 2, 18, 8, 0.22);
  box(ctx, -0.32, -0.32, 0.64, 0.64, 12, colours('#b8b0a4'));
  const c = '#cfc9bd';
  oval(ctx, -2, -24, 10, 6, c, 0, 'rgba(0,0,0,0.2)');
  curve(ctx, [[6, -26], [10, -38], [12, -50]], c, 4.6);
  ball(ctx, 14, -52, 4, c, 0.1);
  for (const x of [-8, -3, 3, 7]) stroke(ctx, [[x, -22], [x, -13]], shade(c, 0.86), 2.8);
  for (const [x, y] of [[-4, -25], [1, -23], [9, -40]] as const) ball(ctx, x, y, 1.4, shade(c, 0.78), 0);
}
function statuePenguin(ctx: Ctx): void {
  shadowAt(ctx, 1, 2, 18, 8, 0.22);
  box(ctx, -0.32, -0.32, 0.64, 0.64, 12, colours('#b8b0a4'));
  const c = '#c8c2b8';
  oval(ctx, 0, -26, 8, 13, c, 0, 'rgba(0,0,0,0.2)');
  oval(ctx, 1.5, -25, 4.8, 9.5, '#e2ddd2');
  ball(ctx, 0, -41, 5.4, c, 0.1);
  poly(ctx, [[4, -41], [10, -39], [4, -38]], shade(c, 0.8));
  poly(ctx, [[-8, -30], [-13, -20], [-7, -22]], shade(c, 0.85));
}

function tulips(ctx: Ctx): void {
  shadowAt(ctx, 1, 2, 22, 9, 0.12);
  box(ctx, -0.5, -0.5, 1, 1, 4, colours('#8a5a36'));
  poly(ctx, [P(-0.45, -0.45, 4), P(0.45, -0.45, 4), P(0.45, 0.45, 4), P(-0.45, 0.45, 4)], '#5a3a22');
  const cols = ['#e8445a', '#f2c22a', '#e86aa8', '#ffffff', '#9a4ac8'];
  let n = 0;
  for (let ty = -0.32; ty <= 0.34; ty += 0.32) {
    for (let tx = -0.32; tx <= 0.34; tx += 0.32) {
      const [x, y] = P(tx, ty, 4);
      stroke(ctx, [[x, y], [x, y - 7]], '#3a8a3a', 1.2);
      blob(ctx, [[x - 2.4, y - 7], [x - 2.4, y - 11], [x, y - 9.5], [x + 2.4, y - 11], [x + 2.4, y - 7]], cols[n++ % cols.length], false);
    }
  }
}

/** A sign with a paw on it (the zoo's own logo badge is painted on top of it, as on the signpost). */
function signPaw(ctx: Ctx): void {
  shadowAt(ctx, 1, 1, 10, 4, 0.2);
  stroke(ctx, [[-9, 0], [-9, -30]], '#6a4a2a', 2.6);
  stroke(ctx, [[9, 0], [9, -30]], '#6a4a2a', 2.6);
  poly(ctx, [[-14, -22], [14, -22], [14, -46], [-14, -46]], '#2e7d4a', '#17402a');
  poly(ctx, [[-12, -24], [12, -24], [12, -44], [-12, -44]], 'rgba(255,255,255,0.12)');
}

const mk = (w: number, d: number, draw: (ctx: Ctx, t: number) => void): DecorDef => ({ w, d, draw });
export const DECOR_B5: Record<string, DecorDef> = {
  'zoo-train': mk(3, 2, zooTrain),
  'lamp-lantern': mk(1, 1, lampLantern),
  'lamp-globe': mk(1, 1, lampGlobe),
  'statue-giraffe': mk(1, 1, statueGiraffe),
  'statue-penguin': mk(1, 1, statuePenguin),
  'flower-tulips': mk(2, 1, tulips),
  'sign-paw': mk(1, 1, signPaw),
};
