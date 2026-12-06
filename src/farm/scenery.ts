// Drawing the land and everything that stands on it: grass, wild trees and
// rocks, crops, fruit trees, buildings and fences. Each function draws in
// picture coordinates (see iso.ts), and things are drawn from the back to
// the front by the caller.
import { CROP, GOOD, KIND, type Kind } from './catalogue';
import { hash, type NodeKind } from './land';
import type { Placed } from './logic';
import { growing, thirst } from './logic';
import { P, ball, box, colours, cylinder, gable, ground, oval, poly, pyramid, shade, shadow, stand, stroke } from './paint';

// ----- ground -----

const GRASS = ['#8fcf5a', '#86c850', '#97d462', '#8ccb57'];
const WILD = ['#7fb552', '#76ad4b', '#86bb58', '#7aaf4e'];

export function groundTile(ctx: CanvasRenderingContext2D, x: number, y: number, owned: boolean, seed: number): void {
  const r = hash(seed + 7, x, y);
  const list = owned ? GRASS : WILD;
  ground(ctx, x, y, 1, 1, list[Math.floor(r * list.length)]);
  // a few blades and flowers, the same every time
  if (r > 0.82) {
    const [px, py] = P(x + 0.3 + (r * 7) % 0.4, y + 0.3 + (r * 13) % 0.4);
    stroke(ctx, [[px, py], [px - 1.5, py - 4]], owned ? '#6fb046' : '#62a03d', 1.4);
    stroke(ctx, [[px + 3, py + 1], [px + 4, py - 3]], owned ? '#6fb046' : '#62a03d', 1.4);
  }
  if (owned && r < 0.05) {
    const [px, py] = P(x + 0.5, y + 0.5);
    ball(ctx, px, py - 2, 1.8, r < 0.025 ? '#fff6a8' : '#ffffff', 0);
  }
}

/** The edge around the land that belongs to the farm: a path of light soil. */
export function plotEdge(ctx: CanvasRenderingContext2D, px: number, py: number, size: number, sides: { n: boolean; e: boolean; s: boolean; w: boolean }): void {
  const x0 = px * size;
  const y0 = py * size;
  const line = (a: [number, number], b: [number, number]) => stroke(ctx, [a, b], '#cfae7a', 3);
  if (sides.n) line(P(x0, y0), P(x0 + size, y0));
  if (sides.e) line(P(x0 + size, y0), P(x0 + size, y0 + size));
  if (sides.s) line(P(x0, y0 + size), P(x0 + size, y0 + size));
  if (sides.w) line(P(x0, y0), P(x0, y0 + size));
}

// ----- wild things -----

function leafyTree(ctx: CanvasRenderingContext2D, x: number, y: number, h: number, scale: number, green = '#3f9b3b'): void {
  const [bx, by] = P(x + 0.5, y + 0.5);
  shadow(ctx, x + 0.55, y + 0.55, 15 * scale);
  poly(ctx, [[bx - 3 * scale, by], [bx + 3 * scale, by], [bx + 2 * scale, by - 16 * scale], [bx - 2 * scale, by - 16 * scale]], '#7b4e2b');
  ball(ctx, bx - 8 * scale, by - 22 * scale, 10 * scale, shade(green, 0.9));
  ball(ctx, bx + 8 * scale, by - 21 * scale, 10 * scale, shade(green, 0.85));
  ball(ctx, bx, by - 28 * scale - h, 13 * scale, green);
}

function pineTree(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number): void {
  const [bx, by] = P(x + 0.5, y + 0.5);
  shadow(ctx, x + 0.55, y + 0.55, 13 * scale);
  poly(ctx, [[bx - 2.5 * scale, by], [bx + 2.5 * scale, by], [bx + 2 * scale, by - 10 * scale], [bx - 2 * scale, by - 10 * scale]], '#6b4524');
  for (const [i, w] of [[0, 15], [1, 12], [2, 9]] as const) {
    const top = by - (14 + i * 11) * scale - 14 * scale;
    const bot = by - (6 + i * 11) * scale;
    poly(ctx, [[bx - w * scale, bot], [bx + w * scale, bot], [bx, top]], i % 2 ? '#2f7d3c' : '#2a6f37');
    poly(ctx, [[bx, bot], [bx + w * scale, bot], [bx, top]], 'rgba(0,0,0,0.12)');
  }
}

