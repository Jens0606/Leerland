// Small drawing tools for the farm picture: colours, shaded blocks and roofs,
// and pictures (of the picture set, or the farm's own) kept ready to draw.
import { BASE } from '../platform';
import { art } from './art';
import { TH, TW, toIso } from './iso';

// ----- colours -----

const rgbCache = new Map<string, [number, number, number]>();

function rgb(hex: string): [number, number, number] {
  let c = rgbCache.get(hex);
  if (!c) {
    const n = parseInt(hex.slice(1), 16);
    c = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    rgbCache.set(hex, c);
  }
  return c;
}

/** A colour made darker (f < 1) or lighter (f > 1). */
export function shade(hex: string, f: number): string {
  const [r, g, b] = rgb(hex);
  const m = (v: number) => Math.max(0, Math.min(255, Math.round(f <= 1 ? v * f : v + (255 - v) * (f - 1))));
  return `rgb(${m(r)},${m(g)},${m(b)})`;
}

export function mix(a: string, b: string, t: number): string {
  const [r1, g1, b1] = rgb(a);
  const [r2, g2, b2] = rgb(b);
  return `rgb(${Math.round(r1 + (r2 - r1) * t)},${Math.round(g1 + (g2 - g1) * t)},${Math.round(b1 + (b2 - b1) * t)})`;
}

// ----- shapes (the context is already in picture coordinates) -----

type Pt = [number, number];

export function poly(ctx: CanvasRenderingContext2D, pts: Pt[], fill: string, stroke?: string): void {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

/** A point of the picture for a tile position, `z` pixels up. */
export function P(tx: number, ty: number, z = 0): Pt {
  const p = toIso(tx, ty);
  return [p.x, p.y - z];
}

/** The diamond of a block of tiles on the ground. */
export function ground(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, d: number, fill: string, stroke?: string): void {
  poly(ctx, [P(x, y), P(x + w, y), P(x + w, y + d), P(x, y + d)], fill, stroke);
}

/** A soft shadow under something standing at a tile position. */
export function shadow(ctx: CanvasRenderingContext2D, tx: number, ty: number, rx: number, ry = rx / 2, alpha = 0.22): void {
  const [x, y] = P(tx, ty);
  ctx.fillStyle = `rgba(20,30,10,${alpha})`;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

export interface Colours {
  top: string;
  left: string;
  right: string;
}

export const colours = (base: string): Colours => ({ top: shade(base, 1.18), left: base, right: shade(base, 0.78) });

/** A block standing on the ground at tile (x, y), w by d tiles, `z` pixels high. Starts `lift` pixels above the ground. */
export function box(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, d: number, z: number, c: Colours, lift = 0): void {
  poly(ctx, [P(x, y + d, lift), P(x + w, y + d, lift), P(x + w, y + d, lift + z), P(x, y + d, lift + z)], c.left);
  poly(ctx, [P(x + w, y, lift), P(x + w, y + d, lift), P(x + w, y + d, lift + z), P(x + w, y, lift + z)], c.right);
  poly(ctx, [P(x, y, lift + z), P(x + w, y, lift + z), P(x + w, y + d, lift + z), P(x, y + d, lift + z)], c.top);
}

/** A roof with its ridge along the x direction (`alongX`) or the y direction, on top of a block. */
export function gable(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, d: number, base: number, rise: number, c: Colours, alongX = true, over = 0.12): void {
  if (alongX) {
    const ym = y + d / 2;
    const a = P(x - over, ym, base + rise);
    const b = P(x + w + over, ym, base + rise);
    poly(ctx, [P(x - over, y + d + over, base), P(x + w + over, y + d + over, base), b, a], c.left);
    poly(ctx, [P(x + w + over, y - over, base), P(x + w + over, y + d + over, base), b], c.right);
  } else {
    const xm = x + w / 2;
    const a = P(xm, y - over, base + rise);
    const b = P(xm, y + d + over, base + rise);
    poly(ctx, [P(x + w + over, y - over, base), P(x + w + over, y + d + over, base), b, a], c.right);
    poly(ctx, [P(x - over, y + d + over, base), P(x + w + over, y + d + over, base), b], c.left);
  }
}

/** A roof that rises to a point over the middle of a block. */
export function pyramid(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, d: number, base: number, rise: number, c: Colours, over = 0.1): void {
  const tip = P(x + w / 2, y + d / 2, base + rise);
  poly(ctx, [P(x - over, y + d + over, base), P(x + w + over, y + d + over, base), tip], c.left);
  poly(ctx, [P(x + w + over, y - over, base), P(x + w + over, y + d + over, base), tip], c.right);
}

/** An upright cylinder (a silo, a barrel) standing at a tile position. */
export function cylinder(ctx: CanvasRenderingContext2D, tx: number, ty: number, r: number, z: number, base: string, lift = 0): void {
  const [x, y] = P(tx, ty, lift);
  const g = ctx.createLinearGradient(x - r, 0, x + r, 0);
  g.addColorStop(0, shade(base, 1.12));
  g.addColorStop(0.55, base);
  g.addColorStop(1, shade(base, 0.72));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x - r, y);
  ctx.lineTo(x - r, y - z);
  ctx.ellipse(x, y - z, r, r / 2, 0, Math.PI, 0, true);
  ctx.lineTo(x + r, y);
  ctx.ellipse(x, y, r, r / 2, 0, 0, Math.PI);
  ctx.fill();
  ctx.fillStyle = shade(base, 1.2);
  ctx.beginPath();
  ctx.ellipse(x, y - z, r, r / 2, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function ball(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, fill: string, light = 0.18): void {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  if (light) {
    ctx.fillStyle = `rgba(255,255,255,${light})`;
    ctx.beginPath();
    ctx.arc(x - r * 0.3, y - r * 0.35, r * 0.55, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function oval(ctx: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, fill: string, rot = 0): void {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fill();
}

export function stroke(ctx: CanvasRenderingContext2D, pts: Pt[], colour: string, width: number): void {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.stroke();
}

// ----- pictures -----

const images = new Map<string, HTMLImageElement | null>();
let onLoad: (() => void) | null = null;

/** Called whenever a picture has finished loading (so the farm can be drawn again). */
export function whenPictureLoads(fn: () => void): void {
  onLoad = fn;
}

/** A picture of the picture set, or one of the farm's own drawings ("art:name"); null while it loads. */
export function sprite(name: string): HTMLImageElement | null {
  const got = images.get(name);
  if (got !== undefined) return got?.complete && got.naturalWidth ? got : null;
  const img = new Image();
  images.set(name, img);
  img.onload = () => onLoad?.();
  img.onerror = () => images.set(name, null);
  if (name.startsWith('art:')) {
    const svg = art(name.slice(4));
    svg.setAttribute('width', '100');
    svg.setAttribute('height', '100');
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(svg))}`;
  } else {
    img.src = `${BASE}pics/${name}.svg`;
  }
  return null;
}

/** A picture drawn standing up, its feet at (x, y). */
export function stand(ctx: CanvasRenderingContext2D, name: string, x: number, y: number, size: number): void {
  const img = sprite(name);
  if (!img) return;
  ctx.drawImage(img, x - size / 2, y - size, size, size);
}

export const TILE = { w: TW, h: TH };
