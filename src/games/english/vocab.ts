// "Word power": English words and what they mean, for children who read.
// Steps: 1 a picture and its Afrikaans word: which English word? ·
// 2 an English word: which Afrikaans word? · 3 describing and doing words ·
// 4 opposites · 5 rhymes · 6 "which one is a fruit?", in English ·
// 7 four English words: which one does not belong?
import { ADJECTIVES, OPPOSITES, RHYMES, VERBS, type Pair } from '../../content/english';
import { CLOSE_PAIRS, FAR_PAIRS, askedAndOthers, group } from '../../content/groups';
import { NOT_PLAYED } from '../../content/spelling';
import { WORDS, word } from '../../content/words';
import { SAY, t, type Lang } from '../../i18n';
import type { TierBands } from '../../levels';
import { inLang } from '../../voice/player';
import { h, pic, pick, shuffle } from '../../ui/dom';
import { coin, distinct, questionText } from '../kit';
import type { Question, QuizSpec, Rnd } from '../quiz';
import { Recent } from '../recent';

export const VOCAB_BANDS: TierBands = { '3-5': [1, 1], '6-8': [1, 4], '9-11': [3, 7] };

const EN = (text: string) => inLang('en', text);
const AF = (text: string) => inLang('af', text);
const other = (l: Lang): Lang => (l === 'en' ? 'af' : 'en');

/** Picture words that are worth translating: played with, and not written the same in both languages. */
export const NOUNS = WORDS.filter((w) => !NOT_PLAYED.en.has(w.id) && !NOT_PLAYED.af.has(w.id) && w.af.toLowerCase() !== w.en.toLowerCase());

export interface VocabTask {
  kind: 'noun' | 'word' | 'opposite' | 'rhyme' | 'group' | 'odd';
  /** what is shown: a word (in `shownIn`), with a picture for a noun; nothing for "which one does not belong" */
  shown?: string;
  shownIn?: Lang;
  picture?: string;
  /** the question for the voice */
  say: string[];
  /** the question, written (for the steps where it is in English) */
  text?: string;
  options: string[];
  optionsIn: Lang;
  answer: number;
}

function task(base: Omit<VocabTask, 'options' | 'answer'>, right: string, wrong: string[], rnd: Rnd): VocabTask {
  const options = shuffle([right, ...wrong], rnd);
  return { ...base, options, answer: options.indexOf(right) };
}

/** A picture word from one language into the other. */
export function nounTask(to: Lang, rnd: Rnd, avoid: readonly string[] = []): VocabTask {
  const from = other(to);
  const fresh = NOUNS.filter((w) => !avoid.includes(w.id));
  const w = pick(fresh.length ? fresh : NOUNS, rnd);
  const wrong = distinct(w[to], shuffle(NOUNS, rnd).map((x) => x[to]), to === 'en' ? 2 : 3);
  return task({
    kind: 'noun', shown: w[from], shownIn: from, picture: to === 'en' ? w.pic : undefined,
    say: [t(to === 'en' ? 'vocabToEn' : 'vocabToAf'), inLang(from, w[from])], optionsIn: to,
  }, w[to], wrong, rnd);
}

/** A describing or doing word from one language into the other. */
export function wordTask(rnd: Rnd, avoid: readonly string[] = []): VocabTask {
  // "hard" is written the same in both languages: nothing to translate
  const pool: Pair[] = (coin(rnd) ? ADJECTIVES : VERBS).filter((p) => p.en !== p.af);
  const to: Lang = coin(rnd) ? 'en' : 'af';
  const from = other(to);
  const fresh = pool.filter((p) => !avoid.includes(p.en));
  const p = pick(fresh.length ? fresh : pool, rnd);
  const wrong = distinct(p[to], shuffle(pool, rnd).map((x) => x[to]), 3);
  return task({ kind: 'word', shown: p[from], shownIn: from, say: [t(to === 'en' ? 'vocabToEn' : 'vocabToAf'), inLang(from, p[from])], optionsIn: to }, p[to], wrong, rnd);
}

/** Words that are an opposite of the word in front as well, although they are not its partner in the list. */
export const ALSO_OPPOSITE: Record<string, string[]> = { loud: ['soft'], soft: ['loud'] };

