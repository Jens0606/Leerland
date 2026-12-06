// "Memory": two kinds of board. Pairs: cards lie face down, turn two over,
// and two of the same stay open. And "which one is gone?": look at a row of
// pictures, tap the eye, and one of them has disappeared. Seven steps: from
// two pairs to twelve, and from three pictures to nine.
import { group } from '../../content/groups';
import { word } from '../../content/words';
import { lang, t } from '../../i18n';
import type { TierBands } from '../../levels';
import { sfx } from '../../sfx';
import { say } from '../../voice/player';
import { button, h, icon, pic, shuffle } from '../../ui/dom';
import type { AnswerCtl, CustomView, Question, QuizSpec, Rnd } from '../quiz';
import { fitStage } from './draw';

export const MEMORY_BANDS: TierBands = { '3-5': [1, 3], '6-8': [2, 5], '9-11': [4, 7] };

const PAIRS = [2, 3, 4, 6, 8, 10, 12];
const SHOWN = [3, 4, 5, 6, 7, 8, 9];

const step = (tier: number) => Math.max(1, Math.min(7, tier));

/** Pictures a child knows well: animals, food, things that drive and toys. */
function pictures(rnd: Rnd, count: number): string[] {
  const all = [...new Set(['animals', 'food', 'vehicles', 'toys'].flatMap((g) => group(g).words))];
  return shuffle(all, rnd).slice(0, count);
}

export interface PairsBoard {
  kind: 'pairs';
  /** the word on each card */
  cards: string[];
}

export interface GoneBoard {
  kind: 'gone';
  shown: string[];
  /** which of the shown ones disappears */
  gone: number;
  /** what is left, in the order it comes back */
  left: string[];
  choices: string[];
  correct: number;
}

export function pairsBoard(tier: number, rnd: Rnd): PairsBoard {
  const words = pictures(rnd, PAIRS[step(tier) - 1]);
  return { kind: 'pairs', cards: shuffle([...words, ...words], rnd) };
}

export function goneBoard(tier: number, rnd: Rnd): GoneBoard {
  const s = step(tier);
  const options = s <= 2 ? 3 : 4;
  const all = pictures(rnd, SHOWN[s - 1] + options - 1);
  const shown = all.slice(0, SHOWN[s - 1]);
  // the wrong answers were never there: only remembering tells them apart
  const never = all.slice(SHOWN[s - 1]);
  const gone = Math.floor(rnd() * shown.length);
  const rest = shown.filter((_, i) => i !== gone);
  const choices = shuffle([shown[gone], ...never], rnd);
  return { kind: 'gone', shown, gone, left: s >= 4 ? shuffle(rest, rnd) : rest, choices, correct: choices.indexOf(shown[gone]) };
}

/** How many turns a board of pairs may take before it no longer counts as "right the first time". */
export const turnsAllowed = (pairs: number) => Math.ceil(pairs * 2.2) + 1;

/** The best number of columns for `count` cards in a box. */
export function bestColumns(count: number, width: number, height: number, gap = 8): { cols: number; size: number } {
  let best = { cols: count, size: 0 };
  for (let cols = 1; cols <= count; cols++) {
    const rows = Math.ceil(count / cols);
    const size = Math.floor(Math.min((width - gap * (cols - 1)) / cols, (height - gap * (rows - 1)) / rows));
    if (size > best.size) best = { cols, size };
  }
  return best;
}

