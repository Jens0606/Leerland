import { describe, expect, it } from 'vitest';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { UNITS_EARTH1 } from '../src/content/deep/earth-1';
import { UNITS_EARTH2 } from '../src/content/deep/earth-2';
import type { Both, Unit } from '../src/content/deep/kit';

const icons = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')) as { icons: Record<string, unknown>; aliases?: Record<string, unknown> };
const has = (n: string) => n in icons.icons || n in (icons.aliases ?? {});
const units: Unit[] = [...UNITS_EARTH1, ...UNITS_EARTH2];
const words = (s: string) => s.trim().split(/\s+/).length;

describe('deep earth units 1-13', () => {
  it('has 13 units with unique ids', () => {
    expect(units.length).toBe(13);
    expect(new Set(units.map((u) => u.id)).size).toBe(13);
  });
  const dumpDir = process.env.DUMP_DIAGRAMS;
  if (dumpDir) {
    writeFileSync(dumpDir, JSON.stringify(units.flatMap((u) => u.pages.filter((p) => p.diagram).map((p) => ({ id: u.id, title: p.title.en, d: p.diagram })))));
  }
  for (const u of units) {
    describe(u.id, () => {
      it('structure', () => {
        expect(has(u.pic), u.pic).toBe(true);
        expect(u.pages.length).toBeGreaterThanOrEqual(4);
        expect(u.pages.length).toBeLessThanOrEqual(6);
        const nine = u.ages.includes('9-11');
        expect(u.asks.length).toBeGreaterThanOrEqual(nine ? 24 : 14);
        const spread = [0, 0, 0, 0, 0];
        for (const a of u.asks) spread[a.hard - 1]++;
        expect(spread, u.id + ' spread').toEqual([4, 6, 6, 5, 3]);
        const chk = (b: Both, w: string) => {
          expect(b.af.trim(), w + ' af').not.toBe('');
          expect(b.en.trim(), w + ' en').not.toBe('');
        };
        chk(u.title, 'title');
        chk(u.blurb, 'blurb');
        for (const p of u.pages) {
          chk(p.title, 'ptitle');
          chk(p.text, 'ptext');
          if (p.fun) chk(p.fun, 'fun');
          if (p.pic) expect(has(p.pic), p.pic).toBe(true);
          for (const l of ['af', 'en'] as const) {
            const n = words(p.text[l]);
            expect(n, `${u.id} ${p.title.en} ${l} words`).toBeGreaterThanOrEqual(35);
            expect(n, `${u.id} ${p.title.en} ${l} words`).toBeLessThanOrEqual(110);
          }
          if (p.diagram) {
            expect(p.diagram.parts.length).toBeGreaterThanOrEqual(3);
            expect(p.diagram.parts.length).toBeLessThanOrEqual(8);
            expect(p.diagram.svg).not.toMatch(/<text|<script|<image/);
            const ids = new Set<string>();
            for (const part of p.diagram.parts) {
              expect(ids.has(part.id)).toBe(false);
              ids.add(part.id);
              expect(part.x).toBeGreaterThanOrEqual(0);
              expect(part.x).toBeLessThanOrEqual(400);
              expect(part.y).toBeGreaterThanOrEqual(0);
              expect(part.y).toBeLessThanOrEqual(300);
              chk(part.name, 'pname');
              chk(part.info, 'pinfo');
            }
          }
        }
        const qs = new Set<string>();
        for (const a of u.asks) {
          chk(a.q, 'q');
          chk(a.a, 'a');
          expect(a.why).toBeTruthy();
          chk(a.why!, 'why');
          expect(a.wrong.length).toBe(3);
          for (const l of ['af', 'en'] as const) {
            const all = [a.a[l], ...a.wrong.map((w) => w[l])].map((s) => s.trim());
            for (const s of all) expect(s, `${u.id} empty`).not.toBe('');
            expect(new Set(all).size, `${u.id} dup answers: ${a.q.en}`).toBe(4);
          }
          if (a.pic) expect(has(a.pic)).toBe(true);
          expect(qs.has(a.q.en), 'dup q ' + a.q.en).toBe(false);
          qs.add(a.q.en);
        }
      });
    });
  }
});
void existsSync;
