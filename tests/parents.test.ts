import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { beforeEach, describe, expect, it } from 'vitest';
import { deleteProfile, getValue, newProfileId, resetDbForTests, saveProfile, type Profile, type Progress, type RoundRecord } from '../src/db';
import { registerGames } from '../src/games';
import { GAMES, ISLANDS } from '../src/games/registry';
import { LANGS, SAY, UI } from '../src/i18n';
import { AGE_BANDS } from '../src/levels';
import { TUNES, hertz, tuneFor, type Tune } from '../src/music';
import {
  LIMITS, WARN_SECONDS, addTime, dayOf, grant, lastDays, loadPlayTime, mendPlayTime, minutesText, newPlayTime, savePlayTime, secondsLeft, shouldWarn,
  timeIsUp, usedToday, warned,
} from '../src/playtime';
import { PLAY_SCREENS } from '../src/playclock';
import { ENOUGH, RECENT, moodOf, recentScore, report, type GameInfo } from '../src/progress';
import { allPhrases } from '../src/voice/phrases';

const NOON = new Date(2026, 2, 14, 12, 0, 0).getTime();
const DAY = 86_400_000;

describe('play time', () => {
  it('by default there is no limit at all', () => {
    let t = newPlayTime();
    t = addTime(t, 5 * 3600, NOON);
    expect(secondsLeft(t, undefined, NOON)).toBeNull();
    expect(secondsLeft(t, 0, NOON)).toBeNull();
    expect(timeIsUp(t, undefined, NOON)).toBe(false);
    expect(shouldWarn(t, undefined, NOON)).toBe(false);
    expect(LIMITS[0]).toBe(0);
  });

  it('counts the time of each day by itself, on the tablet\'s own calendar', () => {
    let t = newPlayTime();
    t = addTime(t, 600, NOON);
    t = addTime(t, 300, NOON + 60_000);
    t = addTime(t, 120, NOON + DAY);
    expect(usedToday(t, NOON)).toBe(900);
    expect(usedToday(t, NOON + DAY)).toBe(120);
    expect(usedToday(t, NOON + 2 * DAY)).toBe(0);
    // just before and just after midnight are different days
    const late = new Date(2026, 2, 14, 23, 59, 30).getTime();
    expect(dayOf(late)).not.toBe(dayOf(late + 60_000));
    expect(dayOf(NOON)).toBe('2026-03-14');
  });

  it('with a limit the time runs out, and a new day starts fresh', () => {
    let t = newPlayTime();
    t = addTime(t, 29 * 60, NOON);
    expect(secondsLeft(t, 30, NOON)).toBe(60);
    expect(timeIsUp(t, 30, NOON)).toBe(false);
    t = addTime(t, 60, NOON);
    expect(secondsLeft(t, 30, NOON)).toBe(0);
    expect(timeIsUp(t, 30, NOON)).toBe(true);
    // a round that was finished after the end does not make it negative
    t = addTime(t, 200, NOON);
    expect(secondsLeft(t, 30, NOON)).toBe(0);
    expect(timeIsUp(t, 30, NOON + DAY)).toBe(false);
    expect(secondsLeft(t, 30, NOON + DAY)).toBe(30 * 60);
  });

  it('warns once, two minutes before the end', () => {
    let t = newPlayTime();
    t = addTime(t, 27 * 60, NOON);
    expect(shouldWarn(t, 30, NOON)).toBe(false);
    t = addTime(t, 61, NOON);
    expect(secondsLeft(t, 30, NOON)).toBeLessThanOrEqual(WARN_SECONDS);
    expect(shouldWarn(t, 30, NOON)).toBe(true);
    t = warned(t, NOON);
    expect(shouldWarn(t, 30, NOON)).toBe(false);
    // not when the time is already up, and again the next day
    t = addTime(t, 5 * 60, NOON);
    expect(shouldWarn(t, 30, NOON)).toBe(false);
    t = addTime(t, 28.5 * 60, NOON + DAY);
    expect(shouldWarn(t, 30, NOON + DAY)).toBe(true);
  });

  it('a parent can allow more for today: minutes from now, or no limit', () => {
    let t = newPlayTime();
    t = addTime(t, 30 * 60 + 90, NOON); // the round was finished: a little over
    expect(timeIsUp(t, 30, NOON)).toBe(true);
    const more = grant(t, 15, NOON, 30);
    expect(secondsLeft(more, 30, NOON)).toBe(15 * 60);
    expect(timeIsUp(more, 30, NOON)).toBe(false);
    // allowing more twice adds up, and the child is warned again near the new end
    let again = addTime(more, 15 * 60, NOON);
    expect(timeIsUp(again, 30, NOON)).toBe(true);
    again = grant(again, 30, NOON, 30);
    expect(secondsLeft(again, 30, NOON)).toBe(30 * 60);
    again = addTime(again, 28.5 * 60, NOON);
    expect(shouldWarn(again, 30, NOON)).toBe(true);
    // tomorrow the extra is gone
    expect(secondsLeft(again, 30, NOON + DAY)).toBe(30 * 60);
    const free = grant(t, 'free', NOON, 30);
    expect(secondsLeft(free, 30, NOON)).toBeNull();
    expect(timeIsUp(free, 30, NOON)).toBe(false);
    expect(timeIsUp(addTime(free, 31 * 60, NOON + DAY), 30, NOON + DAY)).toBe(true);
  });

  it('gives the last seven days, oldest first, with empty days as zero', () => {
    let t = newPlayTime();
    t = addTime(t, 600, NOON - 6 * DAY);
    t = addTime(t, 60, NOON - 2 * DAY);
    t = addTime(t, 900, NOON);
    t = addTime(t, 999, NOON - 9 * DAY);
    const days = lastDays(t, NOON, 7);
    expect(days.map((d) => d.seconds)).toEqual([600, 0, 0, 0, 60, 0, 900]);
    expect(days[6].day).toBe(dayOf(NOON));
    expect(days[0].day).toBe(dayOf(NOON - 6 * DAY));
  });

  it('forgets days older than five weeks, and mends what an older version stored', () => {
    let t = newPlayTime();
    for (let i = 0; i < 60; i++) t = addTime(t, 60, NOON + i * DAY);
    expect(Object.keys(t.days)).toHaveLength(35);
    expect(usedToday(t, NOON + 59 * DAY)).toBe(60);
    expect(usedToday(t, NOON)).toBe(0);
    expect(mendPlayTime(undefined)).toEqual({ days: {}, bonusDay: undefined, bonus: undefined, freeDay: undefined, warnedDay: undefined });
    const mended = mendPlayTime({ days: { '2026-03-14': 12.6, nonsense: 5, '2026-03-15': -3 } as Record<string, number> });
    expect(mended.days).toEqual({ '2026-03-14': 13 });
    expect(addTime(newPlayTime(), 0, NOON).days).toEqual({});
    expect(addTime(newPlayTime(), -5, NOON).days).toEqual({});
  });

  it('writes minutes the way a parent reads them', () => {
    expect(minutesText(0)).toBe('0 min');
    expect(minutesText(12 * 60)).toBe('12 min');
    expect(minutesText(65 * 60)).toBe('1 h 05 min');
    expect(minutesText(120 * 60)).toBe('2 h 00 min');
  });

  it('time counts on the child\'s screens only: not on the first screen or in the parents\' area', () => {
    for (const s of ['start', 'map', 'island', 'game', 'farm']) expect(PLAY_SCREENS.has(s)).toBe(true);
    for (const s of ['profiles', 'parents', 'progress', 'welcome', 'timeup']) expect(PLAY_SCREENS.has(s)).toBe(false);
  });
});

