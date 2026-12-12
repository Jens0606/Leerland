import { describe, expect, it } from 'vitest';
import { darkness, lightAt, sunAt, vnoise } from '../src/zoo/gfx';
import { outsideKind } from '../src/zoo/gfx-ground';

describe('zoo graphics: the light and the ground', () => {
  it('shadows are short at noon, long and slanted the other way in the morning and the evening, faint at night', () => {
    const noon = { ...sunAt(12 * 60 + 45) };
    const am = { ...sunAt(8 * 60) };
    const pm = { ...sunAt(18 * 60) };
    expect(Math.abs(noon.kx)).toBeLessThan(0.1);
    expect(am.kx).toBeGreaterThan(0.4);
    expect(pm.kx).toBeLessThan(-0.4);
    expect(am.len).toBeGreaterThan(noon.len);
    expect(sunAt(2 * 60).alpha).toBeLessThan(noon.alpha / 2);
  });
  it('the light is white by day and dark blue at night, with a warm dusk in between', () => {
    for (const c of lightAt(12 * 60)) expect(c).toBeGreaterThan(250);
    const night = lightAt(0);
    expect(night[2]).toBeGreaterThan(night[0]);
    const dusk = lightAt(18.6 * 60);
    expect(dusk[0]).toBeGreaterThan(dusk[2]);
    expect(darkness(12 * 60)).toBe(0);
    expect(darkness(0)).toBeGreaterThan(0.8);
    // the whole day runs through without a jump
    let last = lightAt(0);
    for (let m = 1; m <= 1440; m++) {
      const c = lightAt(m);
      expect(Math.abs(c[0] - last[0])).toBeLessThan(12);
      last = c;
    }
  });
  it('noise is smooth and stays between 0 and 1', () => {
    let last = vnoise(0, 0);
    for (let i = 1; i < 400; i++) {
      const v = vnoise(i * 0.05, i * 0.03);
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThanOrEqual(1);
      expect(Math.abs(v - last)).toBeLessThan(0.2);
      last = v;
    }
  });
  it('outside the fence is mostly meadow, with a pond now and then', () => {
    let meadow = 0;
    let water = 0;
    for (let y = -60; y < 60; y++) for (let x = -60; x < 60; x++) {
      const k = outsideKind(x, y);
      if (k === 'meadow') meadow++;
      else if (k.startsWith('water')) water++;
    }
    expect(meadow).toBeGreaterThan(9000);
    expect(water).toBeGreaterThan(50);
    expect(outsideKind(3, 4)).toBe(outsideKind(3, 4));
  });
});
