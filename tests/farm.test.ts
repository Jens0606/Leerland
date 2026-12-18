import 'fake-indexeddb/auto';
import { IDBFactory } from 'fake-indexeddb';
import { readFileSync } from 'node:fs';
import { beforeEach, describe, expect, it } from 'vitest';
import {
  CROP, CROPS, GOOD, GOODS, KIND, KINDS, MAX_LEVEL, MEDALS, ORDERS_LEVEL, RECIPES, plotPrice,
  farmNames, farmPics, kind, pointsFor,
} from '../src/farm/catalogue';
import {
  JOB_SLOTS, ORDER_SLOTS, ROUND_WATER, buyPlot, canBuy, canCook, canDeliver, canStore, claimJob, collect, cook, creditRound, deliver,
  farmLevel, feed, fillJobs, fillOrders, fits, harvest, has, house, levelOf, makeOrder, medalsWon, mend, move, newFarm, news, nextHouse, nextPlot,
  lacking, placeNew, plant, plotsForSale, priceOf, rain, reachable, shopList, store, thirst, tractor, unstore, upgradeHouse, water,
  type Farm, type PlayContext,
} from '../src/farm/logic';
import { timing } from '../src/farm/logic';

// these tests are about the rules: plants grow at once (the timers have their own tests)
timing.scale = 0;
import { hasArt } from '../src/farm/art';
import { farmRound, loadFarm, playContext, saveFarm } from '../src/farm/store';
import { deleteProfile, newProfileId, resetDbForTests, saveProfile, type Profile } from '../src/db';
import { registerGames } from '../src/games';
import { GAMES, offeredAt } from '../src/games/registry';
import { GRADE_BANDS } from '../src/levels';
import { LANGS, SAY } from '../src/i18n';
import { allPhrases } from '../src/voice/phrases';

const noto = JSON.parse(readFileSync('node_modules/@iconify-json/noto/icons.json', 'utf8')) as { icons: Record<string, unknown>; aliases?: Record<string, unknown> };
const hasPicture = (name: string) => name in noto.icons || name in (noto.aliases ?? {});

/** A random-number maker that always gives the same row, so that a test fails the same way twice. */
function seeded(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const CTX: PlayContext = { islands: ['letters', 'numbers', 'thinking'], games: 12 };

/** Farm points that bring a farm to exactly this level. */
function pointsToReach(level: number): number {
  let xp = 0;
  for (let l = 1; l < level; l++) xp += pointsFor(l);
  return xp;
}

const first = (farm: Farm, kindId: string) => farm.items.find((i) => i.kind === kindId)!;

/** The first free place where this kind fits. */
function spot(farm: Farm, kindId: string): { x: number; y: number } | null {
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) if (fits(farm, kind(kindId), x, y)) return { x, y };
  return null;
}

