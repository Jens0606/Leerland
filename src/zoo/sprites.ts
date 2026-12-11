// Pictures that never change are drawn once into a small canvas and stamped on the screen after that
// (a big zoo has hundreds of ground tiles and things: drawing every stroke of every one each frame is too slow).
// Pictures that move (water, a ferris wheel, a swinging tyre) are found out by drawing them at two moments
// and comparing what was drawn; those are drawn live.
import { TH, TW } from '../farm/iso';

type G = CanvasRenderingContext2D;
export interface Sprite { c: HTMLCanvasElement; ox: number; oy: number; w: number; h: number }

/** Pixels per picture pixel in a cached sprite (2: sharp on a retina tablet and when zoomed in). */
export const SPRITE_SCALE = 2;
const cache = new Map<string, Sprite | null>();

function canvasOf(w: number, h: number, scale: number): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = Math.ceil(w * scale);
  c.height = Math.ceil(h * scale);
  return c;
}

/** The sprite for `key`: a w x h picture whose point (ox, oy) is where `draw` puts its origin. */
export function sprite(key: string, w: number, h: number, ox: number, oy: number, draw: (g: G) => void, scale = SPRITE_SCALE): Sprite | null {
  const hit = cache.get(key);
  if (hit !== undefined) return hit;
  if (cache.size > 900) cache.clear();
  const c = canvasOf(w, h, scale);
  const g = c?.getContext('2d');
  if (!c || !g) {
    cache.set(key, null);
    return null;
  }
  g.scale(scale, scale);
  g.translate(ox, oy);
  try { draw(g); } catch { /* a picture that fails is left blank */ }
  const s = { c, ox, oy, w, h };
  cache.set(key, s);
  return s;
}

export function stamp(g: G, s: Sprite, x: number, y: number): void {
  g.drawImage(s.c, x - s.ox, y - s.oy, s.w, s.h);
}

/** A recording stand-in for a canvas: what was drawn, as text, to tell whether two moments look different. */
function recorder(): { g: G; log: string[] } {
  const log: string[] = [];
  const props: Record<string, unknown> = {};
  const grad = { addColorStop: (...a: unknown[]) => { log.push(`gs${a.join(',')}`); } };
  const g = new Proxy(props, {
    get(t, k: string) {
      if (k in t) return t[k];
      return (...args: unknown[]) => {
        log.push(`${k}${args.map((a) => (typeof a === 'number' ? Math.round(a * 100) : String(a))).join(',')}`);
        if (k === 'createLinearGradient' || k === 'createRadialGradient') return grad;
        if (k === 'measureText') return { width: String(args[0] ?? '').length * 6 };
        return undefined;
      };
    },
    set(t, k: string, v) {
      t[k] = v;
      log.push(`=${k}${typeof v === 'number' ? Math.round(v * 100) : String(v)}`);
      return true;
    },
  }) as unknown as G;
  return { g, log };
}

const movers = new Map<string, boolean>();
/** Whether a picture changes with time (draw takes the time in seconds). */
export function moves(key: string, draw: (g: G, t: number) => void): boolean {
  const hit = movers.get(key);
  if (hit !== undefined) return hit;
  let m = false;
  try {
    const a = recorder();
    draw(a.g, 0);
    const b = recorder();
    draw(b.g, 1.37);
    const c = recorder();
    draw(c.g, 2.9);
    m = a.log.join('|') !== b.log.join('|') || a.log.join('|') !== c.log.join('|');
  } catch {
    m = false;
  }
  movers.set(key, m);
  return m;
}

export const tileSize = { w: TW, h: TH };
export function clearSprites(): void {
  cache.clear();
  movers.clear();
}
