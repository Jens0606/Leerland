import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { UNITS_LIFE70 } from '../src/content/deep/life-70';
import { UNITS_LIFE71 } from '../src/content/deep/life-71';

const icons = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')).icons as Record<string, unknown>;
const UNITS = [...UNITS_LIFE70, ...UNITS_LIFE71];
const langs = ['af', 'en'] as const;

describe('life-70 and life-71: Life Skills Grade 6 and Life Orientation Grade 7', () => {
  it('has ten units with unique ids and no question twice', () => {
    expect(UNITS_LIFE70.length).toBe(5);
    expect(UNITS_LIFE71.length).toBe(5);
    expect(new Set(UNITS.map((u) => u.id)).size).toBe(10);
    const qs = UNITS.flatMap((u) => u.asks.map((a) => a.q.en));
    expect(new Set(qs).size).toBe(240);
  });
  for (const u of UNITS) {
    it(`${u.id} is well formed`, () => {
      expect(u.id).toMatch(/^life-s-[a-z-]+$/);
      expect(u.ages).toEqual(['9-11']);
      expect(u.caps?.length).toBeGreaterThan(0);
      for (const c of u.caps!) expect(c.subject, c.topic).toBe(c.grade === 6 ? 'Life Skills' : 'Life Orientation');
      expect(u.caps!.every((c) => c.grade === 6 || c.grade === 7)).toBe(true);
      expect(icons[u.pic], u.pic).toBeTruthy();
      expect(u.pages.length).toBeGreaterThanOrEqual(3);
      expect(u.pages.length).toBeLessThanOrEqual(5);
      expect([1, 2, 3, 4, 5].map((h) => u.asks.filter((a) => a.hard === h).length)).toEqual([4, 6, 6, 5, 3]);
      for (const p of u.pages) {
        expect(icons[p.pic!], p.pic).toBeTruthy();
        for (const l of langs) {
          const n = p.text[l].split(/\s+/).filter((w) => /[\p{L}\d]/u.test(w)).length;
          expect(n, `${p.title.en} ${l}`).toBeGreaterThanOrEqual(30);
          expect(n, `${p.title.en} ${l}`).toBeLessThanOrEqual(90);
        }
      }
      for (const a of u.asks) {
        if (a.pic) expect(icons[a.pic], a.pic).toBeTruthy();
        expect(a.wrong.length).toBe(3);
        for (const l of langs) {
          expect(a.why?.[l].trim(), a.q.en).toBeTruthy();
          const all = [a.a[l], ...a.wrong.map((w) => w[l])];
          expect(new Set(all.map((s) => s.toLowerCase())).size, a.q.en).toBe(4);
        }
      }
    });
    it(`${u.id}: the length of an answer does not give it away`, () => {
      for (const l of langs) {
        let longest = 0;
        for (const a of u.asks) {
          const right = a.a[l].length;
          const wrong = a.wrong.map((w) => w[l].length);
          const most = Math.max(...wrong);
          if (right > most) longest++;
          // short answers (numbers, names) may differ by a few letters
          expect(right, `${l} too long: ${a.q.en}`).toBeLessThanOrEqual(Math.max(most * 1.35, most + 8));
          expect(right, `${l} too short: ${a.q.en}`).toBeGreaterThanOrEqual(Math.min(Math.min(...wrong) * 0.6, Math.min(...wrong) - 12));
        }
        expect(longest, `${l}: right answer the longest`).toBeLessThanOrEqual(10);
      }
    });
  }
  it('uses the curled apostrophe and clean spacing, with no bar left over from the compact form', () => {
    const texts = UNITS.flatMap((u) => [
      u.title, u.blurb,
      ...u.pages.flatMap((p) => [p.title, p.text, ...(p.fun ? [p.fun] : [])]),
      ...u.asks.flatMap((a) => [a.q, a.a, ...a.wrong, a.why!]),
    ]).flatMap((b) => [b.af, b.en]);
    expect(texts.filter((s) => /['ʼŉ|]/.test(s) || / {2}|\s[,.!?;:]/.test(s) || s !== s.trim())).toEqual([]);
  });
  it('names the right help lines', () => {
    const nums = new Set(UNITS.flatMap((u) => u.pages.flatMap((p) => p.text.en.match(/\b(?:116|112|10111|10177)\b/g) ?? [])));
    expect([...nums].sort()).toEqual(['10111', '10177', '112', '116']);
  });
});
