// Colours for drawing and colouring: the crayon box first, then a whole
// spectrum (sixteen colours, each from dark to light), then browns, skin
// tones and greys. And a slider for any colour at all.

export interface Swatch {
  id: string;
  hex: string;
}

/** The first twelve: the colours of a box of crayons. */
export const CRAYONS: Swatch[] = [
  ['red', '#e53935'],
  ['orange', '#fb8c00'],
  ['yellow', '#fdd835'],
  ['lime', '#9ccc3c'],
  ['green', '#2e9e4f'],
  ['teal', '#17a2a2'],
  ['sky', '#4fb3f0'],
  ['blue', '#2f5fd0'],
  ['purple', '#8e44c9'],
  ['pink', '#f06fa8'],
  ['brown', '#8a5a33'],
  ['black', '#222222'],
].map(([id, hex]) => ({ id, hex }));

export function hsl(h: number, s: number, l: number): string {
  const a = (s / 100) * Math.min(l / 100, 1 - l / 100);
  const f = (n: number): string => {
    const k = (n + h / 30) % 12;
    const v = l / 100 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return Math.round(v * 255)
      .toString(16)
      .padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

const HUES = 16;
const SHADES: Array<[number, number]> = [
  [85, 28],
  [80, 40],
  [78, 52],
  [80, 64],
  [85, 76],
  [90, 88],
];

/** Sixteen hues in six shades each. */
export const SPECTRUM: Swatch[] = [];
for (let s = 0; s < SHADES.length; s++) {
  for (let i = 0; i < HUES; i++) SPECTRUM.push({ id: `h${i}s${s}`, hex: hsl((i * 360) / HUES, SHADES[s][0], SHADES[s][1]) });
}

/** Browns, skin tones and greys. */
export const EARTH: Swatch[] = [
  '#4e342e', '#6d4c41', '#8d6e63', '#a1887f', '#bcaaa4', '#d7ccc8',
  '#7b4a2a', '#a8672f', '#c98a4b', '#e0a96d', '#f0c98f', '#f8e0b8',
  '#5d3a1f', '#8c5a3c', '#b57a55', '#d49a76', '#eebb9c', '#fbd9c3',
  '#000000', '#333333', '#555555', '#808080', '#aaaaaa', '#cccccc', '#e6e6e6', '#ffffff',
].map((hex, i) => ({ id: `e${i}`, hex }));

export const ALL_SWATCHES: Swatch[] = [...CRAYONS, ...SPECTRUM, ...EARTH];

/** The colour at a place on the slider: along it the hue changes, up the lightness. */
export function sliderColour(hue: number, light: number): string {
  return hsl(Math.max(0, Math.min(359.9, hue)), 90, Math.max(8, Math.min(95, light)));
}

export function isHex(x: string): boolean {
  return /^#[0-9a-f]{6}$/i.test(x);
}

/** '#rrggbb' as the number the paint layer stores (ABGR, as a little-endian ImageData holds it). */
export function packColour(hex: string): number {
  const v = parseInt(hex.slice(1), 16);
  const r = (v >> 16) & 255;
  const g = (v >> 8) & 255;
  const b = v & 255;
  return ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0;
}
