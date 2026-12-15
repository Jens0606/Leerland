// Batch 6: ten more food and gift shops, each its own little building (2 by 1 tiles) with a big sign-prop on the roof: a slushy cup, an ice-cream
// cone, a waffle, a hot dog, candyfloss, a steaming mug, an orange, a cupcake, a pretzel and a teddy bear. All drawn by code in the cartoon style
// (fat shapes, a dark rim, a lit patch). A shop's level (1 to 5) changes how rich it looks: a scalloped awning, a second stripe, a bigger prop and
// golden trim. The picture turns with the building (art/kit.ts `withTurn`): the counter side is the one that faces the door.
import type { BuildingDef } from './buildings';
import { type Ctx, type Pt, P, ball, blob, box, colours, faceShown, gable, onFace, oval, poly, shade, shadow, stroke } from './kit';
import { upright } from '../flip';

export interface ShopLook { id: string; label: string; wall: string; roof: string; c1: string; c2: string; prop: (ctx: Ctx, x: number, y: number, s: number, lv: number) => void; goods: string[] }

// (the same two wall helpers as in buildings.ts; copied so that this file does not need that one at load time)
const faceL = (x: number, y: number, w: number, d: number, u0: number, u1: number, z0: number, z1: number): Pt[] => onFace('SW', [P(x + u0 * w, y + d, z0), P(x + u1 * w, y + d, z0), P(x + u1 * w, y + d, z1), P(x + u0 * w, y + d, z1)]);
const faceR = (x: number, y: number, w: number, d: number, u0: number, u1: number, z0: number, z1: number): Pt[] => onFace('SE', [P(x + w, y + u0 * d, z0), P(x + w, y + u1 * d, z0), P(x + w, y + u1 * d, z1), P(x + w, y + u0 * d, z1)]);

const RIM = 'rgba(40,20,8,0.55)';

