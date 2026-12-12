// The buildings and rides of the zoo, drawn on the angled ground. Every
// building is drawn with the top corner of its footprint at the origin, and
// covers `w` by `d` tiles (x grows to the lower right, y to the lower left).
import { EXTRA_BUILDINGS } from './extra';
import { type Ctx, type Pt, P, ball, blob, box, colours, cylinderAt, gable, ground, oval, poly, pyramid, shade, shadow, stroke } from './kit';

export interface BuildingDef {
  w: number;
  d: number;
  draw: (ctx: Ctx, t: number, style?: GateStyle) => void;
}

/** How the zoo dresses its entrance gate (its theme and logo): all optional, the plain gate is the default. */
export interface GateStyle {
  /** the sign across the gate, and its edge */
  board?: string;
  boardEdge?: string;
  pillar?: string;
  pillarTrim?: string;
  roof?: string;
  wall?: string;
  flags?: [string, string];
  deco?: 'none' | 'thatch' | 'vines' | 'snow';
  /** draws the logo's badge, with its middle at (x, y) of the picture */
  logo?: (ctx: Ctx, x: number, y: number) => void;
}

// ----- faces and parts -----

/** A rectangle on the lower-left face (the wall at y + d) of a box at (x, y). u0..u1 = 0..1 along x. */
export const faceL = (x: number, y: number, w: number, d: number, u0: number, u1: number, z0: number, z1: number): Pt[] => [P(x + u0 * w, y + d, z0), P(x + u1 * w, y + d, z0), P(x + u1 * w, y + d, z1), P(x + u0 * w, y + d, z1)];
/** A rectangle on the lower-right face (the wall at x + w). u0..u1 = 0..1 along y. */
export const faceR = (x: number, y: number, w: number, d: number, u0: number, u1: number, z0: number, z1: number): Pt[] => [P(x + w, y + u0 * d, z0), P(x + w, y + u1 * d, z0), P(x + w, y + u1 * d, z1), P(x + w, y + u0 * d, z1)];

const GLASS = '#9fd4ee';
const WOOD = '#9a6a3a';

function window2(ctx: Ctx, q: Pt[], light = false): void {
  poly(ctx, q, light ? '#fff2b0' : GLASS, 'rgba(60,40,20,0.55)');
  const mid = (a: Pt, b: Pt): Pt => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  stroke(ctx, [mid(q[0], q[3]), mid(q[1], q[2])], 'rgba(60,40,20,0.45)', 0.8);
  stroke(ctx, [mid(q[0], q[1]), mid(q[3], q[2])], 'rgba(60,40,20,0.45)', 0.8);
  stroke(ctx, [q[3], mid(q[3], q[2])], 'rgba(255,255,255,0.4)', 1.2);
}
function door(ctx: Ctx, q: Pt[], col = WOOD): void {
  poly(ctx, q, col, 'rgba(40,24,10,0.6)');
  const m: Pt = [(q[1][0] + q[2][0]) / 2 - (q[1][0] - q[0][0]) * 0.18, (q[1][1] + q[2][1]) / 2 + 2];
  ball(ctx, m[0], m[1], 0.9, '#f2d24a', 0);
}

/** A striped awning over a part of the lower-left wall. */
function awningL(ctx: Ctx, x: number, y: number, w: number, d: number, u0: number, u1: number, z: number, drop: number, out: number, c1: string, c2 = '#ffffff', n = 6): void {
  for (let i = 0; i < n; i++) {
    const a = u0 + ((u1 - u0) * i) / n;
    const b = u0 + ((u1 - u0) * (i + 1)) / n;
    poly(ctx, [P(x + a * w, y + d, z), P(x + b * w, y + d, z), P(x + b * w, y + d + out, z - drop), P(x + a * w, y + d + out, z - drop)], i % 2 ? c2 : c1, 'rgba(0,0,0,0.12)');
  }
}
function awningR(ctx: Ctx, x: number, y: number, w: number, d: number, u0: number, u1: number, z: number, drop: number, out: number, c1: string, c2 = '#ffffff', n = 6): void {
  for (let i = 0; i < n; i++) {
    const a = u0 + ((u1 - u0) * i) / n;
    const b = u0 + ((u1 - u0) * (i + 1)) / n;
    poly(ctx, [P(x + w, y + a * d, z), P(x + w, y + b * d, z), P(x + w + out, y + b * d, z - drop), P(x + w + out, y + a * d, z - drop)], i % 2 ? c2 : c1, 'rgba(0,0,0,0.12)');
  }
}

function sign(ctx: Ctx, text: string, x: number, y: number, bg: string, fg = '#ffffff', size = 9): void {
  ctx.font = `bold ${size}px sans-serif`;
  const w = ctx.measureText ? Math.max(size * 1.2, ctx.measureText(text).width + 6) : size * text.length + 6;
  ctx.fillStyle = bg;
  ctx.fillRect(x - w / 2, y - size * 0.9, w, size * 1.35);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 0.8;
  ctx.strokeRect(x - w / 2, y - size * 0.9, w, size * 1.35);
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.fillText(text, x, y + size * 0.1);
  ctx.textAlign = 'left';
}

