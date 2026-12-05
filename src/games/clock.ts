// "What time is it?": reading a clock with hands. First the full hours,
// then half past, quarter past and quarter to; later every five minutes,
// the 24-hour clock, and how much time goes by.
import { lang, t } from '../i18n';
import { isNamed, timeName as nameOf, type Time } from '../content/maths';
import type { TierBands } from '../levels';
import { h, pick, shuffle, svg } from '../ui/dom';
import { between, coin, distinct, questionText } from './kit';
import type { Option, Question, QuizSpec, Rnd } from './quiz';

export const CLOCK_BANDS: TierBands = { '3-5': [1, 1], '6-8': [1, 5], '9-11': [4, 8] };

const T = (hour: number, m: number): Time => ({ h: ((hour + 11) % 12) + 1, m });
export const sameTime = (a: Time, b: Time) => a.h === b.h && a.m === b.m;
/** Minutes after twelve. */
export const minutesOf = (x: Time) => (x.h % 12) * 60 + x.m;
/** The time `minutes` later, on a clock with hands. */
export function later(x: Time, minutes: number): Time {
  const total = (((minutesOf(x) + minutes) % 720) + 720) % 720;
  return T(Math.floor(total / 60), total % 60);
}

/** The time in words in the language of the app. */
const timeName = (x: Time) => nameOf(x, lang());

const two = (n: number) => String(n).padStart(2, '0');
/** "3:25" */
export const digital = (x: Time) => `${x.h}:${two(x.m)}`;
/** "15:25" – `pm` for the afternoon and evening */
export const digital24 = (x: Time, pm: boolean) => `${two((x.h % 12) + (pm ? 12 : 0))}:${two(x.m)}`;

export type ClockTask =
  /** a clock; which time is it? (in words, or as "3:25") */
  | { kind: 'read'; time: Time; choices: Time[]; correct: number; words: boolean }
  /** a time; which clock shows it? */
  | { kind: 'find'; time: Time; label: string; choices: Time[]; correct: number }
  /** a clock and "in 35 minutes" */
  | { kind: 'later'; time: Time; minutes: number; choices: Time[]; correct: number }
  /** from one time to another: how many minutes? */
  | { kind: 'between'; from: string; to: string; answer: number };

function pickChoices(time: Time, wrong: Time[], howMany: number, rnd: Rnd): { choices: Time[]; correct: number } {
  const choices = shuffle([time, ...distinct(time, wrong, howMany, sameTime)], rnd);
  return { choices, correct: choices.findIndex((c) => sameTime(c, time)) };
}

/** The mistake of reading the hands the wrong way round. */
function handsSwapped(x: Time): Time {
  return T(Math.round(x.m / 5) || 12, (x.h % 12) * 5);
}

export function clockTask(tier: number, rnd: Rnd): ClockTask {
  const step = Math.max(1, Math.min(8, Math.round(tier)));
  const hour = between(rnd, 1, 12);
  switch (step) {
    case 1: {
      const time = T(hour, 0);
      return { kind: 'read', time, words: true, ...pickChoices(time, shuffle([T(hour + 1, 0), T(hour - 1, 0), T(hour + 6, 0), T(hour + 2, 0)], rnd), 2, rnd) };
    }
    case 2: {
      const time = T(hour, coin(rnd) ? 30 : pick([0, 30], rnd));
      const other = time.m === 30 ? 0 : 30;
      return { kind: 'read', time, words: true, ...pickChoices(time, [...shuffle([T(hour + 1, time.m), T(hour, other), T(hour - 1, time.m)], rnd), T(hour + 1, other)], 2, rnd) };
    }
    case 3: {
      const time = T(hour, pick([15, 45, 15, 45, 30], rnd));
      const mirror = time.m === 15 ? 45 : time.m === 45 ? 15 : 0;
      return { kind: 'read', time, words: true, ...pickChoices(time, [T(hour, mirror), ...shuffle([T(hour + 1, time.m), T(hour - 1, time.m), T(hour, 30), T(hour, 0), handsSwapped(time)].filter(isNamed), rnd)], 3, rnd) };
    }
    case 4: {
      const time = T(hour, pick([0, 15, 30, 45], rnd));
      const wrong = [handsSwapped(time), ...shuffle([T(hour + 1, time.m), T(hour - 1, time.m), T(hour, (time.m + 30) % 60), T(hour, (time.m + 15) % 60)], rnd)];
      return { kind: 'find', time, label: timeName(time), ...pickChoices(time, wrong, 3, rnd) };
    }
    case 5: {
      const time = T(hour, 5 * between(rnd, 1, 11));
      const wrong = [handsSwapped(time), ...shuffle([T(hour + 1, time.m), T(hour - 1, time.m), T(hour, (time.m + 5) % 60), T(hour, (time.m + 55) % 60), T(hour, (time.m + 30) % 60)], rnd)];
      return { kind: 'read', time, words: false, ...pickChoices(time, wrong, 3, rnd) };
    }
    case 6: {
      const time = T(hour, 5 * between(rnd, 0, 11));
      const wrong = [handsSwapped(time), ...shuffle([T(hour + 1, time.m), T(hour - 1, time.m), T(hour + 2, time.m), T(hour, (time.m + 15) % 60), T(hour, (time.m + 30) % 60)], rnd)];
      // the afternoon: 15:40 is twenty to four
      return { kind: 'find', time, label: digital24(time, true), ...pickChoices(time, wrong, 3, rnd) };
    }
    case 7: {
      const time = T(hour, 5 * between(rnd, 0, 11));
      const minutes = pick([20, 25, 35, 40, 45, 50, 55, 70, 75, 90], rnd);
      const answer = later(time, minutes);
      const wrong = [later(time, minutes - 60), later(time, minutes + 60), ...shuffle([later(time, minutes + 10), later(time, minutes - 10), later(time, minutes + 5), later(time, -minutes)], rnd)];
      const all = pickChoices(answer, wrong.filter((w) => !sameTime(w, time)), 3, rnd);
      return { kind: 'later', time, minutes, ...all };
    }
    default: {
      const startHour = between(rnd, 6, 20);
      const start = startHour * 60 + 5 * between(rnd, 0, 11);
      const answer = 5 * between(rnd, 7, 24);
      const end = start + answer;
      const show = (m: number) => `${two(Math.floor(m / 60))}:${two(m % 60)}`;
      return { kind: 'between', from: show(start), to: show(end), answer };
    }
  }
}

