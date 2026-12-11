import { describe, expect, it } from 'vitest';
import icons from '@iconify-json/noto/icons.json';
import { UNITS_MATHS30 } from '../src/content/deep/maths-30';
import { UNITS_MATHS31 } from '../src/content/deep/maths-31';
import { UNITS_MATHS32 } from '../src/content/deep/maths-32';
import { UNITS_MATHS1 } from '../src/content/deep/maths-1';
import { UNITS_MATHS2 } from '../src/content/deep/maths-2';
import { UNITS_MATHS3 } from '../src/content/deep/maths-3';
import { UNITS_MATHS4 } from '../src/content/deep/maths-4';
import { UNITS_MATHS5 } from '../src/content/deep/maths-5';
import { CALC, applySpec, evalMath } from '../src/content/deep/mathkit';
import type { Ask, Unit } from '../src/content/deep/kit';

const names = new Set(Object.keys((icons as { icons: Record<string, unknown> }).icons));
const NEW: Unit[] = [...UNITS_MATHS30, ...UNITS_MATHS31, ...UNITS_MATHS32];
const OLD: Unit[] = [...UNITS_MATHS1, ...UNITS_MATHS2, ...UNITS_MATHS3, ...UNITS_MATHS4, ...UNITS_MATHS5];

// ---- arithmetic written inside any text: "a op b = c" must be true ----
const N = String.raw`\d+(?:[  ]\d{3})*(?:,\d+)?`;
const T = String.raw`\(*${N}\)*`;
const EXPR = String.raw`${T}(?:\s*[+−×÷]\s*${T})+`;
const EQ_RIGHT = new RegExp(String.raw`(?<![\d,+−×÷)(]|\d[ \u00a0]|[+−×÷=(]\s*)(${EXPR})\s*=\s*(${N})(?![\d,]|[ \u00a0]\d|\s*[+−×÷(]|[²³]|\s+(?:res|remainder|rem|r)\b)`, 'g');
const EQ_LEFT = new RegExp(String.raw`(?<![\d,+−×÷)(=]|\d[ \u00a0]|[+−×÷=(]\s*)(${N})\s*=\s*(${EXPR})(?![\d,]|[ \u00a0]\d|\s*[+−×÷=]|[²³])`, 'g');
export function badSums(text: string): string[] {
  const s = text.replace(/R(?=\d)/g, '').replace(/ /g, ' ');
  const bad: string[] = [];
  for (const re of [EQ_RIGHT, EQ_LEFT]) {
    re.lastIndex = 0;
    for (const m of s.matchAll(re)) {
      const [lhs, rhs] = re === EQ_RIGHT ? [m[1], m[2]] : [m[2], m[1]];
      try {
        const a = evalMath(lhs), b = evalMath(rhs);
        if (Math.abs(a - b) > 1e-6) bad.push(`${lhs} = ${rhs} (is ${a})`);
      } catch { /* not plain arithmetic */ }
    }
  }
  return bad;
}

const allText = (u: Unit): string[] => {
  const out: string[] = [];
  for (const p of u.pages) { out.push(p.text.af, p.text.en, p.title.af, p.title.en); if (p.fun) out.push(p.fun.af, p.fun.en); for (const d of p.diagram?.parts ?? []) out.push(d.info.af, d.info.en); }
  for (const a of u.asks) { out.push(a.q.af, a.q.en, a.a.af, a.a.en, a.why?.af ?? '', a.why?.en ?? ''); }
  return out;
};

describe('maths coverage units (maths-30 …)', () => {
  it('has unique ids across the whole maths course', () => {
    const ids = [...OLD, ...NEW].map((u) => u.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(NEW.length).toBeGreaterThanOrEqual(12);
  });
  for (const u of NEW) {
    describe(u.id, () => {
      it('is sound', () => {
        expect(u.id.startsWith('maths-')).toBe(true);
        expect(u.pages.length).toBeGreaterThanOrEqual(4);
        expect(u.pages.length).toBeLessThanOrEqual(6);
        expect(u.asks.length).toBeGreaterThanOrEqual(24);
        expect(names.has(u.pic), u.pic).toBe(true);
        expect(u.caps?.length ?? 0).toBeGreaterThan(0);
        expect(u.ages).toEqual(['9-11']);
        const spread = [1, 2, 3, 4, 5].map((h) => u.asks.filter((a) => a.hard === h).length);
        expect(spread.every((n) => n >= 3), spread.join()).toBe(true);
        expect(u.pages.some((p) => p.diagram)).toBe(true);
        for (const p of u.pages) {
          if (p.pic) expect(names.has(p.pic), p.pic).toBe(true);
          expect(p.diagram?.svg.includes('<text') ?? false).toBe(false);
          const n = p.diagram?.parts.length ?? 4;
          expect(n).toBeGreaterThanOrEqual(4);
          expect(n).toBeLessThanOrEqual(8);
          for (const d of p.diagram?.parts ?? []) {
            expect(d.x).toBeGreaterThanOrEqual(0); expect(d.x).toBeLessThanOrEqual(400);
            expect(d.y).toBeGreaterThanOrEqual(0); expect(d.y).toBeLessThanOrEqual(300);
          }
        }
        for (const a of u.asks) {
          if (a.pic) expect(names.has(a.pic), a.pic).toBe(true);
          for (const l of ['af', 'en'] as const) {
            const all = [a.a[l], ...a.wrong.map((w) => w[l])];
            expect(new Set(all).size, a.q.en).toBe(4);
            expect(all.every((s) => s.trim().length > 0)).toBe(true);
            expect(a.q[l].trim().length).toBeGreaterThan(0);
            expect(a.why?.[l]?.trim().length ?? 0).toBeGreaterThan(0);
          }
        }
      });
      it('has no guessable answer length', () => {
        for (const l of ['af', 'en'] as const) {
          const longest = u.asks.filter((a: Ask) => a.a[l].length > Math.max(...a.wrong.map((w) => w[l].length))).length;
          const shortest = u.asks.filter((a: Ask) => a.a[l].length < Math.min(...a.wrong.map((w) => w[l].length))).length;
          expect(longest / u.asks.length, `${l} longest ${longest}`).toBeLessThanOrEqual(0.13);
          expect(shortest / u.asks.length, `${l} shortest ${shortest}`).toBeLessThanOrEqual(0.35);
        }
      });
      it('has correct arithmetic in every computed answer', () => {
        for (const a of u.asks) {
          const info = CALC.get(a);
          if (!info) continue;
          const want = applySpec(evalMath(info.expr), info.spec).replace(/ /g, ' ');
          expect(a.a.en.replace(/ /g, ' '), `${a.q.en} [${info.expr}]`).toBe(want);
          // every number of the expression is stated in the question (or is a well known constant)
          const inQ = a.q.en.replace(/ /g, ' ');
          const nums = info.expr.replace(/ /g, ' ').match(/\d+(?: \d{3})*(?:,\d+)?/g) ?? [];
          for (const n of nums) {
            const ok = inQ.includes(n) || ['2', '3', '4', '5', '6', '7', '10', '12', '24', '60', '100', '1 000', '1', '8', '9'].includes(n);
            expect(ok, `${n} not in: ${a.q.en}`).toBe(true);
          }
        }
      });
      it('has no false sums anywhere in the text', () => {
        const bad = allText(u).flatMap((t) => badSums(t).map((b) => `${b}   <- ${t.slice(0, 60)}`));
        expect(bad).toEqual([]);
      });
    });
  }
});
