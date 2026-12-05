// Word sums: a little story with numbers in it, read out loud, and the
// answer typed on the number keys. The stories are put together from
// pieces, so that every piece can be a clip of the voice.
import { SAY, lang, type Lang } from '../i18n';
import { THINGS, WHO, WITH_WHO, isMark, storySegs, type Seg, type StoryKind } from '../content/maths';
import { word } from '../content/words';
import type { TierBands } from '../levels';
import { MAX_SPOKEN_NUMBER } from '../voice/phrases';
import { h, pic, pick } from '../ui/dom';
import { between } from './kit';
import type { Question, QuizSpec, Rnd } from './quiz';

export const STORY_BANDS: TierBands = { '3-5': [1, 2], '6-8': [1, 6], '9-11': [5, 10] };

export interface Story {
  kind: StoryKind;
  /** word ids, for the pictures */
  who: string | null;
  thing: string;
  numbers: number[];
  answer: number;
}

const KINDS_AT: Record<number, StoryKind[]> = {
  1: ['add', 'basket'],
  2: ['sub'],
  3: ['add', 'sub', 'basket', 'more'],
  4: ['add', 'sub', 'basket', 'more'],
  5: ['baskets'],
  6: ['share'],
  7: ['twoStep'],
  8: ['basketsLost'],
  9: ['timesAsMany'],
  10: ['pack'],
};

export function makeStory(tier: number, rnd: Rnd): Story {
  const step = Math.max(1, Math.min(10, Math.round(tier)));
  const kind = pick(KINDS_AT[step], rnd);
  const who = WITH_WHO.has(kind) ? pick(WHO, rnd).id : null;
  const thing = pick(THINGS, rnd).id;
  let numbers: number[], answer: number;
  switch (kind) {
    case 'add':
    case 'basket': {
      const [lo, hi, minB, max] = step <= 1 ? [2, 7, 1, 10] : step <= 3 ? [5, 14, 2, 20] : [12, 70, 11, 99];
      const a = between(rnd, lo, hi);
      const b = between(rnd, minB, max - a);
      numbers = [a, b];
      answer = a + b;
      break;
    }
    case 'sub':
    case 'more': {
      const [lo, hi, minB, gap] = step <= 2 ? [3, 10, 1, 1] : step <= 3 ? [9, 20, 2, 2] : [30, 99, 11, 5];
      const a = between(rnd, lo, hi);
      const b = between(rnd, minB, a - gap);
      numbers = [a, b];
      answer = a - b;
      break;
    }
    case 'baskets': {
      const a = between(rnd, 2, 6);
      const b = pick([2, 3, 4, 5, 10], rnd);
      numbers = [a, b];
      answer = a * b;
      break;
    }
    case 'share': {
      const friends = between(rnd, 2, 5);
      const each = between(rnd, 2, 10);
      numbers = [friends * each, friends];
      answer = each;
      break;
    }
    case 'twoStep': {
      const a = between(rnd, 20, 60), b = between(rnd, 10, 35);
      const c = between(rnd, 5, Math.min(40, a + b - 5));
      numbers = [a, b, c];
      answer = a + b - c;
      break;
    }
    case 'basketsLost': {
      const a = between(rnd, 3, 9), b = between(rnd, 3, 9);
      const c = between(rnd, 2, Math.min(20, a * b - 2));
      numbers = [a, b, c];
      answer = a * b - c;
      break;
    }
    case 'timesAsMany': {
      const k = between(rnd, 2, 5);
      const a = between(rnd, 4, Math.floor(MAX_SPOKEN_NUMBER / (k + 1)));
      numbers = [a, k];
      answer = a + a * k;
      break;
    }
    default: {
      const baskets = between(rnd, 3, 9), each = between(rnd, 4, 12);
      const total = baskets * each;
      const a = between(rnd, Math.ceil(total * 0.3), Math.floor(total * 0.7));
      numbers = [a, total - a, baskets];
      answer = each;
    }
  }
  return { kind, who, thing, numbers, answer };
}

/** The pieces of a story in a language. */
export function segsOf(story: Story, l: Lang = lang()): Seg[] {
  const who = story.who ? WHO.find((w) => w.id === story.who)![l] : '';
  return storySegs(story.kind, l, who, THINGS.find((x) => x.id === story.thing)![l], story.numbers);
}

/** The story as it is read: "The monkey has 7 bananas and gets 5 more. ..." */
export function storyText(segs: Seg[]): string {
  let out = '';
  for (const s of segs) out += out === '' || isMark(s) ? String(s) : ` ${s}`;
  return out;
}

function storyQuestion(tier: number, rnd: Rnd): Question {
  const story = makeStory(tier, rnd);
  const segs = segsOf(story);
  const speakable = segs.every((s) => typeof s !== 'number' || s <= MAX_SPOKEN_NUMBER);
  const clips = segs.filter((s) => !isMark(s)).map(String);
  return {
    show(host) {
      const text = h('p', { class: 'story-text' });
      segs.forEach((s, i) => {
        if (i > 0 && !isMark(s)) text.append(' ');
        text.append(typeof s === 'number' ? h('b', { class: 'story-num' }, String(s)) : s);
      });
      host.append(h('div', { class: 'story-card' }, h('div', { class: 'story-pics' }, pic(word(story.who ?? 'basket').pic), pic(word(story.thing).pic)), text));
    },
    say: speakable ? clips : [SAY.whatAnswer[lang()]],
    answer: { kind: 'number', value: story.answer },
    explain: story.answer <= MAX_SPOKEN_NUMBER ? [SAY.theAnswerIs[lang()], String(story.answer)] : [],
    seconds: tier <= 4 ? 40 : 60,
  };
}

export const storiesQuiz: QuizSpec = { game: 'stories', bands: STORY_BANDS, make: (tier, rnd) => storyQuestion(tier, rnd) };
