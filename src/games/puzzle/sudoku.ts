// "Mini sudoku": 4 by 4 with pictures or numbers, and 6 by 6 with numbers.
// Every puzzle has exactly one way to finish it (the generator checks this
// with the solver), and the hint button shows what can be worked out next.
import { group } from '../../content/groups';
import { word } from '../../content/words';
import { t } from '../../i18n';
import type { TierBands } from '../../levels';
import { sfx } from '../../sfx';
import { button, h, icon, pic, shuffle } from '../../ui/dom';
import type { AnswerCtl, CustomView, Question, QuizSpec, Rnd } from '../quiz';

export const SUDOKU_BANDS: TierBands = { '3-5': [1, 1], '6-8': [1, 4], '9-11': [5, 8] };

export interface Size {
  n: number;
  /** rows and columns of a block */
  br: number;
  bc: number;
}

export const SIZE4: Size = { n: 4, br: 2, bc: 2 };
export const SIZE6: Size = { n: 6, br: 2, bc: 3 };

/** A grid of values 1 to n, with 0 for a square that is empty. */
export type Grid = number[][];

export const copy = (g: Grid): Grid => g.map((r) => [...r]);

/** The squares that share a row, a column or a block with this one. */
export function peers(s: Size, r: number, c: number): Array<[number, number]> {
  const out: Array<[number, number]> = [];
  const r0 = r - (r % s.br), c0 = c - (c % s.bc);
  for (let i = 0; i < s.n; i++) {
    for (let j = 0; j < s.n; j++) {
      if ((i === r && j === c) || !(i === r || j === c || (i >= r0 && i < r0 + s.br && j >= c0 && j < c0 + s.bc))) continue;
      out.push([i, j]);
    }
  }
  return out;
}

/** What a square can still be, going by its row, column and block. */
export function candidates(g: Grid, s: Size, r: number, c: number): number[] {
  const used = new Set(peers(s, r, c).map(([i, j]) => g[i][j]));
  return Array.from({ length: s.n }, (_, k) => k + 1).filter((v) => !used.has(v));
}

/** Counts the ways to finish the grid (up to `limit`); the first one found is left in `found`. */
export function solve(g: Grid, s: Size, limit = 2): { count: number; found: Grid | null } {
  const work = copy(g);
  let found: Grid | null = null;
  const go = (): number => {
    // the emptiest-choice square first: it keeps the search small
    let best: [number, number] | null = null;
    let bestList: number[] = [];
    for (let r = 0; r < s.n; r++) {
      for (let c = 0; c < s.n; c++) {
        if (work[r][c] !== 0) continue;
        const list = candidates(work, s, r, c);
        if (!best || list.length < bestList.length) {
          best = [r, c];
          bestList = list;
        }
        if (list.length === 0) return 0;
      }
    }
    if (!best) {
      found ??= copy(work);
      return 1;
    }
    let count = 0;
    for (const v of bestList) {
      work[best[0]][best[1]] = v;
      count += go();
      work[best[0]][best[1]] = 0;
      if (count >= limit) break;
    }
    return count;
  };
  const count = Math.min(go(), limit);
  return { count, found };
}

/** A finished grid, different every time. */
export function fullGrid(s: Size, rnd: Rnd): Grid {
  const g: Grid = Array.from({ length: s.n }, () => Array(s.n).fill(0));
  const go = (i: number): boolean => {
    if (i === s.n * s.n) return true;
    const r = Math.floor(i / s.n), c = i % s.n;
    for (const v of shuffle(candidates(g, s, r, c), rnd)) {
      g[r][c] = v;
      if (go(i + 1)) return true;
    }
    g[r][c] = 0;
    return false;
  };
  go(0);
  return g;
}

export interface Puzzle {
  size: Size;
  puzzle: Grid;
  solution: Grid;
  blanks: number;
}

/** Takes squares out of a finished grid for as long as there is only one way to finish it. */
export function makePuzzle(s: Size, blanks: number, rnd: Rnd): Puzzle {
  const solution = fullGrid(s, rnd);
  const puzzle = copy(solution);
  let out = 0;
  for (const i of shuffle([...Array(s.n * s.n).keys()], rnd)) {
    if (out >= blanks) break;
    const r = Math.floor(i / s.n), c = i % s.n;
    puzzle[r][c] = 0;
    if (solve(puzzle, s).count === 1) out++;
    else puzzle[r][c] = solution[r][c];
  }
  return { size: s, puzzle, solution, blanks: out };
}

