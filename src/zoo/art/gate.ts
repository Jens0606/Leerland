// The entrance gate of the zoo: a wide roofed arch between two big carved totems, with a hanging name board,
// ticket booths, turnstiles, lanterns and planters. Each theme has its own totems and roof: safari (thatch and
// giraffes), jungle (leaf roof and toucan totems), arctic (snow roof and penguin statues) and classic (tiles and lions).
import { upright } from '../flip';
import { type Ctx, type Pt, P, ball, blob, box, colours, curve, hash, oval, poly, shade, shadow, stroke, taper } from './kit';

export interface GateLook {
  board?: string;
  boardEdge?: string;
  pillar?: string;
  pillarTrim?: string;
  roof?: string;
  wall?: string;
  flags?: [string, string];
  deco?: 'none' | 'thatch' | 'vines' | 'snow';
  logo?: (ctx: Ctx, x: number, y: number) => void;
  /** the name on the board (ZOO when missing) */
  title?: string;
  /** the colours and fittings of the top gate level (b6b.ts): golden trim and a fountain either side */
  gold?: boolean;
  fountains?: boolean;
  /** the level of the gate, 1 to 5 (the plain art is level 4) */
  level?: number;
}

export const lerpP = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/** A pole (round, lit on the left) between two ground-relative points. */
export function pole(ctx: Ctx, tx: number, ty: number, z0: number, z1: number, w: number, col: string): void {
  const a = P(tx, ty, z0);
  const b = P(tx, ty, z1);
  stroke(ctx, [a, b], shade(col, 0.7), w);
  stroke(ctx, [[a[0] - w * 0.12, a[1]], [b[0] - w * 0.12, b[1]]], col, w * 0.7);
  stroke(ctx, [[a[0] - w * 0.25, a[1]], [b[0] - w * 0.25, b[1]]], shade(col, 1.3), w * 0.2);
}

/** Straw thatch on a sloped quad: straw lines in several tones, a ragged fringe along the front edge. */
function thatch(ctx: Ctx, tl: Pt, tr: Pt, bl: Pt, br: Pt, seed: number, snow = false): void {
  const base = snow ? '#e8eef4' : '#c9a44e';
  poly(ctx, [tl, tr, br, bl], base);
  const n = 46;
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    const a = lerpP(tl, tr, u);
    const b = lerpP(bl, br, u);
    const col = snow ? (i % 3 ? '#f8fbff' : '#cddae6') : (['#d8b65e', '#b48f3c', '#e4c76e', '#a37f32'][Math.floor(hash(seed, i, 1) * 4)]);
    stroke(ctx, [a, [b[0] + (hash(seed, i, 2) - 0.5) * 2, b[1]]], col, 2.2);
  }
  // darker bands where the straw is laid in courses
  for (const f of [0.35, 0.65]) stroke(ctx, [lerpP(tl, bl, f), lerpP(tr, br, f)], snow ? 'rgba(120,150,180,0.28)' : 'rgba(90,60,12,0.3)', 1.4);
  // the fringe
  for (let i = 0; i <= n * 1.2; i++) {
    const u = i / (n * 1.2);
    const p = lerpP(bl, br, u);
    const l = 3 + hash(seed, i, 3) * 4;
    stroke(ctx, [p, [p[0] + (hash(seed, i, 4) - 0.5) * 2, p[1] + l]], snow ? '#dfe9f2' : (i % 2 ? '#a07a30' : '#c4a04a'), 1.6);
  }
  stroke(ctx, [tl, tr], snow ? '#ffffff' : '#e8d28a', 2.2);
  stroke(ctx, [bl, br], 'rgba(60,40,10,0.35)', 1.2);
}

