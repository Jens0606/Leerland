// Word search: words hidden in a block of letters. The child drags a finger
// over the letters of a word; the word on the list is crossed out. Words that
// are not on the list but are in the block (and are real words) pay extra.
//
// Steps 1 to 7: from five by five with short words that run across and down,
// to eleven by eleven with long words that run in every direction, also
// backwards. At step 3 the words may also run slanting; at step 5 backwards.
import { ANSWER_LETTERS, spellWords } from '../content/spelling';
import { WORDS, type Word } from '../content/words';
import { hook } from '../hook';
import { lang, t, ui } from '../i18n';
import type { Level, TierBands } from '../levels';
import { sfx } from '../sfx';
import { say } from '../voice/player';
import { h, pic, pick, shuffle } from '../ui/dom';
import type { AnswerCtl, CustomView, Question, QuizSpec, Rnd } from './quiz';
import { Recent } from './recent';

export const SEARCH_BANDS: TierBands = { '3-5': [1, 2], '6-8': [2, 5], '9-11': [4, 7] };

/** For each step: size of the block, how many words, the shortest and longest word, hidden bonus words, and the ways words may run. */
export const SEARCH_STEPS: Record<number, { size: number; words: number; min: number; max: number; bonus: number; dirs: Dir[] }> = {
  1: { size: 5, words: 3, min: 3, max: 4, bonus: 0, dirs: [[0, 1], [1, 0]] },
  2: { size: 6, words: 4, min: 3, max: 5, bonus: 0, dirs: [[0, 1], [1, 0]] },
  3: { size: 7, words: 5, min: 3, max: 6, bonus: 1, dirs: [[0, 1], [1, 0], [1, 1]] },
  4: { size: 8, words: 5, min: 4, max: 7, bonus: 1, dirs: [[0, 1], [1, 0], [1, 1], [-1, 1]] },
  5: { size: 9, words: 6, min: 4, max: 8, bonus: 2, dirs: [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0]] },
  6: { size: 10, words: 7, min: 4, max: 9, bonus: 2, dirs: [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]] },
  7: { size: 11, words: 8, min: 5, max: 9, bonus: 3, dirs: [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]] },
};

/** A direction as a step down and a step across: [down, across]. */
export type Dir = readonly [number, number];

export interface Placed {
  id: string;
  text: string;
  row: number;
  col: number;
  dir: Dir;
}

export interface Search {
  size: number;
  /** the letters, row by row */
  grid: string[][];
  /** the words on the list */
  words: Placed[];
  /** hidden words that are not on the list */
  bonus: Placed[];
}

/** Plain words (a to z only) of the language, with their ids. */
export function searchPool(l: 'af' | 'en'): Array<{ id: string; text: string }> {
  return spellWords(l).map((w: Word) => ({ id: w.id, text: w[l].toLowerCase() })).filter((w) => w.text.length >= 3);
}

/** Every real word of the language that may be found as a bonus (plain, three letters or more). */
export function dictionary(l: 'af' | 'en'): Set<string> {
  return new Set(searchPool(l).map((w) => w.text));
}

function cells(row: number, col: number, dir: Dir, length: number): Array<[number, number]> {
  return Array.from({ length }, (_, i) => [row + dir[0] * i, col + dir[1] * i] as [number, number]);
}

function tryPlace(grid: string[][], size: number, text: string, dirs: readonly Dir[], rnd: Rnd): { row: number; col: number; dir: Dir } | null {
  for (let attempt = 0; attempt < 120; attempt++) {
    const dir = pick(dirs, rnd);
    const row = Math.floor(rnd() * size);
    const col = Math.floor(rnd() * size);
    const spots = cells(row, col, dir, text.length);
    if (!spots.every(([r, c], i) => r >= 0 && r < size && c >= 0 && c < size && (grid[r][c] === '' || grid[r][c] === text[i]))) continue;
    spots.forEach(([r, c], i) => (grid[r][c] = text[i]));
    return { row, col, dir };
  }
  return null;
}

/** Reads every straight line of the grid for the given words (to find the ones that are in there by chance). */
export function hiddenIn(grid: string[][], words: ReadonlySet<string>): string[] {
  const size = grid.length;
  const found = new Set<string>();
  const dirs: Dir[] = [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      for (const dir of dirs) {
        let s = '';
        for (let i = 0; i < 10; i++) {
          const rr = r + dir[0] * i;
          const cc = c + dir[1] * i;
          if (rr < 0 || rr >= size || cc < 0 || cc >= size) break;
          s += grid[rr][cc];
          if (s.length >= 3 && words.has(s)) found.add(s);
        }
      }
    }
  }
  return [...found];
}

