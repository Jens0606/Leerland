import { describe, expect, it } from 'vitest';
import { AGE_BANDS, tierRange } from '../src/levels';
import { COMMON_BANDS, COMMON_STEPS, afterHints, commonPool, commonTask } from '../src/games/category';
import { FREE_BANDS, FREE_STEPS, freePool } from '../src/games/freehand';
import { group } from '../src/content/groups';
import { phrasesFor } from '../src/voice/phrases';
import { LANGS } from '../src/i18n';

function seeded(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

describe('what do they share?', () => {
  it('every step has at least ten blocks, holding all the letters of the word', () => {
    const rnd = seeded(2);
    for (const l of LANGS) {
      for (let tier = 1; tier <= 7; tier++) {
        for (let i = 0; i < 40; i++) {
          const task = commonTask(l, tier, rnd);
          expect(task.blocks.length).toBeGreaterThanOrEqual(10);
          expect(task.blocks.length).toBeGreaterThanOrEqual(COMMON_STEPS[tier][2]);
          const need = new Map<string, number>();
          for (const c of task.text) need.set(c, (need.get(c) ?? 0) + 1);
          for (const [c, n] of need) expect(task.blocks.filter((b) => b === c).length, `${task.text} ${c}`).toBeGreaterThanOrEqual(n);
          // the word is not handed over ready-made
          expect(task.blocks.slice(0, task.text.length).join('')).not.toBe(task.text);
        }
      }
    }
  });

  it('the three pictures are different things of the group', () => {
    const rnd = seeded(7);
    for (const l of LANGS) {
      for (let i = 0; i < 60; i++) {
        const task = commonTask(l, 1 + (i % 7), rnd);
        expect(new Set(task.pictures).size).toBe(3);
        for (const p of task.pictures) expect(group(task.group).words).toContain(p);
      }
    }
  });

  it('there is a word to spell at every step of every age level', () => {
    for (const l of LANGS) {
      for (const age of AGE_BANDS) {
        const [lo, hi] = COMMON_BANDS[age];
        for (let tier = lo; tier <= hi; tier++) expect(commonPool(l, tier).length, `${l} ${age} ${tier}`).toBeGreaterThan(0);
      }
    }
  });

  it('every hint takes 30% off, and something is always left', () => {
    expect([0, 1, 2, 3, 4, 9].map(afterHints)).toEqual([1, 0.7, 0.4, 0.1, 0.1, 0.1]);
  });

  it('all the words it says have voice clips', () => {
    for (const l of LANGS) {
      const keys = new Set(phrasesFor(l).map((p) => p.key));
      for (let tier = 1; tier <= 7; tier++) for (const c of commonPool(l, tier)) expect(keys.has(c.text), c.text).toBe(true);
    }
  });
});

describe('write it yourself', () => {
  it('there are words at every step of every age level, in both languages', () => {
    for (const l of LANGS) {
      for (const age of ['6-8', '9-11'] as const) {
        const [lo, hi] = FREE_BANDS[age];
        for (let tier = lo; tier <= hi; tier++) expect(freePool(l, tier).length, `${l} ${age} ${tier}`).toBeGreaterThan(5);
      }
    }
    expect(FREE_STEPS[7][1]).toBeGreaterThanOrEqual(FREE_STEPS[1][0]);
    void tierRange;
  });
});