function giraffeTotem(ctx: Ctx, tx: number, ty: number, flip: boolean): void {
  const [x, y] = P(tx, ty, 0);
  ctx.save();
  ctx.translate(x, y);
  if (flip) ctx.scale(-1, 1);
  shadow(ctx, 0, 0, 0, 0, 0);
  ctx.fillStyle = 'rgba(20,30,10,0.25)';
  ctx.beginPath(); ctx.ellipse(4, 2, 24, 8, 0, 0, 6.3); ctx.fill();
  const yel = '#e8b42a';
  const brn = '#4a2e1e';
  const blue = '#2a4a9a';
  // legs: striped carved stilts
  for (const [lx, h] of [[-9, 26], [8, 24]] as const) {
    taper(ctx, [lx, 0], [lx * 0.8, -h], 5.5, 4.5, yel);
    for (const z of [5, 12, 19]) stroke(ctx, [[lx - 3, -z], [lx + 3, -z - 1]], brn, 1.8);
    taper(ctx, [lx + 3, 0], [lx * 0.8 + 3, -h], 1.8, 1.4, shade(yel, 0.7));
  }
  // body
  blob(ctx, [[-16, -26], [-10, -40], [6, -42], [16, -34], [12, -24], [-4, -22]], brn, 'rgba(20,10,4,0.5)');
  blob(ctx, [[-14, -28], [-9, -38], [0, -40], [-4, -30]], shade(brn, 1.4), false);
  for (let i = 0; i < 4; i++) ball(ctx, -8 + i * 6, -30 - (i % 2) * 4, 1.4, '#f4e8c8', 0);
  // the long neck: banded yellow, brown and blue, tapering up
  const neck = (z: number): Pt => [8 - z * 0.06, -34 - z];
  taper(ctx, neck(0), neck(62), 11, 6.5, yel);
  taper(ctx, [neck(0)[0] + 4, neck(0)[1]], [neck(62)[0] + 2.5, neck(62)[1]], 3.4, 2, shade(yel, 0.7));
  const bands: Array<[number, number, string]> = [[6, 14, brn], [24, 31, blue], [38, 44, brn], [50, 55, blue]];
  for (const [z0, z1, col] of bands) {
    const wA = 11 - (z0 / 62) * 4.5;
    const wB = 11 - (z1 / 62) * 4.5;
    poly(ctx, [[neck(z0)[0] - wA / 2, neck(z0)[1]], [neck(z0)[0] + wA / 2, neck(z0)[1] + 1.5], [neck(z1)[0] + wB / 2, neck(z1)[1] + 1.5], [neck(z1)[0] - wB / 2, neck(z1)[1]]], col);
    for (let k = 0; k < 3; k++) ball(ctx, neck((z0 + z1) / 2)[0] - 2 + k * 2.4, neck((z0 + z1) / 2)[1] + 1, 0.7, '#f4e8c8', 0);
  }
  stroke(ctx, [[neck(2)[0] - 3, neck(2)[1]], [neck(60)[0] - 2, neck(60)[1]]], 'rgba(255,255,220,0.5)', 1.2);
  // the head: long snout, big ear, horns
  const h0 = neck(66);
  taper(ctx, [h0[0] - 3, h0[1] + 3], [h0[0] + 14, h0[1] + 5], 8.5, 6, shade(yel, 1.04));
  ball(ctx, h0[0] + 14, h0[1] + 5, 3.2, brn, 0);
  ball(ctx, h0[0] + 3, h0[1] + 1, 1.6, '#1b1410', 0);
  ball(ctx, h0[0] + 3.5, h0[1] + 0.4, 0.5, '#fff', 0);
  poly(ctx, [[h0[0] - 4, h0[1] - 1], [h0[0] - 12, h0[1] - 4], [h0[0] - 4, h0[1] + 4]], brn);
  poly(ctx, [[h0[0] - 4, h0[1] - 1], [h0[0] - 10, h0[1] - 3], [h0[0] - 4, h0[1] + 2]], blue);
  for (const dx of [-1, 3]) { stroke(ctx, [[h0[0] + dx, h0[1] - 3], [h0[0] + dx - 0.5, h0[1] - 10]], brn, 1.6); ball(ctx, h0[0] + dx - 0.5, h0[1] - 10.5, 1.8, blue, 0); }
  ctx.restore();
}

