import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { UNITS_LIFE2 } from '../src/content/deep/life-2';

const icons = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8'));
const has = (n: string) => n in icons.icons || n in (icons.aliases ?? {});

describe('life-2 units', () => {
  it('has ten unique ids', () => {
    expect(UNITS_LIFE2.length).toBe(10);
    expect(new Set(UNITS_LIFE2.map((u) => u.id)).size).toBe(10);
  });
  for (const u of UNITS_LIFE2) {
    it(u.id, () => {
      expect(u.ages).toEqual(['6-8']);
      expect(has(u.pic), u.pic).toBe(true);
      expect(u.pages.length).toBeGreaterThanOrEqual(2);
      expect(u.pages.length).toBeLessThanOrEqual(4);
      for (const p of u.pages) {
        expect(p.title.af && p.title.en && p.text.af && p.text.en).toBeTruthy();
        if (p.pic) expect(has(p.pic), p.pic).toBe(true);
        if (p.diagram) {
          expect(p.diagram.parts.length).toBeGreaterThanOrEqual(3);
          expect(p.diagram.svg).not.toMatch(/<text|<script|<image/);
          for (const d of p.diagram.parts) { expect(d.x).toBeGreaterThanOrEqual(0); expect(d.x).toBeLessThanOrEqual(400); expect(d.y).toBeGreaterThanOrEqual(0); expect(d.y).toBeLessThanOrEqual(300); }
        }
      }
      expect(u.asks.length).toBeGreaterThanOrEqual(18);
      const spread = [1, 2, 3, 4, 5].map((h) => u.asks.filter((a) => a.hard === h).length);
      expect(spread).toEqual([4, 5, 5, 3, 1]);
      for (const a of u.asks) {
        if (a.pic) expect(has(a.pic), a.pic).toBe(true);
        expect(a.wrong.length).toBe(3);
        for (const l of ['af', 'en'] as const) {
          const all = [a.a[l], ...a.wrong.map((w) => w[l])];
          expect(all.every((s) => s && s.trim()), a.q.en).toBe(true);
          expect(new Set(all).size, a.q.en + ' ' + l).toBe(4);
          expect(a.q[l]).toBeTruthy();
          expect(a.why?.[l]).toBeTruthy();
        }
      }
    });
  }
});
