import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { beforeEach, describe, expect, it } from 'vitest';
import {
  getSettings, getValue, listProfiles, listProgress, listRounds, listGameLevels, resetDbForTests, saveProfile, saveRound, saveSettings, setValue, deleteProfile, type Profile,
} from '../src/db';
import { backupFileName, checksumOf, collect, listSnapshots, makeBackup, maybeAutoSnapshot, parseBackup, progressScore, restoreBackup, restoreSnapshot, serialize, takeSnapshot } from '../src/backup';
import { setPin, checkPin } from '../src/pin';

const fresh = () => {
  globalThis.indexedDB = new IDBFactory();
  resetDbForTests();
};
beforeEach(fresh);

const kid = (id: string, name: string, stars = 0): Profile => ({ id, name, animal: 'lion', colour: '#ffd166', lang: 'af', age: '2-3', challenge: 'normal', stars, spent: 0, createdAt: id.length + stars });
const round = (profileId: string, game: string, stars: number, level?: number) => saveRound({
  profileId, game, item: '2-3', stars, level,
  record: { age: '2-3', challenge: 'normal', lang: 'af', tier: 1, total: 5, firstTry: 3, duration: 1000 },
});

async function seed() {
  await saveProfile(kid('pA', 'Anna', 10));
  await saveProfile(kid('pB', 'Ben', 4));
  await round('pA', 'maths', 3, 1);
  await round('pA', 'maths', 2, 2);
  await round('pB', 'letters', 1);
  await setValue('farm2:pA', { coins: 5, marker: 'farm-A' });
  await setValue('zoo1:pA', { dollars: 7 });
  await setValue('time:pB', { days: { '2026-12-01': 600 } });
  await setValue('stickerboard:pA', [{ x: 1 }]);
}

describe('backup file', () => {
  it('round-trips everything onto an empty tablet', async () => {
    await seed();
    await saveSettings({ lang: 'en', music: false });
    const text = serialize(await makeBackup(1_000));
    fresh();
    const parsed = await parseBackup(text);
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(parsed.file.counts).toEqual({ children: 2, rounds: 3 });
    const report = await restoreBackup(parsed.data);
    expect(report.added.sort()).toEqual(['Anna', 'Ben']);
    expect(report.rounds).toBe(3);
    expect((await listProfiles()).map((p) => p.name).sort()).toEqual(['Anna', 'Ben']);
    expect(await listRounds('pA')).toHaveLength(2);
    expect((await listProgress('pA')).length).toBeGreaterThan(0);
    expect(await getValue('farm2:pA')).toEqual({ coins: 5, marker: 'farm-A' });
    expect(await getValue('zoo1:pA')).toEqual({ dollars: 7 });
    expect(await getValue('time:pB')).toEqual({ days: { '2026-12-01': 600 } });
    expect(await getValue('stickerboard:pA')).toEqual([{ x: 1 }]);
    expect((await listGameLevels('pA', '2-3')).maths).toBeDefined();
    // the tablet had no settings of its own: the backup's language is taken
    expect((await getSettings()).lang).toBe('en');
  });

  it('never carries the PIN, the PIN tries or the automatic copies, and keeps this tablet\'s PIN', async () => {
    await setPin('1234');
    await seed();
    await setValue('pinTries', { wrong: 2, until: 0 });
    await takeSnapshot('manual');
    const file = await makeBackup();
    expect(file.payload).not.toContain('pinHash');
    expect(file.payload).not.toContain('pinTries');
    expect(file.payload).not.toContain('snap:');
    const parsed = await parseBackup(serialize(file));
    fresh();
    await setPin('9876');
    if (parsed.ok) await restoreBackup(parsed.data);
    expect(await checkPin('9876')).toBe(true);
    expect(await checkPin('1234')).toBe(false);
  });

  it('notices a changed, cut-off, foreign or too-new file', async () => {
    await seed();
    const file = await makeBackup();
    const text = serialize(file);
    expect((await parseBackup(text)).ok).toBe(true);
    expect(await parseBackup(text.slice(0, text.length - 40))).toEqual({ ok: false, reason: 'unreadable' });
    expect(await parseBackup('')).toEqual({ ok: false, reason: 'unreadable' });
    expect(await parseBackup('garbage {{{')).toEqual({ ok: false, reason: 'unreadable' });
    expect(await parseBackup('[]')).toEqual({ ok: false, reason: 'not-leerland' });
    expect(await parseBackup('{"app":"other"}')).toEqual({ ok: false, reason: 'not-leerland' });
    const tampered = serialize({ ...file, payload: file.payload.replace('Anna', 'Anne') });
    expect(await parseBackup(tampered)).toEqual({ ok: false, reason: 'damaged' });
    expect(await parseBackup(serialize({ ...file, checksum: '0'.repeat(64) }))).toEqual({ ok: false, reason: 'damaged' });
    expect(await parseBackup(serialize({ ...file, format: 99 }))).toEqual({ ok: false, reason: 'newer' });
    expect(await parseBackup(serialize({ ...file, payload: '{"profiles":[]}', ...(await checksumOf('{"profiles":[]}')) }))).toEqual({ ok: false, reason: 'empty' });
  });

  it('a hand-damaged payload with a matching checksum still cannot put garbage into the app', async () => {
    const payload = JSON.stringify({ profiles: [{ id: 'pX', name: 5, stars: 'lots' }, 'junk', null], progress: 'x', rounds: [1], kv: { 'farm2:pX': 'junk', 'tasks:pX': 5, 'stickerboard:pX': {} }, local: { a: 1, 'leerland-maps': 'off' } });
    const text = JSON.stringify({ app: 'leerland', format: 1, createdAt: 1, appVersion: 'x', counts: { children: 1, rounds: 0 }, ...(await checksumOf(payload)), payload });
    const parsed = await parseBackup(text);
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    await restoreBackup(parsed.data);
    const kids = await listProfiles();
    expect(kids).toHaveLength(1);
    expect(kids[0]).toMatchObject({ id: 'pX', name: '?', stars: 0 });
    expect(await getValue('farm2:pX')).toBeUndefined();
  });

  it('file name has the date', () => {
    expect(backupFileName(new Date(2026, 11, 8, 12).getTime())).toBe('leerland-backup-2026-12-08.json');
  });

  it('checksum is stable and sensitive', async () => {
    const a = await checksumOf('abc');
    expect(a).toEqual(await checksumOf('abc'));
    expect(a.checksum).not.toBe((await checksumOf('abd')).checksum);
    expect(a.checksum).toHaveLength(64);
  });
});

