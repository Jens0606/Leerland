// "Cursive letters": joined-up letters, one at a time. The steps fade the help:
// trace the letter on its faint line, copy it under the model, write it from
// memory. Capital letters come in the later steps.
import { ANSWER_LETTERS } from '../../content/spelling';
import { LETTER_INFO, letterSoundClip } from '../../content/letters';
import { word } from '../../content/words';
import { lang, t, type Lang } from '../../i18n';
import type { Level, TierBands } from '../../levels';
import { say } from '../../voice/player';
import { button, h, pic, pick } from '../../ui/dom';
import { Recent } from '../recent';
import type { AnswerCtl, CustomView, Question, QuizSpec, Rnd } from '../quiz';
import { mountBoard } from './board';
import { ASK, pageFor, type Step } from './page';

export const CURSIVE_BANDS: TierBands = { '3-5': [1, 1], '6-8': [1, 6], '9-11': [3, 8] };
export const CURSIVE_TOP = 8;

export type LetterSet = 'easy' | 'lower' | 'upper' | 'both';

export interface CursiveStep extends Step {
  set: LetterSet;
}

/** The eight steps: trace, then copy, then write from memory; small letters first, then capitals. */
export const CURSIVE_STEPS: Record<number, CursiveStep> = {
  1: { set: 'easy', mode: 'trace', guide: 1, startDot: true, arrow: true, tol: 11 },
  2: { set: 'lower', mode: 'trace', guide: 0.8, startDot: true, arrow: true, tol: 10 },
  3: { set: 'upper', mode: 'trace', guide: 0.8, startDot: true, arrow: true, tol: 10 },
  4: { set: 'lower', mode: 'copy', guide: 0, startDot: true, arrow: false, tol: 11 },
  5: { set: 'both', mode: 'copy', guide: 0, startDot: true, arrow: false, tol: 11 },
  6: { set: 'lower', mode: 'memory', guide: 0, startDot: true, arrow: false, tol: 12 },
  7: { set: 'upper', mode: 'memory', guide: 0, startDot: true, arrow: false, tol: 12 },
  8: { set: 'both', mode: 'memory', guide: 0, startDot: false, arrow: false, tol: 13 },
};

/** The letters that are easy to write joined up, for the very first step. */
export const EASY_LETTERS = 'ilutedoamnchr'.split('');

export function lettersFor(l: Lang, set: LetterSet): string[] {
  const all = ANSWER_LETTERS[l];
  if (set === 'easy') return EASY_LETTERS.filter((c) => all.includes(c));
  const small = all;
  const capitals = all.map((c) => c.toUpperCase());
  return set === 'lower' ? small : set === 'upper' ? capitals : [...small, ...capitals];
}

const recent = new Recent(8);

export function cursiveQuestion(tier: number, rnd: Rnd, _level: Level): Question {
  const step = CURSIVE_STEPS[Math.max(1, Math.min(CURSIVE_TOP, Math.round(tier)))];
  const l = lang();
  const pool = lettersFor(l, step.set);
  const fresh = pool.filter((c) => !recent.items.includes(c));
  const ch = pick(fresh.length ? fresh : pool, rnd);
  recent.add(ch);
  const small = ch.toLowerCase();
  const sound = letterSoundClip(l, small);
  const example = word(LETTER_INFO[l][small].word);

  const mount = (host: HTMLElement, ctl: AnswerCtl): CustomView => {
    const view = mountBoard(host, ctl, pageFor([ch], step, { cls: 'wb-cursive', onDone: () => ctl.right([sound]) }));
    return view;
  };

  return {
    show(host) {
      const card = button('pic-card', () => void say(sound), pic(example.pic));
      card.dataset.letter = ch;
      host.append(h('div', { class: 'wb-prompt' }, card, h('span', { class: 'wb-letter', 'aria-hidden': 'true' }, ch)));
    },
    say: [t(ASK[step.mode]), sound],
    sayEach: [sound],
    answer: { kind: 'custom', key: ch, mount },
    explain: [sound],
    seconds: 45,
  };
}

export const cursiveQuiz: QuizSpec = { game: 'cursive', bands: CURSIVE_BANDS, make: cursiveQuestion };
