import { beforeAll, describe, expect, it } from 'vitest';
import { registerGames } from '../src/games';
import { game, GAMES, offeredAt } from '../src/games/registry';
import { SAY, UI } from '../src/i18n';
import { GRADE_BANDS, bandRange, type Challenge } from '../src/levels';
import { awardMilestone, type Collection } from '../src/content/stickers';
import { dailyPool, dailySpecs } from '../src/daily/pool';
import { STREAK_REWARDS, FREEZE_EARN, addDays, computeStreak, nextReward, planDay, rewardFor, seeded } from '../src/daily/streak';
import { SUBJECTS, subjectOf, subjectReport, trendOf } from '../src/subjects';
import { SUBJECT_NAME, SUBJECT_TIP, subjectLines, suggestion, summaryText } from '../src/subjects-text';
import type { RoundRecord } from '../src/db';
import { allPhrases } from '../src/voice/phrases';

beforeAll(() => {
  registerGames();
  // some question makers look at the test hook of the page
  (globalThis as { window?: unknown }).window ??= {};
});

const TODAY = '2026-03-14';
const back = (n: number) => addDays(TODAY, -n);

describe('the streak', () => {
  it('is nothing before the first day, and one after it', () => {
    expect(computeStreak([], TODAY).current).toBe(0);
    const s = computeStreak([TODAY], TODAY);
    expect(s.current).toBe(1);
    expect(s.doneToday).toBe(true);
  });
  it('counts days in a row, and stays alive until the end of today', () => {
    const s = computeStreak([back(3), back(2), back(1)], TODAY);
    expect(s.current).toBe(3);
    expect(s.doneToday).toBe(false);
    expect(computeStreak([back(3), back(2), back(1), TODAY], TODAY).current).toBe(4);
  });
  it('forgives one missed day with the freeze, and never takes the best away', () => {
    const s = computeStreak([back(5), back(4), back(3), back(1), TODAY], TODAY);
    expect(s.current).toBe(5);
    expect(s.frozen).toEqual([back(2)]);
    expect(s.freezeReady).toBe(false);
  });
  it('a second missed day starts again, the freeze comes back after some days', () => {
    const gap = computeStreak([back(6), back(5), back(4), back(1), TODAY], TODAY);
    expect(gap.current).toBe(2);
    expect(gap.best).toBe(3);
    expect(gap.fresh).toBe(false);
    const days = [back(20), back(19), back(17)];
    const s = computeStreak(days, TODAY);
    expect(s.current).toBe(0);
    expect(s.best).toBe(3);
    expect(s.fresh).toBe(true);
    // a used freeze is earned again after FREEZE_EARN days
    const long = [] as string[];
    for (let i = 0; i < FREEZE_EARN + 3; i++) long.push(back(FREEZE_EARN + 3 - i));
    expect(computeStreak([back(20), ...long.map((d) => d)].filter((d, i, a) => a.indexOf(d) === i), TODAY).freezeReady).toBe(true);
  });
  it('one round a day: days are a set, so more rounds on a day change nothing', () => {
    expect(computeStreak([TODAY, TODAY, TODAY], TODAY).current).toBe(1);
  });
  it('rewards come at 3, 7, 14, 30 and 100 days only', () => {
    expect(STREAK_REWARDS.map((r) => r.days)).toEqual([3, 7, 14, 30, 100]);
    expect(rewardFor(7)?.stars).toBeGreaterThan(0);
    expect(rewardFor(8)).toBeUndefined();
    expect(nextReward(3)?.days).toBe(7);
    expect(nextReward(100)).toBeUndefined();
  });
  it('a streak sticker is won only once per length', () => {
    const col: Collection = {};
    const r = rewardFor(7)!;
    expect(awardMilestone(col, 'daily', r.setting as Challenge, r.days, '2-3', 'girl')).not.toBeNull();
    expect(awardMilestone(col, 'daily', r.setting as Challenge, r.days, '2-3', 'girl')).toBeNull();
    expect(col.daily).toHaveLength(1);
  });
});

