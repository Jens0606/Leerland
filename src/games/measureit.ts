// Measure it: reading a ruler, a measuring jug, a kitchen scale and a
// thermometer, all drawn here as pictures. At the lower steps the reading is
// picked from a few; later it is typed on the number keys.
import { lang, t, type SayKey } from '../i18n';
import type { TierBands } from '../levels';
import { MAX_SPOKEN_NUMBER } from '../voice/phrases';
import { h, shuffle, svg } from '../ui/dom';
import { between, coin, distinct, questionText } from './kit';
import type { Question, QuizSpec, Rnd } from './quiz';
import { Recent } from './recent';

export const MEASURE_BANDS: TierBands = { '3-5': [1, 1], '6-8': [1, 4], '9-11': [3, 5] };

export type Inst = 'ruler' | 'jug' | 'scale' | 'thermo';
export const INSTS: Inst[] = ['ruler', 'jug', 'scale', 'thermo'];

export interface MeasureTask {
  inst: Inst;
  /** what is drawn (the numbers are in the units of the answer, except that a ruler is drawn in mm) */
  start: number;
  /** a ruler: where the pencil ends (mm); a jug, scale or thermometer: the reading */
  level: number;
  /** the whole range of the instrument: the jug's or scale's top, the thermometer's lowest and highest (min, max) */
  min: number;
  max: number;
  /** the space between marks, and between numbers */
  step: number;
  label: number;
  answer: number;
  unit: 'cm' | 'mm' | 'l' | 'ml' | 'kg' | 'g' | '°C';
  ask: SayKey;
  typed: boolean;
  choices: number[];
}

const fmt = (n: number, l = lang()) => (l === 'af' ? String(n).replace('.', ',') : String(n)).replace('-', '−');
export const withUnit = (n: number, unit: MeasureTask['unit'], l = lang()) => (unit === '°C' ? `${fmt(n, l)}°C` : `${fmt(n, l)} ${unit}`);

function choicesFor(task: Omit<MeasureTask, 'choices' | 'typed'>, rnd: Rnd, howMany: number): number[] {
  const a = task.answer;
  // wrong readings lie close by: one mark away, or two, and (for a thermometer) the same below zero
  const d = task.unit === 'cm' ? (Number.isInteger(a) ? 1 : 0.5) : task.unit === 'ml' || task.unit === 'g' || task.unit === '°C' ? task.step : 1;
  const [lo, hi] = task.unit === '°C' ? [task.min, task.max] : [0, task.unit === 'cm' ? 15 : task.unit === 'mm' ? 150 : task.max];
  const near = [a + d, a - d, a + 2 * d, a - 2 * d, a + 3 * d, a - 3 * d, -a, a + 10 * d].map((x) => Math.round(x * 100) / 100);
  const ok = near.filter((x) => x !== a && x >= lo && x <= hi && (task.unit === '°C' || x > 0));
  const wrong = distinct(a, [...shuffle(ok.slice(0, 6), rnd), ...ok.slice(6)], howMany - 1);
  return shuffle([a, ...wrong], rnd);
}

const multiples = (step: number, lo: number, hi: number) => {
  const out: number[] = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) out.push(v);
  return out;
};
const one = (rnd: Rnd, list: readonly number[]) => list[between(rnd, 0, list.length - 1)];

function ruler(tier: number, rnd: Rnd): Omit<MeasureTask, 'choices' | 'typed'> {
  const base = { inst: 'ruler' as const, min: 0, max: 150, label: 10 };
  if (tier <= 2) {
    const len = tier === 1 ? between(rnd, 2, 10) : between(rnd, 3, 15);
    return { ...base, start: 0, level: len * 10, step: 10, answer: len, unit: 'cm', ask: 'measLenCm' };
  }
  if (tier === 3) {
    const s = between(rnd, 1, 5), len = between(rnd, 3, 15 - s);
    return { ...base, start: s * 10, level: (s + len) * 10, step: 10, answer: len, unit: 'cm', ask: 'measLenCm' };
  }
  if (tier === 4) {
    const s = coin(rnd) ? 0 : between(rnd, 1, 4), halves = between(rnd, 3, 28 - s * 2);
    return { ...base, start: s * 10, level: s * 10 + halves * 5, step: 5, answer: halves / 2, unit: 'cm', ask: 'measLenCm' };
  }
  const len = between(rnd, 23, 98);
  return { ...base, start: 0, level: len, step: 1, answer: len, unit: 'mm', ask: 'measLenMm' };
}

