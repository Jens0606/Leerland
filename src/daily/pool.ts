// The questions the daily challenge draws from: the question makers of the
// quiz games on the different islands (the same ones the games use).
import type { GradeBand } from '../levels';
import type { QuizSpec } from '../games/quiz';
import { game, offeredAt } from '../games/registry';
import { buildQuiz, spellQuiz } from '../games/build';
import { commonQuiz } from '../games/category';
import { clockQuiz } from '../games/clock';
import { compareQuiz } from '../games/compare';
import { countQuiz } from '../games/count';
import { firstQuiz, lastQuiz } from '../games/first';
import { fractionsQuiz } from '../games/fractions';
import { knowQuiz } from '../games/know';
import { moneyQuiz } from '../games/money';
import { patternsQuiz } from '../games/patterns';
import { plusQuiz } from '../games/plus';
import { puzzlesQuiz } from '../games/puzzles';
import { storiesQuiz } from '../games/stories';
import { sumsQuiz } from '../games/sums';
import { MIX, tablesQuiz } from '../games/tables';
import { gapQuiz } from '../games/english/gap';
import { listenQuiz } from '../games/english/listen';
import { nameQuiz } from '../games/english/name';
import { sentenceQuiz } from '../games/english/sentence';
import { vocabQuiz } from '../games/english/vocab';
import { findQuiz } from '../games/thinking/find';
import { logicQuiz } from '../games/thinking/logic';
import { oddQuiz } from '../games/thinking/odd';
import { shapesQuiz } from '../games/thinking/shapes';
import { sortQuiz } from '../games/thinking/sort';
import { subjectOfGame } from '../subjects';
import type { PoolGame } from './streak';

/** Topics of the question games that are made from a table of facts. */
const KNOW = ['body', 'nature', 'space', 'cars', 'geo', 'science', 'sa', 'life', 'animals', 'earth', 'history', 'culture', 'music', 'language', 'words', 'zulu', 'measure', 'shapes3d', 'art', 'maps'];

/**
 * Games with long or special ways of answering (a word search, a maze, a robot program,
 * drawing) are left out: five quick questions are wanted.
 */
const FIXED: QuizSpec[] = [
  firstQuiz, lastQuiz, buildQuiz, spellQuiz, commonQuiz, countQuiz, compareQuiz, plusQuiz, patternsQuiz, sumsQuiz, fractionsQuiz, clockQuiz,
  moneyQuiz, storiesQuiz, puzzlesQuiz, findQuiz, oddQuiz, sortQuiz, shapesQuiz, logicQuiz, listenQuiz, nameQuiz, vocabQuiz, sentenceQuiz, gapQuiz,
];

/** The question makers that suit a child of this grade band (a game that is not offered at that grade is left out). */
export function dailySpecs(age: GradeBand): Map<string, QuizSpec> {
  const out = new Map<string, QuizSpec>();
  for (const spec of [...FIXED, ...KNOW.map((id) => knowQuiz(id))]) if (offeredAt(game(spec.game)!, age)) out.set(spec.game, spec);
  if (offeredAt(game('tables')!, age)) out.set('tables', { ...tablesQuiz(MIX, age), game: 'tables' });
  return out;
}

/** The pool for planning: each game with its subject. */
export function dailyPool(age: GradeBand, lang: 'af' | 'en'): PoolGame[] {
  return [...dailySpecs(age).keys()].map((id) => ({ id, group: subjectOfGame(id, game(id)!.island, lang) ?? 'other' }));
}
