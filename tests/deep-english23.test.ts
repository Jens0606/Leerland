import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { UNITS_ENGLISH23 } from '../src/content/deep/english-23';

const j = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8'));
const has = (n: string) => n in j.icons || n in (j.aliases ?? {});

describe('english-23 units (ages 6-8)', () => {
  it('has ten unique units', () => {
    expect(UNITS_ENGLISH23.length).toBe(10);
    expect(new Set(UNITS_ENGLISH23.map((u) => u.id)).size).toBe(10);
  });
  for (const u of UNITS_ENGLISH23) {
    it(u.id, () => {
      expect(u.ages).toEqual(['6-8']);
      expect(u.pages.length).toBeGreaterThanOrEqual(2);
      expect(u.pages.length).toBeLessThanOrEqual(4);
      expect(u.asks.length).toBeGreaterThanOrEqual(18);
      expect(has(u.pic), u.pic).toBe(true);
      const spread = [1, 2, 3, 4, 5].map((h) => u.asks.filter((a) => a.hard === h).length);
      console.log(u.id, u.pages.length, u.asks.length, spread.join('/'));
      for (const p of u.pages) {
        if (p.pic) expect(has(p.pic), p.pic).toBe(true);
        expect(p.title.af).toBe(p.title.en);
        expect(p.text.af).toBe(p.text.en);
        for (const part of p.diagram?.parts ?? []) {
          expect(part.x).toBeGreaterThanOrEqual(0); expect(part.x).toBeLessThanOrEqual(400);
          expect(part.y).toBeGreaterThanOrEqual(0); expect(part.y).toBeLessThanOrEqual(300);
        }
        if (p.diagram) expect(p.diagram.svg).not.toMatch(/<text|<script|<image/);
      }
      for (const a of u.asks) {
        expect(a.wrong.length).toBe(3);
        const all = [a.a.en, ...a.wrong.map((w) => w.en)];
        expect(new Set(all).size, a.q.en).toBe(4);
        expect(all.every((x) => x.trim().length > 0)).toBe(true);
        expect(a.q.af).toBe(a.q.en);
        expect(a.why?.en.length ?? 0).toBeGreaterThan(5);
        if (a.pic) expect(has(a.pic), a.pic).toBe(true);
      }
    });
  }
});
