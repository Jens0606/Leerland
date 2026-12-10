// All the units, loaded at once (for the voice list and the tests). The app itself loads them lazily: see lazy.ts.
import { COURSE_META, collectUnits, type Course, type Unit } from './meta';

const modules = import.meta.glob('./*-*.ts', { eager: true }) as Record<string, Record<string, unknown>>;

/** The courses that have units, with all their units. */
export const COURSES: Course[] = (() => {
  const units = collectUnits(modules);
  return COURSE_META.filter((c) => units.get(c.id)?.length).map(({ say: _say, contentLang: _cl, ...c }) => ({ ...c, units: units.get(c.id)! }));
})();

export const ALL_UNITS: Unit[] = COURSES.flatMap((c) => c.units);
