// Scenery and toys: trees, bushes, rocks, water, benches, enrichment items,
// aquarium things. Everything is drawn with its origin at the middle of its
// footprint on the ground (drawDecor moves it there), so a 1 by 1 tile thing
// stands at (0, 0) and its footprint is the diamond around it.
import { TANK_DECOR } from './tank-decor';
import { type Ctx, type Pt, P, ball, blob, box, colours, curve, cylinderAt, ground, oval, poly, shade, shadowAt, stroke, taper } from './kit';

export interface DecorDef {
  w: number;
  d: number;
  draw: (ctx: Ctx, t: number) => void;
}

const BARK = '#7b4e2b';

function trunkShadow(ctx: Ctx, r: number): void {
  shadowAt(ctx, 2, 1, r, r * 0.42, 0.22);
}

/** A crown of leaves in layers: a dark mass behind, the clusters in the middle, lighter clusters and leaf flecks where the sun hits. */
function crown(ctx: Ctx, clusters: ReadonlyArray<readonly [number, number, number, number]>, green: string, big = 1): void {
  // the dark underside and the clusters that sit behind
  for (const [x, y, r] of clusters) ball(ctx, (x + 1.5) * big, (y + 3) * big, r * big * 0.98, shade(green, 0.62), 0);
  for (const [x, y, r, s] of clusters) ball(ctx, x * big, y * big, r * big, shade(green, s), 0.1);
  // lit tops
  for (const [x, y, r, s] of clusters) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x * big, y * big, r * big, 0, Math.PI * 2);
    ctx.clip();
    ball(ctx, (x - r * 0.28) * big, (y - r * 0.38) * big, r * big * 0.62, shade(green, Math.min(1.34, s + 0.3)), 0);
    ctx.restore();
  }
  // leaf flecks
  let k = 0;
  for (const [x, y, r] of clusters) {
    for (let i = 0; i < 3; i++) {
      k++;
      const a = (k * 2.4) % (Math.PI * 2);
      const d = r * (0.25 + ((k * 37) % 50) / 100);
      oval(ctx, (x + Math.cos(a) * d) * big, (y - Math.abs(Math.sin(a)) * d * 0.9) * big, 2.4 * big, 1.1 * big, shade(green, 1.45), a, false);
    }
  }
}

function oak(ctx: Ctx, green = '#3f9b3b', trunk = BARK, big = 1): void {
  trunkShadow(ctx, 20 * big);
  taper(ctx, [0, 0], [0, -20 * big], 8 * big, 5 * big, trunk);
  taper(ctx, [2.5 * big, -1], [2.2 * big, -17 * big], 2.2 * big, 1.6 * big, shade(trunk, 0.72));
  stroke(ctx, [[0, -14 * big], [-9 * big, -26 * big]], trunk, 3);
  stroke(ctx, [[0, -16 * big], [8 * big, -25 * big]], trunk, 2.4);
  crown(ctx, [[-12, -30, 12, 0.86], [12, -29, 12, 0.82], [0, -41, 15, 0.98], [-5, -26, 11, 0.9], [8, -24, 10, 0.78]], green, big);
}

function baobab(ctx: Ctx): void {
  trunkShadow(ctx, 22);
  blob(ctx, [[-7, -52], [-13, -30], [-17, -6], [-13, 1], [0, 3], [13, 1], [17, -6], [13, -30], [7, -52]], '#a88a68', 'rgba(60,40,20,0.35)');
  for (const x of [-9, -3, 4, 10]) stroke(ctx, [[x, -4], [x * 0.7, -44]], 'rgba(80,55,30,0.35)', 1.2);
  for (const [dx, dy] of [[-16, -64], [-6, -72], [6, -70], [16, -62]] as const) { stroke(ctx, [[dx * 0.2, -50], [dx, dy + 4]], '#a88a68', 4); ball(ctx, dx, dy, 9, '#6aa840', 0.1); }
  ball(ctx, 0, -76, 8, '#78b84c', 0.1);
}

function acacia(ctx: Ctx): void {
  trunkShadow(ctx, 26);
  curve(ctx, [[0, 0], [2, -16], [-4, -30], [-2, -40]], '#6a4a2a', 5);
  stroke(ctx, [[-3, -32], [-16, -40]], '#6a4a2a', 3);
  stroke(ctx, [[-2, -34], [14, -42]], '#6a4a2a', 3);
  for (const [x, y, rx, ry, s] of [[-14, -42, 15, 5, 0.85], [14, -45, 16, 5, 0.9], [0, -50, 22, 7, 1]] as const) { oval(ctx, x, y, rx, ry, shade('#6aae3e', s)); oval(ctx, x - 2, y - 2, rx * 0.75, ry * 0.6, shade('#7ec04c', s)); }
}

function palm(ctx: Ctx, t: number): void {
  trunkShadow(ctx, 20);
  const sway = Math.sin(t * 1.2) * 1.2;
  const top: Pt = [8 + sway, -52];
  curve(ctx, [[0, 0], [-2, -22], [3, -38], top], '#9a7448', 5);
  for (let i = 0; i < 6; i++) stroke(ctx, [[-1 + i * 0.3, -8 - i * 7], [3 + i * 0.3, -9 - i * 7]], 'rgba(60,40,20,0.35)', 1);
  const fronds = [[-26, 4], [-18, -10], [-6, -16], [8, -16], [20, -10], [28, 4], [-22, 14], [24, 14]];
  for (const [dx, dy] of fronds) {
    const e: Pt = [top[0] + dx + sway * 0.6, top[1] + dy];
    curve(ctx, [top, [top[0] + dx * 0.5, top[1] + Math.min(dy, 0) - 8], e], '#3a9a4a', 3.2);
    curve(ctx, [top, [top[0] + dx * 0.5, top[1] + Math.min(dy, 0) - 8], e], '#58b85a', 1.2);
  }
  ball(ctx, top[0] - 2, top[1] + 3, 2.4, '#6a4a22', 0.2);
  ball(ctx, top[0] + 2, top[1] + 4, 2.4, '#6a4a22', 0.2);
}

