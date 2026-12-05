// Which words suit which letter game, in each language.
//
// A child who is learning the sounds of the letters must not be tripped up
// by words that are written differently from how they sound ("giraffe"
// starts with the sound of j, "uil" with a sound of two letters). So the
// sound games only use words that start with the plain sound of their first
// letter, and the first spelling steps only use words in which every letter
// says its own sound ("k-a-t", "p-i-g").
import type { Lang } from '../i18n';
import { LETTER_INFO } from './letters';
import { WORDS, word, type Word } from './words';

/** Words that are only there as the example for a rare letter; they are not played with. */
export const NOT_PLAYED: Record<Lang, ReadonlySet<string>> = {
  af: new Set(['buzz', 'quiz', 'xray', 'cowboy']),
  en: new Set(['buzz', 'quiz', 'xray']),
};

/** Words that do not start with the plain sound of their first letter. */
export const ODD_START: Record<Lang, ReadonlySet<string>> = {
  // long vowels and sounds written with two letters: aap, aarbei, aartappel, eend, eier, olifant, oor, oog, uil
  af: new Set(['monkey', 'strawberry', 'potato', 'duck', 'egg', 'elephant', 'ear', 'eye', 'owl']),
  // soft g, sh, ch, long vowels: giraffe, shark, sheep, shoe, ship, shirt, chicken, chick, cheese, chair, ice, aeroplane, owl, arm, ear, eye
  en: new Set(['giraffe', 'shark', 'sheep', 'shoe', 'ship', 'shirt', 'chicken', 'chick', 'cheese', 'chair', 'ice', 'plane', 'owl', 'arm', 'ear', 'eye']),
};

/** Words in which every letter says its own sound, so they can be sounded out letter by letter. */
export const SOUNDED_OUT: Record<Lang, readonly string[]> = {
  af: [
    // kat bok vis son bal bed bus jas sap pot pen net tas ram rot hut bad pad rok das pet os by ys
    'cat', 'goat', 'fish', 'sun', 'ball', 'bed', 'bus', 'coat', 'juice', 'pot', 'pen', 'net', 'bag', 'ram', 'rat', 'hut', 'bath', 'road', 'dress', 'tie', 'cap', 'ox', 'bee', 'ice',
    // hond perd vark melk tand wolk blom krap slak trom klok boks hart ster wolf hand mond tent klip slot bril bord berg hemp kers arm skip
    'dog', 'horse', 'pig', 'milk', 'tooth', 'cloud', 'flower', 'crab', 'snail', 'drum', 'bell', 'box', 'heart', 'star', 'wolf', 'hand', 'mouth', 'tent', 'rock', 'lock', 'glasses', 'plate', 'mountain', 'shirt', 'candle', 'arm', 'ship',
  ],
  en: [
    'cat', 'dog', 'pig', 'sun', 'hat', 'bed', 'bus', 'van', 'web', 'box', 'ant', 'pot', 'pen', 'net', 'bag', 'ram', 'rat', 'hut', 'bat', 'fox', 'nut', 'cup', 'cap', 'leg', 'map', 'ox',
    'frog', 'crab', 'drum', 'milk', 'gift', 'hand', 'tent',
  ],
};

/** Pictures that a child could take for one another; two of a group are never offered together. */
export const LOOK_ALIKE: readonly string[][] = [
  ['mouse', 'rat'],
  ['bus', 'van', 'car', 'ambulance'],
  ['chicken', 'chick', 'duck', 'parrot'],
  ['box', 'gift', 'bag', 'basket'],
  ['goat', 'ram', 'sheep'],
  ['cow', 'ox'],
  ['leopard', 'tiger', 'lion', 'cat'],
  ['dog', 'wolf', 'fox'],
  ['bee', 'insect', 'ant', 'spider'],
  ['sun', 'star', 'sunflower'],
  ['boat', 'ship'],
  ['hat', 'cap', 'crown'],
  ['coat', 'shirt', 'dress', 'tie'],
  ['octopus', 'squid'],
  ['bear', 'teddy'],
  ['mountain', 'volcano', 'rock'],
  ['cup', 'juice', 'milk'],
  ['pen', 'pencil'],
  ['hand', 'arm', 'foot', 'leg'],
  ['mouth', 'tooth'],
  ['flower', 'rose', 'sunflower'],
  ['bicycle', 'motorcycle'],
  ['plane', 'helicopter', 'rocket'],
  ['dolphin', 'whale', 'shark', 'fish'],
  ['tortoise', 'frog', 'crocodile'],
  ['pot', 'bucket', 'plate'],
  ['house', 'hut', 'tent'],
  ['apple', 'tomato', 'orange', 'mango', 'lemon'],
  ['bell', 'drum'],
  ['key', 'lock'],
  ['bed', 'bath'],
  ['monkey', 'bear'],
  ['horse', 'zebra', 'giraffe'],
  ['hippo', 'rhino', 'elephant'],
  ['penguin', 'flamingo', 'owl', 'bat'],
  ['cake', 'bread', 'cheese', 'hamburger'],
  ['moon', 'banana'],
  ['train', 'tractor'],
  ['book', 'map'],
  ['candle', 'fire'],
];