// ----- drawing -----

/** A clock with hands. The short blue hand shows the hour, the long orange one the minutes. */
export function clockFace(x: Time, cls = ''): SVGSVGElement {
  const el = svg('svg', { viewBox: '0 0 120 120', class: `clock-face ${cls}`.trim(), 'data-time': digital(x) });
  el.append(svg('circle', { cx: 60, cy: 60, r: 56, fill: '#fffaf0', stroke: '#5b4630', 'stroke-width': 4 }));
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * 2 * Math.PI;
    const big = i % 5 === 0;
    const r1 = big ? 46 : 49.5, r2 = 52;
    el.append(svg('line', { x1: 60 + r1 * Math.sin(a), y1: 60 - r1 * Math.cos(a), x2: 60 + r2 * Math.sin(a), y2: 60 - r2 * Math.cos(a), stroke: '#5b4630', 'stroke-width': big ? 2 : 0.8, 'stroke-linecap': 'round' }));
  }
  for (let n = 1; n <= 12; n++) {
    const a = (n / 12) * 2 * Math.PI;
    const label = svg('text', { x: 60 + 37 * Math.sin(a), y: 60 - 37 * Math.cos(a) + 4.6, 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700, fill: '#3b2a1a' });
    label.textContent = String(n);
    el.append(label);
  }
  const hand = (turn: number, length: number, width: number, colour: string, name: string) => {
    const a = turn * 2 * Math.PI;
    return svg('line', { class: name, x1: 60 - 6 * Math.sin(a), y1: 60 + 6 * Math.cos(a), x2: 60 + length * Math.sin(a), y2: 60 - length * Math.cos(a), stroke: colour, 'stroke-width': width, 'stroke-linecap': 'round' });
  };
  el.append(hand(((x.h % 12) + x.m / 60) / 12, 25, 5.5, '#2f6fb0', 'hand-hour'), hand(x.m / 60, 41, 3.5, '#e8641b', 'hand-minute'), svg('circle', { cx: 60, cy: 60, r: 4, fill: '#3b2a1a' }));
  return el;
}

// ----- the questions -----

function clockQuestion(tier: number, rnd: Rnd): Question {
  const task = clockTask(tier, rnd);
  switch (task.kind) {
    case 'read': {
      const option = (x: Time): Option => (task.words ? { text: timeName(x), say: timeName(x) } : { text: digital(x) });
      return {
        show: (host) => void host.append(clockFace(task.time, 'big')),
        say: [t('gameClock')],
        answer: { kind: 'choice', options: task.choices.map(option), correct: task.correct, cls: task.words ? 'times' : 'digital' },
        explain: task.words ? [t('itIs'), timeName(task.time)] : [],
        seconds: task.words ? 12 : 18,
      };
    }
    case 'find': {
      const named = isNamed(task.time) && task.label === timeName(task.time);
      return {
        show: (host) => void host.append(h('p', { class: `time-label ${named ? '' : 'digital'}`.trim() }, task.label)),
        say: named ? [t('whichClock'), task.label] : [t('whichClockTime')],
        answer: { kind: 'choice', options: task.choices.map((x) => ({ draw: () => clockFace(x) })), correct: task.correct, cls: 'clocks' },
        seconds: 18,
      };
    }
    case 'later':
      return {
        show(host) {
          host.append(h('div', { class: 'later-stage' }, clockFace(task.time, 'mid'), h('span', { class: 'later-arrow' }, `+ ${task.minutes} min`)));
        },
        say: [t('timeIn'), String(task.minutes), t('minutes')],
        answer: { kind: 'choice', options: task.choices.map((x) => ({ text: digital(x) })), correct: task.correct, cls: 'digital' },
        seconds: 30,
      };
    default: {
      const ask = t('minutesBetween');
      return {
        show(host) {
          host.append(h('div', { class: 'between-stage' }, h('span', { class: 'time-label digital' }, task.from), h('span', { class: 'later-arrow' }, '→'), h('span', { class: 'time-label digital' }, task.to)), questionText(ask));
        },
        say: [ask],
        answer: { kind: 'number', value: task.answer },
        explain: [t('theAnswerIs'), String(task.answer), t('minutes')],
        seconds: 45,
      };
    }
  }
}

export const clockQuiz: QuizSpec = { game: 'clock', bands: CLOCK_BANDS, make: (tier, rnd) => clockQuestion(tier, rnd) };
