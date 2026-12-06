// "Brain teasers": which picture is missing from the grid, little sudokus
// with pictures and with numbers, and which one is the heaviest on the
// scales. Ten steps.
import { group } from '../../content/groups';
import { word } from '../../content/words';
import { lang, t } from '../../i18n';
import type { TierBands } from '../../levels';
import { h, pic, pick, shuffle } from '../../ui/dom';
import { between, coin } from '../kit';
import type { Option, Question, QuizSpec, Rnd } from '../quiz';
import { COLOURS, SHAPES, shape, type ShapeId } from './draw';

export const LOGIC_BANDS: TierBands = { '3-5': [1, 2], '6-8': [2, 6], '9-11': [5, 10] };

// ----- squares in which everything comes once in a row and a column -----

/** n different things (0 to n - 1), each once in every row and every column. */
export function latin(n: number, rnd: Rnd): number[][] {
  const rows = shuffle([...Array(n).keys()], rnd);
  const cols = shuffle([...Array(n).keys()], rnd);
  const names = shuffle([...Array(n).keys()], rnd);
  return rows.map((r) => cols.map((c) => names[(r + c) % n]));
}

/** A finished sudoku of four by four: rows, columns and the four blocks of two by two. */
export function sudoku4(rnd: Rnd): number[][] {
  let g = [[0, 1, 2, 3], [2, 3, 0, 1], [1, 0, 3, 2], [3, 2, 1, 0]];
  const names = shuffle([0, 1, 2, 3], rnd);
  g = g.map((row) => row.map((v) => names[v]));
  const order = () => {
    const bands = coin(rnd) ? [0, 1] : [1, 0];
    return bands.flatMap((b) => (coin(rnd) ? [b * 2, b * 2 + 1] : [b * 2 + 1, b * 2]));
  };
  const rows = order();
  const cols = order();
  g = rows.map((r) => cols.map((c) => g[r][c]));
  return coin(rnd) ? g : g[0].map((_, c) => g.map((row) => row[c]));
}

export type Grid = Array<Array<number | null>>;

/** What a square of a sudoku can still be, going only by its own row, column and block. */
export function candidates(g: Grid, row: number, col: number, blocks: boolean): number[] {
  const n = g.length;
  const used = new Set<number>();
  for (let i = 0; i < n; i++) {
    const a = g[row][i], b = g[i][col];
    if (a !== null) used.add(a);
    if (b !== null) used.add(b);
  }
  if (blocks) {
    const r0 = row - (row % 2), c0 = col - (col % 2);
    for (let r = r0; r < r0 + 2; r++) for (let c = c0; c < c0 + 2; c++) if (g[r][c] !== null) used.add(g[r][c]!);
  }
  return [...Array(n).keys()].filter((v) => !used.has(v));
}

/** In how many ways the grid can be finished (counted up to `limit`). */
export function solutions(g: Grid, blocks: boolean, limit = 2): number {
  const n = g.length;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (g[r][c] !== null) continue;
      let count = 0;
      for (const v of candidates(g, r, c, blocks)) {
        g[r][c] = v;
        count += solutions(g, blocks, limit - count);
        g[r][c] = null;
        if (count >= limit) break;
      }
      return count;
    }
  }
  return 1;
}

export interface GridPuzzle {
  cells: Grid;
  ask: [row: number, col: number];
  answer: number;
  blocks: boolean;
}

/**
 * Takes squares out of a finished grid, as long as there is still only one
 * way to finish it. The square that is asked can be read off directly
 * (`direct`), or needs a step of thinking first.
 */
export function gridPuzzle(full: number[][], blanks: number, blocks: boolean, direct: boolean, rnd: Rnd): GridPuzzle {
  const n = full.length;
  for (let attempt = 0; attempt < 40; attempt++) {
    const cells: Grid = full.map((row) => [...row]);
    const all = shuffle([...Array(n * n).keys()], rnd);
    let out = 0;
    for (const i of all) {
      if (out >= blanks) break;
      const r = Math.floor(i / n), c = i % n;
      cells[r][c] = null;
      if (solutions(cells, blocks) === 1) out++;
      else cells[r][c] = full[r][c];
    }
    const empty = all.map((i): [number, number] => [Math.floor(i / n), i % n]).filter(([r, c]) => cells[r][c] === null);
    const easy = empty.filter(([r, c]) => candidates(cells, r, c, blocks).length === 1);
    const hard = empty.filter(([r, c]) => candidates(cells, r, c, blocks).length > 1);
    const ask = direct ? easy[0] : (hard[0] ?? easy[0]);
    if (ask) return { cells, ask, answer: full[ask[0]][ask[1]], blocks };
  }
  // never reached in practice: one empty square can always be read off
  const cells: Grid = full.map((row) => [...row]);
  cells[0][0] = null;
  return { cells, ask: [0, 0], answer: full[0][0], blocks };
}

