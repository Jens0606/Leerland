import { describe, expect, it } from 'vitest';
import { addTime, dayOf, grant, lastDays, mendPlayTime, newPlayTime, secondsLeft, shouldWarn, timeIsUp, warned } from '../src/playtime';

const at = (y: number, mo: number, d: number, h = 12, mi = 0) => new Date(y, mo - 1, d, h, mi).getTime();

describe('play time across midnight and odd clocks', () => {
  it('a new day starts with the whole allowance, and the warning and bonuses of yesterday are gone', () => {
    let t = newPlayTime();
    const evening = at(2026, 12, 17, 23, 55);
    t = addTime(t, 30 * 60, evening);
    expect(timeIsUp(t, 30, evening)).toBe(true);
    t = grant(t, 15, evening, 30);
    t = warned(t, evening);
    const morning = at(2026, 12, 18, 0, 5);
    expect(secondsLeft(t, 30, morning)).toBe(30 * 60);
    expect(shouldWarn(t, 30, at(2026, 12, 18, 12))).toBe(false);
    expect(dayOf(morning)).toBe('2026-12-18');
  });

  it('time played just before and after midnight is counted on the day it was played', () => {
    let t = newPlayTime();
    t = addTime(t, 10, at(2026, 12, 17, 23, 59));
    t = addTime(t, 20, at(2026, 12, 18, 0, 1));
    expect(t.days).toEqual({ '2026-12-17': 10, '2026-12-18': 20 });
  });

  it('putting the clock back does not erase what was played, and adds nothing', () => {
    let t = newPlayTime();
    t = addTime(t, 600, at(2026, 12, 18));
    expect(addTime(t, -50, at(2026, 12, 17))).toBe(t);
    expect(addTime(t, Number.NaN, at(2026, 12, 18))).toBe(t);
    expect(secondsLeft(t, 30, at(2026, 12, 18, 13))).toBe(30 * 60 - 600);
  });

  it('a clock that jumps a year ahead keeps only five weeks of history', () => {
    let t = newPlayTime();
    for (let d = 1; d <= 28; d++) t = addTime(t, 60, at(2026, 11, d));
    t = addTime(t, 60, at(2027, 12, 1));
    expect(Object.keys(t.days).length).toBeLessThanOrEqual(35);
    expect(lastDays(t, at(2027, 12, 1), 7)).toHaveLength(7);
  });

  it('damaged stored time is mended, never thrown', () => {
    for (const g of ['x', 5, null, [], { days: 'no' }, { days: { '2026-01-01': 'x', bad: 5, '2026-01-02': -4, '2026-01-03': 90.4 }, bonus: 'a' }]) {
      const t = mendPlayTime(g as never);
      expect(typeof t.days).toBe('object');
      for (const s of Object.values(t.days)) expect(Number.isFinite(s) && s > 0).toBe(true);
    }
    expect(mendPlayTime({ days: { '2026-01-03': 90.4 } }).days).toEqual({ '2026-01-03': 90 });
  });
});
