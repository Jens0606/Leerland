import { describe, expect, it } from 'vitest';
import { UNITS_MATHS24 } from '../src/content/deep/maths-24';
import icons from '@iconify-json/noto/icons.json';

const names = new Set(Object.keys((icons as { icons: Record<string, unknown> }).icons));
describe('maths-24', () => {
  it('ten units, well formed', () => {
    expect(UNITS_MATHS24.length).toBe(10);
    const bad: string[] = [];
    const ids = new Set<string>();
    for (const u of UNITS_MATHS24) {
      if (ids.has(u.id)) bad.push('dup ' + u.id);
      ids.add(u.id);
      if (u.pages.length < 3 || u.pages.length > 4) bad.push(u.id + ' pages');
      if (u.asks.length < 18) bad.push(u.id + ' asks ' + u.asks.length);
      if (!names.has(u.pic)) bad.push(u.id + ' pic ' + u.pic);
      u.pages.forEach((p) => {
        if (p.pic && !names.has(p.pic)) bad.push(u.id + ' page pic ' + p.pic);
        if (!p.pic && !p.diagram) bad.push(u.id + ' page without picture');
        for (const q of p.diagram?.parts ?? []) if (q.x < 0 || q.x > 400 || q.y < 0 || q.y > 300) bad.push(u.id + ' part ' + q.id);
      });
      const spread = [0, 0, 0, 0, 0, 0];
      u.asks.forEach((a, i) => {
        spread[a.hard]++;
        if (a.pic && !names.has(a.pic)) bad.push(u.id + ' ask pic ' + a.pic);
        for (const l of ['af', 'en'] as const) {
          const all = [a.a[l], ...a.wrong.map((w) => w[l])];
          if (new Set(all).size !== 4 || all.some((t) => !t.trim())) bad.push(`${u.id} ask ${i} ${l} answers`);
          if (a.q[l].length > 190) bad.push(`${u.id} ask ${i} long`);
        }
      });
      console.log(u.id, u.asks.length, spread.slice(1).join('/'));
    }
    expect(bad).toEqual([]);
  });
});
