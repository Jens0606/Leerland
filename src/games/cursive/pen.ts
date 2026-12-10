// "Pattern pen": warm-up patterns for the pen hand (lines, waves, zigzags,
// bridges, loops and spirals), for the younger writers.
import { t } from '../../i18n';
import type { Level, TierBands } from '../../levels';
import { say } from '../../voice/player';
import { button, h, pic, pick } from '../../ui/dom';
import type { AnswerCtl, CustomView, Question, QuizSpec, Rnd } from '../quiz';
import { Recent } from '../recent';
import { mountBoard } from './board';
import { PATTERN_H, PATTERN_PIC, PATTERN_STEPS, PATTERN_TOP, PATTERN_W, patternLine, type PatternSpec } from './patterns';

export const PEN_BANDS: TierBands = { '3-5': [1, 4], '6-8': [3, 7], '9-11': [1, 1] };

/** How far the pen may wander from the pattern: the younger the child, the more room. */
export function penTolerance(age: string, tier: number): number {
  return (age === '3-5' ? 17 : 13) - (tier >= 6 ? 1 : 0);
}

/** How strong the faint road under the pen is: it fades on the later steps. */
export function penGuide(tier: number): number {
  return tier <= 4 ? 1 : tier === 5 ? 0.8 : tier === 6 ? 0.6 : 0.45;
}

const recent = new Recent<string>(4);
const keyOf = (p: PatternSpec) => `${p.id}${p.n}`;

export function penQuestion(tier: number, rnd: Rnd, level: Level): Question {
  const step = Math.max(1, Math.min(PATTERN_TOP, Math.round(tier)));
  const all = PATTERN_STEPS[step];
  const fresh = all.filter((p) => !recent.items.includes(keyOf(p)));
  const spec = pick(fresh.length ? fresh : all, rnd);
  recent.add(keyOf(spec));
  const pts = patternLine(spec);

  const mount = (host: HTMLElement, ctl: AnswerCtl): CustomView =>
    mountBoard(host, ctl, {
      lines: [{ strokes: [{ kind: 'main', pts }] }],
      width: PATTERN_W,
      height: PATTERN_H,
      ruled: false,
      mode: 'trace',
      guide: penGuide(step),
      startDot: true,
      arrow: step <= 5,
      numbers: false,
      tol: penTolerance(level.age, step),
      startTol: 30,
      peek: false,
      cls: `wb-pattern wb-p-${spec.id}`,
      onDone: () => ctl.right(),
    });

  return {
    show(host) {
      const card = button('pic-card', () => void say(t('patternAsk')), pic(PATTERN_PIC[spec.id]));
      card.dataset.pattern = keyOf(spec);
      host.append(h('div', { class: 'wb-prompt' }, card));
    },
    say: [t('patternAsk')],
    answer: { kind: 'custom', key: keyOf(spec), mount },
    seconds: 40,
  };
}

export const penQuiz: QuizSpec = { game: 'penpattern', bands: PEN_BANDS, make: penQuestion };
