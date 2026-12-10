// Graphs: a pictograph (a picture stands for one thing, or for several) and
// a bar graph, drawn here as pictures. The child reads how many, which is
// the most or the least, how many more, and how many altogether.
import { word } from '../content/words';
import { lang, t, type SayKey } from '../i18n';
import type { TierBands } from '../levels';
import { BASE } from '../platform';
import { MAX_SPOKEN_NUMBER } from '../voice/phrases';
import { h, shuffle, svg } from '../ui/dom';
import { between, distinct, questionText } from './kit';
import type { Option, Question, QuizSpec, Rnd } from './quiz';

export const GRAPH_BANDS: TierBands = { '3-5': [1, 1], '6-8': [1, 3], '9-11': [3, 5] };

/** What the graphs are about: a title and some things (words of the picture set). */
export const GRAPH_SETS: Array<{ title: SayKey; things: string[] }> = [
  { title: 'grTitleFruit', things: ['apple', 'banana', 'orange', 'pear', 'strawberry', 'watermelon'] },
  { title: 'grTitlePets', things: ['dog', 'cat', 'rabbit', 'fish', 'mouse', 'horse'] },
  { title: 'grTitleWild', things: ['lion', 'elephant', 'giraffe', 'zebra', 'monkey', 'hippo'] },
];

export type GraphKind = 'picto' | 'bar';
export type GraphAsk = 'howMany' | 'most' | 'least' | 'more' | 'total';

export interface GraphTask {
  kind: GraphKind;
  title: SayKey;
  /** word ids of the things */
  things: string[];
  /** how many of each; all different, and all in whole steps of `scale` */
  values: number[];
  /** a pictograph: how many one picture stands for; a bar graph: the distance between its lines */
  scale: number;
  ask: GraphAsk;
  /** the thing asked about, and (for "how many more") the one it is compared with */
  a: number;
  b?: number;
  /** a number to type, or the place of the right thing among the choices */
  answer: number;
  typed: boolean;
  /** what is picked from: numbers (how many) or the indexes of things (which) */
  choices: number[];
}

const CASES: Record<number, { kinds: GraphKind[]; scales: number[]; things: number; max: number; asks: GraphAsk[]; typed: boolean }> = {
  1: { kinds: ['picto'], scales: [1], things: 3, max: 6, asks: ['howMany'], typed: false },
  2: { kinds: ['picto'], scales: [1], things: 4, max: 8, asks: ['howMany', 'most', 'least'], typed: false },
  3: { kinds: ['bar'], scales: [1], things: 4, max: 10, asks: ['howMany', 'most', 'least'], typed: true },
  4: { kinds: ['picto', 'bar'], scales: [2], things: 4, max: 7, asks: ['howMany', 'more', 'most'], typed: true },
  5: { kinds: ['picto', 'bar'], scales: [5, 10], things: 4, max: 8, asks: ['more', 'total', 'howMany'], typed: true },
};

export function graphTask(tier: number, rnd: Rnd): GraphTask {
  const step = Math.max(1, Math.min(5, Math.round(tier)));
  const c = CASES[step];
  const set = GRAPH_SETS[between(rnd, 0, GRAPH_SETS.length - 1)];
  const things = shuffle(set.things, rnd).slice(0, c.things);
  const scale = c.scales[between(rnd, 0, c.scales.length - 1)];
  const kind = c.kinds[between(rnd, 0, c.kinds.length - 1)];
  const max = scale >= 5 ? Math.min(c.max, 7) : c.max;
  const values = shuffle(Array.from({ length: max }, (_, i) => (i + 1) * scale), rnd).slice(0, c.things);
  const ask = c.asks[between(rnd, 0, c.asks.length - 1)];
  const a = between(rnd, 0, things.length - 1);
  let b: number | undefined;
  let answer: number;
  let choices: number[] = [];
  let typed = c.typed;
  if (ask === 'most' || ask === 'least') {
    const best = values.indexOf(ask === 'most' ? Math.max(...values) : Math.min(...values));
    answer = best;
    typed = false;
    choices = shuffle(things.map((_, i) => i), rnd).slice(0, 4);
    if (!choices.includes(best)) choices[0] = best;
    choices = shuffle(choices, rnd);
  } else if (ask === 'more') {
    do b = between(rnd, 0, things.length - 1);
    while (b === a);
    answer = Math.abs(values[a] - values[b]);
    // (the one asked about is the bigger one)
    if (values[a] < values[b]) return { kind, title: set.title, things, values, scale, ask, a: b, b: a, answer, typed: true, choices: [] };
  } else if (ask === 'total') {
    answer = values.reduce((x, y) => x + y, 0);
    typed = true;
  } else {
    answer = values[a];
    if (!typed) {
      const near = [answer + 1, answer - 1, answer + 2, answer - 2, answer + 3].filter((x) => x > 0);
      choices = shuffle([answer, ...distinct(answer, shuffle(near, rnd), 2)], rnd);
    }
  }
  return { kind, title: set.title, things, values, scale, ask, a, b, answer, typed, choices };
}

// ----- the pictures -----

const label = (x: number, y: number, s: string, cls: string, size = 12, anchor = 'middle'): SVGTextElement => {
  const el = svg('text', { x, y, 'text-anchor': anchor, 'font-size': size, class: cls });
  el.textContent = s;
  return el;
};
const picture = (name: string, x: number, y: number, size: number) => svg('image', { href: `${BASE}pics/${name}.svg`, x, y, width: size, height: size });

