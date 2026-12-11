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

/**
 * What a letter is CALLED ("bee", "ef"), in the phonetic alphabet of the voice. Afrikaans: a, bee, see, dee, ee,
 * ef, gee, haa, ie, jee, kee, el, em, en, oo, pee, koe, er, es, tee, uu, fee, wee, eks, ei, zet. English: ay, bee, see...
 * (scripts/pronunciations.json holds the version that is really spoken; this one is the clip's key.)
 */
export const LETTER_NAME_IPA: Record<Lang, Record<string, string>> = {
  af: {
    a: 'ˈɑː', b: 'bˈiə', c: 'sˈiə', d: 'dˈiə', e: 'ˈiə', f: 'ˈɛf', g: 'xˈiə', h: 'hˈɑː', i: 'ˈi', j: 'jˈiə', k: 'kˈiə', l: 'ˈɛl', m: 'ˈɛm',
    n: 'ˈɛn', o: 'ˈʊə', p: 'pˈiə', q: 'kˈu', r: 'ˈɛr', s: 'ˈɛs', t: 'tˈiə', u: 'ˈy', v: 'fˈiə', w: 'vˈiə', x: 'ˈɛks', y: 'ˈɛɪ', z: 'zˈɛt',
  },
  en: {
    a: 'ˈeɪ', b: 'bˈiː', c: 'sˈiː', d: 'dˈiː', e: 'ˈiː', f: 'ˈɛf', g: 'dʒˈiː', h: 'ˈeɪtʃ', i: 'ˈaɪ', j: 'dʒˈeɪ', k: 'kˈeɪ', l: 'ˈɛl', m: 'ˈɛm',
    n: 'ˈɛn', o: 'ˈəʊ', p: 'pˈiː', q: 'kjˈuː', r: 'ˈɑː', s: 'ˈɛs', t: 'tˈiː', u: 'jˈuː', v: 'vˈiː', w: 'dˈʌbəljˈuː', x: 'ˈɛks', y: 'wˈaɪ', z: 'zˈɛd',
  },
};

/**
 * Letter combinations that are said as one sound on their own (the tiles of the spelling units). Each has a
 * pronunciation in scripts/pronunciations.json (the voice would spell some of them out as letter names).
 */
export const VOWEL_SOUNDS: Record<Lang, string[]> = {
  af: ['aa', 'ee', 'oo', 'uu', 'ie', 'oe', 'ou', 'ui', 'eu', 'ei', 'aai', 'ooi', 'oei', 'eeu', 'ê', 'ë', 'ô', 'û'],
  en: ['sh', 'ch', 'th', 'ck', 'ng', 'ph', 'kn', 'wr', 'wh', 'ee', 'oo', 'ai', 'oa', 'ow', 'oy', 'ar', 'or', 'er', 'igh'],
};

/** The clip text for a letter's NAME ("bee"): raw phonemes in a [[ ]] block. */
export function letterNameClip(lang: Lang, letter: string): string {
  return `[[${LETTER_NAME_IPA[lang][letter]}]]`;
}

/** The clip text for a letter's sound: raw phonemes in a [[ ]] block. */
export function letterSoundClip(lang: Lang, letter: string): string {
  return `[[${LETTER_INFO[lang][letter].sound}]]`;
}

/** Sounds that can be held (m, s, f...) are stretched so they can be heard. */
export function isHeldSound(sound: string): boolean {
  return !sound.includes('ə') && !/[ɐɛɔœæɪɒʌ]/.test(sound) && sound !== 'ks';
}
