import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { beforeEach, describe, expect, it } from 'vitest';
import { getGameLevels, getProfile, listRounds, newProfileId, resetDbForTests, saveProfile, setValue, saveRound, type Profile } from '../src/db';
import { normChallenge, normGameLevels, settingsOpen } from '../src/levels';

beforeEach(() => {
  globalThis.indexedDB = new IDBFactory();
  resetDbForTests();
});

describe('saves from the time of five settings', () => {
  it('read veryhard and extreme as hard', () => {
    expect(['gentle', 'normal', 'hard', 'veryhard', 'extreme', 'x', undefined].map(normChallenge)).toEqual(['gentle', 'normal', 'hard', 'hard', 'hard', 'gentle', 'gentle']);
  });
  it('merge the levels reached into hard (the furthest counts) and keep the others', () => {
    const g = normGameLevels({ setting: 'extreme', reached: { gentle: 101, normal: 60, hard: 20, veryhard: 45, extreme: 7 } } as never);
    expect(g).toEqual({ setting: 'hard', reached: { gentle: 101, normal: 60, hard: 45 } });
    expect(settingsOpen(g)).toBe(3);
  });
  it('are changed when loaded: profile, three-star counts, stickers, level maps and rounds', async () => {
    const id = newProfileId();
    const p = { id, name: 'Ann', animal: 'lion', colour: '#fff', lang: 'af', age: '6-8', challenge: 'veryhard', stars: 0, spent: 0, createdAt: 1,
      threes: { gentle: 3, hard: 2, veryhard: 9, extreme: 4 },
      stickers: { sums: [{ theme: 'cars', v: 1, tier: 3, at: 'veryhard:30' }, { theme: 'cars', v: 2, tier: 2, at: 'hard:30' }, { theme: 'cars', v: 3, tier: 3, at: 'extreme:30' }] },
    } as unknown as Profile;
    await saveProfile(p);
    await setValue(`levels:${id}`, { 'sums:6-8': { setting: 'veryhard', reached: { gentle: 30, hard: 12, extreme: 80 } } });
    const got = (await getProfile(id))!;
    expect(got.challenge).toBe('hard');
    expect(got.threes).toEqual({ gentle: 3, hard: 9 });
    expect(got.stickers!.sums.map((s) => s.at)).toEqual([undefined, 'hard:30', undefined]);
    expect(got.stickers!.sums.filter((s) => s.at === 'hard:30')).toHaveLength(1);
    expect((await getGameLevels(id, 'sums', '6-8'))).toEqual({ setting: 'hard', reached: { gentle: 30, hard: 80 } });
    await saveRound({ profileId: id, game: 'sums', item: '6-8', stars: 2, level: 80, record: { age: '6-8', challenge: 'hard', lang: 'af', tier: 1, total: 7, firstTry: 6, duration: 1 } });
    expect((await getGameLevels(id, 'sums', '6-8')).reached.hard).toBe(81);
    expect(await listRounds(id)).toHaveLength(1);
  });
});
