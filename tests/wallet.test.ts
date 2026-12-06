import { describe, expect, it } from 'vitest';
import { CHALLENGES, LEVEL_BONUS, UNLOCK_THREES, isTimed, levelsOpen, nextTier, roundStars, tierRange } from '../src/levels';
import { have, kindOfIsland, pay, payout, power, repeatFactor, credit, type Purse } from '../src/wallet';

const purse = (): Purse => ({ stars: 0, spent: 0 });

describe('five levels', () => {
  it('are easy, medium, hard, very hard and extremely hard, paying 0, 10, 20, 30 and 40 percent more', () => {
    expect(CHALLENGES).toEqual(['gentle', 'normal', 'hard', 'veryhard', 'extreme']);
    expect(CHALLENGES.map((c) => LEVEL_BONUS[c])).toEqual([0, 0.1, 0.2, 0.3, 0.4]);
  });
  it('start higher in the game and are judged more strictly', () => {
    const bands = { '3-5': [1, 4], '6-8': [2, 8], '9-11': [3, 12] } as const;
    const starts = CHALLENGES.map((c) => tierRange(bands, { age: '9-11', challenge: c }).start);
    expect([...starts].sort((a, b) => a - b)).toEqual(starts);
    expect(starts[4]).toBe(12);
    const r = { firstTry: 8, total: 10 };
    expect(roundStars(r, 'normal')).toBe(2);
    expect(roundStars(r, 'extreme')).toBe(2);
    expect(roundStars({ firstTry: 10, total: 10 }, 'extreme')).toBe(3);
  });
  it('the clock runs from hard upwards, never for the youngest', () => {
    expect(CHALLENGES.map((c) => isTimed({ age: '9-11', challenge: c }, true))).toEqual([false, false, true, true, true]);
    expect(isTimed({ age: '3-5', challenge: 'extreme' }, true)).toBe(false);
    expect(nextTier(5, { firstTry: 10, total: 10 }, { min: 1, max: 12, start: 1 }, 'extreme')).toBe(6);
  });
  it('are earned: three-star rounds at one level open the next', () => {
    expect(levelsOpen(undefined, 'gentle')).toBe(1);
    expect(levelsOpen({ gentle: UNLOCK_THREES.normal - 1 }, 'gentle')).toBe(1);
    expect(levelsOpen({ gentle: UNLOCK_THREES.normal }, 'gentle')).toBe(2);
    expect(levelsOpen({ gentle: 3, normal: 5, hard: 8, veryhard: 12 }, 'gentle')).toBe(5);
    // a level already in use stays open
    expect(levelsOpen(undefined, 'hard')).toBe(3);
  });
});

describe('the points', () => {
  it('belong to the kind of the island', () => {
    expect(['letters', 'english', 'story', 'together', 'numbers', 'thinking'].map(kindOfIsland)).toEqual(['plant', 'plant', 'animal', 'animal', 'building', 'decor']);
  });
  it('a harder level pays more', () => {
    const pays = CHALLENGES.map((c) => payout(3, c, 'numbers', 0).points);
    expect(pays).toEqual([3, 3, 4, 4, 4]);
    expect(payout(3, 'extreme', 'numbers', 0).bonus).toBe(1);
    expect(payout(3, 'gentle', 'numbers', 0).bonus).toBe(0);
  });
  it('the same game again and again pays less, but always something', () => {
    const f = [0, 1, 2, 3, 4, 5, 9].map(repeatFactor);
    expect(f).toEqual([1, 1, 0.8, 0.6, 0.4, 0.25, 0.25]);
    expect(payout(3, 'normal', 'letters', 5).points).toBe(1);
    expect(payout(1, 'normal', 'letters', 9).points).toBe(1);
    expect(payout(3, 'normal', 'letters', 5).general).toBe(0);
  });
  it('general stars are a small share of a round', () => {
    expect(payout(1, 'normal', 'letters', 0).general).toBe(0);
    expect(payout(2, 'normal', 'letters', 0).general).toBe(1);
  });
  it('are paid with their own kind first, then with general stars', () => {
    const p = purse();
    credit(p, payout(3, 'gentle', 'numbers', 0)); // 3 building + 1 star
    expect(have(p, 'building')).toBe(3);
    expect(power(p, 'plant')).toBe(1);
    expect(pay(p, 'plant', 2)).toBe(false);
    expect(pay(p, 'building', 4)).toBe(true);
    expect(have(p, 'building')).toBe(0);
    expect(p.stars - p.spent).toBe(0);
    expect(pay(p, 'building', 1)).toBe(false);
  });
});
