// The animals and the people of the farm, drawn from the side (turned to the
// way they walk), on the angled ground. Every animal is made from a few
// parts - body, legs, neck, head, ears, tail - that a table of looks changes.
import { WORKER } from './catalogue';
import { P, ball, oval, poly, shade, shadow, sprite, stroke } from './paint';

interface Look {
  kind: 'quad' | 'bird' | 'tortoise' | 'peacock' | 'swan';
  body: string;
  belly?: string;
  /** body length and height, leg length, neck rise, head size (all in picture pixels) */
  w: number;
  h: number;
  legs: number;
  neck: number;
  head: number;
  ear?: 'point' | 'long' | 'floppy' | 'round' | 'big';
  horn?: 'cow' | 'goat' | 'rhino';
  tail?: 'short' | 'long' | 'tuft' | 'curl' | 'puff' | 'fan';
  snout?: string;
  spots?: string;
  stripes?: string;
  mane?: string;
  trunk?: boolean;
  tusks?: boolean;
  wool?: boolean;
  beak?: string;
  comb?: string;
  wattle?: boolean;
  beard?: boolean;
}

const LOOKS: Record<string, Look> = {
  chicken: { kind: 'bird', body: '#f7f1e6', w: 15, h: 11, legs: 5, neck: 6, head: 4.5, beak: '#f2a52a', comb: '#e03a2e', tail: 'fan' },
  duck: { kind: 'bird', body: '#f4e8b8', w: 17, h: 10, legs: 3, neck: 4, head: 4.5, beak: '#f28a1e', tail: 'short' },
  turkey: { kind: 'bird', body: '#8a5a34', belly: '#b98b55', w: 20, h: 14, legs: 7, neck: 8, head: 4.5, beak: '#f2a52a', wattle: true, tail: 'fan' },
  goose: { kind: 'bird', body: '#fbfbf6', w: 20, h: 12, legs: 5, neck: 11, head: 4.6, beak: '#f28a1e', tail: 'short' },
  swan: { kind: 'swan', body: '#ffffff', w: 22, h: 11, legs: 0, neck: 14, head: 4.4, beak: '#f28a1e', tail: 'short' },
  peacock: { kind: 'peacock', body: '#2c7fc0', w: 18, h: 11, legs: 8, neck: 10, head: 4, beak: '#d8c9a0', tail: 'fan' },
  tortoise: { kind: 'tortoise', body: '#7a8c3a', w: 22, h: 10, legs: 3, neck: 3, head: 4.5 },
  rabbit: { kind: 'quad', body: '#d8c4a8', belly: '#f4ece0', w: 15, h: 11, legs: 4, neck: 3, head: 6, ear: 'long', tail: 'puff' },
  cat: { kind: 'quad', body: '#e89a45', belly: '#f6d9b0', w: 17, h: 9, legs: 7, neck: 4, head: 6, ear: 'point', tail: 'long', stripes: '#c9742a' },
  dog: { kind: 'quad', body: '#a8703c', belly: '#d9b78a', w: 22, h: 11, legs: 9, neck: 4, head: 7, ear: 'floppy', tail: 'long', snout: '#6b4524' },
  sheep: { kind: 'quad', body: '#f3f0ea', w: 24, h: 17, legs: 8, neck: 3, head: 6.5, ear: 'round', tail: 'short', wool: true, snout: '#4a4038' },
  goat: { kind: 'quad', body: '#e8e2d4', w: 22, h: 12, legs: 11, neck: 5, head: 6, ear: 'point', horn: 'goat', tail: 'short', beard: true },
  pig: { kind: 'quad', body: '#f4a8b4', belly: '#f8c4cc', w: 24, h: 14, legs: 6, neck: 2, head: 8, ear: 'round', tail: 'curl', snout: '#ee8c9c' },
  llama: { kind: 'quad', body: '#e4d2b0', w: 22, h: 15, legs: 15, neck: 14, head: 6, ear: 'long', tail: 'short', wool: false, snout: '#cdb78f' },
  donkey: { kind: 'quad', body: '#9a9aa4', belly: '#d9d9de', w: 26, h: 14, legs: 12, neck: 7, head: 8, ear: 'long', tail: 'tuft', snout: '#e8e8ec' },
  cow: { kind: 'quad', body: '#fbfbf8', w: 32, h: 18, legs: 11, neck: 5, head: 9, ear: 'point', horn: 'cow', tail: 'tuft', spots: '#2d2a2a', snout: '#f2b3b3' },
  horse: { kind: 'quad', body: '#9a5a2c', w: 32, h: 16, legs: 17, neck: 13, head: 8, ear: 'point', tail: 'long', mane: '#3a2412', snout: '#7a4420' },
  zebra: { kind: 'quad', body: '#fbfbf8', w: 30, h: 16, legs: 16, neck: 11, head: 8, ear: 'point', tail: 'tuft', stripes: '#2a2a2a', mane: '#2a2a2a', snout: '#4a4a4a' },
  giraffe: { kind: 'quad', body: '#f0c15a', w: 30, h: 16, legs: 20, neck: 30, head: 7, ear: 'point', horn: 'goat', tail: 'tuft', spots: '#a8672a', snout: '#d9a548' },
  hippo: { kind: 'quad', body: '#9a8ba8', belly: '#bdb0c8', w: 40, h: 24, legs: 5, neck: 3, head: 13, ear: 'round', tail: 'short', snout: '#85779a' },
  elephant: { kind: 'quad', body: '#9ea4ae', w: 42, h: 26, legs: 12, neck: 6, head: 13, ear: 'big', tail: 'tuft', trunk: true, tusks: true },
  rhino: { kind: 'quad', body: '#8e949c', w: 40, h: 21, legs: 8, neck: 3, head: 11, ear: 'round', horn: 'rhino', tail: 'short', snout: '#7a8088' },
  lion: { kind: 'quad', body: '#e0a84a', belly: '#f0cf8a', w: 28, h: 14, legs: 11, neck: 5, head: 8, ear: 'round', tail: 'tuft', mane: '#8a4f1c', snout: '#f0cf8a' },
};

