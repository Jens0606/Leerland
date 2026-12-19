// The pictures of two buildings of batch 7b (drawn by code, in the same cartoon style as art/buildings.ts): the Breeding Centre (a warm barn with a heart sign and a nest
// of eggs by the door) and the Visitor Centre (a bright hall with a big flag and a board). They are added to the art part's lists when this file is loaded
// (the catalogue imports it before it makes its items), so the art folder itself is untouched.
import { BUILDINGS, BUILDING_IDS, type BuildingDef } from './art/buildings';
import { ART_ITEMS } from './art/catalogue-art';
import { type Ctx, type Pt, P, ball, box, colours, faceShown, gable, onFace, oval, poly, shade, shadow, stroke } from './art/kit';

const faceL = (x: number, y: number, w: number, d: number, u0: number, u1: number, z0: number, z1: number): Pt[] => onFace('SW', [P(x + u0 * w, y + d, z0), P(x + u1 * w, y + d, z0), P(x + u1 * w, y + d, z1), P(x + u0 * w, y + d, z1)]);
const faceR = (x: number, y: number, w: number, d: number, u0: number, u1: number, z0: number, z1: number): Pt[] => onFace('SE', [P(x + w, y + u0 * d, z0), P(x + w, y + u1 * d, z0), P(x + w, y + u1 * d, z1), P(x + w, y + u0 * d, z1)]);
const RIM = 'rgba(40,24,10,0.55)';
const hidden = (q: Pt[]): boolean => Boolean((q as Pt[] & { h?: boolean }).h);

function door(ctx: Ctx, q: Pt[], col: string): void {
  if (hidden(q)) return;
  poly(ctx, q, col, RIM);
  ball(ctx, (q[1][0] + q[2][0]) / 2 - 2, (q[1][1] + q[2][1]) / 2 + 2, 0.9, '#f2d24a', 0);
}
function win(ctx: Ctx, q: Pt[]): void {
  if (hidden(q)) return;
  poly(ctx, q, '#fff2b0', RIM);
  stroke(ctx, [[(q[0][0] + q[3][0]) / 2, (q[0][1] + q[3][1]) / 2], [(q[1][0] + q[2][0]) / 2, (q[1][1] + q[2][1]) / 2]], 'rgba(60,40,20,0.45)', 0.8);
}
function heart(ctx: Ctx, x: number, y: number, s: number): void {
  ctx.save();
  ctx.fillStyle = '#e8445a';
  ctx.strokeStyle = RIM;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x, y + 5 * s);
  ctx.bezierCurveTo(x - 9 * s, y - 1 * s, x - 5 * s, y - 8 * s, x, y - 3 * s);
  ctx.bezierCurveTo(x + 5 * s, y - 8 * s, x + 9 * s, y - 1 * s, x, y + 5 * s);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.beginPath();
  ctx.ellipse(x - 3 * s, y - 3 * s, 1.6 * s, 1 * s, -0.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
function egg(ctx: Ctx, x: number, y: number, s: number, c: string): void {
  oval(ctx, x, y - 3 * s, 2.6 * s, 3.4 * s, c, 0, RIM);
  ball(ctx, x - 0.8 * s, y - 4.4 * s, 0.7 * s, 'rgba(255,255,255,0.7)', 0);
}

function breedingCentre(ctx: Ctx, t: number): void {
  shadow(ctx, 1.5, 1.5, 70, 33);
  box(ctx, 0.1, 0.1, 2.8, 2.8, 26, colours('#f3dcc0'));
  gable(ctx, 0.1, 0.1, 2.8, 2.8, 26, 17, colours('#4aa06a'), true);
  door(ctx, faceL(0.1, 0.1, 2.8, 2.8, 0.42, 0.62, 0, 19), '#8a5a2a');
  win(ctx, faceL(0.1, 0.1, 2.8, 2.8, 0.1, 0.3, 8, 19));
  win(ctx, faceL(0.1, 0.1, 2.8, 2.8, 0.74, 0.92, 8, 19));
  win(ctx, faceR(0.1, 0.1, 2.8, 2.8, 0.2, 0.4, 8, 19));
  win(ctx, faceR(0.1, 0.1, 2.8, 2.8, 0.6, 0.8, 8, 19));
  // the heart sign above the door, and a nest with three eggs by it
  if (faceShown('SW')) {
    const [hx, hy] = P(1.5, 2.9, 40);
    stroke(ctx, [[hx, hy + 10], [hx, hy + 20]], '#8a6a3a', 1.6);
    heart(ctx, hx, hy, 1.5 + Math.sin(t * 2) * 0.05);
  }
  const [nx, ny] = P(2.3, 3.35, 0);
  oval(ctx, nx, ny - 2, 11, 4.5, '#b88a4a', 0, RIM);
  oval(ctx, nx, ny - 3, 8, 3, '#d8b070');
  egg(ctx, nx - 4, ny - 3, 1.2, '#fff6e0');
  egg(ctx, nx + 1, ny - 4, 1.2, '#cfe8ff');
  egg(ctx, nx + 5, ny - 3, 1.1, '#ffe0e8');
}

function visitorCentre(ctx: Ctx, t: number): void {
  shadow(ctx, 1.5, 1, 66, 28);
  box(ctx, 0.1, 0.1, 2.8, 1.8, 24, colours('#e6f0f8'));
  gable(ctx, 0.1, 0.1, 2.8, 1.8, 24, 14, colours('#3a78d8'), true);
  door(ctx, faceL(0.1, 0.1, 2.8, 1.8, 0.4, 0.6, 0, 18), '#3a78d8');
  win(ctx, faceL(0.1, 0.1, 2.8, 1.8, 0.08, 0.28, 8, 18));
  win(ctx, faceL(0.1, 0.1, 2.8, 1.8, 0.72, 0.92, 8, 18));
  win(ctx, faceR(0.1, 0.1, 2.8, 1.8, 0.3, 0.7, 8, 18));
  // a pole with a flag, and a round board with an "i" over the door
  const [fx, fy] = P(2.8, 0.2, 40);
  stroke(ctx, [[fx, fy + 30], [fx, fy - 8]], '#8a8a90', 1.6);
  const wave = Math.sin(t * 3) * 1.5;
  poly(ctx, [[fx, fy - 8], [fx + 14, fy - 5 + wave], [fx, fy + 1]], '#f2c22a', RIM);
  if (faceShown('SW')) {
    const [bx, by] = P(1.5, 1.9, 33);
    ball(ctx, bx, by, 6.5, '#3a78d8', 0.2);
    ctx.save();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 9px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('i', bx, by + 3.2);
    ctx.restore();
  }
  void shade;
}

const NEW: Array<{ id: string; af: string; en: string; w: number; d: number; draw: BuildingDef['draw']; top: number }> = [
  { id: 'breeding-centre', af: 'Teelsentrum', en: 'Breeding Centre', w: 3, d: 3, draw: (c, t) => breedingCentre(c, t), top: 28 },
  { id: 'visitor-centre', af: 'Besoekersentrum', en: 'Visitor Centre', w: 3, d: 2, draw: (c, t) => visitorCentre(c, t), top: 26 },
];
for (const n of NEW) {
  if (!BUILDINGS[n.id]) BUILDINGS[n.id] = { w: n.w, d: n.d, draw: n.draw, top: n.top };
  if (!BUILDING_IDS.includes(n.id)) BUILDING_IDS.push(n.id);
  if (!ART_ITEMS.some((a) => a.id === n.id)) ART_ITEMS.push({ id: n.id, af: n.af, en: n.en, kind: 'building', w: n.w, h: n.d });
}
