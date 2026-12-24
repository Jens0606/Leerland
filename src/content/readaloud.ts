// What "Read to me" shows the child to read, from single words up to a short
// paragraph. Sentences come from English Island (src/content/english.ts); the
// paragraphs and the words with tricky sounds were written for this game.
import { SENTENCES } from './english';
import { WORDS, WORD_BY_ID } from './words';
import { TALES } from './tales';
import type { Lang } from '../i18n';
import { normalise, splitWords } from '../speech/align';

export type ReadKind = 'word' | 'tricky' | 'sentence' | 'paragraph';

export interface Passage {
  kind: ReadKind;
  /** exactly what is shown and read */
  text: string;
  /** the same in pieces the voice has a clip for (sentences; or the one word) */
  pieces: string[];
  /** a picture that goes with it */
  pic?: string;
  /** the sound that is practised, for the words with tricky sounds */
  sound?: string;
}

/** The steps of difficulty: 1 words, 2 tricky sounds, 3 to 5 sentences getting longer, 6 a short paragraph. */
export const READ_TIERS = 6;

/** Words with a sound that is hard to read: the word and the letters that make the sound. */
export const TRICKY: Array<[word: string, sound: string]> = [
  ['this', 'th'], ['that', 'th'], ['three', 'th'], ['think', 'th'], ['thumb', 'th'], ['bath', 'th'], ['with', 'th'],
  ['ship', 'sh'], ['shop', 'sh'], ['fish', 'sh'], ['shoe', 'sh'], ['wash', 'sh'],
  ['chair', 'ch'], ['chip', 'ch'], ['lunch', 'ch'], ['cheese', 'ch'], ['church', 'ch'],
  ['phone', 'ph'], ['elephant', 'ph'], ['dolphin', 'ph'],
  ['night', 'igh'], ['light', 'igh'], ['right', 'igh'], ['high', 'igh'], ['bright', 'igh'],
  ['knee', 'kn'], ['knife', 'kn'], ['know', 'kn'], ['write', 'wr'], ['wrong', 'wr'], ['wrap', 'wr'],
  ['whale', 'wh'], ['wheel', 'wh'], ['white', 'wh'], ['what', 'wh'],
  ['laugh', 'gh'], ['enough', 'ough'], ['cough', 'ough'], ['though', 'ough'], ['through', 'ough'],
  ['rain', 'ai'], ['train', 'ai'], ['boat', 'oa'], ['goat', 'oa'], ['moon', 'oo'], ['book', 'oo'], ['cloud', 'ou'], ['house', 'ou'],
  ['house', 'ou'], ['green', 'ee'], ['sleep', 'ee'], ['flower', 'ow'], ['snow', 'ow'], ['bird', 'ir'], ['girl', 'ir'], ['farm', 'ar'], ['horse', 'or'],
].filter(([w], i, all) => all.findIndex(([x]) => x === w) === i) as Array<[string, string]>;

/** Little stories of two or three short sentences. */
export const PARAGRAPHS: string[][] = [
  ['The cat sat in the sun.', 'It was warm and she fell asleep.'],
  ['I have a little dog.', 'His name is Max.', 'We play in the garden.'],
  ['Mom made a big cake.', 'We put it on the table.', 'Then we all sang a song.'],
  ['The sun came up.', 'The birds sang in the tree.', 'It was a new day.'],
  ['We went to the beach.', 'The sea was cold but the sand was hot.', 'I made a castle.'],
  ['A frog sat on a log.', 'It saw a fly and jumped.', 'Splash! The frog was in the water.'],
  ['My friend has a red kite.', 'The wind is strong today.', 'The kite flies up to the clouds.'],
  ['Gogo tells us stories at night.', 'We sit by the fire and listen.', 'Then we go to bed.'],
  ['The farmer gets up early.', 'He feeds the hens and milks the cow.', 'Then he has his breakfast.'],
  ['It rained all night.', 'In the morning the grass was wet.', 'We put on our boots and splashed in the puddles.'],
];

const easyWords = (): Array<{ word: string; pic: string }> => WORDS
  .filter((w) => /^[a-z]{3,5}$/.test(w.en))
  .map((w) => ({ word: w.en, pic: w.pic }));

const sentencesOf = (...steps: number[]) => steps.flatMap((n) => SENTENCES[n].map((s) => ({ text: s.en, pic: s.word ? WORD_BY_ID.get(s.word)?.pic : undefined })));

export type Rnd = () => number;
const pickFrom = <T>(list: readonly T[], rnd: Rnd): T => list[Math.min(list.length - 1, Math.floor(rnd() * list.length))];

// ---- Afrikaans: the same ladder from what the voice already says (the picture words, and the pages of the short stories)

