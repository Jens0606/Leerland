import { describe, expect, it } from 'vitest';
import { AGE_BANDS, CHALLENGES, isTimed, nextTier, roundLength, roundStars, tierRange, type TierBands } from '../src/levels';

const BANDS: TierBands = { '3-5': [1, 3], '6-8': [2, 6], '9-11': [5, 12] };

describe('steps of difficulty', () => {
  it('start inside the range of the age level, higher with more challenge', () => {
    for (const age of AGE_BANDS) {
      const starts = CHALLENGES.map((challenge) => tierRange(BANDS, { age, challenge }));
      for (const r of starts) {
        expect(r.start).toBeGreaterThanOrEqual(r.min);
        expect(r.start).toBeLessThanOrEqual(r.max);
      }
      expect(starts[0].start).toBe(starts[0].min);
      expect(starts[1].start).toBeGreaterThanOrEqual(starts[0].start);
      expect(starts[2].start).toBeGreaterThan(starts[0].start);
    }
  });

  it('go up after a good round, faster at the challenge level', () => {
    const range = tierRange(BANDS, { age: '9-11', challenge: 'hard' });
    const perfect = { firstTry: 10, total: 10 };
    expect(nextTier(6, perfect, range, 'hard')).toBe(7);
    expect(nextTier(6, perfect, range, 'normal')).toBe(6.75);
    expect(nextTier(6, perfect, range, 'gentle')).toBe(6.5);
  });

  it('stay about the same after a middling round and come down after a hard one', () => {
    const range = tierRange(BANDS, { age: '6-8', challenge: 'normal' });
    expect(nextTier(4, { firstTry: 5, total: 7 }, range, 'normal')).toBe(4.25);
    expect(nextTier(4, { firstTry: 4, total: 7 }, range, 'normal')).toBe(4);
    expect(nextTier(4, { firstTry: 2, total: 7 }, range, 'normal')).toBe(3.25);
    expect(nextTier(4, { firstTry: 2, total: 7 }, range, 'gentle')).toBe(3);
  });

  it('never leave the range of the age level', () => {
    const range = tierRange(BANDS, { age: '3-5', challenge: 'hard' });
    expect(nextTier(3, { firstTry: 5, total: 5 }, range, 'hard')).toBe(3);
    expect(nextTier(1, { firstTry: 0, total: 5 }, range, 'gentle')).toBe(1);
  });

  it('a child at the gentle level needs two good rounds for one step', () => {
    const range = tierRange(BANDS, { age: '6-8', challenge: 'gentle' });
    let tier = range.start;
    tier = nextTier(tier, { firstTry: 7, total: 7 }, range, 'gentle');
    expect(Math.round(tier)).toBe(Math.round(range.start + 0.5));
    tier = nextTier(tier, { firstTry: 7, total: 7 }, range, 'gentle');
    expect(tier).toBe(range.start + 1);
  });
});

describe('stars and rounds', () => {
  it('finishing always earns a star; the gentle level is kinder', () => {
    expect(roundStars({ firstTry: 0, total: 5 }, 'gentle')).toBe(1);
    expect(roundStars({ firstTry: 2, total: 5 }, 'gentle')).toBe(2);
    expect(roundStars({ firstTry: 4, total: 5 }, 'gentle')).toBe(3);
    expect(roundStars({ firstTry: 4, total: 5 }, 'normal')).toBe(2);
    expect(roundStars({ firstTry: 10, total: 10 }, 'hard')).toBe(3);
    expect(roundStars({ firstTry: 5, total: 10 }, 'hard')).toBe(1);
  });

  it('younger children get shorter rounds', () => {
    expect(roundLength('3-5')).toBeLessThan(roundLength('6-8'));
    expect(roundLength('6-8')).toBeLessThan(roundLength('9-11'));
  });

  it('the clock only runs at the challenge level, never for the youngest, and only if allowed', () => {
    expect(isTimed({ age: '9-11', challenge: 'hard' }, true)).toBe(true);
    expect(isTimed({ age: '6-8', challenge: 'hard' }, true)).toBe(true);
    expect(isTimed({ age: '3-5', challenge: 'hard' }, true)).toBe(false);
    expect(isTimed({ age: '9-11', challenge: 'normal' }, true)).toBe(false);
    expect(isTimed({ age: '9-11', challenge: 'hard' }, false)).toBe(false);
  });
});