/** Round food and shop pictures for signs. */
export function foodIcon(ctx: Ctx, kind: string, x: number, y: number, s: number): void {
  switch (kind) {
    case 'burger': oval(ctx, x, y + s * 0.45, s * 0.95, s * 0.28, '#e8b060'); oval(ctx, x, y + s * 0.12, s * 1.0, s * 0.2, '#7a3a1a'); oval(ctx, x, y - s * 0.12, s * 0.95, s * 0.16, '#6aa840'); oval(ctx, x, y - s * 0.5, s * 0.95, s * 0.45, '#e8b060'); for (const dx of [-0.4, 0, 0.4]) ball(ctx, x + dx * s, y - s * 0.62, s * 0.06, '#fff6d8', 0); break;
    case 'icecream': poly(ctx, [[x - s * 0.5, y], [x + s * 0.5, y], [x, y + s * 1.2]], '#e8b060'); ball(ctx, x, y - s * 0.1, s * 0.6, '#f8a8c8', 0.25); ball(ctx, x, y - s * 0.7, s * 0.45, '#fff6d8', 0.25); ball(ctx, x, y - s * 1.1, s * 0.12, '#e03a30', 0); break;
    case 'drink': poly(ctx, [[x - s * 0.55, y - s * 0.7], [x + s * 0.55, y - s * 0.7], [x + s * 0.4, y + s * 0.9], [x - s * 0.4, y + s * 0.9]], '#f2f2f0', 'rgba(0,0,0,0.3)'); poly(ctx, [[x - s * 0.5, y - s * 0.1], [x + s * 0.5, y - s * 0.1], [x + s * 0.4, y + s * 0.9], [x - s * 0.4, y + s * 0.9]], '#e8442a'); stroke(ctx, [[x + s * 0.1, y - s * 0.7], [x + s * 0.4, y - s * 1.3]], '#3a78d8', s * 0.14); break;
    case 'popcorn': poly(ctx, [[x - s * 0.6, y - s * 0.2], [x + s * 0.6, y - s * 0.2], [x + s * 0.45, y + s * 0.9], [x - s * 0.45, y + s * 0.9]], '#e03a30'); for (const dx of [-0.3, 0.1, 0.5]) poly(ctx, [[x + dx * s - s * 0.15, y - s * 0.2], [x + dx * s + s * 0.15, y - s * 0.2], [x + dx * s + s * 0.05, y + s * 0.9]], '#f4f4f0'); for (const [dx, dy] of [[-0.4, -0.5], [0, -0.7], [0.4, -0.5], [-0.15, -0.35], [0.2, -0.3]] as const) ball(ctx, x + dx * s, y + dy * s, s * 0.28, '#fff2c8', 0.1); break;
    case 'pizza': poly(ctx, [[x - s * 0.8, y - s * 0.7], [x + s * 0.8, y - s * 0.7], [x, y + s * 0.9]], '#f2c05a', 'rgba(120,60,10,0.5)'); poly(ctx, [[x - s * 0.8, y - s * 0.7], [x + s * 0.8, y - s * 0.7], [x + s * 0.74, y - s * 0.5], [x - s * 0.74, y - s * 0.5]], '#d8923a'); for (const [dx, dy] of [[-0.3, -0.25], [0.25, -0.1], [0, 0.35]] as const) ball(ctx, x + dx * s, y + dy * s, s * 0.17, '#d83a30', 0); break;
    case 'pancake': for (let i = 0; i < 4; i++) oval(ctx, x, y + s * 0.5 - i * s * 0.3, s * 0.85, s * 0.28, i % 2 ? '#e8b868' : '#d89a48'); ball(ctx, x, y - s * 0.7, s * 0.28, '#f2d24a', 0.2); poly(ctx, [[x - s * 0.5, y - s * 0.5], [x + s * 0.5, y - s * 0.5], [x + s * 0.3, y - s * 0.15], [x, y - s * 0.3], [x - s * 0.3, y - s * 0.1]], '#8a4a1a'); break;
    case 'shirt': poly(ctx, [[x - s * 0.5, y - s * 0.7], [x - s * 1.0, y - s * 0.3], [x - s * 0.75, y + s * 0.1], [x - s * 0.5, y - s * 0.1], [x - s * 0.5, y + s * 0.8], [x + s * 0.5, y + s * 0.8], [x + s * 0.5, y - s * 0.1], [x + s * 0.75, y + s * 0.1], [x + s * 1.0, y - s * 0.3], [x + s * 0.5, y - s * 0.7]], '#3a78d8'); break;
    case 'plush': ball(ctx, x, y + s * 0.3, s * 0.6, '#c89a5a', 0.2); ball(ctx, x, y - s * 0.4, s * 0.45, '#c89a5a', 0.2); ball(ctx, x - s * 0.35, y - s * 0.8, s * 0.2, '#c89a5a', 0); ball(ctx, x + s * 0.35, y - s * 0.8, s * 0.2, '#c89a5a', 0); ball(ctx, x - s * 0.15, y - s * 0.45, s * 0.07, '#222', 0); ball(ctx, x + s * 0.15, y - s * 0.45, s * 0.07, '#222', 0); break;
    case 'cross': poly(ctx, [[x - s * 0.3, y - s * 0.9], [x + s * 0.3, y - s * 0.9], [x + s * 0.3, y - s * 0.3], [x + s * 0.9, y - s * 0.3], [x + s * 0.9, y + s * 0.3], [x + s * 0.3, y + s * 0.3], [x + s * 0.3, y + s * 0.9], [x - s * 0.3, y + s * 0.9], [x - s * 0.3, y + s * 0.3], [x - s * 0.9, y + s * 0.3], [x - s * 0.9, y - s * 0.3], [x - s * 0.3, y - s * 0.3]], '#e8302a'); break;
    default: ball(ctx, x, y, s * 0.8, '#f2b82a', 0.2);
  }
}

function roofBox(ctx: Ctx, x: number, y: number, w: number, d: number, z: number, wall: string, roof: string, rise: number, alongX = true): void {
  box(ctx, x, y, w, d, z, colours(wall));
  gable(ctx, x, y, w, d, z, rise * 0.65, colours(roof), alongX);
}

// ----- the stalls and shops -----

function stall(ctx: Ctx, kind: string, wall: string, c1: string, c2 = '#ffffff'): void {
  shadow(ctx, 0.6, 0.6, 30, 14);
  // back wall and counter
  box(ctx, 0.08, 0.08, 0.84, 0.84, 24, colours(wall));
  box(ctx, 0.0, 0.0, 1, 1, 9, colours(shade(wall, 0.9)));
  poly(ctx, faceL(0, 0, 1, 1, 0.05, 0.95, 9, 11), shade(wall, 1.2));
  poly(ctx, faceR(0, 0, 1, 1, 0.05, 0.95, 9, 11), shade(wall, 0.9));
  // posts
  for (const [px, py] of [[0.04, 0.96], [0.96, 0.96], [0.96, 0.04]] as const) stroke(ctx, [P(px, py, 9), P(px, py, 30)], '#7a5a3a', 1.8);
  awningL(ctx, 0, 0, 1, 1, 0, 1, 31, 6, 0.28, c1, c2, 6);
  awningR(ctx, 0, 0, 1, 1, 0, 1, 31, 6, 0.28, shade(c1, 0.82), shade(c2, 0.85), 6);
  const [ix, iy] = P(0.5, 0.5, 44);
  ball(ctx, ix, iy + 2, 9, 'rgba(255,255,255,0.0)', 0);
  oval(ctx, ix, iy + 3, 10, 9, 'rgba(255,255,255,0.9)', 0, 'rgba(0,0,0,0.25)');
  foodIcon(ctx, kind, ix, iy + 1, 6);
  // goods on the counter
  const [gx, gy] = P(0.5, 0.95, 11);
  for (const dx of [-8, 0, 8]) ball(ctx, gx + dx, gy - 1, 2.6, c1, 0.2);
}

