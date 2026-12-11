import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { UNITS_MATHS50 } from '../src/content/deep/maths-50';
import { UNITS_MATHS51 } from '../src/content/deep/maths-51';
import { UNITS_MATHS52 } from '../src/content/deep/maths-52';
import { UNITS_MATHS53 } from '../src/content/deep/maths-53';
import { UNITS_MATHS54 } from '../src/content/deep/maths-54';
import { UNITS_MATHS55 } from '../src/content/deep/maths-55';
import { UNITS_MATHS56 } from '../src/content/deep/maths-56';
import { UNITS_LIFE50 } from '../src/content/deep/life-50';
import { UNITS_LIFE51 } from '../src/content/deep/life-51';
import { UNITS_LIFE52 } from '../src/content/deep/life-52';
import { UNITS_LIFE53 } from '../src/content/deep/life-53';
import { UNITS_LIFE54 } from '../src/content/deep/life-54';
import { COURSES } from '../src/content/deep/all';
import type { Unit } from '../src/content/deep/kit';

const ICONS = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')).icons as Record<string, unknown>;
const MATHS = [...UNITS_MATHS50, ...UNITS_MATHS51, ...UNITS_MATHS52, ...UNITS_MATHS53, ...UNITS_MATHS54, ...UNITS_MATHS55, ...UNITS_MATHS56];
const LIFE = [...UNITS_LIFE50, ...UNITS_LIFE51, ...UNITS_LIFE52, ...UNITS_LIFE53, ...UNITS_LIFE54];
const langs = ['af', 'en'] as const;

// every "a op b = c" in a text must be true (spaces in thousands are allowed)
const EQ = /(\d[\d ]*(?: [+−×÷] \d[\d ]*)+) = (\d[\d ]*)(?![\d ]*[+−×÷])/g;
const num = (s: string) => Number(s.replace(/ /g, ''));
const evalSide = (s: string): number => {
  const t = s.replace(/ ([+−×÷]) /g, '|$1|').split('|');
  let v = num(t[0]);
  for (let i = 1; i < t.length; i += 2) {
    const n = num(t[i + 1]);
    v = t[i] === '+' ? v + n : t[i] === '−' ? v - n : t[i] === '×' ? v * n : v / n;
  }
  return v;
};

describe('Foundation Phase coverage units (maths-50…56, life-50…54)', () => {
  it('has 35 maths and 37 life units with unique ids', () => {
    expect(MATHS.length).toBe(35);
    expect(LIFE.length).toBe(37);
    const all = COURSES.flatMap((c) => c.units.map((u) => u.id));
    expect(new Set(all).size).toBe(all.length);
  });
  const check = (u: Unit, prefix: string) => {
    it(u.id, () => {
      expect(u.id.startsWith(prefix), 'id prefix').toBe(true);
      expect(u.ages).toEqual(['6-8']);
      expect(u.caps?.length, 'caps').toBeGreaterThan(0);
      expect(ICONS[u.pic], u.pic).toBeTruthy();
      expect(u.pages.length).toBeGreaterThanOrEqual(3);
      expect(u.pages.length).toBeLessThanOrEqual(4);
      expect(u.asks.length).toBeGreaterThanOrEqual(18);
      expect(u.asks.filter((a) => a.hard >= 4).length).toBeLessThanOrEqual(5);
      for (const p of u.pages) {
        expect(p.pic || p.diagram, 'page without picture').toBeTruthy();
        if (p.pic) expect(ICONS[p.pic], p.pic).toBeTruthy();
        for (const l of langs) expect(p.text[l].split(/\s+/).length, `${u.id} page words`).toBeLessThanOrEqual(50);
        for (const q of p.diagram?.parts ?? []) expect(q.x >= 0 && q.x <= 400 && q.y >= 0 && q.y <= 300).toBe(true);
        expect(p.diagram?.svg.includes('<text') ?? false).toBe(false);
      }
      const seen = new Set<string>();
      u.asks.forEach((a, i) => {
        if (a.pic) expect(ICONS[a.pic], a.pic).toBeTruthy();
        expect(seen.has(a.q.en), `duplicate question ${a.q.en}`).toBe(false);
        seen.add(a.q.en);
        expect(a.wrong.length).toBe(3);
        for (const l of langs) {
          const all = [a.a[l], ...a.wrong.map((w) => w[l])];
          expect(new Set(all).size, `${u.id} ask ${i} answers ${l}`).toBe(4);
          expect(a.q[l].length).toBeLessThanOrEqual(190);
          // numbers: every true-looking equation must be right (wrong answers are not checked)
          for (const text of [a.q[l], a.why?.[l] ?? '', a.a[l]]) {
            for (const m of text.matchAll(EQ)) expect(evalSide(m[1]), `${u.id} ask ${i}: ${m[0]}`).toBe(num(m[2]));
          }
        }
      });
      for (const p of u.pages) for (const l of langs) for (const m of p.text[l].matchAll(EQ)) expect(evalSide(m[1]), `${u.id}: ${m[0]}`).toBe(num(m[2]));
    });
  };
  describe('maths', () => MATHS.forEach((u) => check(u, 'maths-g')));
  describe('life', () => LIFE.forEach((u) => check(u, 'life-g-')));
  it('every Foundation Phase unit of maths and life now carries CAPS references', () => {
    const fp = COURSES.filter((c) => c.id === 'maths' || c.id === 'life').flatMap((c) => c.units).filter((u) => u.ages.length === 1 && u.ages[0] === '6-8');
    expect(fp.length).toBeGreaterThanOrEqual(152);
    expect(fp.filter((u) => !u.caps?.length).map((u) => u.id)).toEqual([]);
  });
  it('rounding questions have the right answer', () => {
    const bad: string[] = [];
    for (const u of MATHS) for (const a of u.asks) {
      const m = /^Round (\d[\d ]*) to the nearest 10\.$/.exec(a.q.en);
      if (m && Math.round(num(m[1]) / 10) * 10 !== num(a.a.en)) bad.push(a.q.en);
    }
    expect(bad).toEqual([]);
  });
  it('counting sequences are regular', () => {
    const bad: string[] = [];
    for (const u of MATHS) for (const a of u.asks) {
      const m = /^((?:[\d ]+|__)(?:, (?:[\d ]+|__))+)$/.exec(a.q.en);
      if (!m || !/^[\d ]+$/.test(a.a.en)) continue;
      const v = m[1].split(', ').map((x) => (x.trim() === '__' ? num(a.a.en) : num(x)));
      const d = v[1] - v[0];
      if (!v.every((x, i) => i === 0 || x - v[i - 1] === d)) bad.push(a.q.en);
    }
    expect(bad).toEqual([]);
  });
});
