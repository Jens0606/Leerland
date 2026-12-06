// "Sorting": things on a tray and two or three baskets. Tap a thing, then the
// basket it belongs in. Pictures by kind for the younger children (animals
// and food), shapes by colour or by form, and numbers for the older ones
// (even and odd, a times table, primes). Nine steps.
import { CLOSE_PAIRS, FAR_PAIRS, TRIPLES, group } from '../../content/groups';
import { word } from '../../content/words';
import { lang, t } from '../../i18n';
import type { Level, TierBands } from '../../levels';
import { sfx } from '../../sfx';
import { say } from '../../voice/player';
import { h, pic, pick, shuffle } from '../../ui/dom';
import { between, coin } from '../kit';
import type { AnswerCtl, CustomView, Question, QuizSpec, Rnd } from '../quiz';
import { COLOURS, SHAPE, SHAPES, shape, type ShapeId } from './draw';
import { isPrime } from './odd';

export const SORT_BANDS: TierBands = { '3-5': [1, 3], '6-8': [2, 6], '9-11': [6, 9] };

/** What is shown on a thing or on a basket. */
export type Face =
  | { kind: 'word'; word: string }
  | { kind: 'pic'; pic: string }
  | { kind: 'shape'; shape: ShapeId; colour: string }
  | { kind: 'blob'; colour: string }
  | { kind: 'text'; text: string };

export interface SortBasket {
  face: Face;
  /** clips that name the basket */
  name: string[];
  /** the name written out, for those who can read */
  label: string;
}

export interface SortItem {
  face: Face;
  basket: number;
}

export interface SortBoard {
  baskets: SortBasket[];
  items: SortItem[];
}

function wordBoard(ids: string[], perBasket: number, rnd: Rnd): SortBoard {
  const groups = ids.map(group);
  const baskets = groups.map((g): SortBasket => ({ face: { kind: 'pic', pic: g.pic }, name: [t(g.name)], label: t(g.name) }));
  const items: SortItem[] = [];
  groups.forEach((g, b) => {
    // only things that belong in this basket and in no other
    const own = g.words.filter((w) => groups.every((o) => o === g || !o.words.includes(w)));
    for (const w of shuffle(own, rnd).slice(0, perBasket)) items.push({ face: { kind: 'word', word: w }, basket: b });
  });
  return { baskets, items: shuffle(items, rnd) };
}

function shapeBoard(rnd: Rnd): SortBoard {
  const byColour = coin(rnd);
  const colours = shuffle(COLOURS, rnd);
  const forms = shuffle(SHAPES.slice(0, 5), rnd);
  const items: SortItem[] = [];
  const baskets: SortBasket[] = [];
  for (let b = 0; b < 2; b++) {
    if (byColour) {
      baskets.push({ face: { kind: 'blob', colour: colours[b].hex }, name: [t(colours[b].name)], label: t(colours[b].name) });
      // three different shapes of this colour
      for (const f of shuffle(forms, rnd).slice(0, 3)) items.push({ face: { kind: 'shape', shape: f.id, colour: colours[b].hex }, basket: b });
    } else {
      baskets.push({ face: { kind: 'shape', shape: forms[b].id, colour: '#b9ad95' }, name: [t(forms[b].name)], label: t(forms[b].name) });
      // this shape in three colours
      for (const c of shuffle(colours, rnd).slice(0, 3)) items.push({ face: { kind: 'shape', shape: forms[b].id, colour: c.hex }, basket: b });
    }
  }
  return { baskets, items: shuffle(items, rnd) };
}

function numberBoard(rnd: Rnd, labels: Array<{ name: string[]; label: string }>, lo: number, hi: number, perBasket: number, test: (n: number) => boolean, close?: (n: number) => boolean): SortBoard {
  const all: number[] = [];
  for (let n = lo; n <= hi; n++) all.push(n);
  const yes = shuffle(all.filter(test), rnd).slice(0, perBasket);
  const noAll = all.filter((n) => !test(n));
  // the ones that do not belong are near misses where that can be
  const near = close ? shuffle(noAll.filter(close), rnd) : [];
  const no = [...near, ...shuffle(noAll.filter((n) => !near.includes(n)), rnd)].slice(0, perBasket);
  const items = [...yes.map((n) => ({ n, basket: 0 })), ...no.map((n) => ({ n, basket: 1 }))];
  return {
    baskets: labels.map((l) => ({ face: { kind: 'text', text: l.label }, name: l.name, label: l.label })),
    items: shuffle(items, rnd).map((i) => ({ face: { kind: 'text', text: String(i.n) }, basket: i.basket })),
  };
}