const stalls: Record<string, [string, string, string]> = {
  'stall-burger': ['burger', '#e8b878', '#e8442a'],
  'stall-icecream': ['icecream', '#f8dce8', '#e8709a'],
  'stall-drinks': ['drink', '#cfe8f4', '#3a8ad8'],
  'stall-popcorn': ['popcorn', '#f4e8c0', '#e03a30'],
  'stall-pizza': ['pizza', '#f0d098', '#3aa850'],
  'stall-pancakes': ['pancake', '#e8c898', '#c8782a'],
};

// ----- big things -----

function shopBuilding(ctx: Ctx, w: number, d: number, wall: string, roof: string, awn: string, icon: string, label: string): void {
  shadow(ctx, w / 2 + 0.1, d / 2 + 0.1, 26 * w, 12 * d);
  roofBox(ctx, 0, 0, w, d, 30, wall, roof, 16, true);
  window2(ctx, faceL(0, 0, w, d, 0.08, 0.3, 8, 22), true);
  door(ctx, faceL(0, 0, w, d, 0.42, 0.58, 0, 22));
  window2(ctx, faceL(0, 0, w, d, 0.7, 0.92, 8, 22), true);
  awningL(ctx, 0, 0, w, d, 0.05, 0.95, 26, 5, 0.22, awn, '#ffffff', Math.round(w * 4));
  window2(ctx, faceR(0, 0, w, d, 0.2, 0.5, 8, 22));
  window2(ctx, faceR(0, 0, w, d, 0.6, 0.85, 8, 22));
  const [sx, sy] = P(w * 0.5, d, 34);
  sign(ctx, label, sx, sy - 4, awn);
  foodIcon(ctx, icon, P(w * 0.18, d, 16)[0], P(w * 0.18, d, 16)[1], 3);
}

function entranceGate(ctx: Ctx, t: number, style: GateStyle = {}): void {
  const w = 3;
  const d = 1;
  shadow(ctx, 1.5, 0.6, 70, 22);
  // ticket booths at both ends
  for (const x0 of [0, 2.2]) {
    roofBox(ctx, x0 + 0.05, 0.1, 0.7, 0.8, 22, style.wall ?? '#f4e2b8', style.roof ?? '#c8503a', 10, false);
    window2(ctx, faceL(x0 + 0.05, 0.1, 0.7, 0.8, 0.2, 0.8, 8, 18), true);
  }
  // pillars
  for (const x0 of [0.85, 2.05]) {
    box(ctx, x0, 0.25, 0.1, 0.5, 46, colours(style.pillar ?? '#c8a878'));
    box(ctx, x0 - 0.03, 0.22, 0.16, 0.56, 6, colours(style.pillarTrim ?? '#a88858'), 46);
  }
  // sign across
  const board = style.board ?? '#3aa850';
  const edge = style.boardEdge ?? '#2a7a3a';
  box(ctx, 0.9, 0.3, 1.2, 0.4, 12, colours(board), 46);
  box(ctx, 0.88, 0.28, 1.24, 0.44, 3, colours(edge), 58);
  poly(ctx, faceL(0.9, 0.3, 1.2, 0.4, 0.04, 0.96, 47, 57), style.board ? shade(board, 0.92) : '#2f8f48');
  const [sx, sy] = P(1.5, 0.7, 52);
  sign(ctx, 'ZOO', sx, sy, '#f2c22a', '#2a5a1a', 11);
  if (style.logo) {
    // the logo of the zoo on top of the sign
    const [lx, ly] = P(1.5, 0.5, 72);
    style.logo(ctx, lx, ly);
  } else {
    // paw prints on top
    const [gx, gy] = P(1.5, 0.5, 62);
    ball(ctx, gx, gy - 1, 3.2, '#f0b848', 0);
    ball(ctx, gx - 5, gy + 1, 1.8, '#f0b848', 0);
    ball(ctx, gx + 5, gy + 1, 1.8, '#f0b848', 0);
  }
  // what the theme adds
  if (style.deco === 'thatch') for (const x0 of [0, 2.2]) for (const k of [0.15, 0.4, 0.65]) stroke(ctx, [P(x0 + 0.05 + k, 0.1, 32), P(x0 + 0.05 + k, 0.9, 32)], 'rgba(120,80,20,0.55)', 1.2);
  else if (style.deco === 'vines') for (const x0 of [0.9, 2.1]) for (let k = 0; k < 4; k++) ball(ctx, P(x0 + 0.05, 0.78, 8 + k * 11)[0] + (k % 2 ? 2 : -2), P(x0 + 0.05, 0.78, 8 + k * 11)[1], 3.2, k % 2 ? '#2f8f48' : '#4aa83a', 0.2);
  else if (style.deco === 'snow') for (const x0 of [0, 2.2]) { const [px, py] = P(x0 + 0.4, 0.5, 36); oval(ctx, px, py, 15, 5, '#ffffff', 0, 'rgba(120,150,180,0.4)'); }
  // flags
  for (const [fx, c] of [[0.9, style.flags?.[0] ?? '#e8442a'], [2.1, style.flags?.[1] ?? '#3a78d8']] as const) {
    const [px, py] = P(fx, 0.25, 52);
    stroke(ctx, [[px, py], [px, py - 12]], '#6a4a2a', 1.2);
    poly(ctx, [[px, py - 12], [px + 8 + Math.sin(t * 4) * 1.5, py - 9], [px, py - 6]], c);
  }
  void w; void d;
}

function toilets(ctx: Ctx): void {
  shadow(ctx, 1.1, 0.6, 44, 18);
  box(ctx, 0.05, 0.1, 1.9, 0.8, 26, colours('#cfe0d0'));
  gable(ctx, 0.05, 0.1, 1.9, 0.8, 26, 10, colours('#4a8a6a'), true);
  door(ctx, faceL(0.05, 0.1, 1.9, 0.8, 0.12, 0.3, 0, 20), '#4a9ad8');
  door(ctx, faceL(0.05, 0.1, 1.9, 0.8, 0.7, 0.88, 0, 20), '#e8709a');
  const [sx, sy] = P(1.0, 0.9, 30);
  sign(ctx, 'WC', sx, sy, '#3a78d8', '#fff', 9);
  window2(ctx, faceR(0.05, 0.1, 1.9, 0.8, 0.3, 0.7, 12, 20));
  // pictograms on the doors
  const a = P(0.05 + 1.9 * 0.21, 0.9, 24);
  ball(ctx, a[0], a[1], 1.6, '#fff', 0);
  const b = P(0.05 + 1.9 * 0.79, 0.9, 24);
  poly(ctx, [[b[0], b[1] - 1], [b[0] + 2.4, b[1] + 4], [b[0] - 2.4, b[1] + 4]], '#fff');
}

