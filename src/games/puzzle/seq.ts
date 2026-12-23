// "Pattern memory": a Simon-style game. Coloured (later shaped) tiles light up
// one after the other, and the child repeats the order. Later the order is
// repeated backwards, or the child says which tile was missing from a row.
import { t } from '../../i18n';
import type { TierBands } from '../../levels';
import { sfx } from '../../sfx';
import { say } from '../../voice/player';
import { button, h, icon, shuffle, wait } from '../../ui/dom';
import { between, questionText } from '../kit';
import type { AnswerCtl, CustomView, Question, QuizSpec, Rnd } from '../quiz';
import { COLOURS, shape, type ShapeId } from '../thinking/draw';

export const SEQ_BANDS: TierBands = { '3-5': [1, 3], '6-8': [2, 6], '9-11': [4, 8] };

export interface SeqTile {
  shape: ShapeId;
  /** index into COLOURS */
  colour: number;
}

export type SeqKind = 'repeat' | 'reverse' | 'missing';

export interface SeqStep {
  tiles: number;
  length: number;
  reverse: number;
  missing: number;
  /** how long a tile is lit, in milliseconds */
  lit: number;
}

const STEPS: SeqStep[] = [
  { tiles: 3, length: 2, reverse: 0, missing: 0, lit: 800 },
  { tiles: 4, length: 3, reverse: 0, missing: 0, lit: 750 },
  { tiles: 4, length: 4, reverse: 0, missing: 0, lit: 700 },
  { tiles: 4, length: 4, reverse: 0.5, missing: 0, lit: 650 },
  { tiles: 6, length: 4, reverse: 0.35, missing: 0.3, lit: 620 },
  { tiles: 6, length: 5, reverse: 0.35, missing: 0.3, lit: 580 },
  { tiles: 6, length: 6, reverse: 0.4, missing: 0.3, lit: 540 },
  { tiles: 9, length: 7, reverse: 0.4, missing: 0.3, lit: 500 },
];

export const seqStep = (tier: number): SeqStep => STEPS[Math.max(1, Math.min(STEPS.length, Math.round(tier))) - 1];

/** The tiles of a board: plain colours first, then colours with shapes. */
export function seqTiles(count: number): SeqTile[] {
  if (count <= 4) return [0, 1, 2, 3].slice(0, count).map((c) => ({ shape: 'circle' as ShapeId, colour: [0, 2, 1, 3][c] }));
  const forms: ShapeId[] = ['circle', 'square', 'triangle', 'star', 'heart', 'diamond', 'hexagon', 'pentagon', 'oval'];
  return forms.slice(0, count).map((s, i) => ({ shape: s, colour: i % COLOURS.length }));
}

export interface SeqBoard {
  kind: SeqKind;
  tiles: SeqTile[];
  /** the order in which the tiles are shown (indexes into `tiles`) */
  shown: number[];
  /** the order in which the child taps them (the same, or turned round) */
  expected: number[];
  /** missing: which of the shown ones is left out of the row */
  gap?: number;
  /** missing: the tiles to choose from, and which is right */
  choices?: number[];
  correct?: number;
}

export function seqBoard(tier: number, rnd: Rnd): SeqBoard {
  const step = seqStep(tier);
  const tiles = seqTiles(step.tiles);
  const roll = rnd();
  const kind: SeqKind = roll < step.missing ? 'missing' : roll < step.missing + step.reverse ? 'reverse' : 'repeat';
  if (kind === 'missing') {
    const length = Math.min(step.tiles - 1, step.length - 1);
    const shown = shuffle([...tiles.keys()], rnd).slice(0, length);
    const gap = between(rnd, 0, length - 1);
    const outside = shuffle([...tiles.keys()].filter((i) => !shown.includes(i)), rnd);
    const inside = shuffle(shown.filter((_, i) => i !== gap), rnd);
    const choices = shuffle([shown[gap], ...[...outside, ...inside].slice(0, 3)], rnd);
    return { kind, tiles, shown, expected: [], gap, choices, correct: choices.indexOf(shown[gap]) };
  }
  const length = kind === 'reverse' ? Math.max(2, step.length - 1) : step.length;
  const shown: number[] = [];
  while (shown.length < length) {
    const next = between(rnd, 0, tiles.length - 1);
    // never the same tile twice in a row
    if (shown[shown.length - 1] !== next) shown.push(next);
  }
  return { kind, tiles, shown, expected: kind === 'reverse' ? [...shown].reverse() : shown };
}

const face = (tile: SeqTile) => shape(tile.shape, COLOURS[tile.colour].hex);

/** Is `value` still alive on the screen (the question has not been left)? */
const alive = (el: Element) => el.isConnected;