describe('play time on the device', () => {
  beforeEach(() => {
    globalThis.indexedDB = new IDBFactory();
    resetDbForTests();
  });

  const child = (): Profile => ({ id: newProfileId(), name: 'Toets', animal: 'lion', colour: '#fff', lang: 'af', age: '6-8', challenge: 'normal', stars: 0, spent: 0, createdAt: 1 });

  it('is stored for each child by itself, and removed with the child', async () => {
    const a = child();
    const b = child();
    await saveProfile(a);
    await saveProfile(b);
    await savePlayTime(a.id, addTime(newPlayTime(), 300, NOON));
    expect(usedToday(await loadPlayTime(a.id), NOON)).toBe(300);
    expect(usedToday(await loadPlayTime(b.id), NOON)).toBe(0);
    await deleteProfile(a.id);
    expect(await getValue(`time:${a.id}`)).toBeUndefined();
    expect(usedToday(await loadPlayTime(a.id), NOON)).toBe(0);
  });
});

// ----- progress -----

let nextAt = 1_000_000;
function round(game: string, firstTry: number, total: number, more: Partial<RoundRecord> = {}): RoundRecord {
  nextAt += 60_000;
  return { profileId: 'p', game, item: '6-8', age: '6-8', challenge: 'normal', lang: 'af', tier: 3, total, firstTry, stars: firstTry / total >= 0.85 ? 3 : firstTry / total >= 0.6 ? 2 : 1, duration: 90_000, at: nextAt, ...more };
}