function firstAid(ctx: Ctx): void {
  shadow(ctx, 1.0, 1.0, 40, 20);
  roofBox(ctx, 0.1, 0.1, 1.8, 1.8, 28, '#f6f6f2', '#e8e8e4', 12, true);
  door(ctx, faceL(0.1, 0.1, 1.8, 1.8, 0.4, 0.6, 0, 20), '#e8e8e4');
  window2(ctx, faceL(0.1, 0.1, 1.8, 1.8, 0.1, 0.3, 8, 20));
  window2(ctx, faceL(0.1, 0.1, 1.8, 1.8, 0.7, 0.9, 8, 20));
  const [cx, cy] = P(1.9, 1.0, 20);
  foodIcon(ctx, 'cross', cx - 4, cy, 6);
  const [rx, ry] = P(1.0, 1.0, 46);
  foodIcon(ctx, 'cross', rx, ry, 5);
}

function infoKiosk(ctx: Ctx): void {
  shadow(ctx, 0.5, 0.5, 24, 11);
  const c = colours('#3a78d8');
  const [bx, by] = P(0.5, 0.5, 0);
  cylinderAt(ctx, bx, by + 6, 15, 20, '#e8e8e0');
  cylinderAt(ctx, bx, by + 6, 15, 7, '#3a78d8');
  ctx.beginPath(); ctx.ellipse(bx, by - 14, 18, 9, 0, 0, Math.PI * 2); ctx.fillStyle = '#3a78d8'; ctx.fill();
  poly(ctx, [[bx - 18, by - 14], [bx + 18, by - 14], [bx, by - 28]], shade('#3a78d8', 1.1));
  sign(ctx, 'i', bx, by - 4, '#f6f6f0', '#3a78d8', 11);
  void c;
}

function playground(ctx: Ctx, t: number): void {
  ground(ctx, 0, 0, 3, 3, '#e8d49a');
  ground(ctx, 0.1, 0.1, 2.8, 2.8, '#f0dca8');
  stroke(ctx, [P(0, 0), P(3, 0), P(3, 3), P(0, 3), P(0, 0)], '#c8a868', 2);
  // slide tower
  box(ctx, 0.3, 0.4, 0.6, 0.6, 22, colours('#e8442a'), 6);
  for (const [px, py] of [[0.3, 0.4], [0.9, 0.4], [0.3, 1.0], [0.9, 1.0]] as const) stroke(ctx, [P(px, py, 0), P(px, py, 28)], '#6a4a2a', 1.8);
  pyramid(ctx, 0.25, 0.35, 0.7, 0.7, 28, 11, colours('#3a78d8'));
  poly(ctx, [P(0.9, 0.5, 26), P(0.9, 0.9, 26), P(2.0, 1.2, 4), P(2.0, 0.8, 4)], '#f2c22a', 'rgba(0,0,0,0.25)');
  // swings
  const sx = 1.6;
  stroke(ctx, [P(sx, 1.9, 0), P(sx + 0.2, 2.3, 28), P(sx + 1.2, 2.3, 28), P(sx + 1.4, 1.9, 0)], '#4a8ad8', 2);
  for (const dx of [0.4, 0.9]) { const sw = Math.sin(t * 2 + dx * 5) * 0.12; stroke(ctx, [P(sx + dx, 2.3, 28), P(sx + dx + sw, 2.3, 9)], '#555', 0.8); poly(ctx, [P(sx + dx + sw - 0.07, 2.2, 9), P(sx + dx + sw + 0.07, 2.2, 9), P(sx + dx + sw + 0.07, 2.4, 9), P(sx + dx + sw - 0.07, 2.4, 9)], '#e8442a'); }
  // seesaw and spring rider
  stroke(ctx, [P(0.4, 2.2, 6 + Math.sin(t * 2) * 3), P(1.1, 2.7, 6 - Math.sin(t * 2) * 3)], '#3aa850', 3);
  ball(ctx, P(0.75, 2.45, 3)[0], P(0.75, 2.45, 3)[1], 2.4, '#777', 0);
  // sandbox
  ground(ctx, 2.0, 0.25, 0.8, 0.8, '#d8b878');
  box(ctx, 2.0, 0.25, 0.8, 0.05, 3, colours('#a8784a'));
  ball(ctx, P(2.4, 0.65)[0], P(2.4, 0.65)[1] - 2, 3, '#e8c880', 0);
}

function carousel(ctx: Ctx, t: number): void {
  ground(ctx, 0.2, 0.2, 2.6, 2.6, '#c8b898');
  const [cx, cy] = P(1.5, 1.5, 0);
  shadow(ctx, 1.5, 1.5, 60, 28);
  cylinderAt(ctx, cx, cy + 2, 46, 5, '#a8784a');
  // horses on poles
  const rot = t * 0.9;
  const n = 6;
  const items: Array<[number, number, number]> = [];
  for (let i = 0; i < n; i++) { const an = rot + (i / n) * Math.PI * 2; items.push([an, Math.cos(an), Math.sin(an)]); }
  items.sort((a, b) => a[2] - b[2]);
  for (const [an, c, s] of items) {
    const px = cx + c * 34;
    const py = cy + s * 17 - 4;
    const bob = Math.sin(an * 2 + t * 3) * 3;
    stroke(ctx, [[px, py], [px, py - 36]], '#e8d070', 1.6);
    const col = ['#f4f4f0', '#c8782a', '#e8a8c0', '#6a4a30', '#8aa8d8', '#f2c22a'][Math.floor(((an / (Math.PI * 2)) % 1 + 1) * n) % n];
    oval(ctx, px, py - 20 + bob, 6, 3.4, col);
    ball(ctx, px + 5 * Math.sign(-Math.sin(an) || 1), py - 24 + bob, 2.6, col, 0.1);
    stroke(ctx, [[px - 2, py - 18 + bob], [px - 2, py - 11 + bob]], shade(col, 0.8), 1.4);
    stroke(ctx, [[px + 2, py - 18 + bob], [px + 2, py - 11 + bob]], shade(col, 0.8), 1.4);
  }
  cylinderAt(ctx, cx, cy - 2, 6, 44, '#e8d8a8');
  // roof
  const top = cy - 46;
  poly(ctx, [[cx - 50, top + 14], [cx + 50, top + 14], [cx, top - 14]], '#e8442a');
  poly(ctx, [[cx, top + 14], [cx + 50, top + 14], [cx, top - 14]], '#c8321e');
  for (let i = 0; i < 6; i++) poly(ctx, [[cx - 50 + i * 16.7, top + 14], [cx - 33.3 + i * 16.7, top + 14], [cx - 33.3 + i * 16.7 - 8, top + 4]], i % 2 ? '#f6f6f0' : '#f2c22a');
  ball(ctx, cx, top - 16, 3, '#f2c22a', 0.2);
}

