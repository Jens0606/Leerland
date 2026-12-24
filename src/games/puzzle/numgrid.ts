// "Number grids": number pyramids, magic squares and grids with the sums of
// their rows and columns. Some of the numbers are missing, and every puzzle
// can be worked out step by step (a line with one number missing gives it
// away), which the generator checks.
import { t } from '../../i18n';
import type { TierBands } from '../../levels';
import { sfx } from '../../sfx';
import { button, h, icon, pick, shuffle } from '../../ui/dom';
import { between, coin, questionText } from '../kit';
import type { AnswerCtl, CustomView, Question, QuizSpec, Rnd } from '../quiz';

export const NUMGRID_BANDS: TierBands = { '3-5': [1, 1], '6-8': [1, 5], '9-11': [4, 9] };

/** coef[0] * x[vars[0]] + coef[1] * x[vars[1]] + ... = total */
export interface Eq {
  vars: number[];
  coef: number[];
  total: number;
}

/** Fills in everything that follows from an equation with only one number unknown. Returns the numbers found. */
export function propagate(eqs: Eq[], known: Array<number | null>): Array<number | null> {
  const x = [...known];
  for (let again = true; again; ) {
    again = false;
    for (const e of eqs) {
      const unknown = e.vars.filter((v) => x[v] === null);
      if (unknown.length !== 1) continue;
      const k = e.vars.indexOf(unknown[0]);
      let rest = e.total;
      e.vars.forEach((v, i) => {
        if (i !== k) rest -= e.coef[i] * x[v]!;
      });
      x[unknown[0]] = rest / e.coef[k];
      again = true;
    }
  }
  return x;
}

/** Takes numbers away, one by one, for as long as the rest can still be worked out. */
export function thin(values: number[], eqs: Eq[], blanks: number, rnd: Rnd): boolean[] {
  const given = values.map(() => true);
  let out = 0;
  for (const i of shuffle([...values.keys()], rnd)) {
    if (out >= blanks) break;
    given[i] = false;
    const known = values.map((v, k) => (given[k] ? v : null));
    const all = propagate(eqs, known);
    if (all.every((v, k) => v === values[k])) out++;
    else given[i] = true;
  }
  return given;
}

// ----- pyramids -----

/** Cell number of the place in row `i` (from the top), column `j`. */
const pyr = (i: number, j: number) => (i * (i + 1)) / 2 + j;

export interface NumPuzzle {
  kind: 'pyramid' | 'magic' | 'sums';
  /** all the numbers */
  values: number[];
  given: boolean[];
  eqs: Eq[];
  /** pyramid: rows; otherwise the size of the square */
  size: number;
  /** magic: what every line makes */
  sum?: number;
  /** sums: what the rows and columns make */
  rows?: number[];
  cols?: number[];
}

export function pyramid(levels: number, lo: number, hi: number, blanks: number, rnd: Rnd): NumPuzzle {
  const values: number[] = Array(pyr(levels - 1, levels - 1) + 1).fill(0);
  for (let j = 0; j < levels; j++) values[pyr(levels - 1, j)] = between(rnd, lo, hi);
  for (let i = levels - 2; i >= 0; i--) for (let j = 0; j <= i; j++) values[pyr(i, j)] = values[pyr(i + 1, j)] + values[pyr(i + 1, j + 1)];
  const eqs: Eq[] = [];
  for (let i = 0; i < levels - 1; i++) for (let j = 0; j <= i; j++) eqs.push({ vars: [pyr(i, j), pyr(i + 1, j), pyr(i + 1, j + 1)], coef: [1, -1, -1], total: 0 });
  return { kind: 'pyramid', values, given: thin(values, eqs, blanks, rnd), eqs, size: levels };
}

// ----- magic squares -----

const LO_SHU = [[2, 7, 6], [9, 5, 1], [4, 3, 8]];
const DURER = [[16, 3, 2, 13], [5, 10, 11, 8], [9, 6, 7, 12], [4, 15, 14, 1]];

/** A square turned or flipped in one of the eight ways. */
function turned(sq: number[][], way: number): number[][] {
  const n = sq.length;
  let g = sq.map((r) => [...r]);
  for (let i = 0; i < way % 4; i++) g = g.map((row, r) => row.map((_, c) => g[n - 1 - c][r]));
  return way >= 4 ? g.map((r) => [...r].reverse()) : g;
}

