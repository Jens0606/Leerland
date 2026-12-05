// Money: South African coins and notes. Counting what is there, paying the
// right amount at the shop by tapping coins and notes, and working out the
// change.
import { lang, t, type Lang } from '../i18n';
import { word } from '../content/words';
import type { TierBands } from '../levels';
import { MAX_SPOKEN_NUMBER } from '../voice/phrases';
import { sfx } from '../sfx';
import { button, h, icon, pic, pick, shuffle } from '../ui/dom';
import { between, coin, distinct } from './kit';
import type { AnswerCtl, CustomView, Question, QuizSpec, Rnd } from './quiz';

export const MONEY_BANDS: TierBands = { '3-5': [1, 1], '6-8': [1, 5], '9-11': [4, 7] };

/** Every coin and note, in cents. */
export const PIECES = [10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000] as const;
export const isNote = (cents: number) => cents >= 1000;

/** "R12", "R12,50" (Afrikaans) or "R12.50" (English), "50c". */
export function money(cents: number, l: Lang = lang()): string {
  if (cents < 100) return `${cents}c`;
  const rand = Math.floor(cents / 100), rest = cents % 100;
  return rest === 0 ? `R${rand}` : `R${rand}${l === 'af' ? ',' : '.'}${String(rest).padStart(2, '0')}`;
}

/** What a coin or note has written on it. */
export const pieceLabel = (cents: number) => (cents < 100 ? `${cents}c` : `R${cents / 100}`);

/** The clips that say an amount: "12 rand 50 cents". Empty when the voice cannot say it. */
export function moneyClips(cents: number): string[] {
  const rand = Math.floor(cents / 100), rest = cents % 100;
  if (rand > MAX_SPOKEN_NUMBER) return [];
  return [...(rand > 0 ? [String(rand), t('rand')] : []), ...(rest > 0 ? [String(rest), t('cents')] : [])];
}

/** The fewest coins and notes from `pieces` that make the amount. */
export function payWith(cents: number, pieces: readonly number[]): number[] {
  const out: number[] = [];
  let left = cents;
  for (const p of [...pieces].sort((a, b) => b - a)) {
    while (left >= p) {
      out.push(p);
      left -= p;
    }
  }
  return left === 0 ? out : [];
}

/** Things for sale in the shop. */
export const SHOP = ['apple', 'banana', 'bread', 'milk', 'cake', 'ball', 'book', 'pencil', 'balloon', 'teddy', 'juice', 'cheese', 'orange', 'kite', 'yoyo', 'sock', 'cap', 'cup'];

export type MoneyTask =
  /** coins and notes on the table: how much is it? */
  | { kind: 'count'; pieces: number[]; answer: number; choices: number[] }
  /** something with a price; tap coins and notes to pay exactly that */
  | { kind: 'pay'; item: string; price: number; tray: number[]; showTotal: boolean }
  /** a price and what you pay with: how many rand change? */
  | { kind: 'change'; item: string; price: number; paid: number; answer: number }
  /** two prices: how much together? */
  | { kind: 'total'; items: [string, string]; prices: [number, number]; answer: number; choices: number[] }
  /** a price in rand and cents and a note: which change? */
  | { kind: 'changeCents'; item: string; price: number; paid: number; answer: number; choices: number[] };

function some(rnd: Rnd, from: readonly number[], howMany: number): number[] {
  const out: number[] = [];
  for (let i = 0; i < howMany; i++) out.push(pick(from, rnd));
  return out.sort((a, b) => b - a);
}

const sum = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0);

function amountChoices(answer: number, steps: number[], rnd: Rnd): number[] {
  const near = shuffle(steps.flatMap((s) => [answer + s, answer - s]), rnd).filter((x) => x > 0);
  return shuffle([answer, ...distinct(answer, near, 3)], rnd);
}

