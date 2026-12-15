// The entrance gate at five levels (batch 6). 1 a simple wooden arch with a small name board, 2 a painted arch with flags and bunting,
// 3 a stone gateway with lanterns and open iron gates, 4 the grand gate (the themed totems of gate.ts), 5 the golden gate with fountains.
// The colours come from a palette (b6b.ts) or from the zoo's theme and logo colour. The walkway between the posts stays open at every level.
import { type GateLook, boardTitle, drawGate, pole } from './gate';
import { type Ctx, type Pt, P, ball, box, colours, curve, oval, poly, shade, shadow, stroke } from './kit';

const paving = (ctx: Ctx): void => {
  for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) {
    const x0 = i * 0.5;
    const y0 = 0.15 + j * 0.45;
    poly(ctx, [P(x0 + 0.02, y0 + 0.02), P(x0 + 0.48, y0 + 0.02), P(x0 + 0.48, y0 + 0.43), P(x0 + 0.02, y0 + 0.43)], (i + j) % 2 ? '#d6c9a8' : '#cdbf9c');
  }
};

function board(ctx: Ctx, cx: number, top: number, w: number, h: number, look: GateLook, title: string): void {
  poly(ctx, [[cx - w / 2 - 1.5, top - 1.5], [cx + w / 2 + 1.5, top - 1.5], [cx + w / 2 + 1.5, top + h + 1.5], [cx - w / 2 - 1.5, top + h + 1.5]], look.boardEdge ?? '#2a7a3a');
  poly(ctx, [[cx - w / 2, top], [cx + w / 2, top], [cx + w / 2, top + h], [cx - w / 2, top + h]], look.board ?? '#3aa850');
  stroke(ctx, [[cx - w / 2 + 2, top + 2.5], [cx + w / 2 - 2, top + 2.5]], 'rgba(255,255,255,0.22)', 1.4);
  boardTitle(ctx, title, cx, top + h * 0.72, w - 8, Math.min(15, h * 0.7), top + h + 14);
}

function planter(ctx: Ctx, tx: number, ty: number): void {
  const [px, py] = P(tx, ty, 0);
  oval(ctx, px, py, 11, 4.6, '#8a6a4a');
  for (let i = 0; i < 6; i++) ball(ctx, px - 8 + i * 3.2, py - 3 - (i % 3) * 2, 2.8, i % 2 ? '#3f9b3b' : '#56ae48', 0.1);
  for (let i = 0; i < 4; i++) ball(ctx, px - 5 + i * 3.4, py - 7 - (i % 2) * 2, 1.6, ['#e8445a', '#f7c42a', '#f48ab4', '#fff'][i], 0);
}

/** Level 1: two plain posts, a crossbeam and a small board. */
function wooden(ctx: Ctx, look: GateLook, title: string): void {
  shadow(ctx, 1.5, 0.6, 96, 28, 0.2);
  paving(ctx);
  const wood = look.pillar ?? '#a8784a';
  const X0 = 0.3;
  const X1 = 2.7;
  for (const x of [X0, X1]) {
    pole(ctx, x, 0.55, 0, 88, 9, wood);
    const [fx, fy] = P(x, 0.55, 90);
    ball(ctx, fx, fy, 4.6, shade(wood, 1.15), 0.2);
    // a pennant in the zoo's colour on each post
    const out = x < 1.5 ? -1 : 1;
    poly(ctx, [[fx, fy - 4], [fx + out * 38, fy + 8], [fx, fy + 22]], shade(look.flags?.[0] ?? '#e8442a', 0.93), 'rgba(0,0,0,0.2)');
    poly(ctx, [[fx, fy + 26], [fx + out * 30, fy + 36], [fx, fy + 46]], shade(look.flags?.[0] ?? '#e8442a', 0.9), 'rgba(0,0,0,0.2)');
  }
  stroke(ctx, [P(X0 - 0.08, 0.55, 88), P(X1 + 0.08, 0.55, 88)], shade(wood, 0.7), 8);
  stroke(ctx, [P(X0 - 0.08, 0.55, 90), P(X1 + 0.08, 0.55, 90)], shade(wood, 1.2), 2.4);
  for (const [x, dx] of [[X0, 0.28], [X1, -0.28]] as const) stroke(ctx, [P(x, 0.55, 64), P(x + dx, 0.55, 86)], shade(wood, 0.8), 3.6);
  const bl = P(1.0, 0.55, 52);
  const br = P(2.0, 0.55, 52);
  for (const x of [1.12, 1.88]) stroke(ctx, [P(x, 0.55, 88), P(x, 0.55, 64)], '#3a2c20', 1.2);
  board(ctx, (bl[0] + br[0]) / 2, bl[1] - 14, br[0] - bl[0] + 22, 26, look, title);
  planter(ctx, 0.35, 0.95);
  planter(ctx, 2.65, 0.95);
}

