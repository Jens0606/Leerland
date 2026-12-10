import { describe, expect, it } from 'vitest';
import { UNITS_SPACE3 } from '../src/content/deep/space-3';
import { UNITS_SPACE1 } from '../src/content/deep/space-1';
import icons from '@iconify-json/noto/icons.json';

const has = (n: string) => n in (icons as { icons: Record<string, unknown> }).icons;
describe('space-3', () => {
  it('has 7 units with unique ids', () => {
    expect(UNITS_SPACE3.length).toBe(7);
    expect(new Set(UNITS_SPACE3.map((u) => u.id)).size).toBe(7);
  });
  for (const u of UNITS_SPACE3) {
    it(`${u.id} is complete`, () => {
      expect(u.pages.length).toBeGreaterThanOrEqual(4);
      expect(u.pages.length).toBeLessThanOrEqual(6);
      expect(u.asks.length).toBeGreaterThanOrEqual(24);
      const h = [1, 2, 3, 4, 5].map((k) => u.asks.filter((a) => a.hard === k).length);
      expect(h).toEqual([4, 6, 6, 5, 3]);
      expect(has(u.pic)).toBe(true);
      for (const p of u.pages) {
        if (p.pic) expect(has(p.pic), p.pic).toBe(true);
        for (const l of ['af', 'en'] as const) expect(p.text[l].split(/\s+/).length, p.title.en).toBeLessThanOrEqual(110);
        for (const part of p.diagram?.parts ?? []) {
          expect(part.x).toBeGreaterThanOrEqual(0); expect(part.x).toBeLessThanOrEqual(400);
          expect(part.y).toBeGreaterThanOrEqual(0); expect(part.y).toBeLessThanOrEqual(300);
        }
        if (p.diagram) { expect(p.diagram.parts.length).toBeGreaterThanOrEqual(4); expect(p.diagram.parts.length).toBeLessThanOrEqual(8); }
      }
      for (const a of u.asks) {
        if (a.pic) expect(has(a.pic)).toBe(true);
        expect(a.wrong.length).toBe(3);
        for (const l of ['af', 'en'] as const) {
          const all = [a.a[l], ...a.wrong.map((w) => w[l])];
          expect(new Set(all).size, a.q.en).toBe(4);
          expect(all.every((s) => s.trim().length > 0)).toBe(true);
        }
      }
    });
  }
  it('does not repeat existing space ids', () => {
    const old = new Set(UNITS_SPACE1.map((u) => u.id));
    for (const u of UNITS_SPACE3) expect(old.has(u.id)).toBe(false);
  });
});
