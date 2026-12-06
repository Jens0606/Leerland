// "What do they share?": three pictures that belong together (apple, orange,
// watermelon) and letter blocks to spell what they are (fruit). Only some of the
// letters on the blocks are needed. A hint puts the next right letter in its
// place, but each hint takes 30% off what the question pays.
//
// Steps 1 to 7: from short words with only a few extra letters to long words
// among many. There are always at least ten blocks.
import { lang, t, type SayKey } from '../i18n';
import { ANSWER_LETTERS, mixedUpWith } from '../content/spelling';
import { group } from '../content/groups';
import { word } from '../content/words';
import type { Level, TierBands } from '../levels';
import { sfx } from '../sfx';
import { say } from '../voice/player';
import { button, h, icon, pic, pick, shuffle } from '../ui/dom';
import type { AnswerCtl, CustomView, Question, QuizSpec, Rnd } from './quiz';
import { Recent } from './recent';

export const COMMON_BANDS: TierBands = { '3-5': [1, 2], '6-8': [1, 5], '9-11': [3, 7] };

/** The groups that can be asked, and the word that names each (a single plain word, a to z). */
export const CATEGORIES: Array<{ group: string; name: SayKey }> = [
  { group: 'animals', name: 'shareAnimals' },
  { group: 'food', name: 'shareFood' },
  { group: 'vehicles', name: 'shareVehicles' },
  { group: 'clothes', name: 'shareClothes' },
  { group: 'toys', name: 'shareToys' },
  { group: 'fruit', name: 'shareFruit' },
  { group: 'body', name: 'shareBody' },
  { group: 'sea', name: 'shareSea' },
  { group: 'farm', name: 'shareFarm' },
];

/** For each step: the shortest and longest name of the group, and how many blocks there are. */
export const COMMON_STEPS: Record<number, readonly [min: number, max: number, blocks: number]> = {
  1: [3, 4, 10],
  2: [3, 5, 10],
  3: [4, 6, 11],
  4: [5, 7, 12],
  5: [5, 8, 13],
  6: [6, 9, 15],
  7: [7, 10, 17],
};

/** What is left of the pay after this many hints: 30% off for each, never less than a tenth. */
export const afterHints = (hints: number): number => Math.max(0.1, Math.round((1 - 0.3 * hints) * 100) / 100);

export interface CommonTask {
  group: string;
  /** the word to spell */
  text: string;
  /** word ids of the three pictures */
  pictures: string[];
  /** the blocks, mixed */
  blocks: string[];
}

export function commonPool(l: 'af' | 'en', tier: number): Array<{ group: string; text: string }> {
  const [min, max] = COMMON_STEPS[Math.max(1, Math.min(7, tier))];
  return CATEGORIES.map((c) => ({ group: c.group, text: t(c.name, l).toLowerCase() })).filter((c) => c.text.length >= min && c.text.length <= max && /^[a-z]+$/.test(c.text));
}

export function commonTask(l: 'af' | 'en', tier: number, rnd: Rnd, avoid: readonly string[] = []): CommonTask {
  const step = Math.max(1, Math.min(7, tier));
  const blocksWanted = COMMON_STEPS[step][2];
  let pool = commonPool(l, step);
  // nothing of that length in this language: the nearest names
  if (pool.length === 0) pool = CATEGORIES.map((c) => ({ group: c.group, text: t(c.name, l).toLowerCase() })).filter((c) => /^[a-z]+$/.test(c.text));
  const fresh = pool.filter((c) => !avoid.includes(c.group));
  const chosen = pick(fresh.length ? fresh : pool, rnd);
  const g = group(chosen.group);
  const pictures = shuffle(g.words, rnd).slice(0, 3);
  const letters = chosen.text.split('');
  const outside = ANSWER_LETTERS[l].filter((x) => !letters.includes(x));
  // the letters that look or sound like one of the word's come first, then any others
  const near = shuffle([...new Set(letters.flatMap(mixedUpWith))].filter((x) => outside.includes(x)), rnd);
  const rest = shuffle(outside.filter((x) => !near.includes(x)), rnd);
  const extras = [...near, ...rest].slice(0, Math.max(0, blocksWanted - letters.length));
  let blocks = shuffle([...letters, ...extras], rnd);
  for (let i = 0; i < 6 && blocks.slice(0, letters.length).join('') === chosen.text; i++) blocks = shuffle(blocks, rnd);
  return { group: chosen.group, text: chosen.text, pictures, blocks };
}

