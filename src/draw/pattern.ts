// Tools for the detailed pictures: patterns that fill a shape (scales, feathers, fur,
// bricks, waves ...) and rings for mandalas. A pattern is one piece made of many small
// lines, clipped to the outline of the shape it fills, so that it never goes outside.
//
// All numbers are on the square of 200 × 200 that the detailed pictures use. A box
// (x, y, w, h) only says how far the pattern is made; the clip says where it can be seen.
import type { Piece } from './lessons';

const f = (n: number): string => String(Math.round(n * 10) / 10);
const rad = (deg: number): number => (deg * Math.PI) / 180;

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** The outline of an ellipse, as a path (for a clip). */
export const ellipsePath = (cx: number, cy: number, rx: number, ry: number): string =>
  `M${f(cx - rx)} ${f(cy)} A${f(rx)} ${f(ry)} 0 1 0 ${f(cx + rx)} ${f(cy)} A${f(rx)} ${f(ry)} 0 1 0 ${f(cx - rx)} ${f(cy)}Z`;

/** Rows of scales: each one a little arch, the rows offset like roof tiles. */
export function scales(clip: string, b: Box, r = 7, w = 0.8): Piece {
  const parts: string[] = [];
  const rowH = r * 0.9;
  for (let j = 0, y = b.y; y < b.y + b.h + r; j++, y += rowH) {
    const off = j % 2 ? r : 0;
    for (let x = b.x - r + off; x < b.x + b.w + r; x += r * 2) parts.push(`M${f(x)} ${f(y)} A${f(r)} ${f(r)} 0 0 0 ${f(x + r * 2)} ${f(y)}`);
  }
  return { d: parts.join(' '), clip, w };
}

/** Rows of feathers: a rounded tip and a quill, rows offset. */
export function feathers(clip: string, b: Box, size = 14, w = 0.8): Piece {
  const parts: string[] = [];
  const rowH = size * 0.85;
  for (let j = 0, y = b.y; y < b.y + b.h + size; j++, y += rowH) {
    const off = j % 2 ? size / 2 : 0;
    for (let x = b.x - size + off; x < b.x + b.w + size; x += size) {
      parts.push(`M${f(x - size / 2)} ${f(y)} Q${f(x - size / 2)} ${f(y + size * 0.9)} ${f(x)} ${f(y + size * 0.95)} Q${f(x + size / 2)} ${f(y + size * 0.9)} ${f(x + size / 2)} ${f(y)}`);
      parts.push(`M${f(x)} ${f(y + size * 0.2)} V${f(y + size * 0.7)}`);
    }
  }
  return { d: parts.join(' '), clip, w };
}

/** Parallel lines at an angle (0 = across, 90 = up and down). */
export function hatch(clip: string, b: Box, angle = 45, gap = 5, w = 0.55): Piece {
  const parts: string[] = [];
  const cx = b.x + b.w / 2;
  const cy = b.y + b.h / 2;
  const reach = Math.hypot(b.w, b.h) / 2 + gap;
  const dx = Math.cos(rad(angle));
  const dy = Math.sin(rad(angle));
  for (let k = -reach; k <= reach; k += gap) {
    const ox = cx - dy * k;
    const oy = cy + dx * k;
    parts.push(`M${f(ox - dx * reach)} ${f(oy - dy * reach)} L${f(ox + dx * reach)} ${f(oy + dy * reach)}`);
  }
  return { d: parts.join(' '), clip, w };
}

/** Two sets of lines that cross. */
export function crosshatch(clip: string, b: Box, gap = 6, w = 0.5): Piece[] {
  return [hatch(clip, b, 45, gap, w), hatch(clip, b, -45, gap, w)];
}

/** Short curved strokes like fur or grass, in rows, all leaning the same way. */
export function fur(clip: string, b: Box, size = 7, lean = 25, w = 0.7): Piece {
  const parts: string[] = [];
  const dx = Math.sin(rad(lean)) * size;
  const dy = Math.cos(rad(lean)) * size;
  for (let j = 0, y = b.y; y < b.y + b.h + size; j++, y += size * 0.8) {
    for (let x = b.x + (j % 2 ? size * 0.45 : 0); x < b.x + b.w + size; x += size * 0.9) {
      parts.push(`M${f(x)} ${f(y)} Q${f(x + dx * 0.2)} ${f(y + dy * 0.6)} ${f(x + dx)} ${f(y + dy)}`);
    }
  }
  return { d: parts.join(' '), clip, w };
}

