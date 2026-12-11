// Quick mental maths: rounds of ten sums against a friendly stopwatch.
// Nobody is ever stopped by the clock; being quick only adds a few points,
// and the best score of each kind of drill is kept for the child.
// The steps (1 to 5) mean the same in every kind: bigger numbers, and then
// carrying, bigger tables and the harder forms.
import { go, replace, state, type Screen } from '../app';
import { listProgress } from '../db';
import { t, ui, type SayKey } from '../i18n';
import type { GradeBand, TierBands } from '../levels';
import { MAX_SPOKEN_NUMBER } from '../voice/phrases';
import { button, h, pic, stars } from '../ui/dom';
import { playerChip, topBar } from '../ui/common';
import { between, coin } from './kit';
import { quizScreen, type Question, type QuizSpec, type Rnd } from './quiz';

export const DRILL_BANDS: TierBands = { '3-5': [1, 2], '6-8': [1, 4], '9-11': [3, 5] };

export const DRILL_TYPES = ['bonds', 'addsub', 'times', 'double', 'round', 'part', 'mix'] as const;
export type DrillType = (typeof DRILL_TYPES)[number];
export type Concrete = Exclude<DrillType, 'mix'>;

export const DRILL_TITLE: Record<DrillType, SayKey> = {
  bonds: 'drillBonds',
  addsub: 'drillAddSub',
  times: 'drillTimes',
  double: 'drillDouble',
  round: 'drillRound',
  part: 'drillPart',
  mix: 'drillMix',
};

/** The kinds of drill each grade band is offered. */
export function drillTypesFor(age: GradeBand): DrillType[] {
  return age === '1' ? ['bonds', 'addsub', 'double'] : [...DRILL_TYPES];
}

/** A piece of a drill sum: a number or sign, or words (a key of the texts). */
export type Tok = string | { s: SayKey };

export interface DrillTask {
  type: Concrete;
  /** what is shown: numbers, signs, "?" for the place of the answer, and words */
  tokens: Tok[];
  answer: number;
  /** the answer is the result of what is written (rather than a missing part) */
  result: boolean;
}

const isWord = (x: Tok): x is { s: SayKey } => typeof x !== 'string';
const clampTier = (tier: number) => Math.max(1, Math.min(5, Math.round(tier)));
const num = (n: number): Tok => String(n);
const pickOf = <T>(rnd: Rnd, list: readonly T[]): T => list[between(rnd, 0, list.length - 1)];
const multiplesOf = (k: number, lo: number, hi: number) => {
  const out: number[] = [];
  for (let n = Math.ceil(lo / k) * k; n <= hi; n += k) out.push(n);
  return out;
};

function bonds(tier: number, rnd: Rnd): DrillTask {
  const whole = tier <= 2 ? 10 : tier === 3 ? 20 : 100;
  const a = tier === 4 ? 10 * between(rnd, 1, 9) : whole === 10 ? between(rnd, 1, 9) : whole === 20 ? between(rnd, 1, 19) : between(rnd, 1, 99);
  const answer = whole - a;
  const form = tier === 1 ? 0 : between(rnd, 0, 2);
  if (form === 0) return { type: 'bonds', tokens: [num(a), '+', '?', '=', num(whole)], answer, result: false };
  if (form === 1) return { type: 'bonds', tokens: ['?', '+', num(a), '=', num(whole)], answer, result: false };
  return { type: 'bonds', tokens: [num(whole), '−', num(a), '=', '?'], answer, result: true };
}

function addsub(tier: number, rnd: Rnd): DrillTask {
  const plus = coin(rnd);
  let a: number, b: number;
  if (tier === 1) {
    // within 20, not over the ten
    if (plus) {
      const u = between(rnd, 0, 8);
      a = coin(rnd) ? 10 + u : between(rnd, 1, 8);
      b = between(rnd, 1, a >= 10 ? 9 - u : 9 - a);
    } else {
      const u = between(rnd, 1, 9);
      a = coin(rnd) ? 10 + u : between(rnd, 2, 9);
      b = between(rnd, 1, a > 10 ? u : a - 1);
    }
  } else if (tier === 2) {
    // within 20, over the ten
    if (plus) {
      a = between(rnd, 6, 9);
      b = between(rnd, 11 - a, 9);
    } else {
      a = between(rnd, 11, 18);
      b = between(rnd, (a % 10) + 1, Math.min(9, a - 2));
    }
  } else if (tier === 3) {
    // within 100, no carrying
    if (plus) {
      const au = between(rnd, 0, 8), at = between(rnd, 1, 7);
      const bu = between(rnd, 0, 9 - au), bt = between(rnd, 1, 9 - at);
      a = at * 10 + au;
      b = bt * 10 + bu;
    } else {
      const at = between(rnd, 2, 9), au = between(rnd, 1, 9);
      const bt = between(rnd, 1, at - 1), bu = between(rnd, 0, au);
      a = at * 10 + au;
      b = bt * 10 + bu;
    }
  } else if (tier === 4) {
    // within 100, with carrying
    if (plus) {
      const au = between(rnd, 2, 9), bu = between(rnd, 11 - au, 9);
      const at = between(rnd, 1, 6), bt = between(rnd, 1, 8 - at);
      a = at * 10 + au;
      b = bt * 10 + bu;
    } else {
      const au = between(rnd, 0, 7), bu = between(rnd, au + 1, 9);
      const at = between(rnd, 3, 9), bt = between(rnd, 1, at - 2);
      a = at * 10 + au;
      b = bt * 10 + bu;
    }
  } else if (plus) {
    // within 1000
    a = between(rnd, 120, 880);
    b = between(rnd, 11, Math.min(990, 999 - a));
  } else {
    a = between(rnd, 200, 999);
    b = between(rnd, 11, a - 20);
  }
  return { type: 'addsub', tokens: [num(a), plus ? '+' : '−', num(b), '=', '?'], answer: plus ? a + b : a - b, result: true };
}