function drawPicto(g: GraphTask): SVGSVGElement {
  const rows = g.things.length;
  const longest = Math.max(...g.values) / g.scale;
  const cell = 30, left = 112;
  const width = left + longest * cell + 12;
  const height = 34 + rows * 38 + 36;
  const el = svg('svg', { viewBox: `0 0 ${width} ${height}`, class: 'graph-svg picto', role: 'img', 'aria-hidden': 'true' });
  el.append(label(width / 2, 20, t(g.title), 'graph-title', 15));
  g.things.forEach((id, i) => {
    const y = 34 + i * 38;
    el.append(svg('rect', { x: 4, y: y - 2, width: width - 8, height: 36, rx: 8, class: i % 2 ? 'graph-row alt' : 'graph-row' }));
    el.append(label(10, y + 22, word(id)[lang()], 'graph-name', 13, 'start'));
    for (let k = 0; k < g.values[i] / g.scale; k++) el.append(picture(word(id).pic, left + k * cell, y + 1, 28));
  });
  // the key: what one picture stands for
  const ky = 34 + rows * 38 + 6;
  el.append(picture(word(g.things[0]).pic, 10, ky, 24));
  el.append(label(40, ky + 18, `= ${g.scale} ${t(g.scale === 1 ? 'grLearner' : 'grLearners')}`, 'graph-key', 14, 'start'));
  return el;
}

function drawBars(g: GraphTask): SVGSVGElement {
  const n = g.things.length;
  const top = 34, bottom = 210, left = 44, width = 360;
  const axisMax = Math.max(...g.values) + (g.scale >= 5 ? g.scale : 0);
  const max = Math.ceil(axisMax / g.scale) * g.scale;
  const Y = (v: number) => bottom - ((bottom - top) * v) / max;
  const el = svg('svg', { viewBox: `0 0 ${width} 276`, class: 'graph-svg bars', role: 'img', 'aria-hidden': 'true' });
  el.append(label(width / 2, 18, t(g.title), 'graph-title', 15));
  el.append(label(left - 6, top - 8, t('grLearners'), 'graph-axis', 10, 'end'));
  for (let v = 0; v <= max; v += g.scale) {
    el.append(svg('line', { x1: left, y1: Y(v), x2: width - 8, y2: Y(v), class: v === 0 ? 'axis-line base' : 'axis-line' }));
    el.append(label(left - 6, Y(v) + 4, String(v), 'graph-num', 11, 'end'));
  }
  const slot = (width - 8 - left) / n;
  g.things.forEach((id, i) => {
    const w = Math.min(54, slot - 14);
    const x = left + i * slot + (slot - w) / 2;
    el.append(svg('rect', { x, y: Y(g.values[i]), width: w, height: bottom - Y(g.values[i]), rx: 3, class: `graph-bar c${i % 4}`, 'data-value': g.values[i] }));
    el.append(picture(word(id).pic, x + w / 2 - 14, bottom + 6, 28));
    el.append(label(x + w / 2, bottom + 48, word(id)[lang()], 'graph-name', 11));
  });
  return el;
}

export function drawGraph(g: GraphTask): SVGSVGElement {
  return g.kind === 'picto' ? drawPicto(g) : drawBars(g);
}

// ----- the questions -----

const nameOf = (g: GraphTask, i: number) => word(g.things[i])[lang()];

/** The question as words: what is shown, and the clips that say it. */
export function graphWords(g: GraphTask): { text: string; say: string[] } {
  const nm = (i: number) => nameOf(g, i);
  switch (g.ask) {
    case 'howMany': return { text: `${t('grHowHead')} ${nm(g.a)}?`, say: [t('grHowHead'), nm(g.a)] };
    case 'more': return { text: `${t('grMoreHead')} ${nm(g.a)} ${t('grMoreMid')} ${nm(g.b!)}?`, say: [t('grMoreHead'), nm(g.a), t('grMoreMid'), nm(g.b!)] };
    case 'most': return { text: t('grMost'), say: [t('grMost')] };
    case 'least': return { text: t('grLeast'), say: [t('grLeast')] };
    case 'total': return { text: t('grTotal'), say: [t('grTotal')] };
  }
}

function graphQuestion(tier: number, rnd: Rnd): Question {
  const g = graphTask(tier, rnd);
  const words = graphWords(g);
  const which = g.ask === 'most' || g.ask === 'least';
  const options: Option[] = which ? g.choices.map((i) => ({ pic: word(g.things[i]).pic, text: nameOf(g, i), say: nameOf(g, i) })) : g.choices.map((x) => ({ text: String(x) }));
  return {
    show: (host) => host.append(h('div', { class: 'graph-stage', 'data-graph': g.kind, 'data-ask': g.ask }, drawGraph(g), questionText(words.text))),
    say: words.say,
    answer: g.typed
      ? { kind: 'number', value: g.answer }
      : { kind: 'choice', options, correct: which ? g.choices.indexOf(g.answer) : g.choices.indexOf(g.answer), cls: which ? 'graph-options' : 'word-options' },
    explain: which ? [nameOf(g, g.answer)] : g.answer <= MAX_SPOKEN_NUMBER ? [t('theAnswerIs'), String(g.answer)] : [],
    seconds: 40,
  };
}

export const graphsQuiz: QuizSpec = { game: 'graphs', bands: GRAPH_BANDS, make: (tier, rnd) => graphQuestion(tier, rnd) };