function tikiTotem(ctx: Ctx, tx: number, ty: number): void {
  const [x, y] = P(tx, ty, 0);
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = 'rgba(20,30,10,0.25)';
  ctx.beginPath(); ctx.ellipse(3, 2, 18, 6, 0, 0, 6.3); ctx.fill();
  const wood = '#7a4a28';
  taper(ctx, [0, 0], [0, -92], 17, 14, wood);
  taper(ctx, [-4, 0], [-4, -92], 5, 4, shade(wood, 1.3));
  const cols = ['#2a9a5a', '#e8442a', '#f2c22a', '#2a6ab8'];
  // stacked carved faces and a toucan on top
  for (let i = 0; i < 3; i++) {
    const cy = -16 - i * 26;
    oval(ctx, 0, cy, 11, 10, shade(wood, 1.12), 0, 'rgba(30,16,6,0.5)');
    poly(ctx, [[-9, cy - 9], [9, cy - 9], [9, cy - 5], [-9, cy - 5]], cols[i]);
    ball(ctx, -4, cy - 1, 2.6, '#fff4d0', 0); ball(ctx, 4, cy - 1, 2.6, '#fff4d0', 0);
    ball(ctx, -4, cy - 1, 1.2, '#1b1410', 0); ball(ctx, 4, cy - 1, 1.2, '#1b1410', 0);
    poly(ctx, [[-5, cy + 4], [5, cy + 4], [3, cy + 8], [-3, cy + 8]], '#2a1408');
    for (const dx of [-3, 0, 3]) stroke(ctx, [[dx, cy + 4], [dx, cy + 8]], '#f4e8c8', 1);
    for (const s of [-1, 1]) poly(ctx, [[s * 14, cy - 8], [s * 22, cy - 2], [s * 14, cy + 4]], cols[(i + 1) % 4]);
  }
  // toucan
  ball(ctx, 0, -98, 8, '#1a1a22', 0.1);
  poly(ctx, [[2, -100], [18, -96], [16, -90], [2, -92]], '#f2a22a');
  poly(ctx, [[2, -97], [16, -95], [16, -90], [2, -92]], '#e8442a');
  ball(ctx, -1, -100, 1.6, '#fff', 0); ball(ctx, -1, -100, 0.8, '#000', 0);
  ball(ctx, 0, -92, 4, '#f4f4f0', 0);
  for (let i = 0; i < 5; i++) { const a = -1 + i * 0.5; curve(ctx, [[0, -60 - i * 4], [Math.sin(a) * 18, -70 - i * 6], [Math.sin(a) * 24, -56 - i * 4]], i % 2 ? '#2f8f48' : '#4aa83a', 2); }
  ctx.restore();
}

function penguinStatue(ctx: Ctx, tx: number, ty: number): void {
  const [x, y] = P(tx, ty, 0);
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = 'rgba(20,30,50,0.22)';
  ctx.beginPath(); ctx.ellipse(3, 2, 20, 7, 0, 0, 6.3); ctx.fill();
  // an ice plinth and a big carved penguin
  poly(ctx, [[-16, 0], [16, 0], [13, -26], [-13, -26]], '#cfe6f6', 'rgba(110,150,190,0.6)');
  poly(ctx, [[-16, 0], [-4, 0], [-4, -26], [-13, -26]], 'rgba(255,255,255,0.45)');
  poly(ctx, [[-13, -26], [13, -26], [8, -32], [-8, -32]], '#eaf6ff');
  blob(ctx, [[-11, -32], [-13, -56], [-6, -76], [6, -76], [13, -56], [11, -32]], '#26303c', 'rgba(10,20,30,0.5)');
  blob(ctx, [[-7, -34], [-8, -54], [0, -66], [8, -54], [7, -34]], '#f6f9fc', false);
  ball(ctx, 0, -74, 8, '#26303c', 0.1);
  ball(ctx, -3, -75, 1.6, '#fff', 0); ball(ctx, 3, -75, 1.6, '#fff', 0); ball(ctx, -3, -75, 0.8, '#000', 0); ball(ctx, 3, -75, 0.8, '#000', 0);
  poly(ctx, [[-2, -72], [2, -72], [0, -68]], '#f2a22a');
  poly(ctx, [[-11, -50], [-20, -42], [-11, -38]], '#1e2630');
  poly(ctx, [[11, -50], [20, -42], [11, -38]], '#1e2630');
  stroke(ctx, [[-5, -34], [-9, -32]], '#f2a22a', 2.5); stroke(ctx, [[5, -34], [9, -32]], '#f2a22a', 2.5);
  // a scarf in the zoo's colours
  poly(ctx, [[-8, -62], [8, -62], [8, -58], [-8, -58]], '#e8442a');
  ctx.restore();
}