/** Rows of little round spots (filled). */
export function dots(clip: string, b: Box, gap = 8, r = 1.3): Piece {
  const parts: string[] = [];
  for (let j = 0, y = b.y; y < b.y + b.h + gap; j++, y += gap * 0.87) {
    for (let x = b.x + (j % 2 ? gap / 2 : 0); x < b.x + b.w + gap; x += gap) parts.push(`M${f(x - r)} ${f(y)} A${r} ${r} 0 1 0 ${f(x + r)} ${f(y)} A${r} ${r} 0 1 0 ${f(x - r)} ${f(y)}Z`);
  }
  return { d: parts.join(' '), clip, dot: true };
}

/** Bricks or stones in courses. */
export function bricks(clip: string, b: Box, bw = 16, bh = 8, w = 0.7): Piece {
  const parts: string[] = [];
  for (let j = 0, y = b.y; y < b.y + b.h + bh; j++, y += bh) {
    parts.push(`M${f(b.x - bw)} ${f(y)} H${f(b.x + b.w + bw)}`);
    for (let x = b.x - bw + (j % 2 ? bw / 2 : 0); x < b.x + b.w + bw; x += bw) parts.push(`M${f(x)} ${f(y)} V${f(y + bh)}`);
  }
  return { d: parts.join(' '), clip, w };
}

/** Roof tiles: rows of rounded tiles. */
export function shingles(clip: string, b: Box, tw = 12, th = 9, w = 0.8): Piece {
  const parts: string[] = [];
  for (let j = 0, y = b.y; y < b.y + b.h + th; j++, y += th) {
    for (let x = b.x - tw + (j % 2 ? tw / 2 : 0); x < b.x + b.w + tw; x += tw) parts.push(`M${f(x)} ${f(y)} V${f(y + th * 0.55)} Q${f(x + tw / 2)} ${f(y + th * 1.3)} ${f(x + tw)} ${f(y + th * 0.55)} V${f(y)}`);
  }
  return { d: parts.join(' '), clip, w };
}

/** Squares or diamonds side by side (tiles, a chequered floor, a window grid). */
export function grid(clip: string, b: Box, gap = 10, w = 0.7, angle = 0): Piece {
  const a = hatch(clip, b, angle, gap, w);
  const c = hatch(clip, b, angle + 90, gap, w);
  return { d: `${a.d} ${c.d}`, clip, w };
}

/** Wavy lines going across (water, hair, a sea). */
export function waves(clip: string, b: Box, gap = 8, wave = 6, w = 0.7): Piece {
  const parts: string[] = [];
  for (let y = b.y; y < b.y + b.h + gap; y += gap) {
    let d = `M${f(b.x - wave)} ${f(y)}`;
    for (let x = b.x - wave; x < b.x + b.w + wave * 2; x += wave * 2) d += ` q${f(wave / 2)} ${f(-wave / 2)} ${f(wave)} 0 t${f(wave)} 0`;
    parts.push(d);
  }
  return { d: parts.join(' '), clip, w };
}

/** Stripes (a zebra, a tiger): bands that follow the angle, with a little bend. */
export function stripes(clip: string, b: Box, gap = 14, angle = 80, bend = 4, width = 3): Piece {
  const parts: string[] = [];
  const cx = b.x + b.w / 2;
  const cy = b.y + b.h / 2;
  const reach = Math.hypot(b.w, b.h) / 2 + gap;
  const dx = Math.cos(rad(angle));
  const dy = Math.sin(rad(angle));
  for (let k = -reach; k <= reach; k += gap) {
    const ox = cx - dy * k;
    const oy = cy + dx * k;
    const ax = ox - dx * reach;
    const ay = oy - dy * reach;
    const bx = ox + dx * reach;
    const by = oy + dy * reach;
    const nx = -dy * bend;
    const ny = dx * bend;
    parts.push(`M${f(ax)} ${f(ay)} Q${f(ox + nx - dy * width)} ${f(oy + ny + dx * width)} ${f(bx)} ${f(by)} Q${f(ox + nx + dy * width)} ${f(oy + ny - dx * width)} ${f(ax)} ${f(ay)}Z`);
  }
  return { d: parts.join(' '), clip, w: 0.9 };
}

/** Small leaves in rows (a hedge, a bush, a crown of a tree). */
export function leaves(clip: string, b: Box, size = 10, w = 0.7): Piece {
  const parts: string[] = [];
  for (let j = 0, y = b.y; y < b.y + b.h + size; j++, y += size * 0.8) {
    for (let x = b.x + (j % 2 ? size * 0.6 : 0); x < b.x + b.w + size; x += size * 1.2) {
      parts.push(`M${f(x)} ${f(y)} Q${f(x + size * 0.45)} ${f(y - size * 0.25)} ${f(x + size * 0.9)} ${f(y + size * 0.3)} Q${f(x + size * 0.45)} ${f(y + size * 0.7)} ${f(x)} ${f(y)}Z M${f(x)} ${f(y)} L${f(x + size * 0.8)} ${f(y + size * 0.3)}`);
    }
  }
  return { d: parts.join(' '), clip, w };
}