/** A wild tree, rock or clay pit; `left` is how much of it is left (1 untouched), `shake` a little wobble from a stroke. */
export function wild(ctx: CanvasRenderingContext2D, kind: NodeKind, x: number, y: number, seed: number, left: number, shake: number): void {
  const r = hash(seed + 3, x, y);
  const [cx, cy] = P(x + 0.5, y + 0.5);
  ctx.save();
  if (shake > 0) {
    ctx.translate(cx, cy);
    ctx.rotate(Math.sin(shake * 40) * 0.05 * shake);
    ctx.translate(-cx, -cy);
  }
  const s = 0.6 + 0.4 * left;
  if (kind === 'tree') {
    if (r < 0.1 * 0.5) pineTree(ctx, x, y, 0.95 * s);
    else if (hash(seed + 5, x, y) < 0.45) pineTree(ctx, x, y, 0.9 * s + r * 0.2);
    else leafyTree(ctx, x, y, 0, (0.85 + r * 3) * s, hash(seed + 9, x, y) < 0.3 ? '#4aa845' : '#3f9b3b');
  } else if (kind === 'rock') {
    shadow(ctx, x + 0.55, y + 0.55, 13 * s);
    poly(ctx, [[cx - 13 * s, cy], [cx - 9 * s, cy - 13 * s], [cx, cy - 18 * s], [cx + 10 * s, cy - 12 * s], [cx + 14 * s, cy]], '#a3a39a');
    poly(ctx, [[cx, cy - 18 * s], [cx + 10 * s, cy - 12 * s], [cx + 14 * s, cy], [cx + 2 * s, cy]], '#85857d');
    poly(ctx, [[cx - 9 * s, cy - 13 * s], [cx, cy - 18 * s], [cx - 2 * s, cy - 8 * s]], '#c3c3ba');
    poly(ctx, [[cx - 20 * s, cy + 1], [cx - 13 * s, cy - 6 * s], [cx - 8 * s, cy + 1]], '#94948b');
  } else {
    shadow(ctx, x + 0.55, y + 0.55, 14 * s, 6 * s);
    poly(ctx, [[cx - 15 * s, cy], [cx - 9 * s, cy - 9 * s], [cx + 9 * s, cy - 9 * s], [cx + 15 * s, cy]], '#b9602f');
    poly(ctx, [[cx - 9 * s, cy - 9 * s], [cx + 9 * s, cy - 9 * s], [cx + 6 * s, cy - 12 * s], [cx - 6 * s, cy - 12 * s]], '#d5804a');
    oval(ctx, cx - 4 * s, cy - 5 * s, 4 * s, 2 * s, '#9c4e25');
    oval(ctx, cx + 5 * s, cy - 3 * s, 3 * s, 1.5 * s, '#9c4e25');
  }
  ctx.restore();
}

// ----- fields and trees -----

interface Look {
  leaf: string;
  fruit: string;
  shape: 'leafy' | 'tall' | 'bush' | 'vine' | 'head' | 'bulb';
}

const LOOK: Record<string, Look> = {
  carrot: { leaf: '#4fae45', fruit: '#f28a1e', shape: 'bulb' },
  corn: { leaf: '#5db84a', fruit: '#f6d44a', shape: 'tall' },
  wheat: { leaf: '#9cc74f', fruit: '#e4bf55', shape: 'tall' },
  tomato: { leaf: '#3f9d3f', fruit: '#e5442f', shape: 'bush' },
  lettuce: { leaf: '#7ccc55', fruit: '#a6e06d', shape: 'leafy' },
  potato: { leaf: '#4a9a43', fruit: '#c9a063', shape: 'bush' },
  strawberry: { leaf: '#3d9a40', fruit: '#e63c55', shape: 'bush' },
  sunflower: { leaf: '#4c9f40', fruit: '#f6c523', shape: 'head' },
  onion: { leaf: '#5aa84a', fruit: '#f1e3c8', shape: 'bulb' },
  watermelon: { leaf: '#3c9a43', fruit: '#2f8a3f', shape: 'vine' },
  grapes: { leaf: '#4a9a3f', fruit: '#8a3fa8', shape: 'vine' },
  pineapple: { leaf: '#5aa046', fruit: '#f0b82a', shape: 'vine' },
};