export const hasLook = (id: string): boolean => id in LOOKS;

/** What the animals do: stand, or walk (with a swing of the legs). */
export interface Pose {
  /** which way it faces on the screen: 1 right, -1 left */
  dir: 1 | -1;
  /** seconds, for the swing of legs and tails */
  t: number;
  walking: boolean;
  /** hungry animals hang their heads a little */
  sad?: boolean;
}

function quad(ctx: CanvasRenderingContext2D, l: Look, pose: Pose): void {
  const swing = pose.walking ? Math.sin(pose.t * 9) : 0;
  const bob = pose.walking ? Math.abs(Math.sin(pose.t * 9)) * 1.2 : Math.sin(pose.t * 1.8) * 0.3;
  const bodyY = -(l.legs + l.h / 2) - bob;
  const hl = l.w * 0.5;
  // far legs, body, near legs
  const leg = (x: number, phase: number, dark: number) => {
    const a = swing * phase * 0.5;
    stroke(ctx, [[x, bodyY + l.h * 0.3], [x + a * l.legs * 0.5, -1]], shade(l.body, dark), Math.max(2.4, l.w * 0.11));
    oval(ctx, x + a * l.legs * 0.5, -1, Math.max(1.8, l.w * 0.06), 1.1, '#2a2a2a');
  };
  leg(-hl * 0.55, 1, 0.78);
  leg(hl * 0.5, -1, 0.78);
  // tail
  const tailBase: [number, number] = [-hl * 0.95, bodyY - l.h * 0.1];
  const wag = Math.sin(pose.t * (pose.walking ? 9 : 3)) * 2;
  if (l.tail === 'long') stroke(ctx, [tailBase, [tailBase[0] - 7, tailBase[1] - 7 + wag], [tailBase[0] - 10, tailBase[1] - 2 + wag]], l.mane ?? shade(l.body, 0.85), 2.2);
  else if (l.tail === 'tuft') {
    stroke(ctx, [tailBase, [tailBase[0] - 3, tailBase[1] + 9 + wag * 0.5]], shade(l.body, 0.8), 1.8);
    ball(ctx, tailBase[0] - 3, tailBase[1] + 10 + wag * 0.5, 2.2, l.mane ?? '#3a3a3a', 0);
  } else if (l.tail === 'curl') stroke(ctx, [tailBase, [tailBase[0] - 4, tailBase[1] - 4], [tailBase[0] - 2, tailBase[1] - 7], [tailBase[0] - 5, tailBase[1] - 8]], shade(l.body, 0.85), 1.6);
  else if (l.tail === 'puff') ball(ctx, tailBase[0] - 2, tailBase[1] + 1, 3.4, '#ffffff', 0);
  else if (l.tail === 'short') ball(ctx, tailBase[0] - 1, tailBase[1] + 1, 2.2, shade(l.body, 0.9), 0);
  // body
  oval(ctx, 0, bodyY, hl, l.h / 2, l.body);
  if (l.belly) oval(ctx, 0, bodyY + l.h * 0.22, hl * 0.82, l.h * 0.26, l.belly);
  if (l.wool) {
    for (const [dx, dy] of [[-0.55, -0.15], [-0.2, -0.38], [0.2, -0.3], [0.5, -0.1], [-0.35, 0.18], [0.1, 0.12], [0.45, 0.2], [-0.62, 0.15]]) ball(ctx, dx * hl, bodyY + dy * l.h, l.h * 0.38, '#f6f4ef', 0.1);
  }
  if (l.spots) for (const [dx, dy, r] of [[-0.4, -0.15, 0.2], [0.05, 0.1, 0.24], [0.45, -0.2, 0.17], [-0.05, -0.3, 0.14]]) oval(ctx, dx * hl, bodyY + dy * l.h, r * hl * 0.8, r * l.h * 1.2, l.spots);
  if (l.stripes) for (let i = -3; i <= 3; i++) stroke(ctx, [[i * hl * 0.25, bodyY - l.h * 0.45], [i * hl * 0.22, bodyY + l.h * 0.4]], l.stripes, l.stripes === '#2a2a2a' ? 1.8 : 1.4);
  leg(-hl * 0.3, -1, 1);
  leg(hl * 0.75, 1, 1);
  // neck and head
  const nx = hl * 0.72;
  const hx = nx + l.neck * 0.28 + l.head * 0.7;
  const hy = bodyY - l.h * 0.15 - l.neck - (pose.sad ? -2 : 0);
  if (l.neck > 5) stroke(ctx, [[nx - 2, bodyY], [hx - l.head * 0.5, hy + l.head * 0.4]], l.body, Math.max(4, l.head * 0.8));
  if (l.mane) {
    for (let i = 0; i < 5; i++) {
      const f = i / 4;
      ball(ctx, nx - 2 + (hx - l.head * 0.6 - nx) * f - 1, bodyY - l.h * 0.35 - (bodyY - hy - l.h * 0.35) * f, l.mane === '#8a4f1c' ? l.head * 0.75 : 2.2, l.mane, 0);
    }
  }
  // ear (behind the head)
  const earY = hy - l.head * 0.7;
  if (l.ear === 'long') oval(ctx, hx - l.head * 0.3, earY - l.head * 0.8, l.head * 0.28, l.head * 1.0, shade(l.body, 0.92), -0.2);
  else if (l.ear === 'big') oval(ctx, hx - l.head * 0.65, hy - 1, l.head * 0.7, l.head * 0.95, shade(l.body, 0.88));
  else if (l.ear === 'floppy') oval(ctx, hx - l.head * 0.35, hy - l.head * 0.1, l.head * 0.32, l.head * 0.7, shade(l.body, 0.65), 0.2);
  else if (l.ear === 'point') poly(ctx, [[hx - l.head * 0.5, earY + 2], [hx - l.head * 0.1, earY + 2], [hx - l.head * 0.35, earY - l.head * 0.55]], shade(l.body, 0.9));
  else if (l.ear === 'round') ball(ctx, hx - l.head * 0.4, earY + 1, l.head * 0.32, shade(l.body, 0.85), 0);
  if (l.horn === 'cow') for (const s of [-1, 1]) stroke(ctx, [[hx - l.head * 0.2 + s * 2, earY + 1], [hx - l.head * 0.2 + s * 4, earY - 4]], '#f4ead0', 2);
  if (l.horn === 'goat') stroke(ctx, [[hx - l.head * 0.1, earY + 1], [hx - l.head * 0.5, earY - 6]], '#d9d0b8', 2);
  // head and snout
  oval(ctx, hx, hy, l.head, l.head * 0.82, l.body);
  if (l.spots && l.head > 8) oval(ctx, hx - l.head * 0.25, hy - l.head * 0.35, l.head * 0.3, l.head * 0.28, l.spots);
  if (l.wool) oval(ctx, hx, hy, l.head * 0.88, l.head * 0.72, '#5a4a3c');
  if (l.mane === '#8a4f1c') {
    ball(ctx, hx - l.head * 0.2, hy, l.head * 1.25, l.mane, 0);
    oval(ctx, hx + 1, hy + 1, l.head * 0.82, l.head * 0.72, l.body);
  }
  const sn = l.snout ?? shade(l.body, 0.92);
  oval(ctx, hx + l.head * 0.72, hy + l.head * 0.22, l.head * 0.52, l.head * 0.4, sn);
  if (l.horn === 'rhino') poly(ctx, [[hx + l.head * 0.7, hy - 1], [hx + l.head * 1.25, hy - 1], [hx + l.head * 1.0, hy - l.head * 0.95]], '#d9d4c4');
  if (l.trunk) {
    const sw = Math.sin(pose.t * 2) * 2;
    stroke(ctx, [[hx + l.head * 0.6, hy + 2], [hx + l.head * 0.95 + sw, hy + l.head * 0.9], [hx + l.head * 0.9 + sw, hy + l.head * 1.6]], l.body, 5);
    stroke(ctx, [[hx + l.head * 0.6, hy + 2], [hx + l.head * 0.95 + sw, hy + l.head * 0.9], [hx + l.head * 0.9 + sw, hy + l.head * 1.6]], shade(l.body, 1.1), 1.5);
  }
  if (l.tusks) stroke(ctx, [[hx + l.head * 0.5, hy + l.head * 0.5], [hx + l.head * 1.1, hy + l.head * 0.9]], '#f6f0dc', 2);
  if (l.beard) stroke(ctx, [[hx + l.head * 0.3, hy + l.head * 0.7], [hx + l.head * 0.2, hy + l.head * 1.35]], '#d9d0b8', 2);
  ball(ctx, hx + l.head * 0.3, hy - l.head * 0.15, Math.max(1.1, l.head * 0.14), '#1d1d1d', 0);
  if (l.snout === '#f2b3b3' || l.snout === '#ee8c9c') {
    ball(ctx, hx + l.head * 1.05, hy + l.head * 0.2, 0.9, '#8a4a50', 0);
  }
}