function trainRide(ctx: Ctx, t: number): void {
  // station + a loop of track, with a little train going round
  ground(ctx, 0, 0, 4, 3, '#b8a888');
  const trackPts: Pt[] = [P(0.5, 0.5), P(3.5, 0.5), P(3.5, 2.5), P(0.5, 2.5), P(0.5, 0.5)];
  stroke(ctx, trackPts, '#5a4a3a', 5);
  stroke(ctx, trackPts, '#c8b898', 3);
  roofBox(ctx, 1.4, 0.0, 1.3, 0.5, 20, '#f4e2b8', '#3a78d8', 9, true);
  window2(ctx, faceL(1.4, 0, 1.3, 0.5, 0.15, 0.4, 6, 15));
  door(ctx, faceL(1.4, 0, 1.3, 0.5, 0.55, 0.75, 0, 15));
  const total = 12;
  const u = ((t * 0.5) % 1 + 1) % 1;
  const trainAt = (off: number): [number, number, number] => {
    const s = (((u * total + off) % total) + total) % total;
    const seg = Math.floor(s / 3);
    const f = (s % 3) / 3;
    const a = [[0.5, 0.5], [3.5, 0.5], [3.5, 2.5], [0.5, 2.5]];
    const p0 = a[seg % 4];
    const p1 = a[(seg + 1) % 4];
    const px = p0[0] + (p1[0] - p0[0]) * f;
    const py = p0[1] + (p1[1] - p0[1]) * f;
    return [px, py, seg];
  };
  const cars: Array<[number, number, number, string]> = [];
  [0, -0.8, -1.55, -2.3].forEach((off, i) => { const [px, py, seg] = trainAt(off); cars.push([px, py, seg, i === 0 ? '#e8442a' : ['#3a78d8', '#f2c22a', '#3aa850'][i - 1]]); });
  cars.sort((a, b) => a[0] + a[1] - (b[0] + b[1]));
  for (const [px, py, seg, c] of cars) {
    const alongX = seg % 2 === 0;
    const isLoco = c === '#e8442a';
    box(ctx, px - (alongX ? 0.22 : 0.12), py - (alongX ? 0.12 : 0.22), alongX ? 0.44 : 0.24, alongX ? 0.24 : 0.44, isLoco ? 14 : 9, colours(c), 2);
    if (isLoco) { const [lx, ly] = P(px, py, 22); cylinderAt(ctx, lx, ly + 6, 3.4, 8, '#2a2a30'); ball(ctx, lx, ly - 3, 2.6, '#cfcfd4', 0); }
  }
}

function ferrisWheel(ctx: Ctx, t: number): void {
  ground(ctx, 0.2, 0.2, 2.6, 2.6, '#c8b898');
  const [cx, cy] = P(1.5, 1.5, 0);
  shadow(ctx, 1.5, 1.5, 55, 25, 0.2);
  const hubY = cy - 82;
  const R = 58;
  // supports
  stroke(ctx, [[cx - 38, cy + 6], [cx, hubY], [cx + 38, cy + 6]], '#7a8a98', 4);
  stroke(ctx, [[cx - 38, cy + 6], [cx, hubY]], '#9aaab8', 2);
  const wheel = (z: number) => {
    ctx.strokeStyle = z ? '#d8442a' : '#e8c22a';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(cx, hubY, R * 0.82, R, 0, 0, Math.PI * 2); ctx.stroke();
  };
  wheel(0);
  const rot = t * 0.25;
  const n = 12;
  for (let i = 0; i < n; i++) {
    const an = rot + (i / n) * Math.PI * 2;
    stroke(ctx, [[cx, hubY], [cx + Math.cos(an) * R * 0.82, hubY + Math.sin(an) * R]], 'rgba(200,210,220,0.9)', 1.2);
  }
  for (let i = 0; i < n; i++) {
    const an = rot + (i / n) * Math.PI * 2;
    const gx = cx + Math.cos(an) * R * 0.82;
    const gy = hubY + Math.sin(an) * R;
    stroke(ctx, [[gx, gy], [gx, gy + 5]], '#555', 0.9);
    poly(ctx, [[gx - 5, gy + 5], [gx + 5, gy + 5], [gx + 4, gy + 13], [gx - 4, gy + 13]], ['#e8442a', '#3a78d8', '#f2c22a', '#3aa850'][i % 4], 'rgba(0,0,0,0.3)');
    poly(ctx, [[gx - 5, gy + 5], [gx + 5, gy + 5], [gx + 6, gy + 3], [gx - 6, gy + 3]], shade(['#e8442a', '#3a78d8', '#f2c22a', '#3aa850'][i % 4], 0.75));
  }
  ball(ctx, cx, hubY, 5, '#8a98a6', 0.2);
  stroke(ctx, [[cx + 38, cy + 6], [cx, hubY]], '#5a6a78', 4);
  void wheel;
}

function showArena(ctx: Ctx): void {
  shadow(ctx, 2.5, 2.5, 150, 70, 0.2);
  // stands as a ring of boxes around an oval pit
  ground(ctx, 0, 0, 5, 5, '#c8b898');
  ground(ctx, 0.9, 0.9, 3.2, 3.2, '#d8c8a0');
  // water pool for the show
  const [px, py] = P(2.5, 2.5);
  oval(ctx, px, py, 60, 30, '#5ab4e0');
  oval(ctx, px - 8, py - 3, 36, 12, '#8ad0f0');
  // back stage
  box(ctx, 0.2, 0.2, 4.6, 0.7, 26, colours('#8a6a4a'));
  box(ctx, 1.4, 0.15, 2.2, 0.8, 38, colours('#e8442a'));
  gable(ctx, 1.3, 0.1, 2.4, 0.9, 38, 14, colours('#f2c22a'), true);
  // bleachers: left and right sides rising in steps
  for (let i = 0; i < 3; i++) {
    box(ctx, 0.2 + i * 0.28, 1.0, 0.28, 3.6, 8 + i * 8, colours(['#e8442a', '#3a78d8', '#f2c22a'][i]));
    box(ctx, 4.5 - i * 0.28, 1.0, 0.28, 3.6, 8 + i * 8, colours(['#3a78d8', '#e8442a', '#3aa850'][i]));
  }
  for (let i = 0; i < 10; i++) { const [sx, sy] = P(0.45, 1.3 + i * 0.32, 24); ball(ctx, sx, sy - 2, 2.2, ['#f1c8a0', '#c98a5a', '#e0a878'][i % 3], 0); ball(ctx, sx, sy + 1.5, 2.4, ['#e8442a', '#3a78d8', '#f2c22a', '#9a4ac8'][i % 4], 0); }
  // front sign
  const [fx, fy] = P(2.5, 4.9, 30);
  sign(ctx, 'SHOW', fx, fy, '#e8442a', '#fff', 11);
  for (const x0 of [0.6, 4.2]) { stroke(ctx, [P(x0, 4.8, 0), P(x0, 4.8, 32)], '#6a4a2a', 2); poly(ctx, [P(x0, 4.8, 32), P(x0 + 0.3, 4.8, 30), P(x0, 4.8, 27)], '#e8442a'); }
}

