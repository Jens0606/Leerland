// More art for the zoo: two buildings (the Night Zoo lantern trail and the animal hospital and conservation centre),
// the new staff (security guard, photographer and a mascot in an animal costume, drawn on the people of people.ts),
// and the small things of events (a school bus, a Christmas tree, a flag, an Easter egg). Same angled view and the
// same conventions as the rest of the art: buildings have the top corner of their footprint at the origin; people,
// the bus and the tree stand with their feet at the origin.
import { upright } from '../flip';
import type { BuildingDef } from './buildings';
import { type Ctx, type Pt, P, ball, blob, box, colours, gable, oval, placed, poly, shade, shadow, stroke } from './kit';
import { drawVisitor, type PersonFrame, type VisitorLook } from './people';

// ----- buildings -----

const faceL = (x: number, y: number, w: number, d: number, u0: number, u1: number, z0: number, z1: number): Pt[] => [P(x + u0 * w, y + d, z0), P(x + u1 * w, y + d, z0), P(x + u1 * w, y + d, z1), P(x + u0 * w, y + d, z1)];
const faceR = (x: number, y: number, w: number, d: number, u0: number, u1: number, z0: number, z1: number): Pt[] => [P(x + w, y + u0 * d, z0), P(x + w, y + u1 * d, z0), P(x + w, y + u1 * d, z1), P(x + w, y + u0 * d, z1)];

function plank(ctx: Ctx, text: string, x: number, y: number, bg: string, fg = '#ffffff', size = 9): void {
  ctx.font = `bold ${size}px sans-serif`;
  const w = Math.max(size * 1.2, ctx.measureText ? ctx.measureText(text).width + 6 : size * text.length + 6);
  ctx.fillStyle = bg;
  ctx.fillRect(x - w / 2, y - size * 0.9, w, size * 1.35);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 0.8;
  ctx.strokeRect(x - w / 2, y - size * 0.9, w, size * 1.35);
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.save();
  upright(ctx, x);
  ctx.fillText(text, x, y + size * 0.1);
  ctx.restore();
  ctx.textAlign = 'left';
}

function lantern(ctx: Ctx, x: number, y: number, r: number, c: string): void {
  stroke(ctx, [[x, y - r * 1.6], [x, y - r * 0.6]], '#5a4a3a', 0.8);
  ball(ctx, x, y, r * 1.5, 'rgba(255,230,140,0.25)', 0);
  oval(ctx, x, y, r * 0.8, r, c, 0, 'rgba(60,30,10,0.4)');
  ball(ctx, x, y, r * 0.35, '#fff6c0', 0);
}

/** The Night Zoo: a lantern trail pavilion with a moon sign, glowing windows and strings of lanterns. */
function nightZoo(ctx: Ctx): void {
  shadow(ctx, 1.5, 1.5, 78, 38);
  box(ctx, 0.15, 0.15, 2.7, 2.7, 26, colours('#3a3f6a'));
  gable(ctx, 0.15, 0.15, 2.7, 2.7, 26, 20, colours('#6a4a9a'));
  for (const [u0, u1] of [[0.1, 0.3], [0.7, 0.9]] as const) poly(ctx, faceL(0.15, 0.15, 2.7, 2.7, u0, u1, 8, 20), '#ffe9a0', 'rgba(40,20,60,0.6)');
  poly(ctx, faceL(0.15, 0.15, 2.7, 2.7, 0.42, 0.58, 0, 22), '#2a2040', 'rgba(0,0,0,0.5)');
  for (const [u0, u1] of [[0.2, 0.45], [0.55, 0.8]] as const) poly(ctx, faceR(0.15, 0.15, 2.7, 2.7, u0, u1, 8, 20), '#ffe9a0', 'rgba(40,20,60,0.6)');
  // a crescent moon and stars on the roof
  const [mx, my] = P(1.5, 2.85, 46);
  ball(ctx, mx, my, 6, '#fff2b0', 0);
  ball(ctx, mx + 2.6, my - 1.2, 5.2, '#6a4a9a', 0);
  for (const [dx, dy] of [[-12, -6], [11, -10], [14, 3]] as const) ball(ctx, mx + dx, my + dy, 1.2, '#fff6c0', 0);
  const [sx, sy] = P(1.5, 2.86, 33);
  plank(ctx, 'NIGHT', sx, sy, '#2a2a5a', '#ffe9a0', 9);
  // lanterns hang along the front
  const cols = ['#e8442a', '#f2b82a', '#3aa860', '#3a78d8', '#e86a9a'];
  for (let i = 0; i < 6; i++) {
    const [lx, ly] = P(0.2 + i * 0.5, 3.05, 24 + (i % 2) * 3);
    lantern(ctx, lx, ly, 3, cols[i % cols.length]);
  }
  for (let i = 0; i < 3; i++) {
    const [lx, ly] = P(3.05, 0.5 + i * 0.9, 22);
    lantern(ctx, lx, ly, 2.8, cols[(i + 2) % cols.length]);
  }
}

