// "Shapes": names of shapes, big and small, on and under, and for the older
// children turning, folding and mirroring pictures in the head, counting
// blocks in a stack, and measuring a shape on a grid. Twelve steps.
import { t, type SayKey } from '../../i18n';
import type { Level, TierBands } from '../../levels';
import { h, pick, shuffle, svg } from '../../ui/dom';
import { between } from '../kit';
import type { Option, Question, QuizSpec, Rnd } from '../quiz';
import {
  COLOURS, SHAPE, blockStack, edge, flip, flipDown, gridPicture, identical, joined, key, same, shape, tidy, turnRight, turns,
  type Cell, type ShapeId,
} from './draw';

export const SHAPE_BANDS: TierBands = { '3-5': [1, 4], '6-8': [3, 8], '9-11': [7, 12] };

const EASY: ShapeId[] = ['circle', 'square', 'triangle', 'star', 'heart'];
const MORE: ShapeId[] = [...EASY, 'rectangle', 'oval', 'diamond'];
const CORNERED: ShapeId[] = ['triangle', 'square', 'rectangle', 'diamond', 'pentagon', 'hexagon', 'octagon'];

// ----- pictures made of squares -----

/** Shapes of four and five squares that look different in a mirror. */
const TWISTED: Cell[][] = [
  [[0, 0], [0, 1], [0, 2], [1, 2]], // L
  [[1, 0], [2, 0], [0, 1], [1, 1]], // S
  [[1, 0], [2, 0], [0, 1], [1, 1], [1, 2]], // F
  [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2]], // P
  [[0, 0], [0, 1], [0, 2], [0, 3], [1, 3]], // long L
  [[1, 0], [1, 1], [0, 2], [1, 2], [0, 3]], // N
  [[1, 0], [0, 1], [1, 1], [1, 2], [1, 3]], // Y
  [[0, 0], [1, 0], [1, 1], [1, 2], [2, 2]], // Z
];

/** A shape that is the same when turned or mirrored: the "different one" among the choices. */
const PLAIN: Cell[][] = [
  [[0, 0], [1, 0], [2, 0], [1, 1]], // T
  [[0, 0], [1, 0], [0, 1], [1, 1]], // O
  [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]], // plus
  [[0, 0], [2, 0], [0, 1], [1, 1], [2, 1]], // U
];

const boxOf = (cells: Cell[]) => Math.max(...tidy(cells).flat()) + 1;

export interface Turned {
  shown: Cell[];
  options: Cell[][];
  correct: number;
  size: number;
}

/** The same shape turned, among mirrored ones and a different one. */
export function turnedPuzzle(rnd: Rnd): Turned {
  const base = pick(TWISTED, rnd);
  const size = boxOf(base);
  const spins = turns(base, size);
  const right = tidy(spins[between(rnd, 1, 3)]);
  // a mirrored shape looks the same after some turns: only different pictures are offered
  const mirrored: Cell[][] = [];
  for (const m of turns(flip(base, size), size).map(tidy)) if (!mirrored.some((o) => identical(o, m))) mirrored.push(m);
  const wrong = shuffle(mirrored, rnd).slice(0, 2);
  const other = tidy(pick(PLAIN, rnd));
  const options = shuffle([right, ...wrong, other], rnd);
  return { shown: tidy(base), options, correct: options.indexOf(right), size: Math.max(size, boxOf(other)) };
}

/** Some squares of an n by n grid, chosen at random and hanging together. */
export function blob(n: number, count: number, rnd: Rnd): Cell[] {
  const cells: Cell[] = [[between(rnd, 0, n - 1), between(rnd, 0, n - 1)]];
  const has = new Set(cells.map(key));
  let guard = 0;
  while (cells.length < count && guard++ < 500) {
    const [x, y] = pick(cells, rnd);
    const [dx, dy] = pick([[1, 0], [-1, 0], [0, 1], [0, -1]] as const, rnd);
    const c: Cell = [x + dx, y + dy];
    if (c[0] < 0 || c[1] < 0 || c[0] >= n || c[1] >= n || has.has(key(c))) continue;
    has.add(key(c));
    cells.push(c);
  }
  return cells;
}