export function magic(n: 3 | 4, times: number, plus: number, blanks: number, rnd: Rnd): NumPuzzle {
  const base = turned(n === 3 ? LO_SHU : DURER, between(rnd, 0, 7));
  const values = base.flat().map((v) => v * times + plus);
  const sum = values.slice(0, n).reduce((a, b) => a + b, 0);
  const line = (cells: number[]): Eq => ({ vars: cells, coef: cells.map(() => 1), total: sum });
  const idx = (r: number, c: number) => r * n + c;
  const eqs: Eq[] = [];
  for (let k = 0; k < n; k++) {
    eqs.push(line(Array.from({ length: n }, (_, c) => idx(k, c))), line(Array.from({ length: n }, (_, r) => idx(r, k))));
  }
  eqs.push(line(Array.from({ length: n }, (_, k) => idx(k, k))), line(Array.from({ length: n }, (_, k) => idx(k, n - 1 - k))));
  return { kind: 'magic', values, given: thin(values, eqs, blanks, rnd), eqs, size: n, sum };
}

// ----- grids with the sums of the rows and columns -----

export function sumsGrid(n: number, lo: number, hi: number, blanks: number, rnd: Rnd): NumPuzzle {
  const values = Array.from({ length: n * n }, () => between(rnd, lo, hi));
  const rows = Array.from({ length: n }, (_, r) => values.slice(r * n, r * n + n).reduce((a, b) => a + b, 0));
  const cols = Array.from({ length: n }, (_, c) => values.filter((_, i) => i % n === c).reduce((a, b) => a + b, 0));
  const eqs: Eq[] = [];
  for (let k = 0; k < n; k++) {
    eqs.push({ vars: Array.from({ length: n }, (_, c) => k * n + c), coef: Array(n).fill(1), total: rows[k] });
    eqs.push({ vars: Array.from({ length: n }, (_, r) => r * n + k), coef: Array(n).fill(1), total: cols[k] });
  }
  return { kind: 'sums', values, given: thin(values, eqs, blanks, rnd), eqs, size: n, rows, cols };
}

/** The puzzle for a step of the game. */
export function numPuzzle(tier: number, rnd: Rnd): NumPuzzle {
  switch (Math.max(1, Math.min(9, Math.round(tier)))) {
    case 1: return pyramid(3, 1, 5, 2, rnd);
    case 2: return coin(rnd) ? magic(3, 1, 0, 2, rnd) : pyramid(3, 1, 6, 2, rnd);
    case 3: return coin(rnd) ? magic(3, 1, 0, 3, rnd) : pyramid(3, 2, 9, 3, rnd);
    case 4: return coin(rnd) ? sumsGrid(3, 1, 9, 3, rnd) : magic(3, 1, between(rnd, 1, 4), 3, rnd);
    case 5: return coin(rnd) ? magic(3, 2, 0, 4, rnd) : pyramid(4, 1, 6, 4, rnd);
    case 6: return coin(rnd) ? pyramid(4, 2, 9, 5, rnd) : sumsGrid(3, 2, 12, 4, rnd);
    case 7: return coin(rnd) ? sumsGrid(3, 5, 20, 5, rnd) : pyramid(4, 3, 15, 6, rnd);
    case 8: return coin(rnd) ? magic(4, 1, 0, 5, rnd) : pyramid(5, 1, 6, 6, rnd);
    default: return coin(rnd) ? magic(4, pick([1, 2], rnd), between(rnd, 0, 3), 7, rnd) : pyramid(5, 2, 9, 8, rnd);
  }
}

// ----- on the screen -----

