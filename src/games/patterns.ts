// "What comes next?" Rows of pictures that repeat for the younger children
// (red, blue, red, blue...), rows of numbers for the older ones
// (3, 6, 12, 24...). Or, from the second step on, a figure that turns round
// and round (and later flips over): which way does it point next?
// Eleven steps of difficulty.
import { lang, t } from '../i18n';
import { word } from '../content/words';
import { isOlder, type Level, type TierBands } from '../levels';
import { MAX_SPOKEN_NUMBER } from '../voice/phrases';
import { h, pic, pick, shuffle, svg } from '../ui/dom';
import { hook } from '../hook';
import { nearbyNumbers } from './count';
import type { Option, Question, QuizSpec, Rnd } from './quiz';

export const PATTERN_BANDS: TierBands = { '3-5': [1, 3], '6-8': [2, 7], '9-11': [6, 11] };

/** Sets of pictures that go well together in a row. `word: true` means they are words the voice can say. */
const SETS: Array<{ pics: string[]; words?: boolean }> = [
  { pics: ['red-circle', 'blue-circle', 'yellow-circle', 'green-circle', 'purple-circle', 'orange-circle'] },
  { pics: ['red-square', 'blue-square', 'yellow-square', 'green-square', 'purple-square', 'orange-square'] },
  { pics: ['red-circle', 'blue-square', 'large-orange-diamond', 'green-circle', 'yellow-square', 'purple-circle'] },
  { pics: ['apple', 'banana', 'strawberry', 'orange', 'grapes', 'pear'], words: true },
  { pics: ['lion', 'elephant', 'giraffe', 'zebra', 'monkey', 'penguin'], words: true },
  { pics: ['car', 'bus', 'train', 'boat', 'plane', 'rocket'], words: true },
  { pics: ['sun', 'moon', 'star', 'cloud', 'flower', 'tree'], words: true },
];

/** The repeating part of a picture row, for each step: "AAB" is two the same, then another. */
const UNITS: Record<number, string[]> = {
  1: ['AB'],
  2: ['AAB', 'ABB'],
  3: ['ABC'],
  4: ['AABB', 'ABAC', 'ABCC'],
  5: ['ABCD', 'AABC', 'ABBC', 'ABCB'],
};

export interface PictureRow {
  kind: 'pictures';
  /** picture names (word ids when `words`) of the row shown */
  shown: string[];
  answer: string;
  choices: string[];
  words: boolean;
}

export interface NumberRow {
  kind: 'numbers';
  shown: number[];
  answer: number;
}

const between = (rnd: Rnd, lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));

export function pictureRow(tier: number, rnd: Rnd): PictureRow {
  const unit = pick(UNITS[Math.max(1, Math.min(5, tier))], rnd);
  const set = pick(SETS, rnd);
  const letters = [...new Set(unit.split(''))];
  const chosen = shuffle(set.pics, rnd);
  const of = (letter: string) => chosen[letters.indexOf(letter)];
  // Two whole rounds of the pattern and a bit more, so the pattern can be seen.
  const length = unit.length * 2 + between(rnd, tier <= 1 ? 1 : 0, unit.length - 1);
  const row = Array.from({ length: length + 1 }, (_, i) => of(unit[i % unit.length]));
  const answer = row[length];
  const others = letters.map(of).filter((x) => x !== answer);
  // With only two kinds of picture there would be two choices; a third makes it a real question.
  if (others.length < 2) others.push(chosen[letters.length]);
  return { kind: 'pictures', shown: row.slice(0, length), answer, choices: shuffle([answer, ...others], rnd), words: Boolean(set.words) };
}

export function numberRow(tier: number, rnd: Rnd): NumberRow {
  // The answer is typed on the number pad, so a row never goes below zero
  // (there is no minus key) and never runs into the thousands.
  let seq = numberSequence(tier, rnd);
  for (let tries = 0; tries < 60 && !seq.every((n) => Number.isInteger(n) && n >= 0 && n < 1000); tries++) seq = numberSequence(tier, rnd);
  return { kind: 'numbers', shown: seq.slice(0, -1), answer: seq[seq.length - 1] };
}