/** The vowel pairs a young reader must learn to see as one sound. */
export const AF_SOUNDS = ['oe', 'ui', 'eu', 'ou', 'aa', 'ee', 'oo', 'uu', 'ei', 'ie', 'y'];
const afPlain = (w: string): boolean => /^[a-zëêïôû]+$/.test(w);
const afEasyWords = (): Array<{ text: string; pic: string }> => WORDS.filter((w) => afPlain(w.af) && w.af.length >= 3 && w.af.length <= 5).map((w) => ({ text: w.af, pic: w.pic }));
const afTrickyWords = (): Array<{ text: string; pic: string; sound: string }> => WORDS.flatMap((w) => {
  const sound = afPlain(w.af) ? AF_SOUNDS.find((x) => w.af.includes(x)) : undefined;
  return sound ? [{ text: w.af, pic: w.pic, sound }] : [];
});
const wordCount = (text: string): number => splitWords(text).length;
const afPageCache = new Map<string, Array<{ text: string }>>();
const afPages = (kind: 'heard' | 'read', longest: number): string[] =>
  [...new Set(TALES.filter((x) => x.kind === kind).flatMap((x) => x.pages.map((pg) => pg.text.af)).filter((x) => wordCount(x) <= longest))].sort((a, b) => wordCount(a) - wordCount(b) || a.localeCompare(b));
/** The pages of the stories for listening (two short sentences each), from the shortest up, cut in three steps. */
function afSentencePages(step: 3 | 4 | 5): Array<{ text: string }> {
  const key = `heard:${step}`;
  if (!afPageCache.has(key)) {
    const unique = afPages('heard', 20);
    const third = Math.ceil(unique.length / 3);
    afPageCache.set(key, unique.slice((step - 3) * third, (step - 2) * third).map((text) => ({ text })));
  }
  return afPageCache.get(key)!;
}
/** The shorter pages of the stories to read alone: a paragraph. */
function afParagraphs(): Array<{ text: string }> {
  if (!afPageCache.has('read')) {
    const pages = afPages('read', 1000);
    afPageCache.set('read', pages.slice(0, Math.ceil(pages.length / 2)).map((text) => ({ text })));
  }
  return afPageCache.get('read')!;
}

/** The text to read at a step of difficulty; `avoid` holds texts shown a short while ago. */
export function passageFor(tier: number, rnd: Rnd, avoid: readonly string[] = [], lang: Lang = 'en'): Passage {
  const step = Math.max(1, Math.min(READ_TIERS, Math.round(tier)));
  const fresh = <T extends { text: string }>(list: T[]) => {
    const f = list.filter((x) => !avoid.includes(x.text));
    return pickFrom(f.length ? f : list, rnd);
  };
  if (lang === 'af') {
    if (step === 1) {
      const x = fresh(afEasyWords());
      return { kind: 'word', text: x.text, pieces: [x.text], pic: x.pic };
    }
    if (step === 2) {
      const x = fresh(afTrickyWords());
      return { kind: 'tricky', text: x.text, pieces: [x.text], sound: x.sound, pic: x.pic };
    }
    if (step <= 5) {
      const x = fresh(afSentencePages(step as 3 | 4 | 5));
      return { kind: 'sentence', text: x.text, pieces: [x.text] };
    }
    const x = fresh(afParagraphs());
    // (the voice has the page as one clip)
    return { kind: 'paragraph', text: x.text, pieces: [x.text] };
  }
  if (step === 1) {
    const x = fresh(easyWords().map((e) => ({ ...e, text: e.word })));
    return { kind: 'word', text: x.text, pieces: [x.text], pic: x.pic };
  }
  if (step === 2) {
    const x = fresh(TRICKY.map(([w, sound]) => ({ text: w, sound })));
    const entry = WORDS.find((w) => w.en === x.text);
    return { kind: 'tricky', text: x.text, pieces: [x.text], sound: x.sound, ...(entry ? { pic: entry.pic } : {}) };
  }
  if (step <= 5) {
    const list = step === 3 ? sentencesOf(1) : step === 4 ? sentencesOf(2, 3) : sentencesOf(4, 5);
    const x = fresh(list);
    return { kind: 'sentence', text: x.text, pieces: [x.text], ...(x.pic ? { pic: x.pic } : {}) };
  }
  const x = fresh(PARAGRAPHS.map((p) => ({ text: p.join(' '), pieces: p })));
  return { kind: 'paragraph', text: x.text, pieces: x.pieces };
}

/** The clip for one word said on its own: lower case, except for "I". */
export function wordClip(word: string): string {
  const w = word.replace(/[^A-Za-z']/g, '');
  return /^i('[a-z]+)?$/i.test(w) ? w.charAt(0).toUpperCase() + w.slice(1).toLowerCase() : w.toLowerCase();
}

/** Everything the Afrikaans game can show (for the test that every piece has a clip: they are the picture words and the story pages, which the voice has already). */
export function afReadTexts(): string[] {
  return [...afEasyWords().map((x) => x.text), ...afTrickyWords().map((x) => x.text), ...afSentencePages(3), ...afSentencePages(4), ...afSentencePages(5), ...afParagraphs()].map((x) => (typeof x === 'string' ? x : x.text));
}

/** Every clip the game needs from the voice: the paragraphs, and each word of everything shown (for offering a word again). */
export function readAloudClips(lang: Lang): string[] {
  // (in Afrikaans the game reads the picture words and the story pages, which are clips already)
  if (lang !== 'en') return [];
  const out = new Set<string>();
  const texts = [
    ...easyWords().map((w) => w.word), ...TRICKY.map(([w]) => w),
    ...Object.values(SENTENCES).flat().map((s) => s.en), ...PARAGRAPHS.flat(),
  ];
  for (const t of texts) {
    if (t.includes(' ') || /[.?!]$/.test(t)) out.add(t);
    for (const w of splitWords(t)) if (normalise(w)) out.add(wordClip(w));
  }
  return [...out].filter(Boolean);
}