/** The squares that hold a value that is also in their row, column or block. */
export function clashes(g: Grid, s: Size): Array<[number, number]> {
  const out: Array<[number, number]> = [];
  for (let r = 0; r < s.n; r++) for (let c = 0; c < s.n; c++) if (g[r][c] && peers(s, r, c).some(([i, j]) => g[i][j] === g[r][c])) out.push([r, c]);
  return out;
}

export interface Hint {
  row: number;
  col: number;
  value: number;
  /** why: the squares whose values leave only this one */
  because: Array<[number, number]>;
}

/**
 * The next thing to work out: of the squares that are empty (or wrong), the
 * one with the fewest values left. Wrong entries are ignored, as if empty.
 */
export function hintFor(current: Grid, solution: Grid, s: Size): Hint | null {
  const right: Grid = current.map((row, r) => row.map((v, c) => (v === solution[r][c] ? v : 0)));
  let best: { r: number; c: number; left: number } | null = null;
  for (let r = 0; r < s.n; r++) {
    for (let c = 0; c < s.n; c++) {
      if (right[r][c] !== 0) continue;
      const left = candidates(right, s, r, c).length;
      if (!best || left < best.left) best = { r, c, left };
    }
  }
  if (!best) return null;
  const value = solution[best.r][best.c];
  return { row: best.r, col: best.c, value, because: peers(s, best.r, best.c).filter(([i, j]) => right[i][j] !== 0) };
}

// ----- the questions -----

interface SudokuStep {
  size: Size;
  blanks: number;
  pictures: boolean;
}

const STEPS: SudokuStep[] = [
  { size: SIZE4, blanks: 5, pictures: true },
  { size: SIZE4, blanks: 7, pictures: true },
  { size: SIZE4, blanks: 9, pictures: false },
  { size: SIZE4, blanks: 11, pictures: false },
  { size: SIZE6, blanks: 12, pictures: false },
  { size: SIZE6, blanks: 16, pictures: false },
  { size: SIZE6, blanks: 20, pictures: false },
  { size: SIZE6, blanks: 24, pictures: false },
];

export const sudokuStep = (tier: number): SudokuStep => STEPS[Math.max(1, Math.min(STEPS.length, Math.round(tier))) - 1];

