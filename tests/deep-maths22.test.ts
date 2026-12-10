import { describe, expect, it } from 'vitest';
import icons from '@iconify-json/noto/icons.json';
import { UNITS_MATHS22 } from '../src/content/deep/maths-22';

const names = new Set(Object.keys((icons as { icons: Record<string, unknown> }).icons));
describe('maths-22', () => {
  it('has ten unique units for 6-8', () => {
    expect(UNITS_MATHS22.length).toBe(10);
    expect(new Set(UNITS_MATHS22.map((u) => u.id)).size).toBe(10);
  });
  for (const u of UNITS_MATHS22) {
    it(`${u.id} is sound`, () => {
      expect(u.ages).toEqual(['6-8']);
      expect(u.pages.length).toBeGreaterThanOrEqual(3);
      expect(u.pages.length).toBeLessThanOrEqual(5);
      expect(u.asks.length).toBeGreaterThanOrEqual(18);
      expect(names.has(u.pic), u.pic).toBe(true);
      expect(u.pages.some((p) => p.diagram)).toBe(true);
      for (const p of u.pages) {
        if (p.pic) expect(names.has(p.pic), p.pic).toBe(true);
        expect(p.diagram?.svg.includes('<text') ?? false).toBe(false);
        const n = p.diagram?.parts.length ?? 3;
        expect(n).toBeGreaterThanOrEqual(3);
        expect(n).toBeLessThanOrEqual(8);
        for (const d of p.diagram?.parts ?? []) {
          expect(d.x).toBeGreaterThanOrEqual(0); expect(d.x).toBeLessThanOrEqual(400);
          expect(d.y).toBeGreaterThanOrEqual(0); expect(d.y).toBeLessThanOrEqual(300);
        }
      }
      for (const a of u.asks) {
        if (a.pic) expect(names.has(a.pic), a.pic).toBe(true);
        expect(a.wrong.length).toBe(3);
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