function bird(ctx: CanvasRenderingContext2D, l: Look, pose: Pose): void {
  const swing = pose.walking ? Math.sin(pose.t * 10) : 0;
  const bob = pose.walking ? Math.abs(Math.sin(pose.t * 10)) * 1.2 : 0;
  const peck = !pose.walking && Math.sin(pose.t * 1.3) > 0.9 ? 1 : 0;
  const bodyY = -(l.legs + l.h / 2) - bob;
  const hl = l.w / 2;
  if (l.legs > 0) {
    stroke(ctx, [[-1, bodyY + l.h * 0.3], [-2 + swing * 2, -1]], '#f2a52a', 1.6);
    stroke(ctx, [[3, bodyY + l.h * 0.3], [3 - swing * 2, -1]], '#f2a52a', 1.6);
  }
  // tail
  if (l.tail === 'fan') {
    for (const a of [-0.6, -0.2, 0.2]) stroke(ctx, [[-hl * 0.8, bodyY], [-hl * 1.3, bodyY - 5 + a * 8]], shade(l.body, 0.85), 2.4);
  } else ball(ctx, -hl * 0.95, bodyY - 1, 2.8, shade(l.body, 0.9), 0);
  oval(ctx, 0, bodyY, hl, l.h / 2, l.body);
  oval(ctx, -1, bodyY + 1, hl * 0.6, l.h * 0.3, shade(l.body, 0.9), -0.2);
  const hx = hl * 0.75 + (peck ? 4 : 0);
  const hy = bodyY - l.neck * (peck ? 0.1 : 0.8) - l.h * 0.2;
  stroke(ctx, [[hl * 0.4, bodyY - 1], [hx - 1, hy + 2]], l.body, Math.max(2.6, l.head * 0.6));
  if (l.comb) {
    ball(ctx, hx - 1, hy - l.head * 0.9, 2, l.comb, 0);
    ball(ctx, hx + 1, hy - l.head * 0.8, 1.8, l.comb, 0);
  }
  ball(ctx, hx, hy, l.head, l.body, 0.1);
  poly(ctx, [[hx + l.head * 0.8, hy - 1], [hx + l.head * 1.8, hy + 1], [hx + l.head * 0.8, hy + 2]], l.beak ?? '#f2a52a');
  if (l.wattle) ball(ctx, hx + l.head * 0.8, hy + l.head * 0.9, 1.8, '#e03a2e', 0);
  ball(ctx, hx + l.head * 0.2, hy - 0.8, 0.9, '#1d1d1d', 0);
}

