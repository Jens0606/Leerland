import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { UNITS_ENGLISH24 } from '../src/content/deep/english-24';

const icons = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')).icons as Record<string, unknown>;

describe('english-24 (units 32-41 of the 6-8 list)', () => {
  it('has ten units with unique ids', () => {
    expect(UNITS_ENGLISH24.length).toBe(10);
    expect(new Set(UNITS_ENGLISH24.map((u) => u.id)).size).toBe(10);
  });
  for (const u of UNITS_ENGLISH24) {
    it(`${u.id} is well formed`, () => {
      expect(u.ages).toEqual(['6-8']);
      expect(u.pages.length).toBeGreaterThanOrEqual(2);
      expect(u.pages.length).toBeLessThanOrEqual(4);
      expect(u.asks.length).toBeGreaterThanOrEqual(18);
      expect(icons[u.pic], u.pic).toBeTruthy();
      for (const p of u.pages) {
        expect(p.text.af).toBe(p.text.en);
        const n = p.text.en.split(/\s+/).length;
        expect(n, p.title.en).toBeLessThanOrEqual(45);
        if (p.pic) expect(icons[p.pic], p.pic).toBeTruthy();
        if (p.diagram) {
          expect(p.diagram.parts.length).toBeGreaterThanOrEqual(3);
          expect(p.diagram.parts.length).toBeLessThanOrEqual(5);
          expect(p.diagram.svg).not.toContain('<text');
          for (const q of p.diagram.parts) { expect(q.x).toBeGreaterThanOrEqual(0); expect(q.x).toBeLessThanOrEqual(400); expect(q.y).toBeGreaterThanOrEqual(0); expect(q.y).toBeLessThanOrEqual(300); }
        }
      }
      for (const a of u.asks) {
        expect(a.q.af).toBe(a.q.en);
        expect(a.a.af).toBe(a.a.en);
        if (a.pic) expect(icons[a.pic], a.pic).toBeTruthy();
        const all = [a.a.en, ...a.wrong.map((w) => w.en)];
        expect(new Set(all).size, a.q.en).toBe(4);
        expect(all.every((s) => s.trim().length > 0)).toBe(true);
        expect(a.why?.en.length ?? 0).toBeGreaterThan(5);
        expect(a.a.en.split(/\s+/).length, a.q.en).toBeLessThanOrEqual(7);
      }
    });
  }
  it('prints counts', () => {
    for (const u of UNITS_ENGLISH24) console.log(u.id, u.pages.length, u.asks.length, [1, 2, 3, 4, 5].map((h) => u.asks.filter((a) => a.hard === h).length).join('/'), u.pages.map((p) => p.text.en.split(/\s+/).length).join(','));
  });
});
