// The islands and the games on them.
import type { Screen } from '../app';
import type { SayKey } from '../i18n';
import { COURSE_BANDS } from '../content/deep/bands';
import { ageListHas, firstGradeOf, type AgeBand, type GradeBand, type TierBands } from '../levels';

export type IslandId =
  | 'afrikaans' | 'english' | 'zulu' | 'maths' | 'science' | 'biology' | 'technology' | 'geography' | 'history'
  | 'social' | 'lifeskills' | 'arts' | 'reading' | 'thinking' | 'bible' | 'together';

export interface Island {
  id: IslandId;
  title: SayKey;
  /** the animal that lives there */
  pic: string;
  /** an island of pure play: no stars, no points, nothing to judge */
  quiet?: boolean;
}

/**
 * The islands are the school subjects. An island is shown on the map only when it has games for
 * the child's grade (the isiZulu island, for one, has none for the youngest).
 */
export const ISLANDS: Island[] = [
  { id: 'reading', title: 'islandReading', pic: 'giraffe' },
  { id: 'afrikaans', title: 'islandAfrikaans', pic: 'zebra' },
  { id: 'english', title: 'islandEnglish', pic: 'parrot' },
  { id: 'zulu', title: 'islandZulu', pic: 'rhinoceros' },
  { id: 'maths', title: 'islandMaths', pic: 'elephant' },
  { id: 'science', title: 'islandScience', pic: 'dolphin' },
  { id: 'biology', title: 'islandBiology', pic: 'butterfly' },
  { id: 'technology', title: 'islandTechnology', pic: 'beaver' },
  { id: 'geography', title: 'islandGeography', pic: 'camel' },
  { id: 'history', title: 'islandHistory', pic: 'mammoth' },
  { id: 'social', title: 'islandSocial', pic: 'hippopotamus' },
  { id: 'lifeskills', title: 'islandLifeskills', pic: 'koala' },
  { id: 'arts', title: 'islandArts', pic: 'peacock', quiet: true },
  { id: 'thinking', title: 'islandThinking', pic: 'monkey' },
  { id: 'bible', title: 'islandBible', pic: 'open-book' },
  { id: 'together', title: 'islandTogether', pic: 'handshake' },
];

export interface Game {
  id: string;
  /** the island of the game's subject (it decides the kind of points and the subject in the parents' report) */
  island: IslandId;
  /** more islands where the game is offered too (the Afrikaans and English language games are on both) */
  islands?: IslandId[];
  /** a deep course: the headline option of its island, shown first with a big tile of its own */
  course?: boolean;
  title: SayKey;
  pic: string;
  /**
   * The old age bands the game is made for ('3-5', '6-8', '9-11'). The grade bands are derived from them (see `offeredAt`
   * and GRADE_TIERS in src/levels.ts): Grade 1 gets the games of '3-5' and '6-8', Grades 2-3 those of '6-8', Grades 4-7 those of '9-11'.
   */
  ages: AgeBand[];
  /** a game that needs fluent reading (or more) is offered from this school grade on (not at Grade 1, for one) */
  minGrade?: number;
  /** true for the writing games, where the child picks a letter or number first */
  picker?: boolean;
  /** a game for two, side by side: played for fun, so it is not judged in the parents' view */
  fun?: boolean;
  /** the steps of difficulty for each age level (for the parents' progress view) */
  bands?: TierBands;
  /** what the map of levels says about a level (the learning island: the unit, and whether the level opens with a lesson) */
  /** loads what the map needs before it opens (the learning island loads its lessons here) */
  prepare?: () => Promise<void>;
  levelInfo?: (age: GradeBand, level: number) => { label: string; lesson: boolean } | undefined;
  open: (args: string[]) => Screen | Promise<Screen>;
}

export const GAMES: Game[] = [];

export function registerGame(g: Game): void {
  if (!GAMES.some((x) => x.id === g.id)) GAMES.push(g);
}

/** True when the game is offered on the island (as its own, or as an extra). */
export const onIsland = (g: Game, island: IslandId): boolean => g.island === island || !!g.islands?.includes(island);

/** True when the game is offered to children of a grade band. A deep course is offered where it has units (see COURSE_BANDS). */
export function offeredAt(g: Game, grade: GradeBand): boolean {
  if ((g.minGrade ?? 1) > firstGradeOf(grade)) return false;
  if (g.course) {
    const bands = COURSE_BANDS[g.id.replace(/^deep-/, '')];
    return bands ? bands.includes(grade) : ageListHas(g.ages, grade);
  }
  return ageListHas(g.ages, grade);
}

/** The games of an island for a grade band: the course first, then the practice games in the order they were made. */
export function gamesFor(island: IslandId, grade: GradeBand): Game[] {
  const list = GAMES.filter((g) => onIsland(g, island) && offeredAt(g, grade));
  return [...list.filter((g) => g.course), ...list.filter((g) => !g.course)];
}

/** The island the child came from (a game on two islands goes back to the one that was opened). */
let lastIsland: IslandId | undefined;
export const rememberIsland = (id: IslandId | undefined): void => {
  lastIsland = id;
};
export function islandOfGame(id: string): IslandId | undefined {
  const g = game(id);
  if (!g) return undefined;
  return lastIsland && onIsland(g, lastIsland) ? lastIsland : g.island;
}

export function game(id: string): Game | undefined {
  return GAMES.find((g) => g.id === id);
}
