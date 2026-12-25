import { describe, expect, it } from 'vitest';
import { TOPICS } from '../src/content/knowledge';
import { knowQuiz, upperTask } from '../src/games/know';
import { givesAway } from '../src/ui/readopts';

const rnd = () => { let s = 11; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };
const with7 = TOPICS.filter((t) => t.upper);
const MIN: Record<string, number> = { science: 80, animals: 80, life: 80, earth: 60, body: 32, nature: 32, space: 32 };

describe('the questions of Grades 4 to 7 in the short subject games', () => {
  for (const tp of with7) {
    it(`${tp.id}: enough for each grade band, filled in and with four different answers`, () => {
      for (const g of [4, 6] as const) {
        const mine = tp.upper!.filter((u) => u.g === g);
        expect(mine.length, `Grade ${g}`).toBeGreaterThanOrEqual(MIN[tp.id]);
        const hard = mine.filter((u) => u.hard).length;
        expect(hard / mine.length, `hard share Grade ${g}`).toBeGreaterThanOrEqual(0.35);
        expect(hard / mine.length, `hard share Grade ${g}`).toBeLessThanOrEqual(0.6);
      }
      for (const l of ['af', 'en'] as const) {
        const seen = new Set<string>();
        let longest = 0;
        for (const u of tp.upper!) {
          const all = [u.a, ...u.wrong].map((x) => x[l]);
          expect(u.wrong.length).toBe(3);
          expect(u.q[l]?.trim() && all.every((x) => x?.trim()), u.q.en).toBeTruthy();
          expect(new Set(all.map((x) => x.toLowerCase())).size, u.q.en).toBe(4);
          for (const x of [u.q[l], ...all]) {
            expect(x, u.q.en).not.toMatch(/ {2}|^ | $|\|/);
            expect(x, 'curled apostrophe').not.toMatch(/['‘]/);
          }
          expect(u.q[l].length, u.q.en).toBeLessThanOrEqual(150);
          for (const x of all) expect(x.length, u.q.en).toBeLessThanOrEqual(64);
          expect(seen.has(u.q[l]), `twice: ${u.q[l]}`).toBe(false);
          seen.add(u.q[l]);
          expect(givesAway([u.q[l]], all.map((x) => [x]), 0), `names its answer: ${u.q[l]}`).toBe(false);
          if (all.slice(1).every((x) => x.length < all[0].length)) longest++;
        }
        expect(longest / tp.upper!.length, `the right answer is the longest too often (${l})`).toBeLessThanOrEqual(0.4);
      }
    });
  }

  it('gives an older child only these questions, and the hard ones on the last step', () => {
    for (const tp of with7) {
      const r = rnd();
      const share = (hard: boolean) => { let n = 0; for (let i = 0; i < 300; i++) if (upperTask(tp, 6, hard, r)!.hard) n++; return n / 300; };
      expect(share(true)).toBeGreaterThan(0.65);
      expect(share(false)).toBeLessThan(0.25);
      const spec = knowQuiz(tp.id);
      const qs = new Set(tp.upper!.filter((u) => u.g === 4).flatMap((u) => [u.q.en, u.q.af]));
      for (let i = 0; i < 40; i++) expect(qs.has(spec.make(4, r, { age: '4-5', challenge: 'normal' }).say[0] as string)).toBe(true);
    }
  });

  it('starts Grades 2-3 with questions and not with tapping pictures, and never asks an older child to tap the picture', () => {
    for (const id of ['science', 'life', 'animals', 'earth', 'body', 'nature', 'space']) {
      const b = knowQuiz(id).bands;
      expect(b['6-8']).toEqual([2, 5]);
      expect(b['9-11'][0]).toBe(4);
    }
  });
});
