import { describe, expect, it } from 'vitest';
import icons from '@iconify-json/noto/icons.json';
import { UNITS_LIFE1 } from '../src/content/deep/life-1';

const has = (n: string) => n in (icons as { icons: Record<string, unknown> }).icons;
describe('life-1 (ages 6-8)', () => {
  it('has 10 units with unique ids', () => {
    expect(UNITS_LIFE1.length).toBe(10);
    expect(new Set(UNITS_LIFE1.map((u) => u.id)).size).toBe(10);
  });
  for (const u of UNITS_LIFE1) {
    it(`${u.id} is complete`, () => {
      expect(u.ages).toEqual(['6-8']);
      expect(u.pages.length).toBeGreaterThanOrEqual(3);
      expect(u.pages.length).toBeLessThanOrEqual(4);
      expect(u.asks.length).toBeGreaterThanOrEqual(18);
      expect([1, 2, 3, 4, 5].map((k) => u.asks.filter((a) => a.hard === k).length)).toEqual([4, 5, 5, 3, 1]);
      expect(has(u.pic)).toBe(true);
      for (const p of u.pages) {
        if (p.pic) expect(has(p.pic), p.pic).toBe(true);
        for (const l of ['af', 'en'] as const) expect(p.text[l].split(/\s+/).length, p.title.en).toBeLessThanOrEqual(50);
        for (const part of p.diagram?.parts ?? []) {
          expect(part.x).toBeGreaterThanOrEqual(0); expect(part.x).toBeLessThanOrEqual(400);
          expect(part.y).toBeGreaterThanOrEqual(0); expect(part.y).toBeLessThanOrEqual(300);
        }
      }
      for (const a of u.asks) {
        if (a.pic) expect(has(a.pic), a.pic).toBe(true);
        for (const l of ['af', 'en'] as const) {
          const all = [a.a[l], ...a.wrong.map((w) => w[l])];
          expect(new Set(all).size, a.q.en).toBe(4);
          expect(all.every((s) => s && s.trim().length > 0), a.q.en).toBe(true);
          expect(a.q[l]).toBeTruthy();
        }
      }
    });
  }
});