function playQuestion(board: SeqBoard, step: SeqStep): Question {
  const n = board.tiles.length;
  let box: HTMLElement;
  const q: Question = {
    show(host) {
      box = h('div', { class: `sq sq-${board.kind}` });
      host.append(questionText(t(board.kind === 'reverse' ? 'seqWatchBack' : 'seqWatch')), box);
    },
    say: [t(board.kind === 'reverse' ? 'seqWatchBack' : 'seqWatch')],
    answer: {
      kind: 'custom',
      key: `seq:${board.kind}:${board.expected.join(',')}`,
      mount(_host: HTMLElement, ctl: AnswerCtl): CustomView {
        const dots = h('div', { class: 'sq-dots' }, ...board.expected.map(() => h('span', { class: 'sq-dot' })));
        const mark = h('span', { class: 'sq-mark' }, icon('eye'));
        const replay = button('round sq-replay', () => {
          if (ctl.locked || grid.classList.contains('watching')) return;
          ctl.discount(0.7);
          void play();
        }, icon('rotate'));
        replay.setAttribute('aria-label', 'Again');
        replay.dataset.action = 'replay';
        const status = h('div', { class: 'sq-status' }, mark, dots, replay);
        const grid = h('div', { class: `sq-board n${n} watching` });
        const tiles = board.tiles.map((tile, i) => {
          const b = h('button', { class: 'sq-tile', type: 'button', 'data-i': i, 'aria-label': t(COLOURS[tile.colour].name) }, face(tile));
          b.addEventListener('pointerdown', () => press(i, b));
          // (a key press or a test click without a pointer)
          b.addEventListener('click', (e) => {
            if ((e as MouseEvent).detail === 0) press(i, b);
          });
          grid.append(b);
          return b;
        });
        box.append(status, grid);

        let at = 0;
        let run = 0;
        const light = async (b: HTMLElement, ms: number) => {
          b.classList.add('lit');
          sfx('tap');
          await wait(ms);
          b.classList.remove('lit');
        };
        async function play() {
          const mine = ++run;
          at = 0;
          dots.querySelectorAll('.sq-dot').forEach((d) => d.classList.remove('done'));
          grid.classList.remove('ready');
          grid.classList.add('watching');
          mark.replaceChildren(icon('eye'));
          replay.disabled = true;
          await wait(500);
          for (const i of board.shown) {
            if (mine !== run || !alive(box) || ctl.locked) return;
            await light(tiles[i], step.lit);
            await wait(Math.round(step.lit / 3));
          }
          if (mine !== run || !alive(box) || ctl.locked) return;
          mark.replaceChildren(icon(board.kind === 'reverse' ? 'undo' : 'hand'));
          grid.classList.remove('watching');
          grid.classList.add('ready');
          replay.disabled = false;
        }
        function press(i: number, b: HTMLElement) {
          if (ctl.locked || grid.classList.contains('watching')) return;
          b.classList.add('lit');
          setTimeout(() => b.classList.remove('lit'), 220);
          if (board.expected[at] === i) {
            sfx('tap');
            dots.children[at].classList.add('done');
            at++;
            if (at === board.expected.length) {
              grid.classList.add('done');
              ctl.right();
            }
            return;
          }
          // not that one: a soft sound, and the whole row is shown again
          b.classList.add('nope');
          setTimeout(() => b.classList.remove('nope'), 400);
          ctl.wrong();
          if (!ctl.locked) {
            grid.classList.remove('ready');
            grid.classList.add('watching');
            setTimeout(() => !ctl.locked && alive(box) && void play(), 1000);
          }
        }
        void play();
        return {
          reveal() {
            run++;
            grid.classList.remove('watching');
            grid.classList.add('shown');
            replay.disabled = true;
            // the right order, as numbers
            board.expected.forEach((i, k) => tiles[i].append(h('span', { class: 'sq-badge' }, String(k + 1))));
          },
        };
      },
    },
    seconds: 16 + 5 * board.expected.length,
  };
  return q;
}

function missingQuestion(board: SeqBoard): Question {
  let row: HTMLElement;
  const choices = board.choices!;
  const q: Question = {
    show(host) {
      row = h('div', { class: `sq-row n${board.shown.length}` }, ...board.shown.map((i) => h('span', { class: 'sq-cell' }, face(board.tiles[i]))));
      host.append(questionText(t('seqLook')), row);
    },
    say: [t('seqLook')],
    answer: {
      kind: 'custom',
      key: `seq:missing:${board.correct}`,
      mount(host, ctl) {
        const options = h('div', { class: `q-answers choices n${choices.length} sq-options`, hidden: true });
        const buttons = choices.map((i, k) => {
          const b = button('option drawn', () => {
            if (ctl.locked) return;
            if (k === board.correct) {
              b.classList.add('right');
              ctl.right();
            } else {
              b.classList.add('wrong');
              b.disabled = true;
              ctl.wrong();
            }
          }, face(board.tiles[i]));
          b.dataset.option = String(k);
          options.append(b);
          return b;
        });
        const eye = button('btn round big mem-eye', () => {
          if (ctl.locked) return;
          eye.hidden = true;
          row.classList.add('hidden');
          setTimeout(() => {
            row.replaceChildren(...board.shown.map((i, k) => h('span', { class: k === board.gap ? 'sq-cell hole' : 'sq-cell' }, k === board.gap ? '?' : face(board.tiles[i]))));
            row.classList.remove('hidden');
            options.hidden = false;
            q.say = [t('seqWhich')];
            if (!ctl.locked && !ctl.timed) void say(q.say);
          }, 700);
        }, icon('eye'));
        eye.dataset.action = 'look';
        host.classList.add('sq-gone');
        host.append(eye, options);
        return {
          reveal() {
            eye.hidden = true;
            options.hidden = false;
            buttons.forEach((b, k) => {
              b.disabled = true;
              if (k === board.correct) b.classList.add('right', 'shown');
            });
          },
        };
      },
    },
    seconds: 25,
  };
  return q;
}

export function seqQuestion(tier: number, rnd: Rnd): Question {
  const board = seqBoard(tier, rnd);
  return board.kind === 'missing' ? missingQuestion(board) : playQuestion(board, seqStep(tier));
}

export const seqQuiz: QuizSpec = { game: 'seqmem', bands: SEQ_BANDS, length: (lv) => (lv.age === '1' ? 4 : 5), make: (tier, rnd) => seqQuestion(tier, rnd) };
