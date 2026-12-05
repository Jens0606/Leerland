// The alphabet for the letter games. Each language has its own sound for a
// letter and its own example word.
//
// `sound` is what the voice says for the letter: the short sound it makes in
// a word (phonics), written in the phonetic alphabet the voice was trained on
// (the output of espeak-ng). Sounds that cannot be held (b, d, k...) get a
// very short "uh" after them, as a teacher would say them.
import type { Lang } from '../i18n';

export interface LetterInfo {
  /** phonetic spelling of the letter's sound */
  sound: string;
  /** id of the example word (see words.ts) */
  word: string;
}

export const LETTERS = 'abcdefghijklmnopqrstuvwxyz'.split('');

export const LETTER_INFO: Record<Lang, Record<string, LetterInfo>> = {
  af: {
    a: { sound: 'ˈɐ', word: 'apple' },
    b: { sound: 'bˈə', word: 'ball' },
    c: { sound: 'kˈə', word: 'cowboy' },
    d: { sound: 'dˈə', word: 'dolphin' },
    e: { sound: 'ˈɛ', word: 'bucket' },
    f: { sound: 'f', word: 'bicycle' },
    g: { sound: 'x', word: 'gift' },
    h: { sound: 'hˈə', word: 'dog' },
    i: { sound: 'ˈə', word: 'squid' },
    j: { sound: 'jˈə', word: 'coat' },
    k: { sound: 'kˈə', word: 'cat' },
    l: { sound: 'l', word: 'lion' },
    m: { sound: 'm', word: 'moon' },
    n: { sound: 'n', word: 'nose' },
    o: { sound: 'ˈɔ', word: 'otter' },
    p: { sound: 'pˈə', word: 'banana' },
    q: { sound: 'kwˈə', word: 'quiz' },
    r: { sound: 'r', word: 'rhino' },
    s: { sound: 's', word: 'sun' },
    t: { sound: 'tˈə', word: 'tooth' },
    u: { sound: 'ˈœ', word: 'owl' },
    v: { sound: 'f', word: 'fish' },
    w: { sound: 'v', word: 'carrot' },
    x: { sound: 'ks', word: 'xray' },
    y: { sound: 'ˈɛɪ', word: 'ice' },
    z: { sound: 'z', word: 'buzz' },
  },
  en: {
    a: { sound: 'ˈæ', word: 'apple' },
    b: { sound: 'bˈə', word: 'ball' },
    c: { sound: 'kˈə', word: 'cat' },
    d: { sound: 'dˈə', word: 'dog' },
    e: { sound: 'ˈɛ', word: 'egg' },
    f: { sound: 'f', word: 'fish' },
    g: { sound: 'ɡˈə', word: 'goat' },
    h: { sound: 'hˈə', word: 'hat' },
    i: { sound: 'ˈɪ', word: 'insect' },
    j: { sound: 'dʒˈə', word: 'juice' },
    k: { sound: 'kˈə', word: 'key' },
    l: { sound: 'l', word: 'lion' },
    m: { sound: 'm', word: 'moon' },
    n: { sound: 'n', word: 'nose' },
    o: { sound: 'ˈɒ', word: 'octopus' },
    p: { sound: 'pˈə', word: 'pig' },
    q: { sound: 'kwˈə', word: 'queen' },
    r: { sound: 'ɹ', word: 'rabbit' },
    s: { sound: 's', word: 'sun' },
    t: { sound: 'tˈə', word: 'tiger' },
    u: { sound: 'ˈʌ', word: 'umbrella' },
    v: { sound: 'v', word: 'van' },
    w: { sound: 'wˈə', word: 'web' },
    x: { sound: 'ks', word: 'box' },
    y: { sound: 'jˈə', word: 'yoyo' },
    z: { sound: 'z', word: 'zebra' },
  },
};

/** The clip text for a letter's sound: raw phonemes in a [[ ]] block. */
export function letterSoundClip(lang: Lang, letter: string): string {
  return `[[${LETTER_INFO[lang][letter].sound}]]`;
}

/** Sounds that can be held (m, s, f...) are stretched so they can be heard. */
export function isHeldSound(sound: string): boolean {
  return !sound.includes('ə') && !/[ɐɛɔœæɪɒʌ]/.test(sound) && sound !== 'ks';
}
