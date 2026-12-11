// Games for two, side by side on one tablet. Each child plays at their own
// level: the little one counts while the big one multiplies, and they can
// still race each other fairly. Nothing here knows about the screen.
import { GROUP } from '../../content/groups';
import { WORDS } from '../../content/words';
import type { Avatar, Lang } from '../../i18n';
import type { Challenge, GradeBand, Level } from '../../levels';

export type Rnd = () => number;

/** The games for two. */
export const DUEL_GAMES = ['tug', 'eyes', 'pairs2', 'four', 'seek2'] as const;
export type DuelGame = (typeof DUEL_GAMES)[number];

/** Who sits on a side: a child with a profile, or a friend who is visiting. */
export interface Player {
  /** the profile, or null for a visiting friend (nothing is stored for a visitor) */
  id: string | null;
  name: string;
  animal: Avatar;
  colour: string;
  lang: Lang;
  age: GradeBand;
  challenge: Challenge;
}

const AGE_ORDER: Record<GradeBand, number> = { '1': 0, '2-3': 1, '4-5': 2, '6-7': 3 };
const STEP: Record<Challenge, number> = { gentle: 0, normal: 1, hard: 2 };

export const younger = (a: GradeBand, b: GradeBand): boolean => AGE_ORDER[a] < AGE_ORDER[b];
export const youngest = (a: GradeBand, b: GradeBand): GradeBand => (younger(b, a) ? b : a);