describe('the catalogue of the farm', () => {
  it('has unique ids, and a name in both languages for everything', () => {
    expect(new Set(GOODS.map((g) => g.id)).size).toBe(GOODS.length);
    expect(new Set(KINDS.map((k) => k.id)).size).toBe(KINDS.length);
    for (const x of [...GOODS, ...KINDS]) {
      expect(x.name.af.trim().length, x.id).toBeGreaterThan(0);
      expect(x.name.en.trim().length, x.id).toBeGreaterThan(0);
    }
  });
  it('has a picture for everything: from the picture set, or one of its own drawings', () => {
    for (const p of farmPics()) expect(hasPicture(p), `picture ${p}`).toBe(true);
    for (const k of KINDS) if (k.pic.startsWith('art:')) expect(hasArt(k.pic.slice(4)), k.id).toBe(true);
    expect(hasArt('field')).toBe(true);
  });
  it('has every name and every sentence of the farm in the voice list, in both languages', () => {
    for (const lang of LANGS) {
      const spoken = new Set(allPhrases()[lang].map((p) => p.key));
      for (const name of farmNames(lang)) expect(spoken.has(name), `${lang}: ${name}`).toBe(true);
      const mine = Object.entries(SAY).filter(([key]) => /^(farm|note|cat)[A-Z]/.test(key));
      expect(mine.length).toBeGreaterThan(40);
      for (const [key, text] of mine) expect(spoken.has(text[lang]), `${lang}: ${key}`).toBe(true);
    }
  });
  it('lets crops, animals and recipes refer only to goods that exist and can be made', () => {
    for (const c of CROPS) expect(GOOD.has(c.id), c.id).toBe(true);
    const growable = new Set<string>(CROPS.map((c) => c.id));
    for (const k of KINDS) if (k.fruit) growable.add(k.fruit);
    for (const k of KINDS) {
      if (k.fruit) expect(GOOD.has(k.fruit), k.id).toBe(true);
      if (k.eats) expect(growable.has(k.eats) || KINDS.some((o) => o.makes === k.eats), `${k.id} eats ${k.eats}`).toBe(true);
      if (k.makes) expect(GOOD.has(k.makes), k.id).toBe(true);
      if (k.next) expect(KIND.has(k.next), k.id).toBe(true);
    }
    const makeable = new Set<string>([...growable, ...KINDS.filter((k) => k.makes).map((k) => k.makes!)]);
    for (const r of RECIPES) {
      expect(GOOD.has(r.id), r.id).toBe(true);
      for (const [g] of r.needs) expect(makeable.has(g), `${r.id} needs ${g}`).toBe(true);
    }
    // every good comes from somewhere
    for (const g of GOODS) expect(makeable.has(g.id) || RECIPES.some((r) => r.id === g.id), g.id).toBe(true);
  });
  it('never asks an animal for food that is unlocked later than the animal itself', () => {
    const levelOfGood = (good: string): number => {
      const crop = CROP.get(good);
      if (crop) return crop.level;
      const from = KINDS.filter((k) => k.fruit === good || k.makes === good).map((k) => k.level);
      return Math.min(...from);
    };
    for (const k of KINDS) if (k.eats) expect(levelOfGood(k.eats), `${k.id} eats ${k.eats}`).toBeLessThanOrEqual(k.level);
    for (const r of RECIPES) for (const [g] of r.needs) expect(levelOfGood(g), `${r.id} needs ${g}`).toBeLessThanOrEqual(r.level);
  });
  it('unlocks something new at most levels, and nothing beyond the last level', () => {
    const levels = new Set<number>([...KINDS.map((k) => k.level), ...CROPS.map((c) => c.level), ...RECIPES.map((r) => r.level)]);
    for (const l of levels) expect(l).toBeLessThanOrEqual(MAX_LEVEL);
    let empty = 0;
    for (let l = 2; l <= MAX_LEVEL; l++) if (!levels.has(l)) empty++;
    expect(empty).toBe(0);
  });
  it('sells land without end, dearer with every plot that is owned', () => {
    for (let n = 1; n < 60; n++) expect(plotPrice(n + 1)).toBeGreaterThan(plotPrice(n));
    expect(plotPrice(1)).toBe(10);
    expect(plotPrice(50)).toBeGreaterThan(2000);
  });
  it('asks more farm points for every next level', () => {
    for (let l = 2; l < MAX_LEVEL; l++) expect(pointsFor(l)).toBeGreaterThan(pointsFor(l - 1));
    expect(levelOf(0).level).toBe(1);
    expect(levelOf(pointsFor(1) - 1).level).toBe(1);
    expect(levelOf(pointsFor(1)).level).toBe(2);
    expect(levelOf(pointsToReach(MAX_LEVEL)).level).toBe(MAX_LEVEL);
    expect(levelOf(10 ** 9)).toEqual({ level: MAX_LEVEL, into: 0, need: 0 });
  });
  it('has medals that can all be won', () => {
    expect(new Set(MEDALS.map((m) => m.id)).size).toBe(MEDALS.length);
    const most: Record<string, number> = { level: MAX_LEVEL, plots: Infinity, workers: Infinity, gathered: Infinity, pens: Infinity, animals: Infinity, kinds: KINDS.length };
    for (const m of MEDALS) expect(m.goal, m.id).toBeLessThanOrEqual(most[m.stat] ?? Infinity);
  });
});

