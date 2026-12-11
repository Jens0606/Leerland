// Times tables. The child picks a table and collects stars for each one.
// First the table in order with rows of dots to count, then out of order,
// then typed on the number keys, and at the last step division and the
// missing number as well.
import { go, replace, state, type Screen } from '../app';
import { listProgress } from '../db';
import { t } from '../i18n';
import { isOlder, type GradeBand, type TierBands } from '../levels';
import { MAX_SPOKEN_NUMBER } from '../voice/phrases';
import { button, h, shuffle, stars } from '../ui/dom';
import { playerChip, topBar } from '../ui/common';
import { between, coin, distinct } from './kit';
import { quizScreen, type Question, type QuizSpec, type Rnd } from './quiz';
import { Recent } from './recent';

export const TABLE_BANDS: TierBands = { '3-5': [1, 1], '6-8': [1, 3], '9-11': [2, 4] };

/** `mix` is all the tables of the grade band, out of order. */
export const MIX = 'mix';

export function tablesFor(age: GradeBand): string[] {
  return isOlder(age) ? ['2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', MIX] : ['2', '3', '4', '5', '10'];
}

export interface TableTask {
  /** the sum as it is written, with the asked part left out: "4 × 3 = ?" or "3 × ? = 12" */
  parts: string[];
  /** the two numbers multiplied; `table` is the one of the chosen table */
  table: number;
  n: number;
  answer: number;
  kind: 'times' | 'divide' | 'missing';
  /** empty when the answer is typed */
  choices: number[];
  /** rows of dots to count */
  dots: boolean;
}

/** `turn` counts the questions of the round, for the step that goes through the table in order. */
export function tableTask(table: number, tier: number, rnd: Rnd, turn: number, recent?: Recent<number>): TableTask {
  const step = Math.max(1, Math.min(4, Math.round(tier)));
  let n: number;
  if (step === 1) n = (turn % 10) + 1;
  else {
    const max = step === 2 ? 10 : 12;
    let tries = 0;
    do n = between(rnd, step === 2 ? 1 : 2, max);
    while (recent?.items.includes(n) && ++tries < 20);
  }
  recent?.add(n);
  const product = table * n;
  if (step === 4 && rnd() < 0.6) {
    if (coin(rnd)) return { parts: [String(product), '÷', String(table), '=', '?'], table, n, answer: n, kind: 'divide', choices: [], dots: false };
    return { parts: [String(table), '×', '?', '=', String(product)], table, n, answer: n, kind: 'missing', choices: [], dots: false };
  }
  // the table is said "1 × 3, 2 × 3, 3 × 3"; later the numbers also swap places
  const swapped = step >= 3 && coin(rnd);
  const parts = swapped ? [String(table), '×', String(n), '=', '?'] : [String(n), '×', String(table), '=', '?'];
  let choices: number[] = [];
  if (step <= 2) {
    const near = shuffle([product + table, product - table, product + 1, product - 1, product + 2, product + 2 * table, product + 10], rnd).filter((x) => x > 0);
    choices = shuffle([product, ...distinct(product, near, step === 1 ? 2 : 3)], rnd);
  }
  return { parts, table, n, answer: product, kind: 'times', choices, dots: step === 1 };
}

function seconds(tier: number): number {
  return tier <= 1 ? 15 : tier >= 4 ? 14 : 10;
}

function tableQuestion(task: TableTask, tier: number): Question {
  const product = task.table * task.n;
  const said = task.kind === 'times' && product <= MAX_SPOKEN_NUMBER
    ? [task.parts[0], t('times'), task.parts[2]]
    : task.kind === 'divide' && product <= MAX_SPOKEN_NUMBER
      ? [String(product), t('dividedBy'), String(task.table)]
      : [t('whichMissing')];
  return {
    show(host) {
      const line = h('div', { class: 'sum-line' });
      for (const p of task.parts) line.append(h('span', { class: `sum-part ${p === '?' ? 'hole' : /^\d+$/.test(p) ? '' : 'op'}`.trim() }, p));
      host.append(line);
      if (task.dots) {
        // n rows of `table` dots: "4 × 3" is four rows of three
        const grid = h('div', { class: 'dot-rows', style: `--cols:${task.table}`, 'data-rows': task.n });
        for (let r = 0; r < task.n; r++) {
          const row = h('div', { class: 'dot-row' });
          for (let c = 0; c < task.table; c++) row.append(h('span', { class: 'counter' }));
          grid.append(row);
        }
        host.append(grid);
      }
    },
    say: said,
    answer: task.choices.length
      ? { kind: 'choice', options: task.choices.map((x) => ({ text: String(x) })), correct: task.choices.indexOf(task.answer) }
      : { kind: 'number', value: task.answer },
    explain: task.answer <= MAX_SPOKEN_NUMBER ? [t('theAnswerIs'), String(task.answer)] : [],
    seconds: seconds(tier),
  };
}

/** A round of one table (or of all of them mixed). */
export function tablesQuiz(item: string, age: GradeBand): QuizSpec {
  let turn = 0;
  const recent = new Recent<number>(3);
  const all = tablesFor(age).filter((x) => x !== MIX).map(Number);
  return {
    game: 'tables',
    item,
    bands: TABLE_BANDS,
    make(tier, rnd) {
      const table = item === MIX ? all[between(rnd, 0, all.length - 1)] : Number(item);
      // all mixed is never "in order with dots"
      const task = tableTask(table, item === MIX ? Math.max(2, tier) : tier, rnd, turn++, recent);
      return tableQuestion(task, tier);
    },
  };
}

/** The list of tables to choose from, with the stars earned for each. */
export async function tablePicker(): Promise<Screen> {
  const p = state.profile!;
  const progress = await listProgress(p.id, 'tables');
  const best = new Map(progress.map((x) => [x.item, x.stars]));
  const grid = h('div', { class: 'tile-grid tables' });
  for (const item of tablesFor(p.age)) {
    const b = button('tile', () => go(`/game/tables/${item}`),
      h('span', { class: 'tile-text' }, item === MIX ? '× ?' : `× ${item}`),
      item === MIX ? h('span', { class: 'tile-note' }, t('tableMix')) : null,
      stars(best.get(item) ?? 0, 'small'));
    b.dataset.item = item;
    grid.append(b);
  }
  const title = t('chooseTable');
  return { el: h('main', { class: 'screen picker picker-tables' }, topBar({ title, say: title, right: [playerChip()] }), grid) };
}

export function tablesScreen(item?: string): Screen | Promise<Screen> {
  const p = state.profile!;
  if (!item) return tablePicker();
  if (!tablesFor(p.age).includes(item)) {
    replace('/game/tables');
    return { el: h('main', {}) };
  }
  return quizScreen(tablesQuiz(item, p.age));
}
