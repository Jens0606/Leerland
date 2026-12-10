import { describe, expect, it } from 'vitest';
import { readFileSync, writeFileSync } from 'node:fs';
import { UNITS_SCIENCE1 } from '../src/content/deep/science-1';
import { UNITS_SCIENCE2 } from '../src/content/deep/science-2';
import type { Both } from '../src/content/deep/kit';

const icons = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')).icons as Record<string, unknown>;
const units = [...UNITS_SCIENCE1, ...UNITS_SCIENCE2];
const langs = ['af', 'en'] as const;
const both = (b: Both) => langs.every((l) => typeof b[l] === 'string' && b[l].trim().length > 0);
const words = (s: string) => s.trim().split(/\s+/).length;

describe('deep science units', () => {
  it('has 13 units with unique ids', () => {
    expect(units.length).toBe(13);
    expect(new Set(units.map((u) => u.id)).size).toBe(13);
  });
  it('dumps diagrams for viewing', () => {
    const out: unknown[] = [];
    for (const u of units) u.pages.forEach((p, i) => { if (p.diagram) out.push({ id: `${u.id}-${i}`, d: p.diagram }); });
    if (process.env.DUMP) writeFileSync(process.env.DUMP, JSON.stringify(out));
  });
  for (const u of units) {
    it(u.id, () => {
      expect(both(u.title) && both(u.blurb)).toBe(true);
      expect(icons[u.pic], u.pic).toBeTruthy();
      expect(u.pages.length).toBeGreaterThanOrEqual(4);
      expect(u.pages.length).toBeLessThanOrEqual(6);
      let diagrams = 0;
      for (const p of u.pages) {
        expect(both(p.title) && both(p.text)).toBe(true);
        if (p.pic) expect(icons[p.pic], p.pic).toBeTruthy();
        if (p.fun) expect(both(p.fun)).toBe(true);
        if (p.diagram) {
          diagrams++;
          expect(p.diagram.svg).not.toMatch(/<text|<script|<image/);
          expect(p.diagram.parts.length).toBeGreaterThanOrEqual(3);
          expect(p.diagram.parts.length).toBeLessThanOrEqual(8);
          const ids = p.diagram.parts.map((x) => x.id);
          expect(new Set(ids).size).toBe(ids.length);
          for (const x of p.diagram.parts) {
            expect(x.x >= 0 && x.x <= 400 && x.y >= 0 && x.y <= 300).toBe(true);
            expect(both(x.name) && both(x.info)).toBe(true);
          }
        }
        for (const l of langs) {
          const w = words(p.text[l]);
          expect(w, `${u.id} ${p.title.en} ${l} words`).toBeGreaterThanOrEqual(u.ages.includes('9-11') ? 40 : 20);
          expect(w, `${u.id} ${p.title.en} ${l} words`).toBeLessThanOrEqual(105);
        }
      }
      expect(diagrams).toBeGreaterThanOrEqual(1);
      expect(diagrams).toBeLessThanOrEqual(2);
      expect(u.asks.length).toBeGreaterThanOrEqual(u.ages.includes('9-11') ? 24 : 14);
      const spread = [0, 0, 0, 0, 0, 0];
      const qs = new Set<string>();
      for (const a of u.asks) {
        spread[a.hard]++;
        expect(both(a.q) && both(a.a), a.q.en).toBe(true);
        expect(a.why && both(a.why), a.q.en).toBeTruthy();
        expect(a.wrong.length).toBe(3);
        if (a.pic) expect(icons[a.pic]).toBeTruthy();
        for (const l of langs) {
          const all = [a.a[l], ...a.wrong.map((w) => w[l])];
          expect(all.every((x) => x.trim().length > 0), a.q.en).toBe(true);
          expect(new Set(all.map((x) => x.trim().toLowerCase())).size, a.q.en + ' ' + l).toBe(4);
        }
        expect(qs.has(a.q.en), 'dup question ' + a.q.en).toBe(false);
        qs.add(a.q.en);
      }
      if (u.ages.includes('9-11')) {
        expect(spread.slice(1).map((n, i) => (n >= [3, 5, 5, 4, 2][i] ? 0 : 1)).reduce<number>((x, y) => x + y, 0), `spread ${spread}`).toBe(0);
      }
      // right answer should not always be the longest
      const longest = u.asks.filter((a) => a.a.en.length > Math.max(...a.wrong.map((w) => w.en.length))).length;
      expect(longest / u.asks.length, `longest-right ratio ${u.id}`).toBeLessThan(0.75);
    });
  }
});