// ----- the props (the origin is the middle of the picture; they stand on y = 0 and go up) -----
function cup(ctx: Ctx, x: number, y: number, s: number, lv: number): void {
  const w = 9 * s;
  const h = 20 * s;
  poly(ctx, [[x - w, y - h], [x + w, y - h], [x + w * 0.65, y], [x - w * 0.65, y]], '#eaf6ff', RIM);
  poly(ctx, [[x - w * 0.92, y - h * 0.7], [x + w * 0.92, y - h * 0.7], [x + w * 0.7, y - 1], [x - w * 0.7, y - 1]], '#3aa6e8');
  poly(ctx, [[x - w * 0.9, y - h * 0.4], [x + w * 0.88, y - h * 0.4], [x + w * 0.7, y - 1], [x - w * 0.7, y - 1]], '#e8446a');
  blob(ctx, [[x - w, y - h], [x - w * 0.6, y - h - 9 * s], [x, y - h - 14 * s], [x + w * 0.6, y - h - 9 * s], [x + w, y - h]], '#bfe8ff', RIM);
  stroke(ctx, [[x + 3 * s, y - h - 8 * s], [x + 9 * s, y - h - 26 * s]], '#e8442a', 2.4 * s);
  stroke(ctx, [[x - w * 0.6, y - h * 0.9], [x - w * 0.5, y - 3]], 'rgba(255,255,255,0.7)', 1.6);
  if (lv >= 4) ball(ctx, x + 8 * s, y - h - 5 * s, 2.6 * s, '#f2c22a', 0.2);
}
function cone(ctx: Ctx, x: number, y: number, s: number): void {
  poly(ctx, [[x - 8 * s, y - 16 * s], [x + 8 * s, y - 16 * s], [x, y]], '#e8b060', RIM);
  for (let i = -1; i <= 1; i++) stroke(ctx, [[x + i * 4 * s, y - 16 * s], [x + i * 1.5 * s, y - 4 * s]], '#c88a3a', 1);
  ball(ctx, x, y - 20 * s, 9 * s, '#f8a8c8', 0.25);
  ball(ctx, x - 1 * s, y - 30 * s, 7.2 * s, '#fff2d0', 0.25);
  ball(ctx, x - 1 * s, y - 37.5 * s, 2.4 * s, '#e03a30', 0.3);
  stroke(ctx, [[x - 8 * s, y - 20 * s], [x - 6 * s, y - 16 * s]], 'rgba(255,255,255,0.6)', 1.4);
}
function waffle(ctx: Ctx, x: number, y: number, s: number, lv: number): void {
  const w = 16 * s;
  const h = 14 * s;
  blob(ctx, [[x - w, y - h * 1.6], [x + w, y - h * 1.6], [x + w, y - h * 0.2], [x - w, y - h * 0.2]], '#e8b050', RIM);
  for (let i = 1; i < 4; i++) {
    stroke(ctx, [[x - w + (i * w) / 2, y - h * 1.6], [x - w + (i * w) / 2, y - h * 0.2]], '#b8782a', 1.4);
    stroke(ctx, [[x - w, y - h * 1.6 + (i * h * 1.4) / 4], [x + w, y - h * 1.6 + (i * h * 1.4) / 4]], '#b8782a', 1.4);
  }
  ball(ctx, x - 4 * s, y - h * 1.1, 6 * s, '#fffaf0', 0.2);
  ball(ctx, x + 6 * s, y - h * 0.95, 4.4 * s, '#fffaf0', 0.2);
  for (const [dx, dy, c] of [[-5, -1.4, '#d8283a'], [4, -1.2, '#8a2ac8'], [8, -0.9, '#d8283a']] as const) ball(ctx, x + dx * s, y + dy * s - h * 1.1 - 3 * s, 2.4 * s, c, 0.3);
  if (lv >= 3) { stroke(ctx, [[x - w * 0.8, y - h * 0.6], [x + w * 0.2, y - h * 1.5]], '#8a4a1a', 1.6); }
}
function hotdog(ctx: Ctx, x: number, y: number, s: number): void {
  blob(ctx, [[x - 19 * s, y - 5 * s], [x - 15 * s, y - 14 * s], [x + 15 * s, y - 14 * s], [x + 19 * s, y - 5 * s], [x + 12 * s, y], [x - 12 * s, y]], '#e8b060', RIM);
  blob(ctx, [[x - 21 * s, y - 14 * s], [x - 18 * s, y - 22 * s], [x + 18 * s, y - 22 * s], [x + 21 * s, y - 14 * s], [x, y - 11 * s]], '#c8452a', RIM);
  const zig: Array<[number, number]> = [];
  for (let i = 0; i <= 8; i++) zig.push([x - 16 * s + i * 4 * s, y - 20 * s - (i % 2) * 3 * s]);
  stroke(ctx, zig, '#f2c22a', 2.4 * s);
  stroke(ctx, [[x - 16 * s, y - 12 * s], [x + 14 * s, y - 12 * s]], 'rgba(255,255,255,0.35)', 1.2);
}
function candyfloss(ctx: Ctx, x: number, y: number, s: number, lv: number): void {
  stroke(ctx, [[x, y], [x, y - 20 * s]], '#f4eee0', 3 * s);
  for (const [dx, dy, r, c] of [[-9, -26, 9, '#f8a0d0'], [8, -27, 9, '#f8b8e0'], [0, -36, 10, '#f48ac8'], [-1, -26, 11, '#fbc8e8'], [11, -34, 6, '#f8a0d0'], [-12, -34, 6, '#f8b8e0']] as const) ball(ctx, x + dx * s, y + dy * s, r * s, c, 0.2);
  if (lv >= 2) for (const [dx, dy] of [[-6, -38], [6, -30], [0, -26]] as const) ball(ctx, x + dx * s, y + dy * s, 1.1 * s, '#ffffff', 0);
}
function mug(ctx: Ctx, x: number, y: number, s: number, lv: number, t = 0.3): void {
  blob(ctx, [[x - 11 * s, y - 18 * s], [x + 11 * s, y - 18 * s], [x + 10 * s, y - 2 * s], [x + 6 * s, y], [x - 6 * s, y], [x - 10 * s, y - 2 * s]], '#f6f0e4', RIM);
  oval(ctx, x, y - 18 * s, 11 * s, 3.4 * s, '#6a3a1e', 0, RIM);
  oval(ctx, x, y - 18.4 * s, 8 * s, 2 * s, '#8a5a38');
  ctx.strokeStyle = '#f6f0e4'; ctx.lineWidth = 3.4 * s; ctx.beginPath(); ctx.arc(x + 13 * s, y - 10 * s, 5 * s, -1.4, 1.4); ctx.stroke();
  poly(ctx, [[x - 10 * s, y - 12 * s], [x + 10 * s, y - 12 * s], [x + 9 * s, y - 8 * s], [x - 9 * s, y - 8 * s]], '#c8503a');
  for (const dx of [-4, 3]) { const a = Math.sin(t * 3 + dx) * 1.2; stroke(ctx, [[x + dx * s, y - 22 * s], [x + (dx + 2 + a) * s, y - 30 * s], [x + (dx - 1) * s, y - 38 * s]], 'rgba(255,255,255,0.7)', 2); }
  if (lv >= 3) ball(ctx, x - 3 * s, y - 20 * s, 2.4 * s, '#fffaf0', 0.2);
}
function orange(ctx: Ctx, x: number, y: number, s: number): void {
  ball(ctx, x, y - 14 * s, 14 * s, '#f08a2a', 0.2);
  ball(ctx, x, y - 14 * s, 11.5 * s, '#ffd070', 0);
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; stroke(ctx, [[x, y - 14 * s], [x + Math.cos(a) * 11 * s, y - 14 * s + Math.sin(a) * 11 * s]], '#f8f0c0', 1.2); }
  ball(ctx, x, y - 14 * s, 2.4 * s, '#f8f0c0', 0);
  poly(ctx, [[x + 5 * s, y - 28 * s], [x + 15 * s, y - 34 * s], [x + 12 * s, y - 24 * s]], '#4aa84a', RIM);
}
function cupcake(ctx: Ctx, x: number, y: number, s: number): void {
  poly(ctx, [[x - 11 * s, y - 12 * s], [x + 11 * s, y - 12 * s], [x + 8 * s, y], [x - 8 * s, y]], '#e8a8c8', RIM);
  for (let i = -2; i <= 2; i++) stroke(ctx, [[x + i * 4 * s, y - 12 * s], [x + i * 3 * s, y - 1]], '#c878a0', 1);
  blob(ctx, [[x - 13 * s, y - 12 * s], [x - 11 * s, y - 22 * s], [x, y - 30 * s], [x + 11 * s, y - 22 * s], [x + 13 * s, y - 12 * s]], '#fff2f6', RIM);
  blob(ctx, [[x - 8 * s, y - 20 * s], [x, y - 26 * s], [x + 8 * s, y - 20 * s]], '#f8a8d0', false);
  ball(ctx, x, y - 32 * s, 3.4 * s, '#e0283a', 0.3);
  for (const [dx, dy] of [[-6, -17], [5, -19], [-1, -23]] as const) ball(ctx, x + dx * s, y + dy * s, 1 * s, '#f2c22a', 0);
}
function pretzel(ctx: Ctx, x: number, y: number, s: number): void {
  const c = '#b8742a';
  ctx.strokeStyle = shade(c, 0.6); ctx.lineWidth = 7 * s; ctx.lineCap = 'round';
  const path = (): void => { ctx.beginPath(); ctx.moveTo(x - 12 * s, y - 4 * s); ctx.bezierCurveTo(x - 20 * s, y - 28 * s, x - 2 * s, y - 32 * s, x, y - 14 * s); ctx.bezierCurveTo(x + 2 * s, y - 32 * s, x + 20 * s, y - 28 * s, x + 12 * s, y - 4 * s); ctx.moveTo(x - 12 * s, y - 4 * s); ctx.bezierCurveTo(x - 6 * s, y - 14 * s, x + 6 * s, y - 14 * s, x + 12 * s, y - 4 * s); };
  path(); ctx.stroke();
  ctx.strokeStyle = c; ctx.lineWidth = 5 * s; path(); ctx.stroke();
  for (const [dx, dy] of [[-12, -20], [-6, -28], [8, -26], [13, -17], [0, -10], [-4, -17]] as const) ball(ctx, x + dx * s, y + dy * s, 0.9 * s, '#fff6e0', 0);
}
function teddy(ctx: Ctx, x: number, y: number, s: number, lv: number): void {
  const c = '#c8905a';
  ball(ctx, x, y - 10 * s, 11 * s, c, 0.2);
  ball(ctx, x, y - 10 * s, 6.5 * s, '#e8c898', 0);
  ball(ctx, x, y - 27 * s, 9 * s, c, 0.2);
  ball(ctx, x - 8 * s, y - 34 * s, 3.6 * s, c, 0); ball(ctx, x + 8 * s, y - 34 * s, 3.6 * s, c, 0);
  ball(ctx, x - 3 * s, y - 28 * s, 1.2 * s, '#222', 0); ball(ctx, x + 3 * s, y - 28 * s, 1.2 * s, '#222', 0);
  oval(ctx, x, y - 24.5 * s, 3.6 * s, 2.6 * s, '#e8c898'); ball(ctx, x, y - 25.4 * s, 1.1 * s, '#3a2412', 0);
  ball(ctx, x - 11 * s, y - 14 * s, 3.6 * s, c, 0); ball(ctx, x + 11 * s, y - 14 * s, 3.6 * s, c, 0);
  poly(ctx, [[x - 6 * s, y - 19 * s], [x - 1 * s, y - 17.5 * s], [x - 6 * s, y - 15 * s]], '#e8442a'); poly(ctx, [[x + 6 * s, y - 19 * s], [x + 1 * s, y - 17.5 * s], [x + 6 * s, y - 15 * s]], '#e8442a');
  if (lv >= 4) poly(ctx, [[x - 5 * s, y - 35 * s], [x + 5 * s, y - 35 * s], [x + 6 * s, y - 40 * s], [x + 2 * s, y - 37.5 * s], [x, y - 41 * s], [x - 2 * s, y - 37.5 * s], [x - 6 * s, y - 40 * s]], '#f2c22a', RIM);
}

