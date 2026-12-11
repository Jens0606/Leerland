// The shape of an offline task and the small helper that the files of the task library use to write one.
// (The library itself is src/content/offline-tasks.ts; one file per subject next to it adds tasks.)
import type { Both } from './knowledge-kit';
import type { CapsRef } from './deep/kit';
import type { MarkSubject } from '../marks/subjects';

export type TaskAge = '6-8' | '9-11';

export interface Criterion {
  id: string;
  text: Both;
}

export interface OfflineTask {
  id: string;
  subject: MarkSubject;
  ages: TaskAge[];
  /** the school grade the task suits (the lowest, when it suits several): 1 to 6 */
  grade: number;
  /** the term of the school year, when the curriculum names one */
  term?: 1 | 2 | 3 | 4;
  /** an emoji picture (Noto name) */
  pic: string;
  title: Both;
  /** what the child reads and hears: short, friendly, and ending in what to show the parent */
  say: Both;
  /** three to five things for the parent to tick (Not yet 0, Almost 1, Yes 2) */
  rubric: Criterion[];
  /** the CAPS topics that the task covers (counted in the coverage view of the report; empty for older tasks) */
  caps: CapsRef[];
}

/** [Afrikaans, English] */
export type C = [string, string];

/** The CAPS subject that a subject island's work belongs to, in a grade. */
export function capsSubjectOf(subject: MarkSubject, grade: number): string {
  switch (subject) {
    case 'afrikaans': return 'Afrikaans Huistaal';
    case 'english': return 'English Home Language';
    case 'zulu': return 'isiZulu Home Language';
    case 'maths': return 'Mathematics';
    case 'arts': return 'Creative Arts';
    case 'science': case 'biology': case 'technology': return grade <= 3 ? 'Life Skills' : 'Natural Sciences and Technology';
    case 'geography': case 'history': case 'social': return grade <= 3 ? 'Life Skills' : 'Social Sciences';
    default: return 'Life Skills';
  }
}

/** The band(s) of a grade range: grades 1 to 3 are 6–8, grades 4 to 6 are 9–11. */
export function agesOf(from: number, to: number): TaskAge[] {
  const out: TaskAge[] = [];
  if (from <= 3) out.push('6-8');
  if (to >= 4) out.push('9-11');
  return out;
}

/**
 * One task of the library.
 * `grades` is "3" or "1-3"; `term` is 0 when the curriculum names none; `topic` is the CAPS topic in English.
 * The id is made from the subject and `code` (a short code that is unique within the subject).
 */
export function ot(
  subject: MarkSubject, code: string, grades: string, term: 0 | 1 | 2 | 3 | 4, pic: string, topic: string,
  title: C, say: C, rubric: C[],
): OfflineTask {
  const [from, to] = grades.split('-').map(Number);
  const first = from;
  const last = to ?? from;
  return {
    id: `${subject}-${code}`,
    subject,
    ages: agesOf(first, last),
    grade: first,
    ...(term ? { term } : {}),
    pic,
    title: { af: title[0], en: title[1] },
    say: { af: say[0], en: say[1] },
    rubric: rubric.map(([af, en], i) => ({ id: `c${i + 1}`, text: { af, en } })),
    caps: [{ grade: first, ...(term ? { term } : {}), subject: capsSubjectOf(subject, first), topic }],
  };
}

// criteria that many tasks share
export const NEAT: C = ['Netjies en versigtig gedoen', 'Done neatly and carefully'];
export const ALONE: C = ['Self gedoen, sonder baie hulp', 'Done on their own, without much help'];
export const EXPLAIN: C = ['Kon duidelik verduidelik wat hulle gedoen het', 'Could explain clearly what they did'];
export const CLEAR: C = ['Praat duidelik en hard genoeg', 'Speaks clearly and loud enough'];
export const SPELL: C = ['Spelling en leestekens meestal reg', 'Spelling and punctuation mostly right'];
export const FAIR: C = ['Het die toets regverdig gemaak (net een ding verander)', 'Made the test fair (changed only one thing)'];
export const SAFE: C = ['Het veilig gewerk en daarna opgeruim', 'Worked safely and tidied up afterwards'];
