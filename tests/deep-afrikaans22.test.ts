import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { UNITS_AFRIKAANS22 } from '../src/content/deep/afrikaans-22';

const icons = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')).icons as Record<string, unknown>;
describe('afrikaans-22', () => {
  it('has ten unique units', () => {
    expect(UNITS_AFRIKAANS22.length).toBe(10);
    expect(new Set(UNITS_AFRIKAANS22.map((u) => u.id)).size).toBe(10);
  });
  for (const u of UNITS_AFRIKAANS22) {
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
        expect(p.text.af.split(/\s+/).length).toBeLessThanOrEqual(45);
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
