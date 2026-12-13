import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { beforeEach, describe, expect, it } from 'vitest';
import { getValue, newProfileId, deleteProfile, resetDbForTests, saveProfile, setValue, type Profile } from '../src/db';
import { addDollars, isTest, newTestProfile, setDollars } from '../src/testmode';
import { CATS, FENCES, GATE_FACTOR, GROUNDS, ITEMS, PATHS, STAFF_TYPES, landPrice, zooCatalogueNames } from '../src/zoo/catalogue';
import { SPECIES } from '../src/zoo/data';
import { DOLLARS_MAX, dollarsFor } from '../src/zoo/economy';
import { GOALS } from '../src/zoo/goals';
import { START_DOLLARS, loadZoo, mend, newZoo, saveZoo, zooKey, zooRound } from '../src/zoo/state';
import { zooClips } from '../src/zoo/clips';
import { layoutOf } from '../src/zoo/layout';
import { RETIRED } from '../src/zoo/species/retired';
import { speciesOf } from '../src/zoo/data';
import { smallZoo } from './zoo-helpers';

beforeEach(() => {
  globalThis.indexedDB = new IDBFactory();
  resetDbForTests();
});

describe('saving and mending', () => {
  it('a new zoo has the gift, one block of land, a path and the entrance region', () => {
    const z = newZoo(1, 0);
    expect(z.dollars).toBe(START_DOLLARS);
    expect(z.land).toEqual(['0,0']);
    expect(Object.keys(z.paths).length).toBeGreaterThan(2);
    expect(layoutOf(z).exhibits.length).toBe(0);
  });
  it('round-trips through the device and keeps what was built', async () => {
    const z = smallZoo();
    await saveZoo('kid', z);
    const back = await loadZoo('kid');
    expect(back.items.length).toBe(z.items.length);
    expect(back.animals.length).toBe(3);
    expect(back.dollars).toBe(z.dollars);
    expect(layoutOf(back).exhibits.length).toBe(1);
    expect(back.visitors.length).toBe(0);
  });
  it('replaces an animal that left the game with the closest one that stayed, in the zoo and in the book', () => {
    const z = smallZoo();
    const a = z.animals[0];
    a.sp = 'goat';
    z.animals.push({ ...a, id: 9999, sp: 'no-such-animal' });
    z.everKept = ['goat', 'chicken', 'african-lion'];
    z.best = { goat: 80, 'african-lion': 60 };
    z.extra.offer = 'indian-pangolin';
    z.extra.patient = { sp: 'moa', care: 10, day: 1, last: 0 };
    z.extra.released = ['pony', 'horse', 'cheetah'];
    const back = mend(JSON.parse(JSON.stringify(z)));
    expect(back.animals.length).toBe(3);
    expect(back.animals[0].sp).toBe(RETIRED.goat);
    expect(speciesOf(back.animals[0].sp)).toBeTruthy();
    expect([...back.everKept].sort()).toEqual(['african-lion', RETIRED.goat, 'plains-zebra'].sort());
    expect(back.best).toEqual({ 'african-lion': 60 });
    expect(back.extra.offer).toBe('ground-pangolin');
    expect(back.extra.patient?.sp).toBe('dodo');
    expect(back.extra.released).toEqual(['przewalskis-horse', 'cheetah']);
    for (const [from, to] of Object.entries(RETIRED)) { expect(speciesOf(from), from).toBeUndefined(); expect(speciesOf(to), `${from} -> ${to}`).toBeTruthy(); }
  });
  it('mends nonsense and missing parts without throwing', () => {
    for (const raw of [undefined, null, 5, 'x', [], {}, { land: 'no', animals: 7, items: [{}], dollars: -5, price: 'a', paths: 3 }, { v: 99, stars: 17, mood: 'high' }]) {
      const z = mend(raw as never);
      expect(z.land.length).toBeGreaterThan(0);
      expect(z.dollars).toBeGreaterThanOrEqual(0);
      expect(z.stars).toBeGreaterThanOrEqual(1);
      expect(z.stars).toBeLessThanOrEqual(5);
      expect(layoutOf(z).w).toBeGreaterThan(0);
    }
  });
  it('an older save with fewer fields is filled in and keeps its dollars', () => {
    const z = mend({ v: 1, dollars: 1234, land: ['0,0', '1,0'], items: [{ id: 1, kind: 'bench', x: 3, y: 3 }] });
    expect(z.dollars).toBe(1234);
    expect(z.land).toEqual(['0,0', '1,0']);
    expect(z.items.length).toBe(1);
    expect(z.stats.guestsTotal).toBe(0);
    expect(z.nextId).toBeGreaterThan(1);
  });
  it('leaves the farm and other saves alone', async () => {
    await setValue('farm2:kid', { water: 5 });
    await saveZoo('kid', newZoo(1, 0));
    expect(await getValue('farm2:kid')).toEqual({ water: 5 });
    expect(zooKey('kid')).toBe('zoo1:kid');
  });
  it('is removed with the child', async () => {
    const p: Profile = { id: newProfileId(), name: 'A', animal: 'lion', colour: '#fff', lang: 'af', age: '2-3', challenge: 'normal', stars: 0, spent: 0, createdAt: 1 };
    await saveProfile(p);
    await saveZoo(p.id, newZoo(1, 0));
    await deleteProfile(p.id);
    expect(await getValue(zooKey(p.id))).toBeUndefined();
  });
});

