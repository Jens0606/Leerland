// The games of the islands.
import { registerGame } from './registry';
import { quizScreen } from './quiz';
import { countQuiz } from './count';
import { sumsQuiz } from './sums';
import { patternsQuiz } from './patterns';
import { soundsQuiz } from './sounds';
import { firstQuiz } from './first';
import { buildQuiz } from './build';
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
  registerGame({ id: 'sums', island: 'numbers', title: 'gameSums', pic: 'heavy-equals-sign', ages: ['6-8', '9-11'], open: () => quizScreen(sumsQuiz) });
  registerGame({ id: 'patterns', island: 'thinking', title: 'gamePatterns', pic: 'puzzle-piece', ages: ['3-5', '6-8', '9-11'], open: () => quizScreen(patternsQuiz) });
}
