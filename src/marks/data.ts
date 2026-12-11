// The glue between the report card and the rest of the app: it reads what is stored, and says which
// subject and topic a round belongs to. (The calculations are in the pure files next to this one.)
import { listAllGameLevels, listRounds, type Profile } from '../db';
import { loadDeep, type Loaded } from '../content/deep';
import { unitRanges, spotOf } from '../deep/plan';
import { game as gameOf } from '../games/registry';
import { lang, t, type Lang } from '../i18n';
import { taskById } from '../content/offline-tasks';
import { capsCoverage, unitStates, type CoverageSubject, type UnitState } from './coverage';
import { courseProgress, type CourseProgress } from './course';
import type { MarkRound, MarksContext } from './model';
import { loadTaskStore, markedTasks, taskCoverage, type TaskStore } from './tasks';
import { markSubjectOf, MARK_SUBJECTS, type MarkSubject } from './subjects';
import type { GameLevels } from '../levels';

/** A parent's test profile (another part of the app may add the field; without it nobody is a test profile). */
export const isTestProfile = (p: Pick<Profile, 'id'>): boolean => (p as { test?: boolean }).test === true;

export interface ReportData {
  rounds: MarkRound[];
  store: TaskStore;
  levels: Record<string, GameLevels>;
  ctx: MarksContext;
  topicLabel: (key: string) => string;
  progress: Map<MarkSubject, CourseProgress>;
  coverage: CoverageSubject[];
  /** the coverage again, for a task store that has changed (a mark was just saved) */
  coverageFor: (store: TaskStore) => CoverageSubject[];
  units: Map<string, UnitState>;
}

export function subjectOfRound(r: { game: string; lang: Lang }): MarkSubject | null {
  const g = gameOf(r.game);
  if (g?.fun) return null;
  return markSubjectOf(r.game, g?.island, r.lang);
}

export async function loadReportData(p: Profile): Promise<ReportData> {
  const [records, levels, store, deep] = await Promise.all([listRounds(p.id), listAllGameLevels(p.id), loadTaskStore(p.id), loadDeep().catch(() => null as Loaded | null)]);
  const rounds: MarkRound[] = records;
  const unitsAt = (course: string, age: string) => deep?.byAge.get(`${course}|${age}`) ?? [];
  const ctx: MarksContext = {
    subjectOf: subjectOfRound,
    topicOf(r) {
      if (r.game.startsWith('deep-') && r.level !== undefined) {
        const age = r.age ?? p.age;
        const units = unitsAt(r.game.slice(5), age);
        const spot = spotOf(units.length, r.level);
        if (spot) return `unit:${units[spot.unit].id}`;
      }
      return `game:${r.game}`;
    },
  };
  const ranges = (course: string, age: string) => {
    const units = unitsAt(course, age);
    return unitRanges(units.length).map((x, i) => ({ id: units[i].id, ...x }));
  };
  const units = unitStates(levels, ranges);
  const mine = (subject: MarkSubject) => (deep?.courses ?? []).filter((c) => markSubjectOf(`deep-${c.id}`, 'learn', p.lang) === subject).flatMap((c) => unitsAt(c.id, p.age).map((u) => u.id));
  const progress = courseProgress(levels, (g) => markSubjectOf(g, gameOf(g)?.island, p.lang), mine, units, MARK_SUBJECTS);
  // the topics of the offline tasks count too: covered once a parent has marked the task as adequate
  const coverageFor = (st: TaskStore): CoverageSubject[] => {
    const fromTasks = taskCoverage(st);
    return capsCoverage([...(deep?.courses ?? []).flatMap((c) => c.units), ...fromTasks.units], new Map([...units, ...fromTasks.states]));
  };
  const coverage = coverageFor(store);
  const topicLabel = (key: string): string => {
    const [kind, id] = [key.slice(0, key.indexOf(':')), key.slice(key.indexOf(':') + 1)];
    if (kind === 'unit') return deep?.unit.get(id)?.title[lang()] ?? id;
    if (kind === 'task') return taskById(id)?.title[lang()] ?? id;
    const g = gameOf(id);
    return g ? t(g.title) : id;
  };
  return { rounds, store, levels, ctx, topicLabel, progress, coverage, coverageFor, units };
}

export { markedTasks };
