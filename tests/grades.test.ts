import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { beforeEach, describe, expect, it } from 'vitest';
import { COURSE_BANDS } from '../src/content/deep/bands';
import { bandsOfUnit, COURSE_META, collectUnits, unitsFor, type Unit } from '../src/content/deep';
import { getGameLevels, getProfile, getProgress, listAllGameLevels, listProfiles, listProgress, listRounds, newProfileId, resetDbForTests, saveProfile, setValue, saveRound, type Profile } from '../src/db';
import { registerGames } from '../src/games';
import { GAMES, ISLANDS, game, gamesFor, offeredAt } from '../src/games/registry';
import { SAY } from '../src/i18n';
import { GRADE_BANDS, GRADE_LABEL, GRADE_SAY, gradeBandOfGrade, isTimed, roundLength } from '../src/levels';

registerGames();

beforeEach(() => {
  globalThis.indexedDB = new IDBFactory();
  resetDbForTests();
});

describe('the grade bands in the app', () => {
  it('have a name in both languages, spoken from the voice list', () => {
    for (const g of GRADE_BANDS) {
      expect(SAY[GRADE_SAY[g]].af).toMatch(/^Graad /);
      expect(SAY[GRADE_SAY[g]].en).toMatch(/^Grades? /);
      expect(GRADE_LABEL[g]).toMatch(/^Gr /);
    }
    expect(SAY.grade1).toEqual({ af: 'Graad 1', en: 'Grade 1' });
    expect(SAY.grade23.en).toBe('Grades 2 and 3');
  });

  it('give no clock at Grade 1, and rounds of 5, 7, 10 and 10 questions', () => {
    expect(GRADE_BANDS.map((g) => isTimed({ age: g, challenge: 'hard' }, true))).toEqual([false, true, true, true]);
    expect(GRADE_BANDS.map(roundLength)).toEqual([5, 7, 10, 10]);
  });

  it('sort a school grade into its band', () => {
    expect([0, 1, 2, 3, 4, 5, 6, 7, 8].map(gradeBandOfGrade)).toEqual(['1', '1', '2-3', '2-3', '4-5', '4-5', '6-7', '6-7', '6-7']);
  });
});

describe('which games a grade band is offered', () => {
  it('gives Grade 1 the games of the old 3-5 and 6-8 bands, except those that need fluent reading', () => {
    const at1 = new Set(GAMES.filter((g) => offeredAt(g, '1')).map((g) => g.id));
    for (const id of ['letters', 'count', 'penpattern', 'first', 'plus', 'digits', 'hear', 'find']) expect(at1.has(id), id).toBe(true);
    for (const id of ['spell', 'sentence', 'gap', 'chess', 'vocab', 'read', 'wordsum', 'stories']) {
      expect(game(id)!.minGrade, id).toBe(2);
      expect(at1.has(id), id).toBe(false);
      expect(offeredAt(game(id)!, '2-3'), id).toBe(true);
    }
  });

  it('gives Grades 2-3 the 6-8 games and Grades 4-7 the 9-11 games', () => {
    for (const g of GAMES) {
      if (g.course) continue;
      expect(offeredAt(g, '2-3'), g.id).toBe(g.ages.includes('6-8'));
      expect(offeredAt(g, '4-5'), g.id).toBe(g.ages.includes('9-11'));
      expect(offeredAt(g, '6-7'), g.id).toBe(g.ages.includes('9-11'));
    }
  });

  it('shows every island at every grade band with something on it, for the older ones too', () => {
    for (const g of GRADE_BANDS) expect(ISLANDS.filter((i) => gamesFor(i.id, g).length > 0).length, g).toBeGreaterThanOrEqual(12);
  });
});