function numberSequence(tier: number, rnd: Rnd): number[] {
  const run = (start: number, n: number, step: (x: number, i: number) => number) => {
    const out = [start];
    for (let i = 1; i < n; i++) out.push(step(out[i - 1], i));
    return out;
  };
  switch (Math.max(6, Math.min(11, tier))) {
    case 6: {
      const k = between(rnd, 1, 5);
      return run(between(rnd, 1, 20), 5, (x) => x + k);
    }
    case 7: {
      const k = between(rnd, 2, 10);
      return rnd() < 0.5 ? run(between(rnd, 2, 30), 5, (x) => x + k) : run(k * between(rnd, 6, 10) + between(rnd, 0, 5), 5, (x) => x - k);
    }
    case 8: {
      if (rnd() < 0.5) {
        const m = between(rnd, 2, 3);
        return run(between(rnd, 1, 5), 5, (x) => x * m);
      }
      const a = between(rnd, 1, 5), b = between(rnd, 6, 10);
      return run(between(rnd, 1, 10), 6, (x, i) => x + (i % 2 ? a : b));
    }
    case 9: {
      const kind = between(rnd, 0, 2);
      if (kind === 0) {
        const from = between(rnd, 1, 5);
        return Array.from({ length: 5 }, (_, i) => (from + i) ** 2);
      }
      if (kind === 1) {
        const d = between(rnd, 1, 3);
        return run(between(rnd, 1, 9), 6, (x, i) => x + d * i);
      }
      return Array.from({ length: 6 }, (_, i) => ((i + 1) * (i + 2)) / 2); // 1 3 6 10 15 21
    }
    case 10: {
      if (rnd() < 0.5) {
        const seq = [between(rnd, 1, 5), between(rnd, 1, 6)];
        while (seq.length < 7) seq.push(seq[seq.length - 1] + seq[seq.length - 2]);
        return seq;
      }
      // two rows woven together: 2 10 4 20 6 30 8 ...
      const p = between(rnd, 1, 4), q = between(rnd, 5, 10);
      return Array.from({ length: 7 }, (_, i) => (i % 2 === 0 ? p * (i / 2 + 1) : q * ((i + 1) / 2)));
    }
    default: {
      if (rnd() < 0.5) {
        const m = between(rnd, 2, 3), c = between(rnd, 1, 3) * (rnd() < 0.5 ? 1 : -1);
        const seq = run(between(rnd, 2, 4), 5, (x) => x * m + c);
        // a row that does not grow ("2 1 -1 ...") is no puzzle
        return seq[1] > seq[0] ? seq : [-1];
      }
      const c = between(rnd, 1, 5) * (rnd() < 0.5 ? 1 : -1);
      const from = between(rnd, 2, 4);
      return Array.from({ length: 6 }, (_, i) => (from + i) ** 2 + c);
    }
  }
}


// ----- a figure that turns -----

export interface Pose {
  /** degrees clockwise, a multiple of 45 */
  a: number;
  /** flipped over (mirror image) */
  m: boolean;
}

export interface FigureRow {
  kind: 'figure';
  shape: number;
  colour: string;
  shown: Pose[];
  answer: Pose;
  choices: Pose[];
}

/** Shapes that look different from every side (so that a turn can be seen, and a flip too). */
const FIGURES = [
  ['M30 6 L46 26 L36 26 L36 54 L24 54 L24 26 L14 26 Z', 'M37 30 L52 35 L37 41 Z'],
  ['M16 8 H28 V40 H46 V52 H16 Z', 'M32 8 H44 V20 H32 Z'],
  ['M18 8 H44 V20 H30 V26 H40 V36 H30 V52 H18 Z'],
];
const COLOURS = ['#e8641b', '#2f6fb0', '#3f9b4a', '#b0409b'];

const norm = (a: number) => ((a % 360) + 360) % 360;
const same = (p: Pose, q: Pose) => p.a === q.a && p.m === q.m;

/** Draws the figure in a pose. */
export function figure(shape: number, colour: string, pose: Pose): SVGSVGElement {
  const el = svg('svg', { viewBox: '0 0 60 60', class: 'pattern-figure', 'data-pose': `${pose.a}${pose.m ? 'm' : ''}` });
  const g = svg('g', { transform: `rotate(${pose.a} 30 30)${pose.m ? ' translate(60 0) scale(-1 1)' : ''}` });
  FIGURES[shape % FIGURES.length].forEach((d, i) => g.append(svg('path', { d, fill: i === 0 ? colour : '#3b2a1a', stroke: '#3b2a1a', 'stroke-width': 1.5, 'stroke-linejoin': 'round' })));
  el.append(g);
  return el;
}

/** The poses of a row, from the first to the one that has to be found. */
function poses(tier: number, rnd: Rnd): Pose[] {
  const dir = rnd() < 0.5 ? 1 : -1;
  const start = (tier <= 5 ? 90 : 45) * between(rnd, 0, tier <= 5 ? 3 : 7);
  const by = (steps: number[], flip = false): Pose[] => {
    const out: Pose[] = [{ a: norm(start), m: false }];
    steps.forEach((s, i) => out.push({ a: norm(out[i].a + s * (flip && out[i].m ? -1 : 1)), m: flip ? !out[i].m : false }));
    return out;
  };
  const same4 = (n: number, step: number) => by(Array(n).fill(step));
  if (tier <= 3) return same4(4, 90 * dir);
  if (tier === 4) return same4(5, 90 * dir);
  if (tier === 5) return same4(4, 45 * dir);
  if (tier === 6) return rnd() < 0.5 ? same4(5, 45 * dir) : same4(4, 135 * dir);
  if (tier === 7) return rnd() < 0.5 ? same4(5, 180) : by([90, -45, 90, -45].map((s) => s * dir));
  if (tier <= 9) return rnd() < 0.5 ? by([45, 90, 135, 180].map((s) => s * dir)) : by([90, -45, 90, -45, 90].map((s) => s * dir));
  if (tier === 10) return by(Array(5).fill(90 * dir), true);
  return rnd() < 0.5 ? by([45, 90, 135, 180].map((s) => s * dir), true) : by(Array(5).fill(135 * dir), true);
}

