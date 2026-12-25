import { describe, expect, it } from 'vitest';
import { CHALLENGES, HARD_LEVELS, LEVELS, OPEN_AFTER, levelsIn, SETTING_STEP, climb, difficulty, levelClock, passLevel, pickTier, reachedIn, settingsOpen, tierAt, newGameLevels, bandRange, GRADE_BANDS, type TierBands } from '../src/levels';
import { awardMilestone, type Collection } from '../src/content/stickers';

const BANDS: TierBands = { '3-5': [1, 4], '6-8': [2, 8], '9-11': [4, 14] };

describe('difficulty of a level', () => {
  it('rises a very little with each level (a quarter of a percent), also from one tier to the next', () => {
    for (const c of CHALLENGES) for (let l = 1; l < LEVELS; l++) {
      expect(difficulty(c, l + 1) / difficulty(c, l) - 1).toBeCloseTo(0.0025, 9);
    }
    // the first level of Medium is a bit harder than the last of Easy, and so on up
    expect(difficulty('normal', 1)).toBeGreaterThan(difficulty('gentle', LEVELS));
    expect(difficulty('normal', 1) / difficulty('gentle', LEVELS) - 1).toBeCloseTo(0.0025, 9);
    expect(difficulty('hard', 1)).toBeGreaterThan(difficulty('normal', LEVELS));
  });
  it('a new tier is 20 to 30 percent harder than the one before at the same level', () => {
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
    expect(climb('hard', LEVELS)).toBeCloseTo(1, 9);
    // Easy is the lower third of the climb, Medium the middle third, Hard the top third
    expect(climb('gentle', LEVELS)).toBeLessThan(1 / 3);
    expect(climb('normal', 1)).toBeGreaterThan(climb('gentle', LEVELS));
    expect(climb('normal', 1)).toBeLessThan(0.34);
    expect(climb('normal', LEVELS)).toBeLessThan(2 / 3);
    expect(climb('hard', 1)).toBeGreaterThan(climb('normal', LEVELS));
    expect(climb('hard', 1)).toBeLessThan(0.67);
    for (const age of GRADE_BANDS) {
      const [lo, hi] = bandRange(BANDS, age);
      expect(tierAt(BANDS, age, 'gentle', 1)).toBeCloseTo(lo, 9);
      expect(tierAt(BANDS, age, 'hard', LEVELS)).toBeCloseTo(hi, 9);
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

describe('the extra levels of Hard', () => {
  it('Easy and Medium have 100 levels, Hard has 300', () => {
    expect(CHALLENGES.map(levelsIn)).toEqual([100, 100, 300]);
  });
  it('levels 101 to 300 are exactly as hard as level 100', () => {
    for (const l of [101, 150, 299, HARD_LEVELS]) {
      expect(difficulty('hard', l)).toBe(difficulty('hard', LEVELS));
      expect(levelClock(l)).toBe(levelClock(LEVELS));
      for (const age of GRADE_BANDS) expect(tierAt(BANDS, age, 'hard', l)).toBe(tierAt(BANDS, age, 'hard', LEVELS));
    }
  });
  it('are passed one by one, with a sticker at every tenth', () => {
    let l = { setting: 'hard' as const, reached: { gentle: 101, normal: 101, hard: 101 } } as ReturnType<typeof newGameLevels>;
    const got: number[] = [];
    for (let n = 101; n <= HARD_LEVELS; n++) {
      const r = passLevel(l, 'hard', n, 2);
      l = r.levels;
      if (r.milestone) got.push(r.milestone);
    }
    expect(reachedIn(l, 'hard')).toBe(HARD_LEVELS + 1);
    expect(got).toHaveLength(20);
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
    const a = awardMilestone(col, 'sums', 'gentle', 10, '2-3', 'girl');
    expect(a).not.toBeNull();
    expect(awardMilestone(col, 'sums', 'gentle', 10, '2-3', 'girl')).toBeNull();
    expect(awardMilestone(col, 'sums', 'normal', 10, '2-3', 'girl')).not.toBeNull();
    const all = new Set<string>();
    for (const c of CHALLENGES) for (let n = 10; n <= 100; n += 10) {
      const s = awardMilestone(col, 'sums', c, n, '2-3', 'boy');
      if (s) all.add(`${s.sticker.theme}${s.sticker.v}`);
    }
    expect(col.sums.length).toBe(CHALLENGES.length * 10);
  });
});