export const foldsLeftRight = (cells: Cell[], n: number) => identical(cells, flip(cells, n));
export const foldsUpDown = (cells: Cell[], n: number) => identical(cells, flipDown(cells, n));
const foldsSlanted = (cells: Cell[]) => identical(cells, cells.map(([x, y]) => [y, x] as Cell)) || identical(cells, cells.map(([x, y]) => [3 - y, 3 - x] as Cell));

export interface Pictures {
  shown?: Cell[];
  options: Cell[][];
  correct: number;
  size: number;
}

/** One picture that can be folded in half exactly, among three that cannot. */
export function foldPuzzle(rnd: Rnd): Pictures {
  const n = 4;
  let right: Cell[] = [];
  for (let tries = 0; tries < 200; tries++) {
    // one half, and its mirror image
    const half = blob(n, between(rnd, 3, 4), rnd).filter(([x]) => x < 2);
    if (half.length < 2) continue;
    const whole = [...half, ...flip(half, n)];
    if (joined(whole)) {
      right = rnd() < 0.5 ? whole : whole.map(([x, y]) => [y, x] as Cell);
      break;
    }
  }
  if (!right.length) right = [[1, 0], [2, 0], [0, 1], [3, 1], [1, 2], [2, 2]];
  const wrong: Cell[][] = [];
  let guard = 0;
  while (wrong.length < 3 && guard++ < 500) {
    const c = blob(n, right.length, rnd);
    if (c.length !== right.length || foldsLeftRight(c, n) || foldsUpDown(c, n) || foldsSlanted(c)) continue;
    // a picture that is only pushed aside would fold too
    const moved = tidy(c);
    const size = boxOf(moved);
    if (identical(moved, flip(moved, size)) || identical(moved, flipDown(moved, size))) continue;
    if (wrong.some((w) => identical(w, c))) continue;
    wrong.push(c);
  }
  const options = shuffle([right, ...wrong], rnd);
  return { options, correct: options.indexOf(right), size: n };
}

/** The picture as a mirror shows it, among others that are nearly so. */
export function mirrorPuzzle(rnd: Rnd, n = 4): Pictures {
  for (let tries = 0; tries < 300; tries++) {
    const shown = blob(n, between(rnd, n + 1, n + 3), rnd);
    const right = flip(shown, n);
    const others = [shown, flipDown(shown, n), turnRight(turnRight(shown, n), n), turnRight(shown, n)];
    const wrong: Cell[][] = [];
    for (const o of others) if (!identical(o, right) && !wrong.some((w) => identical(w, o))) wrong.push(o);
    if (wrong.length < 3) continue;
    const options = shuffle([right, ...wrong.slice(0, 3)], rnd);
    return { shown, options, correct: options.indexOf(right), size: n };
  }
  throw new Error('no mirror puzzle');
}

/** The picture after a quarter turn to the right, among other turns and a mirror image. */
export function quarterPuzzle(rnd: Rnd, n = 4): Pictures {
  for (let tries = 0; tries < 300; tries++) {
    const shown = blob(n, between(rnd, n + 1, n + 3), rnd);
    const right = turnRight(shown, n);
    const others = [turnRight(turnRight(right, n), n), turnRight(right, n), flip(shown, n), shown];
    const wrong: Cell[][] = [];
    for (const o of others) if (!identical(o, right) && !wrong.some((w) => identical(w, o))) wrong.push(o);
    if (wrong.length < 3) continue;
    const options = shuffle([right, ...wrong.slice(0, 3)], rnd);
    return { shown, options, correct: options.indexOf(right), size: n };
  }
  throw new Error('no turning puzzle');
}

/** A stack of blocks with nothing hidden behind anything: every pile is at least as high as the piles in front of it. */
export function stackPuzzle(tier: number, rnd: Rnd): { heights: number[][]; total: number } {
  const size = tier >= 11 ? 3 : 2 + (rnd() < 0.5 ? 1 : 0);
  const most = tier >= 10 ? 3 : 2;
  for (let tries = 0; tries < 200; tries++) {
    const heights: number[][] = [];
    for (let y = 0; y < size; y++) {
      heights.push([]);
      for (let x = 0; x < size; x++) {
        // not higher than the pile behind it and the pile to its left, so that every block can be seen or worked out
        const limit = Math.min(y > 0 ? heights[y - 1][x] : most, x > 0 ? heights[y][x - 1] : most);
        heights[y].push(between(rnd, 0, limit));
      }
    }
    const total = heights.flat().reduce((a, b) => a + b, 0);
    if (total >= 4 && total <= 14 && heights[0][0] >= 2) return { heights, total };
  }
  return { heights: [[2, 1], [1, 0]], total: 4 };
}