export const SHOPS6: ShopLook[] = [
  { id: 'shop-slushy', label: 'SLUSHY', wall: '#d8f0fb', roof: '#3a9ad8', c1: '#3a9ad8', c2: '#ffffff', prop: cup, goods: ['#3aa6e8', '#e8446a', '#7ad84a'] },
  { id: 'shop-icecream', label: 'ICE CREAM', wall: '#fde4ee', roof: '#e8709a', c1: '#e8709a', c2: '#fff6f0', prop: (c, x, y, s) => cone(c, x, y, s), goods: ['#f8a8c8', '#fff2d0', '#8a5a38'] },
  { id: 'shop-waffle', label: 'WAFFLES', wall: '#f6e0b0', roof: '#b8782a', c1: '#c8782a', c2: '#fff2d0', prop: waffle, goods: ['#e8b050', '#d8283a', '#fffaf0'] },
  { id: 'shop-hotdog', label: 'HOT DOGS', wall: '#f8dcc0', roof: '#d8442a', c1: '#d8442a', c2: '#f2c22a', prop: (c, x, y, s) => hotdog(c, x, y, s), goods: ['#c8452a', '#e8b060', '#f2c22a'] },
  { id: 'shop-candyfloss', label: 'CANDYFLOSS', wall: '#f8e0f4', roof: '#c868d8', c1: '#f070b8', c2: '#ffffff', prop: candyfloss, goods: ['#f8a0d0', '#a8d8f8', '#fbc8e8'] },
  { id: 'shop-hotdrinks', label: 'HOT CHOC', wall: '#e8d0b8', roof: '#6a3e22', c1: '#8a4a2a', c2: '#f2e0c0', prop: mug, goods: ['#6a3a1e', '#f6f0e4', '#c8503a'] },
  { id: 'shop-juice', label: 'JUICE', wall: '#fdf0c8', roof: '#f08a2a', c1: '#f08a2a', c2: '#ffffff', prop: (c, x, y, s) => orange(c, x, y, s), goods: ['#f08a2a', '#e8d83a', '#d83a4a'] },
  { id: 'shop-cupcake', label: 'CUPCAKES', wall: '#fce8f0', roof: '#e86aa8', c1: '#e86aa8', c2: '#f6f0e0', prop: (c, x, y, s) => cupcake(c, x, y, s), goods: ['#f8a8d0', '#8a5a38', '#fff2f6'] },
  { id: 'shop-pretzel', label: 'PRETZELS', wall: '#f0dcb8', roof: '#a86a2a', c1: '#3a78d8', c2: '#fff6e0', prop: (c, x, y, s) => pretzel(c, x, y, s), goods: ['#b8742a', '#d8a050', '#fff6e0'] },
  { id: 'shop-toys', label: 'TOYS', wall: '#e4f0ff', roof: '#9a4ac8', c1: '#9a4ac8', c2: '#f2c22a', prop: teddy, goods: ['#e8442a', '#3a78d8', '#f2c22a'] },
];