/** A board for a step. */
export function sortBoard(tier: number, rnd: Rnd): SortBoard {
  const named = (key: Parameters<typeof t>[0]) => ({ name: [t(key)], label: t(key) });
  switch (Math.max(1, Math.min(9, tier))) {
    case 1:
      return wordBoard(pick(FAR_PAIRS, rnd), 2, rnd);
    case 2:
      return wordBoard(pick(FAR_PAIRS, rnd), 3, rnd);
    case 3:
      return shapeBoard(rnd);
    case 4:
      return wordBoard(pick(CLOSE_PAIRS, rnd), 3, rnd);
    case 5:
      return wordBoard(pick(TRIPLES, rnd), 2, rnd);
    case 6:
      if (coin(rnd)) return numberBoard(rnd, [named('numEven'), named('numOdd')], 1, 40, 3, (n) => n % 2 === 0);
      return numberBoard(rnd, [named('numSmall'), named('numBig')], 11, 99, 3, (n) => n < 50, (n) => n !== 50);
    case 7: {
      const k = pick([3, 4, 5], rnd);
      return numberBoard(rnd, [{ name: [t('numInTable'), String(k)], label: `× ${k}` }, named('numOthers')], k, k * 10, 4, (n) => n % k === 0);
    }
    case 8:
      return numberBoard(rnd, [named('numPrime'), named('numNotPrime')], 2, 40, 4, isPrime, (n) => n % 2 === 1);
    default: {
      const k = pick([6, 7, 8, 9], rnd);
      const half = between(rnd, 0, 1);
      return numberBoard(rnd, [{ name: [t('numInTable'), String(k)], label: `× ${k}` }, named('numOthers')], k, k * 12, 4, (n) => n % k === 0, (n) => n % k === 1 || n % k === k - 1 || (half === 1 && n % 2 === 0));
    }
  }
}

function drawFace(f: Face): Node {
  switch (f.kind) {
    case 'word':
      return pic(word(f.word).pic);
    case 'pic':
      return pic(f.pic);
    case 'shape':
      return shape(f.shape, f.colour);
    case 'blob':
      return h('span', { class: 'blob', style: `background:${f.colour}` });
    default:
      return h('span', { class: 'sort-text' }, f.text);
  }
}

/** What a thing is called, for the voice. */
function faceClip(f: Face): string | null {
  if (f.kind === 'word') return word(f.word)[lang()];
  if (f.kind === 'shape') return t(SHAPE.get(f.shape)!.name);
  return null;
}

function sortQuestion(tier: number, rnd: Rnd): Question {
  const board = sortBoard(tier, rnd);
  const numbers = board.items[0].face.kind === 'text';
  // made when the question is shown
  let tray: HTMLElement;
  const names = board.baskets.flatMap((b) => b.name);

  const mount = (host: HTMLElement, ctl: AnswerCtl): CustomView => {
    let chosen = -1;
    let left = board.items.length;
    const placed = board.items.map(() => false);
    const things = board.items.map((item, i) => {
      const b = h('button', { class: 'btn sort-item', type: 'button', 'data-i': i }, drawFace(item.face));
      b.addEventListener('click', () => {
        if (ctl.locked || placed[i]) return;
        sfx('tap');
        choose(i);
        const clip = faceClip(item.face);
        if (clip && !ctl.timed) void say(clip);
      });
      tray.append(b);
      return b;
    });
    const choose = (i: number) => {
      chosen = i;
      things.forEach((b, j) => b.classList.toggle('on', j === i));
    };
    const put = (i: number, into: HTMLElement) => {
      placed[i] = true;
      things[i].classList.remove('on', 'nope');
      // (not switched off: a tap on it has to reach the basket it lies in)
      things[i].classList.add('placed');
      things[i].tabIndex = -1;
      into.append(things[i]);
    };
    const row = h('div', { class: `baskets n${board.baskets.length}` });
    const insides = board.baskets.map((basket, b) => {
      const inside = h('span', { class: 'basket-in' });
      const el = h('button', { class: 'btn basket', type: 'button', 'data-basket': b },
        h('span', { class: 'basket-name' }, drawFace(basket.face), basket.face.kind === 'text' ? null : h('span', { class: 'basket-label' }, basket.label)),
        inside);
      el.addEventListener('click', () => {
        if (ctl.locked) return;
        if (chosen < 0) {
          // nothing is held: the basket says what it is for
          sfx('tap');
          if (!ctl.timed) void say(basket.name);
          return;
        }
        const i = chosen;
        if (board.items[i].basket !== b) {
          things[i].classList.add('nope');
          setTimeout(() => things[i].classList.remove('nope'), 450);
          ctl.wrong();
          return;
        }
        put(i, inside);
        left--;
        if (left === 0) {
          chosen = -1;
          row.classList.add('done');
          ctl.right();
          return;
        }
        sfx('stroke');
        // the next thing is picked up straight away
        choose(placed.findIndex((p) => !p));
      });
      row.append(el);
      return inside;
    });
    host.append(row);
    choose(0);
    return {
      reveal() {
        board.items.forEach((item, i) => {
          if (!placed[i]) {
            put(i, insides[item.basket]);
            things[i].classList.add('shown');
          }
        });
      },
    };
  };

  return {
    show(host) {
      tray = h('div', { class: `sort-tray n${board.items.length} ${numbers ? 'numbers' : ''}`.trim() });
      host.append(tray);
    },
    say: [t('sortAsk'), ...names],
    sayEach: names,
    answer: { kind: 'custom', key: `sort:${board.items.map((i) => i.basket).join(',')}`, mount },
    seconds: 8 + 5 * board.items.length,
  };
}

export const sortQuiz: QuizSpec = {
  game: 'sort',
  bands: SORT_BANDS,
  length: (lv: Level) => (lv.age === '3-5' ? 3 : 4),
  make: sortQuestion,
};
