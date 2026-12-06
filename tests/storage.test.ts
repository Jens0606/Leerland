import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { beforeEach, describe, expect, it } from 'vitest';
import {
  DEFAULT_SETTINGS, deleteProfile, getProgress, getSettings, listProfiles, listProgress, listRounds, newProfileId,
  resetDbForTests, saveProfile, saveRound, saveSettings, type Profile,
} from '../src/db';
import { checkPin, hasPin, isValidPin, setPin, waitAfterWrongTries } from '../src/pin';

function child(name: string, createdAt: number): Profile {
  return { id: newProfileId(), name, animal: 'lion', colour: '#ffd166', lang: 'af', age: '6-8', challenge: 'normal', stars: 0, spent: 0, createdAt };
}

const round = (profileId: string, game: string, item: string, stars: number, extra: { tier?: number; score?: number } = {}) => saveRound({
  profileId, game, item, stars, ...extra,
  record: { age: '6-8', challenge: 'normal', lang: 'af', tier: 1, total: 7, firstTry: 5, duration: 60_000 },
});

beforeEach(() => {
  // a fresh, empty device for every test
  globalThis.indexedDB = new IDBFactory();
  resetDbForTests();
});

describe('settings', () => {
  it('start with Afrikaans, voice, sounds and the clock allowed', async () => {
    expect(await getSettings()).toEqual(DEFAULT_SETTINGS);
    expect(DEFAULT_SETTINGS).toMatchObject({ lang: 'af', voice: true, sfx: true, timers: true });
  });

  it('are kept', async () => {
    await saveSettings({ lang: 'en', sfx: false });
    resetDbForTests();
    expect(await getSettings()).toMatchObject({ lang: 'en', sfx: false, voice: true });
  });
});

describe('the parent PIN', () => {
  it('is four digits', () => {
    expect(isValidPin('0000')).toBe(true);
    expect(isValidPin('123')).toBe(false);
    expect(isValidPin('12345')).toBe(false);
    expect(isValidPin('12a4')).toBe(false);
  });

  it('opens with the right digits only, and is not stored as it is', async () => {
    expect(await hasPin()).toBe(false);
    expect(await checkPin('1234')).toBe(false);
    await setPin('4071');
    expect(await hasPin()).toBe(true);
    expect(await checkPin('4071')).toBe(true);
    expect(await checkPin('4072')).toBe(false);
    expect(JSON.stringify(await getSettings())).not.toContain('4071');
    await expect(setPin('12')).rejects.toThrow();
  });

  it('can be changed', async () => {
    await setPin('1111');
    await setPin('2222');
    expect(await checkPin('1111')).toBe(false);
    expect(await checkPin('2222')).toBe(true);
  });

  it('makes guessing slow', () => {
    expect(waitAfterWrongTries(1)).toBe(0);
    expect(waitAfterWrongTries(2)).toBe(0);
    expect(waitAfterWrongTries(3)).toBe(15);
    expect(waitAfterWrongTries(4)).toBe(30);
    expect(waitAfterWrongTries(20)).toBe(300);
  });
});

describe('children and their progress', () => {
  it('lists the children in the order they were added', async () => {
    const b = child('B', 2);
    const a = child('A', 1);
    await saveProfile(b);
    await saveProfile(a);
    expect((await listProfiles()).map((p) => p.name)).toEqual(['A', 'B']);
  });

  it('a finished round adds its stars to the child and remembers the best', async () => {
    const p = child('A', 1);
    await saveProfile(p);
    expect((await round(p.id, 'count', '6-8', 2, { tier: 2.5 })).paid).toMatchObject({ points: 2, general: 1 });
    expect((await round(p.id, 'count', '6-8', 3, { tier: 3 })).paid).toMatchObject({ points: 3, general: 1 });
    expect((await round(p.id, 'count', '6-8', 1)).paid).toMatchObject({ points: 1, general: 0 });
    const progress = await getProgress(p.id, 'count', '6-8');
    expect(progress).toMatchObject({ stars: 3, plays: 3, tier: 3 });
    const got = (await listProfiles())[0];
    expect(got.stars).toBe(2);
    expect(Object.values(got.pts ?? {}).reduce((a, b) => a + (b ?? 0), 0)).toBe(6);
    expect(await listRounds(p.id)).toHaveLength(3);
  });

  it('stars are only ever added, never taken away', async () => {
    const p = child('A', 1);
    await saveProfile(p);
    await round(p.id, 'sums', '6-8', 3);
    const after = await round(p.id, 'sums', '6-8', 1);
    expect(after.paid!.points).toBeGreaterThan(0);
    expect((await listProfiles())[0].stars).toBe(1);
    expect((await getProgress(p.id, 'sums', '6-8'))!.stars).toBe(3);
  });

  it('keeps the best score against the clock and says when it is beaten', async () => {
    const p = child('A', 1);
    await saveProfile(p);
    expect(await round(p.id, 'sums', '9-11', 3, { score: 80 })).toMatchObject({ newBest: true, best: 80 });
    expect(await round(p.id, 'sums', '9-11', 3, { score: 60 })).toMatchObject({ newBest: false, best: 80 });
    expect(await round(p.id, 'sums', '9-11', 3, { score: 95 })).toMatchObject({ newBest: true, best: 95 });
    expect(await round(p.id, 'sums', '9-11', 3, { score: 0 })).toMatchObject({ newBest: false, best: 95 });
  });

  it('each letter has its own progress, and each child their own', async () => {
    const a = child('A', 1);
    const b = child('B', 2);
    await saveProfile(a);
    await saveProfile(b);
    await round(a.id, 'letters', 'a', 3);
    await round(a.id, 'letters', 'b', 2);
    await round(b.id, 'letters', 'a', 1);
    expect((await listProgress(a.id, 'letters')).map((x) => `${x.item}${x.stars}`).sort()).toEqual(['a3', 'b2']);
    expect((await listProgress(b.id)).map((x) => `${x.item}${x.stars}`)).toEqual(['a1']);
    expect((await listProfiles()).map((p) => Object.values(p.pts ?? {}).reduce((x, y) => x + (y ?? 0), 0))).toEqual([5, 1]);
  });

  it('removing a child removes everything about that child and nothing else', async () => {
    const a = child('A', 1);
    const b = child('B', 2);
    await saveProfile(a);
    await saveProfile(b);
    await round(a.id, 'count', '6-8', 3);
    await round(b.id, 'count', '6-8', 2);
    await deleteProfile(a.id);
    expect((await listProfiles()).map((p) => p.name)).toEqual(['B']);
    expect(await listProgress(a.id)).toEqual([]);
    expect(await listRounds(a.id)).toEqual([]);
    expect(await listProgress(b.id)).toHaveLength(1);
    expect(await listRounds(b.id)).toHaveLength(1);
  });
});
