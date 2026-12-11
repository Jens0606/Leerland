import { describe, expect, it } from 'vitest';
import { createRequire } from 'node:module';
import type { Unit } from '../src/content/deep/kit';
import { UNITS_SA1 } from '../src/content/deep/sa-1';
import { UNITS_SA2 } from '../src/content/deep/sa-2';

const icons = (createRequire(import.meta.url)('@iconify-json/noto/icons.json') as { icons: Record<string, unknown> }).icons;
const all: Unit[] = [...UNITS_SA1, ...UNITS_SA2];

describe('deep sa units', () => {
  it('unit ids are unique', () => {
    expect(new Set(all.map((u) => u.id)).size).toBe(all.length);
  });
  for (const u of all) {
    describe(u.id, () => {
      it('has 4-6 pages with text and valid pics', () => {
        expect(u.pages.length).toBeGreaterThanOrEqual(4);
        expect(u.pages.length).toBeLessThanOrEqual(6);
        expect(icons[u.pic], u.pic).toBeTruthy();
        for (const p of u.pages) {
          expect(p.title.af && p.title.en && p.text.af && p.text.en).toBeTruthy();
          if (p.pic) expect(icons[p.pic], p.pic).toBeTruthy();
          if (p.diagram) {
            expect(p.diagram.parts.length).toBeGreaterThanOrEqual(4);
            expect(p.diagram.parts.length).toBeLessThanOrEqual(8);
            for (const d of p.diagram.parts) {
              expect(d.x).toBeGreaterThanOrEqual(0);
              expect(d.x).toBeLessThanOrEqual(400);
              expect(d.y).toBeGreaterThanOrEqual(0);
              expect(d.y).toBeLessThanOrEqual(300);
              expect(d.name.af && d.name.en && d.info.af && d.info.en).toBeTruthy();
            }
            expect(p.diagram.svg).not.toMatch(/<text|<script|<image/);
          }
        }
      });
      it('has enough asks with the hardness spread', () => {
        const need = u.ages.includes('9-11') ? 24 : 14;
        expect(u.asks.length).toBeGreaterThanOrEqual(need);
        const c = [0, 0, 0, 0, 0, 0];
        for (const a of u.asks) c[a.hard]++;
        [4, 6, 6, 5, 3].forEach((min, i) => expect(c[i + 1], `${u.id} hardness ${i + 1}`).toBeGreaterThanOrEqual(min));
      });
      it('asks are well formed', () => {
        for (const a of u.asks) {
          expect(a.wrong.length).toBe(3);
          for (const l of ['af', 'en'] as const) {
            const opts = [a.a[l], ...a.wrong.map((w) => w[l])];
            expect(new Set(opts).size, a.q[l]).toBe(4);
            for (const o of opts) expect(o.trim().length, a.q[l]).toBeGreaterThan(0);
            expect(a.q[l].trim().length).toBeGreaterThan(0);
            expect((a.why?.[l] ?? '').length, a.q[l]).toBeGreaterThan(0);
          }
          if (a.pic) expect(icons[a.pic]).toBeTruthy();
        }
      });
    });
  }
});