function numQuestion(tier: number, rnd: Rnd): Question {
  const p = numPuzzle(tier, rnd);
  const blanks = p.values.map((_, i) => i).filter((i) => !p.given[i]);
  const n = p.size;
  let box: HTMLElement;
  const ask = p.kind === 'pyramid' ? 'ngPyramid' : p.kind === 'magic' ? 'ngMagic' : 'ngSums';
  return {
    show(host) {
      // (the rows of cells, for the size that fits the height of the screen)
      box = h('div', { class: `ng ng-${p.kind}`, style: `--rows:${p.kind === 'sums' ? n + 1 : n}` });
      host.append(questionText(t(ask)), box);
    },
    say: [t(ask)],
    answer: {
      kind: 'custom',
      key: `magic:${p.kind}:${blanks.map((i) => p.values[i]).join(',')}`,
      mount(_host: HTMLElement, ctl: AnswerCtl): CustomView {
        const entered: Array<string> = p.values.map((v, i) => (p.given[i] ? String(v) : ''));
        let selected = blanks[0];
        const cells: HTMLElement[] = p.values.map((v, i) => {
          const c = h('button', { class: `ng-cell${p.given[i] ? ' fixed' : ''}`, type: 'button', 'data-i': i }, p.given[i] ? String(v) : '');
          c.addEventListener('click', () => {
            if (ctl.locked || p.given[i]) return;
            sfx('tap');
            selected = i;
            show();
          });
          return c;
        });
        const show = () => {
          cells.forEach((c, i) => {
            if (p.given[i]) return;
            c.textContent = entered[i];
            c.classList.toggle('on', i === selected);
            c.classList.toggle('filled', entered[i] !== '');
          });
        };
        let board: HTMLElement;
        if (p.kind === 'pyramid') {
          board = h('div', { class: 'ng-pyramid' }, ...Array.from({ length: n }, (_, i) => h('div', { class: 'ng-row' }, ...Array.from({ length: i + 1 }, (_, j) => cells[pyr(i, j)]))));
        } else if (p.kind === 'magic') {
          board = h('div', { class: 'ng-square', style: `--n:${n}` }, ...cells);
        } else {
          const side = h('div', { class: 'ng-square sums', style: `--n:${n + 1}` });
          for (let r = 0; r < n; r++) {
            for (let c = 0; c < n; c++) side.append(cells[r * n + c]);
            side.append(h('span', { class: 'ng-sum' }, `= ${p.rows![r]}`));
          }
          for (let c = 0; c < n; c++) side.append(h('span', { class: 'ng-sum' }, `= ${p.cols![c]}`));
          board = side;
        }
        const key = (d: string) => {
          if (ctl.locked || !blanks.includes(selected)) return;
          if (entered[selected].length < 3) entered[selected] = entered[selected] === '0' ? d : entered[selected] + d;
          show();
        };
        const pad = h('div', { class: 'ng-pad' });
        for (const d of ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0']) {
          const b = button('ng-key', () => key(d), d);
          b.dataset.key = d;
          pad.append(b);
        }
        const erase = button('ng-key ng-erase', () => {
          if (ctl.locked || !blanks.includes(selected)) return;
          entered[selected] = entered[selected].slice(0, -1);
          show();
        }, icon('erase'));
        erase.setAttribute('aria-label', 'Erase');
        const ok = button('ng-key ng-ok', () => {
          if (ctl.locked) return;
          if (blanks.some((i) => entered[i] === '')) {
            // something is still empty: the next empty place is chosen
            selected = blanks.find((i) => entered[i] === '')!;
            show();
            return;
          }
          if (blanks.every((i) => Number(entered[i]) === p.values[i])) {
            board.classList.add('done');
            ctl.right();
            return;
          }
          // the wrong numbers are taken out again; the right ones stay
          for (const i of blanks) {
            if (Number(entered[i]) !== p.values[i]) {
              entered[i] = '';
              cells[i].classList.add('nope');
              setTimeout(() => cells[i].classList.remove('nope'), 450);
            }
          }
          selected = blanks.find((i) => entered[i] === '')!;
          show();
          ctl.wrong();
        }, icon('check'));
        ok.setAttribute('aria-label', 'OK');
        ok.dataset.action = 'ok';
        pad.append(erase, ok);
        const sumNote = p.kind === 'magic' ? h('div', { class: 'ng-note' }, `= ${p.sum}`) : null;
        box.append(...(sumNote ? [h('div', { class: 'ng-with' }, board, sumNote)] : [board]), pad);
        show();
        return {
          reveal() {
            blanks.forEach((i) => {
              entered[i] = String(p.values[i]);
              cells[i].classList.add('shown');
            });
            selected = -1;
            show();
          },
        };
      },
    },
    explain: [t('ngWhy')],
    seconds: 30 + 12 * blanks.length,
  };
}

export const numgridQuiz: QuizSpec = { game: 'magic', bands: NUMGRID_BANDS, length: () => 3, make: (tier, rnd) => numQuestion(tier, rnd) };
