// "Timeline": put four to six things in order, by tapping them one after the
// other or by dragging: the stages of a day, how a chick grows, the seasons,
// the steps of making bread, and things from history (the order of the history
// questions of the app).
import { lang, t, type SayKey } from '../../i18n';
import type { TierBands } from '../../levels';
import { sfx } from '../../sfx';
import { say } from '../../voice/player';
import { h, pic, pick, shuffle } from '../../ui/dom';
import { between, questionText } from '../kit';
import type { AnswerCtl, CustomView, Question, QuizSpec, Rnd } from '../quiz';
import { HISTORY_STAGES, TL_SETS, historyItem, type TlItem } from './content';

export const TIMELINE_BANDS: TierBands = { '3-5': [1, 1], '6-8': [1, 5], '9-11': [4, 8] };

const COUNTS = [3, 4, 4, 5, 5, 6, 6, 6];
export const timelineCount = (tier: number) => COUNTS[Math.max(1, Math.min(COUNTS.length, Math.round(tier))) - 1];

export interface Timeline {
  /** the key of the question that asks it */
  ask: SayKey;
  /** the things, in the right order */
  items: TlItem[];
}

/** A row of things from history: from different stages, oldest first. Higher steps use stages that lie closer together. */
export function historyLine(count: number, close: boolean, rnd: Rnd): Timeline {
  const stages = HISTORY_STAGES.length;
  let picked: number[];
  if (close) {
    const start = between(rnd, 0, stages - count);
    picked = Array.from({ length: count }, (_, i) => start + i);
  } else {
    // spread out: one from each of `count` stretches of the whole line
    picked = Array.from({ length: count }, (_, i) => {
      const lo = Math.floor((i * stages) / count), hi = Math.max(lo, Math.floor(((i + 1) * stages) / count) - 1);
      return between(rnd, lo, hi);
    });
  }
  return { ask: 'tlHistory', items: picked.map((s) => historyItem(pick(HISTORY_STAGES[s].ids, rnd))) };
}

export function timeline(tier: number, rnd: Rnd): Timeline {
  const n = timelineCount(tier);
  // history only from step 3
  if (tier >= 3 && rnd() < 0.4) return historyLine(Math.min(n, 5 + (tier >= 6 ? 1 : 0)), tier >= 6, rnd);
  const sets = TL_SETS.filter((s) => s.from <= tier && s.items.length >= Math.min(n, 4));
  const set = pick(sets, rnd);
  const len = Math.min(n, set.items.length);
  const start = between(rnd, 0, set.items.length - len);
  return { ask: set.ask, items: set.items.slice(start, start + len) };
}

