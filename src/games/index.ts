// The games of the islands.
import { registerGame } from './registry';
import { quizScreen } from './quiz';
import { countQuiz } from './count';
import { sumsQuiz } from './sums';
import { patternsQuiz } from './patterns';
import { soundsQuiz } from './sounds';
import { firstQuiz } from './first';
import { buildQuiz } from './build';
import { compareQuiz } from './compare';
import { plusQuiz } from './plus';
import { tablesScreen } from './tables';
import { fractionsQuiz } from './fractions';
import { clockQuiz } from './clock';
import { moneyQuiz } from './money';
import { storiesQuiz } from './stories';
import { puzzlesQuiz } from './puzzles';
import { pickerScreen, traceScreen, wordScreen } from './trace/view';

export function registerGames(): void {
  registerGame({
    id: 'letters',
    island: 'letters',
    title: 'gameLetters',
    pic: 'pencil',
    ages: ['3-5', '6-8'],
    picker: true,
    open: (args) => (args[0] ? traceScreen('letters', args[0]) : pickerScreen('letters')),
  });
  registerGame({ id: 'sounds', island: 'letters', title: 'gameSounds', pic: 'ear', ages: ['3-5', '6-8'], open: () => quizScreen(soundsQuiz) });
  registerGame({ id: 'first', island: 'letters', title: 'gameFirst', pic: 'input-latin-lowercase', ages: ['3-5', '6-8'], open: () => quizScreen(firstQuiz) });
  registerGame({ id: 'build', island: 'letters', title: 'gameBuild', pic: 'brick', ages: ['3-5', '6-8', '9-11'], open: () => quizScreen(buildQuiz) });
  registerGame({ id: 'write', island: 'letters', title: 'gameWrite', pic: 'memo', ages: ['3-5', '6-8', '9-11'], open: (args) => wordScreen(args[0]) });
  registerGame({
    id: 'digits',
    island: 'numbers',
    title: 'gameDigits',
    pic: 'input-numbers',
    ages: ['3-5', '6-8'],
    picker: true,
    open: (args) => (args[0] ? traceScreen('digits', args[0]) : pickerScreen('digits')),
  });
  registerGame({ id: 'count', island: 'numbers', title: 'gameCount', pic: 'abacus', ages: ['3-5', '6-8'], open: () => quizScreen(countQuiz) });
  registerGame({ id: 'compare', island: 'numbers', title: 'gameCompare', pic: 'balance-scale', ages: ['3-5', '6-8'], open: () => quizScreen(compareQuiz) });
  registerGame({ id: 'plus', island: 'numbers', title: 'gamePlus', pic: 'plus', ages: ['3-5', '6-8'], open: () => quizScreen(plusQuiz) });
  registerGame({ id: 'sums', island: 'numbers', title: 'gameSums', pic: 'heavy-equals-sign', ages: ['6-8', '9-11'], open: () => quizScreen(sumsQuiz) });
  registerGame({ id: 'tables', island: 'numbers', title: 'gameTables', pic: 'multiply', ages: ['6-8', '9-11'], picker: true, open: (args) => tablesScreen(args[0]) });
  registerGame({ id: 'fractions', island: 'numbers', title: 'gameFractions', pic: 'pizza', ages: ['6-8', '9-11'], open: () => quizScreen(fractionsQuiz) });
  registerGame({ id: 'clock', island: 'numbers', title: 'gameClock', pic: 'alarm-clock', ages: ['6-8', '9-11'], open: () => quizScreen(clockQuiz) });
  registerGame({ id: 'money', island: 'numbers', title: 'gameMoney', pic: 'coin', ages: ['6-8', '9-11'], open: () => quizScreen(moneyQuiz) });
  registerGame({ id: 'stories', island: 'numbers', title: 'gameStories', pic: 'thought-balloon', ages: ['6-8', '9-11'], open: () => quizScreen(storiesQuiz) });
  registerGame({ id: 'puzzles', island: 'numbers', title: 'gamePuzzles', pic: 'light-bulb', ages: ['6-8', '9-11'], open: () => quizScreen(puzzlesQuiz) });
  registerGame({ id: 'patterns', island: 'thinking', title: 'gamePatterns', pic: 'puzzle-piece', ages: ['3-5', '6-8', '9-11'], open: () => quizScreen(patternsQuiz) });
}