function plant(ctx: CanvasRenderingContext2D, x: number, y: number, crop: string, g: number, ripe: boolean, sway: number): void {
  const look = LOOK[crop] ?? LOOK.carrot;
  const s = 0.35 + 0.65 * g;
  const sw = Math.sin(sway) * 1.2;
  ctx.save();
  ctx.translate(x, y);
  switch (look.shape) {
    case 'tall': {
      const hgt = 26 * s;
      for (const dx of [-3, 0, 3]) {
        stroke(ctx, [[dx, 0], [dx + sw, -hgt]], look.leaf, 1.8);
        if (ripe) oval(ctx, dx + sw, -hgt, 2, crop === 'corn' ? 4.5 : 3.5, look.fruit);
      }
      if (crop === 'corn') for (const dx of [-3, 3]) stroke(ctx, [[dx, -hgt * 0.5], [dx + (dx > 0 ? 5 : -5), -hgt * 0.8]], look.leaf, 1.4);
      break;
    }
    case 'head': {
      const hgt = 28 * s;
      stroke(ctx, [[0, 0], [sw, -hgt]], '#4c9f40', 2.2);
      stroke(ctx, [[0, -hgt * 0.4], [-6, -hgt * 0.55]], look.leaf, 2);
      if (ripe) {
        ball(ctx, sw, -hgt - 3, 6, '#f6c523', 0.1);
        ball(ctx, sw, -hgt - 3, 3, '#6b3f1a', 0);
      } else ball(ctx, sw, -hgt, 2.5 * s + 1, look.leaf, 0);
      break;
    }
    case 'bush': {
      ball(ctx, 0, -5 * s, 6 * s + 1, look.leaf);
      ball(ctx, -4 * s, -3 * s, 4 * s + 1, shade(look.leaf, 0.9));
      ball(ctx, 4 * s, -3 * s, 4 * s + 1, shade(look.leaf, 0.85));
      if (ripe) for (const [dx, dy] of [[-4, -6], [3, -8], [5, -2], [-1, -3]]) ball(ctx, dx, dy, 2.2, look.fruit, 0.3);
      break;
    }
    case 'vine': {
      ball(ctx, -4, -3, 5 * s + 1, look.leaf, 0.1);
      ball(ctx, 5, -2, 4 * s + 1, shade(look.leaf, 0.85), 0.1);
      if (ripe) {
        if (crop === 'watermelon') {
          oval(ctx, 0, -4, 7, 5, look.fruit);
          stroke(ctx, [[-4, -7], [-3, -1]], '#1f6b2e', 1.3);
          stroke(ctx, [[0, -9], [0, 1]], '#1f6b2e', 1.3);
          stroke(ctx, [[4, -7], [3, -1]], '#1f6b2e', 1.3);
        } else if (crop === 'grapes') {
          for (const [dx, dy] of [[-3, -9], [0, -9], [3, -9], [-1.5, -6], [1.5, -6], [0, -3]]) ball(ctx, dx, dy, 2.2, look.fruit, 0.3);
        } else {
          oval(ctx, 0, -6, 5, 7, look.fruit);
          for (const dx of [-4, -1.5, 1.5, 4]) stroke(ctx, [[0, -12], [dx, -19]], '#3f8c3a', 2);
        }
      }
      break;
    }
    case 'bulb': {
      for (const dx of [-3, 0, 3]) stroke(ctx, [[dx * 0.5, -2], [dx + sw, -9 * s - 4]], look.leaf, 1.8);
      if (ripe) oval(ctx, 0, -1, crop === 'onion' ? 3.5 : 2.4, crop === 'onion' ? 3.5 : 3.6, look.fruit);
      break;
    }
    default: {
      // leafy: a tuft
      for (const a of [-0.9, -0.3, 0.3, 0.9]) stroke(ctx, [[0, 0], [Math.sin(a) * 9 * s + sw, -9 * s * Math.cos(a) - 2]], ripe ? look.fruit : look.leaf, 3);
      if (ripe) ball(ctx, 0, -5, 5, look.fruit, 0.2);
    }
  }
  ctx.restore();
}

export function field(ctx: CanvasRenderingContext2D, item: Placed, t: number): void {
  ground(ctx, item.x, item.y, 1, 1, '#9a6a3c', '#7e5330');
  ground(ctx, item.x + 0.06, item.y + 0.06, 0.88, 0.88, '#a8774a');
  // furrows
  for (const f of [0.28, 0.5, 0.72]) stroke(ctx, [P(item.x + 0.1, item.y + f), P(item.x + 0.9, item.y + f)], '#85572f', 2);
  if (!item.crop) return;
  const need = CROP.get(item.crop)!.water;
  // a plant that has had its last water still has to finish growing before it looks ripe
  const left = thirst(item) === 0 && growing(item) ? 0.5 : thirst(item);
  const g = left === 0 ? 1 : Math.min(1, (item.stage ?? 0) / need);
  for (const [fx, fy] of [[0.25, 0.28], [0.5, 0.28], [0.75, 0.28], [0.25, 0.5], [0.5, 0.5], [0.75, 0.5], [0.25, 0.72], [0.5, 0.72], [0.75, 0.72]]) {
    const [px, py] = P(item.x + fx, item.y + fy);
    plant(ctx, px, py, item.crop, g, left === 0, t * 2 + fx * 5 + fy * 3);
  }
}

