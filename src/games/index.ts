// The games of the islands.
import type { AgeBand, TierBands } from '../levels';
import { registerGame } from './registry';
import { seekQuiz } from './seek/view';
import { commonQuiz } from './category';
import { freeQuiz } from './freehand';
import { quizScreen } from './quiz';
import { countQuiz } from './count';
import { sumsQuiz } from './sums';
import { patternsQuiz } from './patterns';
import { firstQuiz, lastQuiz } from './first';
import { buildQuiz, spellQuiz } from './build';
import { compareQuiz } from './compare';
import { plusQuiz } from './plus';
import { tablesScreen } from './tables';
import { fractionsQuiz } from './fractions';
import { clockQuiz } from './clock';
import { drillScreen, DRILL_BANDS } from './drill';
import { wordsumQuiz } from './wordsum';
import { measureitQuiz } from './measureit';
import { graphsQuiz } from './graphs';
import { moneyQuiz } from './money';
import { storiesQuiz } from './stories';
import { searchQuiz } from './wordsearch';
import { bodyQuiz, carsQuiz, geoQuiz, natureQuiz, spaceQuiz, knowQuiz } from './know';
import { puzzlesQuiz } from './puzzles';
import { pickerScreen, traceScreen, wordScreen } from './trace/view';
import { findQuiz } from './thinking/find';
import { oddQuiz } from './thinking/odd';
import { sortQuiz } from './thinking/sort';
import { memoryQuiz } from './thinking/memory';
import { shapesQuiz } from './thinking/shapes';
import { mazeQuiz } from './thinking/maze';
import { logicQuiz } from './thinking/logic';
import { robotQuiz } from './thinking/robot';
import { seqQuiz } from './puzzle/seq';
import { mirrorQuiz } from './puzzle/mirror';
import { sudokuQuiz } from './puzzle/sudoku';
import { numgridQuiz } from './puzzle/numgrid';
import { timelineQuiz } from './puzzle/timeline';
import { deduceQuiz } from './puzzle/deduce';
import './puzzle/puzzle.css';
import { listenQuiz } from './english/listen';
import { nameQuiz } from './english/name';
import { vocabQuiz } from './english/vocab';
import { sentenceQuiz } from './english/sentence';
import { gapQuiz } from './english/gap';
import { openReadAloud, readAloudQuiz } from './english/readaloud';
import { cursiveQuiz } from './cursive/cursive';
import { joinQuiz } from './cursive/join';
import { penQuiz } from './cursive/pen';
/** The drawing code (with all its pictures) is large: it is fetched only when the drawing island is opened. */
const drawing = (): Promise<typeof import('../draw/views')> => import('../draw/views');
import { levelMapScreen } from '../ui/levelmap';
import { mapsOn, setPlayContext } from './levelplay';
import { GAMES, type IslandId } from './registry';
import { levelsIn, normChallenge } from '../levels';
/** (The same as ZOO_QUIZ_GAME and ZOO_QUIZ_BANDS in src/zoo/quiz.ts, which is loaded only when the zoo quiz is opened; tests/perf-split.test.ts keeps the two in step.) */
const ZOO_QUIZ_GAME = 'zooquiz';
const ZOO_QUIZ_BANDS: TierBands = { '3-5': [1, 2], '6-8': [1, 4], '9-11': [2, 5] };
import { DUEL_GAMES, type DuelGame } from './duel/logic';
import { COURSE_META, courseIdsWithFiles, gameOfCourse, loadDeep } from '../content/deep';
import { DEEP_BANDS, levelInfo, openDeep } from '../deep/view';

/** The island of the subject of each question game made from a table of facts. */
const KNOW_ISLAND: Record<string, IslandId> = {
  body: 'biology', nature: 'biology', animals: 'biology',
  space: 'science', earth: 'science', science: 'science',
  cars: 'technology',
  geo: 'geography', maps: 'geography',
  history: 'history',
  sa: 'social', culture: 'social',
  life: 'lifeskills',
  music: 'arts', art: 'arts',
  language: 'afrikaans', words: 'afrikaans',
  zulu: 'zulu',
  measure: 'maths', shapes3d: 'maths',
};
/** Games that are on more than one island: the language games are for Afrikaans and for English. */
const SHARED_ISLANDS: Record<string, IslandId[]> = { language: ['english'], words: ['english'] };

/** The island of each deep course. */
const COURSE_ISLAND: Record<string, IslandId> = {
  maths: 'maths', english: 'english', afrikaans: 'afrikaans', body: 'biology', space: 'science', earth: 'science', science: 'science',
  tech: 'technology', geography: 'geography', history: 'history', sa: 'social', life: 'lifeskills',
};

