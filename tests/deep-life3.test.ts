import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { UNITS_LIFE3 } from '../src/content/deep/life-3';

const icons = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8'));
const has = (n: string) => n in icons.icons || n in (icons.aliases ?? {});

describe('life skills units 21–30 (ages 6–8)', () => {
  it('has ten unique units', () => {
    expect(UNITS_LIFE3.length).toBe(10);
    expect(new Set(UNITS_LIFE3.map((u) => u.id)).size).toBe(10);
  });
  for (const u of UNITS_LIFE3) {
    it(u.id, () => {
      expect(u.ages).toEqual(['6-8']);
      expect(has(u.pic), u.pic).toBe(true);
      expect(u.pages.length).toBeGreaterThanOrEqual(2);
      expect(u.pages.length).toBeLessThanOrEqual(4);
      for (const p of u.pages) {
        expect(p.text.af.length).toBeGreaterThan(0);
        expect(p.text.en.length).toBeGreaterThan(0);
        if (p.pic) expect(has(p.pic), p.pic).toBe(true);
        for (const d of p.diagram ? [p.diagram] : []) {
          expect(d.parts.length).toBeGreaterThanOrEqual(3);
          expect(d.parts.length).toBeLessThanOrEqual(8);
          expect(d.svg).not.toMatch(/<text|<script|<image/);
          for (const q of d.parts) {
            expect(q.x).toBeGreaterThanOrEqual(0); expect(q.x).toBeLessThanOrEqual(400);
            expect(q.y).toBeGreaterThanOrEqual(0); expect(q.y).toBeLessThanOrEqual(300);
            expect(q.info.af && q.info.en && q.name.af && q.name.en).toBeTruthy();
          }
        }
      }
      expect(u.asks.length).toBeGreaterThanOrEqual(18);
      const spread = [1, 2, 3, 4, 5].map((h) => u.asks.filter((a) => a.hard === h).length);
      expect(spread.every((n) => n >= 1)).toBe(true);
      for (const a of u.asks) {
        if (a.pic) expect(has(a.pic), a.pic).toBe(true);
        for (const l of ['af', 'en'] as const) {
          const all = [a.a[l], ...a.wrong.map((w) => w[l])];
          expect(a.q[l].length, a.q[l]).toBeGreaterThan(0);
          expect(a.why![l].length).toBeGreaterThan(0);
          expect(all.every((s) => s.length > 0)).toBe(true);
          expect(new Set(all).size, a.q[l]).toBe(4);
          expect(all.every((s) => s.split(' ').length <= 8), a.q[l]).toBe(true);
        }
      }
    });
  }
});
