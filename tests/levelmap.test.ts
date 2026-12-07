import { describe, expect, it } from 'vitest';
import { CHALLENGES, LEVELS, OPEN_AFTER, SETTING_STEP, climb, difficulty, levelClock, passLevel, pickTier, reachedIn, settingsOpen, tierAt, newGameLevels, type TierBands } from '../src/levels';
import { awardMilestone, type Collection } from '../src/content/stickers';

const BANDS: TierBands = { '3-5': [1, 4], '6-8': [2, 8], '9-11': [4, 14] };

describe('difficulty of a level', () => {
  it('rises a very little with each level', () => {
    for (const c of CHALLENGES) for (let l = 1; l < LEVELS; l++) {
      const step = difficulty(c, l + 1) / difficulty(c, l) - 1;
      expect(step).toBeGreaterThan(0);
      expect(step).toBeLessThan(0.005);
    }
  });
  it('a new setting is 20 to 30 percent harder than the one before', () => {
    expect(SETTING_STEP).toBeGreaterThanOrEqual(0.2);
    expect(SETTING_STEP).toBeLessThanOrEqual(0.3);
    for (let i = 1; i < CHALLENGES.length; i++) {
      for (const l of [1, 50, 100]) {
        const r = difficulty(CHALLENGES[i], l) / difficulty(CHALLENGES[i - 1], l) - 1;
        expect(r).toBeCloseTo(SETTING_STEP, 6);
      }
    }
  });
  it('the climb runs from 0 to 1, and the tier follows it inside the band', () => {
    expect(climb('gentle', 1)).toBeCloseTo(0, 9);
    expect(climb('extreme', LEVELS)).toBeCloseTo(1, 9);
    for (const age of ['3-5', '6-8', '9-11'] as const) {
      const [lo, hi] = BANDS[age];
      expect(tierAt(BANDS, age, 'gentle', 1)).toBeCloseTo(lo, 9);
      expect(tierAt(BANDS, age, 'extreme', LEVELS)).toBeCloseTo(hi, 9);
      let last = 0;
      for (const c of CHALLENGES) for (let l = 1; l <= LEVELS; l++) {
        const t = tierAt(BANDS, age, c, l);
        expect(t).toBeGreaterThanOrEqual(last);
        last = t;
      }
    }
  });
  it('mixes whole steps to make a fraction, and the clock shortens a little', () => {
    let up = 0;
    for (let i = 0; i < 1000; i++) up += pickTier(2.3, () => i / 1000) === 3 ? 1 : 0;
    expect(up).toBe(300);
    expect(pickTier(5.9, () => 0.99, 5)).toBe(5);
    expect(levelClock(1)).toBe(1);
    expect(levelClock(LEVELS)).toBeCloseTo(0.85, 9);
  });
});

describe('the map of levels', () => {
  it('two stars pass a level and open the next; one star does not', () => {
    const a = passLevel(undefined, 'gentle', 1, 1);
    expect(reachedIn(a.levels, 'gentle')).toBe(1);
    const b = passLevel(undefined, 'gentle', 1, 2);
    expect(reachedIn(b.levels, 'gentle')).toBe(2);
    expect(b.firstTime).toBe(true);
  });
  it('a level that is not open yet cannot be passed, and a replay changes nothing', () => {
    const l = passLevel(undefined, 'gentle', 1, 3).levels;
    expect(reachedIn(passLevel(l, 'gentle', 5, 3).levels, 'gentle')).toBe(2);
    const again = passLevel(l, 'gentle', 1, 3);
    expect(reachedIn(again.levels, 'gentle')).toBe(2);
    expect(again.firstTime).toBe(false);
    expect(again.milestone).toBeUndefined();
  });
  it('a sticker comes at every tenth level, once', () => {
    let l = newGameLevels();
    const got: number[] = [];
    for (let n = 1; n <= 30; n++) {
      const r = passLevel(l, 'gentle', n, 2);
      l = r.levels;
      if (r.milestone) got.push(r.milestone);
    }
    expect(got).toEqual([10, 20, 30]);
    expect(passLevel(l, 'gentle', 10, 3).milestone).toBeUndefined();
  });
  it('the next setting opens when level 50 is passed, not before', () => {
    let l = newGameLevels();
    for (let n = 1; n <= OPEN_AFTER - 1; n++) l = passLevel(l, 'gentle', n, 3).levels;
    expect(settingsOpen(l)).toBe(1);
    const r = passLevel(l, 'gentle', OPEN_AFTER, 2);
    expect(r.opened).toBe('normal');
    expect(settingsOpen(r.levels)).toBe(2);
    // each setting has its own map
    expect(reachedIn(r.levels, 'normal')).toBe(1);
  });
  it('the map can be finished', () => {
    let l = newGameLevels();
    for (let n = 1; n <= LEVELS; n++) l = passLevel(l, 'gentle', n, 2).levels;
    expect(reachedIn(l, 'gentle')).toBe(LEVELS + 1);
  });
});

describe('stickers of the map', () => {
  it('one for each tenth level of each setting, never twice', () => {
    const col: Collection = {};
    const a = awardMilestone(col, 'sums', 'gentle', 10, '6-8', 'girl');
    expect(a).not.toBeNull();
    expect(awardMilestone(col, 'sums', 'gentle', 10, '6-8', 'girl')).toBeNull();
    expect(awardMilestone(col, 'sums', 'normal', 10, '6-8', 'girl')).not.toBeNull();
    const all = new Set<string>();
    for (const c of CHALLENGES) for (let n = 10; n <= 100; n += 10) {
      const s = awardMilestone(col, 'sums', c, n, '6-8', 'boy');
      if (s) all.add(`${s.sticker.theme}${s.sticker.v}`);
    }
    expect(col.sums.length).toBe(CHALLENGES.length * 10);
  });
});