// ---------- rings, for mandalas ----------

const polar = (cx: number, cy: number, r: number, deg: number): string => `${f(cx + r * Math.cos(rad(deg)))} ${f(cy + r * Math.sin(rad(deg)))}`;

/** A circle. */
export const ring = (cx: number, cy: number, r: number): Piece => ({ d: ellipsePath(cx, cy, r, r) });

/** n petals around a centre, from radius r0 to r1 (pointed, with a line down the middle when mid). */
export function petals(cx: number, cy: number, r0: number, r1: number, n: number, spread = 0.5, mid = false, start = -90): Piece {
  const parts: string[] = [];
  const half = (180 / n) * spread * 2;
  for (let k = 0; k < n; k++) {
    const a = start + (360 / n) * k;
    const rm = (r0 + r1) / 2;
    parts.push(`M${polar(cx, cy, r0, a)} Q${polar(cx, cy, rm * 1.05, a - half)} ${polar(cx, cy, r1, a)} Q${polar(cx, cy, rm * 1.05, a + half)} ${polar(cx, cy, r0, a)}Z`);
    if (mid) parts.push(`M${polar(cx, cy, r0 + (r1 - r0) * 0.12, a)} L${polar(cx, cy, r1 - (r1 - r0) * 0.15, a)}`);
  }
  return { d: parts.join(' ') };
}

/** n round-tipped scallops (half circles) on a ring of radius r. */
export function scallops(cx: number, cy: number, r: number, n: number, size: number, start = -90): Piece {
  const parts: string[] = [];
  for (let k = 0; k < n; k++) {
    const a = start + (360 / n) * k;
    const a2 = a + 360 / n;
    parts.push(`M${polar(cx, cy, r, a)} A${f(size)} ${f(size)} 0 0 1 ${polar(cx, cy, r, a2)}`);
  }
  return { d: parts.join(' ') };
}

/** A star or a gear: n points going between two radii. */
export function starRing(cx: number, cy: number, r0: number, r1: number, n: number, start = -90): Piece {
  const pts: string[] = [];
  for (let k = 0; k < n * 2; k++) pts.push(polar(cx, cy, k % 2 ? r0 : r1, start + (180 / n) * k));
  return { d: `M${pts.join(' L')}Z` };
}

/** n little circles around a ring. */
export function dotRing(cx: number, cy: number, r: number, n: number, dr: number, start = -90): Piece {
  const parts: string[] = [];
  for (let k = 0; k < n; k++) {
    const a = start + (360 / n) * k;
    const x = cx + r * Math.cos(rad(a));
    const y = cy + r * Math.sin(rad(a));
    parts.push(`M${f(x - dr)} ${f(y)} A${f(dr)} ${f(dr)} 0 1 0 ${f(x + dr)} ${f(y)} A${f(dr)} ${f(dr)} 0 1 0 ${f(x - dr)} ${f(y)}Z`);
  }
  return { d: parts.join(' ') };
}

/** n spokes from radius r0 to r1. */
export function spokes(cx: number, cy: number, r0: number, r1: number, n: number, start = -90): Piece {
  const parts: string[] = [];
  for (let k = 0; k < n; k++) {
    const a = start + (360 / n) * k;
    parts.push(`M${polar(cx, cy, r0, a)} L${polar(cx, cy, r1, a)}`);
  }
  return { d: parts.join(' '), w: 0.8 };
}

/** n teardrops around a ring, each pointing outward. */
export function drops(cx: number, cy: number, r0: number, r1: number, n: number, start = -90): Piece {
  const parts: string[] = [];
  const half = (180 / n) * 0.7;
  for (let k = 0; k < n; k++) {
    const a = start + (360 / n) * k;
    const rm = (r0 + r1) / 2 + (r1 - r0) * 0.2;
    parts.push(`M${polar(cx, cy, r1, a)} Q${polar(cx, cy, rm, a - half)} ${polar(cx, cy, r0, a)} Q${polar(cx, cy, rm, a + half)} ${polar(cx, cy, r1, a)}Z`);
  }
  return { d: parts.join(' ') };
}

/** n circles of radius rr whose centres lie on a ring of radius r (they overlap like a flower). */
export function circleRing(cx: number, cy: number, r: number, n: number, rr: number, start = -90): Piece {
  const parts: string[] = [];
  for (let k = 0; k < n; k++) {
    const a = start + (360 / n) * k;
    parts.push(ellipsePath(cx + r * Math.cos(rad(a)), cy + r * Math.sin(rad(a)), rr, rr));
  }
  return { d: parts.join(' ') };
}