function swan(ctx: CanvasRenderingContext2D, l: Look, pose: Pose): void {
  const hl = l.w / 2;
  const rock = Math.sin(pose.t * 1.5) * 0.6;
  poly(ctx, [[-hl, -4], [-hl * 1.25, -10], [-hl * 0.6, -8]], l.body);
  oval(ctx, 0, -5 + rock, hl, l.h / 2, l.body);
  stroke(ctx, [[hl * 0.6, -8], [hl * 0.95, -l.neck * 0.7 - 6], [hl * 0.65, -l.neck - 8], [hl * 0.95, -l.neck - 11]], l.body, 3.4);
  ball(ctx, hl * 0.95, -l.neck - 11, l.head, l.body, 0.1);
  poly(ctx, [[hl * 0.95 + l.head * 0.7, -l.neck - 12], [hl * 0.95 + l.head * 1.8, -l.neck - 10], [hl * 0.95 + l.head * 0.7, -l.neck - 9]], l.beak!);
  ball(ctx, hl * 0.95 + l.head * 0.2, -l.neck - 12, 0.9, '#1d1d1d', 0);
}

function peacock(ctx: CanvasRenderingContext2D, l: Look, pose: Pose): void {
  const hl = l.w / 2;
  const bodyY = -(l.legs + l.h / 2);
  const open = 0.5 + 0.5 * Math.sin(pose.t * 0.8);
  stroke(ctx, [[-1, bodyY + 3], [-2, -1]], '#8a7a5a', 1.5);
  stroke(ctx, [[3, bodyY + 3], [3, -1]], '#8a7a5a', 1.5);
  for (let i = 0; i < 9; i++) {
    const a = Math.PI + 0.35 + (i / 8) * (Math.PI - 0.7);
    const len = 20 + open * 6;
    const ex = -hl * 0.4 + Math.cos(a) * len;
    const ey = bodyY - 2 + Math.sin(a) * len * 0.9;
    stroke(ctx, [[-hl * 0.5, bodyY], [ex, ey]], '#2f9d6a', 1.4);
    oval(ctx, ex, ey, 2.8, 3.6, '#2f9d6a');
    ball(ctx, ex, ey, 1.5, '#2c7fc0', 0);
  }
  oval(ctx, 0, bodyY, hl, l.h / 2, l.body);
  stroke(ctx, [[hl * 0.5, bodyY - 2], [hl * 0.9, bodyY - l.neck]], l.body, 3.4);
  ball(ctx, hl * 0.95, bodyY - l.neck - 2, l.head, '#2c7fc0', 0.1);
  for (const dx of [-1.5, 0, 1.5]) ball(ctx, hl * 0.95 + dx, bodyY - l.neck - l.head - 4 + Math.abs(dx), 1.1, '#2f9d6a', 0);
  poly(ctx, [[hl * 0.95 + 3, bodyY - l.neck - 2], [hl * 0.95 + 8, bodyY - l.neck - 1], [hl * 0.95 + 3, bodyY - l.neck]], l.beak!);
}