// ----- the questions -----

const colour = (rnd: Rnd) => pick(COLOURS, rnd);
const pictureOption = (cells: Cell[], n: number, hex: string): Option => ({ draw: () => gridPicture(cells, n, n, hex) });

function table(where: 'on' | 'under' | 'next'): SVGSVGElement {
  const s = svg('svg', { viewBox: '0 0 130 100', class: 'drawn-scene', 'aria-hidden': 'true' });
  const ball = where === 'on' ? [48, 27] : where === 'under' ? [48, 76] : [110, 76];
  s.append(
    svg('rect', { x: 0, y: 90, width: 130, height: 6, fill: '#cfe3a8', rx: 3 }),
    svg('rect', { x: 14, y: 48, width: 7, height: 43, fill: '#8a5a34' }),
    svg('rect', { x: 75, y: 48, width: 7, height: 43, fill: '#8a5a34' }),
    svg('rect', { x: 8, y: 40, width: 80, height: 9, fill: '#b77b45', rx: 3 }),
    svg('circle', { cx: ball[0], cy: ball[1], r: 13, fill: '#e5484d', stroke: 'rgba(0,0,0,0.25)', 'stroke-width': 2 }),
    svg('path', { d: `M${ball[0] - 9} ${ball[1] - 4} Q${ball[0]} ${ball[1] - 13} ${ball[0] + 9} ${ball[1] - 4}`, fill: 'none', stroke: '#fff', 'stroke-width': 3, 'stroke-linecap': 'round' }),
  );
  return s;
}