const INFO: GameInfo[] = [
  { id: 'letters', island: 'letters', picker: true },
  { id: 'sounds', island: 'letters', bands: { '3-5': [1, 3], '6-8': [2, 5], '9-11': [5, 5] } },
  { id: 'count', island: 'numbers', bands: { '3-5': [1, 3], '6-8': [3, 6], '9-11': [6, 6] } },
  { id: 'sums', island: 'numbers', bands: { '3-5': [1, 1], '6-8': [1, 4], '9-11': [4, 9] } },
  { id: 'maze', island: 'thinking', bands: { '3-5': [1, 3], '6-8': [3, 6], '9-11': [5, 9] } },
];

describe('the parents\' progress view', () => {
  it('has nothing to say about a child who has not played', () => {
    const r = report([], [], INFO);
    expect(r).toMatchObject({ rounds: 0, seconds: 0, stars: 0, days: 0, lastAt: 0, islands: [], strong: [], practise: [] });
  });

  it('sums up rounds, time and stars for each game and each island, in the order of the islands', () => {
    const rounds = [round('sums', 7, 7), round('count', 5, 7), round('sums', 6, 7), round('sounds', 2, 7), round('maze', 3, 3)];
    const r = report(rounds, [], INFO);
    expect(r.rounds).toBe(5);
    expect(r.seconds).toBe(5 * 90);
    expect(r.islands.map((i) => i.island)).toEqual(['letters', 'numbers', 'thinking']);
    const numbers = r.islands[1];
    expect(numbers.games.map((g) => g.game)).toEqual(['count', 'sums']);
    expect(numbers.rounds).toBe(3);
    expect(numbers.stars).toBe(numbers.games.reduce((sum, g) => sum + g.stars, 0));
    expect(r.stars).toBe(rounds.reduce((sum, x) => sum + x.stars, 0));
    const sums = numbers.games[1];
    expect(sums.rounds).toBe(2);
    expect(sums.accuracy).toBeCloseTo(13 / 14);
    expect(sums.lastAt).toBe(rounds[2].at);
  });

  it('says what goes well and what could use practice, from the last five rounds', () => {
    // sums: was hard long ago, goes well now
    const rounds = [
      ...Array.from({ length: 4 }, () => round('sums', 1, 7)),
      ...Array.from({ length: RECENT }, () => round('sums', 7, 7)),
      round('count', 2, 7), round('count', 3, 7), round('count', 2, 7),
      round('sounds', 5, 7), round('sounds', 5, 7),
      round('maze', 3, 3),
    ];
    const r = report(rounds, [], INFO);
    const by = Object.fromEntries(r.islands.flatMap((i) => i.games).map((g) => [g.game, g]));
    expect(by.sums.mood).toBe('well');
    expect(by.count.mood).toBe('practice');
    expect(by.sounds.mood).toBe('steady');
    // one round is too early to tell, however well it went
    expect(by.maze.mood).toBe('new');
    expect(r.strong).toEqual(['sums']);
    expect(r.practise).toEqual(['count']);
    expect(ENOUGH).toBeGreaterThan(1);
  });

  it('judges the writing games by their stars when there are no questions', () => {
    expect(recentScore([round('letters', 0, 0, { stars: 3 }), round('letters', 0, 0, { stars: 3 })])).toBe(1);
    expect(recentScore([round('letters', 0, 0, { stars: 1 }), round('letters', 0, 0, { stars: 2 })])).toBe(0.25);
    expect(recentScore([])).toBeNull();
    expect(moodOf(5, 0.9)).toBe('well');
    expect(moodOf(5, 0.6)).toBe('steady');
    expect(moodOf(5, 0.3)).toBe('practice');
    expect(moodOf(1, 1)).toBe('new');
    expect(moodOf(9, null)).toBe('new');
  });

  it('shows the step of difficulty within the steps of the age level that was played', () => {
    const r = report([round('sums', 6, 7, { tier: 2 }), round('sums', 7, 7, { tier: 9, age: '9-11' })], [], INFO);
    expect(r.islands[0].games[0].step).toEqual({ now: 9, min: 4, max: 9 });
    const young = report([round('sums', 6, 7, { tier: 3.4 })], [], INFO);
    expect(young.islands[0].games[0].step).toEqual({ now: 3, min: 1, max: 4 });
    // a step outside the level (a level was changed) is kept inside it
    expect(report([round('sums', 6, 7, { tier: 8 })], [], INFO).islands[0].games[0].step).toEqual({ now: 4, min: 1, max: 4 });
  });

  it('counts the different letters of a writing game', () => {
    const rounds = [round('letters', 1, 1, { item: 'a' }), round('letters', 1, 1, { item: 'b' }), round('letters', 1, 1, { item: 'a' })];
    const progress = ['a', 'b', 'c'].map((item) => ({ key: `p|letters|${item}`, profileId: 'p', game: 'letters', item, stars: 3, plays: 1, updatedAt: 1 }) as Progress);
    const r = report(rounds, progress, INFO);
    expect(r.islands[0].games[0].items).toBe(3);
    expect(r.islands[0].games[0].step).toBeUndefined();
  });

  it('counts the days on which was played, and leaves out games that no longer exist', () => {
    const base = new Date(2026, 2, 14, 10).getTime();
    const rounds = [round('sums', 5, 7, { at: base }), round('sums', 5, 7, { at: base + 3_600_000 }), round('count', 5, 7, { at: base + DAY }), round('gone', 5, 7, { at: base + 3 * DAY })];
    const r = report(rounds, [], INFO);
    expect(r.days).toBe(3);
    expect(r.rounds).toBe(3);
    expect(r.islands.flatMap((i) => i.games).map((g) => g.game)).toEqual(['count', 'sums']);
  });

  it('every game of the app can be shown: the question games know their steps for every age', () => {
    registerGames();
    for (const g of GAMES) {
      expect(ISLANDS.some((i) => i.id === g.island), g.id).toBe(true);
      if (g.bands) for (const age of AGE_BANDS) expect(g.bands[age][0], `${g.id} ${age}`).toBeLessThanOrEqual(g.bands[age][1]);
    }
    const withSteps = GAMES.filter((g) => g.bands).map((g) => g.id);
    expect(withSteps).toEqual(expect.arrayContaining(['count', 'sums', 'first', 'last', 'maze', 'robot', 'logic']));
  });
});

