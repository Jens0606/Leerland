import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { UNITS_HISTORY1 } from '../src/content/deep/history-1';
import { UNITS_HISTORY2 } from '../src/content/deep/history-2';
import { UNITS_HISTORY3 } from '../src/content/deep/history-3';
const icons = new Set(Object.keys(JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')).icons));
describe('history 3 units', () => {
  it('ids unique across the course', () => {
    const all = [...UNITS_HISTORY1, ...UNITS_HISTORY2, ...UNITS_HISTORY3];
    expect(new Set(all.map((u) => u.id)).size).toBe(all.length);
    expect(UNITS_HISTORY3.length).toBe(11);
  });
  for (const u of UNITS_HISTORY3) {
    it(u.id, () => {
      expect(u.id.startsWith('history-')).toBe(true);
      expect(u.pages.length).toBeGreaterThanOrEqual(4);
      expect(u.pages.length).toBeLessThanOrEqual(6);
      expect(u.asks.length).toBeGreaterThanOrEqual(24);
      expect([1, 2, 3, 4, 5].map((h) => u.asks.filter((a) => a.hard === h).length)).toEqual([4, 6, 6, 5, 3]);
      expect(icons.has(u.pic), u.pic).toBe(true);
      expect(u.pages.some((p) => p.diagram)).toBe(true);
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
          expect(a.q[l].trim().length).toBeGreaterThan(0);
          expect(new Set(all).size, a.q.en + ' ' + l).toBe(4);
        }
        expect(a.why?.af && a.why?.en).toBeTruthy();
      }
    });
  }
});
