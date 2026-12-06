// "Which one does not belong?" Pictures for the younger children (three of a
// kind and one that is not), numbers for the older ones (three even numbers
// and an odd one, numbers of a times table, primes, squares). Nine steps.
import { CLOSE_PAIRS, FAR_PAIRS, group } from '../../content/groups';
import { word } from '../../content/words';
import { lang, t } from '../../i18n';
import type { TierBands } from '../../levels';
import { MAX_SPOKEN_NUMBER } from '../../voice/phrases';
import { pick, shuffle } from '../../ui/dom';
import { between, coin } from '../kit';
import type { Option, Question, QuizSpec, Rnd } from '../quiz';
import { COLOURS, SHAPES, shape } from './draw';

export const ODD_BANDS: TierBands = { '3-5': [1, 3], '6-8': [3, 6], '9-11': [6, 9] };

export const isPrime = (n: number): boolean => {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
};
export const isSquare = (n: number): boolean => Number.isInteger(Math.sqrt(n));

export interface OddWords {
  kind: 'words';
  choices: string[];
  answer: string;
}

export interface OddNumbers {
  kind: 'numbers';
  choices: number[];
  answer: number;
  /** what the others have in common */
  rule: string;
}

/** Several of one kind and one of another. */
export function oddWords(tier: number, rnd: Rnd): OddWords {
  if (tier <= 1) {
    // the very same picture three times, and another one
    const [a, b] = pick(FAR_PAIRS, rnd);
    const same = pick(group(a).words, rnd);
    const answer = pick(group(b).words, rnd);
    return { kind: 'words', choices: shuffle([same, same, same, answer], rnd), answer };
  }
  const [a, b] = pick(tier <= 3 ? FAR_PAIRS : CLOSE_PAIRS, rnd);
  const [many, one] = coin(rnd) ? [group(a), group(b)] : [group(b), group(a)];
  const count = tier >= 5 ? 4 : 3;
  const answer = pick(one.words.filter((w) => !many.words.includes(w)), rnd);
  const others = shuffle(many.words.filter((w) => !one.words.includes(w)), rnd).slice(0, count);
  return { kind: 'words', choices: shuffle([answer, ...others], rnd), answer };
}

/** `count` different numbers from `lo` to `hi` that pass the test. */
function numbers(rnd: Rnd, count: number, lo: number, hi: number, test: (n: number) => boolean): number[] {
  const all: number[] = [];
  for (let n = lo; n <= hi; n++) if (test(n)) all.push(n);
  return shuffle(all, rnd).slice(0, count);
}

export function oddNumbers(tier: number, rnd: Rnd): OddNumbers {
  const make = (rule: string, count: number, lo: number, hi: number, test: (n: number) => boolean, intruder: (n: number) => boolean): OddNumbers => {
    const others = numbers(rnd, count, lo, hi, test);
    const answer = numbers(rnd, 1, lo, hi, (n) => !test(n) && intruder(n))[0];
    return { kind: 'numbers', choices: shuffle([answer, ...others], rnd), answer, rule };
  };
  switch (Math.max(6, Math.min(9, tier))) {
    case 6: {
      const even = coin(rnd);
      return make(even ? 'even' : 'odd', 3, 1, 30, (n) => (n % 2 === 0) === even, () => true);
    }
    case 7: {
      const k = pick([3, 4, 5, 6, 10], rnd);
      // the intruder is close to the table, but not in it
      return make(`table ${k}`, 3, k, k * 10, (n) => n % k === 0, (n) => n % k === 1 || n % k === k - 1);
    }
    case 8: {
      if (coin(rnd)) return make('prime', 4, 2, 50, isPrime, (n) => n % 2 === 1 && n > 8);
      return make('square', 4, 1, 100, isSquare, (n) => isSquare(n + 1) || isSquare(n - 1) || n % 10 === 0);
    }
    default: {
      const k = pick([6, 7, 8, 9, 12], rnd);
      return make(`table ${k}`, 4, k * 2, Math.min(MAX_SPOKEN_NUMBER, k * 12), (n) => n % k === 0, (n) => n % k === 1 || n % k === k - 1 || (n % (k / 2) === 0 && k % 2 === 0));
    }
  }
}

function oddQuestion(tier: number, rnd: Rnd): Question {
  const step = Math.max(1, Math.min(9, tier));
  if (step === 2) {
    // three shapes of one colour and one of another, or three of one shape and another
    const byColour = between(rnd, 0, 1) === 0;
    const [c1, c2] = shuffle(COLOURS, rnd);
    const [s1, s2] = shuffle(SHAPES.slice(0, 5), rnd);
    const cards = shuffle([0, 1, 2, 3], rnd);
    const options: Option[] = cards.map((i) => ({
      draw: () => (byColour ? shape(s1.id, i === 0 ? c2.hex : c1.hex) : shape(i === 0 ? s2.id : s1.id, c1.hex)),
    }));
    return { show: () => undefined, say: [t('oddAsk')], answer: { kind: 'choice', cls: 'drawn-options', options, correct: cards.indexOf(0) }, seconds: 15 };
  }
  if (step <= 5) {
    const o = oddWords(step, rnd);
    return {
      show: () => undefined,
      say: [t('oddAsk')],
      answer: { kind: 'choice', options: o.choices.map((c) => ({ pic: word(c).pic, say: step > 1 ? word(c)[lang()] : undefined })), correct: o.choices.indexOf(o.answer) },
      explain: [t('itIs'), word(o.answer)[lang()]],
      seconds: 15,
    };
  }
  const o = oddNumbers(step, rnd);
  return {
    show: () => undefined,
    say: [t('oddAsk')],
    answer: { kind: 'choice', options: o.choices.map((n) => ({ text: String(n) })), correct: o.choices.indexOf(o.answer) },
    explain: [t('theAnswerIs'), String(o.answer)],
    seconds: 25,
  };
}

export const oddQuiz: QuizSpec = { game: 'odd', bands: ODD_BANDS, make: oddQuestion };
