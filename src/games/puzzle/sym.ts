// Mirror images: lines of symmetry on a grid of squares, and on drawn shapes.
import type { Rnd } from '../quiz';
import { shuffle } from '../../ui/dom';

/** A line of symmetry of a grid: up and down (v), left to right (h), or one of the two diagonals. */
export type Axis = 'v' | 'h' | 'd' | 'a';
export type Cell = readonly [x: number, y: number];

export const cellKey = (c: Cell) => `${c[0]},${c[1]}`;

/** Where a square lands when the grid is folded over the line. */
export function mirrorCell(axis: Axis, w: number, h: number, [x, y]: Cell): Cell {
  switch (axis) {
    case 'v': return [w - 1 - x, y];
    case 'h': return [x, h - 1 - y];
    case 'd': return [y, x];
    default: return [w - 1 - y, h - 1 - x];
  }
}

/** All the squares that a square turns into by folding over the lines, as often as you like. */
export function orbit(lines: readonly Axis[], w: number, h: number, c: Cell): Cell[] {
  const seen = new Map<string, Cell>([[cellKey(c), c]]);
  const todo: Cell[] = [c];
  while (todo.length) {
    const here = todo.pop()!;
    for (const axis of lines) {
      const next = mirrorCell(axis, w, h, here);
      if (!seen.has(cellKey(next))) {
        seen.set(cellKey(next), next);
        todo.push(next);
      }
    }
  }
  return [...seen.values()];
}

/** The part of the grid that is drawn for the child (one half, or one quarter). */
export function inRegion(lines: readonly Axis[], w: number, h: number, [x, y]: Cell): boolean {
  const has = (a: Axis) => lines.includes(a);
  if (has('d') && has('a')) return x <= y && x + y <= w - 1;
  if (has('d')) return x <= y;
  if (has('a')) return x + y <= w - 1;
  return (!has('v') || x < w / 2) && (!has('h') || y < h / 2);
}

/** Which lines can be used for a grid of this size. */
export function usable(lines: readonly Axis[], w: number, h: number): boolean {
  if ((lines.includes('d') || lines.includes('a')) && w !== h) return false;
  if (lines.includes('v') && w % 2) return false;
  if (lines.includes('h') && h % 2) return false;
  return true;
}

export interface MirrorPuzzle {
  w: number;
  h: number;
  lines: Axis[];
  /** the squares that are shown */
  given: Cell[];
  /** the squares the child has to add: the mirror images */
  missing: Cell[];
}

/**
 * A pattern with `fill` squares in the drawn part. The rest of the grid is
 * empty: finishing it is a matter of folding the paper in the mind.
 */
export function mirrorPuzzle(w: number, h: number, lines: Axis[], fill: number, rnd: Rnd): MirrorPuzzle {
  const region: Cell[] = [];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (inRegion(lines, w, h, [x, y])) region.push([x, y]);
  for (let attempt = 0; attempt < 50; attempt++) {
    const given = shuffle(region, rnd).slice(0, Math.min(fill, region.length));
    const keys = new Set(given.map(cellKey));
    const all = new Map<string, Cell>();
    for (const c of given) for (const o of orbit(lines, w, h, c)) all.set(cellKey(o), o);
    const missing = [...all.values()].filter((c) => !keys.has(cellKey(c)));
    // enough to do, and not so much that it is a chore
    if (missing.length >= 2) return { w, h, lines, given, missing };
  }
  // (a pattern that sits on the line itself has no mirror image: take a square off it)
  const first = region.find((c) => orbit(lines, w, h, c).length > 1)!;
  const given: Cell[] = [first];
  return { w, h, lines, given, missing: orbit(lines, w, h, first).filter((c) => cellKey(c) !== cellKey(first)) };
}

/** True when the squares are the same in the mirror image over every one of the lines. */
export function isSymmetric(cells: readonly Cell[], lines: readonly Axis[], w: number, h: number): boolean {
  const keys = new Set(cells.map(cellKey));
  return cells.every((c) => lines.every((a) => keys.has(cellKey(mirrorCell(a, w, h, c)))));
}

// ----- lines of symmetry of drawn shapes -----

export type Point = readonly [number, number];

