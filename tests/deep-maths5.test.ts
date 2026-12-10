import { describe, expect, it } from 'vitest';
import icons from '@iconify-json/noto/icons.json';
import { UNITS_MATHS5 } from '../src/content/deep/maths-5';

const names = new Set(Object.keys((icons as { icons: Record<string, unknown> }).icons));
describe('maths-5', () => {
  it('has ten unique units', () => {
    expect(UNITS_MATHS5.length).toBe(10);
    expect(new Set(UNITS_MATHS5.map((u) => u.id)).size).toBe(10);
  });
  for (const u of UNITS_MATHS5) {
    it(`${u.id} is sound`, () => {
      expect(u.pages.length).toBeGreaterThanOrEqual(4);
      expect(u.pages.length).toBeLessThanOrEqual(6);
      expect(u.asks.length).toBeGreaterThanOrEqual(24);
      expect(names.has(u.pic), u.pic).toBe(true);
      const spread = [1, 2, 3, 4, 5].map((h) => u.asks.filter((a) => a.hard === h).length);
      expect(spread.every((n) => n >= 3), spread.join()).toBe(true);
      expect(u.pages.some((p) => p.diagram)).toBe(true);
      for (const p of u.pages) {
        if (p.pic) expect(names.has(p.pic), p.pic).toBe(true);
        expect(p.diagram?.svg.includes('<text') ?? false).toBe(false);
        const n = p.diagram?.parts.length ?? 4;
        expect(n).toBeGreaterThanOrEqual(4);
        expect(n).toBeLessThanOrEqual(8);
        for (const d of p.diagram?.parts ?? []) {
          expect(d.x).toBeGreaterThanOrEqual(0); expect(d.x).toBeLessThanOrEqual(400);
          expect(d.y).toBeGreaterThanOrEqual(0); expect(d.y).toBeLessThanOrEqual(300);
        }
      }
      for (const a of u.asks) {
        if (a.pic) expect(names.has(a.pic), a.pic).toBe(true);
        for (const l of ['af', 'en'] as const) {
          const all = [a.a[l], ...a.wrong.map((w) => w[l])];
          expect(new Set(all).size, a.q.en).toBe(4);
          expect(all.every((s) => s.trim().length > 0)).toBe(true);
          expect(a.q[l].trim().length).toBeGreaterThan(0);
          expect(a.why?.[l]?.trim().length ?? 0).toBeGreaterThan(0);
        }
      }
    });
  }
});
