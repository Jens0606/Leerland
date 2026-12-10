import { describe, expect, it } from 'vitest';
import icons from '@iconify-json/noto/icons.json';
import { UNITS_AFRIKAANS21 } from '../src/content/deep/afrikaans-21';

const names = new Set([...Object.keys(icons.icons), ...Object.keys((icons as { aliases?: object }).aliases ?? {})]);

describe('afrikaans-21 (fonika, 6–8)', () => {
  it('has 11 well formed units for 6–8 only', () => {
    expect(UNITS_AFRIKAANS21.length).toBe(11);
    expect(new Set(UNITS_AFRIKAANS21.map((u) => u.id)).size).toBe(11);
    for (const u of UNITS_AFRIKAANS21) {
      expect(u.ages, u.id).toEqual(['6-8']);
      expect(u.pages.length, u.id).toBeGreaterThanOrEqual(2);
      expect(u.pages.length, u.id).toBeLessThanOrEqual(4);
      expect(u.asks.length, u.id).toBeGreaterThanOrEqual(18);
      expect(names.has(u.pic), `${u.id} pic ${u.pic}`).toBe(true);
      for (const p of u.pages) {
        expect(p.text.af).toBe(p.text.en);
        expect(p.text.af.split(/\s+/).length, `${u.id} ${p.title.af}`).toBeLessThanOrEqual(40);
        if (p.pic) expect(names.has(p.pic), `${u.id} pic ${p.pic}`).toBe(true);
      }
      for (const a of u.asks) {
        expect(a.q.af).toBe(a.q.en);
        expect(names.has(a.pic ?? 'cat-face'), `${u.id} pic ${a.pic}`).toBe(true);
        const all = [a.a.af, ...a.wrong.map((w) => w.af)];
        expect(new Set(all).size, `${u.id} ${a.q.af}`).toBe(4);
        expect(a.a.af.split(/\s+/).length, `${u.id} ${a.q.af}`).toBeLessThanOrEqual(4);
      }
    }
  });
});