// ----- which one is the heaviest -----

export interface Scales {
  /** pairs of things on a scale: the first one is the heavier */
  shown: Array<[number, number]>;
  heaviest: boolean;
  answer: number;
  count: number;
}

/** `count` things in a secret order of weight, and scales that give it away. */
export function scales(count: number, rnd: Rnd): Scales {
  // order[0] is the heaviest
  const order = shuffle([...Array(count).keys()], rnd);
  const shown: Array<[number, number]> = [];
  for (let i = 0; i + 1 < count; i++) shown.push([order[i], order[i + 1]]);
  const heaviest = coin(rnd);
  return { shown: shuffle(shown, rnd), heaviest, answer: heaviest ? order[0] : order[count - 1], count };
}

// ----- the pictures -----

interface Token {
  shape: ShapeId;
  colour: string;
  count: number;
}

const sameToken = (a: Token, b: Token) => a.shape === b.shape && a.colour === b.colour && a.count === b.count;

function drawToken(tk: Token): Node {
  if (tk.count === 1) return shape(tk.shape, tk.colour);
  const box = h('span', { class: `token-set c${tk.count}` });
  for (let i = 0; i < tk.count; i++) box.append(shape(tk.shape, tk.colour));
  return box;
}

function grid(n: number, cells: Array<Node | string | null>, ask: number, cls = ''): HTMLElement {
  const g = h('div', { class: `logic-grid g${n} ${cls}`.trim() });
  cells.forEach((c, i) => {
    const cell = h('span', { class: i === ask ? 'logic-cell hole' : c === null ? 'logic-cell blank' : 'logic-cell' }, i === ask ? '?' : c);
    g.append(cell);
  });
  return g;
}

/** A grid of shapes: every row has its own shape, every column its own colour (and number). */
function matrixQuestion(n: number, counted: boolean, rnd: Rnd): Question {
  const forms = shuffle(SHAPES.slice(0, 8), rnd).slice(0, n);
  const colours = shuffle(COLOURS, rnd).slice(0, n);
  const counts = counted ? latin(n, rnd) : null;
  const at = (r: number, c: number): Token => ({ shape: forms[r].id, colour: colours[c].hex, count: counts ? counts[r][c] + 1 : 1 });
  const ar = between(rnd, n === 2 ? 1 : 0, n - 1), ac = between(rnd, n === 2 ? 1 : 0, n - 1);
  const answer = at(ar, ac);
  const cells = () => {
    const out: Node[] = [];
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) out.push(drawToken(at(r, c)));
    return out;
  };
  // wrong answers: right in all but one thing
  const otherRow = (ar + 1 + between(rnd, 0, n - 2)) % n;
  const otherCol = (ac + 1 + between(rnd, 0, n - 2)) % n;
  const wrong: Token[] = [
    { ...answer, shape: forms[otherRow].id },
    { ...answer, colour: colours[otherCol].hex },
    counted ? { ...answer, count: (answer.count % n) + 1 } : { shape: forms[otherRow].id, colour: colours[otherCol].hex, count: 1 },
  ].filter((w, i, list) => !sameToken(w, answer) && list.findIndex((o) => sameToken(o, w)) === i);
  const tokens = shuffle([answer, ...wrong], rnd);
  return {
    show: (host) => void host.append(grid(n, cells(), ar * n + ac, counted ? 'counted' : '')),
    say: [t('logicMissing')],
    answer: { kind: 'choice', cls: 'drawn-options', options: tokens.map((tk): Option => ({ draw: () => drawToken(tk) })), correct: tokens.indexOf(answer) },
    seconds: n === 2 ? 15 : 25,
  };
}

/** Two rows of two: the same picture twice in a row. */
function twinsQuestion(rnd: Rnd): Question {
  const [a, b, c] = shuffle([...group('animals').words, ...group('fruit').words], rnd);
  const options = shuffle([b, a, c], rnd);
  return {
    show: (host) => void host.append(grid(2, [a, a, b, b].map((w) => pic(word(w).pic)), 3)),
    say: [t('logicMissing')],
    answer: { kind: 'choice', options: options.map((w) => ({ pic: word(w).pic })), correct: options.indexOf(b) },
    explain: [t('itIs'), word(b)[lang()]],
    seconds: 15,
  };
}