export function moneyTask(tier: number, rnd: Rnd): MoneyTask {
  const step = Math.max(1, Math.min(7, Math.round(tier)));
  const item = pick(SHOP, rnd);
  switch (step) {
    case 1: {
      let pieces: number[];
      do pieces = some(rnd, [100, 100, 200, 200, 500], between(rnd, 2, 4));
      while (sum(pieces) > 1000);
      const answer = sum(pieces);
      return { kind: 'count', pieces, answer, choices: amountChoices(answer, [100, 200, 300], rnd).slice(0, 4) };
    }
    case 2: {
      let pieces: number[];
      do pieces = [...some(rnd, [1000, 1000, 2000], between(rnd, 1, 2)), ...some(rnd, [100, 200, 500], between(rnd, 1, 3))];
      while (sum(pieces) > 5000);
      const answer = sum(pieces);
      return { kind: 'count', pieces, answer, choices: amountChoices(answer, [100, 200, 500, 1000], rnd) };
    }
    case 3:
      return { kind: 'pay', item, price: 100 * between(rnd, 3, 20), tray: [100, 200, 500, 1000], showTotal: true };
    case 4: {
      let pieces: number[];
      do pieces = [...some(rnd, [100, 200, 500], between(rnd, 1, 2)), ...some(rnd, [10, 20, 50, 50], between(rnd, 1, 3))];
      while (sum(pieces) % 100 === 0);
      const answer = sum(pieces);
      return { kind: 'count', pieces, answer, choices: amountChoices(answer, [10, 20, 50, 100], rnd) };
    }
    case 5: {
      const paid = pick([1000, 2000, 2000, 5000], rnd);
      const price = 100 * between(rnd, Math.max(2, paid / 100 - 30), paid / 100 - 1);
      return { kind: 'change', item, price, paid, answer: (paid - price) / 100 };
    }
    case 6: {
      const price = 100 * between(rnd, 1, 24) + pick([10, 20, 30, 40, 50, 50, 60, 70, 80, 90], rnd);
      return { kind: 'pay', item, price, tray: [10, 20, 50, 100, 200, 500, 1000], showTotal: false };
    }
    default: {
      if (coin(rnd)) {
        let second = pick(SHOP, rnd);
        while (second === item) second = pick(SHOP, rnd);
        const prices: [number, number] = [100 * between(rnd, 3, 40) + pick([50, 50, 20, 80, 90, 99], rnd), 100 * between(rnd, 3, 40) + pick([50, 50, 30, 70, 90, 99], rnd)];
        const answer = prices[0] + prices[1];
        return { kind: 'total', items: [item, second], prices, answer, choices: amountChoices(answer, [100, 10, 50, 1000], rnd) };
      }
      const paid = pick([5000, 10000], rnd);
      const price = 100 * between(rnd, 5, paid / 100 - 2) + pick([50, 50, 20, 80, 90, 95], rnd);
      const answer = paid - price;
      return { kind: 'changeCents', item, price, paid, answer, choices: amountChoices(answer, [100, 10, 50, 1000], rnd) };
    }
  }
}

// ----- drawing -----

/** A coin or a note. */
export function piece(cents: number): HTMLElement {
  return h('span', { class: `money ${isNote(cents) ? 'banknote' : 'coin'} m${cents}`, 'data-money': cents }, pieceLabel(cents));
}

function priceTag(item: string, price: number): HTMLElement {
  return h('div', { class: 'for-sale' }, pic(word(item).pic), h('span', { class: 'price-tag' }, money(price)));
}

/** Paying at the shop: tap a coin or note to put it down, tap it again to take it back. */
function payView(task: Extract<MoneyTask, { kind: 'pay' }>, host: HTMLElement, ctl: AnswerCtl): CustomView {
  const paid: number[] = [];
  const pile = h('div', { class: 'pay-pile', 'aria-live': 'polite' });
  const total = h('span', { class: 'pay-total', hidden: !task.showTotal });
  const tray = h('div', { class: 'pay-tray' });
  const ok = button('round big primary pay-ok', () => {
    if (ctl.locked || paid.length === 0) return;
    if (sum(paid) === task.price) {
      lock();
      pile.classList.add('right');
      ctl.right();
    } else {
      pile.classList.add('nope');
      setTimeout(() => pile.classList.remove('nope'), 450);
      ctl.wrong();
    }
  }, icon('check'));
  ok.setAttribute('aria-label', 'OK');
  const lock = () => {
    tray.classList.add('off');
    ok.disabled = true;
  };
  const draw = () => {
    pile.replaceChildren();
    paid.forEach((cents, i) => {
      const b = h('button', { class: 'pay-piece', type: 'button', 'data-paid': cents }, piece(cents));
      b.addEventListener('click', () => {
        if (ctl.locked) return;
        paid.splice(i, 1);
        sfx('tap');
        draw();
      });
      pile.append(b);
    });
    pile.dataset.total = String(sum(paid));
    total.textContent = paid.length ? money(sum(paid)) : '';
    ok.disabled = paid.length === 0;
  };
  for (const cents of task.tray) {
    const b = h('button', { class: 'pay-piece', type: 'button', 'data-money': cents }, piece(cents));
    b.addEventListener('click', () => {
      if (ctl.locked || paid.length >= 14) return;
      paid.push(cents);
      sfx('tap');
      draw();
    });
    tray.append(b);
  }
  draw();
  host.append(h('div', { class: 'pay' }, h('div', { class: 'pay-counter' }, pile, total, ok), tray));
  return {
    reveal() {
      lock();
      paid.splice(0, paid.length, ...payWith(task.price, task.tray));
      draw();
      total.hidden = false;
      pile.classList.add('shown');
    },
  };
}

