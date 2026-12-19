// "Count with me": a number of things on the grass; how many are there?
// Tapping a thing counts it out loud. From step 5 there are two groups to
// add together.
import { lang, t } from '../i18n';
import { word } from '../content/words';
import type { TierBands } from '../levels';
import { say } from '../voice/player';
import { sfx } from '../sfx';
import { h, pic, pick, shuffle } from '../ui/dom';
import type { Option, Question, QuizSpec, Rnd } from './quiz';

/** Things that are nice to count. */
export const COUNTABLE = ['apple', 'banana', 'carrot', 'strawberry', 'orange', 'ball', 'star', 'fish', 'flower', 'butterfly', 'duck', 'chick', 'balloon', 'car', 'heart', 'bee', 'frog', 'egg'];

export const COUNT_BANDS: TierBands = { '3-5': [1, 3], '6-8': [2, 6], '9-11': [4, 6] };

export interface CountTask {
  /** one or two groups of things */
  groups: Array<{ word: string; count: number }>;
  answer: number;
  choices: number[];
}

const between = (rnd: Rnd, lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));

/** Wrong answers close to the right one, never below zero and never the answer itself. */
export function nearbyNumbers(answer: number, howMany: number, rnd: Rnd, floor = 0): number[] {
  const out = new Set<number>();
  const offsets = shuffle([-3, -2, -1, 1, 2, 3], rnd);
  for (const o of offsets) {
    if (out.size >= howMany) break;
    if (answer + o >= floor) out.add(answer + o);
  }
  for (let n = answer + 4; out.size < howMany; n++) out.add(n);
  return [...out];
}

export function countTask(tier: number, rnd: Rnd): CountTask {
  const w = () => pick(COUNTABLE, rnd);
  let groups: CountTask['groups'];
  if (tier <= 1) groups = [{ word: w(), count: between(rnd, 1, 5) }];
  else if (tier === 2) groups = [{ word: w(), count: between(rnd, 3, 10) }];
  else if (tier === 3) groups = [{ word: w(), count: between(rnd, 6, 15) }];
  else if (tier === 4) groups = [{ word: w(), count: between(rnd, 11, 20) }];
  else {
    const max = tier === 5 ? 10 : 20;
    const a = between(rnd, 2, max - 2);
    const b = between(rnd, 1, max - a);
    const first = w();
    let second = w();
    while (second === first) second = w();
    groups = [{ word: first, count: a }, { word: second, count: b }];
  }
  const answer = groups.reduce((sum, g) => sum + g.count, 0);
  const wrong = nearbyNumbers(answer, tier <= 2 ? 2 : 3, rnd, 1);
  return { groups, answer, choices: shuffle([answer, ...wrong], rnd) };
}

function countQuestion(tier: number, rnd: Rnd): Question {
  const task = countTask(tier, rnd);
  const options: Option[] = task.choices.map((n) => ({ text: String(n) }));
  return {
    show(host) {
      let counted = 0;
      const size = task.answer > 10 ? 'many' : task.answer <= 5 ? 'few' : '';
      const field = h('div', { class: `count-field ${size} ${task.groups.length > 1 ? 'two' : ''}`.replace(/\s+/g, ' ').trim() });
      for (const g of task.groups) {
        const group = h('div', { class: 'count-group' });
        for (let i = 0; i < g.count; i++) {
          const thing = h('button', { class: 'thing', type: 'button', 'aria-label': word(g.word)[lang()] }, pic(word(g.word).pic));
          thing.addEventListener('click', () => {
            if (thing.classList.contains('counted')) return;
            counted++;
            thing.classList.add('counted');
            thing.append(h('span', { class: 'thing-number' }, String(counted)));
            sfx('tap');
            void say(String(counted));
          });
          group.append(thing);
        }
        field.append(group);
      }
      host.append(field);
    },
    say: [t('howMany')],
    answer: { kind: 'choice', options, correct: task.choices.indexOf(task.answer) },
    explain: [t('theAnswerIs'), String(task.answer)],
    seconds: tier >= 5 ? 25 : 20,
  };
}

export const countQuiz: QuizSpec = { game: 'count', bands: COUNT_BANDS, make: (tier, rnd) => countQuestion(tier, rnd) };