function pine(ctx: Ctx, snow = false): void {
  trunkShadow(ctx, 18);
  poly(ctx, [[-2.5, 0], [2.5, 0], [2, -12], [-2, -12]], '#6b4524');
  for (const [i, w] of [[0, 17], [1, 14], [2, 11], [3, 7]] as const) {
    const bot = -8 - i * 12;
    const top = bot - 20;
    poly(ctx, [[-w, bot], [w, bot], [0, top]], i % 2 ? '#2f7d3c' : '#2a6f37');
    poly(ctx, [[0, bot], [w, bot], [0, top]], 'rgba(0,0,0,0.14)');
    if (snow) { poly(ctx, [[-w * 0.55, bot - 9], [0, top], [w * 0.55, bot - 9], [w * 0.3, bot - 6], [0, bot - 10], [-w * 0.3, bot - 6]], '#f4f8fc'); }
  }
}

function birch(ctx: Ctx): void {
  trunkShadow(ctx, 17);
  curve(ctx, [[0, 0], [1, -18], [-1, -34]], '#f0ece4', 5);
  for (const y of [-6, -13, -20, -27]) stroke(ctx, [[-2, y], [1.5, y - 1]], '#2a2a28', 1.4);
  crown(ctx, [[-9, -40, 10, 0.9], [9, -41, 10, 0.85], [0, -50, 12, 1], [-3, -36, 9, 0.95]], '#8acc5a');
}

function willow(ctx: Ctx, t: number): void {
  trunkShadow(ctx, 24);
  curve(ctx, [[0, 0], [-2, -16], [2, -32]], '#6a5030', 6);
  ball(ctx, 0, -38, 18, '#6ab048', 0.1);
  for (let i = -5; i <= 5; i++) { const sw = Math.sin(t * 1.5 + i) * 1.2; curve(ctx, [[i * 3.4, -40 + Math.abs(i) * 1.5], [i * 4.2 + sw, -26], [i * 4.4 + sw * 1.5, -8 + Math.abs(i)]], i % 2 ? '#5aa040' : '#78bc54', 1.8); }
}

function jungleTree(ctx: Ctx): void {
  trunkShadow(ctx, 26);
  taper(ctx, [0, 0], [0, -38], 11, 7, '#5a3a22');
  stroke(ctx, [[-4, -2], [-12, 2]], '#5a3a22', 4); stroke(ctx, [[4, -2], [12, 2]], '#5a3a22', 4);
  for (const [x, y, r, s] of [[-16, -46, 14, 0.8], [16, -46, 14, 0.78], [0, -58, 18, 0.9], [-8, -40, 12, 0.85], [9, -38, 12, 0.7]] as const) ball(ctx, x, y, r, shade('#2f8a3a', s), 0.1);
  for (const x of [-18, -8, 6, 17]) curve(ctx, [[x, -38], [x + 2, -26], [x - 1, -14]], '#4a9a38', 1.6);
  for (const [x, y] of [[-8, -60], [8, -52], [-14, -44]] as const) ball(ctx, x, y, 2.4, '#e8442a', 0);
}

function bamboo(ctx: Ctx, t: number): void {
  shadowAt(ctx, 0, 1, 16, 7, 0.2);
  for (const [x, h, c] of [[-8, 44, '#7ab83a'], [-2, 56, '#8acc44'], [5, 48, '#6aa832'], [10, 38, '#8acc44'], [-12, 34, '#6aa832']] as const) {
    const sw = Math.sin(t * 1.3 + x) * 1;
    stroke(ctx, [[x, 0], [x + sw, -h]], c, 3.2);
    for (let y = 8; y < h; y += 11) stroke(ctx, [[x - 1.8 + sw * (y / h), -y], [x + 1.8 + sw * (y / h), -y]], shade(c, 0.7), 1);
    for (const s of [-1, 1]) poly(ctx, [[x + sw, -h + 3], [x + sw + s * 12, -h - 2], [x + sw + s * 4, -h + 7]], '#58a83a');
  }
}

function cactus(ctx: Ctx): void {
  shadowAt(ctx, 2, 1, 14, 6, 0.2);
  const g = '#4a9a4a';
  blob(ctx, [[-5, 0], [-5.5, -30], [0, -37], [5.5, -30], [5, 0]], g, 'rgba(20,60,20,0.35)');
  curve(ctx, [[-4, -12], [-14, -14], [-14, -26]], g, 5);
  curve(ctx, [[4, -18], [14, -20], [14, -30]], g, 5);
  for (const x of [-2.5, 0, 2.5]) stroke(ctx, [[x, -2], [x, -32]], 'rgba(20,60,20,0.35)', 0.8);
  ball(ctx, 14, -32, 2, '#f08ab0', 0);
}

function deadTree(ctx: Ctx): void {
  trunkShadow(ctx, 16);
  const c = '#6a5a4a';
  curve(ctx, [[0, 0], [-1, -20], [1, -36]], c, 6);
  for (const [x1, y1, x2, y2] of [[0, -20, -14, -34], [0, -26, 12, -40], [-8, -29, -18, -32], [6, -33, 16, -34], [1, -36, -3, -48]] as const) stroke(ctx, [[x1, y1], [x2, y2]], c, 2.6);
}

