import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { beforeEach, describe, expect, it } from 'vitest';
import {
  DEFAULT_SETTINGS, getGameLevels, getProgress, getSettings, getValue, listAllGameLevels, listGameLevels, listProfiles, listProgress, listRounds,
  resetDbForTests, saveProfile, saveRound, setValue, type Profile,
} from '../src/db';
import { loadFarm } from '../src/farm/store';
import { loadPlayTime } from '../src/playtime';
import { loadTaskStore } from '../src/marks/tasks';
import { lessonStatus } from '../src/deep/view';
import { loadChess } from '../src/games/chess/progress';
import { loadZoo } from '../src/zoo/state';
import { cleanKv, sanitizeProfile } from '../src/storage-guard';

const ID = 'pTEST';
const GARBAGE: unknown[] = ['{"half":', 'garbage', 42, -1, 0, NaN, true, false, null, [], [1, 2, 3], ['a'], {}, { days: 'x' }, { days: [1] }, { a: { b: { c: 1 } } }, { wrong: 'x', until: {} }, { reached: 5 }, { stars: 'many' },
  { plots: 'x', jobs: 5, orders: {}, water: 'a', mine: 7, coins: null, animals: 3, buildings: 'q', day: 'x' }, { jobs: [null, 1, 'x'], orders: [null], plots: [null], mine: { grid: 'x' } },
  { shown: 5, marked: 'x' }, { shown: null, marked: [] }, { days: { '2026-01-01': 'x', 'bad': 5 }, bonus: 'x' }, { bots: 'x', puzzles: 5 }, { bots: { 1: 5 }, puzzles: [] },
  { land: [[1]], dollars: 'x', paths: 5, animals: 'a', day: 'q' }, { land: [], dollars: 1, paths: {}, animals: [] }, { 'maths:2-3': 'x' }];

const KEYS = [
  `levels:${ID}`, `farm2:${ID}`, `farm:${ID}`, `zoo1:${ID}`, `zoo1:${ID}:bak`, `time:${ID}`, `chess:${ID}`, `tasks:${ID}`,
  `deep-lessons:${ID}`, `stickerboard:${ID}`, 'pinTries', 'settings',
];

beforeEach(() => {
  globalThis.indexedDB = new IDBFactory();
  resetDbForTests();
});

const child = (): Profile => ({ id: ID, name: 'Tess', animal: 'lion', colour: '#ffd166', lang: 'af', age: '2-3', challenge: 'normal', stars: 3, spent: 0, createdAt: 1 });

describe('garbage in any storage key never stops the app', () => {
  for (const key of KEYS) {
    it(`${key}: every loader survives every kind of garbage`, async () => {
      await saveProfile(child());
      for (const g of GARBAGE) {
        await setValue(key, g);
        await getSettings();
        expect((await listProfiles()).length).toBe(1);
        await listProgress(ID);
        await listRounds(ID);
        await listGameLevels(ID, '2-3');
        await listAllGameLevels(ID);
        await getGameLevels(ID, 'maths', '2-3');
        const farm = await loadFarm(ID);
        expect(typeof farm).toBe('object');
        const pt = await loadPlayTime(ID);
        expect(typeof pt.days).toBe('object');
        const tasks = await loadTaskStore(ID);
        expect(typeof tasks.shown).toBe('object');
        expect(typeof (await lessonStatus(ID))).toBe('object');
        expect((await loadChess(ID)).bots).toBeTypeOf('object');
        const zoo = await loadZoo(ID);
        expect(Array.isArray(zoo.land)).toBe(true);
        // and a round can still be saved on top of it
        await saveRound({ profileId: ID, game: 'maths', item: '2-3', stars: 2, level: 1, record: { age: '2-3', challenge: 'normal', lang: 'af', tier: 1, total: 5, firstTry: 3, duration: 1000 } });
      }
    });
  }
});

describe('damaged records', () => {
  it('settings of the wrong kind fall back to the defaults', async () => {
    for (const g of ['x', 7, null, [], { lang: 'zz', voice: 'yes', voiceSpeed: 99, pinHash: 5 }]) {
      const db = await import('../src/db');
      await db.setValue('settings', g);
      const s = await getSettings();
      expect(s).toMatchObject({ lang: 'af', voice: true, sfx: true, timers: true });
      expect(s.pinHash).toBeUndefined();
      expect(s.voiceSpeed).toBeUndefined();
    }
  });

  it('keeps a good PIN and good fields beside damaged ones', async () => {
    await setValue('settings', { lang: 'en', voice: 'maybe', pinHash: 'abc', pinSalt: 'def', music: false });
    const s = await getSettings();
    expect(s).toMatchObject({ lang: 'en', voice: true, music: false, pinHash: 'abc', pinSalt: 'def' });
    expect(DEFAULT_SETTINGS.lang).toBe('af');
  });

  it('a profile record that is not a child is left out, a damaged one is repaired', () => {
    expect(sanitizeProfile('x')).toBeNull();
    expect(sanitizeProfile({ name: 'no id' })).toBeNull();
    expect(sanitizeProfile(null)).toBeNull();
    const p = sanitizeProfile({ id: 'a', name: 5, animal: 'dragon', colour: 'javascript:1', stars: 'lots', spent: -3, pts: 'x', used: { plant: 'y', animal: 2 }, stickers: 'no', age: 'x' })!;
    expect(p).toMatchObject({ id: 'a', name: '?', animal: 'lion', stars: 0, spent: 0 });
    expect(p.pts).toBeUndefined();
    expect(p.used).toEqual({ animal: 2 });
    expect(p.stickers).toBeUndefined();
    expect(p.colour).toBe('#ffd166');
  });

  it('a truncated profile in the table does not hide the other children', async () => {
    await saveProfile(child());
    await saveProfile({ id: 'pBAD' } as unknown as Profile);
    const db = await import('../src/db');
    const names = (await db.listProfiles()).map((p) => p.id);
    expect(names).toContain(ID);
    expect(names).toContain('pBAD');
    expect((await getProgress(ID, 'maths', '2-3'))).toBeUndefined();
  });

  it('cleanKv keeps good values and drops wrong ones', () => {
    expect(cleanKv('farm2:x', 'str')).toBeUndefined();
    expect(cleanKv('farm2:x', { a: 1 })).toEqual({ a: 1 });
    expect(cleanKv('stickerboard:x', { a: 1 })).toBeUndefined();
    expect(cleanKv('stickerboard:x', [{ a: 1 }, 5])).toEqual([{ a: 1 }]);
    expect(cleanKv('pinTries', { wrong: 'x', until: 5 })).toEqual({ wrong: 0, until: 5 });
    expect(cleanKv('unknown', 'anything')).toBe('anything');
    expect(cleanKv('levels:x', { 'maths:2-3': 5, 'maths:1': { setting: 'normal', reached: {} } })).toEqual({ 'maths:1': { setting: 'normal', reached: {} } });
  });

  it('getValue never returns the wrong kind of value', async () => {
    await setValue(`tasks:${ID}`, 'oops');
    expect(await getValue(`tasks:${ID}`)).toBeUndefined();
  });
});
