// CAPS coverage: of the topics that the curriculum names for each subject, grade and term, which
// has the child covered? A topic is covered when a level has been passed in a lesson unit that
// carries it (`caps` on the unit, see src/content/deep/kit.ts). Pure: no screen, no storage.
import type { Lang } from '../i18n';
import type { GameLevels } from '../levels';

/** The parts of a unit and its CAPS references that coverage needs (a deep Unit fits). */
export interface CapsUnit {
  id: string;
  caps?: Array<{ grade: number; term?: 1 | 2 | 3 | 4; subject: string; topic: string }>;
}

export interface UnitState {
  /** a level of the unit was passed (in some setting) */
  covered: boolean;
  /** every level of the unit was passed (in some setting) */
  completed: boolean;
}

/** The first and last level (1-based) of every unit, as the course lays out its hundred levels. */
export type RangesOf = (courseId: string, age: string) => Array<{ id: string; from: number; to: number }>;

/**
 * Which units are covered and completed, from the levels the child has reached.
 * `levels` is the child's levels by "<game>:<age>" (as the database keeps them); a deep course is the game "deep-<course>".
 * Of each setting `reached` is the level to play next, so the levels before it were passed.
 */
export function unitStates(levels: Record<string, GameLevels>, ranges: RangesOf): Map<string, UnitState> {
  const out = new Map<string, UnitState>();
  for (const [key, g] of Object.entries(levels)) {
    const at = key.lastIndexOf(':');
    const game = key.slice(0, at);
    const age = key.slice(at + 1);
    if (!game.startsWith('deep-')) continue;
    const passedTo = Math.min(100, Math.max(0, ...Object.values(g.reached ?? {}).map((n) => (n ?? 1) - 1)));
    for (const u of ranges(game.slice(5), age)) {
      const was = out.get(u.id) ?? { covered: false, completed: false };
      out.set(u.id, { covered: was.covered || passedTo >= u.from, completed: was.completed || passedTo >= u.to });
    }
  }
  return out;
}

export interface CoverageTopic {
  topic: string;
  covered: boolean;
}

export interface CoverageTerm {
  /** 1 to 4; 0 when the curriculum names no term */
  term: 0 | 1 | 2 | 3 | 4;
  topics: CoverageTopic[];
}

export interface CoverageGrade {
  grade: number;
  total: number;
  covered: number;
  terms: CoverageTerm[];
}

export interface CoverageSubject {
  /** the CAPS subject as the units name it */
  subject: string;
  total: number;
  covered: number;
  grades: CoverageGrade[];
}

/** Coverage of the curriculum by CAPS subject, from all the units that carry references. */
export function capsCoverage(units: readonly CapsUnit[], state: ReadonlyMap<string, UnitState>): CoverageSubject[] {
  // subject → grade → term → topic → covered
  const tree = new Map<string, Map<number, Map<number, Map<string, boolean>>>>();
  for (const u of units) {
    const done = state.get(u.id)?.covered ?? false;
    for (const ref of u.caps ?? []) {
      const grades = tree.get(ref.subject) ?? new Map();
      const terms = grades.get(ref.grade) ?? new Map();
      const topics = terms.get(ref.term ?? 0) ?? new Map();
      topics.set(ref.topic, (topics.get(ref.topic) ?? false) || done);
      terms.set(ref.term ?? 0, topics);
      grades.set(ref.grade, terms);
      tree.set(ref.subject, grades);
    }
  }
  const out: CoverageSubject[] = [];
  for (const [subject, grades] of [...tree.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
    const gs: CoverageGrade[] = [];
    for (const [grade, terms] of [...grades.entries()].sort((a, b) => a[0] - b[0])) {
      const ts: CoverageTerm[] = [...terms.entries()]
        .sort((a, b) => a[0] - b[0])
        .map(([term, topics]) => ({ term: term as CoverageTerm['term'], topics: [...topics.entries()].map(([topic, covered]) => ({ topic, covered })) }));
      const all = ts.flatMap((t) => t.topics);
      gs.push({ grade, total: all.length, covered: all.filter((x) => x.covered).length, terms: ts });
    }
    out.push({ subject, total: gs.reduce((n, g) => n + g.total, 0), covered: gs.reduce((n, g) => n + g.covered, 0), grades: gs });
  }
  return out;
}

/** The names of CAPS subjects as a parent knows them (others are shown as they are written). */
const CAPS_NAMES: Record<string, Record<Lang, string>> = {
  Mathematics: { af: 'Wiskunde', en: 'Mathematics' },
  'Natural Sciences and Technology': { af: 'Natuurwetenskappe en Tegnologie', en: 'Natural Sciences and Technology' },
  'Natural Sciences': { af: 'Natuurwetenskappe', en: 'Natural Sciences' },
  Technology: { af: 'Tegnologie', en: 'Technology' },
  'Social Sciences': { af: 'Sosiale Wetenskappe', en: 'Social Sciences' },
  'Life Skills': { af: 'Lewensvaardighede', en: 'Life Skills' },
  'Creative Arts': { af: 'Kreatiewe Kunste', en: 'Creative Arts' },
  'English Home Language': { af: 'Engels Huistaal', en: 'English Home Language' },
  'English First Additional Language': { af: 'Engels Eerste Addisionele Taal', en: 'English First Additional Language' },
  'Afrikaans Huistaal': { af: 'Afrikaans Huistaal', en: 'Afrikaans Home Language' },
  'Afrikaans Eerste Addisionele Taal': { af: 'Afrikaans Eerste Addisionele Taal', en: 'Afrikaans First Additional Language' },
  'isiZulu Home Language': { af: 'isiZulu Huistaal', en: 'isiZulu Home Language' },
};

export const capsSubjectName = (subject: string, l: Lang): string => CAPS_NAMES[subject]?.[l] ?? subject;
