// "Next game" at the end of a round: the game that comes after this one on the same island, in the order the
// child sees them (area by area on a big island), and round to the first again after the last.
import { game, gamesFor, islandOfGame, type Game, type IslandId } from './registry';
import { areasFor } from '../ui/island-areas';
import type { GradeBand } from '../levels';

/** The games of an island in the order of its screen: the course, then the areas one after the other. */
export function orderedGames(island: IslandId, grade: GradeBand): Game[] {
  const games = gamesFor(island, grade);
  const areas = areasFor(island, games);
  if (!areas.length) return games;
  const plain = areas.flatMap((a) => games.filter((g) => !g.course && a.games.includes(g.id)));
  return [...games.filter((g) => g.course), ...plain];
}

/** The game after this one on the island the child is on; none when it is the only one (or not a game of an island). */
export function nextGameAfter(id: string, grade: GradeBand): Game | undefined {
  if (!game(id)) return undefined;
  const list = orderedGames(islandOfGame(id)!, grade);
  const at = list.findIndex((g) => g.id === id);
  if (at < 0 || list.length < 2) return undefined;
  return list[(at + 1) % list.length];
}