describe('restoring merges safely', () => {
  it('never overwrites a child who is further along here; adds what is missing', async () => {
    await seed();
    const text = serialize(await makeBackup());
    const annaThen = (await listProfiles()).find((p) => p.id === 'pA')!.stars;
    // this tablet moves on: Anna gets further, a new round is played, Ben has a different farm
    await saveProfile({ ...kid('pA', 'Anna', 50) });
    await setValue('farm2:pA', { marker: 'newer-farm' });
    await round('pA', 'maths', 3, 3);
    const annaNow = (await listProfiles()).find((p) => p.id === 'pA')!.stars;
    const parsed = await parseBackup(text);
    if (!parsed.ok) throw new Error('parse');
    const r1 = await restoreBackup(parsed.data);
    expect(r1.kept).toContain('Anna');
    expect((await listProfiles()).find((p) => p.id === 'pA')!.stars).toBe(annaNow);
    expect(annaNow).toBeGreaterThan(annaThen);
    expect(await getValue('farm2:pA')).toEqual({ marker: 'newer-farm' });
    // restoring the same file again changes nothing (rounds are not doubled)
    const n = (await listRounds('pA')).length;
    const r2 = await restoreBackup(parsed.data);
    expect(r2.rounds).toBe(0);
    expect((await listRounds('pA')).length).toBe(n);
  });

  it('replaces a child who is behind here with the one from the backup, and keeps their time limit', async () => {
    await seed();
    const text = serialize(await makeBackup());
    const annaThen = (await listProfiles()).find((p) => p.id === 'pA')!.stars;
    await saveProfile({ ...kid('pA', 'Anna', 2), limit: 45 });
    await setValue('farm2:pA', { marker: 'old-farm' });
    const parsed = await parseBackup(text);
    if (!parsed.ok) throw new Error('parse');
    const r = await restoreBackup(parsed.data);
    expect(r.updated).toContain('Anna');
    const anna = (await listProfiles()).find((p) => p.id === 'pA')!;
    expect(anna.stars).toBe(annaThen);
    expect(anna.limit).toBe(45);
    expect(await getValue('farm2:pA')).toEqual({ coins: 5, marker: 'farm-A' });
  });

  it('keeps the best progress row and the furthest levels of both', async () => {
    await seed();
    const text = serialize(await makeBackup());
    await round('pA', 'maths', 3, 2);
    await round('pA', 'maths', 3, 3);
    await round('pA', 'maths', 3, 4);
    const before = (await listGameLevels('pA', '2-3')).maths.reached.normal ?? 0;
    const parsed = await parseBackup(text);
    if (!parsed.ok) throw new Error('parse');
    await restoreBackup(parsed.data);
    expect((await listGameLevels('pA', '2-3')).maths.reached.normal ?? 0).toBeGreaterThanOrEqual(before);
    expect((await listProgress('pA', 'maths'))[0].plays).toBeGreaterThanOrEqual(5);
  });

  it('does not touch children that are not in the backup', async () => {
    await saveProfile(kid('pZ', 'Zed', 9));
    await seed();
    const parsed = await parseBackup(serialize(await makeBackup()));
    fresh();
    await saveProfile(kid('pZ', 'Zed', 9));
    if (parsed.ok) await restoreBackup(parsed.data);
    expect((await listProfiles()).map((p) => p.name).sort()).toEqual(['Anna', 'Ben', 'Zed']);
  });

  it('progress score orders children', () => {
    expect(progressScore(kid('a', 'a', 10))).toBeGreaterThan(progressScore(kid('b', 'b', 3)));
  });
});