function tortoise(ctx: CanvasRenderingContext2D, l: Look, pose: Pose): void {
  const hl = l.w / 2;
  const swing = pose.walking ? Math.sin(pose.t * 5) * 1.5 : 0;
  for (const dx of [-hl * 0.6, hl * 0.4]) oval(ctx, dx + swing, -1.5, 3, 2.2, '#9aa84a');
  ctx.fillStyle = shade(l.body, 0.8);
  ctx.beginPath();
  ctx.ellipse(0, -4, hl, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = l.body;
  ctx.beginPath();
  ctx.ellipse(0, -6, hl * 0.95, l.h * 0.7, 0, Math.PI, 0);
  ctx.fill();
  for (const [dx, dy] of [[-6, -9], [0, -11], [6, -9], [-3, -6], [3, -6]]) ball(ctx, dx, dy, 3, shade(l.body, 0.78), 0);
  stroke(ctx, [[hl * 0.8, -5], [hl * 1.05, -7]], '#9aa84a', 3.2);
  ball(ctx, hl * 1.15, -8, l.head * 0.8, '#9aa84a', 0.1);
  ball(ctx, hl * 1.25, -8.5, 0.8, '#1d1d1d', 0);
}

/** Draws an animal at the origin (its feet), facing right when `pose.dir` is 1. */
export function animal(ctx: CanvasRenderingContext2D, id: string, pose: Pose): void {
  const l = LOOKS[id];
  if (!l) return;
  ctx.save();
  ctx.scale(pose.dir, 1);
  (l.kind === 'bird' ? bird : l.kind === 'swan' ? swan : l.kind === 'peacock' ? peacock : l.kind === 'tortoise' ? tortoise : quad)(ctx, l, pose);
  ctx.restore();
}

/** How wide the shadow of an animal is. */
export const shadowOf = (id: string): number => (LOOKS[id] ? LOOKS[id].w * 0.55 : 8);

/** The bees' hive, with bees flying round it. */
export function hive(ctx: CanvasRenderingContext2D, tx: number, ty: number, t: number): void {
  const [x, y] = P(tx + 0.5, ty + 0.5);
  shadow(ctx, tx + 0.55, ty + 0.55, 11);
  stroke(ctx, [[x - 8, y], [x - 8, y - 6]], '#8a5a34', 3);
  stroke(ctx, [[x + 8, y], [x + 8, y - 6]], '#8a5a34', 3);
  for (const [dy, w] of [[-8, 13], [-15, 11], [-21, 8], [-26, 5]] as const) oval(ctx, x, y + dy, w, 5.5, '#f2b63c');
  oval(ctx, x, y - 10, 3, 3.5, '#5a3a1c');
  for (let i = 0; i < 3; i++) {
    const a = t * 2.2 + (i * Math.PI * 2) / 3;
    const bx = x + Math.cos(a) * (16 + i * 2);
    const by = y - 22 + Math.sin(a * 1.7) * 7;
    oval(ctx, bx, by, 2.4, 1.8, '#f6d24a');
    stroke(ctx, [[bx - 0.8, by - 1.5], [bx - 0.8, by + 1.5]], '#3a2a12', 0.9);
    oval(ctx, bx, by - 2.6, 1.8, 0.9, 'rgba(255,255,255,0.7)');
  }
}

// ----- people -----

const SKIN = ['#f2cfa0', '#d9a066', '#a8714a', '#7b4e2e', '#f6d9b8'];

export interface Hands {
  /** the tool in hand: a swing is shown while working */
  swing: number;
  carrying: boolean;
}

export function person(ctx: CanvasRenderingContext2D, job: string, id: number, pose: Pose, working: number): void {
  const w = WORKER.get(job as 'lumberjack')!;
  const skin = SKIN[id % SKIN.length];
  const swing = pose.walking ? Math.sin(pose.t * 10) : 0;
  const bob = pose.walking ? Math.abs(Math.sin(pose.t * 10)) * 1.2 : 0;
  ctx.save();
  ctx.scale(pose.dir, 1);
  const leg = (dx: number, phase: number) => stroke(ctx, [[dx, -10 - bob], [dx + swing * phase * 3.5, -1]], '#3c4a6b', 3.2);
  leg(-2, 1);
  leg(2, -1);
  oval(ctx, 0, -1, 7, 2.2, 'rgba(0,0,0,0)');
  // body
  poly(ctx, [[-5, -11 - bob], [5, -11 - bob], [4, -22 - bob], [-4, -22 - bob]], w.shirt);
  poly(ctx, [[4, -11 - bob], [5, -11 - bob], [4, -22 - bob], [3, -22 - bob]], 'rgba(0,0,0,0.15)');
  // arms and the tool
  const a = working > 0 ? Math.sin(working * Math.PI * 2) : swing * 0.4;
  const handX = 6 + a * 3;
  const handY = -16 - bob - a * 5;
  stroke(ctx, [[2, -20 - bob], [handX, handY]], skin, 2.6);
  stroke(ctx, [[-2, -20 - bob], [-5 - swing * 2, -14 - bob]], skin, 2.6);
  tool(ctx, job, handX, handY, a, working > 0);
  // head and hat
  ball(ctx, 0, -27 - bob, 5.2, skin, 0.12);
  ball(ctx, 2, -27.5 - bob, 0.8, '#1d1d1d', 0);
  if (job === 'lumberjack') {
    poly(ctx, [[-6, -29 - bob], [6, -29 - bob], [5, -34 - bob], [-5, -34 - bob]], '#c0392b');
    stroke(ctx, [[-6, -29 - bob], [7, -29 - bob]], '#8a2a20', 2);
  } else if (job === 'miner') {
    oval(ctx, 0, -31 - bob, 6, 4, w.hat);
    ball(ctx, 3, -32 - bob, 1.6, '#fff6a8', 0);
  } else if (job === 'herder') {
    oval(ctx, 0, -30 - bob, 9, 2.4, w.hat);
    oval(ctx, 0, -33 - bob, 5, 3.4, w.hat);
  } else {
    oval(ctx, 0, -31 - bob, 7.5, 3.2, w.hat);
    ball(ctx, 0, -33 - bob, 4, w.hat, 0);
    stroke(ctx, [[-4, -32 - bob], [4, -32 - bob]], '#c75b8a', 1.4);
  }
  ctx.restore();
}

function tool(ctx: CanvasRenderingContext2D, job: string, x: number, y: number, a: number, working: boolean): void {
  if (job === 'lumberjack') {
    stroke(ctx, [[x, y], [x + 5, y - 9 - (working ? a * 4 : 0)]], '#8a5a34', 1.8);
    poly(ctx, [[x + 3, y - 10], [x + 9, y - 10 - (working ? a * 4 : 0)], [x + 7, y - 5]], '#cfd6dc');
  } else if (job === 'miner') {
    stroke(ctx, [[x, y], [x + 4, y - 10]], '#8a5a34', 1.8);
    stroke(ctx, [[x - 2, y - 10], [x + 10, y - 9]], '#8c9aa6', 2.2);
  } else if (job === 'herder') {
    stroke(ctx, [[x, y + 3], [x + 2, y - 14]], '#8a5a34', 1.6);
    stroke(ctx, [[x + 2, y - 14], [x + 6, y - 15], [x + 6, y - 11]], '#8a5a34', 1.6);
  } else {
    oval(ctx, x + 2, y - 1, 3.6, 2.6, '#6fb0d8');
    stroke(ctx, [[x + 5, y - 3], [x + 9, y - 6]], '#6fb0d8', 1.4);
  }
}

/** What a worker brings: a small bundle shown on their back while they walk home with it (unused when nothing is carried). */
export function bundle(ctx: CanvasRenderingContext2D, kind: string): void {
  const img = sprite(kind);
  if (img) ctx.drawImage(img, -8, -36, 14, 14);
}
