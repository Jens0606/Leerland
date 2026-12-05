// "What comes next?" Rows of pictures that repeat for the younger children
// (red, blue, red, blue...), rows of numbers for the older ones
// (3, 6, 12, 24...). Eleven steps of difficulty.
import { lang, t } from '../i18n';
import { word } from '../content/words';
import type { Level, TierBands } from '../levels';
import { MAX_SPOKEN_NUMBER } from '../voice/phrases';
import { h, pic, pick, shuffle } from '../ui/dom';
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

function patternQuestion(tier: number, rnd: Rnd, level: Level): Question {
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
  const typed = level.age === '9-11';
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