/** Where the patient of the conservation centre rests (tiles from the top corner of the building). */
export const CENTRE_PEN = { x: 3.1, y: 1.55 } as const;

/** The animal hospital and conservation centre: a white hospital with a green roof, a paw and a cross, and a small pen with a soft bed beside it. */
function conservationCentre(ctx: Ctx): void {
  shadow(ctx, 2, 1.5, 100, 44);
  // the pen: straw and a low fence
  poly(ctx, [P(2.65, 0.35), P(3.9, 0.35), P(3.9, 2.75), P(2.65, 2.75)], '#d8c488', 'rgba(90,60,20,0.4)');
  poly(ctx, [P(2.75, 0.55), P(3.8, 0.55), P(3.8, 2.55), P(2.75, 2.55)], '#e8d8a0');
  for (const [a, b] of [[[2.65, 2.75], [3.9, 2.75]], [[3.9, 0.35], [3.9, 2.75]]] as const) {
    stroke(ctx, [P(a[0], a[1], 8), P(b[0], b[1], 8)], '#a9794a', 1.6);
    for (let i = 0; i <= 4; i++) {
      const p = P(a[0] + ((b[0] - a[0]) * i) / 4, a[1] + ((b[1] - a[1]) * i) / 4);
      stroke(ctx, [p, [p[0], p[1] - 10]], '#8a5a2a', 1.6);
    }
  }
  box(ctx, 0.1, 0.1, 2.45, 2.8, 30, colours('#f4f7f6'));
  gable(ctx, 0.1, 0.1, 2.45, 2.8, 30, 16, colours('#3a9a5a'), false);
  for (const [u0, u1] of [[0.08, 0.3], [0.7, 0.92]] as const) poly(ctx, faceL(0.1, 0.1, 2.45, 2.8, u0, u1, 9, 22), '#bfe6f5', 'rgba(60,40,20,0.5)');
  poly(ctx, faceL(0.1, 0.1, 2.45, 2.8, 0.4, 0.6, 0, 22), '#cfe8e8', 'rgba(40,24,10,0.6)');
  for (const [u0, u1] of [[0.18, 0.4], [0.6, 0.82]] as const) poly(ctx, faceR(0.1, 0.1, 2.45, 2.8, u0, u1, 9, 22), '#bfe6f5', 'rgba(60,40,20,0.5)');
  // a green cross on the wall and a paw on the roof
  const [cx, cy] = P(2.55, 1.5, 20);
  poly(ctx, [[cx - 2, cy - 7], [cx + 2, cy - 7], [cx + 2, cy - 2], [cx + 7, cy - 2], [cx + 7, cy + 2], [cx + 2, cy + 2], [cx + 2, cy + 7], [cx - 2, cy + 7], [cx - 2, cy + 2], [cx - 7, cy + 2], [cx - 7, cy - 2], [cx - 2, cy - 2]], '#3a9a5a');
  const [px, py] = P(1.3, 1.5, 54);
  ball(ctx, px, py, 4.2, '#f4f7f6', 0);
  for (const dx of [-5.4, -1.8, 1.8, 5.4]) ball(ctx, px + dx, py - 5.6 - (Math.abs(dx) < 3 ? 2 : 0), 2, '#f4f7f6', 0);
  const [sx, sy] = P(1.3, 3.0, 38);
  plank(ctx, 'RESCUE', sx, sy, '#3a9a5a', '#fff', 8);
}

export const EXTRA_BUILDINGS: Record<string, BuildingDef> = {
  'night-zoo': { w: 3, d: 3, draw: nightZoo },
  'conservation-centre': { w: 4, d: 3, draw: conservationCentre },
};

// ----- people -----

export type CrewRole = 'security' | 'photographer' | 'mascot' | 'ranger';
export const CREW_ROLES: readonly CrewRole[] = ['security', 'photographer', 'mascot', 'ranger'];

