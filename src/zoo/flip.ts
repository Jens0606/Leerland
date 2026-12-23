// "Flip view": the whole zoo picture mirrored left to right (a cheap stand-in for turning the camera). Nothing in the zoo's own data changes:
// tiles, paths, gates and the guests' walking stay where they are, only the screen is mirrored about its middle. So there are exactly three
// places to care about: (1) the canvas is drawn with a negative x scale (render.ts), (2) every screen point <-> tile conversion mirrors x
// (the wrappers below: view.ts uses these instead of the farm's), (3) text must stay readable (`upright`) and the sun's shadows keep falling
// the same way on the screen. The state is one module flag, set by the zoo screen from `zoo.extra.flip`.
import { fromScreen as fromScreen0, pan as pan0, toScreen as toScreen0, zoomAt as zoomAt0, type Cam, type Size } from '../farm/iso';
import { realPoint, viewPoint } from './turn';

let on = false;
const listeners = new Set<() => void>();
export const flipped = (): boolean => on;
export function setFlip(v: boolean): void {
  if (v === on) return;
  on = v;
  for (const f of listeners) f();
}
/** Called after the flag changes (caches that hold pictures with text, or shadows, are emptied). */
export const onFlip = (f: () => void): (() => void) => { listeners.add(f); return () => listeners.delete(f); };

/** Draws something with the mirror off (a picture in a panel is not on the mirrored canvas, so its text must not be pre-mirrored). */
export function unflipped<T>(fn: () => T): T {
  const was = on;
  on = false;
  try { return fn(); } finally { on = was; }
}
/** The screen x that is the mirror of x (the same x when the view is not flipped). */
export const mirrorX = (x: number, size: Size): number => (on ? size.w - x : x);

// (the turn view, turn.ts, comes between the picture and the zoo's tiles: a point of the picture is first un-mirrored, then un-turned. `*View` is
// the picture's own tile frame, for things that were worked out for the turned copy of the zoo: the swimming animals of a tank.)
/** The (fractional) tile of the picture's own frame under a screen point. */
export const fromScreenView = (cam: Cam, size: Size, px: number, py: number) => fromScreen0(cam, size, mirrorX(px, size), py);
/** The (fractional) place in the zoo under a screen point. */
export function fromScreen(cam: Cam, size: Size, px: number, py: number): { x: number; y: number } {
  const f = fromScreenView(cam, size, px, py);
  return realPoint(f.x, f.y);
}
/** The whole tile of the zoo under a screen point. */
export function tileAt(cam: Cam, size: Size, px: number, py: number): { x: number; y: number } {
  const f = fromScreen(cam, size, px, py);
  return { x: Math.floor(f.x), y: Math.floor(f.y) };
}
export const zoomAt = (cam: Cam, size: Size, px: number, py: number, factor: number): Cam => zoomAt0(cam, size, mirrorX(px, size), py, factor);
/** Dragging the picture: the finger moves the ground with it, so a mirrored picture moves the camera the other way. */
export const pan = (cam: Cam, dx: number, dy: number): Cam => pan0(cam, on ? -dx : dx, dy);
/** The screen pixel of a point in the picture's own tile frame (no turn). */
export function toScreenView(cam: Cam, size: Size, tx: number, ty: number): { x: number; y: number } {
  const s = toScreen0(cam, size, tx, ty);
  return { x: mirrorX(s.x, size), y: s.y };
}
/** The screen pixel of a point of the zoo. */
export function toScreen(cam: Cam, size: Size, tx: number, ty: number): { x: number; y: number } {
  const q = viewPoint(tx, ty);
  return toScreenView(cam, size, q.x, q.y);
}

/**
 * Makes text drawn in the (mirrored) world readable again: call it between save() and restore() with the x where the text is drawn.
 * Mirroring a second time about that x undoes the first, so text keeps its alignment and place.
 */
export function upright(g: CanvasRenderingContext2D, x: number): void {
  if (!on) return;
  g.translate(x, 0);
  g.scale(-1, 1);
  g.translate(-x, 0);
}