function lionPillar(ctx: Ctx, tx: number, ty: number, stone: string): void {
  const [x, y] = P(tx, ty, 0);
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = 'rgba(20,30,10,0.25)';
  ctx.beginPath(); ctx.ellipse(3, 2, 20, 7, 0, 0, 6.3); ctx.fill();
  poly(ctx, [[-13, 0], [13, 0], [11, -58], [-11, -58]], stone, 'rgba(40,30,20,0.45)');
  poly(ctx, [[-13, 0], [-3, 0], [-3, -58], [-11, -58]], 'rgba(255,255,240,0.28)');
  poly(ctx, [[3, 0], [13, 0], [11, -58], [3, -58]], 'rgba(30,20,10,0.22)');
  for (const z of [14, 28, 42]) stroke(ctx, [[-12, -z], [12, -z]], 'rgba(60,44,28,0.3)', 1);
  poly(ctx, [[-15, -58], [15, -58], [13, -64], [-13, -64]], shade(stone, 1.15), 'rgba(40,30,20,0.45)');
  // a lion lying on top
  const c = '#d9a85a';
  blob(ctx, [[-12, -64], [-10, -74], [4, -76], [12, -70], [11, -64]], c, 'rgba(60,36,10,0.5)');
  ball(ctx, 11, -74, 8, '#b8802e', 0.1);
  ball(ctx, 12, -73, 5.2, c, 0.15);
  ball(ctx, 9, -75, 1, '#1b1410', 0); ball(ctx, 14, -75, 1, '#1b1410', 0);
  oval(ctx, 17, -71, 2.6, 1.8, '#4a2c14');
  stroke(ctx, [[-12, -66], [-19, -60]], c, 3);
  ctx.restore();
}

/** The canopy over the gate: thatch, leaf, snow or tile. */
function canopy(ctx: Ctx, deco: string, roof: string): void {
  const top = (x: number, y: number, z: number): Pt => P(x, y, z);
  if (deco === 'thatch') {
    // wavy long thatch over the whole width, and a higher dome over the doorway
    thatch(ctx, top(-0.2, 0.05, 104), top(3.2, 0.05, 104), top(-0.2, 1.02, 84), top(3.2, 1.02, 84), 11);
    thatch(ctx, top(0.7, 0.1, 124), top(2.3, 0.1, 124), top(0.7, 0.92, 100), top(2.3, 0.92, 100), 23);
  } else if (deco === 'snow') {
    thatch(ctx, top(-0.2, 0.05, 104), top(3.2, 0.05, 104), top(-0.2, 1.02, 84), top(3.2, 1.02, 84), 11, true);
    thatch(ctx, top(0.7, 0.1, 124), top(2.3, 0.1, 124), top(0.7, 0.92, 100), top(2.3, 0.92, 100), 23, true);
    for (let i = 0; i < 18; i++) { const p = lerpP(top(-0.2, 1.02, 84), top(3.2, 1.02, 84), i / 17); poly(ctx, [[p[0] - 1.4, p[1] + 3], [p[0] + 1.4, p[1] + 3], [p[0], p[1] + 6 + hash(i, 1, 1) * 9]], 'rgba(220,240,255,0.9)'); }
  } else if (deco === 'vines') {
    // a roof of big overlapping leaves
    poly(ctx, [top(-0.2, 0.05, 104), top(3.2, 0.05, 104), top(3.2, 1.02, 84), top(-0.2, 1.02, 84)], '#2f8a3c');
    for (let r = 0; r < 4; r++) for (let i = 0; i < 22; i++) {
      const u = i / 21;
      const a = lerpP(top(-0.2, 0.05, 104), top(3.2, 0.05, 104), u);
      const b = lerpP(top(-0.2, 1.02, 84), top(3.2, 1.02, 84), u);
      const p = lerpP(a, b, (r + 0.5) / 4);
      const col = [['#3aa04a', '#58b85a'], ['#2f8a3c', '#4aa84a'], ['#44a850', '#68c868']][(i + r) % 3];
      poly(ctx, [[p[0] - 6, p[1] - 3], [p[0] + 6, p[1] - 3], [p[0] + 3, p[1] + 9], [p[0], p[1] + 12], [p[0] - 3, p[1] + 9]], col[0]);
      stroke(ctx, [[p[0], p[1] - 3], [p[0], p[1] + 10]], col[1], 1);
    }
    thatch(ctx, top(0.7, 0.1, 124), top(2.3, 0.1, 124), top(0.7, 0.92, 100), top(2.3, 0.92, 100), 5);
  } else {
    // red tiles in courses
    poly(ctx, [top(-0.15, 0.05, 98), top(3.15, 0.05, 98), top(3.15, 1.02, 80), top(-0.15, 1.02, 80)], roof);
    for (let r = 0; r < 6; r++) {
      const f = r / 6;
      const a = lerpP(top(-0.15, 0.05, 98), top(-0.15, 1.02, 80), f);
      const b = lerpP(top(3.15, 0.05, 98), top(3.15, 1.02, 80), f);
      stroke(ctx, [a, b], 'rgba(60,16,8,0.4)', 1);
      for (let i = 0; i < 24; i++) { const p = lerpP(a, b, (i + (r % 2) * 0.5) / 24); stroke(ctx, [[p[0], p[1]], [p[0], p[1] + 4]], 'rgba(60,16,8,0.25)', 0.8); ball(ctx, p[0] - 1, p[1] + 1, 0.8, 'rgba(255,200,170,0.3)', 0); }
    }
    stroke(ctx, [top(-0.15, 1.02, 80), top(3.15, 1.02, 80)], shade(roof, 0.6), 2);
    stroke(ctx, [top(-0.15, 0.05, 98), top(3.15, 0.05, 98)], shade(roof, 1.4), 2.2);
  }
}

