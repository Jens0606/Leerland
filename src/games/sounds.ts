// "Hear the sound": the voice says the sound of a letter; which picture
// starts with it? Tapping a picture says its word, so a child who took the
// picture for something else hears what it is.
//
// Steps: 1 two pictures, the letter is shown too · 2 three pictures ·
// 3 the sound only · 4 four pictures, with sounds that are easily mixed up ·
// 5 the letter only, without its sound.
import { lang, t, type Lang } from '../i18n';
import { letterSoundClip } from '../content/letters';
import { looksAlike, mixedUpWith, plainStartWords, soundKey } from '../content/spelling';
import { word, type Word } from '../content/words';
import type { TierBands } from '../levels';
import { say } from '../voice/player';
import { button, h, icon, pick, shuffle } from '../ui/dom';
import type { Option, Question, QuizSpec, Rnd } from './quiz';
import { Recent } from './recent';

export const SOUND_BANDS: TierBands = { '3-5': [1, 3], '6-8': [2, 5], '9-11': [4, 5] };

export interface SoundTask {
  letter: string;
  /** the word (id) that starts with the letter */
  answer: string;
  /** word ids, mixed */
  choices: string[];
  showLetter: boolean;
  playSound: boolean;
}

export function soundTask(l: Lang, tier: number, rnd: Rnd, avoid: readonly string[] = []): SoundTask {
  const words = plainStartWords(l);
  const first = (w: Word) => w[l].toLowerCase()[0];
  // Every letter gets the same chance, however many words start with it.
  const letters = [...new Set(words.map(first))];
  const fresh = letters.filter((x) => !avoid.includes(x));
  const letter = pick(fresh.length ? fresh : letters, rnd);
  const answer = pick(words.filter((w) => first(w) === letter), rnd);
  const howMany = tier <= 1 ? 2 : tier <= 3 ? 3 : 4;
  const key = soundKey(l, letter);
  const near = mixedUpWith(letter);
  const isNear = (w: Word) => near.includes(first(w));
  const different = shuffle(words.filter((w) => soundKey(l, first(w)) !== key), rnd);
  // The first steps keep well away from letters that are easily mixed up; the later ones look for them.
  const pool = tier >= 4 ? [...different.filter(isNear), ...different.filter((w) => !isNear(w))] : different.filter((w) => !isNear(w));
  const others: Word[] = [];
  for (const w of pool) {
    if (others.length >= howMany - 1) break;
    if (looksAlike(w.id, answer.id)) continue;
    if (others.some((o) => looksAlike(o.id, w.id) || soundKey(l, first(o)) === soundKey(l, first(w)))) continue;
    others.push(w);
  }
  return {
    letter,
    answer: answer.id,
    choices: shuffle([answer.id, ...others.map((o) => o.id)], rnd),
    showLetter: tier <= 2 || tier >= 5,
    playSound: tier <= 4,
  };
}

const recent = new Recent(5);

function soundQuestion(tier: number, rnd: Rnd): Question {
  const l = lang();
  const task = soundTask(l, tier, rnd, recent.items);
  recent.add(task.letter);
  const clip = letterSoundClip(l, task.letter);
  const options: Option[] = task.choices.map((id) => ({ pic: word(id).pic, say: word(id)[l] }));
  const letters = task.showLetter ? h('span', { class: 'sound-letter' }, `${task.letter.toUpperCase()}${task.letter}`) : null;
  return {
    show(host) {
      if (task.playSound) {
        const b = button('sound-card', () => void say(clip), letters, icon('speaker', 'sound-icon'));
        b.dataset.sound = task.letter;
        host.append(b);
      } else host.append(h('div', { class: 'sound-card silent' }, letters));
    },
    say: task.playSound ? [t('whichStartsSound'), clip] : [t('whichStartsLetter')],
    answer: { kind: 'choice', options, correct: task.choices.indexOf(task.answer) },
    explain: [clip, word(task.answer)[l]],
    seconds: 15,
  };
}

export const soundsQuiz: QuizSpec = { game: 'sounds', bands: SOUND_BANDS, make: (tier, rnd) => soundQuestion(tier, rnd) };
