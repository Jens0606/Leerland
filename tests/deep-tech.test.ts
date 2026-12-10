import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { UNITS_TECH1 } from '../src/content/deep/tech-1';
import { UNITS_TECH2 } from '../src/content/deep/tech-2';

const icons = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')).icons as Record<string, unknown>;
const units = [...UNITS_TECH1, ...UNITS_TECH2];

describe('deep tech course', () => {
  it('has 13 units with unique ids', () => {
    expect(units.length).toBe(13);
    expect(new Set(units.map((u) => u.id)).size).toBe(13);
  });
  for (const u of units) {
    it(`unit ${u.id} is well formed`, () => {
      expect(icons[u.pic], u.pic).toBeTruthy();
      expect(u.pages.length).toBeGreaterThanOrEqual(4);
      expect(u.pages.length).toBeLessThanOrEqual(6);
      expect(u.asks.length).toBeGreaterThanOrEqual(u.ages.includes('9-11') ? 24 : 14);
      const spread = [1, 2, 3, 4, 5].map((h) => u.asks.filter((a) => a.hard === h).length);
      expect(spread, 'hardness spread').toEqual([4, 6, 6, 5, 3]);
      for (const p of u.pages) {
        expect(p.title.af && p.title.en && p.text.af && p.text.en).toBeTruthy();
        if (p.pic) expect(icons[p.pic], p.pic).toBeTruthy();
        const words = (t: string) => t.split(/\s+/).length;
        const [lo, hi] = u.ages.includes('9-11') ? [35, 110] : [20, 110];
        for (const l of ['af', 'en'] as const) { expect(words(p.text[l]), `${u.id} ${p.title.en} ${l}`).toBeGreaterThanOrEqual(lo); expect(words(p.text[l])).toBeLessThanOrEqual(hi); }
        if (p.diagram) {
          expect(p.diagram.svg).not.toMatch(/<text|<script|<image/);
          expect(p.diagram.parts.length).toBeGreaterThanOrEqual(4);
          expect(p.diagram.parts.length).toBeLessThanOrEqual(8);
          for (const d of p.diagram.parts) { expect(d.x).toBeGreaterThanOrEqual(0); expect(d.x).toBeLessThanOrEqual(400); expect(d.y).toBeGreaterThanOrEqual(0); expect(d.y).toBeLessThanOrEqual(300); expect(d.name.af && d.name.en && d.info.af && d.info.en).toBeTruthy(); }
        }
      }
      const qs = new Set<string>();
      for (const a of u.asks) {
        if (a.pic) expect(icons[a.pic], a.pic).toBeTruthy();
        expect(qs.has(a.q.en), a.q.en).toBe(false);
        qs.add(a.q.en);
        expect(a.wrong.length).toBe(3);
        for (const l of ['af', 'en'] as const) {
          const all = [a.a[l], ...a.wrong.map((w) => w[l])];
          expect(all.every((x) => x && x.trim()), a.q.en).toBe(true);
          expect(new Set(all).size, `${a.q.en} (${l})`).toBe(4);
          expect(a.q[l].trim()).toBeTruthy();
          expect(a.why?.[l]).toBeTruthy();
        }
      }
    });
  }
});
