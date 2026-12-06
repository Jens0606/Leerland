// Sums, from "2 + 3" up to "84 ÷ 7" and "23 × 6". The answer is typed on the
// number pad. Twelve steps of difficulty.
import { t } from '../i18n';
import type { Level, TierBands } from '../levels';
import { MAX_SPOKEN_NUMBER } from '../voice/phrases';
import { h } from '../ui/dom';
import type { Question, QuizSpec, Rnd } from './quiz';

export const SUM_BANDS: TierBands = { '3-5': [1, 2], '6-8': [1, 7], '9-11': [5, 12] };

export type Op = '+' | '−' | '×' | '÷';

export interface Sum {
  a: number;
  b: number;
  op: Op;
  answer: number;
  /** which part is asked for: the result, or the second number ("7 × ? = 56") */
  missing: 'result' | 'b';
}

const between = (rnd: Rnd, lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
const coin = (rnd: Rnd) => rnd() < 0.5;

export function compute(a: number, b: number, op: Op): number {
  return op === '+' ? a + b : op === '−' ? a - b : op === '×' ? a * b : a / b;
}

function plain(a: number, b: number, op: Op): Sum {
  return { a, b, op, answer: compute(a, b, op), missing: 'result' };
}

export function makeSum(tier: number, rnd: Rnd): Sum {
  switch (Math.max(1, Math.min(12, Math.round(tier)))) {
    case 1: {
      const a = between(rnd, 1, 8);
      return plain(a, between(rnd, 1, 10 - a), '+');
    }
    case 2: {
      const a = between(rnd, 2, 10);
      return plain(a, between(rnd, 1, a), '−');
    }
    case 3: {
      if (coin(rnd)) {
        const a = between(rnd, 3, 15);
        return plain(a, between(rnd, 2, 20 - a), '+');
      }
      const a = between(rnd, 8, 20);
      return plain(a, between(rnd, 2, a - 1), '−');
    }
    case 4: {
      // within 100, no carrying or borrowing
      if (coin(rnd)) {
        const at = between(rnd, 1, 7), au = between(rnd, 0, 8);
        const bt = between(rnd, 1, 9 - at), bu = between(rnd, 0, 9 - au);
        return plain(at * 10 + au, bt * 10 + bu, '+');
      }
      const at = between(rnd, 2, 9), au = between(rnd, 1, 9);
      const bt = between(rnd, 1, at - 1), bu = between(rnd, 0, au);
      return plain(at * 10 + au, bt * 10 + bu, '−');
    }
    case 5: {
      // within 100, with carrying or borrowing
      if (coin(rnd)) {
        const au = between(rnd, 2, 9), bu = between(rnd, 11 - au, 9);
        const at = between(rnd, 1, 6), bt = between(rnd, 1, 8 - at);
        return plain(at * 10 + au, bt * 10 + bu, '+');
      }
      const au = between(rnd, 0, 7), bu = between(rnd, au + 1, 9);
      const at = between(rnd, 3, 9), bt = between(rnd, 1, at - 2);
      return plain(at * 10 + au, bt * 10 + bu, '−');
    }
    case 6: {
      const table = [2, 5, 10][between(rnd, 0, 2)];
      const n = between(rnd, 1, 10);
      return coin(rnd) ? plain(table, n, '×') : plain(n, table, '×');
    }
    case 7: {
      const table = [3, 4, 2, 5][between(rnd, 0, 3)];
      const n = between(rnd, 2, 10);
      return coin(rnd) ? plain(table, n, '×') : plain(n, table, '×');
    }
    case 8: {
      const a = between(rnd, 6, 9);
      const n = between(rnd, 3, 10);
      return coin(rnd) ? plain(a, n, '×') : plain(n, a, '×');
    }
    case 9: {
      if (coin(rnd)) {
        const b = between(rnd, 2, 10);
        return plain(b * between(rnd, 2, 10), b, '÷');
      }
      return plain(between(rnd, 6, 12), between(rnd, 6, 12), '×');
    }
    case 10: {
      // the missing number
      if (coin(rnd)) {
        const a = between(rnd, 3, 12), b = between(rnd, 3, 12);
        return { a, b, op: '×', answer: b, missing: 'b' };
      }
      const a = between(rnd, 15, 70), b = between(rnd, 12, 99 - a);
      return { a, b, op: '+', answer: b, missing: 'b' };
    }
    case 11: {
      if (coin(rnd)) {
        const a = between(rnd, 120, 680);
        return plain(a, between(rnd, 110, 999 - a), '+');
      }
      const a = between(rnd, 300, 999);
      return plain(a, between(rnd, 110, a - 50), '−');
    }
    default: {
      if (coin(rnd)) return plain(between(rnd, 12, 49), between(rnd, 3, 9), '×');
      const b = between(rnd, 3, 9);
      return plain(b * between(rnd, 11, 25), b, '÷');
    }
  }
}

const OP_SAY = { '+': 'plus', '−': 'minus', '×': 'times', '÷': 'dividedBy' } as const;

function secondsFor(tier: number): number {
  if (tier <= 3) return 12;
  if (tier <= 5) return 22;
  if (tier <= 8) return 12;
  if (tier <= 10) return 22;
  return 45;
}

function sumQuestion(tier: number, rnd: Rnd, _level: Level): Question {
  const s = makeSum(tier, rnd);
  const result = compute(s.a, s.b, s.op);
  const speakable = s.missing === 'result' && s.a <= MAX_SPOKEN_NUMBER && s.b <= MAX_SPOKEN_NUMBER;
  // Counters under the numbers help with the first sums.
  const counters = tier <= 3 && s.missing === 'result' && (s.op === '+' || s.op === '−') && s.a <= 20 && s.b <= 20;
  return {
    show(host) {
      const part = (text: string, cls = '') => h('span', { class: `sum-part ${cls}`.trim() }, text);
      const line = h('div', { class: 'sum-line' },
        part(String(s.a)),
        part(s.op, 'op'),
        s.missing === 'b' ? part('?', 'hole') : part(String(s.b)),
        part('=', 'op'),
        s.missing === 'result' ? part('?', 'hole') : part(String(result)));
      host.append(line);
      if (counters) {
        const row = (n: number, cls: string, crossed = 0) => {
          const r = h('div', { class: `counters ${cls}` });
          for (let i = 0; i < n; i++) r.append(h('span', { class: i >= n - crossed ? 'counter gone' : 'counter' }));
          return r;
        };
        // a plus sum: two groups to join; a minus sum: all of them, and the ones that go away crossed out
        host.append(h('div', { class: 'counter-rows' }, s.op === '+' ? row(s.a, 'first') : row(s.a, 'first', s.b), s.op === '+' ? row(s.b, 'second') : null));
      }
    },
    say: speakable ? [String(s.a), t(OP_SAY[s.op]), String(s.b)] : [t('whatAnswer')],
    answer: { kind: 'number', value: s.answer },
    explain: s.answer <= MAX_SPOKEN_NUMBER ? [t('theAnswerIs'), String(s.answer)] : [],
    seconds: secondsFor(tier),
  };
}

export const sumsQuiz: QuizSpec = { game: 'sums', bands: SUM_BANDS, make: sumQuestion };