function text(ctx: Ctx, label: string, x: number, y: number, bg: string): void {
  if (!faceShown('SW')) return;
  ctx.font = 'bold 8px sans-serif';
  const w = ctx.measureText ? Math.max(14, ctx.measureText(label).width + 8) : label.length * 6;
  poly(ctx, [[x - w / 2, y - 8], [x + w / 2, y - 8], [x + w / 2, y + 2], [x - w / 2, y + 2]], bg, 'rgba(0,0,0,0.4)');
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.save();
  upright(ctx, x);
  ctx.fillText(label, x, y);
  ctx.restore();
  ctx.textAlign = 'left';
}

/** One shop (2 by 1) at a level (1 to 5). */
export function drawShop(ctx: Ctx, look: ShopLook, lv: number, t: number): void {
  const W = 2;
  const D = 1;
  shadow(ctx, 1.05, 0.55, 42, 17);
  const c1 = lv >= 5 ? '#f2c22a' : look.c1;
  box(ctx, 0.06, 0.12, 1.88, 0.78, 34, colours(look.wall));
  gable(ctx, 0.06, 0.12, 1.88, 0.78, 34, 8 + lv, colours(look.roof), true, 0.16);
  // the serving hatch (dark inside), the ledge with the goods, side window
  const hatch = faceL(0.06, 0.12, 1.88, 0.78, 0.12, 0.88, 6, 24);
  poly(ctx, hatch, '#3a2418', 'rgba(255,255,255,0.5)');
  const inner = faceL(0.06, 0.12, 1.88, 0.78, 0.16, 0.84, 7, 23);
  poly(ctx, inner, shade(look.wall, 0.82));
  poly(ctx, faceR(0.06, 0.12, 1.88, 0.78, 0.25, 0.75, 10, 26), '#9fd4ee', 'rgba(60,40,20,0.5)');
  box(ctx, 0.08, 0.92, 1.84, 0.14, 3, colours('#b98a55'), 7);
  if (faceShown('SW')) {
    for (let i = 0; i < 5; i++) {
      const [gx, gy] = P(0.3 + i * 0.35, 0.99, 11);
      ball(ctx, gx, gy - 2, 2.8, look.goods[i % look.goods.length], 0.25);
    }
  }
  // the awning (a second stripe from level 2, a scalloped edge from level 3)
  const n = 8;
  const dropA = lv >= 2 ? 7 : 5;
  if (faceShown('SW')) {
    for (let i = 0; i < n; i++) {
      const a = 0.04 + (0.92 * i) / n;
      const b = 0.04 + (0.92 * (i + 1)) / n;
      poly(ctx, [P(a * W + 0.06, 0.9, 29), P(b * W + 0.06, 0.9, 29), P(b * W + 0.06, 0.9 + 0.3, 29 - dropA), P(a * W + 0.06, 0.9 + 0.3, 29 - dropA)], i % 2 ? look.c2 : c1, 'rgba(0,0,0,0.12)');
      if (lv >= 3) { const m = P(((a + b) / 2) * W + 0.06, 1.2, 29 - dropA); ball(ctx, m[0], m[1] + 1, 3.2, i % 2 ? look.c2 : c1, 0); }
    }
  }
  if (faceShown('SE')) {
    for (let i = 0; i < 4; i++) {
      const a = 0.12 + (0.76 * i) / 4;
      const b = 0.12 + (0.76 * (i + 1)) / 4;
      poly(ctx, [P(1.94, a, 29), P(1.94, b, 29), P(2.2, b, 29 - dropA), P(2.2, a, 29 - dropA)], i % 2 ? shade(look.c2, 0.88) : shade(c1, 0.82), 'rgba(0,0,0,0.12)');
    }
  }
  if (lv >= 4) { stroke(ctx, [P(0.0, 0.95, 32), P(2.0, 0.95, 32)], '#f2c22a', 1.6); }
  // the prop on the roof
  const [px, py] = P(1.0, 0.5, 34 + 8 + lv);
  look.prop(ctx, px, py, 0.9 + lv * 0.06, lv);
  text(ctx, look.label, ...P(1.0, 1.0, 44).map((v, i) => (i === 1 ? v + 3 : v)) as [number, number], lv >= 5 ? '#b88a0a' : look.roof);
  void D; void t;
}

export const SHOP_BUILDINGS: Record<string, BuildingDef> = Object.fromEntries(SHOPS6.map((s) => [s.id, { w: 2, d: 1, top: 34, draw: (c: Ctx, t: number, _st?: unknown, lv = 1) => drawShop(c, s, lv, t) }]));