function sudokuQuestion(tier: number, rnd: Rnd): Question {
  const step = sudokuStep(tier);
  const s = step.size;
  const p = makePuzzle(s, step.blanks, rnd);
  const words = shuffle(group('animals').words, rnd).slice(0, s.n);
  const face = (v: number): Node => (step.pictures ? pic(word(words[v - 1]).pic) : h('span', { class: 'su-num' }, String(v)));
  let box: HTMLElement;
  return {
    show(host) {
      box = h('div', { class: `su n${s.n}` });
      host.append(box);
    },
    say: [t(step.pictures ? 'suAskPics' : 'suAskNums')],
    answer: {
      kind: 'custom',
      key: `sudoku:${p.solution.flat().join('')}:${p.puzzle.flat().map((v) => (v ? 1 : 0)).join('')}`,
      mount(_host: HTMLElement, ctl: AnswerCtl): CustomView {
        const now = copy(p.puzzle);
        let selected: [number, number] | null = null;
        const grid = h('div', { class: `su-grid n${s.n}`, style: `--n:${s.n}` });
        const cells: HTMLButtonElement[][] = [];
        for (let r = 0; r < s.n; r++) {
          const row: HTMLButtonElement[] = [];
          for (let c = 0; c < s.n; c++) {
            const fixed = p.puzzle[r][c] !== 0;
            const b = h('button', {
              class: `su-cell${fixed ? ' fixed' : ''}${c % s.bc === s.bc - 1 && c < s.n - 1 ? ' edge-r' : ''}${r % s.br === s.br - 1 && r < s.n - 1 ? ' edge-b' : ''}`,
              type: 'button',
              'data-r': r,
              'data-c': c,
            });
            if (fixed) b.append(face(p.puzzle[r][c]));
            b.addEventListener('click', () => {
              if (ctl.locked || fixed) {
                if (!ctl.locked && fixed) sfx('tap');
                return;
              }
              sfx('tap');
              select(r, c);
            });
            grid.append(b);
            row.push(b);
          }
          cells.push(row);
        }
        const show = () => {
          for (let r = 0; r < s.n; r++) {
            for (let c = 0; c < s.n; c++) {
              if (p.puzzle[r][c] !== 0) continue;
              const b = cells[r][c];
              b.replaceChildren(...(now[r][c] ? [face(now[r][c])] : []));
              b.classList.toggle('filled', now[r][c] !== 0);
              b.classList.toggle('on', selected?.[0] === r && selected?.[1] === c);
            }
          }
        };
        const select = (r: number, c: number) => {
          selected = [r, c];
          cells.flat().forEach((b) => b.classList.remove('hintline', 'clash'));
          show();
        };
        const place = (v: number) => {
          if (ctl.locked || !selected) return;
          const [r, c] = selected;
          now[r][c] = v;
          selected = null;
          cells.flat().forEach((b) => b.classList.remove('hintline', 'clash'));
          show();
          // a duplicate is marked softly, at once
          for (const [i, j] of clashes(now, s)) cells[i][j].classList.add('clash');
          check();
        };
        const check = () => {
          if (now.flat().includes(0)) return;
          if (now.every((row, r) => row.every((v, c) => v === p.solution[r][c]))) {
            grid.classList.add('done');
            ctl.right();
            return;
          }
          for (const [i, j] of clashes(now, s)) cells[i][j].classList.add('clash');
          // the ones that are wrong are taken out again; the rest stays
          ctl.wrong();
          if (!ctl.locked) {
            setTimeout(() => {
              for (let r = 0; r < s.n; r++) for (let c = 0; c < s.n; c++) if (now[r][c] !== p.solution[r][c] && p.puzzle[r][c] === 0 && cells[r][c].classList.contains('clash')) now[r][c] = 0;
              cells.flat().forEach((b) => b.classList.remove('clash'));
              show();
            }, 900);
          }
        };

        const palette = h('div', { class: `su-palette n${s.n}` });
        for (let v = 1; v <= s.n; v++) {
          const b = button('su-key', () => place(v), face(v));
          b.dataset.value = String(v);
          palette.append(b);
        }
        const erase = button('round su-erase', () => {
          if (ctl.locked || !selected) return;
          now[selected[0]][selected[1]] = 0;
          show();
        }, icon('erase'));
        erase.setAttribute('aria-label', 'Erase');
        const hint = button('round su-hint', () => {
          if (ctl.locked) return;
          const hnt = hintFor(now, p.solution, s);
          if (!hnt) return;
          ctl.discount(0.7);
          now[hnt.row][hnt.col] = hnt.value;
          selected = null;
          show();
          cells.flat().forEach((b) => b.classList.remove('hintline', 'clash'));
          for (const [i, j] of hnt.because) cells[i][j].classList.add('hintline');
          cells[hnt.row][hnt.col].classList.add('hinted');
          check();
        }, pic('light-bulb'));
        hint.dataset.action = 'hint';
        hint.setAttribute('aria-label', 'Hint');
        box.append(grid, h('div', { class: 'su-tools' }, palette, h('div', { class: 'su-row2' }, erase, hint)));
        show();
        return {
          reveal() {
            for (let r = 0; r < s.n; r++) for (let c = 0; c < s.n; c++) now[r][c] = p.solution[r][c];
            selected = null;
            show();
            cells.flat().forEach((b) => b.classList.remove('hintline', 'clash'));
            cells.flat().forEach((b) => !b.classList.contains('fixed') && b.classList.add('shown'));
          },
        };
      },
    },
    explain: [t('suOnce')],
    seconds: 40 + 8 * step.blanks,
  };
}

export const sudokuQuiz: QuizSpec = { game: 'sudoku', bands: SUDOKU_BANDS, length: () => 3, make: (tier, rnd) => sudokuQuestion(tier, rnd) };
