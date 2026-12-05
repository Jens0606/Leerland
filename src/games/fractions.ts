// Fractions: from "which part is coloured in?" with halves and quarters, to
// fractions that are just as big, a fraction of a number, and adding
// fractions.
import { lang, t, type Lang } from '../i18n';
import { HALF_OF, NAMED, type Frac } from '../content/maths';
import type { TierBands } from '../levels';
import { MAX_SPOKEN_NUMBER } from '../voice/phrases';
import { h, pick, shuffle, svg } from '../ui/dom';
import { COUNTABLE, nearbyNumbers } from './count';
import { between, coin, distinct, questionText, thingRows } from './kit';
import type { Option, Question, QuizSpec, Rnd } from './quiz';

export const FRACTION_BANDS: TierBands = { '3-5': [1, 2], '6-8': [1, 4], '9-11': [4, 8] };

export const sameValue = (a: Frac, b: Frac) => a.n * b.d === b.n * a.d;
export const bigger = (a: Frac, b: Frac) => a.n * b.d > b.n * a.d;
const key = (f: Frac) => `${f.n}/${f.d}`;

export function fractionName(f: Frac, l: Lang = lang()): string | undefined {
  return NAMED[l][key(f)];
}

export type Shape = 'circle' | 'bar' | 'square';

export type FractionTask =
  /** a shape with a part coloured in; which fraction is it? */
  | { kind: 'name'; shape: Shape; frac: Frac; choices: Frac[]; correct: number }
  /** a fraction; which shape shows it? */
  | { kind: 'shape'; frac: Frac; choices: Array<{ shape: Shape; frac: Frac }>; correct: number }
  /** a fraction of a number of things */
  | { kind: 'ofGroup'; frac: Frac; total: number; answer: number; choices: number[]; word: string }
  /** which of two (or three) fractions is the biggest or the smallest */
  | { kind: 'compare'; ask: 'more' | 'less'; choices: Frac[]; correct: number; bars: boolean }
  /** which fraction is just as big? */
  | { kind: 'same'; frac: Frac; choices: Frac[]; correct: number }
  /** a fraction of a number, typed */
  | { kind: 'ofNumber'; frac: Frac; total: number; answer: number }
  /** adding or taking away fractions with the same number below the line */
  | { kind: 'add'; a: Frac; b: Frac; op: '+' | '−'; choices: Frac[]; correct: number };

const F = (n: number, d: number): Frac => ({ n, d });

function proper(rnd: Rnd, dens: readonly number[]): Frac {
  const d = pick(dens, rnd);
  return F(between(rnd, 1, d - 1), d);
}

function withChoices<T>(answer: T, wrong: T[], rnd: Rnd): { choices: T[]; correct: number } {
  const choices = shuffle([answer, ...wrong], rnd);
  return { choices, correct: choices.indexOf(answer) };
}

