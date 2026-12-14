// The zoo quiz: questions about the animals the child really has in the zoo (where they come from, what they eat, how big they are, where they
// live, what a baby or a group is called), made from the species data. It is a game of the Biology island ("Leer en verdien"), so it works like
// every other question game: a gentle second try, the answer shown after two wrong tries, stars, points, dollars for the zoo and water for the farm.
import { go, state, type Screen } from '../app';
import { lang, t, ui } from '../i18n';
import type { Option, Question, QuizSpec } from '../games/quiz';
import { quizScreen } from '../games/quiz';
import { Recent } from '../games/recent';
import { questionText } from '../games/kit';
import type { TierBands } from '../levels';
import { topBar } from '../ui/common';
import { button, h } from '../ui/dom';
import { speciesOf } from './data';
import { drawAnimalPicture } from './render';
import { loadZoo } from './state';
import type { Species, Zoo } from './types';
import { ZQ_SAY, zooQuestion, type ZQuestion } from './zooquestions';

export const ZOO_QUIZ_GAME = 'zooquiz';
export const ZOO_QUIZ_BANDS: TierBands = { '3-5': [1, 2], '6-8': [1, 4], '9-11': [2, 5] };

/** The kinds of animal the zoo has now (what the questions are about). */
export const ownedKinds = (zoo: Pick<Zoo, 'animals'>): string[] => [...new Set(zoo.animals.map((a) => a.sp))].filter((id) => speciesOf(id));

const spName = (s: Species): string => (lang() === 'af' ? s.af : s.en);

/** The animal's picture, drawn with the zoo's own sprites. */
export function speciesPicture(s: Species, size = 110): HTMLCanvasElement {
  const c = h('canvas', { class: 'zoo-thumb zq-pic', width: size * 2, height: size * 2 });
  c.style.width = `${size}px`;
  c.style.height = `${size}px`;
  const g = c.getContext('2d');
  if (g) {
    g.scale(2, 2);
    try { drawAnimalPicture(g, s, size); } catch { /* a missing sprite is simply not drawn */ }
  }
  return c;
}

/** What the screen shows for a question: the animal, its name and the question. */
export function questionStage(q: ZQuestion): HTMLElement {
  const sp = speciesOf(q.sp)!;
  return h('div', { class: 'know-stage zq-stage', 'data-sp': q.sp, 'data-type': q.type }, speciesPicture(sp), h('p', { class: 'zq-name' }, spName(sp)), questionText(t(ZQ_SAY[q.type])));
}

/** A question of the quiz screen made from a zoo question. */
export function asQuestion(q: ZQuestion): Question {
  const sp = speciesOf(q.sp)!;
  const options: Option[] = q.answers.map((a) => ({ text: a[lang()], say: a[lang()] }));
  return {
    show: (host) => host.append(questionStage(q)),
    say: [spName(sp), t(ZQ_SAY[q.type])],
    answer: { kind: 'choice', options, correct: q.correct, cls: 'word-options' },
    explain: [q.answers[q.correct][lang()]],
    seconds: 20,
  };
}

/** The question game for a zoo's animals. */
export function zooQuizSpec(owned: readonly string[]): QuizSpec {
  const recent = new Recent(Math.max(3, Math.min(10, owned.length * 3)));
  return {
    game: ZOO_QUIZ_GAME,
    bands: ZOO_QUIZ_BANDS,
    make: (tier, rnd) => {
      const q = zooQuestion(owned, state.profile!.age, tier, rnd, recent.items)!;
      recent.add(q.key);
      return asQuestion(q);
    },
  };
}

/** Opens the game: the questions are about the animals in the child's zoo (and when there are none yet, it says so and offers the zoo). */
export async function zooQuizOpen(): Promise<Screen> {
  const zoo = await loadZoo(state.profile!.id);
  const owned = ownedKinds(zoo);
  if (!owned.length) {
    return {
      el: h('main', { class: 'screen quiz quiz-zooquiz' }, topBar({}), h('div', { class: 'q-body' }, h('div', { class: 'q-stage' }, h('p', { class: 'q-text zq-none' }, ui('zqNone')), button('pill primary big', () => go('/zoo'), ui('zqToZoo')))),
      ),
    };
  }
  return quizScreen(zooQuizSpec(owned));
}