function shelter(ctx: Ctx): void {
  // an animal den: low mound of rock with a dark entrance and a timber roof
  shadow(ctx, 1.0, 1.0, 44, 22);
  blob(ctx, [P(0.1, 1.0, 4), P(0.35, 0.3, 22), P(1.0, 0.1, 30), P(1.65, 0.3, 22), P(1.9, 1.0, 4), P(1.4, 1.85, 0), P(0.6, 1.85, 0)], '#9a8f84', 'rgba(0,0,0,0.25)');
  blob(ctx, [P(0.6, 0.7, 20), P(1.0, 0.4, 28), P(1.5, 0.7, 20), P(1.3, 1.2, 12), P(0.8, 1.2, 12)], '#b0a598', false);
  const [ex, ey] = P(1.0, 1.7, 0);
  ctx.fillStyle = '#2a2018';
  ctx.beginPath(); ctx.ellipse(ex, ey - 8, 11, 12, 0, Math.PI, 0); ctx.lineTo(ex + 11, ey); ctx.lineTo(ex - 11, ey); ctx.fill();
  oval(ctx, ex - 14, ey - 18, 6, 3, '#8a8074'); oval(ctx, ex + 15, ey - 14, 5, 3, '#8a8074');
  for (const [tx, ty] of [[0.7, 0.4], [1.3, 0.55]] as const) { const [gx, gy] = P(tx, ty, 26); stroke(ctx, [[gx, gy], [gx - 1, gy - 5]], '#4f9f46', 1.4); stroke(ctx, [[gx + 2, gy], [gx + 3, gy - 4]], '#4f9f46', 1.4); }
}

function aquariumBuilding(ctx: Ctx, t: number): void {
  shadow(ctx, 2, 2, 110, 52);
  box(ctx, 0.2, 0.2, 3.6, 3.6, 34, colours('#8ab8d8'));
  box(ctx, 0.1, 0.1, 3.8, 3.8, 5, colours('#6a98b8'), 34);
  // big glass windows on both visible walls
  for (const [u0, u1] of [[0.08, 0.46], [0.54, 0.92]] as const) {
    const q = faceL(0.2, 0.2, 3.6, 3.6, u0, u1, 8, 28);
    poly(ctx, q, '#2a98d8', 'rgba(255,255,255,0.8)');
    ctx.save();
    ctx.beginPath(); ctx.moveTo(q[0][0], q[0][1]); for (const p of q.slice(1)) ctx.lineTo(p[0], p[1]); ctx.closePath(); ctx.clip();
    const grad = ctx.createLinearGradient(0, q[3][1], 0, q[0][1]);
    grad.addColorStop(0, '#5ac8f0'); grad.addColorStop(1, '#1a68b8');
    ctx.fillStyle = grad; ctx.fillRect(q[0][0], q[3][1], q[1][0] - q[0][0], q[0][1] - q[3][1]);
    for (let i = 0; i < 3; i++) { const fx = q[0][0] + ((t * 8 + i * 22) % (q[1][0] - q[0][0])); const fy = q[0][1] - 12 - i * 5 + (i % 2) * 2; oval(ctx, fx, fy + (q[0][1] > q[1][1] ? 0 : 0), 4, 2, ['#f2762a', '#f2d23a', '#fff'][i]); poly(ctx, [[fx - 4, fy], [fx - 7, fy - 2], [fx - 7, fy + 2]], ['#f2762a', '#f2d23a', '#fff'][i]); }
    stroke(ctx, [[q[0][0] + 4, q[0][1]], [q[0][0] + 4, q[0][1] - 6]], '#3a9a4a', 1.6);
    stroke(ctx, [[q[1][0] - 6, q[1][1]], [q[1][0] - 7, q[1][1] - 8]], '#3a9a4a', 1.6);
    ctx.restore();
  }
  for (const [u0, u1] of [[0.1, 0.45], [0.55, 0.9]] as const) { const q = faceR(0.2, 0.2, 3.6, 3.6, u0, u1, 8, 28); poly(ctx, q, '#2a88c8', 'rgba(255,255,255,0.7)'); }
  // wavy roof with a whale
  gable(ctx, 0.2, 0.2, 3.6, 3.6, 34, 4, colours('#4a88b8'), true, 0.05);
  const [wx, wy] = P(2, 2, 44);
  oval(ctx, wx, wy, 14, 6, '#3a6a98'); poly(ctx, [[wx - 12, wy], [wx - 20, wy - 7], [wx - 17, wy + 1]], '#3a6a98'); ball(ctx, wx + 9, wy - 1, 1, '#fff', 0);
  door(ctx, faceL(0.2, 0.2, 3.6, 3.6, 0.46, 0.54, 0, 12), '#e8f4f8');
  const [sx, sy] = P(2, 3.8, 40);
  sign(ctx, 'AQUARIUM', sx, sy, '#1a68b8', '#fff', 10);
}

