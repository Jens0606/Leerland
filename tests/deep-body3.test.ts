import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { UNITS_BODY3 } from '../src/content/deep/body-3';

const icons = new Set(Object.keys(JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')).icons));
const aliases = new Set(Object.keys(JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')).aliases ?? {}));
const has = (n: string) => icons.has(n) || aliases.has(n);

describe('body-3 units', () => {
  it('has unique unit ids', () => {
    expect(new Set(UNITS_BODY3.map((u) => u.id)).size).toBe(UNITS_BODY3.length);
  });
  for (const u of UNITS_BODY3) {
    it(`${u.id} is well formed`, () => {
      expect(u.pages.length).toBeGreaterThanOrEqual(4);
      expect(u.pages.length).toBeLessThanOrEqual(6);
      expect(u.asks.length).toBeGreaterThanOrEqual(24);
      expect(has(u.pic), u.pic).toBe(true);
      const spread = [1, 2, 3, 4, 5].map((h) => u.asks.filter((a) => a.hard === h).length);
      expect(spread, u.id).toEqual([4, 6, 6, 5, 3]);
      for (const p of u.pages) {
        if (p.pic) expect(has(p.pic), p.pic).toBe(true);
        for (const l of ['af', 'en'] as const) {
          expect(p.title[l].trim().length).toBeGreaterThan(0);
          const w = p.text[l].split(/\s+/).length;
          expect(w, `${u.id} ${p.title.en} ${l}`).toBeGreaterThanOrEqual(p.diagram ? 10 : 25);
          expect(w, `${u.id} ${p.title.en} ${l}`).toBeLessThanOrEqual(115);
        }
        for (const d of p.diagram ? [p.diagram] : []) {
          expect(d.parts.length).toBeGreaterThanOrEqual(4);
          expect(d.parts.length).toBeLessThanOrEqual(8);
          expect(d.svg).not.toMatch(/<text|<script|<image/);
          for (const q of d.parts) {
            expect(q.x).toBeGreaterThanOrEqual(0);
            expect(q.x).toBeLessThanOrEqual(400);
            expect(q.y).toBeGreaterThanOrEqual(0);
            expect(q.y).toBeLessThanOrEqual(300);
          }
        }
      }
      for (const a of u.asks) {
        if (a.pic) expect(has(a.pic), a.pic).toBe(true);
        expect(a.why).toBeTruthy();
        for (const l of ['af', 'en'] as const) {
          const all = [a.a[l], ...a.wrong.map((w) => w[l])];
          expect(a.wrong.length).toBe(3);
          expect(new Set(all).size, a.q.en).toBe(4);
          expect(all.every((s) => s.trim().length > 0)).toBe(true);
          expect(a.q[l].trim().length).toBeGreaterThan(0);
        }
      }
    });
  }
});
