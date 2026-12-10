import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { UNITS_ENGLISH22 } from '../src/content/deep/english-22';

const icons = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')) as { icons: Record<string, unknown>; aliases?: Record<string, unknown> };
const has = (n: string) => n in icons.icons || n in (icons.aliases ?? {});

describe('english-22 (ages 6–8)', () => {
  it('has 10 units with unique ids', () => {
    expect(UNITS_ENGLISH22.length).toBe(10);
    expect(new Set(UNITS_ENGLISH22.map((u) => u.id)).size).toBe(10);
  });
  for (const u of UNITS_ENGLISH22) {
    it(u.id, () => {
      const bad: string[] = [];
      expect(u.ages).toEqual(['6-8']);
      if (u.pages.length < 3 || u.pages.length > 4) bad.push('pages ' + u.pages.length);
      if (u.asks.length < 18) bad.push('asks ' + u.asks.length);
      if (!has(u.pic)) bad.push('pic ' + u.pic);
      for (const p of u.pages) {
        if (p.pic && !has(p.pic)) bad.push('page pic ' + p.pic);
        if (p.text.af !== p.text.en) bad.push('lang');
        const w = p.text.en.split(/\s+/).length;
        if (w < 12 || w > 45) bad.push(`page words ${w}: ${p.title.en}`);
        for (const d of p.diagram?.parts ?? []) if (d.x < 0 || d.x > 400 || d.y < 0 || d.y > 300) bad.push('part ' + d.id);
      }
      const spread = [0, 0, 0, 0, 0, 0];
      u.asks.forEach((a, i) => {
        spread[a.hard]++;
        if (a.pic && !has(a.pic)) bad.push(`ask ${i} pic ${a.pic}`);
        const all = [a.a.en, ...a.wrong.map((w) => w.en)];
        if (new Set(all).size !== 4 || all.some((t) => !t.trim())) bad.push(`ask ${i} answers`);
        if (a.wrong.length !== 3 || !a.q.en.trim() || !a.why?.en.trim()) bad.push(`ask ${i} shape`);
        if (a.q.en.split(/\s+/).length > 16) bad.push(`ask ${i} long q`);
      });
      expect(bad).toEqual([]);
      console.log(u.id, u.asks.length, spread.slice(1).join('/'));
    });
  }
});
