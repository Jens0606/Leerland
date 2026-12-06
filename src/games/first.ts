// "First letter": a picture and its word; which letter does the word start
// with? Tapping a letter says its sound.
//
// Two games share this: "First letter" and "Last letter" (the last letter of
// a short word).
// Steps: 1 two letters · 2 three · 3 four · 4 four letters that are easily
// mixed up (b d p, m n ...).
import { lang, t, type Lang } from '../i18n';
import { letterSoundClip } from '../content/letters';
import { ANSWER_LETTERS, mixedUpWith, plainStartWords, soundKey, soundedOutWords } from '../content/spelling';
import { word, type Word } from '../content/words';
import type { TierBands } from '../levels';
import { say } from '../voice/player';
import { button, pic, pick, shuffle } from '../ui/dom';
import type { Option, Question, QuizSpec, Rnd } from './quiz';
import { Recent } from './recent';

export const FIRST_BANDS: TierBands = { '3-5': [1, 3], '6-8': [2, 4], '9-11': [3, 4] };
export const LAST_BANDS: TierBands = { '3-5': [1, 2], '6-8': [1, 3], '9-11': [2, 4] };

export interface FirstTask {
  /** word id */
  word: string;
  letter: string;
  /** letters, mixed */
  choices: string[];
  /** true when the last letter is asked for */
  end: boolean;
}

/** In Afrikaans a d or b at the end of a word sounds like t or p ("hond"): not for the last-letter step. */
function endsPlainly(l: Lang, text: string): boolean {
  return !(l === 'af' && /[db]$/.test(text));
}

export function firstTask(l: Lang, tier: number, rnd: Rnd, avoid: readonly string[] = [], end = false): FirstTask {
  const text = (w: Word) => w[l].toLowerCase();
  const words = end ? soundedOutWords(l).filter((w) => endsPlainly(l, text(w))) : plainStartWords(l);
  const letterOf = (w: Word) => (end ? text(w).slice(-1) : text(w)[0]);
  const letters = [...new Set(words.map(letterOf))];
  const fresh = letters.filter((x) => !avoid.includes(x));
  const letter = pick(fresh.length ? fresh : letters, rnd);
  const chosen = pick(words.filter((w) => letterOf(w) === letter), rnd);
  const howMany = tier <= 1 ? 2 : tier === 2 ? 3 : 4;
  const key = soundKey(l, letter);
  const near = mixedUpWith(letter);
  const different = shuffle(ANSWER_LETTERS[l].filter((x) => x !== letter && soundKey(l, x) !== key), rnd);
  const pool = tier >= 4 ? [...different.filter((x) => near.includes(x)), ...different.filter((x) => !near.includes(x))] : different.filter((x) => !near.includes(x));
  const others: string[] = [];
  for (const x of pool) {
    if (others.length >= howMany - 1) break;
    if (others.some((o) => soundKey(l, o) === soundKey(l, x))) continue;
    others.push(x);
  }
  return { word: chosen.id, letter, choices: shuffle([letter, ...others], rnd), end };
}

const recent = new Recent(5);
const recentEnd = new Recent(5);

function firstQuestion(tier: number, rnd: Rnd, end: boolean): Question {
  const l = lang();
  const seen = end ? recentEnd : recent;
  const task = firstTask(l, tier, rnd, seen.items, end);
  seen.add(task.letter);
  const w = word(task.word);
  const spoken = w[l];
  const options: Option[] = task.choices.map((x) => ({ text: x, say: letterSoundClip(l, x) }));
  return {
    show(host) {
      // Only the picture: the written word would give the answer away.
      const card = button('pic-card', () => void say(spoken), pic(w.pic));
      card.dataset.word = task.word;
      host.append(card);
    },
    say: [t(task.end ? 'lastLetterOf' : 'firstLetterOf'), spoken],
    answer: { kind: 'choice', options, correct: task.choices.indexOf(task.letter) },
    explain: [spoken, t(task.end ? 'endsWith' : 'startsWith'), letterSoundClip(l, task.letter)],
    seconds: 15,
  };
}

export const firstQuiz: QuizSpec = { game: 'first', bands: FIRST_BANDS, make: (tier, rnd) => firstQuestion(tier, rnd, false) };
export const lastQuiz: QuizSpec = { game: 'last', bands: LAST_BANDS, make: (tier, rnd) => firstQuestion(tier, rnd, true) };
