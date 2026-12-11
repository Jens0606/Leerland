// The units are loaded when the learning island is first opened (they are large): never at the start of the app.
import { GRADE_BANDS } from '../../levels';
import { COURSE_META, collectUnits, unitsFor, type Course, type Unit } from './meta';

const files = import.meta.glob('./*-*.ts') as Record<string, () => Promise<Record<string, unknown>>>;

/** The courses that have at least one file (known without loading anything): the tiles of the island. */
export function courseIdsWithFiles(): string[] {
  const have = new Set(Object.keys(files).map((f) => /([a-z]+)-\d+\.ts$/.exec(f)?.[1]));
  return COURSE_META.map((c) => c.id).filter((id) => have.has(id));
}

export interface Loaded {
  courses: Course[];
  /** a unit by its id */
  unit: Map<string, Unit>;
  /** the units of a course at a grade band, by "<course>|<band>" (computed once) */
  byAge: Map<string, Unit[]>;
}

let loaded: Loaded | null = null;
let loading: Promise<Loaded> | null = null;

/** Loads all the course files (once). */
export function loadDeep(): Promise<Loaded> {
  loading ??= (async () => {
    const entries = await Promise.all(Object.entries(files).map(async ([k, load]) => [k, await load()] as const));
    const units = collectUnits(Object.fromEntries(entries));
    const courses: Course[] = COURSE_META.filter((c) => units.get(c.id)?.length).map(({ say: _s, contentLang: _c, ...c }) => ({ ...c, units: units.get(c.id)! }));
    const unit = new Map<string, Unit>();
    const byAge = new Map<string, Unit[]>();
    for (const c of courses) {
      for (const u of c.units) unit.set(u.id, u);
      for (const band of GRADE_BANDS) byAge.set(`${c.id}|${band}`, unitsFor(c.id, band, courses));
    }
    loaded = { courses, unit, byAge };
    return loaded;
  })();
  return loading;
}

/** What has been loaded (null before the learning island was opened). */
export const deepLoaded = (): Loaded | null => loaded;

/** The units of a course for a grade band, once loaded (the lookup is a map access). */
export const loadedUnits = (courseId: string, age: string): Unit[] => loaded?.byAge.get(`${courseId}|${age}`) ?? [];