const int = (rnd: Rnd, lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
const pick = <T>(list: readonly T[], rnd: Rnd): T => list[Math.floor(rnd() * list.length)];
function shuffled<T>(list: readonly T[], rnd: Rnd): T[] {
  const out = list.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// ----- the tug of war: sums at each child's own level -----

export interface TugTask {
  /** the sum as it is written, e.g. "7 + 5"; empty for the youngest, who count */
  text: string;
  /** for the youngest: this many of a picture to count */
  count?: { pic: string; n: number };
  answer: number;
  /** three numbers to choose from, the answer among them */
  options: number[];
}

/** Things that are easy to count. */
export const COUNT_PICS = ['apple', 'ball', 'duck', 'fish', 'star', 'banana', 'cat', 'dog', 'car', 'egg'];

/** The points to win the race to find things. */
export const SEEK_WIN = 5;

/** How far the rope has to be pulled to win, and how long a match may last (seconds). */
export const TUG_WIN = 5;
export const TUG_SECONDS = 120;

function options(answer: number, near: number[], rnd: Rnd): number[] {
  const wrong: number[] = [];
  for (const n of shuffled(near, rnd)) {
    if (n !== answer && n >= 0 && !wrong.includes(n)) wrong.push(n);
    if (wrong.length === 2) break;
  }
  // (always enough: answer + 1 and answer + 2 are never the answer)
  for (let k = 1; wrong.length < 2; k++) if (!wrong.includes(answer + k)) wrong.push(answer + k);
  return shuffled([answer, ...wrong], rnd);
}

export function tugTask(level: Level, rnd: Rnd): TugTask {
  const step = STEP[level.challenge];
  if (level.age === '1') {
    const n = int(rnd, 1, [5, 8, 10][step]);
    return { text: '', count: { pic: pick(COUNT_PICS, rnd), n }, answer: n, options: options(n, [n - 1, n + 1, n - 2, n + 2], rnd) };
  }
  if (level.age === '2-3') {
    const kind = step === 0 ? 'plus' : step === 1 ? pick(['plus', 'minus'], rnd) : pick(['plus', 'minus', 'times'], rnd);
    if (kind === 'times') {
      const a = pick([2, 5, 10], rnd);
      const b = int(rnd, 1, 10);
      return { text: `${b} × ${a}`, answer: a * b, options: options(a * b, [a * (b + 1), a * (b - 1), a * b + 1, a * b - 1], rnd) };
    }
    const top = [10, 20, 50][step];
    if (kind === 'plus') {
      const a = int(rnd, 1, top - 1);
      const b = int(rnd, 1, top - a);
      return { text: `${a} + ${b}`, answer: a + b, options: options(a + b, [a + b - 1, a + b + 1, a + b + 2, a + b - 2, a + b + 10], rnd) };
    }
    const a = int(rnd, 2, top);
    const b = int(rnd, 1, a - 1);
    return { text: `${a} − ${b}`, answer: a - b, options: options(a - b, [a - b - 1, a - b + 1, a - b + 2, a - b - 2, a - b + 10], rnd) };
  }
  // 9 to 11: the times tables, sharing, and big sums in the head
  const kind = step === 0 ? 'times' : step === 1 ? pick(['times', 'times', 'share'], rnd) : pick(['times', 'share', 'big'], rnd);
  if (kind === 'big') {
    const plus = rnd() < 0.5;
    const a = int(rnd, 21, 79);
    const b = plus ? int(rnd, 11, 99 - a) : int(rnd, 11, a - 5);
    const answer = plus ? a + b : a - b;
    return { text: plus ? `${a} + ${b}` : `${a} − ${b}`, answer, options: options(answer, [answer + 10, answer - 10, answer + 1, answer - 1, answer + 2], rnd) };
  }
  const a = step === 0 ? pick([2, 3, 4, 5, 10], rnd) : int(rnd, 2, step === 2 ? 12 : 10);
  const b = int(rnd, 2, step === 2 ? 12 : 10);
  if (kind === 'share') return { text: `${a * b} ÷ ${a}`, answer: b, options: options(b, [b + 1, b - 1, b + 2, b - 2, a], rnd) };
  return { text: `${a} × ${b}`, answer: a * b, options: options(a * b, [a * (b + 1), a * (b - 1), (a + 1) * b, (a - 1) * b, a * b + 2], rnd) };
}

// ----- quick eyes: find the picture -----

export interface EyesBoard {
  /** the word to find */
  target: string;
  /** how the target is shown: as its picture, as its word, or as its word in the other language */
  show: 'pic' | 'word' | 'other';
  /** the pictures to search, the target among them */
  cells: string[];
}

/** How many right finds win the race. */
export const EYES_WIN = 7;

/** The size of the board for a level. */
export function eyesSize(level: Level): number {
  const step = STEP[level.challenge];
  return level.age === '1' ? [3, 4, 6][step] : level.age === '2-3' ? [6, 9, 12][step] : [9, 12, 16][step];
}

const ANIMALS = GROUP.get('animals')!.words;
const EYES_POOL: string[] = [...new Set(['animals', 'food', 'vehicles', 'clothes', 'toys'].flatMap((g) => GROUP.get(g)!.words))];

/**
 * A board for one child. The youngest look for the same picture; from 6 the
 * target is a written word; the oldest get the word in the other language,
 * and pictures that are all of one kind.
 */
export function eyesBoard(level: Level, rnd: Rnd, not?: string): EyesBoard {
  const size = eyesSize(level);
  const pool = (level.age === '4-5' || level.age === '6-7') ? ANIMALS : EYES_POOL;
  const byId = new Map(WORDS.map((w) => [w.id, w]));
  // (two words that are written the same in a language cannot be told apart by their word)
  const usable = pool.filter((id) => byId.has(id));
  let cells = shuffled(usable, rnd).slice(0, size);
  let target = pick(cells, rnd);
  for (let guard = 0; target === not && guard < 20; guard++) {
    cells = shuffled(usable, rnd).slice(0, size);
    target = pick(cells, rnd);
  }
  return { target, show: level.age === '1' ? 'pic' : level.age === '2-3' ? 'word' : 'other', cells };
}

// ----- memory for two: one board, turns -----

/** Pairs on the board, by the age of the youngest of the two. */
export const PAIRS_FOR: Record<GradeBand, number> = { '1': 6, '2-3': 8, '4-5': 10, '6-7': 10 };

export function pairsDeck(age: GradeBand, rnd: Rnd): string[] {
  const words = shuffled(EYES_POOL, rnd).slice(0, PAIRS_FOR[age]);
  return shuffled([...words, ...words], rnd);
}

/**
 * A child who is in a younger age group than the other gets a second try
 * when the first two cards of a turn do not match.
 */
export function triesATurn(mine: GradeBand, other: GradeBand): number {
  return younger(mine, other) ? 2 : 1;
}

// ----- four in a row -----

export interface FourRules {
  cols: number;
  rows: number;
  /** how many in a row each of the two needs */
  need: [number, number];
}

/**
 * The youngest need only three in a row against an older child. Two of the
 * youngest play three in a row on a small board.
 */
export function fourRules(a: GradeBand, b: GradeBand): FourRules {
  if (a === '1' && b === '1') return { cols: 5, rows: 4, need: [3, 3] };
  return { cols: 7, rows: 6, need: [a === '1' ? 3 : 4, b === '1' ? 3 : 4] };
}

/** The board: columns of discs, from the bottom up; 0 or 1 for whose disc it is. */
export type FourBoard = number[][];

export const newBoard = (rules: FourRules): FourBoard => Array.from({ length: rules.cols }, () => []);

/** Drops a disc; returns the row it came to rest in, or -1 when the column is full. */
export function drop(board: FourBoard, rules: FourRules, col: number, player: number): number {
  if (col < 0 || col >= rules.cols || board[col].length >= rules.rows) return -1;
  board[col].push(player);
  return board[col].length - 1;
}

export const boardFull = (board: FourBoard, rules: FourRules): boolean => board.every((c) => c.length >= rules.rows);

/** The line that wins for a player, if there is one: its cells as [column, row]. */
export function winningLine(board: FourBoard, rules: FourRules, player: number): Array<[number, number]> | null {
  const need = rules.need[player];
  const at = (c: number, r: number) => (c >= 0 && c < rules.cols && r >= 0 && r < rules.rows ? board[c][r] : undefined);
  for (let c = 0; c < rules.cols; c++) {
    for (let r = 0; r < rules.rows; r++) {
      if (at(c, r) !== player) continue;
      for (const [dc, dr] of [[1, 0], [0, 1], [1, 1], [1, -1]]) {
        const line: Array<[number, number]> = [];
        for (let k = 0; k < need && at(c + dc * k, r + dr * k) === player; k++) line.push([c + dc * k, r + dr * k]);
        if (line.length === need) return line;
      }
    }
  }
  return null;
}

// ----- stars -----

export type Outcome = 'win' | 'lose' | 'draw';

/** Matches a day that earn stars; after that it is just for fun (so that the farm is not filled by playing tag). */
export const DUEL_STARS_A_DAY = 5;

/** The stars for a match: two for the winner, one for the other, two each for a draw. */
export function duelStars(outcome: Outcome, matchesToday: number): number {
  if (matchesToday >= DUEL_STARS_A_DAY) return 0;
  return outcome === 'lose' ? 1 : 2;
}
