import { describe, expect, it } from 'vitest';
import { registerGames } from '../src/games';
import { GRADE_BANDS } from '../src/levels';
import { COURSE_BANDS } from '../src/content/deep/bands';
import { GAMES, ISLANDS, game, gamesFor, islandOfGame, onIsland, rememberIsland } from '../src/games/registry';
import { SAY } from '../src/i18n';
import { subjectOf } from '../src/subjects';

registerGames();

describe('the islands are school subjects', () => {
  it('are sixteen, each with its own picture and a name in both languages', () => {
    expect(ISLANDS.map((i) => i.id)).toEqual(['reading', 'afrikaans', 'english', 'zulu', 'maths', 'science', 'biology', 'technology', 'geography', 'history', 'social', 'lifeskills', 'arts', 'thinking', 'bible', 'together']);
    expect(new Set(ISLANDS.map((i) => i.pic)).size).toBe(ISLANDS.length);
    for (const i of ISLANDS) expect(SAY[i.title].af && SAY[i.title].en).toBeTruthy();
  });
  it('hold every game on an island of the list', () => {
    for (const g of GAMES) {
      expect(ISLANDS.some((i) => i.id === g.island), g.id).toBe(true);
      for (const x of g.islands ?? []) expect(ISLANDS.some((i) => i.id === x), `${g.id} ${x}`).toBe(true);
    }
  });
  it('put the deep courses on their subject island, first, as the course', () => {
    const home: Record<string, string> = {
      'deep-maths': 'maths', 'deep-english': 'english', 'deep-afrikaans': 'afrikaans', 'deep-body': 'biology', 'deep-space': 'science', 'deep-earth': 'science',
      'deep-science': 'science', 'deep-tech': 'technology', 'deep-geography': 'geography', 'deep-history': 'history', 'deep-sa': 'social', 'deep-life': 'lifeskills',
    };
    for (const [id, island] of Object.entries(home)) {
      const g = game(id);
      if (!g) continue;
      expect(g.island, id).toBe(island);
      expect(g.course, id).toBe(true);
      // (the course is the first tile of its island at every grade band it has units for)
      for (const band of COURSE_BANDS[id.replace('deep-', '')]) expect(gamesFor(g.island, band)[0].course, `${id} ${band}`).toBe(true);
    }
    expect(GAMES.filter((g) => g.course).length).toBeGreaterThanOrEqual(10);
  });
  it('have the language games on the Afrikaans and the English island, and the language of play decides the subject', () => {
    for (const id of ['language', 'words']) {
      expect(onIsland(game(id)!, 'afrikaans')).toBe(true);
      expect(onIsland(game(id)!, 'english')).toBe(true);
      expect(gamesFor('afrikaans', '4-5').some((g) => g.id === id)).toBe(true);
      expect(gamesFor('english', '4-5').some((g) => g.id === id)).toBe(true);
      expect(subjectOf(id, 'afrikaans', 'en')).toBe('english');
    }
    // coming back from the English island goes back to it
    rememberIsland('english');
    expect(islandOfGame('language')).toBe('english');
    rememberIsland('maths');
    expect(islandOfGame('language')).toBe('afrikaans');
    rememberIsland(undefined);
  });
  it('sort the games by their content', () => {
    const at = (id: string) => game(id)?.island;
    for (const id of ['sums', 'tables', 'fractions', 'clock', 'money', 'drill', 'wordsum', 'measureit', 'graphs', 'measure', 'shapes3d', 'patterns']) expect(at(id), id).toBe('maths');
    for (const id of ['listen', 'name', 'vocab', 'spell', 'sentence', 'gap']) expect(at(id), id).toBe('english');
    expect([at('body'), at('nature'), at('animals')]).toEqual(['biology', 'biology', 'biology']);
    expect([at('space'), at('earth'), at('science')]).toEqual(['science', 'science', 'science']);
    expect([at('cars'), at('geo'), at('maps'), at('history'), at('sa'), at('culture'), at('life'), at('zulu')]).toEqual(['technology', 'geography', 'geography', 'history', 'social', 'social', 'lifeskills', 'zulu']);
    expect([at('music'), at('art'), at('colour'), at('learn'), at('sketch')]).toEqual(['arts', 'arts', 'arts', 'arts', 'arts']);
    for (const id of ['letters', 'first', 'search', 'last', 'build', 'common', 'freehand', 'write', 'cursive', 'joinwrite', 'penpattern', 'readaloud', 'hear', 'read']) expect(at(id), id).toBe('reading');
    for (const id of ['find', 'seek', 'odd', 'sort', 'memory', 'shapes', 'maze', 'logic', 'robot', 'seqmem', 'mirror', 'sudoku', 'magic', 'timeline', 'deduce', 'chess']) expect(at(id), id).toBe('thinking');
    expect(at('bible')).toBe('bible');
    expect(at('tug')).toBe('together');
  });
  it('show an island only when it has games for the age', () => {
    // (Grade 1 has the games of the old '3-5' and '6-8' together, so isiZulu is there too)
    expect(gamesFor('zulu', '1').length).toBeGreaterThan(0);
    expect(gamesFor('zulu', '2-3').length).toBeGreaterThan(0);
    for (const age of GRADE_BANDS) {
      expect(gamesFor('reading', age).length).toBeGreaterThan(0);
      expect(gamesFor('thinking', age).length).toBeGreaterThan(0);
    }
  });
});
