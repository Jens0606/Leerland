// Number puzzles: which two numbers make ten, number pyramids, the machine
// that does something to every number, and the magic square.
import { t } from '../i18n';
import type { TierBands } from '../levels';
import { MAX_SPOKEN_NUMBER } from '../voice/phrases';
import { sfx } from '../sfx';
import { h, pick, shuffle } from '../ui/dom';
import { between, coin, questionText } from './kit';
import type { AnswerCtl, CustomView, Question, QuizSpec, Rnd } from './quiz';

export const PUZZLE_BANDS: TierBands = { '3-5': [1, 1], '6-8': [1, 5], '9-11': [4, 9] };

export type PuzzleTask =
  /** number tiles; which two make the target (added, or multiplied)? */
  | { kind: 'pair'; op: '+' | '×'; target: number; tiles: number[]; pair: [number, number] }
  /** a pyramid of bricks, row by row from the top; null is an empty brick, and `ask` is the one to find */
  | { kind: 'pyramid'; rows: Array<Array<number | null>>; ask: [number, number]; answer: number }
  /** a machine that does the same to every number that goes in */
  | { kind: 'machine'; examples: Array<[number, number]>; input: number; answer: number; rule: string }
  /** a 3 by 3 square in which every line adds up to the same number */
  | { kind: 'square'; cells: Array<number | null>; ask: number; sum: number; answer: number };

/** True when exactly one pair of tiles makes the target. */
export function pairsThatMake(tiles: number[], target: number, op: '+' | '×'): Array<[number, number]> {
  const out: Array<[number, number]> = [];
  for (let i = 0; i < tiles.length; i++) {
    for (let j = i + 1; j < tiles.length; j++) {
      if ((op === '+' ? tiles[i] + tiles[j] : tiles[i] * tiles[j]) === target) out.push([i, j]);
    }
  }
  return out;
}

function pairTask(op: '+' | '×', target: number, a: number, b: number, howMany: number, pool: () => number, rnd: Rnd): PuzzleTask {
  for (;;) {
    const tiles = [a, b];
    let guard = 0;
    while (tiles.length < howMany && guard++ < 200) {
      const x = pool();
      if (tiles.includes(x)) continue;
      if (pairsThatMake([...tiles, x], target, op).length === 1) tiles.push(x);
    }
    if (tiles.length < howMany) continue;
    const mixed = shuffle(tiles, rnd);
    const [pair] = pairsThatMake(mixed, target, op);
    return { kind: 'pair', op, target, tiles: mixed, pair };
  }
}

/** Fills a pyramid from its bottom row: every brick is the sum of the two below it. */
export function pyramid(bottom: number[]): number[][] {
  const rows = [bottom];
  while (rows[0].length > 1) {
    const below = rows[0];
    rows.unshift(below.slice(1).map((x, i) => x + below[i]));
  }
  return rows;
}

/** The magic square of 1 to 9, turned and flipped, with `add` added to every number and all multiplied by `times`. */
export function magicSquare(rnd: Rnd, add: number, times: number): number[] {
  let sq = [2, 7, 6, 9, 5, 1, 4, 3, 8];
  const turn = (s: number[]) => [s[6], s[3], s[0], s[7], s[4], s[1], s[8], s[5], s[2]];
  const flip = (s: number[]) => [s[2], s[1], s[0], s[5], s[4], s[3], s[8], s[7], s[6]];
  for (let i = between(rnd, 0, 3); i > 0; i--) sq = turn(sq);
  if (coin(rnd)) sq = flip(sq);
  return sq.map((x) => (x + add) * times);
}

const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];

/** True when the asked cell can be worked out from a line that has its two other numbers. */
export function squareSolvable(cells: Array<number | null>, ask: number): boolean {
  return LINES.some((line) => line.includes(ask) && line.every((i) => i === ask || cells[i] !== null));
}