const TABLES_AT: Record<number, number[]> = {
  1: [2, 5, 10],
  2: [2, 3, 4, 5, 10],
  3: [2, 3, 4, 5, 6, 7, 8, 9, 10],
  4: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  5: [3, 4, 5, 6, 7, 8, 9, 11, 12],
};

function times(tier: number, rnd: Rnd): DrillTask {
  const table = pickOf(rnd, TABLES_AT[tier]);
  const n = between(rnd, 2, tier <= 2 ? 10 : 12);
  const product = table * n;
  const kind = tier === 1 ? 0 : tier === 2 || tier === 3 ? (coin(rnd) ? 0 : 1) : between(rnd, 0, 2);
  // tier 1: times only, tier 2-3: also dividing, tier 4-5: and the missing number
  if (kind === 0) return { type: 'times', tokens: coin(rnd) ? [num(n), '×', num(table), '=', '?'] : [num(table), '×', num(n), '=', '?'], answer: product, result: true };
  if (kind === 1 || tier === 4) return { type: 'times', tokens: [num(product), '÷', num(table), '=', '?'], answer: n, result: true };
  return { type: 'times', tokens: [num(table), '×', '?', '=', num(product)], answer: n, result: false };
}

function double(tier: number, rnd: Rnd): DrillTask {
  const half = tier === 1 ? false : tier === 2 ? coin(rnd) : coin(rnd);
  if (!half) {
    const n = tier === 1 ? between(rnd, 1, 10) : tier === 2 ? between(rnd, 3, 12) : tier === 3 ? between(rnd, 11, 50) : tier === 4 ? between(rnd, 25, 99) : between(rnd, 101, 499);
    return { type: 'double', tokens: [{ s: 'drillDoubleQ' }, num(n), '=', '?'], answer: n * 2, result: true };
  }
  const max = tier === 2 ? 10 : tier === 3 ? 50 : tier === 4 ? 100 : 500;
  const n = 2 * between(rnd, tier === 2 ? 1 : tier === 3 ? 6 : tier === 4 ? 26 : 51, max);
  return { type: 'double', tokens: [{ s: 'drillHalfQ' }, num(n), '=', '?'], answer: n / 2, result: true };
}

/** Rounds half up: 45 to the nearest 10 is 50. */
export const roundTo = (n: number, unit: number) => Math.floor((n + unit / 2) / unit) * unit;

function round(tier: number, rnd: Rnd): DrillTask {
  let unit = 10;
  let n: number;
  const notMultiple = (x: number, u: number) => x % u !== 0;
  if (tier === 1) {
    do n = between(rnd, 11, 99);
    while (n % 10 === 0 || n % 10 === 5);
  } else if (tier === 2) {
    do n = between(rnd, 11, 99);
    while (!notMultiple(n, 10));
  } else if (tier === 3) {
    unit = 100;
    do n = between(rnd, 101, 999);
    while (n % 100 === 0 || n % 100 === 50);
  } else if (tier === 4) {
    unit = coin(rnd) ? 10 : 100;
    do n = between(rnd, 101, 999);
    while (!notMultiple(n, unit));
  } else {
    unit = coin(rnd) ? 10 : 100;
    do n = between(rnd, 1001, 9999);
    while (!notMultiple(n, unit));
  }
  return { type: 'round', tokens: [{ s: 'drillRoundA' }, num(n), { s: 'drillRoundB' }, num(unit), '=', '?'], answer: roundTo(n, unit), result: true };
}

type Fraction = { key: SayKey; of: number; times: number };
const FRACS: Record<string, Fraction> = {
  half: { key: 'drillFrac12', of: 2, times: 1 },
  quarter: { key: 'drillFrac14', of: 4, times: 1 },
  threeQ: { key: 'drillFrac34', of: 4, times: 3 },
  third: { key: 'drillFrac13', of: 3, times: 1 },
  twoThirds: { key: 'drillFrac23', of: 3, times: 2 },
  fifth: { key: 'drillFrac15', of: 5, times: 1 },
  tenth: { key: 'drillFrac110', of: 10, times: 1 },
};

