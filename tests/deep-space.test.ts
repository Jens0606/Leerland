import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { UNITS_SPACE1 } from '../src/content/deep/space-1';
import { UNITS_SPACE2 } from '../src/content/deep/space-2';

const icons = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')).icons as Record<string, unknown>;
const units = [...UNITS_SPACE1, ...UNITS_SPACE2];

describe('deep space units', () => {
  it('has 13 units with unique ids', () => {
    expect(units).toHaveLength(13);
    expect(new Set(units.map((u) => u.id)).size).toBe(13);
  });
  for (const u of units) {
    it(u.id, () => {
      expect(icons[u.pic]).toBeTruthy();
      expect(u.pages.length).toBeGreaterThanOrEqual(4);
      expect(u.pages.length).toBeLessThanOrEqual(6);
      expect(u.asks.length).toBeGreaterThanOrEqual(u.ages.includes('9-11') ? 24 : 14);
      const spread = [0, 0, 0, 0, 0, 0];
      for (const a of u.asks) spread[a.hard]++;
      expect(spread.slice(1)).toEqual([4, 6, 6, 5, 3]);
      for (const p of u.pages) {
        if (p.pic) expect(icons[p.pic]).toBeTruthy();
        expect(p.title.af && p.title.en && p.text.af && p.text.en).toBeTruthy();
        if (p.diagram) {
          expect(p.diagram.parts.length).toBeGreaterThanOrEqual(4);
          expect(p.diagram.parts.length).toBeLessThanOrEqual(8);
          expect(p.diagram.svg).not.toMatch(/<text|<script|<image/);
          for (const q of p.diagram.parts) {
            expect(q.x).toBeGreaterThanOrEqual(0);
            expect(q.x).toBeLessThanOrEqual(400);
            expect(q.y).toBeGreaterThanOrEqual(0);
            expect(q.y).toBeLessThanOrEqual(300);
          }
        }
      }
      for (const a of u.asks) {
        if (a.pic) expect(icons[a.pic]).toBeTruthy();
        expect(a.wrong).toHaveLength(3);
        expect(a.why?.af && a.why?.en).toBeTruthy();
        for (const l of ['af', 'en'] as const) {
          const all = [a.a[l], ...a.wrong.map((w) => w[l])].map((s) => s.trim().toLowerCase());
          expect(all.every(Boolean)).toBe(true);
          expect(new Set(all).size).toBe(4);
        }
      }
    });
  }
});