export function makeSearch(l: 'af' | 'en', tier: number, rnd: Rnd, avoid: readonly string[] = [], maxSize = 99): Search {
  const base = SEARCH_STEPS[Math.max(1, Math.min(7, tier))];
  // on a very short screen the block is not bigger than what a finger can still tell apart
  const step = { ...base, size: Math.min(base.size, maxSize) };
  const pool = searchPool(l).filter((w) => w.text.length >= step.min && w.text.length <= step.max && w.text.length <= step.size);
  for (let round = 0; round < 40; round++) {
    const grid: string[][] = Array.from({ length: step.size }, () => Array<string>(step.size).fill(''));
    const fresh = pool.filter((w) => !avoid.includes(w.id));
    const chosen: Array<{ id: string; text: string }> = [];
    // no word inside another (a "ant" in "elephant" would be found by accident), and one letter pattern only once
    for (const w of shuffle(fresh.length >= step.words ? fresh : pool, rnd)) {
      if (chosen.length >= step.words) break;
      if (chosen.some((c) => c.text.includes(w.text) || w.text.includes(c.text) || c.text === [...w.text].reverse().join(''))) continue;
      chosen.push(w);
    }
    if (chosen.length < step.words) continue;
    const words: Placed[] = [];
    for (const w of [...chosen].sort((a, b) => b.text.length - a.text.length)) {
      const at = tryPlace(grid, step.size, w.text, step.dirs, rnd);
      if (!at) break;
      words.push({ id: w.id, text: w.text, ...at });
    }
    if (words.length < step.words) continue;
    // hidden bonus words: real words that are not on the list
    const bonus: Placed[] = [];
    const rest = shuffle(pool.filter((w) => !chosen.some((c) => c.text.includes(w.text) || w.text.includes(c.text))), rnd);
    for (const w of rest) {
      if (bonus.length >= step.bonus) break;
      const at = tryPlace(grid, step.size, w.text, step.dirs, rnd);
      if (at) bonus.push({ id: w.id, text: w.text, ...at });
    }
    const letters = ANSWER_LETTERS[l];
    for (let r = 0; r < step.size; r++) for (let c = 0; c < step.size; c++) if (grid[r][c] === '') grid[r][c] = pick(letters, rnd);
    // a word of the list must be in there once only (a word that is in by chance, and is no listed word, counts as a bonus word)
    if (words.some((w) => countIn(grid, w.text) !== 1)) continue;
    return { size: step.size, grid, words, bonus };
  }
  throw new Error('no word search could be made');
}

/** How many times a word is in the grid, in any of the eight ways. */
export function countIn(grid: string[][], text: string): number {
  const size = grid.length;
  const dirs: Dir[] = [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]];
  let n = 0;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      for (const dir of dirs) {
        const spots = cells(r, c, dir, text.length);
        if (spots.every(([rr, cc], i) => rr >= 0 && rr < size && cc >= 0 && cc < size && grid[rr][cc] === text[i])) n++;
      }
    }
  }
  return n;
}

/** The straight line from one cell to another that a finger drew: snapped to across, down or slanting. */
export function lineBetween(a: [number, number], b: [number, number]): Array<[number, number]> {
  const dr = b[0] - a[0];
  const dc = b[1] - a[1];
  if (dr === 0 && dc === 0) return [a];
  let sr = Math.sign(dr);
  let sc = Math.sign(dc);
  const ar = Math.abs(dr);
  const ac = Math.abs(dc);
  if (ar >= 2 * ac) sc = 0;
  else if (ac >= 2 * ar) sr = 0;
  const length = sr !== 0 && sc !== 0 ? Math.max(ar, ac) : sr !== 0 ? ar : ac;
  return cells(a[0], a[1], [sr, sc], length + 1);
}

const recent = new Recent(12);

