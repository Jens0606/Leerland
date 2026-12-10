import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { UNITS_AFRIKAANS24 } from '../src/content/deep/afrikaans-24';

const icons = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')).icons;

describe('afrikaans-24 (Foundation Phase units 32-42)', () => {
  it('has well-formed units', () => {
    expect(UNITS_AFRIKAANS24.length).toBe(11);
    const ids = new Set<string>();
    for (const u of UNITS_AFRIKAANS24) {
      expect(ids.has(u.id)).toBe(false);
      ids.add(u.id);
      expect(u.ages).toEqual(['6-8']);
      expect(u.pages.length, u.id).toBeGreaterThanOrEqual(2);
      expect(u.pages.length, u.id).toBeLessThanOrEqual(4);
      expect(u.asks.length, u.id).toBeGreaterThanOrEqual(18);
      expect(icons[u.pic], `${u.id} pic ${u.pic}`).toBeTruthy();
      const h = [1, 2, 3, 4, 5].map((n) => u.asks.filter((a) => a.hard === n).length);
      expect(h[0] >= 3 && h[1] >= 4 && h[2] >= 4 && h[3] >= 3 && h[4] >= 1, `${u.id} spread ${h}`).toBe(true);
      for (const p of u.pages) {
        expect(p.title.af).toBe(p.title.en);
        expect(p.text.af).toBe(p.text.en);
        expect(p.text.af.split(/\s+/).length, `${u.id} words`).toBeLessThanOrEqual(45);
        if (p.pic) expect(icons[p.pic], `${u.id} page pic ${p.pic}`).toBeTruthy();
        if (p.diagram) {
          expect(p.diagram.parts.length).toBeGreaterThanOrEqual(4);
          expect(p.diagram.svg).not.toMatch(/<text|<script|<image/);
          for (const d of p.diagram.parts) expect(d.x >= 0 && d.x <= 400 && d.y >= 0 && d.y <= 300).toBe(true);
        }
      }
      for (const a of u.asks) {
        if (a.pic) expect(icons[a.pic], `${u.id} ask pic ${a.pic}`).toBeTruthy();
        const all = [a.a.af, ...a.wrong.map((w) => w.af)];
        expect(new Set(all).size, `${u.id}: ${a.q.af}`).toBe(4);
        expect(all.every((s) => s.trim().length > 0)).toBe(true);
        expect(a.q.af).toBe(a.q.en);
        expect(a.a.af).toBe(a.a.en);
        expect(a.why?.af.length ?? 0).toBeGreaterThan(3);
      }
    }
  });
});