function shapeQuestion(tier: number, rnd: Rnd, level: Level): Question {
  const show = (...draw: Array<() => Node>) => (host: HTMLElement) => void host.append(h('div', { class: 'shape-stage' }, ...draw.map((d) => d())));
  switch (Math.max(1, Math.min(12, tier))) {
    case 1: {
      // which one is the circle?
      const kinds = shuffle(EASY, rnd).slice(0, 3);
      const want = kinds[0];
      const order = shuffle(kinds, rnd);
      const hexes = shuffle(COLOURS, rnd);
      return {
        show: () => undefined,
        say: [t('shapeWhich'), t(SHAPE.get(want)!.name)],
        answer: { kind: 'choice', cls: 'drawn-options', options: order.map((k, i) => ({ draw: () => shape(k, hexes[i].hex), say: t(SHAPE.get(k)!.name) })), correct: order.indexOf(want) },
        explain: [t('itIs'), t(SHAPE.get(want)!.name)],
        seconds: 15,
      };
    }
    case 2: {
      // the same shape, in another colour and size
      const kinds = shuffle(MORE, rnd).slice(0, 4);
      const want = kinds[0];
      const order = shuffle(kinds, rnd);
      const hexes = shuffle(COLOURS, rnd);
      return {
        show: show(() => shape(want, hexes[5].hex)),
        say: [t('shapeSame')],
        answer: { kind: 'choice', cls: 'drawn-options', options: order.map((k, i) => ({ draw: () => shape(k, hexes[i].hex, k === want ? 0.7 : pick([0.75, 0.9, 1], rnd)), say: t(SHAPE.get(k)!.name) })), correct: order.indexOf(want) },
        explain: [t('itIs'), t(SHAPE.get(want)!.name)],
        seconds: 15,
      };
    }
    case 3: {
      // the biggest, the smallest
      const biggest = rnd() < 0.5;
      const kind = pick(MORE, rnd);
      const hex = colour(rnd).hex;
      const sizes = shuffle([0.4, 0.6, 0.8, 1], rnd);
      const want = biggest ? 1 : 0.4;
      return {
        show: () => undefined,
        say: [t(biggest ? 'shapeBiggest' : 'shapeSmallest')],
        answer: { kind: 'choice', cls: 'drawn-options', options: sizes.map((s) => ({ draw: () => shape(kind, hex, s) })), correct: sizes.indexOf(want) },
        seconds: 15,
      };
    }
    case 4: {
      // on, under, next to
      const places = shuffle(['on', 'under', 'next'] as const, rnd);
      const want = pick(places, rnd);
      const ask: Record<typeof want, SayKey> = { on: 'posOn', under: 'posUnder', next: 'posNext' };
      return {
        show: () => undefined,
        say: [t(ask[want])],
        answer: { kind: 'choice', cls: 'drawn-options scenes', options: places.map((p) => ({ draw: () => table(p) })), correct: places.indexOf(want) },
        seconds: 20,
      };
    }
    case 5: {
      // how many corners?
      const info = SHAPE.get(pick(CORNERED, rnd))!;
      const hex = colour(rnd).hex;
      const choices = shuffle([info.corners, ...[3, 4, 5, 6, 8].filter((n) => n !== info.corners).sort(() => rnd() - 0.5).slice(0, 3)], rnd);
      return {
        show: show(() => shape(info.id, hex)),
        say: [t('shapeCorners')],
        answer: { kind: 'choice', options: choices.map((n) => ({ text: String(n) })), correct: choices.indexOf(info.corners) },
        explain: [t('theAnswerIs'), String(info.corners)],
        seconds: 20,
      };
    }
    case 6: {
      const p = turnedPuzzle(rnd);
      const hex = colour(rnd).hex;
      return {
        show: show(() => gridPicture(p.shown, p.size, p.size, hex, 'bare')),
        say: [t('shapeTurned')],
        answer: { kind: 'choice', cls: 'drawn-options', options: p.options.map((c) => ({ draw: () => gridPicture(c, p.size, p.size, hex, 'bare') })), correct: p.correct },
        seconds: 30,
      };
    }
    case 7: {
      const p = foldPuzzle(rnd);
      const hex = colour(rnd).hex;
      return {
        show: () => undefined,
        say: [t('shapeFold')],
        answer: { kind: 'choice', cls: 'drawn-options', options: p.options.map((c) => pictureOption(c, p.size, hex)), correct: p.correct },
        seconds: 30,
      };
    }
    case 8: {
      const p = mirrorPuzzle(rnd, (level.age === '4-5' || level.age === '6-7') ? 4 : 3);
      const hex = colour(rnd).hex;
      return {
        show: show(() => gridPicture(p.shown!, p.size, p.size, hex), () => h('span', { class: 'mirror-line' })),
        say: [t('shapeMirror')],
        answer: { kind: 'choice', cls: 'drawn-options', options: p.options.map((c) => pictureOption(c, p.size, hex)), correct: p.correct },
        seconds: 30,
      };
    }
    case 9:
    case 11: {
      const p = stackPuzzle(tier, rnd);
      return {
        show: show(() => blockStack(p.heights)),
        say: [t('shapeCubes')],
        answer: { kind: 'number', value: p.total },
        explain: [t('theAnswerIs'), String(p.total)],
        seconds: 35,
      };
    }
    case 10: {
      // how many squares, and how long is the edge?
      const around = rnd() < 0.5;
      const cells = tidy(blob(5, between(rnd, around ? 5 : 8, around ? 9 : 16), rnd));
      const w = Math.max(...cells.map((c) => c[0])) + 1;
      const hh = Math.max(...cells.map((c) => c[1])) + 1;
      const value = around ? edge(cells) : cells.length;
      const hex = colour(rnd).hex;
      return {
        show: show(() => gridPicture(cells.map(([x, y]) => [x + 1, y + 1] as Cell), w + 2, hh + 2, hex)),
        say: [t(around ? 'shapeEdge' : 'shapeArea')],
        answer: { kind: 'number', value },
        explain: [t('theAnswerIs'), String(value)],
        seconds: 40,
      };
    }
    default: {
      const p = quarterPuzzle(rnd, 4);
      const hex = colour(rnd).hex;
      return {
        show: show(() => gridPicture(p.shown!, p.size, p.size, hex)),
        say: [t('shapeQuarter')],
        answer: { kind: 'choice', cls: 'drawn-options', options: p.options.map((c) => pictureOption(c, p.size, hex)), correct: p.correct },
        seconds: 40,
      };
    }
  }
}

export const shapesQuiz: QuizSpec = { game: 'shapes', bands: SHAPE_BANDS, make: shapeQuestion };

/** Used by the tests: is a shape the same as another after turning (but not after mirroring)? */
export function sameTurned(a: Cell[], b: Cell[]): boolean {
  const n = Math.max(boxOf(a), boxOf(b));
  return turns(a, n).some((x) => same(x, b));
}
