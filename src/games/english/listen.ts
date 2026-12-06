// "Listen and choose": the voice says something in English and the child
// taps the picture that goes with it. No reading is needed. Six steps:
// 1 a word, two pictures · 2 three pictures · 3 four pictures of one kind ·
// 4 a colour and a shape · 5 a number · 6 five pictures of one kind.
import { GROUPS } from '../../content/groups';
import { NOT_PLAYED } from '../../content/spelling';
import { word } from '../../content/words';
import { SAY, t } from '../../i18n';
import type { TierBands } from '../../levels';
import { inLang, say } from '../../voice/player';
import { button, pic, pick, shuffle } from '../../ui/dom';
import { COUNTABLE } from '../count';
import { between, thingRows } from '../kit';
import type { Option, Question, QuizSpec, Rnd } from '../quiz';
import { Recent } from '../recent';
import { COLOURS, SHAPES, shape, type ShapeId } from '../thinking/draw';

export const LISTEN_BANDS: TierBands = { '3-5': [1, 4], '6-8': [3, 6], '9-11': [5, 6] };

const EN = (text: string) => inLang('en', text);
const BIG = GROUPS.filter((g) => ['animals', 'food', 'vehicles', 'clothes', 'body', 'toys'].includes(g.id));
const playable = (ids: readonly string[]) => ids.filter((id) => !NOT_PLAYED.en.has(id));
const EASY_SHAPES: ShapeId[] = ['circle', 'square', 'triangle', 'star', 'heart'];

export interface Heard {
  kind: 'word' | 'shape' | 'number';
  /** word ids · "colour shape" · numbers as text */
  choices: string[];
  answer: string;
  /** for a number: the thing that is counted */
  thing?: string;
}

export function heardWord(tier: number, rnd: Rnd, avoid: readonly string[] = []): Heard {
  let choices: string[];
  if (tier <= 2) {
    // one thing from each of two or three different kinds
    choices = shuffle(BIG, rnd).slice(0, tier <= 1 ? 2 : 3).map((g) => pick(playable(g.words), rnd));
  } else {
    const many = tier >= 6 ? 5 : 4;
    const kind = pick(BIG.filter((g) => playable(g.words).length >= many), rnd);
    choices = shuffle(playable(kind.words), rnd).slice(0, many);
  }
  const fresh = choices.filter((c) => !avoid.includes(c));
  return { kind: 'word', choices: shuffle(choices, rnd), answer: pick(fresh.length ? fresh : choices, rnd) };
}

export function heardShape(rnd: Rnd): Heard {
  const [c1, c2] = shuffle(COLOURS, rnd);
  const [s1, s2] = shuffle(EASY_SHAPES, rnd);
  const choices = [`${c1.id} ${s1}`, `${c1.id} ${s2}`, `${c2.id} ${s1}`, `${c2.id} ${s2}`];
  return { kind: 'shape', choices: shuffle(choices, rnd), answer: choices[0] };
}

export function heardNumber(rnd: Rnd): Heard {
  const answer = between(rnd, 2, 9);
  const others = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter((n) => n !== answer && Math.abs(n - answer) <= 3), rnd).slice(0, 3);
  return { kind: 'number', choices: shuffle([answer, ...others], rnd).map(String), answer: String(answer), thing: pick(COUNTABLE, rnd) };
}

export function heard(tier: number, rnd: Rnd, avoid: readonly string[] = []): Heard {
  const step = Math.max(1, Math.min(6, tier));
  return step === 4 ? heardShape(rnd) : step === 5 ? heardNumber(rnd) : heardWord(step, rnd, avoid);
}

/** The English clips that say what is asked for. */
export function heardClips(x: Heard): string[] {
  if (x.kind === 'word') return [EN(word(x.answer).en)];
  if (x.kind === 'number') return [EN(x.answer)];
  const [colour, form] = x.answer.split(' ');
  return [EN(SAY[COLOURS.find((c) => c.id === colour)!.name].en), EN(SAY[SHAPES.find((s) => s.id === form)!.name].en)];
}

const recent = new Recent(6);

function listenQuestion(tier: number, rnd: Rnd): Question {
  const x = heard(tier, rnd, recent.items);
  if (x.kind === 'word') recent.add(x.answer);
  const clips = heardClips(x);
  const options: Option[] = x.choices.map((c) => {
    if (x.kind === 'word') return { pic: word(c).pic, say: EN(word(c).en) };
    if (x.kind === 'number') return { draw: () => thingRows(x.thing!, Number(c), 'heard-rows') };
    const [colour, form] = c.split(' ');
    return { draw: () => shape(form as ShapeId, COLOURS.find((k) => k.id === colour)!.hex) };
  });
  return {
    show(host) {
      // the big ear says it again, as often as the child likes
      const again = button('pic-card hear-again', () => void say(clips), pic('headphone'));
      again.setAttribute('aria-label', t('enListen'));
      host.append(again);
    },
    say: [t('enListen'), ...clips],
    sayEach: clips,
    answer: { kind: 'choice', options, correct: x.choices.indexOf(x.answer), cls: x.kind === 'word' ? '' : 'drawn-options' },
    explain: clips,
    seconds: 12,
  };
}

export const listenQuiz: QuizSpec = { game: 'listen', bands: LISTEN_BANDS, make: (tier, rnd) => listenQuestion(tier, rnd) };