/** The directions (in degrees, 0 to 180) of the lines through the middle that map the corners onto the corners. */
export function symmetryAxes(points: readonly Point[]): number[] {
  const cx = points.reduce((s, p) => s + p[0], 0) / points.length;
  const cy = points.reduce((s, p) => s + p[1], 0) / points.length;
  const candidates: Array<[number, number]> = [];
  for (const p of points) candidates.push([p[0] - cx, p[1] - cy]);
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) candidates.push([-(points[j][1] - points[i][1]), points[j][0] - points[i][0]]);
  }
  const found: number[] = [];
  for (const [dx, dy] of candidates) {
    const len = Math.hypot(dx, dy);
    if (len < 1e-6) continue;
    const ux = dx / len, uy = dy / len;
    const mapped = points.every(([px, py]) => {
      const vx = px - cx, vy = py - cy;
      const dot = vx * ux + vy * uy;
      const rx = cx + 2 * dot * ux - vx, ry = cy + 2 * dot * uy - vy;
      return points.some(([qx, qy]) => Math.hypot(qx - rx, qy - ry) < 0.6);
    });
    if (!mapped) continue;
    const deg = ((Math.atan2(uy, ux) * 180) / Math.PI + 180) % 180;
    if (!found.some((f) => Math.min(Math.abs(f - deg), 180 - Math.abs(f - deg)) < 0.5)) found.push(deg);
  }
  return found.sort((a, b) => a - b);
}

const regular = (n: number, r: number, turn = 0): Point[] =>
  Array.from({ length: n }, (_, i) => {
    const a = -Math.PI / 2 + turn + (i * 2 * Math.PI) / n;
    return [50 + r * Math.cos(a), 52 + r * Math.sin(a)] as Point;
  });

const starPoints = (): Point[] =>
  Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 === 0 ? 44 : 18;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    return [50 + r * Math.cos(a), 54 + r * Math.sin(a)] as Point;
  });

export interface SymShape {
  id: string;
  /** the corners, for a shape made of straight lines */
  points?: Point[];
  /** a curved shape (the heart) is drawn from a path */
  path?: string;
  /** how many lines of symmetry it has */
  lines: number;
  /** the lowest step of the game that uses it */
  from: number;
}

const HEART = 'M50 88 C16 62 6 44 6 30 C6 16 17 8 28 8 C38 8 46 14 50 22 C54 14 62 8 72 8 C83 8 94 16 94 30 C94 44 84 62 50 88 Z';

export const SYM_SHAPES: SymShape[] = [
  { id: 'heart', path: HEART, lines: 1, from: 1 },
  { id: 'rectangle', points: [[8, 28], [92, 28], [92, 72], [8, 72]], lines: 2, from: 1 },
  { id: 'square', points: [[20, 20], [80, 20], [80, 80], [20, 80]], lines: 4, from: 1 },
  { id: 'triangle', points: [[50, 14], [88, 80], [12, 80]], lines: 3, from: 1 },
  { id: 'isosceles', points: [[50, 8], [78, 88], [22, 88]], lines: 1, from: 1 },
  { id: 'rhombus', points: [[50, 8], [82, 50], [50, 92], [18, 50]], lines: 2, from: 3 },
  { id: 'kite', points: [[50, 8], [80, 36], [50, 92], [20, 36]], lines: 1, from: 3 },
  { id: 'house', points: [[50, 8], [88, 38], [88, 90], [12, 90], [12, 38]], lines: 1, from: 3 },
  { id: 'trapezium', points: [[30, 26], [70, 26], [92, 76], [8, 76]], lines: 1, from: 3 },
  { id: 'parallelogram', points: [[30, 24], [94, 24], [70, 76], [6, 76]], lines: 0, from: 3 },
  { id: 'wonky', points: [[12, 22], [82, 12], [92, 78], [30, 70]], lines: 0, from: 5 },
  { id: 'pentagon', points: regular(5, 44), lines: 5, from: 5 },
  { id: 'hexagon', points: regular(6, 44), lines: 6, from: 5 },
  { id: 'star', points: starPoints(), lines: 5, from: 5 },
  { id: 'octagon', points: regular(8, 44, Math.PI / 8), lines: 8, from: 7 },
];

/** The number choices for a "how many lines?" question: the answer and three near it. */
export function lineChoices(answer: number, rnd: Rnd): number[] {
  const pool = [0, 1, 2, 3, 4, 5, 6, 8].filter((n) => n !== answer);
  const near = pool.sort((a, b) => Math.abs(a - answer) - Math.abs(b - answer) || rnd() - 0.5).slice(0, 3);
  return [answer, ...near].sort((a, b) => a - b);
}
