// The islands and the games on them.
import type { Screen } from '../app';
import type { SayKey } from '../i18n';
import type { AgeBand, TierBands } from '../levels';

export type IslandId = 'letters' | 'numbers' | 'thinking' | 'english' | 'story' | 'together' | 'drawing' | 'bible' | 'world' | 'learn';

export interface Island {
  id: IslandId;
  title: SayKey;
  /** the animal that lives there */
  pic: string;
  /** an island of pure play: no stars, no points, nothing to judge */
  quiet?: boolean;
  /** shown only when it has games for the child's age (the learning island has none for the youngest) */
  optional?: boolean;
}

export const ISLANDS: Island[] = [
  { id: 'letters', title: 'islandLetters', pic: 'giraffe' },
  { id: 'numbers', title: 'islandNumbers', pic: 'elephant' },
  { id: 'thinking', title: 'islandThinking', pic: 'monkey' },
  { id: 'english', title: 'islandEnglish', pic: 'parrot' },
  { id: 'story', title: 'islandStory', pic: 'owl' },
  { id: 'together', title: 'islandTogether', pic: 'handshake' },
  { id: 'drawing', title: 'islandDrawing', pic: 'artist-palette', quiet: true },
  { id: 'bible', title: 'islandBible', pic: 'open-book' },
  { id: 'world', title: 'islandWorld', pic: 'globe-showing-europe-africa' },
  { id: 'learn', title: 'islandLearn', pic: 'graduation-cap', optional: true },
];

export interface Game {
  id: string;
  island: IslandId;
  title: SayKey;
  pic: string;
  /** the age levels the game is offered at */
  ages: AgeBand[];
  /** true for the writing games, where the child picks a letter or number first */
  picker?: boolean;
  /** a game for two, side by side: played for fun, so it is not judged in the parents' view */
  fun?: boolean;
  /** the steps of difficulty for each age level (for the parents' progress view) */
  bands?: TierBands;
  /** what the map of levels says about a level (the learning island: the unit, and whether the level opens with a lesson) */
  /** loads what the map needs before it opens (the learning island loads its lessons here) */
  prepare?: () => Promise<void>;
  levelInfo?: (age: AgeBand, level: number) => { label: string; lesson: boolean } | undefined;
  open: (args: string[]) => Screen | Promise<Screen>;
}

export const GAMES: Game[] = [];

export function registerGame(g: Game): void {
  if (!GAMES.some((x) => x.id === g.id)) GAMES.push(g);
}

export function gamesFor(island: IslandId, age: AgeBand): Game[] {
  return GAMES.filter((g) => g.island === island && g.ages.includes(age));
}

export function game(id: string): Game | undefined {
  return GAMES.find((g) => g.id === id);
}