export function figureRow(tier: number, rnd: Rnd): FigureRow {
  const all = poses(Math.max(2, Math.min(11, tier)), rnd);
  const answer = all[all.length - 1];
  const shown = all.slice(0, -1);
  const grid = tier <= 5 ? 90 : 45;
  const flips = tier >= 10;
  const candidates: Pose[] = [];
  for (let a = 0; a < 360; a += grid) for (const m of flips ? [false, true] : [false]) candidates.push({ a, m });
  const wrong = shuffle(candidates.filter((c) => !same(c, answer)), rnd);
  // the pose just before is the most tempting wrong answer, so it is always one of them
  const last = shown[shown.length - 1];
  const close = candidates.find((c) => same(c, last) && !same(c, answer));
  const others = [...(close ? [close] : []), ...wrong.filter((c) => !close || !same(c, close))].slice(0, 3);
  return { kind: 'figure', shape: between(rnd, 0, FIGURES.length - 1), colour: pick(COLOURS, rnd), shown, answer, choices: shuffle([answer, ...others], rnd) };
}

/** Whether a question is about figures: the test hook `L.figures` (0 or 1) decides, otherwise chance does. */
function wantsFigure(tier: number, rnd: Rnd): boolean {
  const forced = (hook() as { figures?: number }).figures;
  if (tier < 2) return false;
  if (forced !== undefined) return forced === 1;
  return rnd() < 0.4;
}

function patternQuestion(tier: number, rnd: Rnd, level: Level): Question {
  if (wantsFigure(tier, rnd)) {
    const row = figureRow(tier, rnd);
    return {
      show(host) {
        const line = h('div', { class: 'pattern-row figures' });
        for (const p of row.shown) line.append(h('span', { class: 'pattern-item' }, figure(row.shape, row.colour, p)));
        line.append(h('span', { class: 'pattern-item hole' }, '?'));
        host.append(line);
      },
      say: [t('whatNext')],
      answer: { kind: 'choice', options: row.choices.map((p) => ({ draw: () => figure(row.shape, row.colour, p) })), correct: row.choices.findIndex((p) => same(p, row.answer)), cls: 'clocks' },
      explain: [],
      seconds: tier <= 5 ? 25 : 35,
    };
  }
  if (tier <= 5) {
    const row = pictureRow(tier, rnd);
    const name = (x: string) => (row.words ? word(x).pic : x);
    const options: Option[] = row.choices.map((c) => ({ pic: name(c) }));
    return {
      show(host) {
        const line = h('div', { class: `pattern-row ${row.shown.length > 8 ? 'long' : ''}` });
        for (const x of row.shown) line.append(h('span', { class: 'pattern-item' }, pic(name(x))));
        line.append(h('span', { class: 'pattern-item hole' }, '?'));
        host.append(line);
      },
      say: [t('whatNext')],
      answer: { kind: 'choice', options, correct: row.choices.indexOf(row.answer) },
      explain: row.words ? [t('itIs'), word(row.answer)[lang()]] : [],
      seconds: 15,
    };
  }
  const row = numberRow(tier, rnd);
  // Younger children choose from four numbers; the oldest type the answer.
  const typed = isOlder(level.age);
  const choices = typed ? [] : shuffle([row.answer, ...nearbyNumbers(row.answer, 3, rnd)], rnd);
  return {
    show(host) {
      const line = h('div', { class: `pattern-row numbers ${row.shown.length > 5 ? 'long' : ''}` });
      for (const n of row.shown) line.append(h('span', { class: 'pattern-item number' }, String(n)));
      line.append(h('span', { class: 'pattern-item hole' }, '?'));
      host.append(line);
    },
    say: [t('whatNext')],
    answer: typed ? { kind: 'number', value: row.answer } : { kind: 'choice', options: choices.map((n) => ({ text: String(n) })), correct: choices.indexOf(row.answer) },
    explain: row.answer >= 0 && row.answer <= MAX_SPOKEN_NUMBER ? [t('theAnswerIs'), String(row.answer)] : [],
    seconds: tier <= 8 ? 20 : 35,
  };
}

export const patternsQuiz: QuizSpec = { game: 'patterns', bands: PATTERN_BANDS, make: patternQuestion };