function bush(ctx: Ctx, flowers = false): void {
  shadowAt(ctx, 0, 2, 17, 7, 0.2);
  for (const [x, y, r, s] of [[-9, -6, 9, 0.85], [9, -6, 9, 0.8], [0, -10, 11, 1], [-3, -4, 9, 0.9], [6, -3, 8, 0.82]] as const) ball(ctx, x, y, r, shade('#4aa045', s), 0.1);
  if (flowers) for (const [x, y, c] of [[-8, -10, '#e8442a'], [3, -17, '#f2c22a'], [10, -8, '#f08ab0'], [-2, -6, '#fff'], [-12, -3, '#9a4ac8']] as const) ball(ctx, x, y, 2.2, c, 0.2);
}

function hedge(ctx: Ctx): void {
  box(ctx, -0.45, -0.45, 0.9, 0.9, 14, colours('#3f9040'));
  for (const [x, y] of [[-6, -22], [4, -20], [12, -16], [-14, -17]] as const) ball(ctx, x, y + 6, 4, '#58b050', 0.1);
}

function rock(ctx: Ctx, s = 1, tone = '#9a958c'): void {
  shadowAt(ctx, 1, 1, 14 * s, 6 * s, 0.22);
  blob(ctx, [[-13 * s, -1], [-11 * s, -10 * s], [-3 * s, -16 * s], [7 * s, -14 * s], [14 * s, -6 * s], [13 * s, 0], [0, 3]], tone, 'rgba(40,40,40,0.3)');
  poly(ctx, [[-3 * s, -16 * s], [7 * s, -14 * s], [14 * s, -6 * s], [4 * s, -6 * s]], shade(tone, 1.2));
  poly(ctx, [[4 * s, -6 * s], [14 * s, -6 * s], [13 * s, 0], [0, 3], [2 * s, -4 * s]], shade(tone, 0.78));
  stroke(ctx, [[-6 * s, -6 * s], [-1 * s, -3 * s]], 'rgba(0,0,0,0.2)', 1);
}

function boulders(ctx: Ctx): void {
  ctx.save(); ctx.translate(-14, -6); rock(ctx, 1.5, '#8e8a82'); ctx.restore();
  ctx.save(); ctx.translate(16, 4); rock(ctx, 1.2, '#a09a90'); ctx.restore();
  ctx.save(); ctx.translate(-2, 12); rock(ctx, 0.9, '#9a958c'); ctx.restore();
  ctx.save(); ctx.translate(8, -12); rock(ctx, 1.0, '#7e7a74'); ctx.restore();
}

function cliff(ctx: Ctx): void {
  shadowAt(ctx, 0, 4, 34, 14, 0.2);
  box(ctx, -0.5, -0.2, 1.3, 0.5, 34, colours('#8f8a80'));
  box(ctx, -0.2, -0.1, 0.9, 0.4, 14, colours('#a09a90'), 34);
  for (const [x, y] of [[-14, -10], [4, -22], [18, -6], [-4, -34]] as const) stroke(ctx, [[x, y], [x + 4, y + 9]], 'rgba(0,0,0,0.2)', 1.2);
  ball(ctx, 0, -50, 6, '#4f9f46', 0.1); ball(ctx, 10, -48, 5, '#5aa850', 0.1);
}