function searchQuestion(tier: number, rnd: Rnd, _level: Level): Question {
  const l = lang();
  const puzzle = makeSearch(l, tier, rnd, recent.items, window.innerHeight < 460 ? 8 : 99);
  for (const w of puzzle.words) recent.add(w.id);
  const dict = dictionary(l);
  const listed = new Map(puzzle.words.map((w) => [w.text, w]));

  const mount = (host: HTMLElement, ctl: AnswerCtl): CustomView => {
    const found = new Set<string>();
    const bonusFound = new Set<string>();
    const size = puzzle.size;
    const board = h('div', { class: 'ws-board', style: `--n:${size}` });
    const cellEls: HTMLElement[][] = [];
    for (let r = 0; r < size; r++) {
      const rowEls: HTMLElement[] = [];
      for (let c = 0; c < size; c++) {
        const el = h('div', { class: 'ws-cell' }, puzzle.grid[r][c]);
        el.dataset.r = String(r);
        el.dataset.c = String(c);
        board.append(el);
        rowEls.push(el);
      }
      cellEls.push(rowEls);
    }
    const chips = new Map<string, HTMLElement>();
    const list = h('div', { class: 'ws-list' });
    // the youngest see a picture with each word, and hear it when it is tapped
    for (const w of puzzle.words) {
      const chip = h('button', { class: 'ws-chip', type: 'button', 'data-word': w.text }, tier <= 2 ? pic(wordPic(w.id)) : null, h('span', {}, w.text));
      chip.addEventListener('click', () => void say(wordClip(w.id)));
      chips.set(w.text, chip);
      list.append(chip);
    }
    const bonusBox = h('div', { class: 'ws-bonus', 'data-found': 0, 'data-hidden': puzzle.bonus.length }, h('span', { class: 'ws-bonus-label' }, ui('searchBonus')), h('span', { class: 'ws-bonus-n' }, '0'));
    if (tier < 3) bonusBox.hidden = true;
    host.append(h('div', { class: 'ws-wrap' }, board, h('div', { class: 'ws-side' }, list, bonusBox)));

    const colour = (n: number) => `ws-c${n % 6}`;
    const clearPick = () => board.querySelectorAll('.ws-cell.pick').forEach((e) => e.classList.remove('pick'));
    const textOf = (line: Array<[number, number]>) => line.map(([r, c]) => puzzle.grid[r][c]).join('');
    const L = () => hook() as Record<string, unknown>;
    const setHook = () => {
      L().search = { size, grid: puzzle.grid, words: puzzle.words, bonus: puzzle.bonus, found: [...found], bonusFound: [...bonusFound], tier };
    };
    setHook();

    const mark = (line: Array<[number, number]>, cls: string) => line.forEach(([r, c]) => cellEls[r][c].classList.add(cls));

    function judgeLine(line: Array<[number, number]>) {
      const forward = textOf(line);
      const backward = [...forward].reverse().join('');
      const hit = [forward, backward].find((s) => listed.has(s));
      if (hit) {
        if (found.has(hit)) {
          sfx('tap');
          return;
        }
        found.add(hit);
        mark(line, 'found');
        line.forEach(([r, c]) => cellEls[r][c].classList.add(colour(found.size)));
        chips.get(hit)!.classList.add('done');
        sfx('right');
        void say(wordClip(listed.get(hit)!.id));
        setHook();
        if (found.size === puzzle.words.length) ctl.right([]);
        return;
      }
      const extra = [forward, backward].find((s) => s.length >= 3 && dict.has(s) && !listed.has(s));
      if (extra) {
        if (bonusFound.has(extra)) return;
        bonusFound.add(extra);
        mark(line, 'bonus');
        sfx('star');
        ctl.bonus(1);
        bonusBox.dataset.found = String(bonusFound.size);
        bonusBox.querySelector('.ws-bonus-n')!.textContent = String(bonusFound.size);
        bonusBox.hidden = false;
        const id = searchPool(l).find((w) => w.text === extra)?.id;
        if (id) void say(wordClip(id));
        setHook();
        return;
      }
      sfx('oops');
    }

    // fingers and mouse: press on a letter, drag, let go
    let start: [number, number] | null = null;
    let line: Array<[number, number]> = [];
    const cellAt = (x: number, y: number): [number, number] | null => {
      const el = document.elementFromPoint(x, y) as HTMLElement | null;
      const cell = el?.closest('.ws-cell') as HTMLElement | null;
      return cell ? [Number(cell.dataset.r), Number(cell.dataset.c)] : null;
    };
    const show = (to: [number, number]) => {
      if (!start) return;
      clearPick();
      line = lineBetween(start, to).filter(([r, c]) => r >= 0 && r < size && c >= 0 && c < size);
      line.forEach(([r, c]) => cellEls[r][c].classList.add('pick'));
    };
    board.addEventListener('pointerdown', (e) => {
      if (ctl.locked) return;
      const at = cellAt(e.clientX, e.clientY);
      if (!at) return;
      board.setPointerCapture(e.pointerId);
      start = at;
      show(at);
    });
    board.addEventListener('pointermove', (e) => {
      if (!start) return;
      const at = cellAt(e.clientX, e.clientY);
      if (at) show(at);
    });
    const release = () => {
      if (!start) return;
      const picked = line;
      start = null;
      line = [];
      clearPick();
      if (picked.length >= 2) judgeLine(picked);
    };
    board.addEventListener('pointerup', release);
    board.addEventListener('pointercancel', release);

    return {
      reveal() {
        // the words that were not found are shown
        for (const w of puzzle.words) if (!found.has(w.text)) mark(cells(w.row, w.col, w.dir, w.text.length), 'shown');
      },
    };
  };

  return {
    show: () => undefined,
    say: [t('searchAsk')],
    answer: { kind: 'custom', key: 'search', mount },
    explain: [],
  };
}

const wordPic = (id: string): string => WORDS.find((w) => w.id === id)!.pic;
const wordClip = (id: string): string => WORDS.find((w) => w.id === id)![lang()];

export const searchQuiz: QuizSpec = { game: 'search', bands: SEARCH_BANDS, length: () => 2, make: searchQuestion, untimed: true };