/** The name on a board: gold letters with a dark edge, as large as fits across `maxW` (never above `size`). */
export function boardTitle(ctx: Ctx, text: string, cx: number, y: number, maxW: number, size: number, bottom: number): void {
  let px = size;
  ctx.font = `bold ${px}px sans-serif`;
  if (ctx.measureText) while (px > 7 && ctx.measureText(text).width > maxW) { px -= 1; ctx.font = `bold ${px}px sans-serif`; }
  ctx.textAlign = 'center';
  ctx.lineWidth = Math.max(2, px / 6);
  ctx.strokeStyle = '#1a0e06';
  ctx.save();
  upright(ctx, cx);
  ctx.strokeText(text, cx, y);
  const gr = ctx.createLinearGradient(0, bottom - 26, 0, bottom - 12);
  gr.addColorStop(0, '#fff0a0'); gr.addColorStop(1, '#e8a81e');
  ctx.fillStyle = gr;
  ctx.fillText(text, cx, y);
  ctx.restore();
  ctx.textAlign = 'left';
}

/** A round fountain with a tiered bowl and arcs of water (the top level of the gate). */
function fountain(ctx: Ctx, tx: number, ty: number): void {
  const [x, y] = P(tx, ty, 0);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1.45, 1.45);
  ctx.translate(-x, -y);
  oval(ctx, x, y + 2, 15, 7.5, 'rgba(20,30,10,0.22)');
  oval(ctx, x, y - 2, 14, 7, '#e8d8a8', 0, 'rgba(60,40,10,0.6)');
  oval(ctx, x, y - 4, 11.5, 5.4, '#5ac0e8');
  oval(ctx, x - 2, y - 5, 5, 2, 'rgba(255,255,255,0.45)');
  stroke(ctx, [[x, y - 4], [x, y - 22]], '#d8b44a', 3.4);
  oval(ctx, x, y - 14, 7, 3, '#e8d8a8', 0, 'rgba(60,40,10,0.6)');
  oval(ctx, x, y - 22, 4, 1.8, '#e8d8a8', 0, 'rgba(60,40,10,0.6)');
  for (const k of [-1, 1]) { curve(ctx, [[x, y - 24], [x + k * 8, y - 30], [x + k * 13, y - 12]], 'rgba(170,230,250,0.9)', 1.6); curve(ctx, [[x, y - 24], [x + k * 4, y - 32], [x + k * 7, y - 16]], 'rgba(220,245,255,0.9)', 1.4); }
  ball(ctx, x, y - 27, 2.2, '#f4fcff', 0);
  ctx.restore();
}

