// "Find it": the voice names a thing, or asks for a kind of thing, and the
// child finds it among the pictures. Later: whose shadow is this, and what is
// this little piece of a picture? Six steps.
import { CLOSE_PAIRS, FAR_PAIRS, GROUPS, group } from '../../content/groups';
import { word } from '../../content/words';
import { lang, t } from '../../i18n';
import type { TierBands } from '../../levels';
import { h, pic, pick, shuffle } from '../../ui/dom';
import { coin } from '../kit';
import type { Option, Question, QuizSpec, Rnd } from '../quiz';

export const FIND_BANDS: TierBands = { '3-5': [1, 4], '6-8': [3, 6], '9-11': [5, 6] };

const BIG = GROUPS.filter((g) => ['animals', 'food', 'vehicles', 'clothes', 'toys'].includes(g.id));

const wordOption = (id: string): Option => ({ pic: word(id).pic, say: word(id)[lang()] });

export interface Found {
  /** word ids of the choices */
  choices: string[];
  answer: string;
  /** the group that is asked for, when the question is about a kind of thing */
  ask?: string;
}

/** A named thing among others: of other kinds (easy) or of its own kind (harder). */
export function namedThing(tier: number, rnd: Rnd): Found {
  if (tier <= 1) {
    const groups = shuffle(BIG, rnd).slice(0, 3);
    const choices = groups.map((g) => pick(g.words, rnd));
    return { choices: shuffle(choices, rnd), answer: choices[0] };
  }
  const choices = shuffle(pick(BIG, rnd).words, rnd).slice(0, 4);
  return { choices: shuffle(choices, rnd), answer: choices[0] };
}

/** One of a kind among things that are not: "which one is an animal?" */
export function kindOfThing(tier: number, rnd: Rnd): Found {
  const [a, b] = pick(tier <= 3 ? FAR_PAIRS : CLOSE_PAIRS, rnd);
  const [mine, others] = coin(rnd) ? [group(a), group(b)] : [group(b), group(a)];
  const answer = pick(mine.words, rnd);
  const wrong = shuffle(others.words.filter((w) => !mine.words.includes(w)), rnd).slice(0, tier <= 3 ? 2 : 3);
  return { choices: shuffle([answer, ...wrong], rnd), answer, ask: mine.id };
}

function findQuestion(tier: number, rnd: Rnd): Question {
  const step = Math.max(1, Math.min(6, tier));
  if (step <= 2) {
    const f = namedThing(step, rnd);
    return {
      show: () => undefined,
      say: [t('findWhere'), word(f.answer)[lang()]],
      answer: { kind: 'choice', options: f.choices.map((c) => ({ pic: word(c).pic })), correct: f.choices.indexOf(f.answer) },
      explain: [t('itIs'), word(f.answer)[lang()]],
      seconds: 12,
    };
  }
  if (step <= 4) {
    const f = kindOfThing(step, rnd);
    return {
      show: (host) => void host.append(h('div', { class: 'find-ask' }, pic(group(f.ask!).pic))),
      say: [t(group(f.ask!).ask)],
      answer: { kind: 'choice', options: f.choices.map(wordOption), correct: f.choices.indexOf(f.answer) },
      explain: [t('itIs'), word(f.answer)[lang()]],
      seconds: 15,
    };
  }
  // a shadow, or a little piece of the picture
  const f = namedThing(2, rnd);
  const part = step === 6;
  const corner = pick(['0% 0%', '100% 0%', '0% 100%', '100% 100%', '50% 30%'], rnd);
  return {
    show: (host) => {
      const img = pic(word(f.answer).pic, part ? 'part' : 'shadow');
      if (part) img.style.transformOrigin = corner;
      host.append(h('div', { class: `find-clue ${part ? 'zoomed' : ''}`.trim() }, img));
    },
    say: [t(part ? 'findPart' : 'findShadow')],
    answer: { kind: 'choice', options: f.choices.map(wordOption), correct: f.choices.indexOf(f.answer) },
    explain: [t('itIs'), word(f.answer)[lang()]],
    seconds: 15,
  };
}

export const findQuiz: QuizSpec = { game: 'find', bands: FIND_BANDS, make: findQuestion };
