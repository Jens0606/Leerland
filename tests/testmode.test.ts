import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { beforeEach, describe, expect, it } from 'vitest';
import { listRounds, newProfileId, resetDbForTests, saveProfile, saveRound, type Profile } from '../src/db';
import { newFarm } from '../src/farm/logic';
import { newZoo } from '../src/zoo/state';
import { buyAnimal } from '../src/zoo/actions';
import { FARM_MATS, STUFF } from '../src/farm/mine-data';
import { GOODS, MATS } from '../src/farm/catalogue';
import { PER_GAME } from '../src/content/stickers';
import { power, pay, general, have } from '../src/wallet';
import {
  addPoints, addStars, addStock, addWater, childProfiles, giveALot, isTest, newTestProfile, reportRounds, resetFarm, setFarmLevel,
  addDollars, setDollars, unlockAllZoo, setPoints, setStars, setStock, setUnlockAll, farmLevelOf, stockItems, stockOf, unlockAllFor,
} from '../src/testmode';

function child(name: string): Profile {
  return { id: newProfileId(), name, animal: 'lion', colour: '#ffd166', lang: 'af', age: '2-3', challenge: 'normal', stars: 0, spent: 0, createdAt: 1 };
}
const test = (): Profile => newTestProfile({ id: newProfileId(), name: 'Ouer (toets)', animal: 'owl', colour: '#fff', lang: 'af' });
const play = (profileId: string) => saveRound({
  profileId, game: 'sums', item: '6-8', stars: 3,
  record: { age: '2-3', challenge: 'normal', lang: 'af', tier: 1, total: 7, firstTry: 7, duration: 60_000 },
});

beforeEach(() => {
  globalThis.indexedDB = new IDBFactory();
  resetDbForTests();
});

describe('test profile and reports', () => {
  it('is marked, and the children list leaves it out', () => {
    const list = [child('A'), test(), child('B')];
    expect(isTest(list[1])).toBe(true);
    expect(childProfiles(list).map((p) => p.name)).toEqual(['A', 'B']);
  });

  it('its rounds are tagged and never reach a report, while a child\'s rounds do', async () => {
    const kid = child('Kind');
    const parent = test();
    await saveProfile(kid);
    await saveProfile(parent);
    await play(kid.id);
    await play(parent.id);
    const rk = await listRounds(kid.id);
    const rp = await listRounds(parent.id);
    expect(rk[0].test).toBeUndefined();
    expect(rp[0].test).toBe(true);
    expect(reportRounds(kid, rk)).toHaveLength(1);
    expect(reportRounds(parent, rp)).toEqual([]);
    // even a stray tagged record in a child's list is dropped
    expect(reportRounds(kid, [...rk, { ...rk[0], test: true }])).toHaveLength(1);
  });
});

describe('free currency', () => {
  it('adds and sets general stars and each kind of points, never below what was spent', () => {
    const p = test();
    expect(addStars(p, 50)).toBe(true);
    expect(general(p)).toBe(50);
    setStars(p, 7);
    expect(general(p)).toBe(7);
    for (const k of ['plant', 'animal', 'building', 'decor'] as const) {
      addPoints(p, k, 30);
      expect(have(p, k)).toBe(30);
    }
    setPoints(p, 'plant', 5);
    expect(have(p, 'plant')).toBe(5);
    expect(pay(p, 'plant', 12)).toBe(true); // 5 points + 7 stars
    addStars(p, -1000);
    expect(general(p)).toBe(0);
    expect(power(p, 'animal')).toBe(30);
  });

  it('turns something unaffordable into something affordable', () => {
    const p = test();
    expect(pay(p, 'building', 100)).toBe(false);
    addPoints(p, 'building', 100);
    expect(pay(p, 'building', 100)).toBe(true);
  });

  it('never changes a child\'s purse', () => {
    const kid = child('Kind');
    expect(addStars(kid, 100)).toBe(false);
    expect(addPoints(kid, 'plant', 100)).toBe(false);
    expect(setStars(kid, 100)).toBe(false);
    expect(giveALot(kid, newFarm())).toBe(false);
    expect(kid.stars).toBe(0);
    expect(kid.pts).toBeUndefined();
  });
});