describe('dollars from learning', () => {
  it('pay more for more stars and harder settings, and less for repeats', () => {
    expect(dollarsFor(1, 'gentle')).toBeLessThan(dollarsFor(2, 'gentle'));
    expect(dollarsFor(2, 'gentle')).toBeLessThan(dollarsFor(3, 'gentle'));
    expect(dollarsFor(3, 'normal')).toBeGreaterThan(dollarsFor(3, 'gentle'));
    expect(dollarsFor(3, 'hard')).toBeGreaterThan(dollarsFor(3, 'normal'));
    expect(dollarsFor(3, 'normal', 0.25)).toBeLessThan(dollarsFor(3, 'normal', 1) / 3);
    expect(dollarsFor(0, 'hard')).toBe(0);
  });
  it('stay in the range of 50 to 300 for a fresh activity', () => {
    for (const s of [1, 2, 3]) for (const c of ['gentle', 'normal', 'hard'] as const) {
      const d = dollarsFor(s, c);
      expect(d).toBeGreaterThanOrEqual(50);
      expect(d).toBeLessThanOrEqual(DOLLARS_MAX + 60);
    }
    expect(dollarsFor(3, 'hard', 1, 500)).toBeLessThanOrEqual(310);
  });
  it('are put in the zoo, even one that was never opened, and stack up', async () => {
    const a = await zooRound('kid', 3, 'normal');
    const b = await zooRound('kid', 2, 'hard', 0.8);
    const z = await loadZoo('kid');
    expect(z.dollars).toBe(START_DOLLARS + a + b);
    expect(z.stats.learned).toBe(a + b);
    expect(z.stats.rounds).toBe(2);
    expect(await zooRound('kid', 0, 'normal')).toBe(0);
  });
});

describe('test mode', () => {
  it('only the test profile gets free dollars', () => {
    const z = newZoo(1, 0);
    const child: Profile = { id: 'c', name: 'C', animal: 'lion', colour: '#fff', lang: 'af', age: '2-3', challenge: 'normal', stars: 0, spent: 0, createdAt: 1 };
    const parent = newTestProfile({ id: 't', name: 'T', animal: 'owl', colour: '#fff', lang: 'af' });
    expect(isTest(parent)).toBe(true);
    expect(addDollars(child, z, 1000)).toBe(false);
    expect(z.dollars).toBe(START_DOLLARS);
    expect(addDollars(parent, z, 1000)).toBe(true);
    expect(z.dollars).toBe(START_DOLLARS + 1000);
    expect(setDollars(parent, z, 50)).toBe(true);
    expect(z.dollars).toBe(50);
  });
});

