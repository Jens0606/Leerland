import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { UNITS_AFRIKAANS23 } from '../src/content/deep/afrikaans-23';

const icons = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')).icons as Record<string, unknown>;
describe('afrikaans-23', () => {
  it('has ten unique units', () => {
    expect(UNITS_AFRIKAANS23.length).toBe(10);
    expect(new Set(UNITS_AFRIKAANS23.map((u) => u.id)).size).toBe(10);
  });
  for (const u of UNITS_AFRIKAANS23) {
    it(u.id, () => {
      expect(u.ages).toEqual(['6-8']);
      expect(icons[u.pic], u.pic).toBeTruthy();
      expect(u.pages.length).toBeGreaterThanOrEqual(3);
      expect(u.pages.length).toBeLessThanOrEqual(4);
      expect(u.asks.length).toBeGreaterThanOrEqual(18);
      const spread = [1, 2, 3, 4, 5].map((h) => u.asks.filter((a) => a.hard === h).length);
      expect(spread.join('/'), u.id).toBe('4/5/5/3/1');
      for (const p of u.pages) {
        if (p.pic) expect(icons[p.pic], p.pic).toBeTruthy();
        expect(p.text.af).toBe(p.text.en);
        expect(p.text.af.split(/\s+/).length, p.title.af).toBeLessThanOrEqual(50);
        for (const d of p.diagram ? [p.diagram] : []) {
          expect(d.parts.length).toBeGreaterThanOrEqual(3);
          expect(d.parts.length).toBeLessThanOrEqual(5);
          expect(d.svg).not.toMatch(/<text|<script/);
          for (const q of d.parts) {
            expect(q.x).toBeGreaterThanOrEqual(0); expect(q.x).toBeLessThanOrEqual(400);
            expect(q.y).toBeGreaterThanOrEqual(0); expect(q.y).toBeLessThanOrEqual(300);
          }
        }
      }
      for (const a of u.asks) {
        if (a.pic) expect(icons[a.pic], a.pic).toBeTruthy();
        expect(a.q.af).toBe(a.q.en);
        const all = [a.a.af, ...a.wrong.map((w) => w.af)];
        expect(new Set(all).size, a.q.af).toBe(4);
        expect(all.every((s) => s.trim().length > 0)).toBe(true);
        expect(all.every((s) => s.split(/\s+/).length <= 6), a.q.af).toBe(true);
        expect(a.q.af.length, a.q.af).toBeLessThan(110);
        expect(a.why?.af.length ?? 0, a.q.af).toBeGreaterThan(0);
      }
    });
  }
});
