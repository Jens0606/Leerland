// The deep courses: the table of courses and the small pure helpers (no content is loaded here: see all.ts and lazy.ts).
//
// To add content, add a file src/content/deep/<course>-<n>.ts that exports one or more arrays
// `export const UNITS_<NAME>: Unit[] = [...]` (see kit.ts). Nothing else has to be changed: the units
// of <course> are ordered by <n> (then by the name of the file, then by their place in the array),
// and a course with no units is not shown. The course is the first word of the file name
// (see the table below); a file with another name may export
// `DEEP_COURSE = 'body'` to say which course it belongs to.
import type { SayKey } from '../../i18n';
import { GRADE_BANDS, gradeBandOfGrade, normGrade, type GradeBand } from '../../levels';
import { B, type Ages, type Course, type Unit } from './kit';

export type { Ages, Course, Unit };

/**
 * THE TABLE OF COURSES (in the order they are shown). To add a course: add a row here, and a spoken title
 * `say` in src/i18n.ts (SAY, "gameDeep..."). `contentLang` is for a language course whose page and question text is in the
 * subject language in BOTH fields (english: 'en', afrikaans: 'af'): it is then read and spoken in that language whatever the app's language. Its units then come from files <id>-<n>.ts.
 */
export const COURSE_META: Array<Omit<Course, 'units'> & { say: SayKey; contentLang?: 'af' | 'en' }> = [
  { id: 'body', title: B('Menslike liggaam en lewe', 'Body and life'), pic: 'anatomical-heart', say: 'gameDeepBody' },
  { id: 'space', title: B('Ruimte', 'Space'), pic: 'ringed-planet', say: 'gameDeepSpace' },
  { id: 'earth', title: B('Aarde', 'Earth'), pic: 'globe-showing-europe-africa', say: 'gameDeepEarth' },
  { id: 'science', title: B('Wetenskap', 'Science'), pic: 'test-tube', say: 'gameDeepScience' },
  { id: 'tech', title: B('Tegnologie', 'Technology'), pic: 'gear', say: 'gameDeepTech' },
  { id: 'sa', title: B('Suid-Afrika', 'South Africa'), pic: 'mountain', say: 'gameDeepSa' },
  { id: 'history', title: B('Geskiedenis', 'History'), pic: 'classical-building', say: 'gameDeepHistory' },
  { id: 'maths', title: B('Wiskunde', 'Maths'), pic: 'triangular-ruler', say: 'gameDeepMaths' },
  { id: 'english', title: B('Engels', 'English'), pic: 'books', say: 'gameDeepEnglish', contentLang: 'en' },
  { id: 'afrikaans', title: B('Afrikaans', 'Afrikaans'), pic: 'speech-balloon', say: 'gameDeepAfrikaans', contentLang: 'af' },
  { id: 'geography', title: B('Aardrykskunde', 'Geography'), pic: 'compass', say: 'gameDeepGeography' },
  { id: 'life', title: B('Lewensvaardighede', 'Life skills'), pic: 'smiling-face-with-smiling-eyes', say: 'gameDeepLife' },
];

type Modules = Record<string, Record<string, unknown>>;

const FILE = /(?:^|\/)([a-z]+)-(\d+)\.ts$/;

/** Collects the units of the course files. `modules` is a map from file path to the module's exports. */
export function collectUnits(modules: Modules): Map<string, Unit[]> {
  const found: Array<{ course: string; n: number; file: string; units: Unit[] }> = [];
  const known = new Set(COURSE_META.map((c) => c.id));
  for (const [file, mod] of Object.entries(modules)) {
    const m = FILE.exec(file);
    if (!m) continue;
    const units: Unit[] = [];
    for (const [name, value] of Object.entries(mod)) if (name.startsWith('UNITS_') && Array.isArray(value)) units.push(...(value as Unit[]));
    if (!units.length) continue;
    const named = typeof mod.DEEP_COURSE === 'string' ? mod.DEEP_COURSE : undefined;
    const course = known.has(m[1]) ? m[1] : named ?? m[1];
    found.push({ course, n: Number(m[2]), file, units });
  }
  found.sort((a, b) => a.n - b.n || (a.file < b.file ? -1 : a.file > b.file ? 1 : 0));
  const out = new Map<string, Unit[]>();
  for (const f of found) out.set(f.course, [...(out.get(f.course) ?? []), ...f.units]);
  return out;
}