function jug(tier: number, rnd: Rnd): Omit<MeasureTask, 'choices' | 'typed'> {
  const base = { inst: 'jug' as const, start: 0, min: 0 };
  if (tier === 1) {
    const v = between(rnd, 1, 4);
    return { ...base, max: 5, step: 1, label: 1, level: v, answer: v, unit: 'l', ask: 'measJugL' };
  }
  if (tier === 2) {
    const v = 100 * between(rnd, 1, 9);
    return { ...base, max: 1000, step: 100, label: 100, level: v, answer: v, unit: 'ml', ask: 'measJugMl' };
  }
  if (tier === 3) {
    const v = one(rnd, multiples(250, 250, 1750));
    return { ...base, max: 2000, step: 250, label: 500, level: v, answer: v, unit: 'ml', ask: 'measJugMl' };
  }
  if (tier === 4) {
    const v = one(rnd, multiples(50, 50, 950));
    return { ...base, max: 1000, step: 50, label: 100, level: v, answer: v, unit: 'ml', ask: 'measJugMl' };
  }
  const v = one(rnd, multiples(100, 100, 1900));
  return { ...base, max: 2000, step: 100, label: 500, level: v, answer: v, unit: 'ml', ask: 'measJugMl' };
}

function scale(tier: number, rnd: Rnd): Omit<MeasureTask, 'choices' | 'typed'> {
  const base = { inst: 'scale' as const, start: 0, min: 0 };
  if (tier === 1) {
    const v = between(rnd, 1, 9);
    return { ...base, max: 10, step: 1, label: 1, level: v, answer: v, unit: 'kg', ask: 'measScaleKg' };
  }
  if (tier === 2) {
    const v = between(rnd, 1, 4);
    return { ...base, max: 5, step: 0.5, label: 1, level: v, answer: v, unit: 'kg', ask: 'measScaleKg' };
  }
  if (tier === 3) {
    const v = 100 * between(rnd, 2, 9);
    return { ...base, max: 1000, step: 100, label: 100, level: v, answer: v, unit: 'g', ask: 'measScaleG' };
  }
  if (tier === 4) {
    const v = one(rnd, multiples(50, 50, 950).filter((x) => x % 100 !== 0));
    return { ...base, max: 1000, step: 50, label: 100, level: v, answer: v, unit: 'g', ask: 'measScaleG' };
  }
  const v = one(rnd, multiples(100, 100, 1900));
  return { ...base, max: 2000, step: 100, label: 500, level: v, answer: v, unit: 'g', ask: 'measScaleG' };
}

function thermo(tier: number, rnd: Rnd): Omit<MeasureTask, 'choices' | 'typed'> {
  const base = { inst: 'thermo' as const, start: 0, unit: '°C' as const, ask: 'measThermo' as const };
  if (tier === 1) {
    const v = one(rnd, multiples(5, 5, 35));
    return { ...base, min: 0, max: 40, step: 5, label: 10, level: v, answer: v };
  }
  if (tier === 2) {
    const v = one(rnd, multiples(2, 4, 38));
    return { ...base, min: 0, max: 40, step: 2, label: 10, level: v, answer: v };
  }
  if (tier === 3) {
    const v = between(rnd, 1, 49);
    return { ...base, min: 0, max: 50, step: 1, label: 5, level: v, answer: v };
  }
  if (tier === 4) {
    const v = one(rnd, multiples(2, -8, 38).filter((x) => x !== 0));
    return { ...base, min: -10, max: 40, step: 2, label: 10, level: v, answer: v };
  }
  const v = between(rnd, -9, 39);
  return { ...base, min: -10, max: 40, step: 1, label: 5, level: v, answer: v };
}

const MAKERS = { ruler, jug, scale, thermo };

export function measureTask(tier: number, rnd: Rnd, inst: Inst = INSTS[between(rnd, 0, 3)]): MeasureTask {
  const step = Math.max(1, Math.min(5, Math.round(tier)));
  const base = MAKERS[inst](step, rnd);
  // typed at the third and fifth step, when the reading is a whole number that is not below nothing; otherwise picked
  const typed = (step === 3 || step === 5) && Number.isInteger(base.answer) && base.answer >= 0;
  return { ...base, typed, choices: typed ? [] : choicesFor(base, rnd, step === 1 ? 3 : 4) };
}

// ----- the pictures -----

