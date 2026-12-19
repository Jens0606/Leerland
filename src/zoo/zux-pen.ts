// Fence tools of a pen, the parts that need no screen: which side of the pen is which way on the screen (the angled view can be turned a quarter at a time
// and mirrored, so "north" is not always "up and right"), which side a tapped tile means, and what a try at a bigger or smaller pen looks like.
// Every screen <-> tile conversion goes through flip.ts (and so turn.ts). The actual growing and shrinking is b7b-pen.ts; the wall levels are b6a-wall.ts.
import type { Cam, Size } from '../farm/iso';
import { toScreen, tileAt } from './flip';
import { growPrice, growWhy, penBox, shrinkRefund, shrinkWhy, sideTiles, SIDES, type PenBox, type PenWhy, type Side } from './b7b-pen';
import type { Layout } from './layout';
import type { Zoo } from './types';

export type Arrow = '↖' | '↗' | '↘' | '↙';
const UNIT: Cam = { x: 0, y: 0, zoom: 1 };
const SIZE: Size = { w: 0, h: 0 };
const STEP: Record<Side, [number, number]> = { N: [0, -1], E: [1, 0], S: [0, 1], W: [-1, 0] };

/** The arrow that shows the way a side of a pen goes on the screen now (turned and mirrored views included). */
export function sideArrow(side: Side): Arrow {
  const [dx, dy] = STEP[side];
  const a = toScreen(UNIT, SIZE, 5, 5);
  const b = toScreen(UNIT, SIZE, 5 + dx, 5 + dy);
  const right = b.x > a.x;
  const down = b.y > a.y;
  return right ? (down ? '↘' : '↗') : down ? '↙' : '↖';
}

/** The sides in the order they sit on the screen: top left, top right, bottom left, bottom right. */
export function sidesOnScreen(): Side[] {
  const rank: Record<Arrow, number> = { '↖': 0, '↗': 1, '↙': 2, '↘': 3 };
  return [...SIDES].sort((p, q) => rank[sideArrow(p)] - rank[sideArrow(q)]);
}

/** Which side of the pen a tapped tile means: the side the tile lies beyond, or for a tile inside the pen the side it is nearest to. */
export function sideOfTile(box: PenBox, x: number, y: number): Side {
  const over: Record<Side, number> = { N: box.y0 - y, S: y - box.y1, W: box.x0 - x, E: x - box.x1 };
  const outside = SIDES.filter((s) => over[s] > 0).sort((p, q) => over[q] - over[p]);
  if (outside.length) return outside[0];
  const gap: Record<Side, number> = { N: y - box.y0, S: box.y1 - y, W: x - box.x0, E: box.x1 - x };
  return [...SIDES].sort((p, q) => gap[p] - gap[q])[0];
}

/** The side that a tap on the screen means (the tile under the finger, through the turn and the flip). */
export function sideAtScreen(box: PenBox, cam: Cam, size: Size, px: number, py: number): Side {
  const tl = tileAt(cam, size, px, py);
  return sideOfTile(box, tl.x, tl.y);
}

export type FitKind = 'grow' | 'shrink';
export interface Fit {
  side: Side;
  kind: FitKind;
  /** dollars to pay (grow) or to get back (shrink) */
  price: number;
  /** why it cannot be done now (null when it can) */
  why: PenWhy | null;
  /** the tiles the picture marks */
  tiles: Array<[number, number]>;
  box: PenBox | null;
}

/** What a bigger or smaller pen on a side would be like (for the ghost, the price and the reason it is blocked). */
export function fitOf(zoo: Zoo, L: Layout, exId: number, side: Side, kind: FitKind): Fit {
  const ex = L.exhibits[exId];
  const box = ex ? penBox(zoo, ex) : null;
  if (!ex || !box) return { side, kind, price: 0, why: ex ? 'shape' : 'nothing', tiles: [], box: null };
  const t = sideTiles(zoo, ex, side);
  if (kind === 'grow') {
    const price = growPrice(box, side);
    const why = growWhy(zoo, L, exId, side) ?? (zoo.dollars < price ? 'money' : null);
    return { side, kind, price, why, tiles: t?.grow ?? [], box };
  }
  return { side, kind, price: shrinkRefund(box, side), why: shrinkWhy(zoo, L, exId, side), tiles: t?.shrink ?? [], box };
}
