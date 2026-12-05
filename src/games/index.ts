// The games of the first three islands.
import { registerGame } from './registry';
import { quizScreen } from './quiz';
import { countQuiz } from './count';
import { sumsQuiz } from './sums';
import { patternsQuiz } from './patterns';
import { pickerScreen, traceScreen } from './trace/view';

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