function aviaryDome(ctx: Ctx): void {
  shadow(ctx, 2, 2, 100, 50);
  ground(ctx, 0.1, 0.1, 3.8, 3.8, '#9ad078');
  const [cx, cy] = P(2, 2, 0);
  // dome of mesh
  const rx = 118;
  const rim = rx * 0.5;
  const ry = 92;
  const domePath = () => { ctx.beginPath(); ctx.moveTo(cx - rx, cy); ctx.ellipse(cx, cy, rx, ry, 0, Math.PI, Math.PI * 2, false); ctx.ellipse(cx, cy, rx, rim, 0, 0, Math.PI, false); ctx.closePath(); };
  ctx.save();
  domePath();
  const g = ctx.createRadialGradient(cx - 30, cy - 50, 10, cx, cy - 20, rx);
  g.addColorStop(0, 'rgba(235,250,255,0.5)'); g.addColorStop(1, 'rgba(150,200,230,0.3)');
  ctx.fillStyle = g; ctx.fill();
  domePath(); ctx.clip();
  ctx.strokeStyle = 'rgba(70,90,110,0.5)';
  ctx.lineWidth = 0.9;
  for (let i = -7; i <= 7; i++) { ctx.beginPath(); ctx.moveTo(cx + i * 17, cy + rim * Math.sqrt(Math.max(0, 1 - (i * 17 / rx) ** 2))); ctx.quadraticCurveTo(cx + i * 15, cy - ry * 1.3, cx + i * 3, cy - ry); ctx.stroke(); }
  for (let j = 1; j < 6; j++) { const k = 1 - j * 0.15; ctx.beginPath(); ctx.ellipse(cx, cy - j * 13, rx * k, rim * k, 0, 0, Math.PI); ctx.stroke(); }
  ctx.restore();
  ctx.strokeStyle = '#5a6a78'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, Math.PI, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx, cy, rx, rim, 0, 0, Math.PI); ctx.stroke();
  // tree and birds inside
  stroke(ctx, [[cx, cy + 4], [cx - 2, cy - 36]], '#6a4a2a', 5);
  ball(ctx, cx - 14, cy - 40, 12, '#3a9a46', 0.1); ball(ctx, cx + 12, cy - 42, 11, '#4aa856', 0.1); ball(ctx, cx - 2, cy - 52, 11, '#58b862', 0.1);
  poly(ctx, [[cx + 30, cy - 30], [cx + 36, cy - 34], [cx + 34, cy - 28]], '#e8442a'); poly(ctx, [[cx - 40, cy - 20], [cx - 34, cy - 24], [cx - 36, cy - 17]], '#f2c22a');
  door(ctx, [P(1.85, 4.0, 0), P(2.15, 4.0, 0), P(2.15, 4.0, 16), P(1.85, 4.0, 16)], '#cfd8e0');
}

function reptileHouse(ctx: Ctx): void {
  shadow(ctx, 2, 1.5, 90, 42);
  roofBox(ctx, 0.1, 0.1, 3.8, 2.8, 30, '#c8b890', '#6a8a3a', 16, true);
  for (const [u0, u1] of [[0.1, 0.3], [0.7, 0.9]] as const) { const q = faceL(0.1, 0.1, 3.8, 2.8, u0, u1, 8, 24); poly(ctx, q, '#4a8a3a', 'rgba(255,255,255,0.7)'); stroke(ctx, [P(0.1 + u0 * 3.8 + 0.3, 2.9, 12), P(0.1 + u0 * 3.8 + 0.7, 2.9, 14), P(0.1 + u0 * 3.8 + 0.9, 2.9, 10)], '#e8c22a', 2); }
  door(ctx, faceL(0.1, 0.1, 3.8, 2.8, 0.42, 0.58, 0, 20), '#3a5a2a');
  window2(ctx, faceR(0.1, 0.1, 3.8, 2.8, 0.2, 0.5, 8, 22));
  window2(ctx, faceR(0.1, 0.1, 3.8, 2.8, 0.6, 0.9, 8, 22));
  const [sx, sy] = P(2, 2.9, 32);
  sign(ctx, 'REPTILES', sx, sy, '#3a6a2a', '#fff', 9);
  // snake sculpture on the roof
  const [rx, ry] = P(2, 1.5, 48);
  stroke(ctx, [[rx - 14, ry], [rx - 6, ry - 8], [rx + 2, ry], [rx + 10, ry - 8]], '#5aa83a', 4);
  ball(ctx, rx + 12, ry - 9, 3.4, '#5aa83a', 0.1);
}

function vetClinic(ctx: Ctx): void {
  shadow(ctx, 1.5, 1.5, 70, 34);
  roofBox(ctx, 0.1, 0.1, 2.8, 2.8, 30, '#f2f6f6', '#4ab8b8', 14, true);
  for (const [u0, u1] of [[0.08, 0.28], [0.72, 0.92]] as const) window2(ctx, faceL(0.1, 0.1, 2.8, 2.8, u0, u1, 8, 22), true);
  door(ctx, faceL(0.1, 0.1, 2.8, 2.8, 0.42, 0.58, 0, 22), '#cfe8e8');
  awningL(ctx, 0.1, 0.1, 2.8, 2.8, 0.34, 0.66, 26, 4, 0.25, '#4ab8b8', '#fff', 4);
  window2(ctx, faceR(0.1, 0.1, 2.8, 2.8, 0.2, 0.45, 8, 22));
  window2(ctx, faceR(0.1, 0.1, 2.8, 2.8, 0.55, 0.8, 8, 22));
  const [cx, cy] = P(2.9, 1.0, 20);
  foodIcon(ctx, 'cross', cx - 6, cy - 4, 6);
  const [sx, sy] = P(1.5, 2.9, 36);
  sign(ctx, 'VET', sx, sy, '#4ab8b8', '#fff', 10);
  // a paw on the roof
  const [px, py] = P(1.5, 1.5, 48);
  ball(ctx, px, py, 4, '#e8e8e4', 0); for (const dx of [-5, -1.7, 1.7, 5]) ball(ctx, px + dx, py - 5 - (Math.abs(dx) < 3 ? 2 : 0), 1.8, '#e8e8e4', 0);
}

function staffRoom(ctx: Ctx): void {
  shadow(ctx, 1, 1, 46, 22);
  roofBox(ctx, 0.1, 0.1, 1.8, 1.8, 24, '#d8c8a8', '#5a6a8a', 12, false);
  door(ctx, faceL(0.1, 0.1, 1.8, 1.8, 0.4, 0.6, 0, 18));
  window2(ctx, faceL(0.1, 0.1, 1.8, 1.8, 0.08, 0.3, 8, 18), true);
  window2(ctx, faceL(0.1, 0.1, 1.8, 1.8, 0.7, 0.92, 8, 18), true);
  window2(ctx, faceR(0.1, 0.1, 1.8, 1.8, 0.3, 0.7, 8, 18));
  const [sx, sy] = P(1, 1.9, 26);
  sign(ctx, 'STAFF', sx, sy, '#5a6a8a', '#fff', 8);
}

