// The clips for reading the answer options of the lessons' questions aloud (src/ui/readopts.ts).
//
// Only the units that Grade 1 and Grades 2–3 can meet (`ages` contains '6-8') get them: the options of the
// 9–11-only units are not recorded (they would be more than half of all the clips), and a question whose
// option has no clip is simply read without it.
//
// DESIGN. Clips are keyed by text, so the same text is one clip. The options of ~450 units are ~38,000 uses
// but only ~25,500 different texts per language (the ones in the main pack - numbers to 120, the words of the
// games - are free). Most texts occur in one unit only. So:
//   - a text used by THREE OR MORE units goes into one shared pack "deep/_answers" (about 620 short clips,
//     about a megabyte, opened together with the first unit and kept: the same numbers, colours, "nothing",
//     "the same" ... are recorded once instead of up to 24 times);
//   - every other text goes into the pack of its unit (each unit pack stays small: ~50 clips) - a text used
//     by two units is recorded twice: pulling those 1,000 clips into the shared pack would make every
//     unit load 3x more clips for a saving of 4% in recording.
// This is the lowest total (about 26,600 clips per language instead of 38,500) that still keeps a unit's
// own pack and the shared pack small.
import type { Lang } from '../i18n';
import type { Course, Unit } from '../content/deep/kit';

/** The shared pack of answers (a voice pack of its own, like a unit). */
export const ANSWERS_PACK = 'deep/_answers';

/** A text used by this many units (or more) is kept in the shared pack. */
export const SHARED_FROM = 3;

/** The units whose options are recorded: those that the Foundation Phase (Grades 1–3) meets. */
export const hasAnswerClips = (u: Unit): boolean => (u.ages as string[]).includes('6-8');

/** Something to hear: at least one letter or number (the engine says nothing for "?" or "–"). */
const speakable = (s: string): boolean => /[\p{L}\p{N}]/u.test(s);

/** The options (right and wrong) of the questions of a unit, in one language, that are to be recorded. */
export function unitAnswers(u: Unit, lang: Lang, only?: Lang): string[] {
  if (!hasAnswerClips(u) || (only && only !== lang)) return [];
  const out = new Set<string>();
  for (const a of u.asks) for (const o of [a.a, ...a.wrong]) if (speakable(o[lang])) out.add(o[lang]);
  return [...out];
}

/** The texts that are in the shared pack: used by SHARED_FROM units or more, and not in the main pack already. */
export function sharedAnswers(courses: Course[], lang: Lang, inMain: (key: string) => boolean, onlyOf: (courseId: string) => Lang | undefined): Set<string> {
  const used = new Map<string, number>();
  for (const c of courses) for (const u of c.units) for (const k of unitAnswers(u, lang, onlyOf(c.id))) used.set(k, (used.get(k) ?? 0) + 1);
  const out = new Set<string>();
  for (const [k, n] of used) if (n >= SHARED_FROM && !inMain(k)) out.add(k);
  return out;
}

/** The answer clips of one unit pack: its own options, less those in the main pack or the shared one. */
export function ownAnswers(u: Unit, lang: Lang, shared: Set<string>, inMain: (key: string) => boolean, only?: Lang): string[] {
  return unitAnswers(u, lang, only).filter((k) => !shared.has(k) && !inMain(k));
}