const LOOKS: Record<Exclude<CrewRole, 'mascot'>, VisitorLook> = {
  security: { skin: '#a86a42', hair: '#1e1612', hairStyle: 'short', top: '#2a3f6a', bottom: '#1c2a46', shoes: '#1a1a1e', hat: 'cap', hatColour: '#1c2a46', stripe: '#f2d22a55' },
  ranger: { skin: '#e0a878', hair: '#3a2416', hairStyle: 'short', top: '#8a9a4a', bottom: '#5a4a38', shoes: '#3a2a22', hat: 'sun', hatColour: '#c8b078', stripe: '#ffffff33' },
  photographer: { skin: '#f1c8a0', hair: '#5a3a1e', hairStyle: 'pony', top: '#f4f4f0', bottom: '#3a3a44', shoes: '#3a2a22', hat: 'cap', hatColour: '#d8a02a', jacket: '#6a7a4a', acc: 'camera' },
};

/** The animal costumes of the mascot (a look for each, the staff's `face` number picks one). */
export const MASCOTS = [
  { id: 'lion', body: '#e8a23a', head: '#e8b04a', extra: '#b87a2a' },
  { id: 'panda', body: '#f4f4f0', head: '#f8f8f4', extra: '#2a2a30' },
  { id: 'elephant', body: '#9aa0a8', head: '#a8aeb6', extra: '#8a909a' },
  { id: 'penguin', body: '#3a3a44', head: '#34343e', extra: '#f4f4f0' },
  { id: 'frog', body: '#5ab84a', head: '#6ac85a', extra: '#f4f4f0' },
  { id: 'bear', body: '#c8844a', head: '#b87a40', extra: '#e8c898' },
] as const;

function mascotHead(ctx: Ctx, v: (typeof MASCOTS)[number], t: number): void {
  const hy = -39 + Math.sin(t * 4) * 0.5;
  const r = 11.5;
  const line = 'rgba(40,24,10,0.55)';
  switch (v.id) {
    case 'lion':
      ball(ctx, 0, hy, r + 3.4, v.extra, 0.1);
      break;
    case 'panda':
      ball(ctx, -8.6, hy - 8.4, 4.2, v.extra, 0);
      ball(ctx, 8.6, hy - 8.4, 4.2, v.extra, 0);
      break;
    case 'elephant':
      oval(ctx, -12.5, hy + 1, 6.5, 8.5, v.extra, 0, line);
      oval(ctx, 12.5, hy + 1, 6.5, 8.5, v.extra, 0, line);
      break;
    case 'bear':
      ball(ctx, -8.4, hy - 8.6, 3.6, v.head, 0);
      ball(ctx, 8.4, hy - 8.6, 3.6, v.head, 0);
      break;
    default: break;
  }
  ball(ctx, 0, hy, r, v.head, 0.15);
  if (v.id === 'lion') for (const dx of [-8.6, 8.6]) ball(ctx, dx, hy - 8.6, 3, v.head, 0);
  if (v.id === 'penguin') { oval(ctx, 0, hy + 2.4, 8.2, 8, v.extra); }
  if (v.id === 'frog') for (const dx of [-6.4, 6.4]) { ball(ctx, dx, hy - 9.4, 4.4, v.head, 0.1); ball(ctx, dx, hy - 9.4, 2.8, '#f8f8f4', 0); ball(ctx, dx, hy - 9.4, 1.4, '#2a2a30', 0); }
  // face
  if (v.id === 'panda') for (const dx of [-4.6, 4.6]) oval(ctx, dx, hy - 1.2, 3, 3.8, v.extra, dx > 0 ? -0.4 : 0.4);
  if (v.id !== 'frog') for (const dx of [-4.2, 4.2]) { ball(ctx, dx, hy - 1.4, 1.9, '#ffffff', 0); ball(ctx, dx + 0.3, hy - 1.2, 1.05, '#1a1a1e', 0); }
  else for (const dx of [-6.4, 6.4]) ball(ctx, dx, hy - 9.2, 1.1, '#1a1a1e', 0);
  if (v.id === 'penguin') poly(ctx, [[-2.6, hy + 2.2], [2.6, hy + 2.2], [0, hy + 5.4]], '#f08a2a', line);
  else if (v.id === 'elephant') {
    blob(ctx, [[-3.2, hy + 3], [3.2, hy + 3], [2.8, hy + 12], [0, hy + 14], [-2.8, hy + 12]], v.head, line);
    stroke(ctx, [[-1.6, hy + 7], [1.6, hy + 7]], line, 0.6);
  } else {
    oval(ctx, 0, hy + 4.2, 5.2, 3.8, v.id === 'lion' || v.id === 'bear' ? '#f6e0a8' : '#f4f4f0', 0, line);
    ball(ctx, 0, hy + 2.6, 1.6, '#3a2a2a', 0);
  }
  stroke(ctx, [[-3, hy + 7.2], [0, hy + 8.6], [3, hy + 7.2]], '#8a2a2a', 0.9);
}

