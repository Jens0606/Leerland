// "Which word fits?": an English sentence with a gap, and two or three words
// to choose from. Each step practises one thing: 1 am, is, are · 2 a or an,
// one and many · 3 he, she, it, has, have, do, does · 4 in, on, at, to ·
// 5 yesterday · 6 comparing, how much and how many, question words.
import { GAPS, GAP_MARK, gapFilled, gapSpoken, type Gap } from '../../content/english';
import { t } from '../../i18n';
import type { TierBands } from '../../levels';
import { inLang } from '../../voice/player';
import { h, pick, shuffle } from '../../ui/dom';
import type { AnswerCtl, CustomView, Question, QuizSpec, Rnd } from '../quiz';
import { Recent } from '../recent';

export const GAP_BANDS: TierBands = { '3-5': [1, 1], '6-8': [1, 3], '9-11': [3, 6] };

export interface GapTask {
  gap: Gap;
  options: string[];
  answer: number;
}

export function gapTask(tier: number, rnd: Rnd, avoid: readonly string[] = []): GapTask {
  const step = Math.max(1, Math.min(6, tier));
  const pool = GAPS[step];
  const fresh = pool.filter((g) => !avoid.includes(g.text));
  const gap = pick(fresh.length ? fresh : pool, rnd);
  const options = shuffle([gap.answer, ...gap.wrong], rnd);
  return { gap, options, answer: options.indexOf(gap.answer) };
}

const recent = new Recent(8);

function gapQuestion(tier: number, rnd: Rnd): Question {
  const x = gapTask(tier, rnd, recent.items);
  recent.add(x.gap.text);
  const [before, after] = x.gap.text.split(GAP_MARK);
  // drawn when the question is shown
  let slot: HTMLElement;
  const fill = (shown: boolean) => {
    slot.textContent = x.gap.answer;
    slot.classList.add(shown ? 'shown' : 'filled');
  };

  const mount = (host: HTMLElement, ctl: AnswerCtl): CustomView => {
    const buttons = x.options.map((text, i) => {
      const b = h('button', { class: 'btn option gap-option', type: 'button' }, h('span', {}, text));
      b.dataset.word = text;
      b.addEventListener('click', () => {
        if (ctl.locked || b.disabled) return;
        if (i === x.answer) {
          b.classList.add('right');
          fill(false);
          ctl.right([inLang('en', gapFilled(x.gap))]);
        } else {
          b.classList.add('wrong');
          b.disabled = true;
          ctl.wrong();
        }
      });
      return b;
    });
    host.classList.add('choices', 'word-options');
    host.append(...buttons);
    return {
      reveal() {
        fill(true);
        buttons.forEach((b, i) => {
          b.disabled = true;
          if (i === x.answer) b.classList.add('right', 'shown');
        });
      },
    };
  };

  const spoken = inLang('en', gapSpoken(x.gap));
  return {
    show(host) {
      slot = h('span', { class: 'gap-slot' });
      host.append(h('p', { class: 'gap-text', lang: 'en' }, before, slot, after));
    },
    say: [t('gapAsk'), spoken],
    sayEach: [spoken],
    answer: { kind: 'custom', key: `gap:${x.gap.answer}`, mount },
    explain: [inLang('en', gapFilled(x.gap))],
    seconds: 16,
  };
}

export const gapQuiz: QuizSpec = { game: 'gap', bands: GAP_BANDS, make: (tier, rnd) => gapQuestion(tier, rnd) };