export function fractionTask(tier: number, rnd: Rnd): FractionTask {
  const step = Math.max(1, Math.min(8, Math.round(tier)));
  switch (step) {
    case 1:
    case 2: {
      const pool = step === 1 ? [F(1, 2), F(1, 4), F(3, 4)] : [F(1, 2), F(1, 3), F(2, 3), F(1, 4), F(3, 4)];
      const frac = pick(pool, rnd);
      const wrong = distinct(frac, shuffle(pool, rnd), step === 1 ? 2 : 3, sameValue);
      const shape: Shape = frac.d === 3 ? pick(['circle', 'bar'] as const, rnd) : pick(['circle', 'bar', 'square'] as const, rnd);
      return { kind: 'name', shape, frac, ...withChoices(frac, wrong, rnd) };
    }
    case 3: {
      const frac = proper(rnd, [2, 3, 4, 5, 6, 8]);
      // the same number of parts with another number coloured in, or other parts
      const others: Frac[] = [];
      for (let n = 1; n < frac.d; n++) others.push(F(n, frac.d));
      for (const d of [2, 3, 4, 5, 6, 8]) if (d !== frac.d && frac.n < d) others.push(F(frac.n, d));
      for (let i = 0; i < 6; i++) others.push(proper(rnd, [3, 4, 5, 6, 8]));
      const wrong = distinct(frac, shuffle(others.slice(0, -6), rnd).concat(others.slice(-6)), 3, sameValue);
      const shapeOf = (f: Frac): Shape => (f.d === 4 ? pick(['circle', 'square', 'bar'] as const, rnd) : f.d === 5 ? 'bar' : pick(['circle', 'bar'] as const, rnd));
      const all = withChoices(frac, wrong, rnd);
      return { kind: 'shape', frac, choices: all.choices.map((f) => ({ shape: shapeOf(f), frac: f })), correct: all.correct };
    }
    case 4: {
      const frac = pick([F(1, 2), F(1, 2), F(1, 3), F(1, 4), F(3, 4), F(2, 3)], rnd);
      const each = between(rnd, 1, frac.d === 2 ? 6 : frac.d === 3 ? 4 : 3);
      const total = each * frac.d;
      const answer = each * frac.n;
      const wrong = distinct(answer, [...shuffle([each, total - answer, total], rnd), ...nearbyNumbers(answer, 4, rnd, 1)], 3);
      return { kind: 'ofGroup', frac, total, answer, choices: shuffle([answer, ...wrong], rnd), word: pick(COUNTABLE, rnd) };
    }
    case 5: {
      // the same parts (2/5 and 4/5), or the same number of them (1/3 and 1/5)
      let a: Frac, b: Frac;
      if (coin(rnd)) {
        const d = pick([3, 4, 5, 6, 8], rnd);
        a = F(between(rnd, 1, d - 1), d);
        do b = F(between(rnd, 1, d - 1), d);
        while (b.n === a.n);
      } else {
        const n = pick([1, 1, 2, 3], rnd);
        const dens = shuffle([2, 3, 4, 5, 6, 8, 10].filter((d) => d > n), rnd);
        a = F(n, dens[0]);
        b = F(n, dens[1]);
      }
      const ask = coin(rnd) ? 'more' : 'less';
      const best = bigger(a, b) === (ask === 'more') ? a : b;
      const choices = [a, b];
      return { kind: 'compare', ask, choices, correct: choices.indexOf(best), bars: true };
    }
    case 6: {
      const base = pick([F(1, 2), F(1, 3), F(2, 3), F(1, 4), F(3, 4), F(1, 5), F(2, 5), F(3, 5)], rnd);
      const k = between(rnd, 2, base.d === 2 ? 5 : base.d <= 3 ? 4 : 2);
      const answer = F(base.n * k, base.d * k);
      // sometimes the bigger numbers are shown and the simple fraction is asked for
      const [shown, wanted] = coin(rnd) ? [base, answer] : [answer, base];
      const near = shuffle([F(wanted.n + 1, wanted.d), F(wanted.n, wanted.d + 1), F(wanted.n - 1, wanted.d), F(wanted.n + 1, wanted.d + 1), F(wanted.n, wanted.d - 1), F(shown.d - shown.n, wanted.d), F(1, wanted.d)], rnd)
        .filter((f) => f.n >= 1 && f.n < f.d);
      near.push(F(1, 3), F(3, 4), F(2, 5), F(1, 2));
      const wrong = distinct(wanted, near, 3, sameValue);
      return { kind: 'same', frac: shown, ...withChoices(wanted, wrong, rnd) };
    }
    case 7: {
      const d = pick([2, 3, 4, 5, 6, 8, 10], rnd);
      const frac = F(d === 2 ? 1 : between(rnd, 1, d - 1), d);
      const each = between(rnd, 2, Math.min(12, Math.floor(MAX_SPOKEN_NUMBER / d)));
      return { kind: 'ofNumber', frac, total: each * d, answer: each * frac.n };
    }
    default: {
      if (coin(rnd)) {
        // without a drawing: 2/3 or 3/5?
        const pairs: Array<[Frac, Frac]> = [[F(2, 3), F(3, 5)], [F(1, 2), F(3, 8)], [F(3, 4), F(5, 8)], [F(2, 5), F(1, 3)], [F(5, 6), F(3, 4)], [F(1, 2), F(4, 10)], [F(2, 3), F(5, 6)], [F(3, 10), F(1, 4)], [F(7, 10), F(3, 5)], [F(3, 8), F(1, 4)]];
        const [a, b] = pick(pairs, rnd);
        const choices = coin(rnd) ? [a, b] : [b, a];
        const ask = coin(rnd) ? 'more' : 'less';
        const best = bigger(a, b) === (ask === 'more') ? a : b;
        return { kind: 'compare', ask, choices, correct: choices.indexOf(best), bars: false };
      }
      const d = pick([5, 6, 7, 8, 9, 10, 12], rnd);
      let a: Frac, b: Frac, op: '+' | '−', answer: Frac;
      if (coin(rnd)) {
        op = '+';
        const an = between(rnd, 1, d - 2);
        a = F(an, d);
        b = F(between(rnd, 1, d - 1 - an), d);
        answer = F(a.n + b.n, d);
      } else {
        op = '−';
        const an = between(rnd, 2, d - 1);
        a = F(an, d);
        b = F(between(rnd, 1, an - 1), d);
        answer = F(a.n - b.n, d);
      }
      // the mistake that is made most: the numbers below the line added as well
      const near = [F(answer.n, 2 * d), ...shuffle([F(answer.n + 1, d), F(answer.n - 1, d), F(a.n + b.n, d), F(Math.abs(a.n - b.n), d), F(answer.n + 2, d)], rnd)].filter((f) => f.n >= 1 && f.n <= f.d);
      const wrong = distinct(answer, near, 3, sameValue);
      return { kind: 'add', a, b, op, ...withChoices(answer, wrong, rnd) };
    }
  }
}

