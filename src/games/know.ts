// Learning about the world: the body, nature, space, cars, countries.
// Steps: 1 tap the right picture (three) · 2 tap the right picture (four) ·
// 3 what is this? (a picture, three names) · 4 a question, four answers ·
// 5 the same, with the harder questions too.
import { topic, type Fact, type Thing, type Topic } from '../content/knowledge';
import { lang, t } from '../i18n';
import type { TierBands } from '../levels';
import { flag } from '../ui/flags';
import { h, pic, pick, shuffle } from '../ui/dom';
import { distinct, questionText } from './kit';
import type { Option, Question, QuizSpec, Rnd } from './quiz';
import { Recent } from './recent';

export const KNOW_BANDS: Record<string, TierBands> = {
  body: { '3-5': [1, 2], '6-8': [1, 4], '9-11': [3, 5] },
  nature: { '3-5': [1, 2], '6-8': [1, 4], '9-11': [3, 5] },
  space: { '3-5': [1, 2], '6-8': [1, 4], '9-11': [3, 5] },
  cars: { '3-5': [1, 2], '6-8': [1, 3], '9-11': [3, 5] },
  geo: { '3-5': [1, 2], '6-8': [1, 3], '9-11': [2, 5] },
};

const name = (x: Thing) => x[lang()];

/** The picture or flag of a thing, as an answer to tap. */
function look(x: Thing): Option {
  return x.flag ? { draw: () => flag(x.flag!), say: name(x) } : { pic: x.pic, say: name(x) };
}

export interface FindTask {
  right: Thing;
  others: Thing[];
}

/** The things the first two levels tap: the topic's own (tp.core of them), so that the shapes quiz starts with shapes and not with a door. */
export const coreThings = (tp: Topic): Thing[] => (tp.core && tp.core < tp.things.length ? tp.things.slice(0, tp.core) : tp.things);

/** "Tap the heart": the thing, and wrong things next to it (from `pool`, the whole topic when it is not given). */
export function findTask(tp: Topic, howMany: number, rnd: Rnd, avoid: readonly string[] = [], pool: readonly Thing[] = tp.things): FindTask {
  const fresh = pool.filter((x) => !avoid.includes(x.id));
  const right = pick(fresh.length ? fresh : pool, rnd);
  const others = distinct(right.id, shuffle(pool, rnd).map((x) => x.id), howMany - 1).map((id) => pool.find((x) => x.id === id)!);
  return { right, others };
}

export interface FactTask {
  fact: Fact;
  /** the answers in the order shown, and the place of the right one */
  answers: string[];
  correct: number;
}

/** A question about the topic, with four answers of the same kind. */
export function factTask(tp: Topic, hard: boolean, rnd: Rnd, avoid: readonly string[] = [], l: 'af' | 'en' = lang()): FactTask {
  const pool = tp.facts.filter((f) => hard || !f.hard);
  const fresh = pool.filter((f) => !avoid.includes(f.q.en));
  const fact = pick(fresh.length ? fresh : pool, rnd);
  const sameSet = tp.facts.filter((f) => f.set === fact.set).map((f) => f.a[l]);
  const wrong = distinct(fact.a[l], shuffle(sameSet, rnd), 3);
  const answers = shuffle([fact.a[l], ...wrong], rnd);
  return { fact, answers, correct: answers.indexOf(fact.a[l]) };
}

function question(tp: Topic, recent: Recent, tier: number, rnd: Rnd): Question {
  const step = Math.max(1, Math.min(5, tier));
  if (step <= 3) {
    const task = findTask(tp, step === 1 ? 3 : step === 2 ? 4 : 3, rnd, recent.items, step <= 2 ? coreThings(tp) : tp.things);
    recent.add(task.right.id);
    const x = task.right;
    if (step === 3) {
      // a picture, and what is it called
      const options = shuffle([x, ...task.others], rnd);
      return {
        show: (host) => host.append(h('div', { class: 'know-stage', 'data-thing': x.id }, x.flag ? flag(x.flag, 'flag big') : pic(x.pic!))),
        say: [t(tp.what)],
        answer: { kind: 'choice', options: options.map((o) => ({ text: name(o), say: name(o) })), correct: options.indexOf(x), cls: 'word-options' },
        explain: [name(x)],
        seconds: 14,
      };
    }
    const options = shuffle([x, ...task.others], rnd);
    return {
      show: (host) => host.append(h('div', { class: 'know-stage', 'data-thing': x.id }, questionText(`${t(tp.tap)} ${name(x)}`))),
      say: [t(tp.tap), name(x)],
      answer: { kind: 'choice', options: options.map(look), correct: options.indexOf(x), cls: x.flag ? 'know-flags' : undefined },
      explain: [name(x)],
      seconds: 12,
    };
  }
  const task = factTask(tp, step === 5, rnd, recent.items);
  recent.add(task.fact.q.en);
  return {
    show: (host) => host.append(h('div', { class: 'know-stage', 'data-fact': task.fact.q.en }, questionText(task.fact.q[lang()]))),
    say: [task.fact.q[lang()]],
    answer: { kind: 'choice', options: task.answers.map((a) => ({ text: a, say: a })), correct: task.correct, cls: 'word-options' },
    explain: [task.fact.a[lang()]],
    seconds: 20,
  };
}

export function knowQuiz(id: string): QuizSpec {
  const tp = topic(id);
  const recent = new Recent(8);
  return { game: id, bands: KNOW_BANDS[id] ?? { '3-5': [1, 2], '6-8': [1, 4], '9-11': [2, 5] }, make: (tier, rnd) => question(tp, recent, tier, rnd) };
}

export const bodyQuiz = knowQuiz('body');
export const natureQuiz = knowQuiz('nature');
export const spaceQuiz = knowQuiz('space');
export const carsQuiz = knowQuiz('cars');
export const geoQuiz = knowQuiz('geo');
