// The voice packs of the deep courses: one per unit. Kept apart from phrases.ts so that the app, which
// reads phrases.ts, does not pull all the course content into its first load.
import { LANGS } from '../i18n';
import { COURSE_META, packOfUnit, unitClips } from '../content/deep/meta';
import { COURSES } from '../content/deep/all';
import { spoken, phrasesFor, type Phrase } from './phrases';
import { ANSWERS_PACK, ownAnswers, sharedAnswers } from './answer-clips';

/**
 * "af@deep/<unit>" and "en@deep/<unit>" for each unit (a language course has only the pack of its own language),
 * and "af@deep/_answers" / "en@deep/_answers": the answer options that many units share (see answer-clips.ts).
 * A unit pack holds the text of its pages, its questions, and its own answer options.
 */
export function deepPhrases(): Record<string, Phrase[]> {
  const out: Record<string, Phrase[]> = {};
  const onlyOf = (id: string) => COURSE_META.find((m) => m.id === id)?.contentLang;
  for (const lang of LANGS) {
    const main = new Set(phrasesFor(lang).map((p) => p.key));
    const inMain = (k: string) => main.has(k);
    const shared = sharedAnswers(COURSES, lang, inMain, onlyOf);
    if (shared.size) out[`${lang}@${ANSWERS_PACK}`] = [...shared].map((key) => ({ key, text: spoken(lang, key) }));
    for (const c of COURSES) {
      const only = onlyOf(c.id);
      for (const u of c.units) {
        const clips = [...new Set([...unitClips(u, lang, only), ...ownAnswers(u, lang, shared, inMain, only)])];
        if (clips.length) out[`${lang}@${packOfUnit(u)}`] = clips.map((key) => ({ key, text: spoken(lang, key) }));
      }
    }
  }
  return out;
}