function timelineQuestion(tier: number, rnd: Rnd): Question {
  const tl = timeline(tier, rnd);
  const n = tl.items.length;
  // never given in the right order
  let order = shuffle(tl.items, rnd);
  while (n > 1 && order.every((x, i) => x === tl.items[i])) order = shuffle(tl.items, rnd);
  let box: HTMLElement;
  return {
    show(host) {
      box = h('div', { class: `tl n${n}` });
      host.append(questionText(t(tl.ask)), box);
    },
    say: [t(tl.ask)],
    answer: {
      kind: 'custom',
      key: `timeline:${tl.items.map((x) => x.id).join(',')}`,
      mount(_host: HTMLElement, ctl: AnswerCtl): CustomView {
        const line = h('div', { class: 'tl-line' });
        const slots: HTMLElement[] = tl.items.map((_, i) => {
          const s = h('div', { class: 'tl-slot', 'data-slot': i }, h('span', { class: 'tl-num' }, String(i + 1)));
          line.append(s);
          return s;
        });
        const tray = h('div', { class: 'tl-tray' });
        const cards = new Map<string, HTMLElement>();
        const placed: Array<TlItem | null> = tl.items.map(() => null);
        /** the wrong ones are hopping back: wait */
        let busy = false;

        const slotOf = (card: HTMLElement) => slots.indexOf(card.parentElement as HTMLElement);
        const itemOf = (card: HTMLElement) => tl.items.find((x) => x.id === card.dataset.id)!;

        /** Puts a card in a place (a slot, or the tray when `to` is -1). A card that is in the way changes places with it. */
        const move = (card: HTMLElement, to: number) => {
          const from = slotOf(card);
          if (to >= 0) {
            const occupant = placed[to] ? cards.get(placed[to]!.id)! : null;
            if (occupant === card) return;
            if (from >= 0) placed[from] = null;
            if (occupant) {
              if (from >= 0) {
                slots[from].append(occupant);
                placed[from] = itemOf(occupant);
              } else tray.append(occupant);
            }
            slots[to].append(card);
            placed[to] = itemOf(card);
          } else {
            if (from >= 0) placed[from] = null;
            tray.append(card);
          }
          cards.forEach((c) => c.classList.remove('good', 'nope'));
          if (placed.every(Boolean)) judge();
        };

        const judge = () => {
          const right = placed.every((x, i) => x === tl.items[i]);
          if (right) {
            box.classList.add('done');
            slots.forEach((s) => s.classList.add('good'));
            ctl.right();
            return;
          }
          // the ones in the right place light up; the others hop back to the tray
          placed.forEach((x, i) => {
            const card = cards.get(x!.id)!;
            card.classList.add(x === tl.items[i] ? 'good' : 'nope');
          });
          ctl.wrong();
          if (!ctl.locked) {
            busy = true;
            setTimeout(() => {
              busy = false;
              if (ctl.locked || !box.isConnected) return;
              placed.forEach((x, i) => {
                if (x !== tl.items[i]) move(cards.get(x!.id)!, -1);
              });
              cards.forEach((c) => c.classList.remove('nope'));
            }, 1000);
          }
        };

        const tap = (card: HTMLElement) => {
          if (ctl.locked || busy) return;
          sfx('tap');
          if (!ctl.timed) void say(itemOf(card)[lang()]);
          const at = slotOf(card);
          if (at >= 0) move(card, -1);
          else {
            const free = placed.findIndex((x) => x === null);
            if (free >= 0) move(card, free);
          }
        };

        // ----- dragging a card (a tap that does not move is a tap) -----
        const drag = (card: HTMLElement, e: PointerEvent) => {
          if (ctl.locked || busy || (e.pointerType === 'mouse' && e.button !== 0)) return;
          const startX = e.clientX, startY = e.clientY;
          const r = card.getBoundingClientRect();
          let moving = false;
          const onMove = (m: PointerEvent) => {
            const dx = m.clientX - startX, dy = m.clientY - startY;
            if (!moving && Math.hypot(dx, dy) > 10) {
              moving = true;
              card.classList.add('held');
              card.style.width = `${r.width}px`;
            }
            if (moving) card.style.transform = `translate(${dx}px, ${dy}px)`;
          };
          const onUp = (u: PointerEvent) => {
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
            window.removeEventListener('pointercancel', onUp);
            if (!moving) {
              tap(card);
              return;
            }
            card.classList.remove('held');
            card.style.transform = '';
            card.style.width = '';
            const under = document.elementFromPoint(u.clientX, u.clientY)?.closest<HTMLElement>('.tl-slot, .tl-tray');
            if (under?.classList.contains('tl-slot')) {
              sfx('tap');
              move(card, slots.indexOf(under));
            } else if (under) move(card, -1);
          };
          window.addEventListener('pointermove', onMove);
          window.addEventListener('pointerup', onUp);
          window.addEventListener('pointercancel', onUp);
        };

        for (const item of order) {
          const card = h('button', { class: 'tl-card', type: 'button', 'data-id': item.id }, pic(item.pic), h('span', { class: 'tl-label' }, item[lang()]));
          card.addEventListener('pointerdown', (e) => drag(card, e));
          // (the keyboard)
          card.addEventListener('click', (e) => {
            if ((e as MouseEvent).detail === 0) tap(card);
          });
          cards.set(item.id, card);
          tray.append(card);
        }
        box.append(h('div', { class: 'tl-arrow' }), line, tray);
        return {
          reveal() {
            tl.items.forEach((x, i) => {
              const card = cards.get(x.id)!;
              slots[i].append(card);
              placed[i] = x;
              card.classList.remove('nope', 'good');
              card.classList.add('shown');
            });
          },
        };
      },
    },
    explain: [t('tlThisWay')],
    seconds: 20 + 8 * n,
  };
}

export const timelineQuiz: QuizSpec = { game: 'timeline', bands: TIMELINE_BANDS, length: () => 4, make: (tier, rnd) => timelineQuestion(tier, rnd) };

