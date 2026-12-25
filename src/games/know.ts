// Learning about the world: the body, nature, space, cars, countries.
// Steps: 1 tap the right picture (three) · 2 tap the right picture (four) ·
// 3 what is this? (a picture, three names) · 4 a question, four answers ·
// 5 the same, with the harder questions too.
// Science, life, animals, the earth, the body, nature and space have questions of their own for Grades 4 to 7 (know/up-*.ts): those
// grades get no "tap the picture" there, and Grades 2-3 start with questions in place of the names of pictures.
import { topic, type Fact, type Thing, type Topic, type Upper } from '../content/knowledge';
import { lang, t } from '../i18n';
import type { GradeBand, TierBands } from '../levels';
import { flag } from '../ui/flags';
import { h, pic, pick, shuffle } from '../ui/dom';
import { distinct, questionText } from './kit';
import type { Option, Question, QuizSpec, Rnd } from './quiz';
import { Recent } from './recent';

/** The subjects of Life Skills, Natural Sciences and Biology: pitched at the grade (steps 1-3 are mostly for Grade 1). */
const SCHOOL: TierBands = { '3-5': [1, 2], '6-8': [2, 5], '9-11': [4, 5] };
/** The other topics. */
const OTHER: TierBands = { '3-5': [1, 2], '6-8': [1, 4], '9-11': [3, 5] };
/** Topics that are a first meeting with something new at every grade (isiZulu words). */
const NEW: TierBands = { '3-5': [1, 2], '6-8': [1, 4], '9-11': [2, 5] };
const SCHOOL_TOPICS = ['body', 'nature', 'space', 'science', 'life', 'animals', 'earth'];
export const knowBands = (id: string): TierBands => (SCHOOL_TOPICS.includes(id) ? SCHOOL : id === 'zulu' ? NEW : OTHER);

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
  const right = pick(freshest(pool, (x) => x.id, avoid), rnd);
  const others = distinct(right.id, shuffle(pool, rnd).map((x) => x.id), howMany - 1).map((id) => pool.find((x) => x.id === id)!);
  return { right, others };
}

export interface FactTask {
  fact: Fact;
  /** the answers in the order shown, and the place of the right one */
  answers: string[];
  correct: number;
}

/** Those that were not asked lately; when all of them were, the ones asked longest ago (so that a short list never gives the same one twice in a round). */
export function freshest<T>(pool: readonly T[], id: (x: T) => string, avoid: readonly string[]): readonly T[] {
  const fresh = pool.filter((x) => !avoid.includes(id(x)));
  if (fresh.length) return fresh;
  return [...pool].sort((a, b) => avoid.indexOf(id(a)) - avoid.indexOf(id(b))).slice(0, Math.max(1, Math.floor(pool.length / 4)));
}

/** A question about the topic, with four answers of the same kind. */
export function factTask(tp: Topic, hard: boolean, rnd: Rnd, avoid: readonly string[] = [], l: 'af' | 'en' = lang()): FactTask {
  // at the hardest step two questions in three are hard ones (when the topic has enough of them)
  const difficult = tp.facts.filter((f) => f.hard);
  const pool = !hard ? tp.facts.filter((f) => !f.hard) : difficult.length >= 12 && rnd() < 0.67 ? difficult : tp.facts;
  const fact = pick(freshest(pool, (f) => f.q.en, avoid), rnd);
  const sameSet = tp.facts.filter((f) => f.set === fact.set).map((f) => f.a[l]);
  const wrong = distinct(fact.a[l], shuffle(sameSet, rnd), 3);
  const answers = shuffle([fact.a[l], ...wrong], rnd);
  return { fact, answers, correct: answers.indexOf(fact.a[l]) };
}

/** A question for Grades 4-5 or 6-7 from the topic's own list; on the lower steps the ordinary ones, on step 5 mostly the hard ones. */
export function upperTask(tp: Topic, g: 4 | 6, hard: boolean, rnd: Rnd, avoid: readonly string[] = []): Upper | null {
  const mine = (tp.upper ?? []).filter((u) => u.g === g);
  if (!mine.length) return null;
  const want = rnd() < (hard ? 0.8 : 0.1);
  const kind = mine.filter((u) => Boolean(u.hard) === want);
  const pool = kind.length ? kind : mine;
  return pick(freshest(pool, (u) => u.q.en, avoid), rnd);
}

const factScreen = (en: string, text: string): Question['show'] => (host) => host.append(h('div', { class: 'know-stage', 'data-fact': en }, questionText(text)));

function question(tp: Topic, recent: Recent, tier: number, rnd: Rnd, grade?: GradeBand): Question {
  const step = Math.max(1, Math.min(5, tier));
  const upper = grade === '4-5' || grade === '6-7' ? upperTask(tp, grade === '4-5' ? 4 : 6, step === 5, rnd, recent.items) : null;
  if (upper) {
    recent.add(upper.q.en);
    const l = lang();
    const options = shuffle([upper.a, ...upper.wrong], rnd);
    return {
      show: factScreen(upper.q.en, upper.q[l]),
      say: [upper.q[l]],
      answer: { kind: 'choice', options: options.map((o) => ({ text: o[l], say: o[l] })), correct: options.indexOf(upper.a), cls: 'word-options' },
      explain: [upper.a[l]],
      seconds: 26,
    };
  }
  // (Grades 2-3 read the names of pictures long since: the first step of theirs asks a question)
  if (step <= 3 && !(step === 3 && grade === '2-3' && SCHOOL_TOPICS.includes(tp.id) && rnd() < 0.75)) {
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
    show: factScreen(task.fact.q.en, task.fact.q[lang()]),
    say: [task.fact.q[lang()]],
    answer: { kind: 'choice', options: task.answers.map((a) => ({ text: a, say: a })), correct: task.correct, cls: 'word-options' },
    explain: [task.fact.a[lang()]],
    seconds: 20,
  };
}

export function knowQuiz(id: string): QuizSpec {
  const tp = topic(id);
  const recent = new Recent(14);
  return { game: id, bands: knowBands(id), make: (tier, rnd, level) => question(tp, recent, tier, rnd, level?.age) };
}

export const bodyQuiz = knowQuiz('body');
export const natureQuiz = knowQuiz('nature');
export const spaceQuiz = knowQuiz('space');
export const carsQuiz = knowQuiz('cars');
export const geoQuiz = knowQuiz('geo');
