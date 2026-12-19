// The complete list of things the voice can say, per language. The build
// turns each one into a clip (scripts/make-voice.py); the app plays a clip by
// its `key`, which is the text as it is shown on screen.
import { AVATARS, LANGS, SAY, SAY_MANY, helloText, type Lang } from '../i18n';
import { WORDS, word } from '../content/words';
import { LETTERS, LETTER_INFO, VOWEL_SOUNDS, isHeldSound, letterNameClip, letterSoundClip } from '../content/letters';
import { HALF_OF, NAMED, namedTimes, storyClips, timeName } from '../content/maths';
import { farmNames } from '../farm/catalogue';
import { zooClips } from '../zoo/clips';
import { mineClips } from '../farm/mine-data';
import { englishClips } from '../content/english';
import { readAloudClips } from '../content/readaloud';
import { taleClips } from '../content/tales';
import { lessonClips } from '../content/lessons';
import { seekClips } from '../content/seek';
import { knowledgeClips } from '../content/knowledge';
import { STORIES, packOf, bibleClips } from '../content/bible';
import { puzzleClips } from '../games/puzzle/content';
import { offlineTaskClips } from '../content/offline-tasks';

export interface Phrase {
  /** what the app asks for */
  key: string;
  /** what the speech engine is given (may hold [[phonetic]] parts) */
  text: string;
  /** above 1 is slower */
  lengthScale?: number;
  /** what kind of clip it is, for the pronunciation layer and the recordings: "sound:a" (a letter's sound) or "name:a" (a letter's name) */
  id?: string;
  /** every id that shares this clip (c and k say the same "kuh": one clip, two ids); the first is `id` */
  ids?: string[];
}

/** The largest number the voice can say. */
import { MAX_SPOKEN_NUMBER } from './limits';
export { MAX_SPOKEN_NUMBER };

/** Words the speech engine would otherwise say the English way. */
const PRONOUNCE: Record<Lang, Array<[RegExp, string]>> = {
  af: [[/\bHallo\b/g, '[[hɐlˈʊə]]']],
  en: [],
};

export function spoken(lang: Lang, text: string): string {
  // (the stories are written with curled quotation marks; the engine knows the straight ones)
  let out = text.replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"');
  for (const [from, to] of PRONOUNCE[lang]) out = out.replace(from, to);
  return out;
}

export function phrasesFor(lang: Lang): Phrase[] {
  const out = new Map<string, Phrase>();
  const add = (key: string, lengthScale?: number, id?: string) => {
    const known = out.get(key);
    if (known && id && known.id && known.id !== id) known.ids = [...(known.ids ?? [known.id]), id];
    if (!known) out.set(key, { key, text: spoken(lang, key), ...(lengthScale ? { lengthScale } : {}), ...(id ? { id } : {}) });
  };
  for (const pair of Object.values(SAY)) add(pair[lang]);
  for (const many of Object.values(SAY_MANY)) for (const s of many[lang]) add(s);
  for (const a of AVATARS) add(helloText(lang, word(a)[lang]));
  for (const w of WORDS) add(w[lang]);
  for (const letter of LETTERS) {
    const held = isHeldSound(LETTER_INFO[lang][letter].sound);
    add(letterSoundClip(lang, letter), held ? 2.4 : 1.35, `sound:${letter}`);
    add(letterNameClip(lang, letter), undefined, `name:${letter}`);
  }
  for (const g of VOWEL_SOUNDS[lang]) add(g, undefined, `vowel:${g}`);
  for (let n = 0; n <= MAX_SPOKEN_NUMBER; n++) add(String(n));
  // the times of the clock are shown with numbers ("half 4") and said in words ("half vier")
  for (const x of namedTimes()) {
    const key = timeName(x, lang);
    if (!out.has(key)) out.set(key, { key, text: timeName(x, lang, true) });
  }
  for (const name of Object.values(NAMED[lang])) add(name);
  add(HALF_OF[lang]);
  for (const piece of storyClips(lang)) add(piece);
  for (const name of farmNames(lang)) add(name);
  for (const clip of mineClips(lang)) add(clip);
  for (const clip of zooClips(lang)) add(clip);
  for (const clip of englishClips(lang)) add(clip);
  for (const clip of readAloudClips(lang)) add(clip);
  for (const clip of taleClips(lang)) add(clip);
  for (const clip of lessonClips(lang)) add(clip);
  for (const clip of seekClips(lang)) add(clip);
  for (const clip of knowledgeClips(lang)) add(clip);
  for (const clip of puzzleClips(lang)) add(clip);
  for (const clip of offlineTaskClips(lang)) add(clip);
  return [...out.values()];
}

/** Everything the voice says: a pack for each language, and one for each Bible story (as "af@bible/<story>"). */
export function allPhrases(): Record<string, Phrase[]> {
  const out: Record<string, Phrase[]> = Object.fromEntries(LANGS.map((l) => [l, phrasesFor(l)]));
  for (const s of STORIES) {
    for (const lang of LANGS) {
      out[`${lang}@${packOf(s)}`] = [...new Set(bibleClips(s, lang))].map((key) => ({ key, text: spoken(lang, key) }));
    }
  }
  return out;
}