describe('a new farm', () => {
  it('starts with a tent, one field, one chicken in a fenced pen, a little corn, water and wood, on one piece of land', () => {
    const farm = newFarm(5);
    expect(farm.plots).toEqual(['0,0']);
    const made = farm.items.map((i) => i.kind);
    for (const k of ['chicken', 'field', 'tent', 'gate']) expect(made).toContain(k);
    expect(made.filter((k) => k === 'fence').length).toBeGreaterThan(8);
    expect(farm.mats.wood).toBeGreaterThan(0);
    expect(farm.water).toBeGreaterThan(0);
    expect(farm.goods.corn).toBeGreaterThan(0);
    expect(farmLevel(farm)).toBe(1);
    expect(house(farm).id).toBe('tent');
    for (const i of farm.items) expect(fits(farm, kind(i.kind), i.x, i.y, i.id), i.kind).toBe(true);
  });
  it('is what comes back for nothing, for nonsense and for a farm of another version', () => {
    const same = (a: Farm) => ({ ...a, seed: 1 });
    expect(same(mend(undefined))).toEqual(same(newFarm()));
    expect(same(mend({} as Partial<Farm>))).toEqual(same(newFarm()));
    expect(same(mend({ v: 1 } as unknown as Partial<Farm>))).toEqual(same(newFarm()));
  });
  it('keeps a stored farm, fills in what is missing and drops things the app no longer knows', () => {
    const farm = newFarm();
    farm.water = 3;
    farm.items.push({ id: 99, kind: 'dragon', x: 9, y: 4 });
    farm.goods.gold = 4;
    const raw = JSON.parse(JSON.stringify(farm)) as Partial<Farm>;
    delete (raw as { stats?: unknown }).stats;
    const back = mend(raw);
    expect(back.water).toBe(3);
    expect(back.items.some((i) => i.kind === 'dragon')).toBe(false);
    expect(back.goods.gold).toBeUndefined();
    expect(back.stats.harvests).toBe(0);
  });
});

describe('fields and trees', () => {
  it('grow only with water: plant, water as often as the crop needs, harvest', () => {
    const farm = newFarm();
    const field = first(farm, 'field');
    expect(thirst(field)).toBe(-1);
    expect(water(farm, field.id)).toBe('no');
    expect(plant(farm, field.id, 'carrot')).toBe(true);
    expect(plant(farm, field.id, 'corn')).toBe(false); // something is growing already
    const need = CROP.get('carrot')!.water;
    expect(thirst(field)).toBe(need);
    expect(harvest(farm, field.id)).toBeNull();
    const before = farm.water;
    for (let i = 0; i < need; i++) expect(water(farm, field.id)).toBe('ok');
    expect(farm.water).toBe(before - need);
    expect(thirst(field)).toBe(0);
    expect(water(farm, field.id)).toBe('no');
    const gain = harvest(farm, field.id)!;
    expect(gain).toMatchObject({ good: 'carrot', count: CROP.get('carrot')!.gives });
    expect(farm.goods.carrot).toBe(gain.count);
    expect(farm.xp).toBe(gain.xp);
    expect(farm.stats.harvests).toBe(1);
    expect(thirst(field)).toBe(-1); // empty again
  });
  it('stop when the water is finished, and nothing is lost', () => {
    const farm = newFarm();
    const field = first(farm, 'field');
    plant(farm, field.id, 'corn');
    farm.water = 1;
    expect(water(farm, field.id)).toBe('ok');
    expect(water(farm, field.id)).toBe('dry');
    expect(farm.water).toBe(0);
    expect(field.crop).toBe('corn');
    expect(field.stage).toBe(1);
  });
  it('do not take a crop of a later level', () => {
    const farm = newFarm();
    expect(plant(farm, first(farm, 'field').id, 'pineapple')).toBe(false);
    farm.xp = pointsToReach(CROP.get('pineapple')!.level);
    expect(plant(farm, first(farm, 'field').id, 'pineapple')).toBe(true);
  });
  it('give fruit from a tree again and again', () => {
    const farm = newFarm();
    farm.xp = pointsToReach(3);
    farm.water = 50;
    const at = spot(farm, 'appletree')!;
    const tree = placeNew(farm, kind('appletree'), at.x, at.y)!;
    for (let turn = 0; turn < 2; turn++) {
      const need = thirst(tree);
      expect(need).toBeGreaterThan(0);
      for (let i = 0; i < need; i++) expect(water(farm, tree.id)).toBe('ok');
      expect(harvest(farm, tree.id)).toMatchObject({ good: 'apple' });
    }
    expect(farm.goods.apple).toBe(2 * (kind('appletree').gives ?? 1));
  });
  it('give one more with a silo', () => {
    const farm = newFarm();
    const field = first(farm, 'field');
    farm.items.push({ id: farm.nextId++, kind: 'silo', x: 8, y: 5 });
    plant(farm, field.id, 'carrot');
    for (let i = 0; i < CROP.get('carrot')!.water; i++) water(farm, field.id);
    expect(harvest(farm, field.id)!.count).toBe(CROP.get('carrot')!.gives + 1);
  });
});

