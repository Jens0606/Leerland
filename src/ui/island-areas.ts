// The sub-areas of a big island. An island with many games (Maths has eighteen) shows a row of
// three or four big chips under its header, and the grid shows only the games of the chosen area:
// a child sees at most eight or so tiles at once. The grouping is this small table, by game id;
// a game of a big island that is not in it goes to a last area, "More". The labels are on-screen
// only (nothing is spoken). Islands with eight games or fewer show no chips.
import type { UiKey } from '../i18n';
import type { IslandId } from '../games/registry';

export interface Area {
  id: string;
  /** the on-screen label (a key of the UI table: Afrikaans and English) */
  label: UiKey;
  games: readonly string[];
}

/** The last area of an island: the games not named in the table of that island. */
export const MORE_AREA: Area = { id: 'more', label: 'areaMore', games: [] };

/** An island shows areas from this many games (the course tile is not counted: it stays above the chips). */
export const AREAS_FROM = 9;

export const ISLAND_AREAS: Partial<Record<IslandId, readonly Area[]>> = {
  maths: [
    { id: 'count', label: 'areaMathsCount', games: ['digits', 'count', 'compare', 'plus', 'sums', 'tables', 'fractions'] },
    { id: 'measure', label: 'areaMathsMeasure', games: ['clock', 'money', 'measureit', 'measure'] },
    { id: 'shapes', label: 'areaMathsShapes', games: ['patterns', 'shapes3d', 'graphs'] },
    { id: 'puzzles', label: 'areaMathsPuzzles', games: ['drill', 'stories', 'wordsum', 'puzzles'] },
  ],
  thinking: [
    { id: 'memory', label: 'areaThinkMemory', games: ['memory', 'seqmem', 'find', 'seek', 'mirror'] },
    { id: 'logic', label: 'areaThinkLogic', games: ['logic', 'deduce', 'robot', 'chess'] },
    { id: 'puzzles', label: 'areaThinkPuzzles', games: ['sudoku', 'magic', 'puzzles', 'maze'] },
    { id: 'sort', label: 'areaThinkSort', games: ['sort', 'odd', 'shapes', 'timeline'] },
  ],
  reading: [
    { id: 'sounds', label: 'areaReadSounds', games: ['first', 'last', 'build', 'search', 'common'] },
    { id: 'read', label: 'areaReadRead', games: ['hear', 'read', 'readaloud'] },
    { id: 'write', label: 'areaReadWrite', games: ['letters', 'write', 'freehand', 'cursive', 'joinwrite', 'penpattern'] },
  ],
  english: [
    { id: 'listen', label: 'areaEngListen', games: ['listen', 'name', 'readaloud'] },
    { id: 'words', label: 'areaEngWords', games: ['vocab', 'spell', 'words'] },
    { id: 'sentences', label: 'areaEngSentences', games: ['sentence', 'gap', 'language'] },
  ],
};

/** The areas can be switched off for the browser tests that look at one game at a time (like the maps of levels). */
export function areasOn(): boolean {
  try {
    return localStorage.getItem('leerland-areas') !== 'off';
  } catch {
    return true;
  }
}

/** The area of a game on an island ('more' when the island has areas but the game is in none; undefined when the island has no areas). */
export function areaOf(island: IslandId, game: string): string | undefined {
  const table = ISLAND_AREAS[island];
  if (!table) return undefined;
  return table.find((a) => a.games.includes(game))?.id ?? MORE_AREA.id;
}

/**
 * The areas of an island for the games it offers (the course tile left out): each with only the games that are there,
 * empty areas dropped, "More" last. Empty when the island is small, has no table, or all its games fall into one area.
 */
export function areasFor(island: IslandId, games: ReadonlyArray<{ id: string; course?: boolean }>): Area[] {
  const table = ISLAND_AREAS[island];
  const plain = games.filter((g) => !g.course).map((g) => g.id);
  if (!table || !areasOn() || plain.length < AREAS_FROM) return [];
  const out: Area[] = [];
  for (const a of table) {
    const mine = plain.filter((id) => a.games.includes(id));
    if (mine.length) out.push({ ...a, games: mine });
  }
  const rest = plain.filter((id) => !table.some((a) => a.games.includes(id)));
  if (rest.length) out.push({ ...MORE_AREA, games: rest });
  return out.length >= 2 ? out : [];
}

// The area a child opened last on an island is remembered on the device (like the other small choices of the app).
const key = (profile: string, island: IslandId): string => `leerland-area:${profile}:${island}`;

export function rememberedArea(profile: string, island: IslandId): string | null {
  try {
    return localStorage.getItem(key(profile, island));
  } catch {
    return null;
  }
}

export function rememberArea(profile: string, island: IslandId, area: string): void {
  try {
    localStorage.setItem(key(profile, island), area);
  } catch { /* then the first area opens next time */ }
}