export function puzzleTask(tier: number, rnd: Rnd): PuzzleTask {
  const step = Math.max(1, Math.min(9, Math.round(tier)));
  switch (step) {
    case 1: {
      const a = between(rnd, 1, 9);
      return pairTask('+', 10, a, 10 - a, 4, () => between(rnd, 1, 9), rnd);
    }
    case 2: {
      const a = between(rnd, 1, 10), b = between(rnd, 1, 10);
      // the top brick, or one of the bottom ones
      if (coin(rnd)) return { kind: 'pyramid', rows: [[null], [a, b]], ask: [0, 0], answer: a + b };
      return { kind: 'pyramid', rows: [[a + b], [a, null]], ask: [1, 1], answer: b };
    }
    case 3: {
      const target = pick([20, 20, 12, 15, 16, 18], rnd);
      const a = between(rnd, Math.max(1, target - 12), Math.min(12, target - 1));
      return pairTask('+', target, a, target - a, 5, () => between(rnd, 1, 14), rnd);
    }
    case 4: {
      const rows = pyramid([between(rnd, 1, 9), between(rnd, 1, 9), between(rnd, 1, 9)]);
      return { kind: 'pyramid', rows: [[null], [null, null], rows[2]], ask: [0, 0], answer: rows[0][0] };
    }
    case 5: {
      const kind = between(rnd, 0, 2);
      const k = kind === 2 ? between(rnd, 2, 6) : between(rnd, 3, 12);
      const f = (x: number) => (kind === 0 ? x + k : kind === 1 ? x - k : x * k);
      const lo = kind === 1 ? k + 1 : 1;
      const ins = shuffle(Array.from({ length: 12 }, (_, i) => lo + i), rnd).slice(0, 4);
      return { kind: 'machine', examples: ins.slice(0, 3).map((x) => [x, f(x)]), input: ins[3], answer: f(ins[3]), rule: kind === 0 ? `+ ${k}` : kind === 1 ? `− ${k}` : `× ${k}` };
    }
    case 6: {
      const a = between(rnd, 2, 9), b = between(rnd, 2, 9);
      return pairTask('×', a * b, a, b, 6, () => between(rnd, 2, 12), rnd);
    }
    case 7: {
      if (coin(rnd)) {
        // the top and the two corners are given; the brick in the middle of the bottom row is asked
        const rows = pyramid([between(rnd, 2, 12), between(rnd, 2, 12), between(rnd, 2, 12)]);
        return { kind: 'pyramid', rows: [rows[0], [null, null], [rows[2][0], null, rows[2][2]]], ask: [2, 1], answer: rows[2][1] };
      }
      const rows = pyramid([between(rnd, 1, 9), between(rnd, 1, 9), between(rnd, 1, 9), between(rnd, 1, 9)]);
      return { kind: 'pyramid', rows: [[null], [null, null], [null, null, null], rows[3]], ask: [0, 0], answer: rows[0][0] };
    }
    case 8: {
      const a = between(rnd, 2, 5), b = between(rnd, 1, 9);
      const f = (x: number) => x * a + b;
      const ins = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], rnd).slice(0, 4);
      const examples = ins.slice(0, 3).sort((x, y) => x - y).map((x): [number, number] => [x, f(x)]);
      return { kind: 'machine', examples, input: ins[3], answer: f(ins[3]), rule: `× ${a} + ${b}` };
    }
    default: {
      const full = magicSquare(rnd, between(rnd, 0, 6), pick([1, 1, 2], rnd));
      for (;;) {
        const shown = new Set(shuffle([0, 1, 2, 3, 5, 6, 7, 8], rnd).slice(0, 4));
        shown.add(4);
        const cells = full.map((x, i) => (shown.has(i) ? x : null));
        const hidden = shuffle([0, 1, 2, 3, 5, 6, 7, 8].filter((i) => !shown.has(i)), rnd);
        const ask = hidden.find((i) => squareSolvable(cells, i));
        if (ask !== undefined) return { kind: 'square', cells, ask, sum: full[0] + full[1] + full[2], answer: full[ask] };
      }
    }
  }
}

// ----- the screens -----

