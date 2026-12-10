import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { UNITS_MATHS21 } from '../src/content/deep/maths-21';
const icons = new Set(Object.keys(JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')).icons));
describe('maths-21', () => {
  it('well formed', () => {
    const bad: string[] = [];
    for (const u of UNITS_MATHS21) {
      const at = (m: string) => bad.push(`${u.id}: ${m}`);
      if (u.pages.length < 3 || u.pages.length > 4) at(`pages ${u.pages.length}`);
      if (u.asks.length < 18) at(`asks ${u.asks.length}`);
      const sp = [1, 2, 3, 4, 5].map((h) => u.asks.filter((a) => a.hard === h).length).join('/');
      console.log(u.id, u.asks.length, sp);
      if (!icons.has(u.pic)) at('pic ' + u.pic);
      u.pages.forEach((p, i) => {
        if (p.pic && !icons.has(p.pic)) at(`page ${i} pic ${p.pic}`);
        const w = p.text.en.split(/\s+/).length;
        if (w > 50) at(`page ${i} words ${w}`);
        for (const x of p.diagram?.parts ?? []) if (x.x < 0 || x.x > 400 || x.y < 0 || x.y > 300) at(`part ${x.id}`);
      });
      u.asks.forEach((a, i) => {
        if (a.pic && !icons.has(a.pic)) at(`ask ${i} pic ${a.pic}`);
        for (const l of ['af', 'en'] as const) if (new Set([a.a[l], ...a.wrong.map((w) => w[l])]).size !== 4) at(`ask ${i} dup ${l}`);
      });
    }
    expect(bad).toEqual([]);
  });
});