/** Draws a security guard, a photographer or a mascot standing with its feet at (x, y). `variant` picks the mascot's costume. */
export function drawCrew(ctx: Ctx, role: CrewRole, frame: PersonFrame, x: number, y: number, scale = 1, flip = false, variant = 0): void {
  if (role === 'mascot') {
    const m = MASCOTS[Math.abs(variant) % MASCOTS.length];
    const look: VisitorLook = { skin: m.head, hair: m.head, hairStyle: 'bald', top: m.body, bottom: m.body, shoes: m.id === 'penguin' ? '#f08a2a' : shade(m.body, 0.7), heavy: true, stripe: '#ffffff44' };
    drawVisitor(ctx, look, { ...frame, pose: frame.pose === 'stand' ? 'wave' : frame.pose, face: 'happy', bubble: undefined }, x, y, scale, flip);
    placed(ctx, x, y, scale, flip, () => mascotHead(ctx, m, frame.t));
    return;
  }
  drawVisitor(ctx, LOOKS[role], { ...frame, bubble: undefined }, x, y, scale, flip);
  placed(ctx, x, y, scale, flip, () => {
    if (role === 'security') {
      ball(ctx, 1.6, -26.5, 1.7, '#f2d22a', 0.2);
      oval(ctx, -3.4, -33.4, 1.2, 2, '#1a1a1e');
      stroke(ctx, [[-3.4, -34.6], [-3.4, -37.4]], '#1a1a1e', 0.7);
    } else if (role === 'ranger') {
      // binoculars on a strap, and a badge
      stroke(ctx, [[-3.4, -27.5], [1.6, -22.5], [4.6, -27.5]], '#4a3a2a', 0.9);
      ball(ctx, 0.2, -21.5, 1.6, '#2a2a30', 0.2);
      ball(ctx, 3, -21.2, 1.6, '#2a2a30', 0.2);
      ball(ctx, 3.6, -25.6, 1.1, '#f2d22a', 0.2);
    } else stroke(ctx, [[-3.6, -33], [3.4, -22.5]], '#3a3a44', 1.1);
  });
}

// ----- things for events -----

const SHELL = ['#f8a8c8', '#a8d8f8', '#f8e8a0', '#b8e8b0', '#d8b8f0'];
/** An Easter egg standing at (x, y): a coloured egg with a stripe and dots. */
export function drawEgg(ctx: Ctx, x: number, y: number, col: number, scale = 1, t = 0): void {
  const c = SHELL[Math.abs(col) % SHELL.length];
  const hop = Math.max(0, Math.sin(t * 3 + col)) * 1.5;
  placed(ctx, x, y, scale, false, () => {
    ctx.fillStyle = 'rgba(20,30,10,0.25)';
    ctx.beginPath();
    ctx.ellipse(0, 0.5, 5, 2, 0, 0, Math.PI * 2);
    ctx.fill();
    oval(ctx, 0, -6 - hop, 4.4, 5.8, c, 0, 'rgba(60,40,20,0.5)');
    stroke(ctx, [[-4, -6.4 - hop], [-2, -5 - hop], [0, -6.4 - hop], [2, -5 - hop], [4, -6.4 - hop]], shade(c, 0.7), 1);
    ball(ctx, -1.2, -9.4 - hop, 0.8, '#ffffff', 0);
    ball(ctx, 1.6, -3.2 - hop, 0.8, '#ffffff', 0);
  });
}

