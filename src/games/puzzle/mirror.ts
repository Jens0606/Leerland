// "Mirror": finish the mirror image of a pattern of squares over a line of
// symmetry (up and down, across, or on the diagonal; later two lines at once),
// and "how many lines of symmetry has this shape?".
import { group } from '../../content/groups';
import { word } from '../../content/words';
import { t } from '../../i18n';
import type { TierBands } from '../../levels';
import { BASE } from '../../platform';
import { sfx } from '../../sfx';
import { button, h, icon, pick, svg } from '../../ui/dom';
import { questionText } from '../kit';
import type { AnswerCtl, CustomView, Option, Question, QuizSpec, Rnd } from '../quiz';
import { COLOURS } from '../thinking/draw';
import { SYM_SHAPES, cellKey, lineChoices, mirrorPuzzle, symmetryAxes, usable, type Axis, type Cell, type MirrorPuzzle, type SymShape } from './sym';

export const MIRROR_BANDS: TierBands = { '3-5': [1, 2], '6-8': [2, 6], '9-11': [5, 9] };

interface MirrorStep {
  w: number;
  h: number;
  lines: Axis[][];
  fill: number;
  /** tap a square and it is put there if it is right; otherwise squares are switched on and off and then checked */
  auto: boolean;
  pics: boolean;
  /** the share of the questions that ask for the lines of symmetry of a shape */
  count: number;
}

const STEPS: MirrorStep[] = [
  { w: 4, h: 3, lines: [['v']], fill: 3, auto: true, pics: true, count: 0 },
  { w: 4, h: 4, lines: [['v'], ['h']], fill: 4, auto: true, pics: true, count: 0 },
  { w: 6, h: 6, lines: [['v'], ['h']], fill: 6, auto: false, pics: false, count: 0.25 },
  { w: 6, h: 6, lines: [['v'], ['h'], ['d']], fill: 7, auto: false, pics: false, count: 0.25 },
  { w: 6, h: 6, lines: [['v', 'h']], fill: 5, auto: false, pics: false, count: 0.3 },
  { w: 8, h: 8, lines: [['v'], ['h'], ['d'], ['a']], fill: 12, auto: false, pics: false, count: 0.3 },
  { w: 8, h: 8, lines: [['v', 'h']], fill: 8, auto: false, pics: false, count: 0.3 },
  { w: 8, h: 8, lines: [['d', 'a']], fill: 8, auto: false, pics: false, count: 0.3 },
  { w: 8, h: 8, lines: [['v', 'h'], ['d', 'a']], fill: 10, auto: false, pics: false, count: 0.35 },
];

export const mirrorStep = (tier: number): MirrorStep => STEPS[Math.max(1, Math.min(STEPS.length, Math.round(tier))) - 1];

export function mirrorFor(tier: number, rnd: Rnd): MirrorPuzzle {
  const s = mirrorStep(tier);
  const lines = pick(s.lines.filter((l) => usable(l, s.w, s.h)), rnd);
  return mirrorPuzzle(s.w, s.h, lines, s.fill, rnd);
}

const CELL = 40;

/** Where on a board (with `w` by `h` squares, drawn with a margin of 3) a pointer is. */
function cellAt(el: Element, e: PointerEvent, w: number, h: number): Cell | null {
  const r = el.getBoundingClientRect();
  const x = Math.floor(((e.clientX - r.left) / r.width) * (w * CELL + 6) - 3) / CELL;
  const y = Math.floor(((e.clientY - r.top) / r.height) * (h * CELL + 6) - 3) / CELL;
  const cx = Math.floor(x), cy = Math.floor(y);
  return cx >= 0 && cy >= 0 && cx < w && cy < h ? [cx, cy] : null;
}

function lineDrawing(axis: Axis, w: number, h: number): SVGElement {
  const W = w * CELL, H = h * CELL;
  const [x1, y1, x2, y2] = axis === 'v' ? [W / 2, -4, W / 2, H + 4] : axis === 'h' ? [-4, H / 2, W + 4, H / 2] : axis === 'd' ? [-4, -4, W + 4, H + 4] : [W + 4, -4, -4, H + 4];
  return svg('line', { x1, y1, x2, y2, class: 'mi-line' });
}