export function fruitTree(ctx: CanvasRenderingContext2D, item: Placed, k: Kind, t: number): void {
  const need = k.water ?? 3;
  // a plant that has had its last water still has to finish growing before it looks ripe
  const left = thirst(item) === 0 && growing(item) ? 0.5 : thirst(item);
  const g = left === 0 ? 1 : 0.55 + 0.45 * Math.min(1, (item.stage ?? 0) / need);
  const [bx, by] = P(item.x + 0.5, item.y + 0.5);
  const fruit = GOOD.get(k.fruit!)!;
  const col = LOOK[fruit.id]?.fruit ?? ({ apple: '#e03a2e', orange: '#f59a23', lemon: '#f5e03a', banana: '#f6d34a', mango: '#f4a23a', peach: '#f7a58a', cherries: '#c4162f', coconut: '#7b5a3a' } as Record<string, string>)[fruit.id] ?? '#e03a2e';
  shadow(ctx, item.x + 0.55, item.y + 0.55, 15 * g);
  if (k.id === 'bananatree' || k.id === 'coconuttree') {
    const sway = Math.sin(t * 1.3 + item.x) * 1.5;
    stroke(ctx, [[bx, by], [bx + 3, by - 14 * g], [bx + sway + 2, by - 30 * g]], '#8a6a3a', 4);
    for (const a of [-2.6, -2.0, -1.3, -0.5, 0.2, 0.9]) {
      const L = 20 * g;
      stroke(ctx, [[bx + sway + 2, by - 30 * g], [bx + sway + 2 + Math.cos(a) * L * 0.6, by - 30 * g + Math.sin(a) * L * 0.25 - 4], [bx + sway + 2 + Math.cos(a) * L, by - 30 * g + Math.sin(a) * L * 0.2 + 8]], '#4aa545', 3.2);
    }
    if (left === 0) for (const [dx, dy] of [[-3, 2], [2, 3], [5, 0]]) {
      if (k.id === 'coconuttree') ball(ctx, bx + sway + 2 + dx, by - 28 * g + dy, 3.4, col, 0.2);
      else oval(ctx, bx + sway + 2 + dx, by - 26 * g + dy, 2, 5, col, 0.4);
    }
    return;
  }
  poly(ctx, [[bx - 3, by], [bx + 3, by], [bx + 2, by - 16 * g], [bx - 2, by - 16 * g]], '#7b4e2b');
  const green = '#46a23f';
  ball(ctx, bx - 8 * g, by - 22 * g, 9 * g, shade(green, 0.9));
  ball(ctx, bx + 8 * g, by - 21 * g, 9 * g, shade(green, 0.85));
  ball(ctx, bx, by - 29 * g, 12 * g, green);
  if (left === 0) {
    const bob = Math.sin(t * 3 + item.x) * 0.6;
    for (const [dx, dy] of [[-9, -22], [8, -20], [-2, -32], [4, -26], [-6, -28], [10, -26]]) ball(ctx, bx + dx * g, by + dy * g + bob, 2.8, col, 0.3);
  } else if ((item.stage ?? 0) > 0) {
    for (const [dx, dy] of [[-8, -22], [6, -28]]) ball(ctx, bx + dx * g, by + dy * g, 1.6, '#ffffff', 0);
  }
}

// ----- fences -----

export function fence(ctx: CanvasRenderingContext2D, item: Placed, links: { e: boolean; s: boolean; w: boolean; n: boolean }, gate: boolean, open: boolean): void {
  const x = item.x + 0.5;
  const y = item.y + 0.5;
  const post = (px: number, py: number) => {
    const [a, b] = P(px, py);
    poly(ctx, [[a - 2, b], [a + 2, b], [a + 2, b - 14], [a - 2, b - 14]], '#c89a5f');
    poly(ctx, [[a + 2, b], [a + 2, b - 14], [a + 3, b - 13], [a + 3, b + 1]], '#9d7440');
    ball(ctx, a, b - 14.5, 2.2, '#d9ad72', 0);
  };
  const rails = (x2: number, y2: number, z0 = 0) => {
    for (const z of [5, 10]) stroke(ctx, [P(x, y, z + z0), P(x2, y2, z + z0)], '#b88a52', 2.2);
  };
  shadow(ctx, x + 0.1, y + 0.1, 6, 3, 0.18);
  // the pieces behind first
  if (links.n) rails(x, y - 0.5);
  if (links.w) rails(x - 0.5, y);
  post(x, y);
  if (links.e) rails(x + 0.5, y);
  if (links.s) rails(x, y + 0.5);
  if (!gate) return;
  // the gate: two posts and a hinged door (open leaves it standing ajar)
  const along = links.e || links.w ? 'x' : 'y';
  const dx = along === 'x' ? 0.5 : 0;
  const dy = along === 'y' ? 0.5 : 0;
  post(x - dx, y - dy);
  post(x + dx, y + dy);
  const lift = open ? 0 : 0;
  poly(ctx, [P(x - dx, y - dy, 3 + lift), P(x + dx, y + dy, 3 + lift), P(x + dx, y + dy, 13), P(x - dx, y - dy, 13)], '#d6a566', '#9d7440');
  stroke(ctx, [P(x - dx, y - dy, 3), P(x + dx, y + dy, 13)], '#9d7440', 1.6);
  stroke(ctx, [P(x - dx, y - dy, 13), P(x + dx, y + dy, 3)], '#9d7440', 1.6);
}