describe('deep course units by grade band', () => {
  const unit = (over: Partial<Unit>): Unit => ({ id: 'u', title: { af: '', en: '' }, blurb: { af: '', en: '' }, pic: 'x', ages: ['6-8'], pages: [], asks: [], ...over });
  const caps = (...grades: number[]) => grades.map((grade) => ({ grade, subject: 'Mathematics', topic: 't' }));

  it('follow the CAPS grades of the unit', () => {
    expect(bandsOfUnit(unit({ caps: caps(1) }))).toEqual(['1']);
    expect(bandsOfUnit(unit({ caps: caps(2, 3) }))).toEqual(['2-3']);
    expect(bandsOfUnit(unit({ caps: caps(3, 4) }))).toEqual(['2-3', '4-5']);
    expect(bandsOfUnit(unit({ caps: caps(4, 5, 6) }))).toEqual(['4-5', '6-7']);
    expect(bandsOfUnit(unit({ caps: caps(7) }))).toEqual(['6-7']);
    expect(bandsOfUnit(unit({ caps: caps(0, 1) }))).toEqual(['1']);
  });

  it('without CAPS references follow the ages of the unit', () => {
    expect(bandsOfUnit(unit({ ages: ['6-8'] }))).toEqual(['2-3']);
    expect(bandsOfUnit(unit({ ages: ['6-8'], id: 'maths-g1-count' }))).toEqual(['1', '2-3']);
    expect(bandsOfUnit(unit({ ages: ['9-11'] }))).toEqual(['4-5', '6-7']);
    expect(bandsOfUnit(unit({ ages: ['6-8', '9-11'] }))).toEqual(['2-3', '4-5', '6-7']);
  });

  it('are listed in COURSE_BANDS for every course (so the island knows its tiles before the units load)', () => {
    const files = import.meta.glob('../src/content/deep/*-*.ts', { eager: true }) as Record<string, Record<string, unknown>>;
    const units = collectUnits(files);
    const courses = COURSE_META.filter((c) => units.get(c.id)?.length).map((c) => ({ id: c.id, title: c.title, pic: c.pic, units: units.get(c.id)! }));
    for (const c of courses) {
      const bands = GRADE_BANDS.filter((g) => unitsFor(c.id, g, courses).length > 0);
      expect(COURSE_BANDS[c.id], c.id).toEqual(bands);
      expect(bands.length, c.id).toBeGreaterThan(0);
      // the course game is offered at exactly those bands
      for (const g of GRADE_BANDS) expect(offeredAt(game(`deep-${c.id}`)!, g), `${c.id} ${g}`).toBe(bands.includes(g));
    }
  });
});

describe('saves from before the grades', () => {
  const old = (age: string, over: Record<string, unknown> = {}) => ({ id: newProfileId(), name: 'Ann', animal: 'lion', colour: '#fff', lang: 'af', age, challenge: 'normal', stars: 0, spent: 0, createdAt: 1, ...over }) as unknown as Profile;

  it('read the age of a profile as a grade band: 3-5 is Grade 1, 6-8 is Grades 2-3, 9-11 is Grades 4-5', async () => {
    const [a, b, c, d] = [old('3-5'), old('6-8'), old('9-11'), old('4-5')];
    for (const p of [a, b, c, d]) await saveProfile(p);
    expect((await getProfile(a.id))!.age).toBe('1');
    expect((await getProfile(b.id))!.age).toBe('2-3');
    expect((await getProfile(c.id))!.age).toBe('4-5');
    expect((await getProfile(d.id))!.age).toBe('4-5');
    expect((await listProfiles()).map((p) => p.age).sort()).toEqual(['1', '2-3', '4-5', '4-5']);
  });

  it('read the stored levels of every game under the new band, the furthest level counting', async () => {
    const p = old('6-8');
    await saveProfile(p);
    await setValue(`levels:${p.id}`, {
      'sums:6-8': { setting: 'normal', reached: { gentle: 101, normal: 12 } },
      'sums:2-3': { setting: 'hard', reached: { gentle: 30, normal: 40 } },
      'count:3-5': { setting: 'gentle', reached: { gentle: 9 } },
      'deep-maths:9-11': { setting: 'gentle', reached: { gentle: 5 } },
    });
    expect(await getGameLevels(p.id, 'sums', '2-3')).toEqual({ setting: 'hard', reached: { gentle: 101, normal: 40 } });
    expect(await getGameLevels(p.id, 'count', '1')).toEqual({ setting: 'gentle', reached: { gentle: 9 } });
    expect((await getGameLevels(p.id, 'deep-maths', '4-5')).reached.gentle).toBe(5);
    expect(Object.keys(await listAllGameLevels(p.id)).sort()).toEqual(['count:1', 'deep-maths:4-5', 'sums:2-3']);
    // a round played now carries on from the old level
    await saveRound({ profileId: p.id, game: 'sums', item: '2-3', stars: 3, level: 101, record: { age: '2-3', challenge: 'gentle', lang: 'af', tier: 1, total: 7, firstTry: 7, duration: 1 } });
    expect((await getGameLevels(p.id, 'sums', '2-3')).reached.gentle).toBe(102);
    expect(Object.keys(await listAllGameLevels(p.id))).not.toContain('sums:6-8');
  });

  it('read old rounds and the stars of each game under the new band', async () => {
    const p = old('9-11');
    await saveProfile(p);
    const rec = { challenge: 'normal' as const, lang: 'af' as const, tier: 1, total: 7, firstTry: 5, duration: 1000 };
    await saveRound({ profileId: p.id, game: 'plus', item: '9-11', stars: 2, record: { ...rec, age: '9-11' as never } });
    await saveRound({ profileId: p.id, game: 'plus', item: '4-5', stars: 3, record: { ...rec, age: '4-5' } });
    expect((await listRounds(p.id)).map((r) => r.age)).toEqual(['4-5', '4-5']);
    expect((await getProgress(p.id, 'plus', '4-5'))!.stars).toBe(3);
    const list = await listProgress(p.id, 'plus');
    expect(list.map((x) => x.item)).toEqual(['4-5']);
    expect(list[0].plays).toBe(2);
    expect(list[0].stars).toBe(3);
  });
});