describe('animals', () => {
  it('eat what the farm has grown and then have something to collect', () => {
    const farm = newFarm();
    const hen = first(farm, 'chicken');
    const corn = farm.goods.corn;
    expect(collect(farm, hen.id)).toBeNull();
    expect(feed(farm, hen.id)).toEqual({ ok: true, xp: 0, pet: false });
    expect(farm.goods.corn).toBe(corn - 1);
    expect(hen.ready).toBe(true);
    expect(feed(farm, hen.id)).toEqual({ ok: false, why: 'ready' });
    expect(collect(farm, hen.id)).toMatchObject({ good: 'egg', count: 1 });
    expect(farm.goods.egg).toBe(1);
    expect(farm.stats.produce).toBe(1);
    expect(hen.ready).toBe(false);
  });
  it('stay hungry when there is nothing to give them', () => {
    const farm = newFarm();
    farm.goods = {};
    expect(feed(farm, first(farm, 'chicken').id)).toEqual({ ok: false, why: 'hungry' });
    expect(feed(farm, first(farm, 'field').id)).toEqual({ ok: false, why: 'no' });
  });
  it('that are pets give farm points when they are fed', () => {
    const farm = newFarm();
    farm.items.push({ id: farm.nextId++, kind: 'rabbit', x: 8, y: 5 });
    farm.goods.carrot = 1;
    const result = feed(farm, first(farm, 'rabbit').id);
    expect(result).toEqual({ ok: true, xp: kind('rabbit').xp, pet: true });
    expect(farm.xp).toBe(kind('rabbit').xp);
    expect(farm.goods.carrot).toBe(0);
  });
  it('give one more with a barn', () => {
    const farm = newFarm();
    farm.shed.barn = 1; // even put away, the barn counts
    const hen = first(farm, 'chicken');
    feed(farm, hen.id);
    expect(collect(farm, hen.id)!.count).toBe(2);
  });
});

describe('the shop', () => {
  it('sells only what the level allows and the stars can pay', () => {
    const farm = newFarm();
    expect(canBuy(farm, kind('chicken'), 0)).toBe('stars');
    expect(canBuy(farm, kind('chicken'), kind('chicken').price)).toBe('ok');
    expect(canBuy(farm, kind('cow'), 1000)).toBe('level');
    farm.xp = pointsToReach(kind('well').level);
    expect(canBuy(farm, kind('well'), 1000)).toBe('mats'); // stars are not enough: it needs stone as well
    farm.mats.stone = 10;
    expect(canBuy(farm, kind('well'), 1000)).toBe('ok');
    expect(canBuy(farm, kind('well'), 1)).toBe('stars');
    expect(placeNew(farm, kind('well'), 6, 0)).not.toBeNull();
    expect(farm.mats.stone).toBe(10 - kind('well').cost!.stone!);
    expect(canBuy(farm, kind('well'), 1000)).toBe('have'); // there is only one well
  });
  it('lists everything that is sold once, the earliest first, and never the houses', () => {
    const all = (['plants', 'animals', 'buildings', 'fun'] as const).flatMap((c) => shopList(c));
    expect(all.length).toBe(KINDS.filter((k) => !k.hidden).length);
    expect(all.some((k) => k.hidden)).toBe(false);
    for (const cat of ['plants', 'animals', 'buildings', 'fun'] as const) {
      const list = shopList(cat);
      for (let i = 1; i < list.length; i++) expect(list[i].level).toBeGreaterThanOrEqual(list[i - 1].level);
    }
  });
  it('asks a little more for every next field, up to a limit', () => {
    const farm = newFarm();
    const field = kind('field');
    const one = priceOf(farm, field);
    farm.items.push({ id: farm.nextId++, kind: 'field', x: 6, y: 0 });
    expect(priceOf(farm, field)).toBeGreaterThan(one);
    for (let i = 0; i < 60; i++) farm.shed.field = (farm.shed.field ?? 0) + 1;
    expect(priceOf(farm, field)).toBeLessThanOrEqual(20);
  });
  it('puts things only on the farm\'s own land and never on top of each other', () => {
    const farm = newFarm(7);
    expect(fits(farm, kind('tulip'), -1, 0)).toBe(false); // not our land
    expect(fits(farm, kind('tulip'), 8, 0)).toBe(false); // the next plot
    expect(fits(farm, kind('tulip'), 1, 1)).toBe(false); // the tent stands there
    expect(fits(farm, kind('tulip'), 6, 6)).toBe(true);
    expect(fits(farm, kind('barn'), 7, 0)).toBe(false); // two wide: sticks out of the land
    farm.mats.wood = 50;
    farm.mats.plank = 50;
    expect(placeNew(farm, kind('tulip'), 1, 1)).toBeNull();
    const t = placeNew(farm, kind('tulip'), 6, 6)!;
    expect(placeNew(farm, kind('tulip'), t.x, t.y)).toBeNull();
  });
  it('asks for building materials as well as stars, and never lets materials alone build anything', () => {
    const farm = newFarm(7);
    farm.mats = {};
    expect(canBuy(farm, kind('scarecrow'), 0)).toBe('level');
    farm.xp = pointsToReach(kind('scarecrow').level);
    expect(canBuy(farm, kind('scarecrow'), 0)).toBe('stars');
    expect(canBuy(farm, kind('scarecrow'), 100)).toBe('mats');
    expect(placeNew(farm, kind('scarecrow'), 6, 6)).toBeNull();
    expect(lacking(farm, kind('scarecrow').cost)).toEqual([['wood', 4]]);
    farm.mats.wood = 4;
    expect(canBuy(farm, kind('scarecrow'), 0)).toBe('stars');
    expect(canBuy(farm, kind('scarecrow'), 100)).toBe('ok');
    expect(placeNew(farm, kind('scarecrow'), 6, 6)).not.toBeNull();
    expect(farm.mats.wood).toBe(0);
  });
  it('gives farm points the first time a kind of thing is bought', () => {
    const farm = newFarm(7);
    farm.mats.wood = 50;
    placeNew(farm, kind('chicken'), 3, 6); // the farm had a chicken already
    expect(farm.xp).toBe(0);
    farm.xp = pointsToReach(2);
    const before = farm.xp;
    placeNew(farm, kind('tulip'), 6, 5);
    expect(farm.xp).toBe(before + 5);
    placeNew(farm, kind('tulip'), 6, 6);
    expect(farm.xp).toBe(before + 5);
  });
});