/** A school bus (yellow, seen from the side) with its feet on the ground at (x, y). */
export function drawBus(ctx: Ctx, x: number, y: number, scale = 1, flip = false, t = 0): void {
  placed(ctx, x, y, scale, flip, () => {
    ctx.fillStyle = 'rgba(20,30,10,0.28)';
    ctx.beginPath();
    ctx.ellipse(0, 1, 38, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    blob(ctx, [[-34, -4], [-34, -26], [-30, -30], [26, -30], [34, -24], [35, -8], [32, -4]], '#f2b82a', 'rgba(60,40,10,0.6)');
    stroke(ctx, [[-34, -12], [34, -12]], '#2a2a30', 1.2);
    for (let i = 0; i < 5; i++) poly(ctx, [[-30 + i * 11, -26], [-21 + i * 11, -26], [-21 + i * 11, -16], [-30 + i * 11, -16]], '#bfe6f5', 'rgba(60,40,10,0.6)');
    poly(ctx, [[26, -26], [32, -22], [33, -16], [26, -16]], '#bfe6f5', 'rgba(60,40,10,0.6)');
    for (const wx of [-20, 18]) { ball(ctx, wx, -3, 5.4, '#2a2a30', 0); ball(ctx, wx, -3, 2.4, '#c8c8cc', 0); }
    ctx.font = 'bold 7px sans-serif';
    ctx.fillStyle = '#2a2a30';
    ctx.textAlign = 'center';
    ctx.save();
    upright(ctx, 0);
    ctx.fillText('SCHOOL', 0, -8);
    ctx.restore();
    ctx.textAlign = 'left';
    ball(ctx, 33, -9, 1.6, Math.sin(t * 6) > 0 ? '#fff6c0' : '#e8c070', 0);
  });
}

/** A Christmas tree with lights, baubles, a star and presents under it. */
export function drawXmasTree(ctx: Ctx, x: number, y: number, scale = 1, t = 0): void {
  placed(ctx, x, y, scale, false, () => {
    ctx.fillStyle = 'rgba(20,30,10,0.25)';
    ctx.beginPath();
    ctx.ellipse(0, 1, 20, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    stroke(ctx, [[0, 0], [0, -8]], '#6a4a2a', 5);
    for (let i = 0; i < 4; i++) poly(ctx, [[-19 + i * 3, -8 - i * 14], [19 - i * 3, -8 - i * 14], [0, -26 - i * 14]], i % 2 ? '#2f8a4a' : '#3a9a56', 'rgba(10,50,20,0.5)');
    const cols = ['#e8442a', '#f2b82a', '#3a78d8', '#f8f8f0'];
    for (let i = 0; i < 12; i++) {
      const row = i % 4;
      const px = Math.sin(i * 2.1) * (14 - row * 3.4);
      const py = -14 - row * 14 - ((i * 5) % 7);
      const on = Math.sin(t * 4 + i) > -0.3;
      ball(ctx, px, py, 1.7, on ? cols[i % cols.length] : shade(cols[i % cols.length], 0.6), 0);
    }
    poly(ctx, [[0, -68], [2.4, -63], [8, -63], [3.6, -60], [5, -54.6], [0, -58], [-5, -54.6], [-3.6, -60], [-8, -63], [-2.4, -63]], '#ffe14a', 'rgba(120,80,0,0.5)');
    for (const [dx, c] of [[-14, '#e8442a'], [8, '#3a78d8'], [16, '#f2b82a']] as const) {
      poly(ctx, [[dx, 0], [dx + 8, -1], [dx + 8, -8], [dx, -8]], c, 'rgba(0,0,0,0.3)');
      stroke(ctx, [[dx + 4, -8], [dx + 4, 0]], '#ffffff', 1);
    }
  });
}

/** A flag of South Africa on a pole (the colours, a little simplified), waving a little. */
export function drawFlag(ctx: Ctx, x: number, y: number, scale = 1, t = 0): void {
  placed(ctx, x, y, scale, false, () => {
    stroke(ctx, [[0, 0], [0, -34]], '#8a8a90', 1.6);
    const w = 15 + Math.sin(t * 4) * 0.8;
    const top = -34;
    poly(ctx, [[1, top], [1 + w, top + 1], [1 + w, top + 5.5], [1, top + 5.5]], '#e03a30');
    poly(ctx, [[1, top + 5.5], [1 + w, top + 5.5], [1 + w, top + 10.5], [1, top + 10.5]], '#2a58b8');
    poly(ctx, [[1, top + 3], [1 + w, top + 4.5], [1 + w, top + 7], [1, top + 8]], '#3aa860');
    poly(ctx, [[1, top + 2.4], [6, top + 5.2], [1, top + 8.4]], '#1a1a1e');
    ball(ctx, 0, top - 1, 1.3, '#f2d22a', 0);
  });
}

/** A string of small coloured lights from one point to another (picture coordinates), hanging a little. */
export function drawLights(ctx: Ctx, a: Pt, b: Pt, t = 0, n = 7): void {
  const cols = ['#ff5a4a', '#ffd24a', '#5ac8ff', '#7aff8a', '#ff9ae0'];
  const sag = Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.12;
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    pts.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u + Math.sin(u * Math.PI) * sag]);
  }
  stroke(ctx, pts, 'rgba(40,60,40,0.7)', 0.7);
  pts.forEach((p, i) => {
    const on = Math.sin(t * 3 + i * 1.3) > -0.4;
    ball(ctx, p[0], p[1] + 1.4, on ? 1.9 : 1.4, on ? cols[i % cols.length] : 'rgba(80,80,80,0.8)', 0);
  });
}