// ----- buildings -----

const RED = colours('#c75b3f');
const WOOD = colours('#c98a4a');
const ROOF_RED = colours('#b8432f');
const ROOF_BROWN = colours('#8a5a34');
const ROOF_STRAW = colours('#d9b24a');

function door(ctx: CanvasRenderingContext2D, x: number, y: number, _w: number, d: number, at: number, hgt: number, colour = '#6b4a2a'): void {
  // a door in the left (front) face, `at` tiles along it
  poly(ctx, [P(x + at, y + d, 0), P(x + at + 0.34, y + d, 0), P(x + at + 0.34, y + d, hgt), P(x + at, y + d, hgt)], colour);
}

function window2(ctx: CanvasRenderingContext2D, x: number, y: number, d: number, at: number, z: number): void {
  poly(ctx, [P(x + at, y + d, z), P(x + at + 0.26, y + d, z), P(x + at + 0.26, y + d, z + 9), P(x + at, y + d, z + 9)], '#a8dcf0', '#6b4a2a');
}

const DRAW: Record<string, (ctx: CanvasRenderingContext2D, it: Placed, k: Kind, t: number) => void> = {
  tent(ctx, it) {
    const { x, y } = it;
    shadow(ctx, x + 1, y + 1.1, 34, 17);
    pyramid(ctx, x + 0.1, y + 0.1, 1.8, 1.8, 0, 38, colours('#e8a64a'), 0.05);
    const [a, b] = P(x + 0.8, y + 1.9);
    poly(ctx, [[a, b], [a + 14, b - 2], [a + 6, b - 24]], '#5a3a1c');
  },
  hut(ctx, it) {
    const { x, y } = it;
    shadow(ctx, x + 1, y + 1.1, 36, 18);
    box(ctx, x + 0.1, y + 0.1, 1.8, 1.8, 18, colours('#c9a06a'));
    door(ctx, x + 0.1, y + 0.1, 1.8, 1.8, 0.7, 12);
    pyramid(ctx, x + 0.1, y + 0.1, 1.8, 1.8, 18, 22, ROOF_STRAW, 0.2);
  },
  house(ctx, it) {
    const { x, y } = it;
    shadow(ctx, x + 1, y + 1.1, 40, 20);
    box(ctx, x + 0.1, y + 0.1, 1.8, 1.8, 26, colours('#f0e2c0'));
    door(ctx, x + 0.1, y + 0.1, 1.8, 1.8, 0.35, 15, '#7a4a2a');
    window2(ctx, x + 0.1, y + 0.1, 1.8, 1.1, 8);
    gable(ctx, x + 0.1, y + 0.1, 1.8, 1.8, 26, 22, ROOF_RED, true, 0.18);
  },
  farmhouse(ctx, it) {
    const { x, y } = it;
    shadow(ctx, x + 1, y + 1.1, 44, 22);
    box(ctx, x + 0.05, y + 0.05, 1.9, 1.9, 32, colours('#f6efe0'));
    door(ctx, x + 0.05, y + 0.05, 1.9, 1.9, 0.3, 17, '#7a4a2a');
    window2(ctx, x + 0.05, y + 0.05, 1.9, 0.95, 12);
    window2(ctx, x + 0.05, y + 0.05, 1.9, 1.4, 12);
    gable(ctx, x + 0.05, y + 0.05, 1.9, 1.9, 32, 26, colours('#a8412f'), false, 0.2);
    box(ctx, x + 1.35, y + 0.35, 0.3, 0.3, 24, colours('#b8704c'), 38);
    box(ctx, x + 0.9, y + 1.85, 1.0, 0.18, 4, colours('#9d7440'));
  },
  castle(ctx, it, _k, t) {
    const { x, y } = it;
    shadow(ctx, x + 1, y + 1.1, 50, 25);
    box(ctx, x + 0.3, y + 0.3, 1.4, 1.4, 30, colours('#c8c8d2'));
    door(ctx, x + 0.3, y + 0.3, 1.4, 1.4, 0.5, 16, '#5a3a2a');
    for (const [tx, ty] of [[0.05, 0.05], [1.45, 0.05], [0.05, 1.45], [1.45, 1.45]]) {
      box(ctx, x + tx, y + ty, 0.5, 0.5, 42, colours('#b4b4c0'));
      pyramid(ctx, x + tx, y + ty, 0.5, 0.5, 42, 20, colours('#3b6fb6'), 0.06);
    }
    const [fx, fy] = P(x + 1, y + 1, 52);
    stroke(ctx, [[fx, fy], [fx, fy - 20]], '#5a3a1c', 1.6);
    const w = Math.sin(t * 4) * 2;
    poly(ctx, [[fx, fy - 20], [fx + 12, fy - 17 + w], [fx, fy - 12]], '#e5442f');
  },
  well(ctx, it) {
    const { x, y } = it;
    shadow(ctx, x + 0.5, y + 0.55, 18, 9);
    cylinder(ctx, x + 0.5, y + 0.55, 15, 12, '#bdb7aa');
    const [wx, wy] = P(x + 0.5, y + 0.55, 12);
    oval(ctx, wx, wy, 11, 5.5, '#4aa3d8');
    stroke(ctx, [P(x + 0.22, y + 0.5, 12), P(x + 0.22, y + 0.5, 34)], '#7b4e2b', 3);
    stroke(ctx, [P(x + 0.78, y + 0.6, 12), P(x + 0.78, y + 0.6, 34)], '#7b4e2b', 3);
    gable(ctx, x + 0.15, y + 0.3, 0.7, 0.5, 34, 11, ROOF_RED, false, 0.1);
  },
  scarecrow(ctx, it, _k, t) {
    const [bx, by] = P(it.x + 0.5, it.y + 0.5);
    const sw = Math.sin(t * 1.5 + it.x) * 1.5;
    shadow(ctx, it.x + 0.55, it.y + 0.55, 9);
    stroke(ctx, [[bx, by], [bx, by - 30]], '#8a5a34', 3);
    stroke(ctx, [[bx - 14, by - 22 + sw], [bx + 14, by - 22 - sw]], '#8a5a34', 3);
    poly(ctx, [[bx - 7, by - 24], [bx + 7, by - 24], [bx + 5, by - 10], [bx - 5, by - 10]], '#d9534f');
    ball(ctx, bx, by - 34, 6, '#f2d9a0', 0.1);
    poly(ctx, [[bx - 9, by - 36], [bx + 9, by - 36], [bx + 5, by - 46], [bx - 5, by - 46]], '#c98a1b');
    stroke(ctx, [[bx - 14, by - 22 + sw], [bx - 19, by - 17 + sw]], '#e2b84a', 2);
    stroke(ctx, [[bx + 14, by - 22 - sw], [bx + 19, by - 17 - sw]], '#e2b84a', 2);
  },
  tractor(ctx, it, _k, t) {
    const { x, y } = it;
    shadow(ctx, x + 0.5, y + 0.55, 20, 10);
    box(ctx, x + 0.15, y + 0.25, 0.6, 0.5, 11, colours('#cf3b2f'), 6);
    box(ctx, x + 0.5, y + 0.28, 0.3, 0.44, 11, colours('#e0e0e8'), 17);
    const wheel = (tx: number, ty: number, r: number) => {
      const [a, b] = P(tx, ty, r);
      ball(ctx, a, b, r, '#2b2b30', 0);
      ball(ctx, a, b, r * 0.45, '#e8b83a', 0);
      void t;
    };
    wheel(x + 0.75, y + 0.9, 9);
    wheel(x + 0.25, y + 0.9, 6);
  },
  truck(ctx, it) {
    const { x, y } = it;
    shadow(ctx, x + 0.5, y + 0.55, 20, 10);
    box(ctx, x + 0.1, y + 0.2, 0.8, 0.6, 9, colours('#3f7fc9'), 5);
    box(ctx, x + 0.1, y + 0.2, 0.34, 0.6, 9, colours('#4b8fdb'), 14);
    for (const [wx, wy] of [[0.2, 0.85], [0.8, 0.85]] as const) {
      const [a, b] = P(x + wx, y + wy, 5);
      ball(ctx, a, b, 5.5, '#2b2b30', 0);
    }
  },
  oven(ctx, it, _k, t) {
    const { x, y } = it;
    shadow(ctx, x + 0.5, y + 0.55, 20, 10);
    box(ctx, x + 0.12, y + 0.12, 0.76, 0.76, 14, colours('#c8743e'));
    const [cx, cy] = P(x + 0.5, y + 0.5, 14);
    oval(ctx, cx, cy, 13, 8, '#dd8a52');
    poly(ctx, [P(x + 0.35, y + 0.88, 2), P(x + 0.65, y + 0.88, 2), P(x + 0.65, y + 0.88, 9), P(x + 0.35, y + 0.88, 9)], '#2a1d12');
    const f = 1 + Math.sin(t * 9) * 0.15;
    const [fx, fy] = P(x + 0.5, y + 0.88, 2);
    poly(ctx, [[fx - 3, fy], [fx, fy - 6 * f], [fx + 3, fy]], '#f6a623');
  },
  barn(ctx, it) {
    const { x, y } = it;
    shadow(ctx, x + 1, y + 1.1, 44, 22);
    box(ctx, x + 0.08, y + 0.08, 1.84, 1.84, 28, RED);
    gable(ctx, x + 0.08, y + 0.08, 1.84, 1.84, 28, 22, colours('#8f2f24'), false, 0.16);
    poly(ctx, [P(x + 0.5, y + 1.92, 0), P(x + 1.4, y + 1.92, 0), P(x + 1.4, y + 1.92, 18), P(x + 0.5, y + 1.92, 18)], '#f2ead8');
    stroke(ctx, [P(x + 0.5, y + 1.92, 0), P(x + 1.4, y + 1.92, 18)], '#c75b3f', 2);
    stroke(ctx, [P(x + 0.5, y + 1.92, 18), P(x + 1.4, y + 1.92, 0)], '#c75b3f', 2);
  },
  silo(ctx, it) {
    const { x, y } = it;
    shadow(ctx, x + 0.5, y + 0.55, 17, 9);
    cylinder(ctx, x + 0.5, y + 0.55, 14, 54, '#c9ced6');
    const [a, b] = P(x + 0.5, y + 0.55, 54);
    poly(ctx, [[a - 14, b], [a + 14, b], [a, b - 14]], '#8a95a3');
    for (const z of [14, 28, 42]) stroke(ctx, [P(x + 0.18, y + 0.55, z), P(x + 0.82, y + 0.55, z)], 'rgba(0,0,0,0.12)', 1.5);
  },
  windpump(ctx, it, _k, t) {
    const [bx, by] = P(it.x + 0.5, it.y + 0.5);
    shadow(ctx, it.x + 0.5, it.y + 0.55, 12, 6);
    stroke(ctx, [[bx - 8, by], [bx, by - 46], [bx + 8, by]], '#8c97a3', 2.4);
    stroke(ctx, [[bx - 5, by - 16], [bx + 5, by - 16]], '#8c97a3', 1.6);
    stroke(ctx, [[bx - 3, by - 32], [bx + 3, by - 32]], '#8c97a3', 1.6);
    const hx = bx;
    const hy = by - 48;
    for (let i = 0; i < 8; i++) {
      const a = t * 3 + (i * Math.PI) / 4;
      stroke(ctx, [[hx, hy], [hx + Math.cos(a) * 15, hy + Math.sin(a) * 15 * 0.75]], i % 2 ? '#dbe4ee' : '#aab6c4', 3);
    }
    ball(ctx, hx, hy, 2.5, '#5a6670', 0);
  },
  dam(ctx, it, _k, t) {
    const { x, y } = it;
    ground(ctx, x, y, 2, 2, '#d8c79a');
    ground(ctx, x + 0.15, y + 0.15, 1.7, 1.7, '#58b6e4');
    const [cx, cy] = P(x + 1, y + 1);
    for (const [dx, dy, p] of [[-14, -2, 0], [8, 4, 2], [0, -8, 4]] as const) {
      const w = Math.sin(t * 2 + p) * 2;
      stroke(ctx, [[cx + dx - 6, cy + dy + w], [cx + dx + 6, cy + dy - w]], '#e6f6fd', 1.8);
    }
    for (const dx of [0.1, 0.3]) stroke(ctx, [P(x + 1.75 + dx, y + 0.2), P(x + 1.75 + dx, y + 0.2, 16)], '#4f9f46', 2);
  },
  storehouse(ctx, it) {
    const { x, y } = it;
    shadow(ctx, x + 1, y + 1.1, 38, 19);
    box(ctx, x + 0.1, y + 0.1, 1.8, 1.8, 20, WOOD);
    door(ctx, x + 0.1, y + 0.1, 1.8, 1.8, 0.7, 14, '#6b4a2a');
    gable(ctx, x + 0.1, y + 0.1, 1.8, 1.8, 20, 17, ROOF_BROWN, true, 0.15);
    for (const dx of [0.2, 1.4]) stroke(ctx, [P(x + 0.1 + dx, y + 1.9, 6), P(x + 0.1 + dx, y + 1.9, 16)], '#a8702f', 2);
  },
  warehouse(ctx, it) {
    const { x, y } = it;
    shadow(ctx, x + 1.5, y + 1.05, 52, 24);
    box(ctx, x + 0.08, y + 0.1, 2.84, 1.8, 24, colours('#aab4be'));
    gable(ctx, x + 0.08, y + 0.1, 2.84, 1.8, 24, 16, colours('#5f7d95'), true, 0.14);
    for (const at of [0.4, 1.6]) poly(ctx, [P(x + at, y + 1.9, 0), P(x + at + 0.9, y + 1.9, 0), P(x + at + 0.9, y + 1.9, 16), P(x + at, y + 1.9, 16)], '#6b7a86');
  },
  sawmill(ctx, it, _k, t) {
    const { x, y } = it;
    shadow(ctx, x + 1, y + 1.1, 40, 20);
    box(ctx, x + 0.1, y + 0.1, 1.3, 1.6, 18, colours('#b98b55'));
    gable(ctx, x + 0.1, y + 0.1, 1.3, 1.6, 18, 14, ROOF_BROWN, false, 0.12);
    // the saw and a pile of logs
    const [sx, sy] = P(x + 1.6, y + 1.5, 10);
    const a = t * 6;
    ball(ctx, sx, sy, 8, '#cfd6dc', 0);
    for (let i = 0; i < 8; i++) stroke(ctx, [[sx, sy], [sx + Math.cos(a + i * 0.785) * 8, sy + Math.sin(a + i * 0.785) * 8]], '#8c9aa6', 1.2);
    for (const [dx, dy, z] of [[1.55, 0.3, 0], [1.75, 0.45, 0], [1.65, 0.38, 7]] as const) {
      const [lx, ly] = P(x + dx, y + dy, z + 4);
      oval(ctx, lx, ly, 8, 4, '#c98a4a');
      oval(ctx, lx + 7, ly + 1, 2.5, 3.6, '#e6c08a');
    }
  },
  kiln(ctx, it, _k, t) {
    const { x, y } = it;
    shadow(ctx, x + 1, y + 1.1, 38, 19);
    box(ctx, x + 0.2, y + 0.2, 1.6, 1.6, 22, colours('#c1583c'));
    const [cx, cy] = P(x + 1, y + 1, 22);
    oval(ctx, cx, cy, 24, 12, '#d6704f');
    oval(ctx, cx, cy - 4, 13, 6.5, '#a8472f');
    poly(ctx, [P(x + 0.7, y + 1.8, 0), P(x + 1.3, y + 1.8, 0), P(x + 1.3, y + 1.8, 11), P(x + 0.7, y + 1.8, 11)], '#2a1d12');
    const f = 1 + Math.sin(t * 8) * 0.2;
    const [fx, fy] = P(x + 1, y + 1.8, 1);
    poly(ctx, [[fx - 4, fy], [fx, fy - 8 * f], [fx + 4, fy]], '#f6a623');
    for (let i = 0; i < 3; i++) {
      const p = (t * 0.6 + i / 3) % 1;
      ball(ctx, cx + Math.sin(p * 6 + i) * 4, cy - 10 - p * 30, 3 + p * 4, `rgba(220,220,220,${0.55 * (1 - p)})`, 0);
    }
  },
};