// ----- wording and music -----

describe('wording for play time and progress', () => {
  it('what the child hears about play time is in the voice list, in both languages', () => {
    const phrases = allPhrases();
    for (const lang of LANGS) {
      const keys = phrases[lang].map((x) => x.key);
      for (const key of ['timeSoon', 'timeOver'] as const) expect(keys, `${lang} ${key}`).toContain(SAY[key][lang]);
    }
  });

  it('every text for grown-ups exists in both languages, with the same placeholders', () => {
    for (const [key, pair] of Object.entries(UI)) {
      const holes = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort().join(' ');
      expect(pair.af.trim().length, key).toBeGreaterThan(0);
      expect(pair.en.trim().length, key).toBeGreaterThan(0);
      expect(holes(pair.af), key).toBe(holes(pair.en));
    }
  });
});

describe('the music', () => {
  const tunes = Object.entries(TUNES) as Array<[string, Tune]>;

  it('plays on the map and the farm, and is quiet in a game and in the parents\' area', () => {
    expect(tuneFor('map')).toBe('map');
    expect(tuneFor('island')).toBe('map');
    expect(tuneFor('profiles')).toBe('map');
    expect(tuneFor('farm')).toBe('farm');
    for (const quiet of ['game', 'parents', 'progress', 'timeup', 'welcome']) expect(tuneFor(quiet), quiet).toBeNull();
  });

  it.each(tunes)('the tune "%s" is a loop of whole bars, calm, and within a gentle range', (_name, tune) => {
    expect(tune.steps % 16).toBe(0);
    expect(tune.bpm).toBeGreaterThanOrEqual(70);
    expect(tune.bpm).toBeLessThanOrEqual(120);
    expect(tune.melody.length).toBeGreaterThan(20);
    expect(tune.bass.length).toBeGreaterThan(10);
    for (const [step, pitch, length] of [...tune.melody, ...tune.bass]) {
      expect(Number.isInteger(step) && step >= 0 && step < tune.steps).toBe(true);
      expect(length).toBeGreaterThan(0);
      // nothing shrill and nothing a tablet's little loudspeaker cannot play
      expect(hertz(pitch)).toBeGreaterThan(75);
      expect(hertz(pitch)).toBeLessThan(1100);
    }
    // the melody stays above the bass
    expect(Math.min(...tune.melody.map((n) => n[1]))).toBeGreaterThan(Math.min(...tune.bass.map((n) => n[1])));
    // there is a breath at the end of the loop before it starts again
    expect(tune.melody.every((n) => n[0] < tune.steps - 4)).toBe(true);
  });

  it('knows its notes', () => {
    expect(hertz(69)).toBe(440);
    expect(hertz(57)).toBeCloseTo(220);
    expect(hertz(60)).toBeCloseTo(261.63, 1);
  });
});
