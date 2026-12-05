// "Plus and minus" with pictures, for children who are just starting with
// sums: three apples and two more, or five balloons of which two fly away.
// The sum is written above the pictures, so that the signs become familiar.
import { t } from '../i18n';
import type { TierBands } from '../levels';
import { h, pick, shuffle } from '../ui/dom';
import { COUNTABLE, nearbyNumbers } from './count';
import { TapCounter, between, coin } from './kit';
import type { Question, QuizSpec, Rnd } from './quiz';

export const PLUS_BANDS: TierBands = { '3-5': [1, 3], '6-8': [2, 5], '9-11': [4, 5] };

export interface PlusTask {
  a: number;
  b: number;
  op: '+' | '−';
  answer: number;
  choices: number[];
  /** what is counted */
  word: string;
}

export function plusTask(tier: number, rnd: Rnd): PlusTask {
  const step = Math.max(1, Math.min(5, Math.round(tier)));
  let a: number, b: number, op: PlusTask['op'];
  if (step === 1) {
    op = '+';
    a = between(rnd, 1, 4);
    b = between(rnd, 1, 5 - a);
  } else if (step === 2) {
    op = '+';
    a = between(rnd, 1, 8);
    b = between(rnd, 1, Math.min(5, 10 - a));
  } else if (step === 3) {
    op = '−';
    a = between(rnd, 2, 5);
    b = between(rnd, 1, a - 1);
  } else if (step === 4) {
    op = '−';
    a = between(rnd, 4, 10);
    b = between(rnd, 1, a);
  } else if (coin(rnd)) {
    op = '+';
    a = between(rnd, 4, 14);
    b = between(rnd, 2, Math.min(9, 20 - a));
  } else {
    op = '−';
    a = between(rnd, 9, 20);
    b = between(rnd, 2, 9);
  }
  const answer = op === '+' ? a + b : a - b;
  const wrong = nearbyNumbers(answer, step <= 2 ? 2 : 3, rnd, 0);
  return { a, b, op, answer, choices: shuffle([answer, ...wrong], rnd), word: pick(COUNTABLE, rnd) };
}

function plusQuestion(tier: number, rnd: Rnd): Question {
  const task = plusTask(tier, rnd);
  const plus = task.op === '+';
  return {
    show(host) {
      const part = (text: string, cls = '') => h('span', { class: `sum-part ${cls}`.trim() }, text);
      host.append(h('div', { class: 'sum-line' }, part(String(task.a)), part(task.op, 'op'), part(String(task.b)), part('=', 'op'), part('?', 'hole')));
      const counter = new TapCounter();
      const size = task.a + (plus ? task.b : 0) > 10 ? 'many' : '';
      const group = (n: number, cls: string) => {
        const g = h('div', { class: `count-group ${cls}` });
        for (let i = 0; i < n; i++) g.append(counter.thing(task.word));
        return g;
      };
      const field = h('div', { class: `count-field plus-field ${size}`.trim() });
      if (plus) field.append(group(task.a, 'first'), h('span', { class: 'plus-sign' }, '+'), group(task.b, 'second'));
      else {
        // the ones that go away are still there, but pale and no longer counted
        const g = group(task.a, 'first');
        [...g.children].slice(task.a - task.b).forEach((c) => {
          c.classList.add('gone');
          (c as HTMLButtonElement).disabled = true;
        });
        field.append(g);
      }
      host.append(field);
    },
    say: [String(task.a), t(plus ? 'plus' : 'minus'), String(task.b), t(plus ? 'howManyTogether' : 'howManyLeft')],
    answer: { kind: 'choice', options: task.choices.map((n) => ({ text: String(n) })), correct: task.choices.indexOf(task.answer) },
    explain: [String(task.a), t(plus ? 'plus' : 'minus'), String(task.b), t('isEqualTo'), String(task.answer)],
    seconds: 20,
  };
}

export const plusQuiz: QuizSpec = { game: 'plus', bands: PLUS_BANDS, make: (tier, rnd) => plusQuestion(tier, rnd) };
