import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { UNITS_TECH3 } from '../src/content/deep/tech-3';

const icons = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')).icons as Record<string, unknown>;
const words = (s: string) => s.trim().split(/\s+/).length;

describe('tech-3 units', () => {
  it('has 11 units with unique ids', () => {
    expect(UNITS_TECH3.length).toBe(11);
    expect(new Set(UNITS_TECH3.map((u) => u.id)).size).toBe(11);
  });
  for (const u of UNITS_TECH3) {
    it(`${u.id} is sound`, () => {
      expect(u.pages.length).toBeGreaterThanOrEqual(4);
      expect(u.pages.length).toBeLessThanOrEqual(6);
      expect(u.asks.length).toBeGreaterThanOrEqual(24);
      expect(icons[u.pic], u.pic).toBeTruthy();
      const spread = [1, 2, 3, 4, 5].map((h) => u.asks.filter((a) => a.hard === h).length);
      expect(spread, u.id).toEqual([4, 6, 6, 5, 3]);
      for (const p of u.pages) {
        if (p.pic) expect(icons[p.pic], p.pic).toBeTruthy();
        for (const l of ['af', 'en'] as const) {
          const n = words(p.text[l]);
          expect(n, `${u.id} ${p.title.en} ${l} ${n}`).toBeGreaterThanOrEqual(40);
          expect(n, `${u.id} ${p.title.en} ${l} ${n}`).toBeLessThanOrEqual(105);
        }
        if (p.diagram) {
          expect(p.diagram.parts.length).toBeGreaterThanOrEqual(4);
          expect(p.diagram.parts.length).toBeLessThanOrEqual(8);
          expect(p.diagram.svg).not.toMatch(/<text|<script|<image/);
          for (const d of p.diagram.parts) {
            expect(d.x).toBeGreaterThanOrEqual(0); expect(d.x).toBeLessThanOrEqual(400);
            expect(d.y).toBeGreaterThanOrEqual(0); expect(d.y).toBeLessThanOrEqual(300);
          }
        }
      }
      for (const a of u.asks) {
        if (a.pic) expect(icons[a.pic], a.pic).toBeTruthy();
        for (const l of ['af', 'en'] as const) {
          const all = [a.a[l], ...a.wrong.map((w) => w[l])];
          expect(new Set(all).size, a.q.en).toBe(4);
          expect(all.every((s) => s.trim().length > 0)).toBe(true);
          expect(a.why?.[l]?.length ?? 0).toBeGreaterThan(3);
        }
      }
    });
  }
});