describe('the five questions of the day', () => {
  const pool = [
    ...['a1', 'a2', 'a3'].map((id) => ({ id, group: 'maths' })),
    ...['b1', 'b2'].map((id) => ({ id, group: 'science' })),
    { id: 'c1', group: 'life' },
    { id: 'd1', group: 'thinking' },
    { id: 'e1', group: 'english' },
    { id: 'f1', group: 'social' },
  ];
  it('is the same for the same child on the same day, and differs between days and children', () => {
    expect(planDay('p1', TODAY, pool)).toEqual(planDay('p1', TODAY, pool));
    const days = new Set(Array.from({ length: 10 }, (_, i) => planDay('p1', back(i), pool).join()));
    expect(days.size).toBeGreaterThan(5);
    expect(planDay('p1', TODAY, pool)).not.toEqual(planDay('p2', TODAY, pool).slice().reverse());
  });
  it('takes five games from five different subjects when there are that many', () => {
    for (let i = 0; i < 20; i++) {
      const plan = planDay('kid', back(i), pool);
      expect(plan).toHaveLength(5);
      expect(new Set(plan).size).toBe(5);
      const groups = plan.map((id) => pool.find((g) => g.id === id)!.group);
      expect(new Set(groups).size).toBe(5);
    }
  });
  it('fills up from the same subject when there are too few subjects', () => {
    const small = [{ id: 'x', group: 'g' }, { id: 'y', group: 'g' }, { id: 'z', group: 'g' }, { id: 'w', group: 'h' }, { id: 'v', group: 'h' }, { id: 'u', group: 'h' }];
    expect(new Set(planDay('k', TODAY, small)).size).toBe(5);
  });
  it('the seeded numbers repeat', () => {
    const a = seeded(5), b = seeded(5);
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
  });
  it('every age has enough games from several subjects, and each makes a question', () => {
    for (const age of GRADE_BANDS) {
      const specs = dailySpecs(age);
      const p = dailyPool(age, 'en');
      expect(specs.size).toBeGreaterThanOrEqual(10);
      expect(new Set(p.map((g) => g.group)).size).toBeGreaterThanOrEqual(5);
      for (const [id, spec] of specs) {
        expect(offeredAt(game(id)!, age)).toBe(true);
        const [lo] = bandRange(spec.bands, age);
        const q = spec.make(lo, seeded(3), { age, challenge: 'gentle' });
        expect(q.say.length, id).toBeGreaterThan(0);
      }
    }
  });
});

describe('the strings of the feature', () => {
  it('every new child string is in both languages and is on the voice list', () => {
    const phrases = new Set(allPhrases().af.map((p) => p.key));
    for (const k of ['dailyTitle', 'dailyAsk', 'dailyDone', 'dailyInARow', 'continueWhere', 'filterAll'] as const) {
      expect(SAY[k].af.length).toBeGreaterThan(0);
      expect(SAY[k].en.length).toBeGreaterThan(0);
      expect(phrases.has(SAY[k].af)).toBe(true);
    }
    for (const id of SUBJECTS) {
      expect(UI[SUBJECT_NAME[id]].af).toBeTruthy();
      expect(UI[SUBJECT_TIP[id]].en).toBeTruthy();
    }
  });
});

// ----- the report by subject -----

const NOW = new Date(2026, 2, 14, 12).getTime();
const DAY = 86_400_000;
let seq = 0;
function round(g: string, daysAgo: number, firstTry: number, total = 5, extra: Partial<RoundRecord> = {}): RoundRecord {
  return { id: ++seq, profileId: 'p', game: g, item: '6-8', age: '2-3', challenge: 'normal', lang: 'en', tier: 2, total, firstTry, stars: 2, duration: 60_000, at: NOW - daysAgo * DAY, ...extra };
}
const lookup = { island: (id: string) => game(id)?.island, fun: (id: string) => !!game(id)?.fun };

