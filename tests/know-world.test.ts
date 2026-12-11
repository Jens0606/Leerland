import { describe, expect, it } from 'vitest';
import { TOPICS } from '../src/content/knowledge';
import { registerGames } from '../src/games';
import { GAMES, ISLANDS, gamesFor } from '../src/games/registry';
import { knowQuiz } from '../src/games/know';
import { GRADE_BANDS } from '../src/levels';

const WORLD = ['science', 'sa', 'life', 'animals', 'earth', 'history', 'culture', 'music'];

describe('the games of the world, on the island of their subject', () => {
  registerGames();
  const have = WORLD.filter((id) => TOPICS.some((t) => t.id === id));

  it('is on the map with its games', () => {
    const home: Record<string, string> = { science: 'science', sa: 'social', life: 'lifeskills', animals: 'biology', earth: 'science', history: 'history', culture: 'social', music: 'arts' };
    for (const i of new Set(Object.values(home))) expect(ISLANDS.some((x) => x.id === i), i).toBe(true);
    for (const age of GRADE_BANDS) expect(gamesFor('science', age).length, age).toBeGreaterThanOrEqual(2);
    for (const id of have) expect(GAMES.some((g) => g.id === id && g.island === home[id]), id).toBe(true);
  });

  it('has plenty to ask at every level: easy questions for the youngest, hard ones for the oldest', () => {
    for (const id of have) {
      const tp = TOPICS.find((t) => t.id === id)!;
      expect(tp.facts.filter((f) => !f.hard).length, `${id} easy`).toBeGreaterThanOrEqual(40);
      expect(tp.facts.filter((f) => f.hard).length, `${id} hard`).toBeGreaterThanOrEqual(15);
      expect(tp.things.length, `${id} things`).toBeGreaterThanOrEqual(12);
    }
  });

  it('asks a different question each time, at every step, in both languages', () => {
    for (const id of have) {
      const spec = knowQuiz(id);
      let seed = 3;
      const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
      for (const tier of [1, 2, 3, 4, 5]) {
        const seen = new Set<string>();
        for (let i = 0; i < 12; i++) {
          const q = spec.make(tier, rnd, { age: '4-5', challenge: 'normal' });
          expect(q.say.length, `${id} tier ${tier}`).toBeGreaterThan(0);
          seen.add([...q.say, ...(q.explain ?? [])].join('|'));
        }
        expect(seen.size, `${id} tier ${tier} variety`).toBeGreaterThan(5);
      }
    }
  });

  it('gives each age its own steps of difficulty', () => {
    for (const id of have) {
      const bands = knowQuiz(id).bands;
      expect(bands['3-5'][1]).toBeLessThanOrEqual(bands['9-11'][1]);
      expect(bands['9-11'][1]).toBe(5);
    }
  });
});
