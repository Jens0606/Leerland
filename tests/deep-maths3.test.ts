import { describe, expect, it } from 'vitest';
import { readFileSync, writeFileSync } from 'node:fs';
import { UNITS_MATHS3 } from '../src/content/deep/maths-3';

const noto = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')).icons as Record<string, unknown>;

describe('maths-3 (units 21-30)', () => {
  it('has ten units with unique ids', () => {
    expect(UNITS_MATHS3.length).toBe(10);
    expect(new Set(UNITS_MATHS3.map((u) => u.id)).size).toBe(10);
  });
  for (const u of UNITS_MATHS3) {
    it(`${u.id} is well formed`, () => {
      expect(u.pages.length).toBeGreaterThanOrEqual(4);
      expect(u.pages.length).toBeLessThanOrEqual(6);
      expect(u.asks.length).toBeGreaterThanOrEqual(24);
      expect(noto[u.pic], u.pic).toBeDefined();
      const spread = [1, 2, 3, 4, 5].map((h) => u.asks.filter((a) => a.hard === h).length);
      console.log(u.id, u.asks.length, spread.join('/'));
      expect(spread[0]).toBeGreaterThanOrEqual(3);
      expect(spread[4]).toBeGreaterThanOrEqual(3);
      for (const p of u.pages) {
        if (p.pic) expect(noto[p.pic], p.pic).toBeDefined();
        for (const l of ['af', 'en'] as const) expect(p.text[l].trim().length).toBeGreaterThan(20);
        for (const d of p.diagram ? [p.diagram] : []) {
          expect(d.parts.length).toBeGreaterThanOrEqual(4);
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
        if (a.pic) expect(noto[a.pic], a.pic).toBeDefined();
        for (const l of ['af', 'en'] as const) {
          const all = [a.a[l], ...a.wrong.map((w) => w[l])];
          expect(new Set(all).size, a.q.en).toBe(4);
          expect(all.every((s) => s.trim().length > 0)).toBe(true);
          expect(a.q[l].trim().length).toBeGreaterThan(5);
          expect((a.why?.[l] ?? '').length).toBeGreaterThan(3);
          expect(all.join(' ') + a.q[l], a.q.en).not.toMatch(/\d\.\d/);
        }
      }
    });
  }
  it('dumps diagrams for viewing', () => {
    if (!process.env.DUMP_DIAGRAMS) return;
    let html = '<body style="font-family:sans-serif;background:#fff">';
    for (const u of UNITS_MATHS3) for (const p of u.pages) if (p.diagram) {
      const dots = p.diagram.parts.map((x, i) => `<circle cx="${x.x}" cy="${x.y}" r="10" fill="#d9342b" stroke="#fff" stroke-width="2"/><text x="${x.x}" y="${x.y + 4}" font-size="12" text-anchor="middle" fill="#fff">${i + 1}</text>`).join('');
      html += `<div style="display:inline-block;margin:6px"><div>${u.id}</div><svg width="400" height="300" viewBox="0 0 400 300" style="border:1px solid #aaa">${p.diagram.svg}${dots}</svg></div>`;
    }
    writeFileSync(process.env.DUMP_DIAGRAMS, html);
  });
});