/** Level 2: a painted arch with flags and bunting. */
function painted(ctx: Ctx, look: GateLook, title: string): void {
  shadow(ctx, 1.5, 0.6, 100, 28, 0.2);
  paving(ctx);
  const c1 = look.roof ?? '#c8503a';
  const c2 = look.pillar ?? '#e8d8a8';
  const X0 = 0.55;
  const X1 = 2.45;
  for (const x of [X0, X1]) {
    pole(ctx, x, 0.55, 0, 100, 11, c2);
    for (let z = 8; z < 98; z += 18) stroke(ctx, [P(x, 0.62, z), P(x, 0.62, z + 9)], c1, 10.5);
    const [fx, fy] = P(x, 0.55, 106);
    ball(ctx, fx, fy, 6, '#f6c52a', 0.3);
  }
  const a = P(X0, 0.55, 100);
  const b = P(X1, 0.55, 100);
  const mid: Pt = [(a[0] + b[0]) / 2, Math.min(a[1], b[1]) - 30];
  curve(ctx, [a, mid, b], shade(c1, 0.7), 11);
  curve(ctx, [a, mid, b], c1, 8);
  curve(ctx, [[a[0], a[1] - 1.5], [mid[0], mid[1] - 1.5], [b[0], b[1] - 1.5]], 'rgba(255,255,255,0.35)', 1.8);
  const bl = P(0.95, 0.6, 60);
  const br = P(2.05, 0.6, 60);
  board(ctx, (bl[0] + br[0]) / 2, bl[1] - 18, br[0] - bl[0] + 14, 24, look, title);
  for (const [x, c] of [[X0, look.flags?.[0] ?? '#e8442a'], [X1, look.flags?.[1] ?? '#3a78d8']] as const) {
    const [px, py] = P(x, 0.55, 112);
    stroke(ctx, [[px, py], [px, py - 26]], '#6a4a2a', 1.8);
    poly(ctx, [[px, py - 26], [px + 17, py - 20], [px, py - 13]], c);
  }
  for (let i = 0; i < 11; i++) {
    const u = (i + 0.5) / 11;
    const px = a[0] + (b[0] - a[0]) * u;
    const py = a[1] + (b[1] - a[1]) * u - Math.sin(u * Math.PI) * 30 + 5;
    poly(ctx, [[px - 3.8, py], [px + 3.8, py], [px, py + 9]], i % 2 ? (look.flags?.[0] ?? '#e8442a') : '#f6c52a', 'rgba(0,0,0,0.2)');
  }
  planter(ctx, 0.3, 0.95);
  planter(ctx, 2.7, 0.95);
}

/** Level 3: a stone gateway with lanterns and open iron gates. */
function stone(ctx: Ctx, look: GateLook, title: string): void {
  shadow(ctx, 1.5, 0.6, 104, 30, 0.22);
  paving(ctx);
  const st = '#b8b0a4';
  for (const x0 of [0.3, 2.2]) {
    box(ctx, x0 - 0.05, 0.28, 0.6, 0.6, 7, colours(shade(st, 0.9)));
    box(ctx, x0, 0.34, 0.5, 0.48, 92, colours(st), 7);
    for (const z of [30, 56, 82]) stroke(ctx, [P(x0, 0.82, z), P(x0 + 0.5, 0.82, z)], 'rgba(60,50,40,0.35)', 1);
    box(ctx, x0 - 0.05, 0.28, 0.6, 0.6, 6, colours(shade(st, 1.1)), 99);
    const [lx, ly] = P(x0 + 0.25, 0.58, 105);
    poly(ctx, [[lx - 5.4, ly], [lx + 5.4, ly], [lx + 4.4, ly - 14], [lx - 4.4, ly - 14]], '#ffd870', '#3a2c20');
    poly(ctx, [[lx - 7, ly - 14], [lx + 7, ly - 14], [lx, ly - 21]], '#3a2c20');
    ball(ctx, lx, ly - 7, 11, 'rgba(255,220,120,0.25)', 0);
  }
  box(ctx, 0.8, 0.36, 1.4, 0.44, 16, colours(shade(st, 1.05)), 80);
  const bl = P(0.9, 0.8, 80);
  const br = P(2.1, 0.8, 80);
  board(ctx, (bl[0] + br[0]) / 2, bl[1] - 5, br[0] - bl[0] - 6, 18, look, title);
  const [kx, ky] = P(1.5, 0.8, 100);
  poly(ctx, [[kx - 6, ky + 4], [kx + 6, ky + 4], [kx + 4, ky - 7], [kx - 4, ky - 7]], shade(st, 0.85), 'rgba(40,30,20,0.5)');
  for (const [x, dir] of [[0.3, -1], [2.7, 1]] as const) {
    for (let i = 0; i < 5; i++) { const q = P(x + dir * (0.05 + i * 0.1), 0.95 + i * 0.06, 0); stroke(ctx, [q, [q[0], q[1] - 40]], '#2a2a32', 1.8); ball(ctx, q[0], q[1] - 41, 1.6, '#2a2a32', 0); }
  }
  for (const x of [0.15, 2.85]) planter(ctx, x, 1.3);
}

/** The gate at a level: 1 to 3 are drawn here, 4 and 5 are the grand gate (5 in gold and with two fountains). */
export function drawGateAt(ctx: Ctx, t: number, look: GateLook = {}): void {
  const lv = look.level ?? 4;
  const title = look.title ?? 'ZOO';
  if (lv <= 1) wooden(ctx, look, title);
  else if (lv === 2) painted(ctx, look, title);
  else if (lv === 3) stone(ctx, look, title);
  else drawGate(ctx, t, lv >= 5 ? { ...look, gold: true, fountains: true, roof: '#e0a824', pillar: '#ecd48a', pillarTrim: '#c8941a' } : look);
  // the badge of the zoo above the doorway, for the levels that do not draw it themselves
  if (lv <= 3 && look.logo) {
    const [lx, ly] = P(1.5, 0.3, lv === 1 ? 108 : lv === 2 ? 138 : 128);
    look.logo(ctx, lx, ly);
  }
}