// ----- drawing -----

/** A fraction written the school way, one number above the other. */
export function fractionText(f: Frac, cls = ''): HTMLElement {
  return h('span', { class: `frac ${cls}`.trim(), 'data-frac': key(f) }, h('span', { class: 'frac-n' }, String(f.n)), h('span', { class: 'frac-d' }, String(f.d)));
}

/** A circle, bar or square cut into `d` equal parts with `n` of them coloured in. */
export function fractionShape(shape: Shape, f: Frac, cls = ''): SVGSVGElement {
  const on = '#f6a623', off = '#fffaf0', line = '#5b4630';
  const part = (attrs: Record<string, string | number>, i: number, tag: 'path' | 'rect' = 'rect') =>
    svg(tag, { ...attrs, fill: i < f.n ? on : off, stroke: line, 'stroke-width': 2.5, 'stroke-linejoin': 'round' });
  if (shape === 'bar') {
    const el = svg('svg', { viewBox: '0 0 204 54', class: `frac-shape bar ${cls}`.trim(), 'data-frac': key(f) });
    const w = 200 / f.d;
    for (let i = 0; i < f.d; i++) el.append(part({ x: 2 + i * w, y: 2, width: w, height: 50 }, i));
    return el;
  }
  const el = svg('svg', { viewBox: '0 0 104 104', class: `frac-shape ${shape} ${cls}`.trim(), 'data-frac': key(f) });
  if (shape === 'square' && f.d === 4) {
    // four small squares; coloured in the order top left, top right, bottom left, bottom right
    for (let i = 0; i < 4; i++) el.append(part({ x: 2 + (i % 2) * 50, y: 2 + Math.floor(i / 2) * 50, width: 50, height: 50 }, i));
    return el;
  }
  if (shape === 'square') {
    const w = 100 / f.d;
    for (let i = 0; i < f.d; i++) el.append(part({ x: 2 + i * w, y: 2, width: w, height: 100 }, i));
    return el;
  }
  const at = (i: number) => {
    const a = (i / f.d) * 2 * Math.PI - Math.PI / 2;
    return `${(52 + 50 * Math.cos(a)).toFixed(2)} ${(52 + 50 * Math.sin(a)).toFixed(2)}`;
  };
  for (let i = 0; i < f.d; i++) el.append(part({ d: `M52 52 L${at(i)} A50 50 0 0 1 ${at(i + 1)} Z` }, i, 'path'));
  return el;
}

// ----- the questions -----

const fracOption = (f: Frac): Option => ({ draw: () => fractionText(f), say: fractionName(f) });

