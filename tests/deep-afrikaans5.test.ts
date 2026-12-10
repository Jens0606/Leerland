import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { UNITS_AFRIKAANS5 } from '../src/content/deep/afrikaans-5';

const icons = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')).icons as Record<string, unknown>;
describe('afrikaans-5', () => {
  it('has ten unique units', () => {
    expect(UNITS_AFRIKAANS5.length).toBe(10);
    expect(new Set(UNITS_AFRIKAANS5.map((u) => u.id)).size).toBe(10);
  });
  for (const u of UNITS_AFRIKAANS5) {
    it(u.id, () => {
      expect(icons[u.pic], u.pic).toBeTruthy();
      expect(u.pages.length).toBeGreaterThanOrEqual(4);
      expect(u.pages.length).toBeLessThanOrEqual(6);
      expect(u.asks.length).toBeGreaterThanOrEqual(24);
      const spread = [1, 2, 3, 4, 5].map((h) => u.asks.filter((a) => a.hard === h).length);
      console.log(u.id, spread.join('/'), u.asks.length);
      for (const p of u.pages) {
        if (p.pic) expect(icons[p.pic], p.pic).toBeTruthy();
        expect(p.text.af).toBe(p.text.en);
        const words = p.text.af.split(/\s+/).length;
        if (words < 40 || words > 150) console.log('  words', u.id, p.title.af, words);
        for (const d of p.diagram ? [p.diagram] : []) {
          expect(d.parts.length).toBeGreaterThanOrEqual(4);
          expect(d.parts.length).toBeLessThanOrEqual(8);
          expect(d.svg).not.toMatch(/<text|<script/);
          for (const q of d.parts) { expect(q.x).toBeGreaterThanOrEqual(0); expect(q.x).toBeLessThanOrEqual(400); expect(q.y).toBeGreaterThanOrEqual(0); expect(q.y).toBeLessThanOrEqual(300); }
        }
      }
      for (const a of u.asks) {
        if (a.pic) expect(icons[a.pic], a.pic).toBeTruthy();
        expect(a.q.af).toBe(a.q.en);
        const all = [a.a.af, ...a.wrong.map((w) => w.af)];
        expect(new Set(all).size, a.q.af).toBe(4);
        expect(all.every((s) => s.trim().length > 0)).toBe(true);
        expect(a.why?.af.length ?? 0, a.q.af).toBeGreaterThan(0);
      }
    });
  }
});