function mirrorQuestion(tier: number, rnd: Rnd): Question {
  const step = mirrorStep(tier);
  const p = mirrorFor(tier, rnd);
  const { w, h: rows } = p;
  const fruit = word(pick(group('fruit').words, rnd));
  const hex = COLOURS[Math.floor(rnd() * COLOURS.length)].hex;
  const given = new Set(p.given.map(cellKey));
  const wanted = new Set(p.missing.map(cellKey));
  const lineNames: Record<string, string> = { v: 'miV', h: 'miH', d: 'miD', a: 'miD' };
  const ask = p.lines.length === 2 ? t('miTwo') : t(lineNames[p.lines[0]] as 'miV');
  let board: HTMLElement;
  return {
    show(host) {
      board = h('div', { class: 'mi' });
      host.append(questionText(ask), board);
    },
    say: [ask],
    answer: {
      kind: 'custom',
      key: `mirror:${p.missing.map(cellKey).join(' ')}`,
      mount(_host: HTMLElement, ctl: AnswerCtl): CustomView {
        const s = svg('svg', { viewBox: `-3 -3 ${w * CELL + 6} ${rows * CELL + 6}`, class: 'mi-board', 'data-w': w, 'data-h': rows });
        s.style.setProperty('--w', String(w));
        s.style.setProperty('--h', String(rows));
        const rects = new Map<string, SVGRectElement>();
        const marks = new Map<string, SVGElement>();
        const paint = (c: Cell, node: SVGElement) => {
          node.setAttribute('x', String(c[0] * CELL + 3));
          node.setAttribute('y', String(c[1] * CELL + 3));
          node.setAttribute('width', String(CELL - 6));
          node.setAttribute('height', String(CELL - 6));
        };
        const stamp = (c: Cell, cls: string): SVGElement => {
          const g = step.pics
            ? svg('image', { href: `${BASE}pics/${fruit.pic}.svg`, class: `mi-mark ${cls}` })
            : svg('rect', { rx: 6, fill: hex, class: `mi-mark ${cls}` });
          paint(c, g);
          return g;
        };
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < w; x++) {
            const r = svg('rect', { x: x * CELL, y: y * CELL, width: CELL, height: CELL, class: 'mi-cell', 'data-x': x, 'data-y': y });
            s.append(r);
            rects.set(`${x},${y}`, r);
          }
        }
        for (const a of p.lines) s.append(lineDrawing(a, w, rows));
        for (const c of p.given) s.append(stamp(c, 'given'));
        const placed = new Set<string>();
        const put = (c: Cell, cls = 'mine') => {
          const k = cellKey(c);
          const m = stamp(c, cls);
          marks.set(k, m);
          placed.add(k);
          s.append(m);
        };
        const take = (k: string) => {
          marks.get(k)?.remove();
          marks.delete(k);
          placed.delete(k);
        };
        const nope = (k: string) => {
          const r = rects.get(k);
          r?.classList.add('nope');
          setTimeout(() => r?.classList.remove('nope'), 450);
        };
        const finish = () => {
          s.classList.add('done');
          ctl.right();
        };

        // ----- finger or pen: a tap, or drag across several squares -----
        let mode: 'on' | 'off' | null = null;
        const touch = (c: Cell) => {
          const k = cellKey(c);
          if (given.has(k) || ctl.locked) return;
          if (step.auto) {
            if (placed.has(k)) return;
            if (wanted.has(k)) {
              sfx('tap');
              put(c);
              if (placed.size === wanted.size) finish();
            } else {
              nope(k);
              ctl.wrong();
            }
            return;
          }
          if (mode === 'on' && !placed.has(k)) {
            sfx('tap');
            put(c);
          } else if (mode === 'off' && placed.has(k)) take(k);
        };
        s.addEventListener('pointerdown', (e) => {
          const c = cellAt(s, e, w, rows);
          if (!c || ctl.locked) return;
          e.preventDefault();
          mode = placed.has(cellKey(c)) ? 'off' : 'on';
          if (!step.auto) s.setPointerCapture(e.pointerId);
          touch(c);
        });
        s.addEventListener('pointermove', (e) => {
          if (!mode || step.auto) return;
          const c = cellAt(s, e, w, rows);
          if (c) touch(c);
        });
        const stop = () => {
          mode = null;
        };
        s.addEventListener('pointerup', stop);
        s.addEventListener('pointercancel', stop);

        const check = button('round big mi-check', () => {
          if (ctl.locked) return;
          const right = placed.size === wanted.size && [...placed].every((k) => wanted.has(k));
          if (right) {
            finish();
            return;
          }
          // the squares that do not belong go away; the right ones stay
          for (const k of [...placed]) {
            if (!wanted.has(k)) {
              nope(k);
              take(k);
            }
          }
          ctl.wrong();
        }, icon('check'));
        check.dataset.action = 'check';
        check.setAttribute('aria-label', 'OK');
        board.append(s);
        if (!step.auto) board.append(check);
        return {
          reveal() {
            for (const k of [...placed]) if (!wanted.has(k)) take(k);
            for (const c of p.missing) if (!placed.has(cellKey(c))) put(c, 'shown');
            check.disabled = true;
          },
        };
      },
    },
    explain: [t('miThisIsHow')],
    seconds: 20 + 3 * p.missing.length,
  };
}

// ----- how many lines of symmetry? -----

export function shapeDrawing(sh: SymShape, hex: string): SVGSVGElement {
  const s = svg('svg', { viewBox: '0 0 100 100', class: 'mi-shape', 'data-shape': sh.id, 'aria-hidden': 'true' });
  const look = { fill: hex, stroke: 'rgba(0,0,0,0.25)', 'stroke-width': 3, 'stroke-linejoin': 'round' };
  s.append(sh.path ? svg('path', { d: sh.path, ...look }) : svg('polygon', { points: sh.points!.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' '), ...look }));
  return s;
}

export function linesQuestion(tier: number, rnd: Rnd): Question {
  const sh = pick(SYM_SHAPES.filter((x) => x.from <= tier), rnd);
  const hex = pick(COLOURS, rnd).hex;
  const nums = lineChoices(sh.lines, rnd);
  const options: Option[] = nums.map((n) => ({ text: String(n) }));
  return {
    show: (host) => void host.append(questionText(t('miHowMany')), h('div', { class: 'mi-shape-box' }, shapeDrawing(sh, hex))),
    say: [t('miHowMany')],
    answer: { kind: 'choice', cls: 'big-numbers mi-numbers', options, correct: nums.indexOf(sh.lines) },
    explain: [t('theAnswerIs'), String(sh.lines)],
    seconds: 20,
  };
}

/** How many lines of symmetry the corners of a shape really give (for the tests). */
export const countLines = (sh: SymShape): number => (sh.points ? symmetryAxes(sh.points).length : sh.lines);

export const mirrorQuiz: QuizSpec = {
  game: 'mirror',
  bands: MIRROR_BANDS,
  length: (lv) => (lv.age === '1' ? 4 : 5),
  make: (tier, rnd) => (rnd() < mirrorStep(tier).count ? linesQuestion(tier, rnd) : mirrorQuestion(tier, rnd)),
};