describe('moving and putting away', () => {
  it('moves a thing to a free place, and not onto another thing', () => {
    const farm = newFarm();
    const hen = first(farm, 'chicken');
    const field = first(farm, 'field');
    expect(move(farm, hen.id, field.x, field.y)).toBe(false);
    expect(move(farm, hen.id, 1, 1)).toBe(false);
    expect(move(farm, hen.id, 2, 5)).toBe(true);
    expect(hen).toMatchObject({ x: 2, y: 5 });
    expect(move(farm, hen.id, 6, 6)).toBe(false); // an animal that needs a pen stays in one
    // a big thing may move one step over its own old place
    const tent = first(farm, 'tent');
    expect(move(farm, tent.id, tent.x, tent.y + 1)).toBe(true);
  });
  it('puts a thing away and brings it back for nothing; nothing is ever lost', () => {
    const farm = newFarm();
    const hen = first(farm, 'chicken');
    expect(store(farm, hen.id)).toBe(true);
    expect(farm.items.some((i) => i.kind === 'chicken')).toBe(false);
    expect(farm.shed.chicken).toBe(1);
    expect(has(farm, 'chicken')).toBe(true);
    expect(unstore(farm, 'chicken', 1, 1)).toBeNull(); // the tent stands there
    expect(unstore(farm, 'chicken', 6, 6)).toBeNull(); // not in a pen
    expect(unstore(farm, 'chicken', 2, 5)).toMatchObject({ kind: 'chicken', x: 2, y: 5 });
    expect(farm.shed.chicken).toBeUndefined();
    expect(unstore(farm, 'chicken', 3, 5)).toBeNull(); // there is none left in the shed
  });
  it('keeps the house, a field with a crop and an animal with something ready where they are', () => {
    const farm = newFarm();
    expect(canStore(first(farm, 'tent'))).toBe(false);
    const field = first(farm, 'field');
    expect(canStore(field)).toBe(true);
    plant(farm, field.id, 'carrot');
    expect(canStore(field)).toBe(false);
    expect(store(farm, field.id)).toBe(false);
    const hen = first(farm, 'chicken');
    feed(farm, hen.id);
    expect(canStore(hen)).toBe(false);
  });
});

