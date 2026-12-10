import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { UNITS_AFRIKAANS4 } from '../src/content/deep/afrikaans-4';

const icons = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')).icons as Record<string, unknown>;

describe('afrikaans units 31-40', () => {
  it('has ten units with unique ids', () => {
    expect(UNITS_AFRIKAANS4.length).toBe(10);
    expect(new Set(UNITS_AFRIKAANS4.map((u) => u.id)).size).toBe(10);
  });
  for (const u of UNITS_AFRIKAANS4) {
    it(u.id, () => {
      expect(icons[u.pic], u.pic).toBeTruthy();
      expect(u.pages.length).toBeGreaterThanOrEqual(4);
      expect(u.pages.length).toBeLessThanOrEqual(6);
      expect(u.asks.length).toBeGreaterThanOrEqual(24);
      const h = [1, 2, 3, 4, 5].map((n) => u.asks.filter((a) => a.hard === n).length);
      expect(h[0]).toBeGreaterThanOrEqual(3);
      expect(h[4]).toBeGreaterThanOrEqual(3);
      for (const p of u.pages) {
        if (p.pic) expect(icons[p.pic], p.pic).toBeTruthy();
        expect(p.title.af && p.text.af).toBeTruthy();
        expect(p.text.af).toBe(p.text.en);
        const words = p.text.af.split(/\s+/).length;
        expect(words, `${u.id} page ${p.title.af}`).toBeGreaterThanOrEqual(40);
        expect(words, `${u.id} page ${p.title.af}`).toBeLessThanOrEqual(110);
        for (const d of p.diagram ? [p.diagram] : []) {
          expect(d.parts.length).toBeGreaterThanOrEqual(3);
          expect(d.parts.length).toBeLessThanOrEqual(8);
          expect(d.svg).not.toMatch(/<text|<script|<image/);
          for (const x of d.parts) {
            expect(x.x).toBeGreaterThanOrEqual(0);
            expect(x.x).toBeLessThanOrEqual(400);
            expect(x.y).toBeGreaterThanOrEqual(0);
            expect(x.y).toBeLessThanOrEqual(300);
          }
        }
      }
      expect(u.pages.some((p) => p.diagram)).toBe(true);
      for (const a of u.asks) {
        expect(a.wrong.length).toBe(3);
        const all = [a.a.af, ...a.wrong.map((w) => w.af)];
        expect(new Set(all).size, a.q.af).toBe(4);
        for (const s of [a.q.af, ...all, a.why?.af ?? 'x']) expect(s.trim().length).toBeGreaterThan(0);
        expect(a.q.af).toBe(a.q.en);
        expect(a.a.af).toBe(a.a.en);
        if (a.pic) expect(icons[a.pic], a.pic).toBeTruthy();
      }
    });
  }
});