/** The gate. (0, 0) is the top corner of its 3 by 1 footprint. */
export function drawGate(ctx: Ctx, t: number, style: GateLook = {}): void {
  void t;
  const deco = style.deco ?? 'none';
  shadow(ctx, 1.5, 0.6, 96, 30, 0.2);
  // paving in front and a low planter wall either side
  for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) {
    const x0 = i * 0.5;
    const y0 = 0.15 + j * 0.45;
    poly(ctx, [P(x0 + 0.02, y0 + 0.02), P(x0 + 0.48, y0 + 0.02), P(x0 + 0.48, y0 + 0.43), P(x0 + 0.02, y0 + 0.43)], (i + j) % 2 ? '#d6c9a8' : '#cdbf9c');
  }
  // the back poles of the arch and the carved totems in front of the outer poles
  const wood = style.gold ? '#d8a82a' : deco === 'snow' ? '#c9d8e6' : deco === 'none' ? (style.pillar ?? '#c8a878') : '#7a5a34';
  // ticket booths at both ends (roofed, with an awning and a window)
  for (const x0 of [0.1, 2.25]) {
    box(ctx, x0, 0.12, 0.65, 0.76, 26, colours(style.wall ?? '#f4e2b8'));
    poly(ctx, [P(x0 - 0.06, 0.06, 26), P(x0 + 0.71, 0.06, 26), P(x0 + 0.71, 0.94, 26), P(x0 - 0.06, 0.94, 26)], shade(style.roof ?? '#c8503a', 1.05));
    box(ctx, x0 - 0.06, 0.06, 0.77, 0.88, 4, colours(style.roof ?? '#c8503a'), 26);
    poly(ctx, [P(x0 + 0.08, 0.88, 8), P(x0 + 0.57, 0.88, 8), P(x0 + 0.57, 0.88, 21), P(x0 + 0.08, 0.88, 21)], '#fff2b0', 'rgba(60,40,20,0.6)');
    for (let i = 0; i < 5; i++) poly(ctx, [P(x0 + 0.04 + i * 0.12, 0.88, 22), P(x0 + 0.16 + i * 0.12, 0.88, 22), P(x0 + 0.16 + i * 0.12, 1.0, 18), P(x0 + 0.04 + i * 0.12, 1.0, 18)], i % 2 ? '#ffffff' : (style.flags?.[0] ?? '#e8442a'));
  }
  // turnstiles
  for (const x of [1.0, 1.5, 2.0]) {
    pole(ctx, x, 0.75, 0, 14, 3, '#586270');
    const [ax, ay] = P(x, 0.75, 12);
    stroke(ctx, [[ax - 4, ay + 1], [ax + 4, ay - 1]], '#c8d0d8', 1.6);
    ball(ctx, ax, ay - 3, 1.2, '#4ac864', 0);
  }
  // main poles of the arch
  for (const x of [0.88, 2.12]) { pole(ctx, x, 0.15, 0, 96, 5, wood); pole(ctx, x, 0.9, 0, 88, 6.5, wood); }
  for (const x of [0.88, 2.12]) for (const z of [20, 44, 68]) { const [a, b] = [P(x, 0.9, z), P(x, 0.9, z + 3)]; stroke(ctx, [a, b], shade(wood, 0.55), 7); }
  // sloping braces
  for (const [x0, x1] of [[0.88, 0.2], [2.12, 2.8]] as const) stroke(ctx, [P(x0, 0.9, 78), P(x1, 0.9, 92)], shade(wood, 0.85), 3.4);
  if (style.gold) {
    stroke(ctx, [P(0.82, 0.9, 98), P(2.18, 0.9, 98)], '#f6d04a', 3);
    for (const x of [0.88, 2.12]) { ball(ctx, P(x, 0.9, 104)[0], P(x, 0.9, 104)[1], 4.2, '#f6c52a', 0.3); }
  }
  // the board with the name, hung from the beam
  const board = style.board ?? '#3aa850';
  const edge = style.boardEdge ?? '#2a7a3a';
  const bl = P(0.95, 0.88, 36);
  const br = P(2.05, 0.88, 36);
  const bw = br[0] - bl[0];
  poly(ctx, [[bl[0] - 1, bl[1] - 28], [br[0] + 1, br[1] - 28], [br[0] + 1, br[1] + 1], [bl[0] - 1, bl[1] + 1]], deco === 'none' ? edge : '#2a1c12');
  poly(ctx, [[bl[0] + 2, bl[1] - 25], [br[0] - 2, br[1] - 25], [br[0] - 2, br[1] - 2], [bl[0] + 2, bl[1] - 2]], board);
  stroke(ctx, [[bl[0] + 4, bl[1] - 23], [br[0] - 4, br[1] - 23]], 'rgba(255,255,255,0.12)', 1);
  // a pattern frieze under the letters
  for (let i = 0; i < 12; i++) { const px = bl[0] + 6 + i * ((bw - 12) / 11); poly(ctx, [[px - 2.5, bl[1] - 5], [px + 2.5, bl[1] - 5], [px, bl[1] - 9]], i % 2 ? '#e8b42a' : '#c8503a'); }
  boardTitle(ctx, style.title ?? 'ZOO', (bl[0] + br[0]) / 2, bl[1] - 13, bw - 10, 17, bl[1]);
  // chains
  for (const x of [1.02, 1.98]) stroke(ctx, [P(x, 0.88, 36 + 28), P(x, 0.88, 82)], '#3a2c20', 1.2);
  // lanterns
  for (const x of [0.5, 1.5, 2.5]) {
    const a = P(x, 0.92, 80);
    stroke(ctx, [a, [a[0], a[1] + 6]], '#3a2c20', 1);
    poly(ctx, [[a[0] - 3, a[1] + 6], [a[0] + 3, a[1] + 6], [a[0] + 2.4, a[1] + 14], [a[0] - 2.4, a[1] + 14]], '#ffd870', '#3a2c20');
    ball(ctx, a[0], a[1] + 10, 5, 'rgba(255,220,120,0.25)', 0);
  }
  canopy(ctx, deco, style.roof ?? '#c8503a');
  // the totems / statues
  if (deco === 'thatch') { giraffeTotem(ctx, -0.35, 0.95, false); giraffeTotem(ctx, 3.35, 0.95, true); }
  else if (deco === 'vines') { tikiTotem(ctx, -0.3, 0.95); tikiTotem(ctx, 3.3, 0.95); }
  else if (deco === 'snow') { penguinStatue(ctx, -0.3, 0.95); penguinStatue(ctx, 3.3, 0.95); }
  else { lionPillar(ctx, -0.3, 0.95, style.pillar ?? '#c8a878'); lionPillar(ctx, 3.3, 0.95, style.pillar ?? '#c8a878'); }
  // the logo above the doorway
  if (style.logo) { const [lx, ly] = P(1.5, 0.3, 140); style.logo(ctx, lx, ly); }
  else { const [gx, gy] = P(1.5, 0.3, 134); ball(ctx, gx, gy - 1, 3.6, '#f0b848', 0); ball(ctx, gx - 6, gy + 1, 2.1, '#f0b848', 0); ball(ctx, gx + 6, gy + 1, 2.1, '#f0b848', 0); }
  // flags on the highest point
  for (const [fx, c] of [[0.88, style.flags?.[0] ?? '#e8442a'], [2.12, style.flags?.[1] ?? '#3a78d8']] as const) {
    const [px, py] = P(fx, 0.15, 98);
    stroke(ctx, [[px, py], [px, py - 18]], '#6a4a2a', 1.4);
    poly(ctx, [[px, py - 18], [px + 12, py - 14], [px, py - 8]], c);
  }
  // planters with flowers and bushes at the foot of the totems (the top level has a fountain instead)
  if (style.fountains) { fountain(ctx, 0.0, 1.3); fountain(ctx, 3.0, 1.3); }
  else for (const x of [0.1, 2.9]) {
    const [px, py] = P(x, 1.12, 0);
    oval(ctx, px, py, 12, 5, '#8a6a4a');
    for (let i = 0; i < 8; i++) ball(ctx, px - 9 + i * 2.6, py - 4 - (i % 3) * 2, 3, i % 2 ? '#3f9b3b' : '#56ae48', 0.1);
    for (let i = 0; i < 5; i++) ball(ctx, px - 6 + i * 3, py - 8 - (i % 2) * 2, 1.7, ['#e8442a', '#f7c42a', '#f48ab4', '#fff', '#a65ad4'][i], 0);
  }
}