export function registerGames(): void {
  const ALL: AgeBand[] = ['3-5', '6-8', '9-11'];
  registerGame({ id: 'learn', island: 'arts', title: 'gameLearn', pic: 'pencil', ages: ALL, picker: true, fun: true, open: async (args) => (await drawing()).learnScreen(args) });
  registerGame({ id: 'colour', island: 'arts', title: 'gameColour', pic: 'artist-palette', ages: ALL, picker: true, fun: true, open: async (args) => (await drawing()).colourScreen(args) });
  registerGame({ id: 'sketch', island: 'arts', title: 'gameSketch', pic: 'paintbrush', ages: ALL, fun: true, open: async () => (await drawing()).sketchScreen() });
  registerGame({ id: 'bible', island: 'bible', title: 'gameBible', pic: 'open-book', ages: ALL, picker: true, open: async (args) => (await import('../bible/view')).openBible(args) });
  registerGame({
    id: 'letters',
    island: 'reading',
    title: 'gameLetters',
    pic: 'pencil',
    ages: ['3-5', '6-8'],
    picker: true,
    open: (args) => (args[0] ? traceScreen('letters', args[0]) : pickerScreen('letters')),
  });
  registerGame({ id: 'first', island: 'reading', title: 'gameFirst', pic: 'input-latin-lowercase', ages: ['3-5', '6-8'], bands: firstQuiz.bands, open: () => quizScreen(firstQuiz) });
  registerGame({ id: 'search', island: 'reading', title: 'gameSearch', pic: 'magnifying-glass-tilted-right', ages: ['3-5', '6-8', '9-11'], bands: searchQuiz.bands, open: () => quizScreen(searchQuiz) });
  registerGame({ id: 'last', island: 'reading', title: 'gameLast', pic: 'input-latin-letters', ages: ['3-5', '6-8', '9-11'], bands: lastQuiz.bands, open: () => quizScreen(lastQuiz) });
  registerGame({ id: 'build', island: 'reading', title: 'gameBuild', pic: 'brick', ages: ['3-5', '6-8', '9-11'], bands: buildQuiz.bands, open: () => quizScreen(buildQuiz) });
  registerGame({ id: 'common', island: 'reading', title: 'gameCommon', pic: 'puzzle-piece', ages: ['3-5', '6-8', '9-11'], bands: commonQuiz.bands, open: () => quizScreen(commonQuiz) });
  registerGame({ id: 'freehand', island: 'reading', title: 'gameFree', pic: 'pen', ages: ['6-8', '9-11'], bands: freeQuiz.bands, open: () => quizScreen(freeQuiz) });
  registerGame({ id: 'write', island: 'reading', title: 'gameWrite', pic: 'memo', ages: ['3-5', '6-8', '9-11'], open: (args) => wordScreen(args[0]) });
  registerGame({ id: 'cursive', island: 'reading', title: 'gameCursive', pic: 'pen', ages: ['6-8', '9-11'], bands: cursiveQuiz.bands, open: () => quizScreen(cursiveQuiz) });
  registerGame({ id: 'joinwrite', island: 'reading', title: 'gameJoin', pic: 'link', ages: ['6-8', '9-11'], bands: joinQuiz.bands, open: () => quizScreen(joinQuiz) });
  registerGame({ id: 'penpattern', island: 'reading', title: 'gamePenPattern', pic: 'water-wave', ages: ['3-5', '6-8'], bands: penQuiz.bands, open: () => quizScreen(penQuiz) });
  registerGame({
    id: 'digits',
    island: 'maths',
    title: 'gameDigits',
    pic: 'input-numbers',
    ages: ['3-5', '6-8'],
    picker: true,
    open: (args) => (args[0] ? traceScreen('digits', args[0]) : pickerScreen('digits')),
  });
  registerGame({ id: 'count', island: 'maths', title: 'gameCount', pic: 'abacus', ages: ['3-5', '6-8'], bands: countQuiz.bands, open: () => quizScreen(countQuiz) });
  registerGame({ id: 'compare', island: 'maths', title: 'gameCompare', pic: 'balance-scale', ages: ['3-5', '6-8'], bands: compareQuiz.bands, open: () => quizScreen(compareQuiz) });
  registerGame({ id: 'plus', island: 'maths', title: 'gamePlus', pic: 'plus', ages: ['3-5', '6-8'], bands: plusQuiz.bands, open: () => quizScreen(plusQuiz) });
  registerGame({ id: 'patterns', island: 'maths', title: 'gamePatterns', pic: 'puzzle-piece', ages: ['3-5', '6-8', '9-11'], bands: patternsQuiz.bands, open: () => quizScreen(patternsQuiz) });
  registerGame({ id: 'sums', island: 'maths', title: 'gameSums', pic: 'heavy-equals-sign', ages: ['6-8', '9-11'], bands: sumsQuiz.bands, open: () => quizScreen(sumsQuiz) });
  registerGame({ id: 'tables', island: 'maths', title: 'gameTables', pic: 'multiply', ages: ['6-8', '9-11'], picker: true, open: (args) => tablesScreen(args[0]) });
  registerGame({ id: 'fractions', island: 'maths', title: 'gameFractions', pic: 'pizza', ages: ['6-8', '9-11'], bands: fractionsQuiz.bands, open: () => quizScreen(fractionsQuiz) });
  registerGame({ id: 'clock', island: 'maths', title: 'gameClock', pic: 'alarm-clock', ages: ['6-8', '9-11'], bands: clockQuiz.bands, open: () => quizScreen(clockQuiz) });
  registerGame({ id: 'money', island: 'maths', title: 'gameMoney', pic: 'coin', ages: ['6-8', '9-11'], bands: moneyQuiz.bands, open: () => quizScreen(moneyQuiz) });
  registerGame({ id: 'stories', minGrade: 2, island: 'maths', title: 'gameStories', pic: 'thought-balloon', ages: ['6-8', '9-11'], bands: storiesQuiz.bands, open: () => quizScreen(storiesQuiz) });
  registerGame({ id: 'drill', island: 'maths', title: 'gameDrill', pic: 'stopwatch', ages: ALL, picker: true, bands: DRILL_BANDS, open: (args) => drillScreen(args[0]) });
  registerGame({ id: 'wordsum', minGrade: 2, island: 'maths', title: 'gameWordsum', pic: 'memo', ages: ['6-8', '9-11'], bands: wordsumQuiz.bands, open: () => quizScreen(wordsumQuiz) });
  registerGame({ id: 'measureit', island: 'maths', title: 'gameMeasureIt', pic: 'thermometer', ages: ['6-8', '9-11'], bands: measureitQuiz.bands, open: () => quizScreen(measureitQuiz) });
  registerGame({ id: 'graphs', island: 'maths', title: 'gameGraphs', pic: 'bar-chart', ages: ALL, bands: graphsQuiz.bands, open: () => quizScreen(graphsQuiz) });
  registerGame({ id: 'puzzles', island: 'maths', islands: ['thinking'], title: 'gamePuzzles', pic: 'light-bulb', ages: ['6-8', '9-11'], bands: puzzlesQuiz.bands, open: () => quizScreen(puzzlesQuiz) });
  for (const [spec, title, picName, ages] of [
    [bodyQuiz, 'gameBody', 'anatomical-heart', ['3-5', '6-8', '9-11']],
    [natureQuiz, 'gameNature', 'seedling', ['3-5', '6-8', '9-11']],
    [spaceQuiz, 'gameSpace', 'ringed-planet', ['3-5', '6-8', '9-11']],
    [carsQuiz, 'gameCars', 'automobile', ['3-5', '6-8', '9-11']],
    [geoQuiz, 'gameGeo', 'globe-showing-europe-africa', ['6-8', '9-11']],
  ] as const) registerGame({ id: spec.game, island: KNOW_ISLAND[spec.game] ?? 'science', title, pic: picName, ages: [...ages], bands: spec.bands, open: () => quizScreen(spec) });
  for (const [id, title, picName, ages] of [
    ['science', 'gameScience', 'test-tube', ['3-5', '6-8', '9-11']],
    ['sa', 'gameSA', 'mountain', ['6-8', '9-11']],
    ['life', 'gameLife', 'soap', ['3-5', '6-8', '9-11']],
    ['animals', 'gameAnimals', 'paw-prints', ['3-5', '6-8', '9-11']],
    
    ['earth', 'gameEarth', 'sun-behind-rain-cloud', ['3-5', '6-8', '9-11']],
    ['history', 'gameHistory', 'classical-building', ['6-8', '9-11']],
    ['culture', 'gameCulture', 'globe-with-meridians', ['6-8', '9-11']],
    ['music', 'gameMusic', 'musical-note', ['3-5', '6-8', '9-11']],
    ['language', 'gameLanguage', 'input-latin-letters', ['6-8', '9-11']],
    ['words', 'gameWords', 'speech-balloon', ['6-8', '9-11']],
    ['zulu', 'gameZulu', 'handshake', ['6-8', '9-11']],
    ['measure', 'gameMeasure', 'straight-ruler', ['6-8', '9-11']],
    ['shapes3d', 'gameShapes3d', 'package', ['3-5', '6-8', '9-11']],
    ['art', 'gameArt', 'artist-palette', ['3-5', '6-8', '9-11']],
    ['maps', 'gameMaps', 'compass', ['6-8', '9-11']],
  ] as const) {
    const spec = knowQuiz(id);
    const islands = SHARED_ISLANDS[id];
    registerGame({ id, island: KNOW_ISLAND[id] ?? 'science', ...(islands ? { islands } : {}), title, pic: picName, ages: [...ages], bands: spec.bands, open: () => quizScreen(spec) });
  }
  // the zoo quiz: questions about the animals of the child's own zoo (on the biology island, so it is part of "Learn and earn")
  registerGame({ id: ZOO_QUIZ_GAME, island: 'biology', title: 'gameZooQuiz', pic: 'lion', ages: ['3-5', '6-8', '9-11'], bands: ZOO_QUIZ_BANDS, open: async () => (await import('../zoo/quiz')).zooQuizOpen() });
  // A deep course for each subject (the headline option of the subject's island) that has units (lessons and hard questions, for the older children).
  // (which courses have files is known without loading them; the lessons are loaded when a course map opens)
  for (const id of courseIdsWithFiles()) {
    const c = COURSE_META.find((m) => m.id === id)!;
    registerGame({ id: gameOfCourse(id), island: COURSE_ISLAND[id] ?? 'thinking', course: true, title: c.say, pic: c.pic, ages: ['6-8', '9-11'], bands: DEEP_BANDS, prepare: async () => void (await loadDeep()), levelInfo: (age, level) => levelInfo(id, age, level), open: () => openDeep(id) });
  }
  registerGame({ id: 'find', island: 'thinking', title: 'gameFind', pic: 'magnifying-glass-tilted-left', ages: ['3-5', '6-8', '9-11'], bands: findQuiz.bands, open: () => quizScreen(findQuiz) });
  registerGame({ id: 'seek', island: 'thinking', title: 'gameSeek', pic: 'telescope', ages: ['3-5', '6-8', '9-11'], bands: seekQuiz.bands, open: () => quizScreen(seekQuiz) });
  registerGame({ id: 'odd', island: 'thinking', title: 'gameOdd', pic: 'thinking-face', ages: ['3-5', '6-8', '9-11'], bands: oddQuiz.bands, open: () => quizScreen(oddQuiz) });
  registerGame({ id: 'sort', island: 'thinking', title: 'gameSort', pic: 'card-file-box', ages: ['3-5', '6-8', '9-11'], bands: sortQuiz.bands, open: () => quizScreen(sortQuiz) });
  registerGame({ id: 'memory', island: 'thinking', title: 'gameMemory', pic: 'flower-playing-cards', ages: ['3-5', '6-8', '9-11'], bands: memoryQuiz.bands, open: () => quizScreen(memoryQuiz) });
  registerGame({ id: 'shapes', island: 'thinking', title: 'gameShapes', pic: 'triangular-ruler', ages: ['3-5', '6-8', '9-11'], bands: shapesQuiz.bands, open: () => quizScreen(shapesQuiz) });
  registerGame({ id: 'maze', island: 'thinking', title: 'gameMaze', pic: 'compass', ages: ['3-5', '6-8', '9-11'], bands: mazeQuiz.bands, open: () => quizScreen(mazeQuiz) });
  registerGame({ id: 'logic', island: 'thinking', title: 'gameLogic', pic: 'brain', ages: ['3-5', '6-8', '9-11'], bands: logicQuiz.bands, open: () => quizScreen(logicQuiz) });
  registerGame({ id: 'robot', island: 'thinking', title: 'gameRobot', pic: 'robot', ages: ['3-5', '6-8', '9-11'], bands: robotQuiz.bands, open: () => quizScreen(robotQuiz) });
  registerGame({ id: 'seqmem', island: 'thinking', title: 'gameSeqmem', pic: 'musical-keyboard', ages: ['3-5', '6-8', '9-11'], bands: seqQuiz.bands, open: () => quizScreen(seqQuiz) });
  registerGame({ id: 'mirror', island: 'thinking', title: 'gameMirror', pic: 'mirror', ages: ['3-5', '6-8', '9-11'], bands: mirrorQuiz.bands, open: () => quizScreen(mirrorQuiz) });
  registerGame({ id: 'sudoku', island: 'thinking', title: 'gameSudoku', pic: 'input-numbers', ages: ['6-8', '9-11'], bands: sudokuQuiz.bands, open: () => quizScreen(sudokuQuiz) });
  registerGame({ id: 'magic', island: 'thinking', title: 'gameMagic', pic: 'keycap-10', ages: ['6-8', '9-11'], bands: numgridQuiz.bands, open: () => quizScreen(numgridQuiz) });
  registerGame({ id: 'timeline', island: 'thinking', title: 'gameTimeline', pic: 'hourglass-not-done', ages: ['6-8', '9-11'], bands: timelineQuiz.bands, open: () => quizScreen(timelineQuiz) });
  registerGame({ id: 'deduce', island: 'thinking', title: 'gameDeduce', pic: 'detective', ages: ['6-8', '9-11'], bands: deduceQuiz.bands, open: () => quizScreen(deduceQuiz) });
  /** Chess is large (the engine, the bot, the puzzles): it is fetched only when it is opened. */
  registerGame({ id: 'chess', minGrade: 2, island: 'thinking', title: 'gameChess', pic: 'chess-pawn', ages: ['6-8', '9-11'], open: async () => (await import('./chess/view')).chessScreen() });
  registerGame({ id: 'listen', island: 'english', title: 'gameListen', pic: 'headphone', ages: ['3-5', '6-8', '9-11'], bands: listenQuiz.bands, open: () => quizScreen(listenQuiz) });
  registerGame({ id: 'name', island: 'english', title: 'gameName', pic: 'speech-balloon', ages: ['3-5', '6-8', '9-11'], bands: nameQuiz.bands, open: () => quizScreen(nameQuiz) });
  registerGame({ id: 'vocab', minGrade: 2, island: 'english', title: 'gameVocab', pic: 'books', ages: ['6-8', '9-11'], bands: vocabQuiz.bands, open: () => quizScreen(vocabQuiz) });
  registerGame({ id: 'spell', minGrade: 2, island: 'english', title: 'gameSpell', pic: 'input-latin-letters', ages: ['6-8', '9-11'], bands: spellQuiz.bands, open: () => quizScreen(spellQuiz) });
  registerGame({ id: 'sentence', minGrade: 2, island: 'english', title: 'gameSentence', pic: 'locomotive', ages: ['6-8', '9-11'], bands: sentenceQuiz.bands, open: () => quizScreen(sentenceQuiz) });
  registerGame({ id: 'readaloud', island: 'reading', islands: ['english'], title: 'gameReadAloud', pic: 'studio-microphone', ages: ['3-5', '6-8', '9-11'], bands: readAloudQuiz.bands, open: () => openReadAloud() });
  registerGame({ id: 'gap', minGrade: 2, island: 'english', title: 'gameGap', pic: 'red-question-mark', ages: ['6-8', '9-11'], bands: gapQuiz.bands, open: () => quizScreen(gapQuiz) });
  registerGame({ id: 'hear', island: 'reading', title: 'gameHear', pic: 'speaking-head', ages: ['3-5', '6-8'], picker: true, open: async (args) => (await import('./tales')).openTale('hear', args) });
  registerGame({ id: 'read', minGrade: 2, island: 'reading', title: 'gameRead', pic: 'open-book', ages: ['6-8', '9-11'], picker: true, open: async (args) => (await import('./tales')).openTale('read', args) });
  const duelPic: Record<DuelGame, string> = { tug: 'knot', eyes: 'eyes', pairs2: 'joker', four: 'yellow-circle', seek2: 'telescope' };
  const duelTitle = { tug: 'gameTug', eyes: 'gameEyes', pairs2: 'gamePairs2', four: 'gameFour', seek2: 'gameSeek2' } as const;
  for (const id of DUEL_GAMES) {
    registerGame({ id, island: 'together', title: duelTitle[id], pic: duelPic[id], ages: ['3-5', '6-8', '9-11'], picker: true, fun: true, open: async (args) => (await import('./duel/view')).openDuel(id, args) });
  }
  // Every quiz activity opens on its map of a hundred levels; a round is played at one level of it.
  {
    for (const g of GAMES) {
      if (!g.bands || g.fun || g.picker) continue;
      const round = g.open;
      g.open = (args) => {
        // (the tests of single games switch the map off)
        if (!mapsOn()) return round(args);
        if (args[0] === 'play') {
          const setting = normChallenge(args[1]);
          setPlayContext({ game: g.id, setting, level: Math.max(1, Math.min(levelsIn(setting), Number(args[2]) || 1)) });
          return round([]);
        }
        return levelMapScreen(g.id);
      };
    }
  }
}