function pairsQuestion(tier: number, rnd: Rnd): Question {
  const board = pairsBoard(tier, rnd);
  const pairs = board.cards.length / 2;
  // made when the question is shown
  let grid: HTMLElement;
  const ids = [...new Set(board.cards)];

  const mount = (_host: HTMLElement, ctl: AnswerCtl): CustomView => {
    let open: number[] = [];
    let found = 0;
    let turns = 0;
    let busy = false;
    const cards = board.cards.map((w, i) => {
      const b = h('button', { class: 'btn mem-card', type: 'button', 'data-i': i, 'data-pair': ids.indexOf(w) }, pic(word(w).pic));
      b.addEventListener('click', () => {
        if (ctl.locked || busy || b.classList.contains('up')) return;
        sfx('tap');
        b.classList.add('up');
        open.push(i);
        if (open.length < 2) return;
        turns++;
        if (turns > turnsAllowed(pairs)) ctl.struggled();
        const [x, y] = open;
        open = [];
        if (board.cards[x] === board.cards[y]) {
          cards[x].classList.add('matched');
          cards[y].classList.add('matched');
          found++;
          if (found === pairs) {
            grid.classList.add('done');
            ctl.right();
          } else {
            sfx('stroke');
            if (!ctl.timed) void say(word(w)[lang()]);
          }
          return;
        }
        // not the same: they are turned back after a good look
        busy = true;
        setTimeout(() => {
          cards[x].classList.remove('up');
          cards[y].classList.remove('up');
          busy = false;
        }, 900);
      });
      grid.append(b);
      return b;
    });
    return {
      reveal() {
        cards.forEach((c) => c.classList.add('up', 'matched'));
      },
    };
  };

  return {
    show(host) {
      grid = h('div', { class: 'mem-grid' });
      host.append(grid);
      fitStage(host, (w, hgt) => {
        const { cols, size } = bestColumns(board.cards.length, w, hgt - 4);
        grid.style.setProperty('--cols', String(cols));
        grid.style.setProperty('--card', `${Math.max(40, Math.min(190, size))}px`);
      });
    },
    say: [t('memoryPairs')],
    answer: { kind: 'custom', key: `pairs:${board.cards.map((w) => ids.indexOf(w)).join(',')}`, mount },
    seconds: 12 + 5 * board.cards.length,
  };
}

function goneQuestion(tier: number, rnd: Rnd): Question {
  const board = goneBoard(tier, rnd);
  let row: HTMLElement;
  const q: Question = {
    show(host) {
      row = h('div', { class: `mem-row n${board.shown.length}` }, ...board.shown.map((w) => h('span', { class: 'mem-pic' }, pic(word(w).pic))));
      host.append(row);
    },
    say: [t('memoryLook')],
    answer: {
      kind: 'custom',
      key: `gone:${board.correct}`,
      mount(host, ctl) {
        const options = h('div', { class: `q-answers choices n${board.choices.length} mem-options`, hidden: true });
        const buttons = board.choices.map((w, i) => {
          const b = button('option with-pic', () => {
            if (ctl.locked) return;
            if (i === board.correct) {
              b.classList.add('right');
              ctl.right([word(w)[lang()]]);
            } else {
              b.classList.add('wrong');
              b.disabled = true;
              ctl.wrong();
            }
          }, pic(word(w).pic));
          b.dataset.option = String(i);
          options.append(b);
          return b;
        });
        const eye = button('btn round big mem-eye', () => {
          if (ctl.locked) return;
          eye.hidden = true;
          row.classList.add('hidden');
          // a moment of dark, and then one of them is gone
          setTimeout(() => {
            row.replaceChildren(...board.left.map((w) => h('span', { class: 'mem-pic' }, pic(word(w).pic))), h('span', { class: 'mem-pic hole' }, '?'));
            row.classList.remove('hidden');
            options.hidden = false;
            q.say = [t('memoryGone')];
            if (!ctl.locked && !ctl.timed) void say(q.say);
          }, 700);
        }, icon('eye'));
        eye.dataset.action = 'look';
        host.classList.add('mem-gone');
        host.append(eye, options);
        return {
          reveal() {
            eye.hidden = true;
            options.hidden = false;
            buttons.forEach((b, i) => {
              b.disabled = true;
              if (i === board.correct) b.classList.add('right', 'shown');
            });
          },
        };
      },
    },
    explain: [t('itIs'), word(board.shown[board.gone])[lang()]],
    seconds: 25,
  };
  return q;
}

export const memoryQuiz: QuizSpec = {
  game: 'memory',
  bands: MEMORY_BANDS,
  length: () => 3,
  // two boards of pairs for every one of "which one is gone?"
  make: (tier, rnd) => (rnd() < 0.34 ? goneQuestion(tier, rnd) : pairsQuestion(tier, rnd)),
};
