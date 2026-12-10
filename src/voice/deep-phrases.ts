// The voice packs of the deep courses: one per unit. Kept apart from phrases.ts so that the app, which
// reads phrases.ts, does not pull all the course content into its first load.
import { LANGS } from '../i18n';
import { COURSE_META, packOfUnit, unitClips } from '../content/deep/meta';
import { COURSES } from '../content/deep/all';
import { spoken, type Phrase } from './phrases';

/** "af@deep/<unit>" and "en@deep/<unit>" for each unit (a language course has only the pack of its own language). */
export function deepPhrases(): Record<string, Phrase[]> {
  const out: Record<string, Phrase[]> = {};
  for (const c of COURSES) {
    const only = COURSE_META.find((m) => m.id === c.id)?.contentLang;
    for (const u of c.units) {
      for (const lang of LANGS) {
        const clips = unitClips(u, lang, only);
        if (clips.length) out[`${lang}@${packOfUnit(u)}`] = clips.map((key) => ({ key, text: spoken(lang, key) }));
      }
    }
  }
  return out;
}
