// "Turn view": the zoo seen from the front, the right, the back or the left (four quarter turns), at the same viewing angle. Like the flip (flip.ts) nothing
// in the zoo's own data ever changes: tiles, paths, pens, guests and animals stay where they are. Only the picture changes, in three steps:
//   1. a tile (x, y) of the zoo is turned a quarter turn at a time about the middle of the first block of land (the point 6, 6): `rotTile`, `rotPoint`;
//   2. the turned tile is drawn with the ordinary angled view (farm/iso.ts), so the picture is just the zoo as it would be if it had been built turned
//      (turn-zoo.ts makes that turned copy of the zoo for the picture, and `entranceOf` says where its gate is);
//   3. the flip (a mirror about the middle of the screen) comes last, so flip and turn combine in any order.
// Every conversion between the screen and the zoo's tiles goes through flip.ts, which uses the functions below. The turn number is one module flag, set
// by the zoo screen from `zoo.extra.turn` (and saved with the zoo).
export type Quarter = 0 | 1 | 2 | 3;

/** The point 6, 6 (the middle of the first block) is where the zoo turns about: a block of 12 by 12 tiles turns into another whole block. */
const MID = 6;
const TWO = MID * 2;

let now: Quarter = 0;
const listeners = new Set<() => void>();
export const turnNow = (): Quarter => now;
export const asQuarter = (n: unknown): Quarter => (n === 1 || n === 2 || n === 3 ? n : 0);
export function setTurn(k: number): void {
  const q = asQuarter(((Math.round(k) % 4) + 4) % 4);
  if (q === now) return;
  now = q;
  for (const f of listeners) f();
}
/** Called after the turn changes (caches that hold pictures made for one view are emptied). */
export const onTurn = (f: () => void): (() => void) => { listeners.add(f); return () => listeners.delete(f); };

/** A point of the zoo (a tile corner, or anywhere inside a tile) after k quarter turns. */
export function rotPoint(k: number, x: number, y: number): { x: number; y: number } {
  switch (k & 3) {
    case 1: return { x: TWO - y, y: x };
    case 2: return { x: TWO - x, y: TWO - y };
    case 3: return { x: y, y: TWO - x };
    default: return { x, y };
  }
}
/** The same, backwards: where a point of the turned picture is in the zoo. */
export const unrotPoint = (k: number, x: number, y: number): { x: number; y: number } => rotPoint(4 - (k & 3), x, y);

/** The whole tile (x, y) after k quarter turns (a tile always turns into a tile). */
export function rotTile(k: number, x: number, y: number): [number, number] {
  const p = rotPoint(k, x + 0.5, y + 0.5);
  return [Math.floor(p.x), Math.floor(p.y)];
}
export function unrotTile(k: number, x: number, y: number): [number, number] {
  return rotTile(4 - (k & 3), x, y);
}

/** A block of w by h tiles with its top corner at (x, y), after k quarter turns (w and h swap on an odd turn). */
export function rotRect(k: number, x: number, y: number, w: number, h: number): { x: number; y: number; w: number; h: number } {
  const a = rotPoint(k, x, y);
  const b = rotPoint(k, x + w, y + h);
  return { x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), w: Math.abs(b.x - a.x), h: Math.abs(b.y - a.y) };
}
export const unrotRect = (k: number, x: number, y: number, w: number, h: number) => rotRect(4 - (k & 3), x, y, w, h);

/** The way a thing faces (0 to 3, see facing.ts) in the turned view: the door goes round with the zoo. */
export const rotFacing = (k: number, r: number): number => (r + (k & 3)) & 3;

/** The tile (x, y) as it is drawn now, and the other way round. */
export const viewTile = (x: number, y: number): [number, number] => rotTile(now, x, y);
export const realTile = (x: number, y: number): [number, number] => unrotTile(now, x, y);
export const viewPoint = (x: number, y: number): { x: number; y: number } => rotPoint(now, x, y);
export const realPoint = (x: number, y: number): { x: number; y: number } => unrotPoint(now, x, y);
/** How far to the front a point of the zoo is in the turned picture (what decides who is drawn in front of whom). */
export function depthOf(x: number, y: number): number {
  const p = rotPoint(now, x, y);
  return p.x + p.y;
}