describe('farm tools', () => {
  it('adds and sets water, materials, goods, mine items and the farm level', () => {
    const f = newFarm(1);
    addWater(f, 40);
    expect(f.water).toBe(48);
    const wood = stockItems().find((i) => i.id === 'wood')!;
    addStock(f, wood, 100);
    expect(stockOf(f, wood)).toBe(108);
    setStock(f, wood, 5);
    expect(f.mats.wood).toBe(5);
    const gem = stockItems().find((i) => i.place === 'mine' && STUFF.find((s) => s.id === i.id)!.kind === 'gem')!;
    addStock(f, gem, 3);
    expect(f.mine!.stock[gem.id]).toBe(3);
    expect(f.mine!.found[gem.id]).toBe(3);
    setFarmLevel(f, 12);
    expect(farmLevelOf(f)).toBe(12);
    setFarmLevel(f, 3);
    expect(farmLevelOf(f)).toBe(3);
  });

  it('lists every material, good and mine item once, with farm materials kept on the farm', () => {
    const items = stockItems();
    expect(items.filter((i) => i.place === 'mat')).toHaveLength(MATS.length);
    expect(items.filter((i) => i.place === 'good')).toHaveLength(GOODS.length);
    expect(items.filter((i) => i.place === 'mine').map((i) => i.id)).toEqual(STUFF.filter((s) => !FARM_MATS.has(s.id)).map((s) => s.id));
  });

  it('"give me a lot" adds 1000 of everything and "reset" starts a new farm', () => {
    const p = test();
    const f = newFarm(2);
    expect(giveALot(p, f)).toBe(true);
    expect(general(p)).toBe(1000);
    expect(have(p, 'decor')).toBe(1000);
    expect(f.water).toBeGreaterThanOrEqual(1000);
    for (const it of stockItems()) expect(stockOf(f, it)).toBeGreaterThanOrEqual(1000);
    const fresh = resetFarm();
    expect(fresh.mine).toBeUndefined();
    expect(fresh.mats.wood).toBe(8);
  });
});

describe('unlock everything', () => {
  it('is on only for a test profile that has it switched on', () => {
    const p = test();
    expect(unlockAllFor(p)).toBe(true);
    setUnlockAll(p, false, ['sums']);
    expect(unlockAllFor(p)).toBe(false);
    setUnlockAll(p, true, ['sums']);
    expect(unlockAllFor(p)).toBe(true);
    expect(p.stickers!.sums).toHaveLength(PER_GAME);
  });

  it('never opens anything for a child, even if the flag is somehow stored on the child', () => {
    const kid = child('Kind');
    expect(setUnlockAll(kid, true, ['sums'])).toBe(false);
    expect(kid.stickers).toBeUndefined();
    expect(unlockAllFor(kid)).toBe(false);
    expect(unlockAllFor({ ...kid, unlockAll: true })).toBe(false);
    expect(unlockAllFor(null)).toBe(false);
  });

  it('switching it on for the test profile leaves the children untouched', () => {
    const kid = child('Kind');
    const p = test();
    setUnlockAll(p, true, ['sums']);
    expect(unlockAllFor(kid)).toBe(false);
  });
});

describe('the zoo test tools', () => {
  it('give free dollars and open every star, for the test profile only', () => {
    const p = test();
    const kid = child('Kind');
    const z = newZoo(4, 0);
    expect(addDollars(p, z, 10000)).toBe(true);
    expect(z.dollars).toBe(10600);
    expect(setDollars(p, z, 50)).toBe(true);
    expect(z.dollars).toBe(50);
    expect(addDollars(kid, z, 99999)).toBe(false);
    expect(unlockAllZoo(kid, z)).toBe(false);
    expect(z.bestStars).toBe(1);
    expect(unlockAllZoo(p, z)).toBe(true);
    expect(z.bestStars).toBe(5);
    z.dollars = 100000;
    // a five-star animal is now for sale (it needs a fence, so the answer is about the fence and not about the stars)
    const r = buyAnimal(z, 'african-elephant', 3, 3);
    expect(r.ok === false && r.why).not.toBe('locked');
  });
});