function part(tier: number, rnd: Rnd): DrillTask {
  const kinds = tier === 1 ? ['half'] : tier === 2 ? ['half', 'quarter'] : tier === 3 ? ['half', 'quarter', 'tenth'] : tier === 4 ? ['quarter', 'third', 'fifth', 'tenth'] : ['threeQ', 'twoThirds', 'quarter', 'third', 'fifth'];
  const f = FRACS[pickOf(rnd, kinds)];
  const max = tier === 1 ? 20 : tier === 2 ? (f.of === 2 ? 100 : 40) : tier === 3 ? (f.of === 2 ? 200 : 100) : 120;
  // the amount is a whole number of the parts, and at least two of them
  const n = pickOf(rnd, multiplesOf(f.of, f.of * 2, max));
  return { type: 'part', tokens: [{ s: f.key }, num(n), '=', '?'], answer: (n / f.of) * f.times, result: true };
}

const MAKERS: Record<Concrete, (tier: number, rnd: Rnd) => DrillTask> = { bonds, addsub, times, double, round, part };

/** The kinds that a mixed drill draws from, at an age and step. */
export function mixFor(age: GradeBand, tier: number): Concrete[] {
  if (age === '1') return tier <= 2 ? ['bonds', 'addsub', 'double'] : ['bonds', 'addsub'];
  return ['bonds', 'addsub', 'times', 'double', 'round', 'part'];
}

export function drillTask(type: DrillType, tier: number, rnd: Rnd, age: GradeBand = '4-5'): DrillTask {
  const step = clampTier(tier);
  const concrete = type === 'mix' ? pickOf(rnd, mixFor(age, step)) : type;
  return MAKERS[concrete](step, rnd);
}

const OP_SAY = { '+': 'plus', '−': 'minus', '×': 'times', '÷': 'dividedBy' } as const;

/** What is said: the numbers and signs, when the voice can say them all; otherwise "which number is missing". */
export function drillSay(task: DrillTask): string[] {
  const out: string[] = [];
  for (const tok of task.tokens) {
    if (isWord(tok)) out.push(t(tok.s));
    else if (tok === '?' || tok === '=') continue;
    else if (tok in OP_SAY) out.push(t(OP_SAY[tok as keyof typeof OP_SAY]));
    else if (Number(tok) > MAX_SPOKEN_NUMBER) return [t(task.result ? 'whatAnswer' : 'whichMissing')];
    else out.push(tok);
  }
  return task.result ? out : [t('whichMissing')];
}

/** The seconds in which a quick answer earns all of the speed bonus. */
export function quickSeconds(tier: number, age: GradeBand): number {
  return (tier <= 2 ? 8 : tier === 3 ? 10 : tier === 4 ? 13 : 16) * (age === '1' ? 2 : 1);
}

function show(task: DrillTask, host: HTMLElement) {
  const line = h('div', { class: 'sum-line drill-line', 'data-drill': task.type });
  for (const tok of task.tokens) {
    if (isWord(tok)) line.append(h('span', { class: 'sum-part word' }, t(tok.s)));
    else line.append(h('span', { class: `sum-part ${tok === '?' ? 'hole' : /^\d+$/.test(tok) ? '' : 'op'}`.trim() }, tok));
  }
  host.append(line);
}

export function drillQuestion(type: DrillType, tier: number, rnd: Rnd, age: GradeBand): Question {
  const task = drillTask(type, tier, rnd, age);
  return {
    show: (host) => show(task, host),
    say: drillSay(task),
    answer: { kind: 'number', value: task.answer },
    explain: task.answer <= MAX_SPOKEN_NUMBER ? [t('theAnswerIs'), String(task.answer)] : [],
    seconds: quickSeconds(clampTier(tier), age),
  };
}

export function drillQuiz(item: DrillType = 'mix'): QuizSpec {
  return {
    game: 'drill',
    item,
    bands: DRILL_BANDS,
    drill: true,
    length: (level) => (level.age === '1' ? 6 : 10),
    make: (tier, rnd, level) => drillQuestion(item, tier, rnd, level.age),
  };
}

/** The kinds of drill to choose from, with the stars and the best score of each. */
export async function drillPicker(): Promise<Screen> {
  const p = state.profile!;
  const progress = new Map((await listProgress(p.id, 'drill')).map((x) => [x.item, x]));
  const grid = h('div', { class: 'tile-grid drills' });
  for (const type of drillTypesFor(p.age)) {
    const mine = progress.get(type);
    const b = button('tile', () => go(`/game/drill/${type}`),
      h('span', { class: 'tile-text' }, t(DRILL_TITLE[type])),
      stars(mine?.stars ?? 0, 'small'),
      mine?.best ? h('span', { class: 'tile-note drill-best' }, pic('stopwatch'), ` ${ui('best')}: ${mine.best}`) : null);
    b.dataset.item = type;
    grid.append(b);
  }
  const title = t('chooseDrill');
  return { el: h('main', { class: 'screen picker picker-drill' }, topBar({ title, say: title, right: [playerChip()] }), grid) };
}

export function drillScreen(item?: string): Screen | Promise<Screen> {
  const p = state.profile!;
  if (!item) return drillPicker();
  if (!drillTypesFor(p.age).includes(item as DrillType)) {
    replace('/game/drill');
    return { el: h('main', {}) };
  }
  return quizScreen(drillQuiz(item as DrillType));
}