const text = (x: number, y: number, label: string, cls: string, size = 11, anchor = 'middle'): SVGTextElement => {
  const el = svg('text', { x, y, 'text-anchor': anchor, 'font-size': size, class: cls });
  el.textContent = label;
  return el;
};
const line = (x1: number, y1: number, x2: number, y2: number, cls: string) => svg('line', { x1, y1, x2, y2, class: cls });

function drawRuler(k: MeasureTask): SVGSVGElement {
  const el = svg('svg', { viewBox: '0 0 340 124', class: 'measure-svg ruler', role: 'img', 'aria-hidden': 'true' });
  // reading to the millimetre: the first 10 cm, drawn bigger
  const fine = k.step === 1;
  const per = fine ? 3.1 : 2, last = fine ? 100 : 150;
  const X = (mm: number) => 20 + mm * per;
  const xs = X(k.start), xe = X(k.level);
  // the pencil, and thin lines from its ends down to the ruler
  el.append(line(xs, 34, xs, 56, 'guide'), line(xe, 34, xe, 56, 'guide'));
  el.append(svg('rect', { x: xs, y: 12, width: Math.max(0, xe - xs - 14), height: 22, class: 'pencil-body' }));
  el.append(svg('rect', { x: xs, y: 12, width: 9, height: 22, class: 'pencil-end' }));
  el.append(svg('polygon', { points: `${xe - 14},12 ${xe},23 ${xe - 14},34`, class: 'pencil-tip' }));
  el.append(svg('rect', { x: 8, y: 56, width: X(last) + 12 - 8, height: 62, rx: 6, class: 'ruler-body' }));
  for (let mm = 0; mm <= last; mm++) {
    const cmTick = mm % 10 === 0;
    if (!cmTick && k.step > 5) continue;
    if (!cmTick && mm % 5 !== 0 && k.step > 1) continue;
    const len = cmTick ? 22 : mm % 5 === 0 ? 15 : 9;
    el.append(line(X(mm), 56, X(mm), 56 + len, cmTick ? 'tick major' : 'tick'));
    if (cmTick) el.append(text(X(mm), 100, String(mm / 10), 'num', 13));
  }
  el.append(text(X(last) + 4, 114, 'cm', 'unit', 11, 'end'));
  return el;
}

/** A point on a circle: degrees clockwise from the top. */
const polar = (cx: number, cy: number, r: number, deg: number): [number, number] => [cx + r * Math.sin((deg * Math.PI) / 180), cy - r * Math.cos((deg * Math.PI) / 180)];

function drawScale(k: MeasureTask): SVGSVGElement {
  const el = svg('svg', { viewBox: '0 0 240 230', class: 'measure-svg scale', role: 'img', 'aria-hidden': 'true' });
  const cx = 120, cy = 118;
  el.append(svg('rect', { x: 20, y: 196, width: 200, height: 28, rx: 10, class: 'scale-base' }));
  el.append(svg('circle', { cx, cy, r: 100, class: 'scale-face' }));
  const deg = (v: number) => -150 + (300 * v) / k.max;
  const count = Math.round(k.max / k.step);
  for (let i = 0; i <= count; i++) {
    const v = i * k.step;
    const major = Math.abs(v / k.label - Math.round(v / k.label)) < 1e-9;
    const [x1, y1] = polar(cx, cy, 94, deg(v)), [x2, y2] = polar(cx, cy, major ? 80 : 86, deg(v));
    el.append(line(x1, y1, x2, y2, major ? 'tick major' : 'tick'));
    if (major && v < k.max) {
      const [tx, ty] = polar(cx, cy, 66, deg(v));
      el.append(text(tx, ty + 4, String(v), 'num', k.label < 100 ? 13 : 11));
    }
  }
  el.append(text(cx, cy + 42, k.unit, 'unit', 14));
  const [nx, ny] = polar(cx, cy, 78, deg(k.level));
  el.append(line(cx, cy, nx, ny, 'needle'), svg('circle', { cx, cy, r: 6, class: 'needle-hub' }));
  return el;
}