// ----- the questions -----

function moneyQuestion(tier: number, rnd: Rnd): Question {
  const task = moneyTask(tier, rnd);
  const options = (choices: number[]) => choices.map((c) => ({ text: money(c) }));
  switch (task.kind) {
    case 'count':
      return {
        show: (host) => void host.append(h('div', { class: 'money-table' }, ...task.pieces.map(piece))),
        say: [t('howMuchMoney')],
        answer: { kind: 'choice', options: options(task.choices), correct: task.choices.indexOf(task.answer), cls: 'amounts' },
        explain: [t('theAnswerIs'), ...moneyClips(task.answer)],
        seconds: 20,
      };
    case 'pay':
      return {
        show: (host) => void host.append(priceTag(task.item, task.price)),
        say: [t('itCosts'), ...moneyClips(task.price), t('payRight')],
        sayEach: [t('payRight')],
        answer: { kind: 'custom', key: `pay:${task.price}`, mount: (host, ctl) => payView(task, host, ctl) },
        seconds: 40,
      };
    case 'change':
      return {
        show(host) {
          host.append(h('div', { class: 'shop-line' }, priceTag(task.item, task.price), h('span', { class: 'shop-pays' }, piece(task.paid))), h('div', { class: 'sum-line small' }, h('span', { class: 'sum-part' }, money(task.paid)), h('span', { class: 'sum-part op' }, '−'), h('span', { class: 'sum-part' }, money(task.price)), h('span', { class: 'sum-part op' }, '='), h('span', { class: 'sum-part' }, 'R'), h('span', { class: 'sum-part hole' }, '?')));
        },
        say: [t('itCosts'), ...moneyClips(task.price), t('youPayWith'), ...moneyClips(task.paid), t('howMuchChange')],
        sayEach: [t('howMuchChange')],
        answer: { kind: 'number', value: task.answer },
        explain: [t('theAnswerIs'), String(task.answer), t('rand')],
        seconds: 30,
      };
    case 'total':
      return {
        show: (host) => void host.append(h('div', { class: 'shop-line' }, priceTag(task.items[0], task.prices[0]), h('span', { class: 'plus-sign' }, '+'), priceTag(task.items[1], task.prices[1]))),
        say: [t('costTogether')],
        answer: { kind: 'choice', options: options(task.choices), correct: task.choices.indexOf(task.answer), cls: 'amounts' },
        explain: [t('theAnswerIs'), ...moneyClips(task.answer)],
        seconds: 45,
      };
    default:
      return {
        show: (host) => void host.append(h('div', { class: 'shop-line' }, priceTag(task.item, task.price), h('span', { class: 'shop-pays' }, piece(task.paid)))),
        say: [t('itCosts'), ...moneyClips(task.price), t('youPayWith'), ...moneyClips(task.paid), t('howMuchChange')],
        sayEach: [t('howMuchChange')],
        answer: { kind: 'choice', options: options(task.choices), correct: task.choices.indexOf(task.answer), cls: 'amounts' },
        explain: [t('theAnswerIs'), ...moneyClips(task.answer)],
        seconds: 45,
      };
  }
}

export const moneyQuiz: QuizSpec = { game: 'money', bands: MONEY_BANDS, make: (tier, rnd) => moneyQuestion(tier, rnd) };