function log(ctx: Ctx, hollow = false): void {
  shadowAt(ctx, 0, 3, 22, 8, 0.2);
  const c = '#8a5a30';
  // lying along the x direction of the tile (down-right on screen)
  const a: Pt = [-18, -7];
  const b: Pt = [18, 7];
  taper(ctx, a, b, 11, 11, c);
  stroke(ctx, [[-10, -9], [10, 1]], 'rgba(255,255,255,0.15)', 1.2);
  ctx.fillStyle = hollow ? '#2a1a0c' : '#d8b078';
  ctx.beginPath(); ctx.ellipse(b[0], b[1], 4.2, 5.6, 0.45, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = hollow ? '#5a3a1a' : '#b08850'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(b[0], b[1], 2.2, 3.2, 0.45, 0, Math.PI * 2); ctx.stroke();
}

function stump(ctx: Ctx): void {
  shadowAt(ctx, 1, 1, 12, 5, 0.2);
  cylinderAt(ctx, 0, 0, 8, 9, '#8a5a30');
  ctx.strokeStyle = '#b08850'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.ellipse(0, -9, 4.5, 2.2, 0, 0, 6.3); ctx.stroke();
}

function waterfall(ctx: Ctx, t: number): void {
  const [bx, by] = [0, 0];
  shadowAt(ctx, 0, 8, 46, 20, 0.18);
  // pool
  oval(ctx, bx + 8, by + 14, 38, 17, '#4aa8d8');
  oval(ctx, bx + 6, by + 12, 30, 12, '#6ac0e8');
  // cliff
  box(ctx, -0.9, -0.9, 1.2, 1.6, 48, colours('#8f8a80'));
  box(ctx, -0.6, -0.8, 0.8, 1.2, 12, colours('#a09a90'), 48);
  // water ribbon running down the lower-right face
  const x0 = 0.3;
  poly(ctx, [P(x0, -0.5, 54), P(x0, 0.1, 54), P(x0, 0.1, 2), P(x0, -0.5, 2)], '#8ad4f4');
  for (let i = 0; i < 5; i++) { const y = ((t * 30 + i * 11) % 50); stroke(ctx, [P(x0, -0.4 + i * 0.1, 52 - y), P(x0, -0.4 + i * 0.1, 46 - y)], 'rgba(255,255,255,0.85)', 1.3); }
  for (const dx of [-6, 0, 6, 12]) ball(ctx, dx + 6, by + 8 + Math.sin(t * 5 + dx) * 1.5, 3.4, 'rgba(255,255,255,0.8)', 0);
  ball(ctx, -20, -58, 8, '#4f9f46', 0.1); ball(ctx, -8, -60, 7, '#5aa850', 0.1);
}

function pond(ctx: Ctx, t: number): void {
  const pts: Pt[] = [[-46, 6], [-30, -14], [4, -24], [40, -12], [54, 8], [30, 28], [-8, 34], [-36, 24]];
  blob(ctx, pts.map(([x, y]) => [x * 1.03, y * 1.04] as Pt), '#c8b888', false);
  blob(ctx, pts, '#4aa8d8', false);
  blob(ctx, pts.map(([x, y]) => [x * 0.78 + 2, y * 0.75 + 2] as Pt), '#5ab8e8', false);
  oval(ctx, -14, -2, 14, 4, 'rgba(255,255,255,0.35)', -0.2);
  for (let i = 0; i < 2; i++) { const p = (t * 0.4 + i * 0.5) % 1; ctx.strokeStyle = `rgba(255,255,255,${0.7 - p * 0.7})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(14, 8, 3 + p * 12, (3 + p * 12) * 0.4, 0, 0, 6.3); ctx.stroke(); }
  for (const [x, y, r] of [[-20, 12, 6], [20, -2, 5], [34, 14, 5]] as const) { oval(ctx, x, y, r, r * 0.45, '#4aa83a'); ball(ctx, x + 1, y - 1.5, 1.5, '#f6a8c8', 0); }
  for (const [x, y] of [[-40, 10], [-36, 2], [48, 4], [42, 18]] as const) { stroke(ctx, [[x, y], [x - 1, y - 14]], '#6a8a3a', 1.2); oval(ctx, x - 1, y - 16, 1.6, 4.4, '#7a4a22'); }
}

function fountain(ctx: Ctx, t: number): void {
  shadowAt(ctx, 0, 5, 36, 16, 0.2);
  cylinderAt(ctx, 0, 14, 36, 8, '#c8c4bc');
  oval(ctx, 0, 6, 31, 14.5, '#5ab8e8');
  oval(ctx, 0, 6, 31, 14.5, 'rgba(255,255,255,0.0)');
  cylinderAt(ctx, 0, 6, 6, 18, '#d8d4cc');
  cylinderAt(ctx, 0, -10, 14, 4, '#c8c4bc');
  oval(ctx, 0, -14, 12, 5, '#7ad0f4');
  stroke(ctx, [[0, -14], [0, -34]], '#d8d4cc', 3);
  for (let i = -3; i <= 3; i++) { const ph = (t * 1.5 + i * 0.13) % 1; const sp = i * 6; curve(ctx, [[0, -34], [sp * 0.5, -44 + Math.abs(i) * 2 + ph * 2], [sp, -22 + ph * 4]], 'rgba(220,245,255,0.9)', 1.6); }
  for (const dx of [-26, -14, 14, 26]) ball(ctx, dx, 8 + Math.sin(t * 4 + dx) * 0.8, 1.6, 'rgba(255,255,255,0.8)', 0);
}

function flowerBed(ctx: Ctx, w: number, round: boolean): void {
  if (round) {
    oval(ctx, 0, 0, 30, 15, '#a8a098');
    oval(ctx, 0, -1, 27, 13.5, '#6a4a2a');
  } else {
    const a = P(-w / 2, -0.5);
    void a;
    ground(ctx, -w / 2 + 0, -0.5, w, 1, '#a8a098');
    ground(ctx, -w / 2 + 0.08, -0.42, w - 0.16, 0.84, '#6a4a2a');
  }
  const cols = ['#e8442a', '#f2c22a', '#f08ab0', '#fff', '#9a4ac8', '#f08a2a'];
  const n = round ? 16 : 18 * w;
  for (let i = 0; i < n; i++) {
    const u = (i * 0.6180339) % 1;
    const v = (i * 0.7548776) % 1;
    const [px, py] = round ? [Math.cos(u * 6.28) * 22 * v, Math.sin(u * 6.28) * 10.5 * v - 1] : P(-w / 2 + 0.15 + u * (w - 0.3), -0.35 + v * 0.7);
    stroke(ctx, [[px, py], [px, py - 4]], '#3f8a3a', 1);
    ball(ctx, px, py - 5, 2.3, cols[(i * 7) % cols.length], 0.2);
  }
}

function statue(ctx: Ctx, kind: 'lion' | 'elephant'): void {
  shadowAt(ctx, 1, 2, 18, 8, 0.22);
  box(ctx, -0.32, -0.32, 0.64, 0.64, 12, colours('#b8b0a4'));
  const c = '#c8c2b8';
  if (kind === 'lion') {
    oval(ctx, -2, -22, 10, 7, c, 0, 'rgba(0,0,0,0.2)');
    blob(ctx, [[4, -22], [2, -34], [8, -40], [14, -34], [13, -24]], c, 'rgba(0,0,0,0.2)');
    ball(ctx, 10, -38, 7.5, shade(c, 0.93), 0);
    ball(ctx, 11, -37, 5, c, 0);
    oval(ctx, 14, -34, 3, 2.2, shade(c, 0.85));
    stroke(ctx, [[-12, -22], [-18, -14]], shade(c, 0.85), 2.4);
    ball(ctx, 6, -22, 2.5, shade(c, 0.85), 0);
  } else {
    oval(ctx, -2, -24, 12, 9, c, 0, 'rgba(0,0,0,0.2)');
    ball(ctx, 11, -30, 7, c, 0);
    oval(ctx, 8, -28, 4, 6, shade(c, 0.9), 0.2);
    curve(ctx, [[15, -29], [20, -26], [19, -18], [22, -14]], c, 3.6);
    for (const x of [-9, 3, 8]) stroke(ctx, [[x, -20], [x, -13]], shade(c, 0.88), 4);
  }
}

function bench(ctx: Ctx): void {
  shadowAt(ctx, 0, 3, 20, 7, 0.2);
  const wood = '#a8723c';
  for (const [x, y] of [[-14, 0], [14, 8]] as const) { stroke(ctx, [[x, y], [x, y - 7]], '#4a4a52', 2); stroke(ctx, [[x, y - 7], [x, y - 17]], '#4a4a52', 2); }
  poly(ctx, [[-16, -8], [16, 8], [16, 5], [-16, -11]], shade(wood, 1.1));
  poly(ctx, [[-16, -8], [16, 8], [16, 6], [-16, -10]], wood);
  poly(ctx, [[-16, -16], [16, 0], [16, -4], [-16, -20]], wood, 'rgba(0,0,0,0.25)');
  poly(ctx, [[-16, -13], [16, 3], [16, 1], [-16, -15]], shade(wood, 0.85));
}

function picnic(ctx: Ctx): void {
  shadowAt(ctx, 0, 4, 28, 11, 0.2);
  const wood = '#b07a44';
  box(ctx, -0.7, -0.3, 1.4, 0.6, 3, colours(wood), 11);
  for (const [x, y] of [[-0.5, -0.2], [0.5, 0.2]] as const) stroke(ctx, [P(x, y, 0), P(x, y, 11)], '#6a4a2a', 2);
  box(ctx, -0.75, 0.38, 1.5, 0.18, 2, colours(shade(wood, 0.9)), 6);
  box(ctx, -0.75, -0.56, 1.5, 0.18, 2, colours(shade(wood, 0.9)), 6);
  stroke(ctx, [P(-0.5, 0.45, 0), P(-0.5, 0.45, 6)], '#6a4a2a', 1.6); stroke(ctx, [P(0.5, 0.45, 0), P(0.5, 0.45, 6)], '#6a4a2a', 1.6);
}

function bin(ctx: Ctx): void {
  shadowAt(ctx, 1, 1, 10, 4, 0.2);
  cylinderAt(ctx, 0, 0, 6.5, 14, '#3aa858');
  ctx.fillStyle = '#2a8a44'; ctx.beginPath(); ctx.ellipse(0, -14, 7.4, 3.6, 0, 0, 6.3); ctx.fill();
  ctx.fillStyle = '#1a3a22'; ctx.beginPath(); ctx.ellipse(0, -14, 4.6, 2, 0, 0, 6.3); ctx.fill();
  poly(ctx, [[-2, -6], [2, -6], [0, -3]], '#fff');
}

function lamp(ctx: Ctx, t: number): void {
  shadowAt(ctx, 1, 1, 8, 3.5, 0.2);
  stroke(ctx, [[0, 0], [0, -40]], '#3a3a44', 2.6);
  ball(ctx, 0, -1, 3.4, '#3a3a44', 0);
  poly(ctx, [[-5, -42], [5, -42], [3.6, -50], [-3.6, -50]], '#fff2a8', '#3a3a44');
  poly(ctx, [[-6.5, -50], [6.5, -50], [0, -56]], '#3a3a44');
  ctx.fillStyle = `rgba(255,240,160,${0.14 + Math.sin(t * 2) * 0.02})`; ctx.beginPath(); ctx.arc(0, -46, 14, 0, 6.3); ctx.fill();
}

function signpost(ctx: Ctx): void {
  shadowAt(ctx, 1, 1, 9, 4, 0.2);
  stroke(ctx, [[0, 0], [0, -42]], '#6a4a2a', 3);
  poly(ctx, [[-13, -38], [8, -38], [14, -34], [8, -30], [-13, -30]], '#f2c22a', 'rgba(60,40,10,0.5)');
  poly(ctx, [[13, -26], [-6, -26], [-12, -22], [-6, -18], [13, -18]], '#3aa858', 'rgba(10,50,20,0.5)');
  stroke(ctx, [[-9, -34], [6, -34]], '#6a4a10', 1.2); stroke(ctx, [[-4, -22], [9, -22]], '#fff', 1.2);
}

function drinkFountain(ctx: Ctx, t: number): void {
  shadowAt(ctx, 1, 1, 10, 4, 0.2);
  box(ctx, -0.14, -0.14, 0.28, 0.28, 16, colours('#8a98a8'));
  oval(ctx, 0, -18, 7, 3.2, '#cfd8e0', 0, 'rgba(0,0,0,0.25)');
  oval(ctx, 0, -18, 4.8, 2, '#5ab8e8');
  curve(ctx, [[2, -19], [5, -26 + Math.sin(t * 6)], [8, -19]], 'rgba(200,235,250,0.9)', 1.3);
}

function climbingFrame(ctx: Ctx): void {
  shadowAt(ctx, 0, 4, 34, 14, 0.2);
  const c = '#8a5a30';
  const top = 34;
  for (const [x, y] of [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]] as const) stroke(ctx, [P(x, y, 0), P(x, y, top)], c, 4);
  for (const [a, b] of [[[-0.5, -0.5], [0.5, -0.5]], [[0.5, -0.5], [0.5, 0.5]], [[-0.5, 0.5], [0.5, 0.5]], [[-0.5, -0.5], [-0.5, 0.5]]] as const) stroke(ctx, [P(a[0], a[1], top), P(b[0], b[1], top)], c, 3.6);
  for (const z of [10, 20]) stroke(ctx, [P(-0.5, 0.5, z), P(0.5, 0.5, z)], shade(c, 1.15), 2.6);
  stroke(ctx, [P(0.5, -0.5, 8), P(0.5, 0.5, 34)], shade(c, 1.15), 2.6);
  stroke(ctx, [P(0.5, 0.5, 8), P(0.5, -0.5, 34)], shade(c, 1.15), 2.6);
  curve(ctx, [P(-0.5, -0.5, 30), P(0, 0, 20), P(0.5, 0.5, 30)], '#d8c8a0', 1.6);
}

function ropeSwing(ctx: Ctx, t: number): void {
  shadowAt(ctx, 0, 3, 18, 7, 0.2);
  stroke(ctx, [[-14, 0], [-14, -46], [14, -46], [14, 0]], '#7a4a22', 4);
  const sw = Math.sin(t * 2) * 6;
  curve(ctx, [[0, -46], [sw * 0.6, -30], [sw, -12]], '#d8c090', 2.4);
  for (let i = 0; i < 5; i++) ball(ctx, sw * (0.2 + i * 0.16), -40 + i * 7, 1.6, '#c8a870', 0);
  ball(ctx, sw, -9, 3.6, '#c8a870', 0.1);
}

function toyBall(ctx: Ctx, t: number): void {
  const b = Math.abs(Math.sin(t * 2)) * 5;
  shadowAt(ctx, 0, 4, 11 - b * 0.4, 4, 0.22);
  ball(ctx, 0, -9 - b, 9, '#e8442a', 0.2);
  ctx.save(); ctx.beginPath(); ctx.arc(0, -9 - b, 9, 0, 6.3); ctx.clip();
  poly(ctx, [[-10, -9 - b - 3], [10, -9 - b - 6], [10, -9 - b - 1], [-10, -9 - b + 2]], '#f6f6f0');
  poly(ctx, [[-10, -9 - b + 3], [10, -9 - b], [10, -9 - b + 4], [-10, -9 - b + 7]], '#3a78d8');
  ctx.restore();
}

function tyre(ctx: Ctx, swing = false, t = 0): void {
  shadowAt(ctx, 0, 3, 16, 6, 0.2);
  const ring = (x: number, y: number) => { oval(ctx, x, y, 11, 6, '#2a2a30'); oval(ctx, x, y - 1.5, 11, 6, '#3a3a42'); oval(ctx, x, y - 1.5, 5.6, 2.8, '#6a8a4a'); };
  if (swing) {
    stroke(ctx, [[-14, 0], [-12, -46], [12, -46], [14, 0]], '#7a4a22', 4);
    const sw = Math.sin(t * 2) * 5;
    stroke(ctx, [[0, -46], [sw, -16]], '#8a7a5a', 1.6);
    ctx.save(); ctx.translate(sw, -8); ring(0, 0); ctx.restore();
  } else { ring(0, 0); ring(0, -6); ring(8, 4); }
}

function nest(ctx: Ctx): void {
  shadowAt(ctx, 0, 2, 17, 7, 0.2);
  oval(ctx, 0, -3, 15, 7.5, '#8a6a3a');
  for (let i = 0; i < 14; i++) { const an = i * 0.9; stroke(ctx, [[Math.cos(an) * 12, -3 + Math.sin(an) * 5.8], [Math.cos(an + 1.3) * 15, -3 + Math.sin(an + 1.3) * 7.2]], i % 2 ? '#6a4a22' : '#b08848', 1.4); }
  oval(ctx, 0, -5, 11, 5, '#6a4a22');
  for (const [x, y] of [[-4, -6], [3, -5], [0, -8]] as const) oval(ctx, x, y, 3, 3.8, '#f2ecd8', 0.2, 'rgba(60,40,20,0.3)');
}

function perch(ctx: Ctx): void {
  shadowAt(ctx, 1, 1, 14, 5, 0.2);
  stroke(ctx, [[0, 0], [0, -40]], '#7a4a22', 3.6);
  stroke(ctx, [[-14, -34], [14, -30]], '#8a5a30', 3);
  stroke(ctx, [[0, -22], [10, -26]], '#8a5a30', 2.4);
  for (const [x, y] of [[-12, -34], [12, -30]] as const) stroke(ctx, [[x, y], [x + (x < 0 ? -3 : 3), y - 5]], '#4f9f46', 1.2);
  box(ctx, -0.2, -0.2, 0.4, 0.4, 3, colours('#6a4a2a'));
}

function scratchPost(ctx: Ctx): void {
  shadowAt(ctx, 1, 2, 16, 6, 0.2);
  box(ctx, -0.35, -0.35, 0.7, 0.7, 4, colours('#8a6a4a'));
  cylinderAt(ctx, 0, -4, 4.6, 34, '#d8c090');
  for (let y = 8; y < 36; y += 4) stroke(ctx, [[-4.4, -y], [4.4, -y + 1.5]], 'rgba(120,90,40,0.5)', 0.8);
  ball(ctx, 0, -40, 3.4, '#e8442a', 0.2);
  curve(ctx, [[0, -40], [8, -34], [4, -26]], '#e8442a', 1);
}

function feeder(ctx: Ctx): void {
  shadowAt(ctx, 0, 3, 22, 8, 0.2);
  const wood = '#9a6a3a';
  box(ctx, -0.6, -0.22, 1.2, 0.44, 8, colours(wood), 4);
  for (const [x, y] of [[-0.55, -0.18], [0.55, -0.18], [-0.55, 0.18], [0.55, 0.18]] as const) stroke(ctx, [P(x, y, 0), P(x, y, 4)], '#6a4a2a', 2);
  const [hx, hy] = P(0, 0, 14);
  blob(ctx, [[hx - 14, hy + 2], [hx - 8, hy - 5], [hx + 2, hy - 7], [hx + 12, hy - 3], [hx + 14, hy + 3]], '#d8b858', 'rgba(120,90,20,0.4)');
  for (const [dx, c] of [[-6, '#e8442a'], [2, '#f2a22a'], [8, '#7ab83a']] as const) ball(ctx, hx + dx, hy - 5, 2.6, c, 0.25);
}

function coral(ctx: Ctx, t: number): void {
  shadowAt(ctx, 0, 1, 16, 6, 0.18);
  const cols = ['#f0602a', '#e8549a', '#f2a62a', '#a84ad8'];
  for (const [x, c, h] of [[-9, 0, 16], [0, 1, 22], [9, 2, 14], [4, 3, 11]] as const) {
    const col = cols[c];
    stroke(ctx, [[x, 0], [x, -h * 0.5]], col, 4);
    for (const s of [-1, 1]) { stroke(ctx, [[x, -h * 0.4], [x + s * 6, -h]], col, 3); ball(ctx, x + s * 6, -h, 2.2, shade(col, 1.2), 0); }
    ball(ctx, x, -h * 0.9 + Math.sin(t * 2 + x) * 0.5, 2.6, shade(col, 1.2), 0);
  }
  oval(ctx, 8, -2, 7, 5, '#a8508a'); for (const dx of [4, 8, 12]) stroke(ctx, [[dx, -4], [dx, -1]], 'rgba(255,255,255,0.4)', 0.8);
}

function seaweed(ctx: Ctx, t: number): void {
  shadowAt(ctx, 0, 1, 10, 4, 0.15);
  for (let i = -2; i <= 2; i++) {
    const h = 24 + (Math.abs(i) % 2) * 10;
    const pts: Pt[] = [];
    for (let k = 0; k <= 5; k++) pts.push([i * 4 + Math.sin(t * 2 + k * 0.8 + i) * (k * 1.4), -k * (h / 5)]);
    curve(ctx, pts, ['#2f9a5a', '#3aaa60', '#1f8a4a'][Math.abs(i) % 3], 3);
  }
}

function shipwreck(ctx: Ctx): void {
  shadowAt(ctx, 0, 6, 40, 16, 0.2);
  const w = '#7a5a3a';
  ctx.save(); ctx.rotate(-0.12);
  blob(ctx, [[-34, -6], [-30, -22], [0, -26], [32, -20], [38, -8], [20, 8], [-18, 10]], w, 'rgba(30,20,10,0.4)');
  for (const y of [-20, -13, -6]) stroke(ctx, [[-30, y], [34, y + 2]], 'rgba(0,0,0,0.2)', 1);
  for (const x of [-18, -4, 10, 22]) { oval(ctx, x, -14, 2.4, 2.4, '#1a1a1a'); }
  stroke(ctx, [[6, -24], [2, -60]], '#5a3a1a', 3.6);
  poly(ctx, [[2, -58], [-16, -48], [-14, -34], [3, -40]], 'rgba(230,225,205,0.9)', 'rgba(80,60,30,0.4)');
  stroke(ctx, [[-30, -22], [-36, -34]], '#5a3a1a', 2.4);
  ctx.restore();
  for (const [x, y] of [[-26, 6], [-6, 11], [20, 9]] as const) oval(ctx, x, y, 6, 3, '#8a8a80');
}

function iceBlock(ctx: Ctx, pile = false): void {
  shadowAt(ctx, 0, 3, 24, 9, 0.16);
  const one = (x: number, y: number, s: number) => {
    const c = colours('#bfe4f6');
    box(ctx, x - 0.3 * s, y - 0.3 * s, 0.6 * s, 0.6 * s, 18 * s, { top: '#eaf8ff', left: '#a8d8f0', right: '#86c0e0' }, 0, true);
    void c;
  };
  ctx.save();
  if (pile) { ctx.translate(-6, 4); one(-0.25, 0.1, 1); ctx.translate(14, -2); one(0.1, -0.1, 0.8); ctx.translate(-8, -4); ctx.translate(0, -12); one(0, 0, 0.7); }
  else one(0, 0, 1.4);
  ctx.restore();
  stroke(ctx, [[-4, -22], [-2, -14]], 'rgba(255,255,255,0.8)', 1.2);
}

function mudPit(ctx: Ctx, t: number): void {
  const pts: Pt[] = [[-44, 4], [-26, -16], [10, -22], [44, -6], [48, 14], [14, 32], [-24, 28]];
  blob(ctx, pts.map(([x, y]) => [x * 1.06, y * 1.06] as Pt), '#a08058', false);
  blob(ctx, pts, '#6a4a2a', false);
  blob(ctx, pts.map(([x, y]) => [x * 0.7, y * 0.7 + 2] as Pt), '#7a5a36', false);
  for (const [x, y, ph] of [[-12, 4, 0], [14, 10, 1.7], [24, -4, 3]] as const) { const p = (t * 0.7 + ph) % 1; ctx.strokeStyle = `rgba(210,180,130,${1 - p})`; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(x, y, 2 + p * 4, (2 + p * 4) * 0.45, 0, 0, 6.3); ctx.stroke(); }
  oval(ctx, -20, 14, 4, 1.6, '#4a3018'); oval(ctx, 6, 2, 3, 1.2, '#4a3018');
}

function sandPatch(ctx: Ctx): void {
  const pts: Pt[] = [[-44, 4], [-24, -15], [14, -20], [46, -4], [40, 16], [8, 26], [-26, 22]];
  blob(ctx, pts, '#e8d28a', false);
  blob(ctx, pts.map(([x, y]) => [x * 0.7 + 3, y * 0.65 - 1] as Pt), '#f0dc9a', false);
  for (const [x, y] of [[-14, 0], [6, -6], [22, 6], [-2, 10]] as const) { stroke(ctx, [[x - 8, y], [x, y - 2], [x + 8, y]], 'rgba(160,130,60,0.45)', 1); }
}

function termiteMound(ctx: Ctx): void {
  shadowAt(ctx, 1, 2, 18, 7, 0.2);
  blob(ctx, [[-14, 1], [-10, -16], [-4, -34], [0, -40], [5, -32], [11, -14], [15, 1]], '#b0703c', 'rgba(60,30,10,0.35)');
  poly(ctx, [[0, -40], [5, -32], [11, -14], [15, 1], [4, 1], [3, -20]], 'rgba(0,0,0,0.15)');
  for (const [x, y] of [[-6, -10], [2, -22], [8, -8], [-2, -4]] as const) stroke(ctx, [[x, y], [x + 2, y + 3]], 'rgba(60,30,10,0.4)', 1.1);
}

const mk = (w: number, d: number, draw: (ctx: Ctx, t: number) => void): DecorDef => ({ w, d, draw });

export const DECOR: Record<string, DecorDef> = {
  'tree-oak': mk(1, 1, (c) => oak(c)),
  'tree-baobab': mk(1, 1, baobab),
  'tree-acacia': mk(1, 1, acacia),
  'tree-palm': mk(1, 1, palm),
  'tree-pine': mk(1, 1, (c) => pine(c)),
  'tree-birch': mk(1, 1, birch),
  'tree-willow': mk(1, 1, willow),
  'tree-jungle': mk(1, 1, jungleTree),
  'tree-snowpine': mk(1, 1, (c) => pine(c, true)),
  'tree-bamboo': mk(1, 1, bamboo),
  'tree-cactus': mk(1, 1, cactus),
  'tree-dead': mk(1, 1, deadTree),
  'tree-autumn': mk(1, 1, (c) => oak(c, '#e8902a', BARK)),
  bush: mk(1, 1, (c) => bush(c)),
  'bush-flowers': mk(1, 1, (c) => bush(c, true)),
  hedge: mk(1, 1, hedge),
  'rock-small': mk(1, 1, (c) => rock(c)),
  'rock-big': mk(1, 1, (c) => rock(c, 1.5, '#8e8a82')),
  boulders: mk(2, 2, boulders),
  cliff: mk(2, 1, cliff),
  log: mk(1, 1, (c) => log(c)),
  'log-hollow': mk(1, 1, (c) => log(c, true)),
  stump: mk(1, 1, stump),
  waterfall: mk(2, 2, waterfall),
  pond: mk(3, 3, pond),
  fountain: mk(2, 2, fountain),
  'flower-bed': mk(2, 1, (c) => flowerBed(c, 2, false)),
  'flower-bed-round': mk(1, 1, (c) => flowerBed(c, 1, true)),
  'statue-lion': mk(1, 1, (c) => statue(c, 'lion')),
  'statue-elephant': mk(1, 1, (c) => statue(c, 'elephant')),
  bench: mk(1, 1, bench),
  'picnic-table': mk(2, 1, picnic),
  bin: mk(1, 1, bin),
  'lamp-post': mk(1, 1, lamp),
  signpost: mk(1, 1, signpost),
  'drinking-fountain': mk(1, 1, drinkFountain),
  'climbing-frame': mk(2, 2, climbingFrame),
  'rope-swing': mk(1, 1, ropeSwing),
  ball: mk(1, 1, toyBall),
  'tyre-swing': mk(1, 1, (c, t) => tyre(c, true, t)),
  tyres: mk(1, 1, (c) => tyre(c)),
  nest: mk(1, 1, nest),
  perch: mk(1, 1, perch),
  'scratch-post': mk(1, 1, scratchPost),
  'feeding-station': mk(1, 1, feeder),
  coral: mk(1, 1, coral),
  seaweed: mk(1, 1, seaweed),
  shipwreck: mk(2, 2, shipwreck),
  'ice-block': mk(1, 1, (c) => iceBlock(c)),
  'ice-pile': mk(1, 1, (c) => iceBlock(c, true)),
  'mud-pit': mk(2, 2, mudPit),
  sand: mk(2, 2, sandPatch),
  'termite-mound': mk(1, 1, termiteMound),
  ...TANK_DECOR,
};

export const DECOR_IDS: string[] = Object.keys(DECOR);

/** Draws a decoration standing at the middle of its footprint, whose top corner is at (x, y). */
export function drawDecor(ctx: Ctx, id: string, x: number, y: number, scale = 1, t = 0): void {
  const dd = DECOR[id];
  if (!dd) return;
  const c = P(dd.w / 2, dd.d / 2);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.translate(c[0], c[1]);
  dd.draw(ctx, t);
  ctx.restore();
}
