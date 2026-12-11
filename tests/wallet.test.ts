import { describe, expect, it } from 'vitest';
import { CHALLENGES, LEVEL_BONUS, UNLOCK_THREES, isTimed, levelsOpen, nextTier, roundStars, tierRange } from '../src/levels';
import { have, kindOfIsland, pay, payout, power, repeatFactor, credit, type Purse } from '../src/wallet';

const purse = (): Purse => ({ stars: 0, spent: 0 });

describe('three levels', () => {
  it('are easy, medium and hard, paying 0, 15 and 30 percent more', () => {
    expect(CHALLENGES).toEqual(['gentle', 'normal', 'hard']);
    expect(CHALLENGES.map((c) => LEVEL_BONUS[c])).toEqual([0, 0.15, 0.3]);
  });
  it('start higher in the game and are judged more strictly', () => {
    const bands = { '3-5': [1, 4], '6-8': [2, 8], '9-11': [3, 12] } as const;
    const starts = CHALLENGES.map((c) => tierRange(bands, { age: '4-5', challenge: c }).start);
    expect([...starts].sort((a, b) => a - b)).toEqual(starts);
    // (Grades 4-5 are the lower half of the old '9-11' range, 3 to 8)
    expect(starts[0]).toBe(3);
    expect(starts[1]).toBe(5);
    expect(starts[2]).toBe(6);
    const r = { firstTry: 8, total: 10 };
    expect(roundStars(r, 'normal')).toBe(2);
    expect(roundStars(r, 'hard')).toBe(2);
    expect(roundStars({ firstTry: 10, total: 10 }, 'hard')).toBe(3);
  });
  it('the clock runs from hard upwards, never for the youngest', () => {
    expect(CHALLENGES.map((c) => isTimed({ age: '4-5', challenge: c }, true))).toEqual([false, false, true]);
    expect(isTimed({ age: '1', challenge: 'hard' }, true)).toBe(false);
    expect(nextTier(5, { firstTry: 10, total: 10 }, { min: 1, max: 12, start: 1 }, 'hard')).toBe(6);
  });
  it('are earned: three-star rounds at one level open the next', () => {
    expect(levelsOpen(undefined, 'gentle')).toBe(1);
    expect(levelsOpen({ gentle: UNLOCK_THREES.normal - 1 }, 'gentle')).toBe(1);
    expect(levelsOpen({ gentle: UNLOCK_THREES.normal }, 'gentle')).toBe(2);
    expect(levelsOpen({ gentle: 3, normal: 6 }, 'gentle')).toBe(3);
    // a level already in use stays open
    expect(levelsOpen(undefined, 'hard')).toBe(3);
  });
});

describe('the points', () => {
  it('belong to the kind of the island', () => {
    expect(['reading', 'afrikaans', 'english', 'zulu', 'biology', 'geography', 'social', 'lifeskills', 'together', 'maths', 'technology', 'history', 'science', 'thinking', 'arts', 'bible'].map(kindOfIsland)).toEqual(['plant', 'plant', 'plant', 'plant', 'animal', 'animal', 'animal', 'animal', 'animal', 'building', 'building', 'building', 'decor', 'decor', 'decor', 'decor']);
  });
  it('a harder level pays more', () => {
    const pays = CHALLENGES.map((c) => payout(3, c, 'maths', 0).points);
    expect(pays).toEqual([3, 3, 4]);
    expect(payout(3, 'hard', 'maths', 0).bonus).toBe(1);
    expect(payout(3, 'gentle', 'maths', 0).bonus).toBe(0);
  });
  it('the same game again and again pays less, but always something', () => {
    const f = [0, 1, 2, 3, 4, 5, 9].map(repeatFactor);
    expect(f).toEqual([1, 1, 0.8, 0.6, 0.4, 0.25, 0.25]);
    expect(payout(3, 'normal', 'reading', 5).points).toBe(1);
    expect(payout(1, 'normal', 'reading', 9).points).toBe(1);
    expect(payout(3, 'normal', 'reading', 5).general).toBe(0);
  });
  it('general stars are a small share of a round', () => {
    expect(payout(1, 'normal', 'reading', 0).general).toBe(0);
    expect(payout(2, 'normal', 'reading', 0).general).toBe(1);
  });
  it('are paid with their own kind first, then with general stars', () => {
    const p = purse();
    credit(p, payout(3, 'gentle', 'maths', 0)); // 3 building + 1 star
    expect(have(p, 'building')).toBe(3);
    expect(power(p, 'plant')).toBe(1);
    expect(pay(p, 'plant', 2)).toBe(false);
    expect(pay(p, 'building', 4)).toBe(true);
    expect(have(p, 'building')).toBe(0);
    expect(p.stars - p.spent).toBe(0);
    expect(pay(p, 'building', 1)).toBe(false);
  });
});
