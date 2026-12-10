import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { UNITS_ENGLISH21 } from '../src/content/deep/english-21';

const icons = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')).icons as Record<string, unknown>;

describe('english-21 (units 21-31)', () => {
  it('has ten units with unique ids', () => {
    expect(UNITS_ENGLISH21.length).toBe(11);
    expect(new Set(UNITS_ENGLISH21.map((u) => u.id)).size).toBe(11);
  });
  for (const u of UNITS_ENGLISH21) {
    it(`${u.id} is well formed`, () => {
      expect(u.pages.length).toBeGreaterThanOrEqual(2);
      expect(u.pages.length).toBeLessThanOrEqual(4);
      expect(u.asks.length).toBeGreaterThanOrEqual(18);
      expect(icons[u.pic], u.pic).toBeTruthy();
      const hard = [1, 2, 3, 4, 5].map((h) => u.asks.filter((a) => a.hard === h).length);
      expect(hard[0]).toBeGreaterThanOrEqual(3);
      expect(hard[4]).toBeGreaterThanOrEqual(1);
      for (const p of u.pages) {
        expect(p.text.af).toBe(p.text.en);
        if (p.pic) expect(icons[p.pic], p.pic).toBeTruthy();
        for (const d of p.diagram ? [p.diagram] : []) {
          expect(d.parts.length).toBeGreaterThanOrEqual(3);
          expect(d.parts.length).toBeLessThanOrEqual(8);
          expect(d.svg).not.toContain('<text');
          for (const q of d.parts) { expect(q.x).toBeGreaterThanOrEqual(0); expect(q.x).toBeLessThanOrEqual(400); expect(q.y).toBeGreaterThanOrEqual(0); expect(q.y).toBeLessThanOrEqual(300); }
        }
      }
      for (const a of u.asks) {
        expect(a.q.af).toBe(a.q.en);
        if (a.pic) expect(icons[a.pic]).toBeTruthy();
        const all = [a.a.en, ...a.wrong.map((w) => w.en)];
        expect(new Set(all).size, a.q.en).toBe(4);
        expect(all.every((s) => s.trim().length > 0)).toBe(true);
        expect(a.why?.en.length ?? 0).toBeGreaterThan(5);
      }
    });
  }
  it('prints counts', () => {
    for (const u of UNITS_ENGLISH21) console.log(u.id, u.pages.length, u.asks.length, [1, 2, 3, 4, 5].map((h) => u.asks.filter((a) => a.hard === h).length).join('/'), u.pages.map((p) => p.text.en.split(/\s+/).length).join(','));
  });
});
describe('6-8 shape', () => {
  for (const u of UNITS_ENGLISH21) it(`${u.id} is short and for 6-8 only`, () => {
    expect(u.ages).toEqual(['6-8']);
    for (const p of u.pages) expect(p.text.en.split(/\s+/).length).toBeLessThanOrEqual(42);
    for (const a of u.asks) {
      expect(a.q.en.split(/\s+/).length, a.q.en).toBeLessThanOrEqual(16);
      for (const s of [a.a.en, ...a.wrong.map((w) => w.en)]) expect(s.split(/\s+/).length, s).toBeLessThanOrEqual(4);
    }
  });
});
