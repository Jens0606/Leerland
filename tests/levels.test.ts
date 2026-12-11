import { describe, expect, it } from 'vitest';
import { GRADE_BANDS, CHALLENGES, bandRange, normGrade, isTimed, nextTier, roundLength, roundStars, tierRange, type TierBands } from '../src/levels';

const BANDS: TierBands = { '3-5': [1, 3], '6-8': [2, 6], '9-11': [5, 12] };

describe('steps of difficulty', () => {
  it('start inside the range of the grade band, higher with more challenge', () => {
    for (const age of GRADE_BANDS) {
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
    const range = tierRange(BANDS, { age: '4-5', challenge: 'hard' });
    const perfect = { firstTry: 10, total: 10 };
    expect(nextTier(6, perfect, range, 'hard')).toBe(7);
    expect(nextTier(6, perfect, range, 'normal')).toBe(6.75);
    expect(nextTier(6, perfect, range, 'gentle')).toBe(6.5);
  });

  it('stay about the same after a middling round and come down after a hard one', () => {
    const range = tierRange(BANDS, { age: '4-5', challenge: 'normal' });
    expect(nextTier(7, { firstTry: 5, total: 7 }, range, 'normal')).toBe(7.25);
    expect(nextTier(7, { firstTry: 4, total: 7 }, range, 'normal')).toBe(7);
    expect(nextTier(7, { firstTry: 2, total: 7 }, range, 'normal')).toBe(6.25);
    expect(nextTier(7, { firstTry: 2, total: 7 }, range, 'gentle')).toBe(6);
  });

  it('never leave the range of the grade band', () => {
    const range = tierRange(BANDS, { age: '1', challenge: 'hard' });
    expect(nextTier(4, { firstTry: 5, total: 5 }, range, 'hard')).toBe(4);
    expect(nextTier(2, { firstTry: 0, total: 5 }, range, 'gentle')).toBe(2);
  });

  it('a child at the gentle level needs two good rounds for one step', () => {
    const range = tierRange(BANDS, { age: '2-3', challenge: 'gentle' });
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
    expect(roundLength('1')).toBeLessThan(roundLength('2-3'));
    expect(roundLength('2-3')).toBeLessThan(roundLength('4-5'));
  });

  it('the clock only runs at the challenge level, never for the youngest, and only if allowed', () => {
    expect(isTimed({ age: '4-5', challenge: 'hard' }, true)).toBe(true);
    expect(isTimed({ age: '2-3', challenge: 'hard' }, true)).toBe(true);
    expect(isTimed({ age: '1', challenge: 'hard' }, true)).toBe(false);
    expect(isTimed({ age: '4-5', challenge: 'normal' }, true)).toBe(false);
    expect(isTimed({ age: '4-5', challenge: 'hard' }, false)).toBe(false);
  });
});

describe('grade bands', () => {
  it('are four: Grade 1 stands alone, then Grades 2-3, 4-5 and 6-7', () => {
    expect(GRADE_BANDS).toEqual(['1', '2-3', '4-5', '6-7']);
  });

  it('take their steps from the halves of the old age bands (the mapping of GRADE_TIERS)', () => {
    // '6-8' is [2, 6] (middle 4), '9-11' is [5, 12] (middle 8.5, rounded outwards)
    expect(bandRange(BANDS, '1')).toEqual([2, 4]);
    expect(bandRange(BANDS, '2-3')).toEqual([4, 6]);
    expect(bandRange(BANDS, '4-5')).toEqual([5, 9]);
    expect(bandRange(BANDS, '6-7')).toEqual([8, 12]);
    // together the halves cover the whole old range, in order, and a half is never empty
    for (const bands of [BANDS, { '3-5': [1, 1], '6-8': [1, 1], '9-11': [1, 1] } as TierBands, { '3-5': [1, 2], '6-8': [1, 5], '9-11': [3, 7] } as TierBands]) {
      expect(bandRange(bands, '1')[0]).toBe(bands['6-8'][0]);
      expect(bandRange(bands, '2-3')[1]).toBe(bands['6-8'][1]);
      expect(bandRange(bands, '4-5')[0]).toBe(bands['9-11'][0]);
      expect(bandRange(bands, '6-7')[1]).toBe(bands['9-11'][1]);
      for (const g of GRADE_BANDS) expect(bandRange(bands, g)[0]).toBeLessThanOrEqual(bandRange(bands, g)[1]);
    }
  });

  it('read old saves: the three age bands become Grade 1, Grades 2-3 and Grades 4-5', () => {
    expect(normGrade('3-5')).toBe('1');
    expect(normGrade('6-8')).toBe('2-3');
    expect(normGrade('9-11')).toBe('4-5');
    for (const g of GRADE_BANDS) expect(normGrade(g)).toBe(g);
    expect(normGrade(undefined)).toBe('2-3');
  });

  it('round lengths: 5, 7, 10, 10', () => {
    expect(GRADE_BANDS.map(roundLength)).toEqual([5, 7, 10, 10]);
  });
});
