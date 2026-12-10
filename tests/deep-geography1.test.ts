import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { UNITS_GEOGRAPHY1 } from '../src/content/deep/geography-1';

const icons = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')).icons as Record<string, unknown>;
const words = (s: string) => s.trim().split(/\s+/).length;

describe('geography units 1-9', () => {
  it('has nine units with unique ids', () => {
    expect(UNITS_GEOGRAPHY1.length).toBe(9);
    expect(new Set(UNITS_GEOGRAPHY1.map((u) => u.id)).size).toBe(9);
  });
  for (const u of UNITS_GEOGRAPHY1) {
    describe(u.id, () => {
      it('has 4-6 pages and 24+ asks with the hardness spread', () => {
        expect(u.pages.length).toBeGreaterThanOrEqual(4);
        expect(u.pages.length).toBeLessThanOrEqual(6);
        expect(u.asks.length).toBeGreaterThanOrEqual(24);
        const n = [1, 2, 3, 4, 5].map((h) => u.asks.filter((a) => a.hard === h).length);
        expect(n[0]).toBeGreaterThanOrEqual(3);
        expect(n[1]).toBeGreaterThanOrEqual(5);
        expect(n[2]).toBeGreaterThanOrEqual(5);
        expect(n[3]).toBeGreaterThanOrEqual(4);
        expect(n[4]).toBeGreaterThanOrEqual(3);
      });
      it('has clean answers', () => {
        for (const a of u.asks) {
          expect(a.wrong.length).toBe(3);
          for (const l of ['af', 'en'] as const) {
            const all = [a.a[l], ...a.wrong.map((w) => w[l])];
            expect(new Set(all).size, a.q.en).toBe(4);
            expect(all.every((s) => s.trim().length > 0)).toBe(true);
            expect(a.q[l].trim().length).toBeGreaterThan(0);
            expect((a.why?.[l] ?? '').length, a.q.en).toBeGreaterThan(0);
          }
        }
        expect(new Set(u.asks.map((a) => a.q.en)).size).toBe(u.asks.length);
      });
      it('has sensible pages, diagrams and emoji', () => {
        expect(icons[u.pic], u.pic).toBeDefined();
        for (const a of u.asks) if (a.pic) expect(icons[a.pic], a.pic).toBeDefined();
        let diagrams = 0;
        for (const p of u.pages) {
          for (const l of ['af', 'en'] as const) {
            expect(words(p.text[l]), p.title.en).toBeGreaterThanOrEqual(20);
            expect(words(p.text[l]), p.title.en).toBeLessThanOrEqual(100);
          }
          if (p.pic) expect(icons[p.pic], p.pic).toBeDefined();
          if (p.diagram) {
            diagrams++;
            expect(p.diagram.parts.length).toBeGreaterThanOrEqual(4);
            expect(p.diagram.parts.length).toBeLessThanOrEqual(8);
            expect(p.diagram.svg).not.toMatch(/<text|<script|<image/);
            for (const part of p.diagram.parts) {
              expect(part.x).toBeGreaterThanOrEqual(0);
              expect(part.x).toBeLessThanOrEqual(400);
              expect(part.y).toBeGreaterThanOrEqual(0);
              expect(part.y).toBeLessThanOrEqual(300);
            }
          }
        }
        expect(diagrams).toBeGreaterThanOrEqual(1);
        expect(diagrams).toBeLessThanOrEqual(2);
      });
    });
  }
});