/** A bundle of decor and other things the picture set draws, standing up with a shadow. */
function sticker(ctx: CanvasRenderingContext2D, it: Placed, k: Kind, size: number): void {
  const [bx, by] = P(it.x + k.w / 2, it.y + k.h / 2);
  shadow(ctx, it.x + k.w / 2 + 0.05, it.y + k.h / 2 + 0.05, size * 0.28);
  stand(ctx, k.pic, bx, by + 3, size);
}

export function thing(ctx: CanvasRenderingContext2D, it: Placed, k: Kind, t: number): void {
  const fn = DRAW[k.id];
  if (fn) return fn(ctx, it, k, t);
  if (k.id === 'path') {
    ground(ctx, it.x + 0.04, it.y + 0.04, 0.92, 0.92, '#e2cfa0', '#cdb783');
    for (const [dx, dy] of [[0.3, 0.3], [0.65, 0.35], [0.45, 0.65]]) {
      const [a, b] = P(it.x + dx, it.y + dy);
      oval(ctx, a, b, 4.5, 2.2, '#c9c2b6');
    }
    return;
  }
  if (k.id === 'tree' || k.id === 'pine' || k.id === 'palm') {
    if (k.id === 'pine') return pineTree(ctx, it.x, it.y, 0.95);
    if (k.id === 'tree') return leafyTree(ctx, it.x, it.y, 0, 1);
  }
  if (k.id === 'rock') return wild(ctx, 'rock', it.x, it.y, 1, 1, 0);
  const small = k.price <= 5 && k.cat === 'fun';
  sticker(ctx, it, k, small ? 26 : k.w > 1 ? 66 : 46);
}

export const kindOf = (id: string): Kind => KIND.get(id)!;