describe('the house and the land', () => {
  it('builds the next house where the old one stands', () => {
    const farm = newFarm();
    const tent = first(farm, 'tent');
    expect(nextHouse(farm)!.id).toBe('hut');
    farm.mats = {};
    expect(upgradeHouse(farm)).toBeNull(); // no wood
    farm.mats = { wood: 12, plank: 200, stone: 200, brick: 200 };
    expect(upgradeHouse(farm)!.id).toBe('hut');
    expect(farm.mats.wood).toBe(0);
    expect(house(farm).id).toBe('hut');
    expect(farm.items.find((i) => i.id === tent.id)!.kind).toBe('hut');
    expect(has(farm, 'tent')).toBe(false);
    expect(farm.owned.tent).toBe(1); // the album remembers it
    const order = ['house', 'farmhouse', 'castle'];
    for (const next of order) expect(upgradeHouse(farm)!.id).toBe(next);
    expect(nextHouse(farm)).toBeNull();
    expect(upgradeHouse(farm)).toBeNull();
  });
  it('sells only land that touches the farm, one piece at a time, for ever, dearer each time', () => {
    const farm = newFarm(7);
    expect(plotsForSale(farm)).toEqual(['-1,0', '0,-1', '0,1', '1,0']);
    expect(buyPlot(farm, '0,0')).toBe(false);
    expect(buyPlot(farm, '3,3')).toBe(false); // does not touch
    expect(nextPlot(farm)).toEqual({ price: plotPrice(1) });
    expect(buyPlot(farm, '1,0')).toBe(true);
    expect(nextPlot(farm)).toEqual({ price: plotPrice(2) });
    expect(plotsForSale(farm)).toContain('2,0');
    let last = 0;
    for (let i = 0; i < 40; i++) {
      const price = nextPlot(farm).price;
      expect(price).toBeGreaterThan(last);
      last = price;
      expect(buyPlot(farm, plotsForSale(farm)[0])).toBe(true);
    }
    expect(farm.plots.length).toBe(42);
  });
});

describe('the tractor', () => {
  it('harvests what is ripe and waters what is growing, for as long as there is water', () => {
    const farm = newFarm();
    const a = first(farm, 'field');
    farm.items.push({ id: farm.nextId++, kind: 'field', x: 8, y: 5 }, { id: farm.nextId++, kind: 'field', x: 9, y: 5 });
    const [, b, c] = farm.items.filter((i) => i.kind === 'field');
    plant(farm, a.id, 'carrot');
    a.stage = CROP.get('carrot')!.water; // ripe
    plant(farm, b.id, 'corn');
    plant(farm, c.id, 'corn');
    farm.water = 1;
    const work = tractor(farm);
    expect(work.harvested.map((x) => x.id)).toEqual([a.id]);
    expect(work.watered).toEqual([b.id]);
    expect(farm.water).toBe(0);
    expect(c.stage).toBe(0);
    expect(tractor(farm)).toEqual({ harvested: [], watered: [] });
  });
});

describe('orders', () => {
  it('start at a later level and then always fill the board', () => {
    const farm = newFarm();
    fillOrders(farm, seeded(1));
    expect(farm.orders).toEqual([]);
    farm.xp = pointsToReach(ORDERS_LEVEL);
    fillOrders(farm, seeded(1));
    expect(farm.orders.length).toBe(ORDER_SLOTS);
  });
  it('only ever ask for things this farm can make now', () => {
    for (let seed = 1; seed <= 40; seed++) {
      const rnd = seeded(seed);
      const farm = newFarm();
      farm.xp = pointsToReach(1 + (seed % 25));
      if (seed % 3 === 0) farm.shed.oven = 1;
      if (seed % 2 === 0) farm.shed.cow = 1;
      if (seed % 5 === 0) farm.shed.appletree = 1;
      const can = new Set(reachable(farm));
      for (let i = 0; i < 20; i++) {
        const order = makeOrder(farm, rnd);
        expect(order.wants.length).toBeGreaterThan(0);
        expect(order.xp).toBeGreaterThan(0);
        for (const w of order.wants) {
          expect(can.has(w.good), `seed ${seed}: ${w.good}`).toBe(true);
          expect(w.count).toBeGreaterThan(0);
        }
        expect(new Set(order.wants.map((w) => w.good)).size).toBe(order.wants.length);
      }
    }
  });
  it('do not ask for milk without a cow, or for bread without an oven', () => {
    const farm = newFarm();
    farm.xp = pointsToReach(20);
    expect(reachable(farm)).toContain('egg');
    expect(reachable(farm)).not.toContain('milk');
    expect(reachable(farm)).not.toContain('bread');
    farm.shed.oven = 1;
    farm.shed.cow = 1;
    expect(reachable(farm)).toContain('milk');
    expect(reachable(farm)).toContain('bread');
    expect(reachable(farm)).toContain('pancakes'); // wheat, egg and milk
    expect(reachable(farm)).not.toContain('pie'); // no apple tree
  });
  it('are paid in farm points, take the goods, and a new order comes', () => {
    const farm = newFarm();
    farm.xp = pointsToReach(ORDERS_LEVEL);
    fillOrders(farm, seeded(3));
    const order = farm.orders[0];
    expect(canDeliver(farm, order)).toBe(false);
    expect(deliver(farm, order.id, seeded(4))).toBeNull();
    for (const w of order.wants) farm.goods[w.good] = w.count + 1;
    const xp = farm.xp;
    const water0 = farm.water;
    expect(deliver(farm, order.id, seeded(4))).toBe(order);
    for (const w of order.wants) expect(farm.goods[w.good]).toBe(1);
    expect(farm.xp).toBe(xp + order.xp);
    expect(farm.water).toBe(water0); // water comes only from the learning games
    expect(farm.orders.length).toBe(ORDER_SLOTS);
    expect(farm.orders.some((o) => o.id === order.id)).toBe(false);
    expect(farm.stats.orders).toBe(1);
  });
});

