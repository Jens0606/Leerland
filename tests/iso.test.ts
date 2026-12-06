import { describe, expect, it } from 'vitest';
import { TH, TW, ZOOM_MAX, ZOOM_MIN, fit, fromIso, fromScreen, pan, tileAt, toIso, toScreen, visible, zoomAt } from '../src/farm/iso';

const size = { w: 1000, h: 600 };

describe('the angled view', () => {
  it('puts tiles on a diamond grid: x to the lower right, y to the lower left', () => {
    expect(toIso(0, 0)).toEqual({ x: 0, y: 0 });
    expect(toIso(1, 0)).toEqual({ x: TW / 2, y: TH / 2 });
    expect(toIso(0, 1)).toEqual({ x: -TW / 2, y: TH / 2 });
    expect(toIso(1, 1)).toEqual({ x: 0, y: TH });
  });
  it('turns a position into a pixel and back again, at any zoom and place', () => {
    for (const cam of [{ x: 0, y: 0, zoom: 1 }, { x: 123, y: -77, zoom: 0.5 }, { x: -400, y: 900, zoom: 2 }]) {
      for (const [x, y] of [[0, 0], [5.5, 3.25], [-12, 40], [100.1, -3]]) {
        const s = toScreen(cam, size, x, y);
        const back = fromScreen(cam, size, s.x, s.y);
        expect(back.x).toBeCloseTo(x, 6);
        expect(back.y).toBeCloseTo(y, 6);
      }
    }
    const f = fromIso(toIso(7, -3).x, toIso(7, -3).y);
    expect(f.x).toBeCloseTo(7);
    expect(f.y).toBeCloseTo(-3);
  });
  it('finds the whole tile under a pixel, also for tiles with negative numbers', () => {
    const cam = { x: 0, y: 0, zoom: 1 };
    const centre = toScreen(cam, size, 3.5, -2.5);
    expect(tileAt(cam, size, centre.x, centre.y)).toEqual({ x: 3, y: -3 });
    const c2 = toScreen(cam, size, -0.5, -0.5);
    expect(tileAt(cam, size, c2.x, c2.y)).toEqual({ x: -1, y: -1 });
  });
  it('knows which tiles are on the screen', () => {
    const cam = { x: 0, y: 0, zoom: 1 };
    const v = visible(cam, size, 0);
    for (const [x, y] of [[0, 0], [5, 5], [-5, -5]]) {
      expect(x >= v.x0 && x <= v.x1 && y >= v.y0 && y <= v.y1).toBe(true);
    }
    const far = visible({ ...cam, zoom: 0.5 }, size, 0);
    expect(far.x1 - far.x0).toBeGreaterThan(v.x1 - v.x0);
  });
  it('zooms around a finger without moving the ground under it, and within limits', () => {
    const cam = { x: 50, y: 20, zoom: 1 };
    const under = fromScreen(cam, size, 300, 200);
    const z = zoomAt(cam, size, 300, 200, 1.5);
    const after = fromScreen(z, size, 300, 200);
    expect(after.x).toBeCloseTo(under.x, 6);
    expect(after.y).toBeCloseTo(under.y, 6);
    expect(zoomAt(cam, size, 0, 0, 100).zoom).toBe(ZOOM_MAX);
    expect(zoomAt(cam, size, 0, 0, 0.001).zoom).toBe(ZOOM_MIN);
  });
  it('pans so that the picture follows the finger', () => {
    const cam = { x: 0, y: 0, zoom: 2 };
    const p = pan(cam, 100, 40);
    const a = toScreen(cam, size, 3, 3);
    const b = toScreen(p, size, 3, 3);
    expect(b.x - a.x).toBeCloseTo(100);
    expect(b.y - a.y).toBeCloseTo(40);
  });
  it('fits a block of land into the screen', () => {
    const cam = fit(size, 0, 0, 8, 8);
    for (const [x, y] of [[0, 0], [8, 0], [0, 8], [8, 8]]) {
      const s = toScreen(cam, size, x, y);
      expect(s.x).toBeGreaterThan(0);
      expect(s.x).toBeLessThan(size.w);
      expect(s.y).toBeGreaterThan(0);
      expect(s.y).toBeLessThan(size.h);
    }
  });
});