/** The language a course's text is in when it has one of its own (else the language of the app). */
export const contentLangOf = (courseId: string): 'af' | 'en' | undefined => COURSE_META.find((c) => c.id === courseId)?.contentLang;

/**
 * The grade bands a unit is offered to. From its CAPS references (grade 1 to 7): a unit is offered to a band
 * when any of its CAPS grades falls in the band (Grade R counts with Grade 1, anything above 7 with Grades 6-7).
 * A unit without CAPS references falls back to its `ages`: ['6-8'] is Grades 2-3 (and Grade 1 when its id says g1),
 * ['9-11'] is Grades 4-5 and 6-7, and a unit for both is Grades 2-3, 4-5 and 6-7.
 */
export function bandsOfUnit(u: Unit): GradeBand[] {
  const out = new Set<GradeBand>();
  for (const c of u.caps ?? []) out.add(gradeBandOfGrade(c.grade));
  if (!out.size) {
    if (u.ages.includes('6-8')) {
      out.add('2-3');
      if (/(^|[^a-z0-9])g1([^a-z0-9]|$)/i.test(u.id)) out.add('1');
    }
    if (u.ages.includes('9-11')) {
      out.add('4-5');
      out.add('6-7');
    }
  }
  return GRADE_BANDS.filter((g) => out.has(g));
}

/** The units of a course that a child of this grade band meets, in order. */
export function unitsFor(courseId: string, band: string, courses: Course[]): Unit[] {
  const c = courses.find((x) => x.id === courseId);
  if (!c) return [];
  const grade = normGrade(band);
  const mine = c.units.filter((u) => bandsOfUnit(u).includes(grade));
  // the little ones begin with the units made only for them (the units of '6-8'), then meet the units that they share with the older children
  if (grade !== '1' && grade !== '2-3') return mine;
  const own = (u: Unit): boolean => u.ages.length === 1 && u.ages[0] === '6-8';
  return [...mine.filter(own), ...mine.filter((u) => !own(u))];
}

/** The courses with at least one unit for this grade band (the others stay hidden). */
export function coursesFor(band: string, courses: Course[]): Course[] {
  return courses.filter((c) => unitsFor(c.id, band, courses).length > 0);
}

/** The id of the game that plays a course. */
export const gameOfCourse = (courseId: string): string => `deep-${courseId}`;
export const courseOfGame = (gameId: string): string | null => (gameId.startsWith('deep-') ? gameId.slice(5) : null);

/** The name of the voice pack of a unit (one pack per unit, like a Bible story). */
export const packOfUnit = (u: Unit): string => `deep/${u.id}`;

/** What the question "tap the part called …" says. */
export function tapPrompt(lang: 'af' | 'en', partName: string): string {
  return lang === 'af' ? `Tik op die deel wat ${partName} heet.` : `Tap the part called ${partName}.`;
}

/**
 * Everything the voice says for one unit, in one language: the text of each page and each question.
 * A unit of a course with its own content language has clips only in that language (its text in the other field is the same).
 */
export function unitClips(u: Unit, lang: 'af' | 'en', only?: 'af' | 'en'): string[] {
  if (only && only !== lang) return [];
  const out: string[] = [];
  for (const p of u.pages) {
    out.push(p.text[lang]);
    for (const part of p.diagram?.parts ?? []) out.push(tapPrompt(lang, part.name[lang]));
  }
  for (const a of u.asks) out.push(a.q[lang]);
  return [...new Set(out)];
}