function fractionQuestion(tier: number, rnd: Rnd): Question {
  const task = fractionTask(tier, rnd);
  switch (task.kind) {
    case 'name': {
      const name = fractionName(task.frac);
      return {
        show: (host) => void host.append(fractionShape(task.shape, task.frac, 'big')),
        say: [t('whichFraction')],
        answer: { kind: 'choice', options: task.choices.map(fracOption), correct: task.correct, cls: 'fracs' },
        explain: name ? [t('itIs'), name] : [],
        seconds: 12,
      };
    }
    case 'shape': {
      const name = fractionName(task.frac);
      return {
        show: (host) => void host.append(fractionText(task.frac, 'big')),
        say: name ? [t('whichShows'), name] : [t('whichShowsFraction')],
        answer: { kind: 'choice', options: task.choices.map((c) => ({ draw: () => fractionShape(c.shape, c.frac) })), correct: task.correct, cls: 'shapes' },
        seconds: 15,
      };
    }
    case 'ofGroup': {
      const half = task.frac.n === 1 && task.frac.d === 2;
      const name = half ? HALF_OF[lang()] : fractionName(task.frac)!;
      return {
        show(host) {
          host.append(h('div', { class: 'sum-line frac-line' }, fractionText(task.frac), h('span', { class: 'sum-part word' }, t('of')), h('span', { class: 'sum-part' }, String(task.total)), h('span', { class: 'sum-part op' }, '='), h('span', { class: 'sum-part hole' }, '?')));
          // the things stand in as many equal groups as the fraction has parts
          const groups = h('div', { class: 'frac-groups' });
          for (let g = 0; g < task.frac.d; g++) groups.append(thingRows(task.word, task.total / task.frac.d));
          host.append(groups);
        },
        say: [t('howMuchIs'), name, t('of'), String(task.total)],
        answer: { kind: 'choice', options: task.choices.map((n) => ({ text: String(n) })), correct: task.choices.indexOf(task.answer) },
        explain: [t('theAnswerIs'), String(task.answer)],
        seconds: 20,
      };
    }
    case 'compare': {
      const ask = t(task.ask === 'more' ? 'fractionBiggest' : 'fractionSmallest');
      return {
        show: (host) => void host.append(questionText(ask)),
        say: [ask],
        answer: {
          kind: 'choice',
          options: task.choices.map((f) => ({ draw: () => (task.bars ? h('span', { class: 'frac-with-bar' }, fractionText(f), fractionShape('bar', f)) : fractionText(f)) })),
          correct: task.correct,
          cls: task.bars ? 'frac-bars' : 'fracs',
        },
        seconds: task.bars ? 15 : 25,
      };
    }
    case 'same':
      return {
        show: (host) => void host.append(h('div', { class: 'frac-stage' }, fractionText(task.frac, 'big'), fractionShape('bar', task.frac, 'wide'))),
        say: [t('fractionSame')],
        answer: { kind: 'choice', options: task.choices.map(fracOption), correct: task.correct, cls: 'fracs' },
        seconds: 25,
      };
    case 'ofNumber':
      return {
        show: (host) => void host.append(h('div', { class: 'sum-line frac-line' }, fractionText(task.frac), h('span', { class: 'sum-part word' }, t('of')), h('span', { class: 'sum-part' }, String(task.total)), h('span', { class: 'sum-part op' }, '='), h('span', { class: 'sum-part hole' }, '?'))),
        say: [t('whatAnswer')],
        answer: { kind: 'number', value: task.answer },
        explain: [t('theAnswerIs'), String(task.answer)],
        seconds: 30,
      };
    default:
      return {
        show: (host) => void host.append(h('div', { class: 'sum-line frac-line' }, fractionText(task.a), h('span', { class: 'sum-part op' }, task.op), fractionText(task.b), h('span', { class: 'sum-part op' }, '='), h('span', { class: 'sum-part hole' }, '?'))),
        say: [t('whatAnswer')],
        answer: { kind: 'choice', options: task.choices.map(fracOption), correct: task.correct, cls: 'fracs' },
        seconds: 25,
      };
  }
}

export const fractionsQuiz: QuizSpec = { game: 'fractions', bands: FRACTION_BANDS, make: (tier, rnd) => fractionQuestion(tier, rnd) };