function drawJug(k: MeasureTask): SVGSVGElement {
  const el = svg('svg', { viewBox: '0 0 220 270', class: 'measure-svg jug', role: 'img', 'aria-hidden': 'true' });
  const top = 36, bottom = 244, x0 = 80, x1 = 170;
  const Y = (v: number) => bottom - ((bottom - top) * v) / k.max;
  // water, then the glass over it
  el.append(svg('rect', { x: x0 + 2, y: Y(k.level), width: x1 - x0 - 4, height: bottom - Y(k.level) - 2, class: 'water' }));
  el.append(line(x0 + 2, Y(k.level), x1 - 2, Y(k.level), 'water-top'));
  el.append(svg('path', { d: `M${x0 - 8} ${top - 8} L${x0} ${top} V${bottom - 8} Q${x0} ${bottom} ${x0 + 10} ${bottom} H${x1 - 10} Q${x1} ${bottom} ${x1} ${bottom - 8} V${top}`, class: 'glass', fill: 'none' }));
  el.append(svg('path', { d: `M${x1} ${top + 18} H${x1 + 22} Q${x1 + 34} ${top + 18} ${x1 + 34} ${top + 40} V${top + 100} Q${x1 + 34} ${top + 120} ${x1 + 14} ${top + 122} H${x1}`, class: 'glass', fill: 'none' }));
  const count = Math.round(k.max / k.step);
  for (let i = 0; i <= count; i++) {
    const v = i * k.step;
    const major = Math.abs(v / k.label - Math.round(v / k.label)) < 1e-9;
    el.append(line(x0, Y(v), x0 + (major ? 22 : 12), Y(v), major ? 'tick major' : 'tick'));
    if (major) el.append(text(x0 - 6, Y(v) + 4, String(v), 'num', 12, 'end'));
  }
  el.append(text(x0 - 22, 22, k.unit, 'unit', 12, 'end'));
  return el;
}

function drawThermo(k: MeasureTask): SVGSVGElement {
  const el = svg('svg', { viewBox: '0 0 190 280', class: 'measure-svg thermo', role: 'img', 'aria-hidden': 'true' });
  const top = 16, bottom = 214, x = 70;
  const Y = (v: number) => bottom - ((bottom - top) * (v - k.min)) / (k.max - k.min);
  el.append(svg('rect', { x: x - 9, y: top - 8, width: 18, height: bottom - top + 14, rx: 9, class: 'glass-fill' }));
  el.append(svg('circle', { cx: x, cy: bottom + 22, r: 22, class: 'glass-fill' }));
  el.append(svg('circle', { cx: x, cy: bottom + 22, r: 15, class: 'mercury' }));
  el.append(svg('rect', { x: x - 5, y: Y(k.level), width: 10, height: bottom + 22 - Y(k.level), class: 'mercury' }));
  const count = Math.round((k.max - k.min) / k.step);
  for (let i = 0; i <= count; i++) {
    const v = k.min + i * k.step;
    const major = v % k.label === 0;
    el.append(line(x + 14, Y(v), x + (major ? 34 : 26), Y(v), v === 0 ? 'tick major zero' : major ? 'tick major' : 'tick'));
    if (major) el.append(text(x + 38, Y(v) + 4, fmt(v), 'num', 12, 'start'));
  }
  el.append(text(x + 60, 14, '°C', 'unit', 13, 'start'));
  return el;
}

export function drawMeasure(k: MeasureTask): SVGSVGElement {
  return k.inst === 'ruler' ? drawRuler(k) : k.inst === 'scale' ? drawScale(k) : k.inst === 'jug' ? drawJug(k) : drawThermo(k);
}

function measureQuestion(tier: number, rnd: Rnd, recent: Recent): Question {
  let task = measureTask(tier, rnd);
  for (let i = 0; i < 4 && recent.items.includes(task.inst); i++) task = measureTask(tier, rnd);
  recent.add(task.inst);
  return {
    show: (host) => host.append(h('div', { class: 'measure-stage', 'data-inst': task.inst, 'data-reading': task.answer }, drawMeasure(task), questionText(t(task.ask)))),
    say: [t(task.ask)],
    answer: task.typed
      ? { kind: 'number', value: task.answer }
      : { kind: 'choice', options: task.choices.map((x) => ({ text: withUnit(x, task.unit) })), correct: task.choices.indexOf(task.answer), cls: 'word-options' },
    explain: task.answer >= 0 && Number.isInteger(task.answer) && task.answer <= MAX_SPOKEN_NUMBER ? [t('theAnswerIs'), String(task.answer)] : [],
    seconds: task.typed ? 35 : 25,
  };
}

export function measureQuiz(): QuizSpec {
  const recent = new Recent(1);
  return { game: 'measureit', bands: MEASURE_BANDS, make: (tier, rnd) => measureQuestion(tier, rnd, recent) };
}
export const measureitQuiz = measureQuiz();
