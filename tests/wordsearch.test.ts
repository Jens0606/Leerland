import { describe, expect, it } from 'vitest';
import { SEARCH_STEPS, countIn, dictionary, hiddenIn, lineBetween, makeSearch } from '../src/games/wordsearch';

let seed = 11;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

describe('word search', () => {
  it('every step makes a block of the right size with its words in it, once each, going the allowed ways', () => {
    for (const l of ['af', 'en'] as const) {
      for (let tier = 1; tier <= 7; tier++) {
        const step = SEARCH_STEPS[tier];
        for (let i = 0; i < 15; i++) {
          const s = makeSearch(l, tier, rnd);
          expect(s.size).toBe(step.size);
          expect(s.grid.every((row) => row.length === step.size && row.every((c) => /^[a-z]$/.test(c)))).toBe(true);
          expect(s.words.length).toBe(step.words);
          expect(new Set(s.words.map((w) => w.text)).size).toBe(step.words);
          for (const w of s.words) {
            expect(w.text.length, `${l} ${tier} ${w.text}`).toBeGreaterThanOrEqual(step.min);
            expect(w.text.length).toBeLessThanOrEqual(step.max);
            expect(countIn(s.grid, w.text), `${l} ${tier} ${w.text} once`).toBe(1);
            const dirs = step.dirs.map((d) => d.join());
            expect(dirs).toContain(w.dir.join());
            for (let k = 0; k < w.text.length; k++) expect(s.grid[w.row + w.dir[0] * k][w.col + w.dir[1] * k]).toBe(w.text[k]);
          }
          expect(s.bonus.length).toBeLessThanOrEqual(step.bonus);
        }
      }
    }
  });

  it('the hidden bonus words are real words that are in the block', () => {
    for (const l of ['af', 'en'] as const) {
      const dict = dictionary(l);
      for (let i = 0; i < 20; i++) {
        const s = makeSearch(l, 5, rnd);
        const inside = new Set(hiddenIn(s.grid, dict));
        for (const b of s.bonus) {
          expect(dict.has(b.text)).toBe(true);
          expect(inside.has(b.text), b.text).toBe(true);
        }
      }
    }
  });

  it('the line a finger draws snaps across, down or slanting', () => {
    expect(lineBetween([2, 1], [2, 4])).toEqual([[2, 1], [2, 2], [2, 3], [2, 4]]);
    expect(lineBetween([0, 0], [3, 0]).length).toBe(4);
    expect(lineBetween([0, 0], [3, 3])).toEqual([[0, 0], [1, 1], [2, 2], [3, 3]]);
    expect(lineBetween([3, 3], [1, 5])).toEqual([[3, 3], [2, 4], [1, 5]]);
    // nearly across: across
    expect(lineBetween([2, 0], [3, 5]).every(([r]) => r === 2)).toBe(true);
    expect(lineBetween([1, 1], [1, 1])).toEqual([[1, 1]]);
  });
});
