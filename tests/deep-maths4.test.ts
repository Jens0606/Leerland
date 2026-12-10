import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { UNITS_MATHS4 } from '../src/content/deep/maths-4';

const icons = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')).icons as Record<string, unknown>;

describe('maths-4 content', () => {
  it('has the ten units 31-40', () => {
    expect(UNITS_MATHS4.length).toBe(10);
  });
  for (const u of UNITS_MATHS4) {
    it(`${u.id} is well formed`, () => {
      expect(u.id.startsWith('maths-')).toBe(true);
      expect(icons[u.pic], `pic ${u.pic}`).toBeTruthy();
      expect(u.pages.length).toBeGreaterThanOrEqual(4);
      expect(u.pages.length).toBeLessThanOrEqual(6);
      expect(u.asks.length).toBeGreaterThanOrEqual(24);
      const spread = [1, 2, 3, 4, 5].map((h) => u.asks.filter((a) => a.hard === h).length);
      expect(spread, u.id).toEqual([4, 6, 6, 5, 3]);
      for (const p of u.pages) {
        for (const l of ['af', 'en'] as const) {
          expect(p.title[l].length).toBeGreaterThan(0);
          const words = p.text[l].split(/\s+/).length;
          expect(words, `${u.id} page ${p.title.en} ${l} words`).toBeGreaterThanOrEqual(40);
          expect(words, `${u.id} page ${p.title.en} ${l} words`).toBeLessThanOrEqual(100);
        }
        if (p.pic) expect(icons[p.pic], `pic ${p.pic}`).toBeTruthy();
        if (p.diagram) {
          expect(p.diagram.svg.includes('<text')).toBe(false);
          expect(p.diagram.parts.length).toBeGreaterThanOrEqual(4);
          expect(p.diagram.parts.length).toBeLessThanOrEqual(8);
          for (const d of p.diagram.parts) {
            expect(d.x).toBeGreaterThanOrEqual(0);
            expect(d.x).toBeLessThanOrEqual(400);
            expect(d.y).toBeGreaterThanOrEqual(0);
            expect(d.y).toBeLessThanOrEqual(300);
            expect(d.name.af && d.name.en && d.info.af && d.info.en).toBeTruthy();
          }
        }
      }
      expect(u.pages.some((p) => p.diagram)).toBe(true);
      for (const a of u.asks) {
        if (a.pic) expect(icons[a.pic], `pic ${a.pic}`).toBeTruthy();
        for (const l of ['af', 'en'] as const) {
          const all = [a.a[l], ...a.wrong.map((w) => w[l])];
          expect(a.q[l].trim().length, a.q.en).toBeGreaterThan(0);
          expect(a.wrong.length).toBe(3);
          expect(new Set(all).size, `${u.id}: ${a.q.en}`).toBe(4);
          for (const x of all) expect(x.trim().length).toBeGreaterThan(0);
          expect(a.why?.[l]?.length ?? 0).toBeGreaterThan(0);
        }
      }
    });
  }
  it('has unique ids and questions', () => {
    expect(new Set(UNITS_MATHS4.map((u) => u.id)).size).toBe(10);
    for (const u of UNITS_MATHS4) expect(new Set(u.asks.map((a) => a.q.en)).size, u.id).toBe(u.asks.length);
  });
});
