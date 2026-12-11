import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { UNITS_SA30 } from '../src/content/deep/sa-30';
import { UNITS_SA31 } from '../src/content/deep/sa-31';
import { UNITS_SA32 } from '../src/content/deep/sa-32';
import { UNITS_SA33 } from '../src/content/deep/sa-33';
import { UNITS_SA1 } from '../src/content/deep/sa-1';
import { UNITS_SA2 } from '../src/content/deep/sa-2';
import { UNITS_SA3 } from '../src/content/deep/sa-3';
import { UNITS_SA4 } from '../src/content/deep/sa-4';

const icons = new Set(Object.keys(JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')).icons));
const NEW = [...UNITS_SA30, ...UNITS_SA31, ...UNITS_SA32, ...UNITS_SA33];
const OLD = [...UNITS_SA1, ...UNITS_SA2, ...UNITS_SA3, ...UNITS_SA4];

describe('sa coverage round', () => {
  it('has the new units, with unique ids across the course', () => {
    const all = [...OLD, ...NEW];
    expect(new Set(all.map((u) => u.id)).size).toBe(all.length);
    expect(NEW.length).toBe(16);
  });
  it('tags every unit of the course with CAPS topics', () => {
    for (const u of [...OLD, ...NEW]) {
      expect(u.caps?.length, u.id).toBeGreaterThan(0);
      for (const c of u.caps ?? []) {
        expect(c.subject, u.id).toBe('Social Sciences');
        expect(c.grade >= 4 && c.grade <= 7, `${u.id} grade ${c.grade}`).toBe(true);
        expect(c.topic.length, u.id).toBeGreaterThan(5);
        if (c.term) expect([1, 2, 3, 4]).toContain(c.term);
      }
    }
  });
  for (const u of NEW) {
    it(u.id, () => {
      expect(u.id.startsWith('sa-')).toBe(true);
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
      let longest = 0;
      let shortest = 0;
      for (const a of u.asks) {
        if (a.pic) expect(icons.has(a.pic), a.pic).toBe(true);
        expect(a.wrong.length).toBe(3);
        for (const l of ['af', 'en'] as const) {
          const all = [a.a[l], ...a.wrong.map((w) => w[l])];
          expect(all.every((s) => s.trim().length > 0), a.q.en).toBe(true);
          expect(new Set(all).size, `${a.q.en} ${l}`).toBe(4);
        }
        expect(a.why?.af && a.why?.en).toBeTruthy();
        const L = [a.a.en.length, ...a.wrong.map((w) => w.en.length)];
        if (L[0] > Math.max(...L.slice(1))) longest++;
        if (L[0] < Math.min(...L.slice(1))) shortest++;
      }
      // a child must not be able to guess by length
      expect(longest / u.asks.length, 'right answer is the longest').toBeLessThanOrEqual(0.13);
      expect(shortest / u.asks.length, 'right answer is the shortest').toBeLessThanOrEqual(0.36);
    });
  }
});