describe('the kitchen', () => {
  it('needs the oven, the level and the goods', () => {
    const farm = newFarm();
    farm.goods.corn = 2;
    expect(canCook(farm, 'popcorn')).toBe(false);
    farm.shed.oven = 1;
    expect(canCook(farm, 'popcorn')).toBe(false);
    farm.xp = pointsToReach(7);
    expect(canCook(farm, 'popcorn')).toBe(true);
    const xp = farm.xp;
    expect(cook(farm, 'popcorn')).toMatchObject({ good: 'popcorn', count: 1 });
    expect(farm.goods).toMatchObject({ corn: 0, popcorn: 1 });
    expect(farm.xp).toBeGreaterThan(xp);
    expect(farm.stats.cooked).toBe(1);
    expect(cook(farm, 'popcorn')).toBeNull();
    expect(cook(farm, 'nothing')).toBeNull();
  });
});

describe('jobs and water: only the learning games bring them', () => {
  it('gives water and farm points for every finished round, more for more stars', () => {
    const farm = newFarm();
    const start = farm.water;
    expect(creditRound(farm, { stars: 0, game: 'count', island: 'numbers' })).toEqual({ water: ROUND_WATER });
    expect(creditRound(farm, { stars: 3, game: 'count', island: 'numbers' })).toEqual({ water: ROUND_WATER + 3 });
    expect(farm.water).toBe(start + 2 * ROUND_WATER + 3);
    expect(farm.xp).toBe(6);
    expect(farm.stats.rounds).toBe(2);
  });
  it('gives more water with a well, a wind pump and a dam that stand on the farm', () => {
    const farm = newFarm();
    expect(rain(farm)).toBe(0);
    farm.items.push({ id: farm.nextId++, kind: 'well', x: 8, y: 5 });
    expect(rain(farm)).toBe(1);
    farm.items.push({ id: farm.nextId++, kind: 'windpump', x: 9, y: 5 }, { id: farm.nextId++, kind: 'dam', x: 0, y: 0 });
    expect(rain(farm)).toBe(3);
    expect(creditRound(farm, { stars: 2, game: 'count', island: 'numbers' }).water).toBe(ROUND_WATER + 2 + 3);
  });
  it('keeps three different jobs on the board, only for islands the child can play on', () => {
    for (let seed = 1; seed <= 30; seed++) {
      const farm = newFarm();
      const ctx: PlayContext = { islands: ['letters', 'numbers'], games: 5 };
      fillJobs(farm, ctx, seeded(seed));
      expect(farm.jobs.length).toBe(JOB_SLOTS);
      expect(new Set(farm.jobs.map((j) => `${j.type}:${j.island ?? ''}`)).size).toBe(JOB_SLOTS);
      for (const job of farm.jobs) {
        expect(job.goal).toBeGreaterThan(0);
        expect(job.done).toBe(0);
        expect(job.water).toBeGreaterThan(0);
        if (job.type === 'island') expect(ctx.islands).toContain(job.island);
      }
    }
  });
  it('swaps a job for an island that the child no longer plays on', () => {
    const farm = newFarm();
    farm.jobs = [{ id: 1, type: 'island', island: 'thinking', goal: 2, done: 1, water: 6, xp: 12 }];
    fillJobs(farm, { islands: ['letters'], games: 3 }, seeded(2));
    expect(farm.jobs.some((j) => j.island === 'thinking')).toBe(false);
    expect(farm.jobs.length).toBe(JOB_SLOTS);
  });
  it('moves the jobs on with the rounds that are played, and pays when a finished job is handed in', () => {
    const farm = newFarm();
    farm.jobs = [
      { id: 1, type: 'island', island: 'numbers', goal: 2, done: 0, water: 6, xp: 12 },
      { id: 2, type: 'stars', goal: 5, done: 0, water: 5, xp: 10 },
      { id: 3, type: 'three', goal: 1, done: 0, water: 4, xp: 8 },
      { id: 4, type: 'games', goal: 2, done: 0, games: [], water: 6, xp: 12 },
    ];
    creditRound(farm, { stars: 2, game: 'count', island: 'numbers' });
    expect(farm.jobs.map((j) => j.done)).toEqual([1, 2, 0, 1]);
    creditRound(farm, { stars: 3, game: 'count', island: 'numbers' }); // the same game again
    expect(farm.jobs.map((j) => j.done)).toEqual([2, 5, 1, 1]);
    creditRound(farm, { stars: 3, game: 'sounds', island: 'letters' });
    expect(farm.jobs.map((j) => j.done)).toEqual([2, 5, 1, 2]); // nothing goes over its goal
    expect(claimJob(farm, 99, CTX, seeded(1))).toBeNull();
    const waterBefore = farm.water;
    const xpBefore = farm.xp;
    expect(claimJob(farm, 1, CTX, seeded(1))).toMatchObject({ id: 1 });
    expect(farm.water).toBe(waterBefore + 6);
    expect(farm.xp).toBe(xpBefore + 12);
    expect(farm.stats.jobs).toBe(1);
    expect(farm.jobs.some((j) => j.id === 1)).toBe(false);
  });
  it('does not pay for a job that is not finished', () => {
    const farm = newFarm();
    farm.jobs = [{ id: 1, type: 'stars', goal: 5, done: 4, water: 5, xp: 10 }];
    const water0 = farm.water;
    expect(claimJob(farm, 1, CTX, seeded(1))).toBeNull();
    expect(farm.water).toBe(water0);
  });
});

