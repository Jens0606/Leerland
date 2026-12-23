// "Join the letters": letter pairs and blends (th, sh, ee, ie, oe, ui ...),
// then words of two to six letters and short sentences, written joined up. The
// words come from the picture words of the app (the same lists as the spelling
// games); the picture of the word is always shown.
import { SENTENCES } from '../../content/english';
import { spellWords } from '../../content/spelling';
import { word, type Word } from '../../content/words';
import { lang, t, type Lang } from '../../i18n';
import type { Level, TierBands } from '../../levels';
import { say } from '../../voice/player';
import { button, h, icon, pic, pick } from '../../ui/dom';
import { Recent } from '../recent';
import type { AnswerCtl, CustomView, Question, QuizSpec, Rnd } from '../quiz';
import { mountBoard } from './board';
import { ASK, pageFor, sentenceLines, type Step } from './page';

export const JOIN_BANDS: TierBands = { '3-5': [1, 1], '6-8': [1, 5], '9-11': [3, 7] };
export const JOIN_TOP = 7;

/** The pairs and blends of each language, to be written joined. */
export const PAIRS: Record<Lang, string[]> = {
  en: ['th', 'sh', 'ch', 'ee', 'oo', 'ou', 'ng', 'st', 'sp'],
  af: ['ie', 'oe', 'ui', 'eu', 'ee', 'oo', 'ng', 'st', 'sp'],
};

export interface JoinStep extends Step {
  kind: 'pair' | 'word' | 'sentence';
  /** the length of the words, in letters */
  min: number;
  max: number;
}

export const JOIN_STEPS: Record<number, JoinStep> = {
  1: { kind: 'pair', min: 2, max: 2, mode: 'trace', guide: 1, startDot: true, arrow: true, tol: 11 },
  2: { kind: 'word', min: 2, max: 3, mode: 'trace', guide: 0.9, startDot: true, arrow: true, tol: 11 },
  3: { kind: 'word', min: 4, max: 4, mode: 'trace', guide: 0.7, startDot: true, arrow: true, tol: 11 },
  4: { kind: 'word', min: 4, max: 5, mode: 'copy', guide: 0, startDot: true, arrow: false, tol: 12 },
  5: { kind: 'word', min: 5, max: 6, mode: 'copy', guide: 0, startDot: true, arrow: false, tol: 12 },
  6: { kind: 'word', min: 4, max: 6, mode: 'memory', guide: 0, startDot: true, arrow: false, tol: 13 },
  7: { kind: 'sentence', min: 0, max: 0, mode: 'copy', guide: 0, startDot: true, arrow: false, tol: 13 },
};

/** A word of the picture lists that has the pair in it (the picture and the word that goes with the pair). */
export function wordsWithPair(l: Lang, pair: string): Word[] {
  return spellWords(l).filter((w) => w[l].toLowerCase().includes(pair));
}

export function wordPool(l: Lang, min: number, max: number): Word[] {
  return spellWords(l).filter((w) => w[l].length >= min && w[l].length <= max);
}

/** Short sentences that can be written on at most two lines. */
export function sentencePool(l: Lang): Array<{ text: string; word?: string }> {
  const out: Array<{ text: string; word?: string }> = [];
  for (const list of Object.values(SENTENCES)) {
    for (const s of list) {
      const text = s[l];
      if (!/^[A-Za-z]+( [A-Za-z]+){1,3}\.$/.test(text) || text.length > 22) continue;
      if (sentenceLines(text) === null) continue;
      out.push({ text, word: s.word });
    }
  }
  return out;
}

const recent = new Recent<string>(10);

export function joinQuestion(tier: number, rnd: Rnd, _level: Level): Question {
  const step = JOIN_STEPS[Math.max(1, Math.min(JOIN_TOP, Math.round(tier)))];
  const l = lang();
  let text: string;
  let spoken: string;
  let picture: string | null = null;
  /** the word the picture stands for, when the thing to write is only a pair of letters (a rhino for "st": "renoster") */
  let example: string | null = null;
  let lines: string[];
  if (step.kind === 'pair') {
    const candidates = PAIRS[l].filter((p) => wordsWithPair(l, p).length > 0);
    const fresh = candidates.filter((p) => !recent.items.includes(p));
    text = pick(fresh.length ? fresh : candidates, rnd);
    const w = pick(wordsWithPair(l, text), rnd);
    spoken = w[l];
    picture = w.pic;
    example = w[l].toLowerCase();
    lines = [text];
  } else if (step.kind === 'word') {
    const pool = wordPool(l, step.min, step.max);
    const fresh = pool.filter((w) => !recent.items.includes(w.id));
    const w = pick(fresh.length ? fresh : pool, rnd);
    text = w[l].toLowerCase();
    spoken = w[l];
    picture = w.pic;
    lines = [text];
  } else {
    const pool = sentencePool(l);
    const fresh = pool.filter((s) => !recent.items.includes(s.text));
    const s = pick(fresh.length ? fresh : pool, rnd);
    text = s.text;
    spoken = s.text;
    picture = s.word ? word(s.word).pic : null;
    lines = sentenceLines(text) ?? [text];
  }
  recent.add(step.kind === 'word' ? (wordPool(l, step.min, step.max).find((w) => w[l].toLowerCase() === text)?.id ?? text) : text);

  const mount = (host: HTMLElement, ctl: AnswerCtl): CustomView => mountBoard(host, ctl, pageFor(lines, step, { cls: `wb-join wb-${step.kind}`, onDone: () => ctl.right([spoken]) }));

  return {
    show(host) {
      const card = button('pic-card', () => void say(spoken), picture ? pic(picture) : icon('speaker'));
      card.dataset.word = text;
      const at = example ? example.indexOf(text) : -1;
      const shown = example && at >= 0 ? h('span', { class: 'wb-example' }, example.slice(0, at), h('b', {}, text), example.slice(at + text.length)) : null;
      host.append(h('div', { class: 'wb-prompt' }, card, step.kind === 'sentence' ? null : h('span', { class: 'wb-letter', 'aria-hidden': 'true' }, text), shown));
    },
    say: [t(ASK[step.mode]), spoken],
    sayEach: [spoken],
    answer: { kind: 'custom', key: text, mount },
    explain: [spoken],
    seconds: 40 + 8 * text.length,
  };
}

export const joinQuiz: QuizSpec = { game: 'joinwrite', bands: JOIN_BANDS, make: joinQuestion };