export function oppositeTask(rnd: Rnd, avoid: readonly string[] = []): VocabTask {
  const fresh = OPPOSITES.filter((o) => !avoid.includes(o[0].en) && !avoid.includes(o[1].en));
  const pair = pick(fresh.length ? fresh : OPPOSITES, rnd);
  const [a, b] = coin(rnd) ? pair : [pair[1], pair[0]];
  // a wrong word must not be an opposite too ("soft" is also the opposite of "loud")
  const others = OPPOSITES.filter((o) => o !== pair).flat().map((p) => p.en).filter((w) => !(ALSO_OPPOSITE[a.en] ?? []).includes(w));
  const wrong = distinct(b.en, shuffle(others, rnd), 3);
  return task({ kind: 'opposite', shown: a.en, shownIn: 'en', say: [t('vocabOpposite'), EN(a.en)], optionsIn: 'en' }, b.en, wrong, rnd);
}

export function rhymeTask(rnd: Rnd, avoid: readonly string[] = []): VocabTask {
  const fresh = RHYMES.filter((f) => !f.some((x) => avoid.includes(x)));
  const family = pick(fresh.length ? fresh : RHYMES, rnd);
  const [a, b] = shuffle(family, rnd);
  const others = RHYMES.filter((f) => f !== family).flat();
  const wrong = distinct(b, shuffle(others, rnd), 3);
  return task({ kind: 'rhyme', shown: a, shownIn: 'en', say: [t('vocabRhyme'), EN(a)], optionsIn: 'en' }, b, wrong, rnd);
}

const enWords = (ids: readonly string[]) => ids.filter((id) => !NOT_PLAYED.en.has(id));

/** "Which one is a fruit?", asked in English, with written English words. */
export function groupTask(rnd: Rnd): VocabTask {
  const [mine, others] = askedAndOthers(pick([...FAR_PAIRS, ...CLOSE_PAIRS], rnd), rnd);
  const right = word(pick(enWords(mine.words), rnd)).en;
  const wrong = shuffle(enWords(others.words).filter((w) => !mine.words.includes(w)), rnd).slice(0, 3).map((w) => word(w).en);
  const ask = SAY[mine.ask].en;
  return task({ kind: 'group', say: [EN(ask)], text: ask, optionsIn: 'en' }, right, wrong, rnd);
}

/** Three English words of one kind and one that is not. */
export function oddTask(rnd: Rnd): VocabTask {
  const [x, y] = pick(CLOSE_PAIRS, rnd);
  const [most, one] = coin(rnd) ? [group(x), group(y)] : [group(y), group(x)];
  const three = shuffle(enWords(most.words).filter((w) => !one.words.includes(w)), rnd).slice(0, 3).map((w) => word(w).en);
  const right = word(pick(enWords(one.words).filter((w) => !most.words.includes(w)), rnd)).en;
  return task({ kind: 'odd', say: [t('oddAsk')], text: t('oddAsk'), optionsIn: 'en' }, right, three, rnd);
}

export function vocabTask(tier: number, rnd: Rnd, avoid: readonly string[] = []): VocabTask {
  const step = Math.max(1, Math.min(7, tier));
  if (step === 1) return nounTask('en', rnd, avoid);
  if (step === 2) return nounTask('af', rnd, avoid);
  if (step === 3) return wordTask(rnd, avoid);
  if (step === 4) return oppositeTask(rnd, avoid);
  if (step === 5) return rhymeTask(rnd, avoid);
  if (step === 6) return groupTask(rnd);
  return oddTask(rnd);
}

const recent = new Recent(8);

function vocabQuestion(tier: number, rnd: Rnd): Question {
  const x = vocabTask(tier, rnd, recent.items);
  if (x.shown) recent.add(x.kind === 'noun' ? (NOUNS.find((w) => w[x.shownIn!] === x.shown)?.id ?? x.shown) : x.shown);
  const right = x.options[x.answer];
  return {
    show(host) {
      if (x.picture) host.append(h('div', { class: 'vocab-pic' }, pic(x.picture)));
      if (x.shown) host.append(h('p', { class: 'vocab-word', 'data-lang': x.shownIn }, h('span', { class: 'vocab-lang' }, x.shownIn!.toUpperCase()), x.shown));
      if (x.text) host.append(questionText(x.text));
    },
    say: x.say,
    answer: { kind: 'choice', options: x.options.map((o) => ({ text: o, say: inLang(x.optionsIn, o) })), correct: x.answer, cls: 'word-options' },
    explain: [x.optionsIn === 'en' ? EN(right) : AF(right)],
    seconds: 14,
  };
}

export const vocabQuiz: QuizSpec = { game: 'vocab', bands: VOCAB_BANDS, make: (tier, rnd) => vocabQuestion(tier, rnd) };