describe('levels and medals', () => {
  it('tells of a new level and of new medals once', () => {
    const farm = newFarm();
    expect(news(farm)).toEqual({ level: null, medals: [] });
    farm.xp = pointsToReach(5);
    farm.stats.harvests = 1;
    const n = news(farm);
    expect(n.level).toBe(5);
    expect(n.medals.map((m) => m.id).sort()).toEqual(['harvests-1', 'level-5']);
    expect(news(farm)).toEqual({ level: null, medals: [] });
    expect(medalsWon(farm).length).toBe(3);
  });
});

describe('where the farm is kept', () => {
  const child = (): Profile => ({ id: newProfileId(), name: 'Toets', animal: 'lion', colour: '#ffd166', lang: 'af', age: '2-3', challenge: 'normal', stars: 0, spent: 0, createdAt: 1 });
  beforeEach(() => {
    globalThis.indexedDB = new IDBFactory();
    resetDbForTests();
    registerGames();
  });
  it('gives every child their own farm, and keeps it', async () => {
    const a = child();
    const b = child();
    const farm = await loadFarm(a.id);
    expect({ ...farm, seed: 1 }).toEqual({ ...newFarm(), seed: 1 });
    farm.water = 42;
    await saveFarm(a.id, farm);
    expect((await loadFarm(a.id)).water).toBe(42);
    expect((await loadFarm(b.id)).water).toBe(newFarm().water);
  });
  it('brings water to the farm after a round, fills the job board and moves the jobs on', async () => {
    const p = child();
    const before = (await loadFarm(p.id)).water;
    const got = await farmRound(p.id, '2-3', 'count', 3);
    expect(got).toBe(ROUND_WATER + 3);
    const farm = await loadFarm(p.id);
    expect(farm.water).toBe(before + got);
    expect(farm.jobs.filter((j) => j.day === undefined).length).toBe(JOB_SLOTS);
    expect(farm.stats.rounds).toBe(1);
  });
  it('gives jobs only for islands that have games at the child\'s level', () => {
    for (const age of GRADE_BANDS) {
      const ctx = playContext(age);
      expect(ctx.islands.length).toBeGreaterThan(0);
      for (const island of ctx.islands) expect(GAMES.some((g) => g.island === island && offeredAt(g, age)), `${age} ${island}`).toBe(true);
      // (the games for two are left out: a job has to be one that a child can do alone)
      expect(ctx.islands).not.toContain('together');
      expect(ctx.games).toBe(GAMES.filter((g) => offeredAt(g, age) && !g.fun).length);
    }
  });
  it('is thrown away together with the child', async () => {
    const p = child();
    await saveProfile(p);
    const farm = await loadFarm(p.id);
    farm.water = 77;
    await saveFarm(p.id, farm);
    await deleteProfile(p.id);
    expect((await loadFarm(p.id)).water).toBe(newFarm().water);
  });
});
