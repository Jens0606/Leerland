// "More or less": which side has more? Which number is the biggest? And for
// the older children the signs <, = and >.
import { t } from '../i18n';
import type { TierBands } from '../levels';
import { MAX_SPOKEN_NUMBER } from '../voice/phrases';
import { h, pick, shuffle } from '../ui/dom';
import { COUNTABLE } from './count';
import { between, coin, questionText, thingRows } from './kit';
import type { Option, Question, QuizSpec, Rnd } from './quiz';

export const COMPARE_BANDS: TierBands = { '3-5': [1, 3], '6-8': [3, 6], '9-11': [5, 6] };

export type CompareTask =
  | { kind: 'groups'; ask: 'more' | 'less'; groups: Array<{ word: string; count: number }>; correct: number }
  | { kind: 'numbers'; ask: 'more' | 'less'; numbers: number[]; correct: number }
  | { kind: 'sign'; left: Side; right: Side; correct: number };

/** One side of "7 + 5 ? 13": what is written and what it is worth. */
export interface Side {
  text: string;
  value: number;
}

export const SIGNS = ['<', '=', '>'] as const;

function side(rnd: Rnd, near?: number): Side {
  if (near === undefined || coin(rnd)) {
    const value = near === undefined ? between(rnd, 11, 99) : Math.max(2, near + pick([-10, -2, -1, 0, 0, 1, 2, 10], rnd));
    return { text: String(value), value };
  }
  // a small sum whose answer is close to the other side
  const value = Math.max(4, near + pick([-2, -1, 0, 0, 1, 2], rnd));
  if (coin(rnd)) {
    const a = between(rnd, 1, value - 1);
    return { text: `${a} + ${value - a}`, value };
  }
  const b = between(rnd, 1, 9);
  return { text: `${value + b} − ${b}`, value };
}

export function compareTask(tier: number, rnd: Rnd): CompareTask {
  const step = Math.max(1, Math.min(6, Math.round(tier)));
  if (step <= 3) {
    const [lo, hi, minGap, maxGap] = step === 1 ? [1, 5, 2, 4] : step === 2 ? [1, 10, 2, 6] : [3, 10, 1, 2];
    let a = 0, b = 0;
    do {
      a = between(rnd, lo, hi);
      b = between(rnd, lo, hi);
    } while (Math.abs(a - b) < minGap || Math.abs(a - b) > maxGap);
    const first = pick(COUNTABLE, rnd);
    let second = pick(COUNTABLE, rnd);
    while (second === first) second = pick(COUNTABLE, rnd);
    const ask = step === 1 || coin(rnd) ? 'more' : 'less';
    return { kind: 'groups', ask, groups: [{ word: first, count: a }, { word: second, count: b }], correct: (ask === 'more') === a > b ? 0 : 1 };
  }
  if (step <= 5) {
    const howMany = step === 4 ? 2 : 3;
    const [lo, hi] = step === 4 ? [1, 20] : [10, 100];
    const set = new Set<number>();
    // numbers that are easily taken for one another: 34 and 43, 17 and 71
    if (step === 5 && coin(rnd)) {
      const tens = between(rnd, 1, 9), units = between(rnd, 1, 9);
      if (tens !== units) {
        set.add(tens * 10 + units);
        set.add(units * 10 + tens);
      }
    }
    while (set.size < howMany) set.add(between(rnd, lo, hi));
    const numbers = shuffle([...set], rnd);
    const ask = coin(rnd) ? 'more' : 'less';
    const best = ask === 'more' ? Math.max(...numbers) : Math.min(...numbers);
    return { kind: 'numbers', ask, numbers, correct: numbers.indexOf(best) };
  }
  const left = side(rnd);
  const right = side(rnd, left.value);
  const [l, r] = coin(rnd) ? [left, right] : [right, left];
  return { kind: 'sign', left: l, right: r, correct: l.value < r.value ? 0 : l.value === r.value ? 1 : 2 };
}

function compareQuestion(tier: number, rnd: Rnd): Question {
  const task = compareTask(tier, rnd);
  if (task.kind === 'groups') {
    const ask = t(task.ask === 'more' ? 'whichMore' : 'whichFewer');
    const options: Option[] = task.groups.map((g) => ({ draw: () => thingRows(g.word, g.count) }));
    const [big, small] = task.groups[0].count > task.groups[1].count ? [task.groups[0], task.groups[1]] : [task.groups[1], task.groups[0]];
    return {
      show: (host) => void host.append(questionText(ask)),
      say: [ask],
      answer: { kind: 'choice', options, correct: task.correct, cls: 'sides' },
      explain: task.ask === 'more' ? [String(big.count), t('isMoreThan'), String(small.count)] : [String(small.count), t('isLessThan'), String(big.count)],
      seconds: 15,
    };
  }
  if (task.kind === 'numbers') {
    const ask = t(task.ask === 'more' ? 'whichBiggest' : 'whichSmallest');
    const answer = task.numbers[task.correct];
    return {
      show: (host) => void host.append(questionText(ask)),
      say: [ask],
      answer: { kind: 'choice', options: task.numbers.map((n) => ({ text: String(n), say: String(n) })), correct: task.correct, cls: 'big-numbers' },
      explain: [t('theAnswerIs'), String(answer)],
      seconds: 10,
    };
  }
  const { left, right } = task;
  const speakable = left.value <= MAX_SPOKEN_NUMBER && right.value <= MAX_SPOKEN_NUMBER;
  const relation = t(task.correct === 0 ? 'isLessThan' : task.correct === 1 ? 'isEqualTo' : 'isMoreThan');
  return {
    show(host) {
      host.append(h('div', { class: 'sum-line sign-line' },
        h('span', { class: 'sum-part' }, left.text),
        h('span', { class: 'sum-part hole' }, '?'),
        h('span', { class: 'sum-part' }, right.text)));
    },
    say: [t('whichSign')],
    answer: { kind: 'choice', options: SIGNS.map((s) => ({ text: s })), correct: task.correct, cls: 'signs' },
    explain: speakable ? [String(left.value), relation, String(right.value)] : [],
    seconds: 15,
  };
}

export const compareQuiz: QuizSpec = { game: 'compare', bands: COMPARE_BANDS, make: (tier, rnd) => compareQuestion(tier, rnd) };
