// The ground of the farm: which plots belong to it, and what grows wild on
// the rest (trees, rocks, clay). The world is the same every time, because it
// is made from the farm's seed, and it goes on for ever in every direction.
import { PLOT, plotPrice } from './catalogue';
import type { Farm } from './logic';

export const key = (x: number, y: number): string => `${x},${y}`;

export function unkey(k: string): { x: number; y: number } {
  const [x, y] = k.split(',').map(Number);
  return { x, y };
}

/** The plot a tile belongs to, as "px,py". */
export function plotOf(x: number, y: number): string {
  return key(Math.floor(x / PLOT), Math.floor(y / PLOT));
}

export function plotOrigin(plot: string): { x: number; y: number } {
  const p = unkey(plot);
  return { x: p.x * PLOT, y: p.y * PLOT };
}

export function tileOwned(farm: Farm, x: number, y: number): boolean {
  return farm.plots.includes(plotOf(x, y));
}

/** Plots that touch the farm and could be bought next. */
export function plotsForSale(farm: Farm): string[] {
  const out = new Set<string>();
  for (const plot of farm.plots) {
    const p = unkey(plot);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const q = key(p.x + dx, p.y + dy);
      if (!farm.plots.includes(q)) out.add(q);
    }
  }
  return [...out].sort();
}

/** What the next plot costs; there is no end to the land. */
export function nextPlot(farm: Farm): { price: number } {
  return { price: plotPrice(farm.plots.length) };
}

// ----- what grows wild -----

export type NodeKind = 'tree' | 'rock' | 'clay';

/** How many strokes it takes, and what it gives a worker (a child's own hands get half). */
export const NODE_HITS: Record<NodeKind, number> = { tree: 3, rock: 4, clay: 3 };
export const NODE_GIVES = 4;

/** A number from 0 up to (not including) 1, always the same for the same seed and tile. */
export function hash(seed: number, x: number, y: number): number {
  let h = (seed ^ Math.imul(x, 374761393) ^ Math.imul(y, 668265263)) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
  h = (h ^ (h >>> 16)) >>> 0;
  return h / 4294967296;
}

/** The home plot is always clear. */
const HOME = '0,0';

/** What grows on this tile when nobody has touched it. */
export function wildKind(seed: number, x: number, y: number): NodeKind | null {
  if (plotOf(x, y) === HOME) return null;
  const r = hash(seed, x, y);
  if (r < 0.1) return 'tree';
  if (r < 0.135) return 'rock';
  if (r < 0.16) return 'clay';
  return null;
}

/** Wild things outside the farm grow back after this many milliseconds. */
export const REGROW_MS = 10 * 60 * 1000;

/** The wild thing standing on a tile now, if any. */
export function nodeAt(farm: Farm, x: number, y: number, now: number): NodeKind | null {
  const k = wildKind(farm.seed, x, y);
  if (!k) return null;
  const at = farm.cleared[key(x, y)];
  if (at === undefined) return k;
  if (tileOwned(farm, x, y)) return null;
  return now - at >= REGROW_MS ? k : null;
}

/** A stroke at a wild thing. Returns what it gives when it falls, else null. */
export function hit(farm: Farm, x: number, y: number, now: number, gives: number): { kind: NodeKind; gives: number } | null {
  const kind = nodeAt(farm, x, y, now);
  if (!kind) return null;
  const k = key(x, y);
  // a thing that has grown back starts with whole strength again
  if (farm.cleared[k] !== undefined) {
    delete farm.cleared[k];
    delete farm.hits[k];
  }
  farm.hits[k] = (farm.hits[k] ?? 0) + 1;
  if (farm.hits[k] < NODE_HITS[kind]) return null;
  delete farm.hits[k];
  farm.cleared[k] = now;
  return { kind, gives };
}

/** How much is left of the wild thing, from 0 (just fallen) to 1 (untouched). */
export function strength(farm: Farm, x: number, y: number, kind: NodeKind): number {
  return 1 - (farm.hits[key(x, y)] ?? 0) / NODE_HITS[kind];
}
