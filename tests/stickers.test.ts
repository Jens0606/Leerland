import { describe, expect, it } from 'vitest';
import { PER_GAME, THEMES, TIER_OF, award, countOf, themesFor, type Collection } from '../src/content/stickers';
import { CHALLENGES, GRADE_BANDS } from '../src/levels';

describe('stickers', () => {
  it('have a collection of fifty for every game', () => {
    expect(PER_GAME).toBe(50);
    const col: Collection = {};
    for (let i = 0; i < 50; i++) expect(award(col, 'count', 'gentle', '2-3', 'girl')?.index).toBe(i);
    expect(col.count).toHaveLength(50);
    expect(countOf(col)).toBe(50);
  });

  it('start grey on the easy level and are better at harder levels', () => {
    expect(CHALLENGES.map((c) => TIER_OF[c])).toEqual([0, 1, 2]);
    const col: Collection = {};
    const tiers = CHALLENGES.map((c) => award(col, 'sums', c, '4-5', 'boy')!.sticker.tier);
    expect(tiers).toEqual([0, 1, 2]);
  });

  it('are made better when a collection is full: the weakest one first, never worse', () => {
    const col: Collection = {};
    for (let i = 0; i < 50; i++) award(col, 'count', 'gentle', '2-3', 'boy');
    expect(award(col, 'count', 'gentle', '2-3', 'boy')).toBeNull();
    const up = award(col, 'count', 'normal', '2-3', 'boy')!;
    expect(up.upgraded).toBe(true);
    expect(up.sticker.tier).toBe(1);
    expect(col.count.filter((s) => s.tier === 1)).toHaveLength(1);
    for (let i = 0; i < 49; i++) award(col, 'count', 'normal', '2-3', 'boy');
    expect(col.count.every((s) => s.tier === 1)).toBe(true);
    expect(award(col, 'count', 'normal', '2-3', 'boy')).toBeNull();
    expect(award(col, 'count', 'hard', '2-3', 'boy')!.sticker.tier).toBe(2);
  });

  it('are themed by age and by girl or boy', () => {
    expect(themesFor('1', 'girl')).toEqual(['axo', 'ice']);
    expect(themesFor('4-5', 'girl')).toContain('pop');
    expect(themesFor('4-5', 'girl')).toContain('glow');
    expect(themesFor('2-3', 'boy')).toEqual(['cars', 'trucks', 'dinos', 'robots']);
    expect(themesFor('4-5', 'boy')).toEqual(['robots', 'rockets', 'heroes', 'trucks']);
    // not said: both
    const both = themesFor('2-3', undefined);
    expect(both).toEqual(expect.arrayContaining(['ice', 'cars']));
    expect(new Set(themesFor('2-3', 'other'))).toEqual(new Set([...themesFor('2-3', 'girl'), ...themesFor('2-3', 'boy')]));
    // every theme is named in both languages and used by some age
    for (const t of THEMES) expect(t.af && t.en).toBeTruthy();
    const used = new Set(GRADE_BANDS.flatMap((a) => (['girl', 'boy'] as const).flatMap((g) => themesFor(a, g))));
    expect([...used].sort()).toEqual(THEMES.map((t) => t.id).sort());
  });

  it('look different from each other within a collection', () => {
    const col: Collection = {};
    for (let i = 0; i < 50; i++) award(col, 'letters', 'gentle', '4-5', 'girl');
    const seen = new Set(col.letters.map((s) => `${s.theme}:${s.v % 40}`));
    expect(seen.size).toBeGreaterThanOrEqual(35);
  });

  it('are kept apart for each game, and the same every time', () => {
    const a: Collection = {};
    const b: Collection = {};
    award(a, 'count', 'gentle', '2-3', 'girl');
    award(b, 'count', 'gentle', '2-3', 'girl');
    expect(a).toEqual(b);
    award(a, 'sums', 'gentle', '2-3', 'girl');
    expect(Object.keys(a).sort()).toEqual(['count', 'sums']);
  });
});
