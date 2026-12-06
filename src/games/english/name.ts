// "What is it in English?": a picture, and a few English words to choose
// from. For children who cannot read yet the words are only heard: each
// card with an ear says its word when it is tapped, and the green button
// says "this one". From step 4 the words are written.
// Steps: 1 two words · 2 three words · 3 three words of one kind ·
// 4 three written words · 5 four written words of one kind.
import { GROUPS } from '../../content/groups';
import { NOT_PLAYED } from '../../content/spelling';
import { word } from '../../content/words';
import { lang, t } from '../../i18n';
import type { TierBands } from '../../levels';
import { sfx } from '../../sfx';
import { inLang, say } from '../../voice/player';
import { button, h, icon, pic, pick, shuffle } from '../../ui/dom';
import type { AnswerCtl, CustomView, Question, QuizSpec, Rnd } from '../quiz';
import { Recent } from '../recent';

export const NAME_BANDS: TierBands = { '3-5': [1, 3], '6-8': [2, 5], '9-11': [4, 5] };

const EN = (text: string) => inLang('en', text);
const BIG = GROUPS.filter((g) => ['animals', 'food', 'vehicles', 'clothes', 'body', 'toys'].includes(g.id));
const playable = (ids: readonly string[]) => ids.filter((id) => !NOT_PLAYED.en.has(id));

export interface Named {
  /** word ids */
  choices: string[];
  answer: string;
  /** the words are written, not only heard */
  written: boolean;
}

export function named(tier: number, rnd: Rnd, avoid: readonly string[] = []): Named {
  const step = Math.max(1, Math.min(5, tier));
  let choices: string[];
  if (step === 3 || step === 5) {
    choices = shuffle(playable(pick(BIG, rnd).words), rnd).slice(0, step === 5 ? 4 : 3);
  } else {
    choices = shuffle(BIG, rnd).slice(0, step === 1 ? 2 : 3).map((g) => pick(playable(g.words), rnd));
  }
  // two choices never sound the same ("bat" the animal is only in the list once)
  const fresh = choices.filter((c) => !avoid.includes(c));
  return { choices: shuffle(choices, rnd), answer: pick(fresh.length ? fresh : choices, rnd), written: step >= 4 };
}

const recent = new Recent(6);

function nameQuestion(tier: number, rnd: Rnd): Question {
  const x = named(tier, rnd, recent.items);
  recent.add(x.answer);
  const w = word(x.answer);
  const correct = x.choices.indexOf(x.answer);
  const show = (host: HTMLElement) => {
    // In Afrikaans the picture says its Afrikaans name; in English that would give the answer away.
    const card = button('pic-card', () => {
      if (lang() !== 'en') void say(w[lang()]);
    }, pic(w.pic));
    card.dataset.word = x.answer;
    host.append(h('div', { class: 'name-stage' }, card));
  };

  if (x.written) {
    return {
      show,
      say: [t('enWhatIs')],
      answer: { kind: 'choice', options: x.choices.map((c) => ({ text: word(c).en, say: EN(word(c).en) })), correct, cls: 'word-options' },
      explain: [EN(w.en)],
      seconds: 14,
    };
  }

  const mount = (host: HTMLElement, ctl: AnswerCtl): CustomView => {
    let chosen = -1;
    const ok = button('round big ear-ok', () => {
      if (ctl.locked || chosen < 0) return;
      const card = cards[chosen];
      if (chosen === correct) {
        card.classList.add('right');
        ctl.right([EN(w.en)]);
        return;
      }
      card.classList.remove('on');
      card.classList.add('wrong');
      card.disabled = true;
      chosen = -1;
      ok.disabled = true;
      ctl.wrong();
    }, icon('check'));
    ok.disabled = true;
    ok.dataset.action = 'ok';
    ok.setAttribute('aria-label', 'OK');
    const cards = x.choices.map((c, i) => {
      const b = h('button', { class: 'btn ear-card', type: 'button' }, pic('ear'), h('span', { class: 'ear-number' }, String(i + 1)));
      b.dataset.i = String(i);
      b.addEventListener('click', () => {
        if (ctl.locked || b.disabled) return;
        sfx('tap');
        chosen = i;
        cards.forEach((k, j) => k.classList.toggle('on', j === i));
        ok.disabled = false;
        void say(EN(word(c).en));
      });
      return b;
    });
    host.classList.add('ear-answers');
    host.append(h('div', { class: 'ear-cards' }, ...cards), ok);
    return {
      reveal() {
        cards.forEach((k, j) => {
          k.disabled = true;
          k.classList.remove('on');
          if (j === correct) k.classList.add('right', 'shown');
        });
        ok.disabled = true;
      },
    };
  };

  return {
    show,
    say: [t('enWhatIsHear')],
    answer: { kind: 'custom', key: `hear:${correct}`, mount },
    explain: [EN(w.en)],
    seconds: 20,
  };
}

export const nameQuiz: QuizSpec = { game: 'name', bands: NAME_BANDS, make: (tier, rnd) => nameQuestion(tier, rnd) };