describe('automatic copies', () => {
  it('are not made when there are no children', async () => {
    expect(await maybeAutoSnapshot()).toBeNull();
    expect(await listSnapshots()).toEqual([]);
  });

  it('are made about once a day, and only the newest three are kept (plus the one with most progress)', async () => {
    await seed();
    const day = 24 * 3600_000;
    const t0 = Date.now();
    expect(await maybeAutoSnapshot(t0)).not.toBeNull();
    expect(await maybeAutoSnapshot(t0 + 3600_000)).toBeNull();
    for (let i = 1; i <= 5; i++) {
      await saveProfile(kid('pA', 'Anna', 10 + i));
      await maybeAutoSnapshot(t0 + i * day);
    }
    const list = await listSnapshots();
    expect(list.filter((s) => s.reason === 'auto').length).toBeLessThanOrEqual(4);
    expect(list.length).toBeGreaterThanOrEqual(3);
    expect(list[0].at).toBe(t0 + 5 * day);
    // the oldest are gone from storage too
    const keys = new Set(list.map((s) => `snap:${s.id}`));
    const { rawDb } = await import('../src/db');
    const stored = (await (await rawDb()).getAllKeys('kv')).filter((k) => String(k).startsWith('snap:') && k !== 'snap:index');
    expect(stored.length).toBe(keys.size);
  });

  it('a bad load can be undone: a copy from before brings the children back', async () => {
    await seed();
    const info = await takeSnapshot('auto');
    expect(info).toMatchObject({ children: 2 });
    // something deletes a child and damages the other
    await deleteProfile('pA');
    await saveProfile(kid('pB', 'Ben', 0));
    expect((await listProfiles()).map((p) => p.id)).toEqual(['pB']);
    const report = await restoreSnapshot(info!.id);
    expect(report?.added).toContain('Anna');
    const names = (await listProfiles()).map((p) => p.name).sort();
    expect(names).toEqual(['Anna', 'Ben']);
    expect(await getValue('farm2:pA')).toEqual({ coins: 5, marker: 'farm-A' });
    expect((await listProfiles()).find((p) => p.id === 'pB')!.stars).toBe(4);
  });

  it('a restore takes a copy first, so that it can itself be undone', async () => {
    await seed();
    const parsed = await parseBackup(serialize(await makeBackup()));
    if (!parsed.ok) throw new Error('parse');
    await restoreBackup(parsed.data);
    expect((await listSnapshots()).some((s) => s.reason === 'before-restore')).toBe(true);
  });

  it('deleting a child removes every key that belongs to them', async () => {
    await seed();
    await setValue('levels:pA', { 'maths:2-3': { setting: 'normal', reached: { normal: 2 } } });
    await setValue('deep-lessons:pA', { u: 'seen' });
    await deleteProfile('pA');
    for (const k of ['farm2:pA', 'zoo1:pA', 'levels:pA', 'deep-lessons:pA', 'stickerboard:pA']) expect(await getValue(k)).toBeUndefined();
    expect(await getValue('time:pB')).toBeDefined();
  });

  it('collect() leaves out damaged values', async () => {
    await seed();
    await setValue('tasks:pA', 'junk');
    const data = await collect();
    expect(data.kv['tasks:pA']).toBeUndefined();
    expect(data.kv['farm2:pA']).toBeDefined();
  });
});
