// Recolouring a finished animal picture for a rare colour (batch 7b). `recolourPixel` is the pure maths (tested); `tintCtx` and `tintedCopy` apply it
// to a canvas once (the pictures of an animal are cached, so this is done once per picture, not every frame). `variantIds` tells the picture code which
// animal (by number) wears which palette: the screen fills it from the zoo.
import { variantById, type Recolour } from './b7b-variants';

/** Animal number to the palette it wears (only animals in a rare colour are in it). */
export const variantIds = new Map<number, { sp: string; v: string; op: Recolour; key: string }>();

export function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b);
  const mn = Math.min(r, g, b);
  const l = (mx + mn) / 2;
  if (mx === mn) return [0, 0, l];
  const d = mx - mn;
  const s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
  const h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h * 60, s, l];
}
function hue2(p: number, q: number, t: number): number {
  if (t < 0) t += 1;
  if (t > 1) t -= 1;
  if (t < 1 / 6) return p + (q - p) * 6 * t;
  if (t < 1 / 2) return q;
  if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
  return p;
}
export function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  h = (((h % 360) + 360) % 360) / 360;
  if (s <= 0) { const v = Math.round(l * 255); return [v, v, v]; }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return [Math.round(hue2(p, q, h + 1 / 3) * 255), Math.round(hue2(p, q, h) * 255), Math.round(hue2(p, q, h - 1 / 3) * 255)];
}
const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));
const smoothstep = (a: number, b: number, x: number): number => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };

/** One pixel in the new palette. */
export function recolourPixel(r: number, g: number, b: number, op: Recolour): [number, number, number] {
  let [h, s, l] = rgbToHsl(r, g, b);
  if (op.tint && s < 0.2) {
    const t = op.tint;
    h = t.h;
    if (l < 0.5) { s = t.s * (0.5 + l); l = clamp01(l + t.dl * (1 - l / 0.5)); } else { s = t.ls * smoothstep(0.5, 0.95, l); }
  } else {
    h += op.dh ?? 0;
    s *= op.sm ?? 1;
    l = l * (op.lm ?? 1) + (op.dl ?? 0) * (1 - Math.abs(2 * l - 1));
  }
  if (op.white) {
    const p = op.white;
    s *= 1 - 0.92 * p;
    l = l + (1 - l) * 0.9 * p * smoothstep(0.14, 0.5, l);
  }
  return hslToRgb(h, clamp01(s), clamp01(l));
}

/** Recolours every pixel of a canvas that is already drawn (alpha is kept). */
export function tintCtx(g: CanvasRenderingContext2D, op: Recolour): void {
  const w = g.canvas.width;
  const h = g.canvas.height;
  if (!w || !h) return;
  let img: ImageData;
  try { img = g.getImageData(0, 0, w, h); } catch { return; }
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    if (d[i + 3] === 0) continue;
    const [r, gg, b] = recolourPixel(d[i], d[i + 1], d[i + 2], op);
    d[i] = r; d[i + 1] = gg; d[i + 2] = b;
  }
  g.putImageData(img, 0, 0);
}

const copies = new WeakMap<HTMLCanvasElement, Map<string, HTMLCanvasElement>>();
/** A recoloured copy of a picture (kept with the picture: the same canvas and palette give the same copy). */
export function tintedCopy(c: HTMLCanvasElement, key: string, op: Recolour): HTMLCanvasElement {
  let m = copies.get(c);
  if (!m) copies.set(c, (m = new Map()));
  const hit = m.get(key);
  if (hit) return hit;
  const out = document.createElement('canvas');
  out.width = c.width;
  out.height = c.height;
  const g = out.getContext('2d', { willReadFrequently: true });
  if (!g) return c;
  g.drawImage(c, 0, 0);
  tintCtx(g, op);
  m.set(key, out);
  return out;
}

/** Tells the picture code which animals wear a rare colour (called with the zoo's animals; cheap). */
export function registerVariants(list: ReadonlyArray<{ id: number; sp: string; v: string }>): void {
  const seen = new Set<number>();
  for (const a of list) {
    if (!a.v) continue;
    const v = variantById(a.sp, a.v);
    if (!v) continue;
    seen.add(a.id);
    const old = variantIds.get(a.id);
    if (!old || old.v !== a.v || old.sp !== a.sp) variantIds.set(a.id, { sp: a.sp, v: a.v, op: v.op, key: `${a.sp}~${a.v}` });
  }
  for (const k of [...variantIds.keys()]) if (!seen.has(k)) variantIds.delete(k);
}

/** Tells the picture code at once that an animal wears a palette (a baby is drawn in its colour from its first picture). */
export function markVariant(id: number, sp: string, v: string): void {
  const def = v ? variantById(sp, v) : null;
  if (def) variantIds.set(id, { sp, v, op: def.op, key: `${sp}~${v}` });
}
