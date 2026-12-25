import { beforeAll, describe, expect, it } from 'vitest';
import { registerGames } from '../src/games/index';
import { nextGameAfter, orderedGames } from '../src/games/next-game';
import { ISLANDS, gamesFor, rememberIsland } from '../src/games/registry';
import { GRADE_BANDS } from '../src/levels';

beforeAll(() => registerGames());

describe('the next game on the island', () => {
  it('goes through every game of an island once and comes back to the first', () => {
    for (const grade of GRADE_BANDS) for (const isl of ISLANDS) {
      rememberIsland(isl.id);
      const list = orderedGames(isl.id, grade);
      expect(list.map((g) => g.id).sort()).toEqual(gamesFor(isl.id, grade).map((g) => g.id).sort());
      if (list.length < 2) { if (list[0]) expect(nextGameAfter(list[0].id, grade)).toBeUndefined(); continue; }
      let id = list[0].id;
      const seen = new Set<string>();
      for (let i = 0; i < list.length; i++) { seen.add(id); id = nextGameAfter(id, grade)!.id; }
      expect(seen.size).toBe(list.length);
      expect(id).toBe(list[0].id);
    }
    rememberIsland(undefined);
  });
  it('has nothing after a round that is not a game of an island', () => {
    expect(nextGameAfter('daily', '2-3')).toBeUndefined();
  });
});