const recent = new Recent(4);

function commonQuestion(tier: number, rnd: Rnd, _level: Level): Question {
  const l = lang();
  const task = commonTask(l, tier, rnd, recent.items);
  recent.add(task.group);
  const letters = task.text.split('');
  const spokenName = t(CATEGORIES.find((c) => c.group === task.group)!.name);
  const words = task.pictures.map((id) => word(id));
  let slots: HTMLElement[] = [];
  let row: HTMLElement;
  let filled = 0;
  let hints = 0;
  const markNext = () => slots.forEach((s, i) => s.classList.toggle('now', i === filled));
  const fill = (i: number, how: 'filled' | 'shown' | 'hinted') => {
    slots[i].replaceChildren(letters[i]);
    slots[i].classList.add(how === 'hinted' ? 'filled' : how);
    if (how === 'hinted') slots[i].classList.add('hinted');
  };

  const mount = (host: HTMLElement, ctl: AnswerCtl): CustomView => {
    const tray = h('div', { class: `tray${task.blocks.length > 8 ? ' many' : ''}` });
    const tiles = task.blocks.map((x) => {
      const b = h('button', { class: 'btn ltile', type: 'button' }, x);
      b.dataset.letter = x;
      return b;
    });
    tray.append(...tiles);
    const hint = button('plain common-hint', () => giveHint(), icon('eye'), h('span', {}, t('commonHint')));
    hint.dataset.action = 'hint';
    const price = h('span', { class: 'common-price', 'data-credit': '1' }, '');
    host.append(tray, h('div', { class: 'common-tools' }, hint, price));

    const finish = () => {
      row.classList.add('done');
      ctl.right([spokenName]);
    };
    const place = (tile: HTMLButtonElement, how: 'filled' | 'hinted') => {
      fill(filled, how);
      tile.classList.add('used');
      tile.disabled = true;
      filled++;
      markNext();
    };
    const tryTile = (tile: HTMLButtonElement) => {
      if (ctl.locked || tile.classList.contains('used')) return;
      const x = tile.dataset.letter!;
      if (x !== letters[filled]) {
        tile.classList.remove('nope');
        void tile.offsetWidth;
        tile.classList.add('nope');
        ctl.wrong();
        return;
      }
      place(tile, 'filled');
      if (filled < letters.length) {
        sfx('tap');
        return;
      }
      finish();
    };
    function giveHint() {
      if (ctl.locked || filled >= letters.length) return;
      const tile = tiles.find((b) => !b.classList.contains('used') && b.dataset.letter === letters[filled]);
      if (!tile) return;
      hints++;
      const left = afterHints(hints);
      ctl.discount(left);
      price.dataset.credit = String(left);
      price.textContent = `−${Math.round((1 - left) * 100)}%`;
      sfx('tap');
      place(tile, 'hinted');
      if (filled >= letters.length) finish();
    }
    tray.addEventListener('click', (e) => {
      const tile = (e.target as HTMLElement).closest<HTMLButtonElement>('.ltile');
      if (tile) tryTile(tile);
    });
    tray.addEventListener('contextmenu', (e) => e.preventDefault());

    return {
      reveal() {
        for (let i = filled; i < letters.length; i++) fill(i, 'shown');
        slots.forEach((s) => s.classList.remove('now'));
        tiles.forEach((b) => (b.disabled = true));
        hint.disabled = true;
        tray.classList.add('off');
      },
    };
  };

  return {
    show(host) {
      slots = letters.map(() => h('span', { class: 'slot' }));
      row = h('div', { class: 'slots' }, ...slots);
      row.dataset.word = task.text;
      row.dataset.group = task.group;
      row.style.setProperty('--n', String(letters.length));
      markNext();
      const cards = words.map((w) => {
        const card = button('pic-card', () => void say(w[l]), pic(w.pic));
        card.dataset.word = w.id;
        return card;
      });
      host.append(h('div', { class: 'common-stage' }, h('div', { class: 'common-pics' }, ...cards), row));
    },
    say: [t('commonAsk'), ...words.map((w) => w[l])],
    sayEach: [t('commonAsk')],
    answer: { kind: 'custom', key: task.text, mount },
    explain: [spokenName],
    seconds: 20 + 5 * letters.length,
  };
}

export const commonQuiz: QuizSpec = { game: 'common', bands: COMMON_BANDS, make: commonQuestion };
