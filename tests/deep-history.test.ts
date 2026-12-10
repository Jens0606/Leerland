import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { UNITS_HISTORY1 } from '../src/content/deep/history-1';
import { UNITS_HISTORY2 } from '../src/content/deep/history-2';
const icons = new Set(Object.keys(JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')).icons));
const units = [...UNITS_HISTORY1, ...UNITS_HISTORY2];
describe('history units', () => {
  it('ids unique', () => {
    expect(new Set(units.map((u) => u.id)).size).toBe(units.length);
  });
  for (const u of units) {
    it(u.id, () => {
      expect(u.pages.length).toBeGreaterThanOrEqual(4);
      expect(u.pages.length).toBeLessThanOrEqual(6);
      const min = u.ages.includes('9-11') ? 24 : 14;
      expect(u.asks.length).toBeGreaterThanOrEqual(min);
      const spread = [1, 2, 3, 4, 5].map((h) => u.asks.filter((a) => a.hard === h).length);
      expect(spread, 'spread').toEqual([4, 6, 6, 5, 3]);
      expect(icons.has(u.pic), u.pic).toBe(true);
      for (const p of u.pages) {
        if (p.pic) expect(icons.has(p.pic), p.pic).toBe(true);
        expect(p.title.af && p.title.en && p.text.af && p.text.en).toBeTruthy();
        if (p.diagram) {
          expect(p.diagram.parts.length).toBeGreaterThanOrEqual(4);
          expect(p.diagram.parts.length).toBeLessThanOrEqual(8);
          expect(p.diagram.svg).not.toMatch(/<text|<script|<image/);
          for (const d of p.diagram.parts) {
            expect(d.x >= 0 && d.x <= 400 && d.y >= 0 && d.y <= 300).toBe(true);
            expect(d.name.af && d.name.en && d.info.af && d.info.en).toBeTruthy();
          }
        }
      }
      for (const a of u.asks) {
        if (a.pic) expect(icons.has(a.pic), a.pic).toBe(true);
        expect(a.wrong.length).toBe(3);
        for (const l of ['af', 'en'] as const) {
          const all = [a.a[l], ...a.wrong.map((w) => w[l])];
          expect(all.every((s) => s.trim().length > 0), a.q.en).toBe(true);
          if (!(a.q[l].length > 0)) throw new Error('empty q');
          expect(new Set(all).size, a.q.en + ' ' + l).toBe(4);
        }
        expect(a.why?.af && a.why?.en, a.q.en).toBeTruthy();
      }
    });
  }
});