describe('the report by subject', () => {
  it('puts every game into a subject, except the games for two', () => {
    for (const g of GAMES) {
      const s = subjectOf(g.id, g.island, 'en');
      if (g.fun && g.island === 'together') expect(s).toBeNull();
      else expect(s, g.id).not.toBeNull();
    }
  });
  it('knows the subjects of a few games, and language games follow the language played in', () => {
    expect(subjectOf('sums', 'maths', 'en')).toBe('maths');
    expect(subjectOf('science', 'science', 'en')).toBe('science');
    expect(subjectOf('sa', 'social', 'en')).toBe('social');
    expect(subjectOf('history', 'history', 'en')).toBe('history');
    expect(subjectOf('body', 'biology', 'en')).toBe('biology');
    expect(subjectOf('cars', 'technology', 'en')).toBe('technology');
    expect(subjectOf('maps', 'geography', 'en')).toBe('geography');
    expect(subjectOf('deep-life', 'lifeskills', 'en')).toBe('life');
    expect(subjectOf('music', 'arts', 'en')).toBe('creative');
    expect(subjectOf('zulu', 'zulu', 'en')).toBe('zulu');
    expect(subjectOf('bible', 'bible', 'af')).toBe('bible');
    expect(subjectOf('find', 'thinking', 'af')).toBe('thinking');
    expect(subjectOf('vocab', 'english', 'af')).toBe('english');
    expect(subjectOf('language', 'afrikaans', 'af')).toBe('afrikaans');
    expect(subjectOf('language', 'afrikaans', 'en')).toBe('english');
    expect(subjectOf('first', 'reading', 'af')).toBe('reading');
  });
  it('sums rounds, time and accuracy; finds the strongest and the weakest game', () => {
    const rounds = [
      round('sums', 1, 5), round('sums', 2, 5), round('plus', 1, 1), round('plus', 3, 2), round('plus', 5, 1), round('find', 1, 3),
      round('first', 20, 4), round('daily', 1, 5),
    ];
    const stats = subjectReport(rounds, NOW, lookup);
    const maths = stats.find((s) => s.subject === 'maths')!;
    expect(maths.rounds).toBe(5);
    expect(maths.seconds).toBe(300);
    expect(maths.strongest?.game).toBe('sums');
    expect(maths.weakest?.game).toBe('plus');
    expect(maths.last7).toBeCloseTo((5 + 5 + 1 + 2 + 1) / 25);
    expect(stats.find((s) => s.subject === 'thinking')?.rounds).toBe(1);
    // the daily challenge has no subject of its own; 20 days ago is outside the last 7 but inside 30 only for 30 days
    expect(stats.find((s) => s.subject === 'reading')?.last7).toBeNull();
    expect(stats.find((s) => s.subject === 'reading')?.last30).toBeCloseTo(0.8);
    expect(stats.some((s) => s.games.some((g) => g.game === 'daily'))).toBe(false);
    expect(stats.map((s) => SUBJECTS.indexOf(s.subject))).toEqual([...stats.map((s) => SUBJECTS.indexOf(s.subject))].sort((a, b) => a - b));
  });
  it('a trend needs two weeks of data and a real change', () => {
    expect(trendOf(0.9, 0.6)).toBe('up');
    expect(trendOf(0.5, 0.8)).toBe('down');
    expect(trendOf(0.72, 0.7)).toBe('flat');
    expect(trendOf(null, 0.7)).toBeNull();
    const s = subjectReport([round('sums', 10, 2), round('sums', 2, 5)], NOW, lookup)[0];
    expect(s.trend).toBe('up');
  });
  it('knows the hardest setting and which times tables went worst', () => {
    const rounds = [
      round('tables', 3, 1, 5, { item: '7', challenge: 'hard' }), round('tables', 2, 2, 5, { item: '7' }), round('tables', 1, 5, 5, { item: '2' }), round('tables', 1, 2, 5, { item: '8' }),
    ];
    const s = subjectReport(rounds, NOW, lookup)[0];
    expect(s.hardest).toBe('hard');
    expect(s.weakTables).toEqual([7, 8]);
    expect(suggestion(s, 'Lena', (id) => id, 'en')).toContain('7 and 8 times tables');
    expect(suggestion(s, 'Lena', (id) => id, 'af')).toContain('7 en 8');
  });
  it('writes a plain suggestion for each case', () => {
    const name = (id: string) => `<${id}>`;
    const few = subjectReport([round('sums', 1, 5)], NOW, lookup)[0];
    expect(suggestion(few, 'Lena', name, 'en')).toMatch(/Only a few rounds/);
    const weak = subjectReport([round('sums', 1, 5), round('sums', 2, 5), round('plus', 1, 1), round('plus', 2, 1), round('plus', 3, 1)], NOW, lookup)[0];
    expect(suggestion(weak, 'Lena', name, 'en')).toContain('<plus> is the one to practise');
    const good = subjectReport([1, 2, 3, 4].map((d) => round('sums', d, 5)), NOW, lookup)[0];
    expect(suggestion(good, 'Lena', name, 'en')).toMatch(/going well/);
  });
  it('the summary is plain text with a heading, every subject, the suggestion and the CAPS note', () => {
    const stats = subjectReport([round('sums', 1, 5), round('sums', 2, 4), round('find', 1, 3)], NOW, lookup);
    const ctx = { name: 'Lena', age: '6–8', date: '14 March 2026', rounds: 3, time: '3 min', days: 2, l: 'en' as const, gameName: (id: string) => game(id)!.id, step: () => ({ now: 2, min: 1, max: 4 }), minutes: (s: number) => `${Math.round(s / 60)} min` };
    const text = summaryText(stats, ctx);
    expect(text).toContain('Leerland summary for Lena (6–8), 14 March 2026');
    expect(text).toContain('MATHS');
    expect(text).toContain('THINKING & LOGIC');
    expect(text).toContain('Suggestion:');
    expect(text).toContain('CAPS');
    expect(text).not.toMatch(/undefined|NaN|\{/);
    expect(subjectLines(stats[0], ctx).length).toBeGreaterThan(3);
    expect(summaryText(stats, { ...ctx, l: 'af' })).toContain('WISKUNDE');
  });
});
