// What a building gets when it is upgraded (level 2 to 5), the same for every building so that new buildings need nothing: drawn over the
// finished building along the two walls that face us, in the footprint as it stands (so it is right for every facing).
//   2  a string of little flags along the front, a flag on a pole
//   3  flower boxes at the front corners and a lantern at each end of the string
//   4  golden trim along the eaves and a string of lights
//   5  a golden star over the roof with sparkles, gold posts
import { type Ctx, P, ball, hash, poly, stroke } from './kit';

const FLAGS = ['#e8442a', '#f2c22a', '#3a78d8', '#3aa850', '#e86aa8'];

/** A string between two points that sags in the middle, with `n` little flags (or lights) hanging from it. */
function bunting(ctx: Ctx, a: [number, number], b: [number, number], n: number, light: boolean, t: number): void {
  const sag = 5;
  const at = (u: number): [number, number] => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u + Math.sin(u * Math.PI) * sag];
  const pts: Array<[number, number]> = [];
  for (let i = 0; i <= 8; i++) pts.push(at(i / 8));
  stroke(ctx, pts, 'rgba(60,40,20,0.7)', 1);
  for (let i = 0; i < n; i++) {
    const [x, y] = at((i + 0.5) / n);
    if (light) {
      const on = (Math.floor(t * 2) + i) % 3 !== 0;
      ball(ctx, x, y + 3, 2.2, on ? '#fff2a0' : '#d8c070', 0);
      if (on) ball(ctx, x, y + 3, 4.4, 'rgba(255,240,160,0.25)', 0);
    } else poly(ctx, [[x - 3, y], [x + 3, y], [x, y + 7]], FLAGS[i % FLAGS.length], 'rgba(0,0,0,0.2)');
  }
}

function flowerBox(ctx: Ctx, x: number, y: number): void {
  const [px, py] = P(x, y, 0);
  poly(ctx, [[px - 7, py - 6], [px + 7, py - 6], [px + 5, py], [px - 5, py]], '#8a5a36', 'rgba(40,20,8,0.5)');
  for (let i = 0; i < 4; i++) ball(ctx, px - 5 + i * 3.4, py - 8 - (i % 2) * 1.5, 2.2, ['#e8445a', '#f2c22a', '#f48ab4', '#fff'][i], 0.15);
  for (let i = 0; i < 3; i++) ball(ctx, px - 4 + i * 4, py - 6, 2, '#3f9b3b', 0.1);
}

function lantern(ctx: Ctx, p: [number, number]): void {
  stroke(ctx, [p, [p[0], p[1] + 3]], '#3a2c20', 1);
  poly(ctx, [[p[0] - 2.6, p[1] + 3], [p[0] + 2.6, p[1] + 3], [p[0] + 2, p[1] + 10], [p[0] - 2, p[1] + 10]], '#ffd870', '#3a2c20');
}

/** Draws the decoration of level `lv` for a building whose (turned) footprint is w by d tiles and whose eaves are `top` pixels high. */
export function drawLevelDeco(ctx: Ctx, id: string, lv: number, w: number, d: number, top: number): void {
  const t = 0.35; // (still: a building with a level is one cached picture)
  const z = top;
  const a = P(0, d + 0.02, z);
  const m = P(w + 0.02, d + 0.02, z);
  const c = P(w + 0.02, 0, z);
  if (lv >= 2) {
    bunting(ctx, a, m, Math.max(4, Math.round(w * 4)), false, t);
    bunting(ctx, m, c, Math.max(3, Math.round(d * 4)), false, t);
    const pole = P(w + 0.02, d + 0.02, 0);
    stroke(ctx, [pole, [m[0], m[1] - 14]], '#6a4a2a', 1.6);
    poly(ctx, [[m[0], m[1] - 14], [m[0] + 11, m[1] - 10 + Math.sin(t * 3 + w) * 1.2], [m[0], m[1] - 6]], lv >= 5 ? '#f2c22a' : '#e8442a');
  }
  if (lv >= 3) {
    flowerBox(ctx, 0.12, d + 0.12);
    flowerBox(ctx, w + 0.1, d + 0.12);
    lantern(ctx, [a[0], a[1] + 4]);
    lantern(ctx, [c[0], c[1] + 4]);
  }
  if (lv >= 4) {
    stroke(ctx, [a, m, c], '#f2c22a', 1.8);
    bunting(ctx, [a[0], a[1] - 3], [m[0], m[1] - 3], Math.max(5, Math.round(w * 5)), true, t);
  }
  if (lv >= 5) {
    const [sx, sy] = [m[0], m[1] - 27];
    ball(ctx, sx, sy, 11, 'rgba(255,230,120,0.28)', 0);
    const pts: Array<[number, number]> = [];
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 ? 4 : 9;
      pts.push([sx + Math.cos(ang) * r, sy + Math.sin(ang) * r]);
    }
    poly(ctx, pts, '#f6c52a', '#b8860a');
    for (let i = 0; i < 6; i++) ball(ctx, sx + (hash(i, w, 1) - 0.5) * 44, sy + (hash(i, d, 2) - 0.2) * 30, 1.2, (Math.floor(t * 3) + i) % 2 ? '#fff6c0' : '#f6c52a', 0);
    for (const p of [P(0, d + 0.02, 0), P(w + 0.02, d + 0.02, 0)]) stroke(ctx, [p, [p[0], p[1] - z]], '#f2c22a', 2);
  }
  void id;
}