function carPark(ctx: Ctx): void {
  ground(ctx, 0, 0, 4, 3, '#6a6e76');
  ground(ctx, 0.05, 0.05, 3.9, 2.9, '#767a82');
  for (let i = 0; i <= 4; i++) stroke(ctx, [P(0.2 + i * 0.9, 0.15), P(0.2 + i * 0.9, 1.0)], '#f4f4f0', 1.2);
  for (let i = 0; i <= 4; i++) stroke(ctx, [P(0.2 + i * 0.9, 1.9), P(0.2 + i * 0.9, 2.75)], '#f4f4f0', 1.2);
  const cols = ['#e8442a', '#3a78d8', '#f2c22a', '#3aa850'];
  [[0, 0], [2, 0], [1, 1], [3, 1]].forEach(([i, row], k) => {
    const x = 0.28 + i * 0.9;
    const y = row ? 1.95 : 0.22;
    box(ctx, x, y, 0.56, 0.7, 8, colours(cols[k]), 2);
    box(ctx, x + 0.08, y + 0.15, 0.4, 0.4, 7, colours('#cfe4f0'), 10);
    ball(ctx, P(x + 0.56, y + 0.15, 3)[0], P(x + 0.56, y + 0.15, 3)[1], 1.8, '#222', 0);
  });
  const [sx, sy] = P(3.6, 0.2, 22);
  stroke(ctx, [[sx, sy + 22], [sx, sy]], '#777', 1.4);
  sign(ctx, 'P', sx, sy - 2, '#3a78d8', '#fff', 10);
}

function cafe(ctx: Ctx, w: number, d: number, big: boolean): void {
  shadow(ctx, w / 2, d / 2, 28 * w, 14 * d);
  roofBox(ctx, 0.1, 0.1, w - 0.2, d - 0.2, big ? 34 : 28, big ? '#e8d8b8' : '#f4e0c8', big ? '#8a3a2a' : '#c8503a', big ? 18 : 14, true);
  const n = Math.max(2, Math.round(w));
  for (let i = 0; i < n; i++) {
    const u0 = 0.06 + (i / n) * 0.88;
    const u1 = u0 + 0.5 / n;
    if (i === Math.floor(n / 2)) door(ctx, faceL(0.1, 0.1, w - 0.2, d - 0.2, u0, u1, 0, 22), '#8a5a2a');
    else window2(ctx, faceL(0.1, 0.1, w - 0.2, d - 0.2, u0, u1 + 0.05, 8, big ? 26 : 20), true);
  }
  awningL(ctx, 0.1, 0.1, w - 0.2, d - 0.2, 0.04, 0.96, big ? 30 : 24, 5, 0.3, big ? '#8a3a2a' : '#e8442a', '#f6f0e0', n * 2);
  for (let i = 0; i < 3; i++) window2(ctx, faceR(0.1, 0.1, w - 0.2, d - 0.2, 0.1 + i * 0.3, 0.3 + i * 0.3, 8, big ? 26 : 20), true);
  // tables with umbrellas out front
  const tables = Math.min(3, n);
  for (let i = 0; i < tables; i++) {
    const [tx, ty] = P(0.5 + i * (w / tables), d + 0.35);
    oval(ctx, tx, ty, 6, 3, '#f6f0e0', 0, 'rgba(0,0,0,0.25)');
    stroke(ctx, [[tx, ty], [tx, ty - 14]], '#8a6a4a', 1);
    poly(ctx, [[tx - 9, ty - 11], [tx + 9, ty - 11], [tx, ty - 18]], ['#e8442a', '#3a78d8', '#f2c22a'][i % 3]);
  }
  const [sx, sy] = P(w / 2, d - 0.1, big ? 38 : 32);
  sign(ctx, big ? 'RESTAURANT' : 'CAFE', sx, sy, big ? '#8a3a2a' : '#c8503a', '#fff', big ? 9 : 10);
}

function giftShop(ctx: Ctx): void {
  shopBuilding(ctx, 3, 2, '#f4e0f0', '#9a4ac8', '#9a4ac8', 'plush', 'GIFTS');
  // balloons on the roof
  const [bx, by] = P(1.5, 1, 52);
  for (const [dx, dy, c] of [[-8, 0, '#e8442a'], [0, -8, '#f2c22a'], [8, -1, '#3a78d8']] as const) { stroke(ctx, [[bx, by + 10], [bx + dx, by + dy]], '#888', 0.6); ball(ctx, bx + dx, by + dy - 3, 4.4, c, 0.3); }
}

const mk = (w: number, d: number, draw: (ctx: Ctx, t: number) => void): BuildingDef => ({ w, d, draw });

export const BUILDINGS: Record<string, BuildingDef> = {
  'entrance-gate': mk(3, 1, entranceGate),
  toilets: mk(2, 1, toilets),
  'stall-burger': mk(1, 1, (c) => stall(c, ...stalls['stall-burger'])),
  'stall-icecream': mk(1, 1, (c) => stall(c, ...stalls['stall-icecream'])),
  'stall-drinks': mk(1, 1, (c) => stall(c, ...stalls['stall-drinks'])),
  'stall-popcorn': mk(1, 1, (c) => stall(c, ...stalls['stall-popcorn'])),
  'stall-pizza': mk(1, 1, (c) => stall(c, ...stalls['stall-pizza'])),
  'stall-pancakes': mk(1, 1, (c) => stall(c, ...stalls['stall-pancakes'])),
  'shop-souvenir': mk(2, 2, (c) => shopBuilding(c, 2, 2, '#fff0d0', '#3a78d8', '#3a78d8', 'shirt', 'SOUVENIRS')),
  cafe: mk(3, 2, (c) => cafe(c, 3, 2, false)),
  restaurant: mk(4, 3, (c) => cafe(c, 4, 3, true)),
  'first-aid': mk(2, 2, firstAid),
  'info-kiosk': mk(1, 1, infoKiosk),
  playground: mk(3, 3, playground),
  carousel: mk(3, 3, carousel),
  'train-ride': mk(4, 3, trainRide),
  'ferris-wheel': mk(3, 3, ferrisWheel),
  'show-arena': mk(5, 5, showArena),
  'shelter-den': mk(2, 2, shelter),
  'aquarium-tank': mk(4, 4, aquariumBuilding),
  'aviary-dome': mk(4, 4, aviaryDome),
  'reptile-house': mk(4, 3, reptileHouse),
  'vet-clinic': mk(3, 3, vetClinic),
  'staff-room': mk(2, 2, staffRoom),
  'car-park': mk(4, 3, carPark),
  'gift-shop': mk(3, 2, giftShop),
  ...EXTRA_BUILDINGS,
};

export const BUILDING_IDS: string[] = Object.keys(BUILDINGS);

/** Draws a building with the top corner of its footprint at (x, y). */
export function drawBuilding(ctx: Ctx, id: string, x: number, y: number, scale = 1, t = 0, style?: GateStyle): void {
  const b = BUILDINGS[id];
  if (!b) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  b.draw(ctx, t, style);
  ctx.restore();
}

