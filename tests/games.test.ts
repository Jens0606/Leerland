import { describe, expect, it } from 'vitest';
import { WORD_BY_ID } from '../src/content/words';
import { COUNTABLE, COUNT_BANDS, countTask, nearbyNumbers } from '../src/games/count';
import { PATTERN_BANDS, figureRow, numberRow, pictureRow } from '../src/games/patterns';
import { SUM_BANDS, compute, makeSum } from '../src/games/sums';
import { AGE_BANDS, CHALLENGES, tierRange } from '../src/levels';
import { phrasesFor, MAX_SPOKEN_NUMBER } from '../src/voice/phrases';

/** A random-number maker that gives the same numbers every time. */
function seeded(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const MANY = 400;

describe('counting', () => {
  it('uses things the app has a picture and a word for', () => {
    for (const id of COUNTABLE) expect(WORD_BY_ID.has(id), id).toBe(true);
  });

  it('asks about what is on the screen, with the right answer among the choices exactly once', () => {
    const rnd = seeded(1);
    for (let tier = 1; tier <= 6; tier++) {
      for (let i = 0; i < MANY; i++) {
        const task = countTask(tier, rnd);
        const shown = task.groups.reduce((n, g) => n + g.count, 0);
        expect(shown).toBe(task.answer);
        expect(task.choices.filter((c) => c === task.answer)).toHaveLength(1);
        expect(new Set(task.choices).size).toBe(task.choices.length);
        expect(Math.min(...task.choices)).toBeGreaterThanOrEqual(1);
        expect(task.answer).toBeLessThanOrEqual(20);
        expect(task.groups.length).toBe(tier >= 5 ? 2 : 1);
        if (task.groups.length === 2) expect(task.groups[0].word).not.toBe(task.groups[1].word);
      }
    }
  });

  it('stays small for the youngest', () => {
    const rnd = seeded(2);
    for (let i = 0; i < MANY; i++) expect(countTask(1, rnd).answer).toBeLessThanOrEqual(5);
    for (let i = 0; i < MANY; i++) expect(countTask(2, rnd).answer).toBeLessThanOrEqual(10);
    expect(COUNT_BANDS['3-5'][1]).toBeLessThanOrEqual(3);
  });

  it('wrong answers are near the right one, different from it and from each other', () => {
    const rnd = seeded(3);
    for (let answer = 0; answer <= 30; answer++) {
      const wrong = nearbyNumbers(answer, 3, rnd);
      expect(wrong).toHaveLength(3);
      expect(new Set([...wrong, answer]).size).toBe(4);
      for (const n of wrong) {
        expect(n).toBeGreaterThanOrEqual(0);
        expect(Math.abs(n - answer)).toBeLessThanOrEqual(6);
      }
    }
  });
});

describe('sums', () => {
  it('are right, whole, and never below zero, at every step', () => {
    const rnd = seeded(4);
    for (let tier = 1; tier <= 12; tier++) {
      for (let i = 0; i < MANY; i++) {
        const s = makeSum(tier, rnd);
        const result = compute(s.a, s.b, s.op);
        expect(Number.isInteger(result), `${s.a} ${s.op} ${s.b}`).toBe(true);
        expect(result, `${s.a} ${s.op} ${s.b}`).toBeGreaterThanOrEqual(0);
        expect(s.a).toBeGreaterThanOrEqual(0);
        expect(s.b).toBeGreaterThan(0);
        expect(s.answer).toBe(s.missing === 'result' ? result : s.b);
      }
    }
  });

  it('grow with the steps', () => {
    const rnd = seeded(5);
    const largest = (tier: number) => Math.max(...Array.from({ length: MANY }, () => {
      const s = makeSum(tier, rnd);
      return Math.max(s.a, s.b, compute(s.a, s.b, s.op));
    }));
    expect(largest(1)).toBeLessThanOrEqual(10);
    expect(largest(2)).toBeLessThanOrEqual(10);
    expect(largest(3)).toBeLessThanOrEqual(20);
    expect(largest(4)).toBeLessThanOrEqual(99);
    expect(largest(5)).toBeLessThanOrEqual(99);
    expect(largest(8)).toBeLessThanOrEqual(90);
    expect(largest(11)).toBeLessThanOrEqual(999);
    expect(largest(12)).toBeGreaterThan(100);
  });

  it('step 4 needs no carrying or borrowing, step 5 always does', () => {
    const rnd = seeded(6);
    for (let i = 0; i < MANY; i++) {
      const easy = makeSum(4, rnd);
      const hard = makeSum(5, rnd);
      const units = (n: number) => n % 10;
      if (easy.op === '+') expect(units(easy.a) + units(easy.b)).toBeLessThan(10);
      else expect(units(easy.a)).toBeGreaterThanOrEqual(units(easy.b));
      if (hard.op === '+') expect(units(hard.a) + units(hard.b)).toBeGreaterThanOrEqual(10);
      else expect(units(hard.a)).toBeLessThan(units(hard.b));
    }
  });

  it('the first steps only add and take away; times tables come later', () => {
    const rnd = seeded(7);
    for (let tier = 1; tier <= 5; tier++) for (let i = 0; i < 100; i++) expect(['+', '−']).toContain(makeSum(tier, rnd).op);
    for (let tier = 6; tier <= 8; tier++) for (let i = 0; i < 100; i++) expect(makeSum(tier, rnd).op).toBe('×');
  });

  it('the younger children start below the older ones', () => {
    expect(SUM_BANDS['6-8'][0]).toBeLessThan(SUM_BANDS['9-11'][0]);
    expect(SUM_BANDS['9-11'][1]).toBe(12);
    for (const challenge of CHALLENGES) expect(tierRange(SUM_BANDS, { age: '6-8', challenge }).start).toBeLessThanOrEqual(SUM_BANDS['6-8'][1]);
  });
});

describe('patterns', () => {
  it('a turning figure: the answer is among four different poses, once', () => {
    const rnd = seeded(21);
    for (let tier = 2; tier <= 11; tier++) {
      for (let i = 0; i < MANY; i++) {
        const row = figureRow(tier, rnd);
        const key = (p: { a: number; m: boolean }) => `${p.a}${p.m ? 'm' : ''}`;
        expect(row.choices).toHaveLength(4);
        expect(new Set(row.choices.map(key)).size).toBe(4);
        expect(row.choices.filter((c) => key(c) === key(row.answer))).toHaveLength(1);
        expect(row.shown.length).toBeGreaterThanOrEqual(4);
        for (const p of [...row.shown, row.answer]) expect(p.a % 45).toBe(0);
        // only the oldest see figures flipped over
        if (tier < 10) expect([...row.shown, row.answer].every((p) => !p.m)).toBe(true);
        // the young turn in quarters only
        if (tier <= 5) for (const p of [...row.shown, row.answer]) if (tier <= 4) expect(p.a % 90).toBe(0);
      }
    }
  });
  it('a plain turning row goes round by the same step', () => {
    const rnd = seeded(5);
    for (let i = 0; i < MANY; i++) {
      const row = figureRow(3, rnd);
      const all = [...row.shown, row.answer];
      const step = (all[1].a - all[0].a + 360) % 360;
      all.forEach((p, k) => k > 0 && expect((p.a - all[k - 1].a + 360) % 360).toBe(step));
    }
  });
  it('picture rows follow their pattern, and the answer is among the choices once', () => {
    const rnd = seeded(8);
    for (let tier = 1; tier <= 5; tier++) {
      for (let i = 0; i < MANY; i++) {
        const row = pictureRow(tier, rnd);
        const all = [...row.shown, row.answer];
        // some repeating unit of 2 to 4 pictures explains the whole row
        const fits = [2, 3, 4].some((len) => all.every((x, k) => k < len || x === all[k - len]));
        expect(fits, all.join(' ')).toBe(true);
        expect(row.choices.filter((c) => c === row.answer)).toHaveLength(1);
        expect(new Set(row.choices).size).toBe(row.choices.length);
        expect(row.choices.length).toBeGreaterThanOrEqual(3);
        expect(row.shown.length).toBeGreaterThanOrEqual(4);
        expect(row.shown.length).toBeLessThanOrEqual(12);
        if (row.words) for (const id of all) expect(WORD_BY_ID.has(id), id).toBe(true);
      }
    }
  });

  it('the pattern can be seen: every picture of it appears before the question mark', () => {
    const rnd = seeded(9);
    for (let tier = 1; tier <= 5; tier++) {
      for (let i = 0; i < MANY; i++) {
        const row = pictureRow(tier, rnd);
        expect(row.shown, row.shown.join(' ')).toContain(row.answer);
      }
    }
  });

  it('number rows are whole numbers and not too large', () => {
    const rnd = seeded(10);
    for (let tier = 6; tier <= 11; tier++) {
      for (let i = 0; i < MANY; i++) {
        const row = numberRow(tier, rnd);
        expect(row.shown.length).toBeGreaterThanOrEqual(4);
        for (const n of [...row.shown, row.answer]) {
          expect(Number.isInteger(n)).toBe(true);
          expect(n).toBeGreaterThanOrEqual(0);
          expect(n).toBeLessThan(1000);
        }
      }
    }
  });

  it('the easiest number rows count on in equal steps', () => {
    const rnd = seeded(11);
    for (let i = 0; i < MANY; i++) {
      const row = numberRow(6, rnd);
      const all = [...row.shown, row.answer];
      const step = all[1] - all[0];
      expect(step).toBeGreaterThan(0);
      for (let k = 1; k < all.length; k++) expect(all[k] - all[k - 1]).toBe(step);
    }
  });

  it('every age level has steps', () => {
    for (const age of AGE_BANDS) {
      expect(PATTERN_BANDS[age][0]).toBeLessThanOrEqual(PATTERN_BANDS[age][1]);
    }
    expect(PATTERN_BANDS['3-5'][1]).toBeLessThanOrEqual(5); // pictures only
    expect(PATTERN_BANDS['9-11'][0]).toBeGreaterThanOrEqual(6); // numbers only
  });
});

describe('what the games say', () => {
  it('the voice can count as far as the counting game goes', () => {
    for (const lang of ['af', 'en'] as const) {
      const keys = new Set(phrasesFor(lang).map((p) => p.key));
      for (let n = 0; n <= 20; n++) expect(keys.has(String(n))).toBe(true);
      expect(MAX_SPOKEN_NUMBER).toBeGreaterThanOrEqual(100);
    }
  });
});