const alikeOf = new Map<string, Set<string>>();
for (const group of LOOK_ALIKE) {
  for (const id of group) {
    const set = alikeOf.get(id) ?? new Set<string>();
    for (const other of group) if (other !== id) set.add(other);
    alikeOf.set(id, set);
  }
}

/** True when the two pictures could be mixed up. */
export function looksAlike(a: string, b: string): boolean {
  return a === b || Boolean(alikeOf.get(a)?.has(b));
}

/** The word as it is spelled in a game: small letters. */
export function textOf(lang: Lang, id: string): string {
  return word(id)[lang].toLowerCase();
}

/** True when the word is written with the plain letters a to z only (no spaces, hyphens or accents). */
export function isPlain(text: string): boolean {
  return /^[a-z]+$/.test(text);
}

const cache = new Map<string, Word[]>();
function cached(key: string, make: () => Word[]): Word[] {
  let list = cache.get(key);
  if (!list) cache.set(key, (list = make()));
  return list;
}

/** Words that start with the plain sound of their first letter: for the sound games. */
export function plainStartWords(lang: Lang): Word[] {
  return cached(`start-${lang}`, () => WORDS.filter((w) => !NOT_PLAYED[lang].has(w.id) && !ODD_START[lang].has(w.id) && /^[a-z]/.test(w[lang].toLowerCase())));
}

/** Words that can be built from letter tiles and written with the pen. */
export function spellWords(lang: Lang): Word[] {
  return cached(`spell-${lang}`, () => WORDS.filter((w) => !NOT_PLAYED[lang].has(w.id) && isPlain(w[lang].toLowerCase())));
}

/** Words in which every letter says its own sound. */
export function soundedOutWords(lang: Lang): Word[] {
  return cached(`sounded-${lang}`, () => SOUNDED_OUT[lang].map(word));
}

export function isSoundedOut(lang: Lang, id: string): boolean {
  return SOUNDED_OUT[lang].includes(id);
}

/**
 * Letters that sound the same get the same key (c, k and q; in Afrikaans also
 * f and v), so that a game never asks a child to choose between them by ear.
 */
export function soundKey(lang: Lang, letter: string): string {
  if (letter === 'c' || letter === 'k' || letter === 'q') return 'k';
  if (lang === 'af' && (letter === 'f' || letter === 'v')) return 'f';
  return LETTER_INFO[lang][letter]?.sound ?? letter;
}

/** Letters that are easily mixed up, by how they look or how they sound. */
export const MIXED_UP: readonly string[] = ['bdpq', 'mn', 'nu', 'vw', 'fv', 'sz', 'ijl', 'gk', 'dt', 'bp', 'ae', 'ou', 'ceo', 'hn', 'mw', 'gy', 'ft', 'rn', 'kx'];

export function mixedUpWith(letter: string): string[] {
  const out = new Set<string>();
  for (const group of MIXED_UP) if (group.includes(letter)) for (const l of group) if (l !== letter) out.add(l);
  return [...out];
}

/** Letters offered as wrong answers; the rare ones of a language are left out. */
export const ANSWER_LETTERS: Record<Lang, string[]> = {
  af: 'abdefghijklmnoprstuvwy'.split(''),
  en: 'abcdefghijklmnoprstuvwyz'.split(''),
};
