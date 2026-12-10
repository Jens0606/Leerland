// The deep courses: a registry that collects the units written in the files of this folder.
//
// To add content, add a file src/content/deep/<course>-<n>.ts that exports one or more arrays
// `export const UNITS_<NAME>: Unit[] = [...]` (see kit.ts). Nothing else has to be changed: the units
// of <course> are ordered by <n> (then by the name of the file, then by their place in the array),
// and a course with no units is not shown. The course is the first word of the file name
// (see the table below); a file with another name may export
// `DEEP_COURSE = 'body'` to say which course it belongs to.
import type { SayKey } from '../../i18n';
import { B, type Ages, type Course, type Unit } from './kit';

export type { Ages, Course, Unit };

/**
 * THE TABLE OF COURSES (in the order they are shown). To add a course: add a row here, and a spoken title
 * `say` in src/i18n.ts (SAY, "gameDeep..."). Its units then come from files <id>-<n>.ts.
 */
export const COURSE_META: Array<Omit<Course, 'units'> & { say: SayKey }> = [
  { id: 'body', title: B('Menslike liggaam en lewe', 'Body and life'), pic: 'anatomical-heart', say: 'gameDeepBody' },
  { id: 'space', title: B('Ruimte', 'Space'), pic: 'ringed-planet', say: 'gameDeepSpace' },
  { id: 'earth', title: B('Aarde', 'Earth'), pic: 'globe-showing-europe-africa', say: 'gameDeepEarth' },
  { id: 'science', title: B('Wetenskap', 'Science'), pic: 'test-tube', say: 'gameDeepScience' },
  { id: 'tech', title: B('Tegnologie', 'Technology'), pic: 'gear', say: 'gameDeepTech' },
  { id: 'sa', title: B('Suid-Afrika', 'South Africa'), pic: 'mountain', say: 'gameDeepSa' },
  { id: 'history', title: B('Geskiedenis', 'History'), pic: 'classical-building', say: 'gameDeepHistory' },
  { id: 'maths', title: B('Wiskunde', 'Maths'), pic: 'triangular-ruler', say: 'gameDeepMaths' },
  { id: 'english', title: B('Engels', 'English'), pic: 'books', say: 'gameDeepEnglish' },
  { id: 'afrikaans', title: B('Afrikaans', 'Afrikaans'), pic: 'speech-balloon', say: 'gameDeepAfrikaans' },
  { id: 'geography', title: B('Aardrykskunde', 'Geography'), pic: 'compass', say: 'gameDeepGeography' },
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

const modules = import.meta.glob('./*-*.ts', { eager: true }) as Modules;

/** The courses that have units, with all their units. */
export const COURSES: Course[] = (() => {
  const units = collectUnits(modules);
  return COURSE_META.filter((c) => units.get(c.id)?.length).map(({ say: _say, ...c }) => ({ ...c, units: units.get(c.id)! }));
})();

export const ALL_UNITS: Unit[] = COURSES.flatMap((c) => c.units);

export const unitById = (id: string): Unit | undefined => ALL_UNITS.find((u) => u.id === id);
export const courseById = (id: string): Course | undefined => COURSES.find((c) => c.id === id);

/** The units of a course that a child of this age meets, in order. */
export function unitsFor(courseId: string, age: string, courses: Course[] = COURSES): Unit[] {
  const c = courses.find((x) => x.id === courseId);
  return c ? c.units.filter((u) => (u.ages as string[]).includes(age)) : [];
}

/** The courses with at least one unit for this age (the others stay hidden). */
export function coursesFor(age: string, courses: Course[] = COURSES): Course[] {
  return courses.filter((c) => unitsFor(c.id, age, courses).length > 0);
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

/** Everything the voice says for one unit, in one language: the text of each page and each question. */
export function unitClips(u: Unit, lang: 'af' | 'en'): string[] {
  const out: string[] = [];
  for (const p of u.pages) {
    out.push(p.text[lang]);
    for (const part of p.diagram?.parts ?? []) out.push(tapPrompt(lang, part.name[lang]));
  }
  for (const a of u.asks) out.push(a.q[lang]);
  return [...new Set(out)];
}