describe('catalogue balance', () => {
  it('has many items, and every id is unique, named in both languages and priced', () => {
    for (const list of [ITEMS, PATHS, FENCES, GROUNDS, STAFF_TYPES] as Array<ReadonlyArray<{ id: string; name: { af: string; en: string } }>>) {
      expect(new Set(list.map((x) => x.id)).size).toBe(list.length);
      for (const x of list) {
        expect(x.name.af.length).toBeGreaterThan(1);
        expect(x.name.en.length).toBeGreaterThan(1);
      }
    }
    expect(ITEMS.length).toBeGreaterThanOrEqual(75);
    expect(new Set(ITEMS.map((i) => i.id)).size).toBe(ITEMS.length);
    for (const i of ITEMS) {
      expect(i.price).toBeGreaterThan(0);
      expect(i.w * i.h).toBeGreaterThan(0);
      expect(CATS).toContain(i.cat);
      expect(i.stars).toBeGreaterThanOrEqual(0);
      expect(i.stars).toBeLessThanOrEqual(5);
    }
  });
  it('the starter set can be bought with the gift plus two or three activities', () => {
    const starter = FENCES[0].price * 24 + FENCES[0].price * GATE_FACTOR + GROUNDS[1].price * 16 + 40 /* hollow log */ + GROUNDS.find((g) => g.id === 'water')!.price * 3 /* a little water */
      + SPECIES.filter((s) => s.stars === 0).sort((a, b) => a.price - b.price)[0].price * 3
      + 150 /* toilets */ + 35 /* bench */ + 180 /* stall */;
    expect(starter).toBeLessThan(START_DOLLARS + 3 * dollarsFor(2, 'normal'));
  });
  it('shops and stalls pay back within a few hundred uses (the fees are small: guests are a bonus, learning is the main income)', () => {
    for (const i of ITEMS.filter((x) => x.fee > 0 && (x.cat === 'food' || x.cat === 'shops'))) expect(i.price / i.fee).toBeLessThan(600);
    // (the little stalls pay back much sooner than the big restaurant)
    for (const i of ITEMS.filter((x) => x.fee > 0 && x.cat === 'food' && x.spots === 1)) expect(i.price / i.fee).toBeLessThan(250);
  });
  it('items at higher stars cost more than those at the start, on average', () => {
    const avg = (n: number) => { const l = ITEMS.filter((i) => i.stars === n); return l.reduce((a, b) => a + b.price, 0) / l.length; };
    expect(avg(3)).toBeGreaterThan(avg(0));
  });
  it('land gets dearer but stays within reach', () => {
    expect(landPrice(1)).toBeLessThan(landPrice(2));
    expect(landPrice(100)).toBeLessThanOrEqual(8000);
  });
  it('species: if there are species, the cheap ones are starters and every one has a fact in both languages', () => {
    expect(SPECIES.length).toBeGreaterThan(0);
    expect(SPECIES.some((s) => s.stars === 0 && s.price <= 300)).toBe(true);
    for (const s of SPECIES) {
      expect(s.funAf.length).toBeGreaterThan(5);
      expect(s.funEn.length).toBeGreaterThan(5);
      expect(s.price).toBeGreaterThan(0);
    }
  });
  it('goals have unique ids and pay something sensible', () => {
    expect(new Set(GOALS.map((g) => g.id)).size).toBe(GOALS.length);
    expect(GOALS.length).toBeGreaterThanOrEqual(40);
    for (const g of GOALS) {
      expect(g.dollars).toBeGreaterThan(0);
      expect(g.name.af.length).toBeGreaterThan(3);
    }
  });
  it('the voice list holds the names and facts of the zoo in both languages', () => {
    for (const l of ['af', 'en'] as const) {
      const clips = zooClips(l);
      expect(clips.length).toBeGreaterThan(200);
      expect(clips).toContain(ITEMS[0].name[l]);
      expect(zooCatalogueNames(l).length).toBeGreaterThan(100);
      if (SPECIES[0]) expect(clips).toContain(l === 'af' ? SPECIES[0].funAf : SPECIES[0].funEn);
    }
  });
});
