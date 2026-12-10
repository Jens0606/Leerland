// Story sums: a short problem from daily life in South Africa, read on the
// screen, and the answer typed on the number keys. After two mistakes a bar
// model shows how the sum works out. The problems themselves are in
// content/wordsum.ts.
import { lang, t } from '../i18n';
import type { TierBands } from '../levels';
import { MAX_SPOKEN_NUMBER } from '../voice/phrases';
import { word } from '../content/words';
import { MAX_BAR_PARTS, makeWordSum, wordSumText, type Bar, type BarSeg, type WordSum } from '../content/wordsum';
import { h, pic, svg } from '../ui/dom';
import type { Question, QuizSpec, Rnd } from './quiz';
import { Recent } from './recent';

export const WORDSUM_BANDS: TierBands = { '3-5': [1, 1], '6-8': [1, 3], '9-11': [3, 5] };

/** The picture of each problem (a word of the picture set). */
export const WORDSUM_PIC: Record<string, string> = {
  pencils: 'pencil', pies: 'cake', sosaties: 'fire', teams: 'ball', change: 'juice', taxifare: 'van', taxistop: 'bus', farm: 'cow',
  goals: 'ball', try: 'ball', ribbon: 'gift', mealie: 'bag', tank: 'bucket', reading: 'book', half: 'popcorn', pizza: 'hamburger',
  third: 'ball', match: 'ball', sweets: 'ice', friends: 'gift', change2: 'juice', taxi2: 'bus', boxes: 'apple', bread: 'bread',
  rugby2: 'ball', oranges: 'orange', cakes: 'milk', bus: 'bus', walk: 'house', zoo: 'monkey', stationery: 'pencil', potatoes: 'potato',
};

const W = 320;
const ROW = 74;

function text(x: number, y: number, label: string, size: number, cls: string): SVGTextElement {
  const el = svg('text', { x, y, 'text-anchor': 'middle', 'font-size': size, class: cls });
  el.textContent = label;
  return el;
}

/** The bar model: for each step one row, the parts side by side under a bracket that carries the whole. */
export function barModel(bars: Bar[]): SVGSVGElement {
  const el = svg('svg', { viewBox: `0 0 ${W} ${bars.length * ROW + 6}`, class: 'bar-model', role: 'img', 'aria-hidden': 'true' });
  /** A step on the way is worked out in the hint: its "?" shows the number that the next row goes on with. */
  const worked = (s: BarSeg, row: number): BarSeg => {
    if (!s.unknown || row === bars.length - 1) return s;
    const next = bars[row + 1];
    const same = [...next.segs, next.total].find((x) => x.value === s.value && !x.unknown && x.label);
    return { ...s, label: same ? same.label : String(s.value), unknown: false };
  };
  bars.forEach((bar0, row) => {
    const bar: Bar = { segs: bar0.segs.map((s) => worked(s, row)), total: worked(bar0.total, row) };
    const top = row * ROW + 4;
    const x0 = 10, x1 = W - 10;
    // a part is never drawn too narrow to read
    const floor = bar.total.value * 0.1;
    const weights = bar.segs.map((s) => Math.max(s.value, floor));
    const sum = weights.reduce((a, b) => a + b, 0);
    // the bracket, with the whole written above it
    el.append(svg('path', { d: `M${x0} ${top + 26} V${top + 18} H${x1} V${top + 26}`, class: 'bar-bracket', fill: 'none' }));
    el.append(text(W / 2, top + 13, bar.total.label, 15, bar.total.unknown ? 'bar-label unknown' : 'bar-label'));
    let x = x0;
    bar.segs.slice(0, MAX_BAR_PARTS).forEach((s, i) => {
      const w = ((x1 - x0) * weights[i]) / sum;
      el.append(svg('rect', { x: x + 1, y: top + 30, width: Math.max(1, w - 2), height: 30, rx: 5, class: s.unknown ? 'bar-part unknown' : 'bar-part' }));
      if (s.label) el.append(text(x + w / 2, top + 51, s.label, w < 34 ? 10 : 14, s.unknown ? 'bar-label unknown' : 'bar-label'));
      x += w;
    });
  });
  return el;
}

function wordSumQuestion(tier: number, rnd: Rnd, recent: Recent): Question {
  const ws: WordSum = makeWordSum(tier, rnd, recent.items);
  recent.add(ws.id);
  const l = lang();
  const { story, ask } = wordSumText(ws, l);
  let stage: HTMLElement | null = null;
  return {
    show(host) {
      stage = host;
      host.append(h('div', { class: 'story-card word-sum', 'data-sum': ws.id, 'data-steps': ws.steps },
        h('div', { class: 'story-pics' }, pic(word(WORDSUM_PIC[ws.id]).pic)),
        h('p', { class: 'story-text' }, story, ' ', h('b', { class: 'story-ask' }, ask))));
    },
    say: [t('whatAnswer')],
    answer: { kind: 'number', value: ws.answer },
    explain: ws.answer <= MAX_SPOKEN_NUMBER ? [t('wsBars'), t('theAnswerIs'), String(ws.answer)] : [t('wsBars')],
    seconds: ws.steps === 2 ? 90 : 60,
    // after two mistakes: the bar model
    onReveal() {
      stage?.querySelector('.story-card')?.classList.add('solved');
      stage?.append(h('div', { class: 'bar-hint', 'data-bars': ws.bars.length }, h('p', { class: 'bar-hint-text' }, t('wsBars')), barModel(ws.bars)));
    },
    linger: 4500,
  };
}

export function wordSumQuiz(): QuizSpec {
  const recent = new Recent(6);
  return { game: 'wordsum', bands: WORDSUM_BANDS, make: (tier, rnd) => wordSumQuestion(tier, rnd, recent) };
}

export const wordsumQuiz = wordSumQuiz();
