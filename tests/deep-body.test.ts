import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { UNITS_BODY1 } from '../src/content/deep/body-1';
import { UNITS_BODY2 } from '../src/content/deep/body-2';
import type { Both, Unit } from '../src/content/deep/kit';

const icons = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')).icons as Record<string, unknown>;
const units: Unit[] = [...UNITS_BODY1, ...UNITS_BODY2];
const empty = (b: Both) => !b.af.trim() || !b.en.trim();
const wc = (s: string) => s.trim().split(/\s+/).length;

describe('deep body units', () => {
  it('has 13 units with unique ids in order', () => {
    expect(units).toHaveLength(13);
    expect(new Set(units.map((u) => u.id)).size).toBe(13);
  });
  for (const u of units) {
    describe(u.id, () => {
      it('pages, text and pics', () => {
        expect(u.pages.length).toBeGreaterThanOrEqual(4);
        expect(u.pages.length).toBeLessThanOrEqual(6);
        expect(icons[u.pic], u.pic).toBeTruthy();
        for (const p of u.pages) {
          expect(empty(p.title)).toBe(false);
          expect(empty(p.text)).toBe(false);
          expect(wc(p.text.en)).toBeGreaterThan(35);
          expect(wc(p.text.af)).toBeGreaterThan(35);
          if (p.fun) expect(empty(p.fun)).toBe(false);
          if (p.pic) expect(icons[p.pic], p.pic).toBeTruthy();
          if (p.diagram) {
            expect(p.diagram.parts.length).toBeGreaterThanOrEqual(4);
            expect(p.diagram.parts.length).toBeLessThanOrEqual(8);
            expect(p.diagram.svg).not.toMatch(/<text|<script|<image|<svg/);
            for (const d of p.diagram.parts) {
              expect(d.x).toBeGreaterThanOrEqual(0);
              expect(d.x).toBeLessThanOrEqual(400);
              expect(d.y).toBeGreaterThanOrEqual(0);
              expect(d.y).toBeLessThanOrEqual(300);
              expect(empty(d.name) || empty(d.info)).toBe(false);
            }
            expect(new Set(p.diagram.parts.map((d) => d.id)).size).toBe(p.diagram.parts.length);
          }
        }
      });
      it('asks', () => {
        expect(u.asks.length).toBeGreaterThanOrEqual(24);
        const spread = [1, 2, 3, 4, 5].map((h) => u.asks.filter((a) => a.hard === h).length);
        expect(spread[0]).toBeGreaterThanOrEqual(3);
        expect(spread[1]).toBeGreaterThanOrEqual(5);
        expect(spread[2]).toBeGreaterThanOrEqual(5);
        expect(spread[3]).toBeGreaterThanOrEqual(4);
        expect(spread[4]).toBeGreaterThanOrEqual(3);
        const qs = new Set<string>();
        for (const a of u.asks) {
          expect(qs.has(a.q.en), a.q.en).toBe(false);
          qs.add(a.q.en);
          expect(empty(a.q) || empty(a.a)).toBe(false);
          expect(a.why && !empty(a.why), a.q.en).toBeTruthy();
          expect(a.wrong).toHaveLength(3);
          if (a.pic) expect(icons[a.pic], a.pic).toBeTruthy();
          for (const l of ['af', 'en'] as const) {
            const all = [a.a[l], ...a.wrong.map((w) => w[l])].map((s) => s.trim().toLowerCase());
            expect(new Set(all).size, a.q.en + ' ' + l).toBe(4);
            all.forEach((s) => expect(s.length).toBeGreaterThan(0));
          }
        }
      });
      it('right answer is not always the longest', () => {
        const longest = u.asks.filter((a) => a.a.en.length > Math.max(...a.wrong.map((w) => w.en.length))).length;
        expect(longest / u.asks.length).toBeLessThan(0.55);
      });
    });
  }
});
