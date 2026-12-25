import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { UNITS_LIFE60 } from '../src/content/deep/life-60';
import { UNITS_LIFE61 } from '../src/content/deep/life-61';

const noto = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8'));
const icons = new Set([...Object.keys(noto.icons), ...Object.keys(noto.aliases ?? {})]);
const LANGS = ['af', 'en'] as const;
const UNITS = [...UNITS_LIFE60, ...UNITS_LIFE61];
const plain = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/ +/g, ' ').trim();

describe('life skills for Grades 4 and 5', () => {
  it('is ten units, five per file, with unique ids', () => {
    expect([UNITS_LIFE60.length, UNITS_LIFE61.length]).toEqual([5, 5]);
    expect(new Set(UNITS.map((u) => u.id)).size).toBe(10);
    expect(UNITS.every((u) => /^life-i-[a-z0-9-]+$/.test(u.id))).toBe(true);
  });
  it('asks no question twice', () => {
    for (const l of LANGS) expect(new Set(UNITS.flatMap((u) => u.asks.map((a) => a.q[l]))).size).toBe(240);
  });
  for (const u of UNITS) {
    describe(u.id, () => {
      it('is for ages 9–11, with a Life Skills topic of Grade 4 or 5', () => {
        expect(u.ages).toEqual(['9-11']);
        expect(u.caps!.length).toBeGreaterThan(0);
        for (const c of u.caps!) {
          expect([4, 5]).toContain(c.grade);
          expect(c.subject).toBe('Life Skills');
          expect(c.topic).toMatch(/^(Development of the self|Social responsibility|Health and environmental responsibility): /);
        }
      });
      it('has 3–5 pages of 30–90 words, with pictures that exist', () => {
        const pics = [u.pic, ...u.pages.map((p) => p.pic), ...u.asks.map((a) => a.pic)].filter((x): x is string => Boolean(x));
        expect(pics.filter((p) => !icons.has(p))).toEqual([]);
        expect(u.pages.length).toBeGreaterThanOrEqual(3);
        expect(u.pages.length).toBeLessThanOrEqual(5);
        const off = u.pages.flatMap((p) => LANGS.map((l) => ({ p: `${p.title.en} ${l}`, n: p.text[l].trim().split(/\s+/).length })))
          .filter((x) => x.n < 30 || x.n > 90);
        expect(off).toEqual([]);
      });
      it('has 24 asks spread 4/6/6/5/3, each with three other answers and a why', () => {
        expect([1, 2, 3, 4, 5].map((h) => u.asks.filter((a) => a.hard === h).length)).toEqual([4, 6, 6, 5, 3]);
        for (const a of u.asks) {
          expect(a.wrong.length).toBe(3);
          for (const l of LANGS) {
            expect(new Set([a.a[l], ...a.wrong.map((w) => w[l])].map((s) => s.trim())).size, a.q[l]).toBe(4);
            expect(a.why![l].trim().length, a.q[l]).toBeGreaterThan(0);
          }
        }
      });
      it('does not give the answer away by its length or in the question', () => {
        for (const l of LANGS) {
          // (a difference of a letter or two cannot be seen; answers of one or two words are not compared)
          const longest = u.asks.filter((a) => a.a[l].length > 12 && a.a[l].length > Math.max(...a.wrong.map((w) => w[l].length)) + 2);
          expect(longest.length, longest.map((a) => a.a[l]).join(' | ')).toBeLessThanOrEqual(8);
          const far = u.asks.filter((a) => a.a[l].length > 20 && a.a[l].length > 1.4 * Math.max(...a.wrong.map((w) => w[l].length)));
          expect(far.map((a) => a.a[l])).toEqual([]);
          // (a question may list all the choices, such as four cages or four children)
          const inQ = (a: (typeof u.asks)[number], s: string) => ` ${plain(a.q[l])} `.includes(` ${plain(s)} `);
          const told = u.asks.filter((a) => plain(a.a[l]).length > 1 && inQ(a, a.a[l]) && !a.wrong.every((w) => inQ(a, w[l])));
          expect(told.map((a) => a.q[l])).toEqual([]);
        }
      });
      it('uses curled apostrophes and tidy spaces', () => {
        const texts = [u.title, u.blurb, ...u.pages.flatMap((p) => [p.title, p.text, ...(p.fun ? [p.fun] : [])]), ...u.asks.flatMap((a) => [a.q, a.a, ...a.wrong, a.why!])];
        for (const t of texts) for (const l of LANGS) {
          expect(t[l], t[l]).not.toMatch(/['"ʼŉ]| {2}|\s[,.!?;]|^\s|\s$/);
        }
      });
    });
  }
  it('names the South African numbers for help', () => {
    const text = UNITS.flatMap((u) => u.pages.map((p) => p.text.en)).join(' ');
    for (const n of ['116', '10111', '10177', '112']) expect(text).toMatch(new RegExp(`\\b${n}\\b`));
  });
});
