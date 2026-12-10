import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { UNITS_ENGLISH2 } from '../src/content/deep/english-2';

const icons = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')).icons as Record<string, unknown>;
const aliases = (JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')).aliases ?? {}) as Record<string, unknown>;
const has = (n: string) => n in icons || n in aliases;

describe('english-2 units', () => {
  it('has ten unique units', () => {
    expect(UNITS_ENGLISH2.length).toBe(10);
    expect(new Set(UNITS_ENGLISH2.map((u) => u.id)).size).toBe(10);
  });
  for (const u of UNITS_ENGLISH2) {
    it(u.id, () => {
      expect(u.pages.length).toBeGreaterThanOrEqual(4);
      expect(u.pages.length).toBeLessThanOrEqual(6);
      expect(u.asks.length).toBeGreaterThanOrEqual(24);
      const spread = [1, 2, 3, 4, 5].map((h) => u.asks.filter((a) => a.hard === h).length);
      console.log(u.id, u.pages.length, u.asks.length, spread.join('/'), u.pages.filter((p) => p.diagram).length);
      expect(has(u.pic), u.pic).toBe(true);
      for (const p of u.pages) {
        if (p.pic) expect(has(p.pic), p.pic).toBe(true);
        expect(p.title.af).toBe(p.title.en);
        expect(p.text.af).toBe(p.text.en);
        const words = p.text.en.split(/\s+/).length;
        if (words < 35 || words > 110) console.log('  words', u.id, p.title.en, words);
        for (const part of p.diagram?.parts ?? []) {
          expect(part.x).toBeGreaterThanOrEqual(0); expect(part.x).toBeLessThanOrEqual(400);
          expect(part.y).toBeGreaterThanOrEqual(0); expect(part.y).toBeLessThanOrEqual(300);
        }
        if (p.diagram) { expect(p.diagram.parts.length).toBeGreaterThanOrEqual(4); expect(p.diagram.svg).not.toMatch(/<text|<script|<image/); }
      }
      for (const a of u.asks) {
        expect(a.wrong.length).toBe(3);
        const all = [a.a.en, ...a.wrong.map((w) => w.en)];
        expect(new Set(all).size, a.q.en).toBe(4);
        expect(all.every((x) => x.trim().length > 0)).toBe(true);
        expect(a.q.af).toBe(a.q.en);
        expect(a.why?.en.length ?? 0).toBeGreaterThan(5);
        if (a.pic) expect(has(a.pic)).toBe(true);
      }
      const longest = u.asks.filter((a) => a.a.en.length > Math.max(...a.wrong.map((w) => w.en.length))).length;
      console.log('  right-is-longest', longest, '/', u.asks.length);
    });
  }
});
