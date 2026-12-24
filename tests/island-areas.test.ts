// The areas of the big islands (src/ui/island-areas.ts): every game of a big island has an area, the chips are few
// and labelled in both languages, and a small island has no chips.
import { beforeAll, describe, expect, it } from 'vitest';
import { registerGames } from '../src/games';
import { gamesFor, ISLANDS, type IslandId } from '../src/games/registry';
import { UI } from '../src/i18n';
import { GRADE_BANDS } from '../src/levels';
import { AREAS_FROM, areaOf, areasFor, ISLAND_AREAS, MORE_AREA, shelfOf, shelvesFor, TALE_SHELVES } from '../src/ui/island-areas';
import { TALES, talesFor } from '../src/content/tales';

beforeAll(() => {
  registerGames();
});

describe('the areas of a big island', () => {
  it('name every game of the island at every grade (nothing falls into "More")', () => {
    for (const [island, table] of Object.entries(ISLAND_AREAS) as Array<[IslandId, NonNullable<(typeof ISLAND_AREAS)[IslandId]>]>) {
      const ids = table.flatMap((a) => a.games);
      expect(new Set(ids).size, `${island}: a game is in two areas`).toBe(ids.length);
      for (const grade of GRADE_BANDS) {
        for (const g of gamesFor(island, grade)) if (!g.course) expect(areaOf(island, g.id), `${island}/${g.id} at grade ${grade}`).not.toBe(MORE_AREA.id);
      }
      // (and the table names no game that is not there)
      const all = new Set(GRADE_BANDS.flatMap((grade) => gamesFor(island, grade).map((g) => g.id)));
      for (const id of ids) expect(all.has(id), `${island}: ${id} is not a game of the island`).toBe(true);
    }
  });

  it('are three to five chips with at most eight games each, labelled in Afrikaans and English', () => {
    for (const [island, table] of Object.entries(ISLAND_AREAS)) {
      expect(table.length, island).toBeGreaterThanOrEqual(3);
      expect(table.length, island).toBeLessThanOrEqual(5);
      for (const a of table) {
        expect(a.games.length, `${island}/${a.id}`).toBeLessThanOrEqual(8);
        expect(UI[a.label].af.length, a.label).toBeGreaterThan(0);
        expect(UI[a.label].en.length, a.label).toBeGreaterThan(0);
      }
    }
    expect(UI[MORE_AREA.label].af).toBe('Meer');
  });

  it('show on the big islands and not on the small ones', () => {
    for (const island of ISLANDS) {
      for (const grade of GRADE_BANDS) {
        const games = gamesFor(island.id, grade);
        const plain = games.filter((g) => !g.course);
        const areas = areasFor(island.id, games);
        if (plain.length >= AREAS_FROM && ISLAND_AREAS[island.id]) {
          expect(areas.length, `${island.id} at grade ${grade}`).toBeGreaterThanOrEqual(2);
          // every game is in exactly one area, and the course is in none
          expect(areas.flatMap((a) => a.games).sort()).toEqual(plain.map((g) => g.id).sort());
          for (const a of areas) expect(a.games.length).toBeLessThanOrEqual(8);
        } else expect(areas, `${island.id} at grade ${grade}`).toEqual([]);
      }
    }
    // the islands that have areas
    const big = ISLANDS.filter((i) => GRADE_BANDS.some((g) => areasFor(i.id, gamesFor(i.id, g)).length > 0)).map((i) => i.id);
    expect(big.sort()).toEqual(['english', 'maths', 'reading', 'thinking']);
  });
});

describe('the shelves of the story picker', () => {
  it('put every story on a shelf, and the shelves are labelled in both languages', () => {
    const shelves = new Set(TALES.map((x) => shelfOf(x.id)));
    expect([...shelves].sort()).toEqual(['facts', 'hungry', 'learn', 'present', 'quest', 'rescue', 'stories']);
    for (const a of TALE_SHELVES) {
      expect(UI[a.label].af.length).toBeGreaterThan(0);
      expect(UI[a.label].en.length).toBeGreaterThan(0);
    }
  });

  it('split the long lists (fifty and more stories) into a few shelves that hold every story', () => {
    for (const grade of GRADE_BANDS) {
      for (const kind of ['heard', 'read'] as const) {
        const ids = talesFor(kind, grade).map((x) => x.id);
        const shelves = shelvesFor(ids);
        if (ids.length < AREAS_FROM) {
          expect(shelves).toEqual([]);
          continue;
        }
        expect(shelves.length, `${kind} at grade ${grade}`).toBeGreaterThanOrEqual(2);
        expect(shelves.length).toBeLessThanOrEqual(6);
        expect(shelves.flatMap((a) => a.games).sort()).toEqual(ids.slice().sort());
        // the written stories come first
        expect(shelves[0].id).toBe('stories');
      }
    }
  });
});