/** Number tiles of which two are tapped. */
function pairView(task: Extract<PuzzleTask, { kind: 'pair' }>, host: HTMLElement, ctl: AnswerCtl): CustomView {
  const chosen: number[] = [];
  const tray = h('div', { class: `pair-tray n${task.tiles.length}` });
  const tiles = task.tiles.map((n, i) => {
    const b = h('button', { class: 'btn ntile', type: 'button', 'data-i': i, 'data-n': n }, String(n));
    b.addEventListener('click', () => {
      if (ctl.locked || tray.classList.contains('busy')) return;
      sfx('tap');
      const at = chosen.indexOf(i);
      if (at >= 0) {
        chosen.splice(at, 1);
        b.classList.remove('on');
        return;
      }
      chosen.push(i);
      b.classList.add('on');
      if (chosen.length < 2) return;
      const [x, y] = chosen.map((c) => task.tiles[c]);
      if ((task.op === '+' ? x + y : x * y) === task.target) {
        chosen.forEach((c) => tiles[c].classList.add('right'));
        tray.classList.add('off');
        // said back as a sum: "3 plus 7 is equal to 10"
        const speakable = !ctl.timed && Math.max(x, y, task.target) <= MAX_SPOKEN_NUMBER;
        ctl.right(speakable ? [String(x), t(task.op === '+' ? 'plus' : 'times'), String(y), t('isEqualTo'), String(task.target)] : []);
        return;
      }
      // not these two: they shake and are let go again
      const wrong = chosen.splice(0, 2);
      tray.classList.add('busy');
      wrong.forEach((c) => tiles[c].classList.add('nope'));
      setTimeout(() => {
        wrong.forEach((c) => tiles[c].classList.remove('nope', 'on'));
        tray.classList.remove('busy');
      }, 450);
      ctl.wrong();
    });
    tray.append(b);
    return b;
  });
  host.append(tray);
  return {
    reveal() {
      tray.classList.add('off');
      tiles.forEach((b) => b.classList.remove('on', 'nope'));
      task.pair.forEach((c) => tiles[c].classList.add('right', 'shown'));
    },
  };
}

function brick(value: number | null, asked: boolean): HTMLElement {
  return h('span', { class: `brick ${asked ? 'hole' : value === null ? 'blank' : ''}`.trim() }, asked ? '?' : value === null ? '' : String(value));
}

function puzzleQuestion(tier: number, rnd: Rnd): Question {
  const task = puzzleTask(tier, rnd);
  const explain = (answer: number) => (answer <= MAX_SPOKEN_NUMBER ? [t('theAnswerIs'), String(answer)] : []);
  switch (task.kind) {
    case 'pair': {
      const ask = t(task.op === '+' ? 'whichTwoMake' : 'whichTwoTimes');
      const [i, j] = task.pair;
      return {
        show: (host) => void host.append(h('div', { class: 'pair-target' }, h('span', { class: 'pair-ask' }, ask), h('span', { class: 'pair-number' }, String(task.target)))),
        say: [ask, String(task.target)],
        sayEach: [String(task.target)],
        answer: { kind: 'custom', key: `pair:${i},${j}`, mount: (host, ctl) => pairView(task, host, ctl) },
        explain: [String(task.tiles[i]), t(task.op === '+' ? 'plus' : 'times'), String(task.tiles[j]), t('isEqualTo'), String(task.target)],
        seconds: task.op === '+' ? 15 : 25,
      };
    }
    case 'pyramid':
      return {
        show(host) {
          const wall = h('div', { class: `pyramid rows${task.rows.length}` });
          task.rows.forEach((row, r) => {
            const line = h('div', { class: 'brick-row' });
            row.forEach((value, c) => line.append(brick(value, r === task.ask[0] && c === task.ask[1])));
            wall.append(line);
          });
          host.append(wall, questionText(t('pyramidRule')));
        },
        say: [t('pyramidRule'), t('whichMissing')],
        answer: { kind: 'number', value: task.answer },
        explain: explain(task.answer),
        seconds: task.rows.length <= 2 ? 20 : 45,
      };
    case 'machine':
      return {
        show(host) {
          const row = (input: number, output: number | null) =>
            h('div', { class: 'machine-row' }, h('span', { class: 'machine-in' }, String(input)), h('span', { class: 'machine-box' }, '⚙'), h('span', { class: `machine-out ${output === null ? 'hole' : ''}`.trim() }, output === null ? '?' : String(output)));
          host.append(h('div', { class: 'machine', 'data-rule': task.rule }, ...task.examples.map(([x, y]) => row(x, y)), row(task.input, null)));
        },
        say: [t('machineRule')],
        answer: { kind: 'number', value: task.answer },
        explain: explain(task.answer),
        seconds: 45,
      };
    default:
      return {
        show(host) {
          const grid = h('div', { class: 'magic', 'data-sum': task.sum });
          task.cells.forEach((value, i) => grid.append(brick(value, i === task.ask)));
          host.append(h('div', { class: 'magic-stage' }, grid, h('span', { class: 'magic-sum' }, `= ${task.sum}`)), questionText(t('squareRule')));
        },
        say: [t('squareRule'), t('whichMissing')],
        answer: { kind: 'number', value: task.answer },
        explain: explain(task.answer),
        seconds: 60,
      };
  }
}

export const puzzlesQuiz: QuizSpec = { game: 'puzzles', bands: PUZZLE_BANDS, make: (tier, rnd) => puzzleQuestion(tier, rnd) };