/** A square of pictures or numbers in which each comes once in every row and column (and block). */
function onceQuestion(p: GridPuzzle, numbers: boolean, rnd: Rnd): Question {
  const n = p.cells.length;
  const words = shuffle([...group('animals').words], rnd).slice(0, n);
  const face = (v: number): Node | string => (numbers ? String(v + 1) : pic(word(words[v]).pic));
  const cells = () => p.cells.flat().map((v) => (v === null ? null : face(v)));
  const values = [...Array(n).keys()];
  const ask = numbers ? t('logicNumbers') : p.blocks ? t('logicSudoku') : t('logicOnce');
  return {
    show: (host) => void host.append(grid(n, cells(), p.ask[0] * n + p.ask[1], `${p.blocks ? 'blocks' : ''} ${numbers ? 'numbers' : ''}`.trim())),
    say: [ask],
    answer: {
      kind: 'choice',
      cls: numbers ? 'logic-numbers' : '',
      options: values.map((v): Option => (numbers ? { text: String(v + 1) } : { pic: word(words[v]).pic })),
      correct: p.answer,
    },
    explain: numbers ? [t('theAnswerIs'), String(p.answer + 1)] : [t('itIs'), word(words[p.answer])[lang()]],
    seconds: n === 3 ? 25 : 40,
  };
}

function scale(heavy: Node, light: Node): HTMLElement {
  return h('span', { class: 'scale' },
    h('span', { class: 'scale-beam' }, h('span', { class: 'pan heavy' }, heavy), h('span', { class: 'pan light' }, light)),
    h('span', { class: 'scale-foot' }));
}

function scalesQuestion(count: number, rnd: Rnd): Question {
  const s = scales(count, rnd);
  const colours = shuffle(COLOURS, rnd).slice(0, count);
  const form = pick(['square', 'circle'] as const, rnd);
  const thing = (i: number) => shape(form, colours[i].hex);
  return {
    show(host) {
      // the heavy side is drawn left or right, as it comes
      host.append(h('div', { class: `scales n${s.shown.length}` }, ...s.shown.map(([heavy, light]) => {
        const el = scale(thing(heavy), thing(light));
        if (coin(rnd)) el.classList.add('turned');
        return el;
      })));
    },
    say: [t(s.heaviest ? 'logicHeaviest' : 'logicLightest')],
    answer: { kind: 'choice', cls: 'drawn-options', options: colours.map((_, i): Option => ({ draw: () => thing(i) })), correct: s.answer },
    explain: [t('itIs'), t(colours[s.answer].name)],
    seconds: 20 + 5 * count,
  };
}

function logicQuestion(tier: number, rnd: Rnd): Question {
  switch (Math.max(1, Math.min(10, tier))) {
    case 1:
      return twinsQuestion(rnd);
    case 2:
      return matrixQuestion(2, false, rnd);
    case 3:
      return matrixQuestion(3, false, rnd);
    case 4:
      return onceQuestion(gridPuzzle(latin(3, rnd), 1, false, true, rnd), false, rnd);
    case 5:
      return coin(rnd) ? scalesQuestion(3, rnd) : onceQuestion(gridPuzzle(latin(3, rnd), 3, false, true, rnd), false, rnd);
    case 6:
      return onceQuestion(gridPuzzle(sudoku4(rnd), 5, true, true, rnd), false, rnd);
    case 7:
      return onceQuestion(gridPuzzle(sudoku4(rnd), 7, true, true, rnd), true, rnd);
    case 8:
      return coin(rnd) ? scalesQuestion(4, rnd) : matrixQuestion(3, true, rnd);
    case 9:
      return coin(rnd) ? matrixQuestion(3, true, rnd) : onceQuestion(gridPuzzle(sudoku4(rnd), 8, true, false, rnd), false, rnd);
    default:
      return onceQuestion(gridPuzzle(sudoku4(rnd), 10, true, false, rnd), true, rnd);
  }
}

export const logicQuiz: QuizSpec = { game: 'logic', bands: LOGIC_BANDS, length: (lv) => (lv.age === '3-5' ? 5 : 6), make: logicQuestion };
