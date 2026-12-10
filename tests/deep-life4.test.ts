import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { UNITS_LIFE4 } from '../src/content/deep/life-4';

const ICONS = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')).icons as Record<string, unknown>;
const langs = ['af', 'en'] as const;

describe('life-4 (ages 6-8, units 31-40)', () => {
  it('has ten units with unique ids', () => {
    expect(UNITS_LIFE4.length).toBe(10);
    expect(new Set(UNITS_LIFE4.map((u) => u.id)).size).toBe(10);
  });
  for (const u of UNITS_LIFE4) {
    it(u.id, () => {
      expect(u.ages).toEqual(['6-8']);
      expect(ICONS[u.pic], u.pic).toBeTruthy();
      expect(u.pages.length).toBeGreaterThanOrEqual(3);
      expect(u.pages.length).toBeLessThanOrEqual(4);
      expect(u.asks.length).toBeGreaterThanOrEqual(18);
      const hard = [1, 2, 3, 4, 5].map((h) => u.asks.filter((a) => a.hard === h).length);
      expect(hard[0] + hard[1] + hard[2]).toBeGreaterThanOrEqual(13);
      expect(hard[3] + hard[4]).toBeLessThanOrEqual(5);
      for (const p of u.pages) {
        if (p.pic) expect(ICONS[p.pic], p.pic).toBeTruthy();
        for (const l of langs) {
          expect(p.title[l].length).toBeGreaterThan(0);
          const w = p.text[l].split(/\s+/).length;
          expect(w, `${u.id} page words ${l}`).toBeLessThanOrEqual(50);
        }
        for (const d of p.diagram ? [p.diagram] : []) {
          expect(d.svg).not.toMatch(/<text|<script|<image/);
          expect(d.parts.length).toBeGreaterThanOrEqual(3);
          expect(d.parts.length).toBeLessThanOrEqual(6);
          for (const q of d.parts) { expect(q.x).toBeGreaterThanOrEqual(0); expect(q.x).toBeLessThanOrEqual(400); expect(q.y).toBeGreaterThanOrEqual(0); expect(q.y).toBeLessThanOrEqual(300); }
        }
      }
      expect(u.pages.some((p) => p.diagram)).toBe(true);
      for (const a of u.asks) {
        if (a.pic) expect(ICONS[a.pic], a.pic).toBeTruthy();
        for (const l of langs) {
          const all = [a.a[l], ...a.wrong.map((w) => w[l])];
          expect(a.wrong.length).toBe(3);
          expect(new Set(all).size, `${u.id}: ${a.q[l]}`).toBe(4);
          for (const s of [a.q[l], ...all]) expect(s.trim().length).toBeGreaterThan(0);
          expect(a.why?.[l]?.length ?? 0).toBeGreaterThan(0);
        }
      }
      expect(new Set(u.asks.map((a) => a.q.en)).size).toBe(u.asks.length);
    });
  }
});
