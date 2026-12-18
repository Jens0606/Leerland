import { describe, expect, it } from 'vitest';
import { kind } from '../src/farm/catalogue';
import { BUILDING_MAX, buildingCap, buildingCost, buildingLevel, buildingPrice, extraOf, isUpgradable, rainAt, roomAt } from '../src/farm/blevels';
import { currentStep, showSteps, stepTarget, stepsOf } from '../src/farm/firststeps';
import {
  bonusOf, collect, feed, growing, harvest, mend, newFarm, plant, rain, storeRoom, timing, water, type Farm, type Placed,
} from '../src/farm/logic';
import { pinOf, pinsFor, tappable, visiblePins } from '../src/farm/pins';
import { canUpgradeBuilding, nextBuildingLevel, upgradeBuilding } from '../src/farm/upgrade-building';

timing.scale = 0;

function put(farm: Farm, kindId: string, x = 20, y = 20, more: Partial<Placed> = {}): Placed {
  const item: Placed = { id: farm.nextId++, kind: kindId, x, y, ...more };
  farm.items.push(item);
  return item;
}

/** A farm at this level (points are set straight). */
function atLevel(level: number): Farm {
  const f = newFarm(5);
  let xp = 0;
  for (let l = 1; l < level; l++) xp += 30 + 19 * (l - 1);
  f.xp = xp;
  return f;
}

describe('levels of the buildings', () => {
  it('know which buildings can be raised', () => {
    for (const id of ['barn', 'silo', 'storehouse', 'warehouse', 'well', 'windpump', 'dam']) expect(isUpgradable(id)).toBe(true);
    for (const id of ['field', 'tractor', 'oven', 'fence', 'tent']) expect(isUpgradable(id)).toBe(false);
  });

  it('start at 1 for a farm from before the levels, and never leave 1 to 5', () => {
    expect(buildingLevel({})).toBe(1);
    expect(buildingLevel({ lvl: 0 })).toBe(1);
    expect(buildingLevel({ lvl: 9 })).toBe(BUILDING_MAX);
    expect(buildingLevel({ lvl: 2.7 })).toBe(2);
  });

  it('keep level 1 exactly as the farm always was', () => {
    expect(extraOf(1)).toBe(1);
    expect(roomAt(40, 1)).toBe(40);
    expect(rainAt(1, 1)).toBe(1);
  });

  it('give more at every few levels, never less', () => {
    for (let l = 2; l <= BUILDING_MAX; l++) {
      expect(extraOf(l)).toBeGreaterThanOrEqual(extraOf(l - 1));
      expect(roomAt(40, l)).toBeGreaterThan(roomAt(40, l - 1));
      expect(rainAt(1, l)).toBeGreaterThanOrEqual(rainAt(1, l - 1));
    }
    expect(extraOf(BUILDING_MAX)).toBe(5);
    expect(extraOf(2)).toBe(2);
    expect(roomAt(100, 5)).toBe(200);
    expect(rainAt(1, 5)).toBe(3);
  });

  it('need a farm that has grown: four levels further on for every step', () => {
    expect(buildingCap(9, 9)).toBe(1);
    expect(buildingCap(12, 9)).toBe(1);
    expect(buildingCap(13, 9)).toBe(2);
    expect(buildingCap(25, 9)).toBe(5);
    expect(buildingCap(40, 9)).toBe(5);
    expect(buildingCap(1, 9)).toBe(1);
  });

  it('cost more for every level, in points and in materials', () => {
    expect(buildingPrice(31, 1)).toBeLessThan(buildingPrice(31, 2));
    expect(buildingPrice(31, 4)).toBeLessThan(buildingPrice(31, 5) + 1);
    expect(buildingPrice(1, 1)).toBeGreaterThanOrEqual(6);
    const one = buildingCost({ plank: 12, wood: 8 }, 1);
    const three = buildingCost({ plank: 12, wood: 8 }, 3);
    expect(one).toEqual({ plank: 4, wood: 3 });
    expect(three.plank).toBe(12);
    expect(buildingCost(undefined, 2)).toEqual({});
  });
});

describe('raising a building', () => {
  it('needs the farm to have grown, then the points, then the materials', () => {
    const f = atLevel(9);
    const barn = put(f, 'barn');
    f.mats = { wood: 100, plank: 100 };
    expect(canUpgradeBuilding(f, barn, 1000)).toBe('farm');
    f.xp = atLevel(13).xp;
    expect(canUpgradeBuilding(f, barn, 1)).toBe('stars');
    f.mats = { wood: 0, plank: 0 };
    expect(canUpgradeBuilding(f, barn, 1000)).toBe('mats');
    f.mats = { wood: 100, plank: 100 };
    expect(canUpgradeBuilding(f, barn, 1000)).toBe('ok');
  });

  it('refuses things that are not buildings with levels, and the top', () => {
    const f = atLevel(40);
    const tractor = put(f, 'tractor');
    expect(canUpgradeBuilding(f, tractor, 1000)).toBe('no');
    expect(nextBuildingLevel(tractor)).toBeNull();
    const silo = put(f, 'silo', 22, 22, { lvl: BUILDING_MAX });
    expect(canUpgradeBuilding(f, silo, 1000)).toBe('top');
    expect(upgradeBuilding(f, silo.id)).toBeNull();
  });

  it('takes the materials, adds farm points, and raises exactly one level', () => {
    const f = atLevel(20);
    f.mats = { stone: 30, brick: 30 };
    const silo = put(f, 'silo');
    const before = f.xp;
    expect(upgradeBuilding(f, silo.id)).toBe(silo);
    expect(silo.lvl).toBe(2);
    expect(f.xp).toBe(before + 6);
    expect(f.mats.brick).toBe(30 - 4);
    expect(f.mats.stone).toBe(30 - 2);
  });

  it('does nothing when it cannot be done (and takes nothing)', () => {
    const f = atLevel(9);
    f.mats = { wood: 50, plank: 50 };
    const barn = put(f, 'barn');
    expect(upgradeBuilding(f, barn.id)).toBeNull();
    expect(barn.lvl).toBeUndefined();
    expect(f.mats).toEqual({ wood: 50, plank: 50 });
    expect(upgradeBuilding(f, 99999)).toBeNull();
  });

  it('is kept by a save that is loaded again', () => {
    const f = atLevel(30);
    put(f, 'barn', 20, 20, { lvl: 3 });
    expect(mend(JSON.parse(JSON.stringify(f))).items.find((i) => i.kind === 'barn')!.lvl).toBe(3);
  });
});

describe('what the levels do', () => {
  it('a silo gives more at every harvest, a barn more at every collecting', () => {
    const f = atLevel(25);
    put(f, 'field', 21, 21);
    const field = f.items.find((i) => i.kind === 'field')!;
    const silo = put(f, 'silo');
    plant(f, field.id, 'carrot');
    water(f, field.id);
    water(f, field.id);
    expect(harvest(f, field.id)!.count).toBe(2 + 1);
    silo.lvl = 3;
    plant(f, field.id, 'carrot');
    water(f, field.id);
    water(f, field.id);
    expect(harvest(f, field.id)!.count).toBe(2 + extraOf(3));
    expect(bonusOf(f, 'silo')).toBe(3);
    expect(bonusOf(f, 'barn')).toBe(0);
    const barn = put(f, 'barn', 24, 24);
    f.items.find((i) => i.kind === 'chicken')!.ready = true;
    expect(collect(f, f.items.find((i) => i.kind === 'chicken')!.id)!.count).toBe(1 + 1);
    barn.lvl = 5;
    f.items.find((i) => i.kind === 'chicken')!.ready = true;
    expect(collect(f, f.items.find((i) => i.kind === 'chicken')!.id)!.count).toBe(1 + 5);
  });

  it('a storehouse and a warehouse keep more, a well gives more water', () => {
    const f = newFarm(2);
    const room = storeRoom(f);
    const s = put(f, 'storehouse');
    expect(storeRoom(f)).toBe(room + 40);
    s.lvl = 5;
    expect(storeRoom(f)).toBe(room + 80);
    expect(rain(f)).toBe(0);
    const well = put(f, 'well', 24, 24);
    expect(rain(f)).toBe(1);
    well.lvl = 3;
    expect(rain(f)).toBe(2);
    put(f, 'dam', 26, 26);
    expect(rain(f)).toBe(3);
  });

  it('a barn put away still counts, at level 1, as it always did', () => {
    const f = newFarm(16);
    f.shed.barn = 1;
    expect(bonusOf(f, 'barn')).toBe(1);
  });

  it('a farm with no level on its buildings is exactly as before', () => {
    const f = newFarm(3);
    put(f, 'barn');
    put(f, 'silo', 22, 22);
    put(f, 'well', 25, 25);
    expect(bonusOf(f, 'barn')).toBe(1);
    expect(bonusOf(f, 'silo')).toBe(1);
    expect(rain(f)).toBe(1);
  });
});

describe('a pet that has had a treat', () => {
  it('is full for a while, so that treats cannot be given again and again for points', () => {
    timing.scale = 1;
    try {
      const f = newFarm(14);
      const rabbit = put(f, 'rabbit', 3, 5);
      f.goods.carrot = 3;
      const now = Date.now();
      expect(feed(f, rabbit.id, now).ok).toBe(true);
      const xp = f.xp;
      expect(feed(f, rabbit.id, now + 1000)).toEqual({ ok: false, why: 'full' });
      expect(f.goods.carrot).toBe(2);
      expect(f.xp).toBe(xp);
      expect(feed(f, rabbit.id, now + 60_000).ok).toBe(true);
      // an animal that makes something is not held back: its own treat is worth nothing until it has made it
      const hen = f.items.find((i) => i.kind === 'chicken')!;
      f.goods.corn = 2;
      expect(feed(f, hen.id, now).ok).toBe(true);
    } finally {
      timing.scale = 0;
    }
  });
  it('is not held back at the speed of the tests', () => {
    const f = newFarm(15);
    const rabbit = put(f, 'rabbit', 3, 5);
    f.goods.carrot = 2;
    expect(feed(f, rabbit.id).ok).toBe(true);
    expect(feed(f, rabbit.id).ok).toBe(true);
  });
});

describe('a clock that was put forward', () => {
  it('cannot leave a plant growing for days', () => {
    timing.scale = 1;
    try {
      const f = newFarm(4);
      const field = f.items.find((i) => i.kind === 'field')!;
      field.crop = 'carrot';
      field.stage = 1;
      const now = Date.now();
      field.until = now + 10 * 24 * 3600 * 1000;
      expect(growing(field, now)).toBeLessThanOrEqual(50 * 60_000);
      field.until = now + 30_000;
      expect(growing(field, now)).toBe(30_000);
      field.until = now - 5;
      expect(growing(field, now)).toBe(0);
    } finally {
      timing.scale = 0;
    }
  });
});

describe('the signs over things that want something', () => {
  it('a new farm shows a hungry hen and an empty field', () => {
    const f = newFarm(6);
    const pins = pinsFor(f);
    expect(pins.map((p) => p.kind).sort()).toEqual(['hungry', 'seed']);
    expect(pins.find((p) => p.kind === 'hungry')!.pic).toBe('ear-of-corn');
  });

  it('a plant goes from seed to thirsty to growing to ripe', () => {
    const f = newFarm(6);
    const field = f.items.find((i) => i.kind === 'field')!;
    expect(pinOf(field)!.kind).toBe('seed');
    plant(f, field.id, 'carrot');
    expect(pinOf(field)).toMatchObject({ kind: 'thirsty', text: '2' });
    timing.scale = 1;
    try {
      water(f, field.id);
      expect(pinOf(field)).toMatchObject({ kind: 'growing' });
      expect(tappable(pinOf(field)!)).toBe(false);
    } finally {
      timing.scale = 0;
    }
    field.until = 0;
    water(f, field.id);
    field.until = 0;
    expect(pinOf(field)).toMatchObject({ kind: 'ripe', pic: 'carrot' });
  });

  it('a fed animal shows what it made; a full pen of pets shows nothing', () => {
    const f = newFarm(7);
    const hen = f.items.find((i) => i.kind === 'chicken')!;
    f.goods.corn = 1;
    feed(f, hen.id);
    expect(pinOf(hen)).toMatchObject({ kind: 'ready', pic: 'egg' });
    const dog = put(f, 'dog');
    expect(pinOf(dog)).toBeNull();
    expect(pinOf(put(f, 'tractor', 1, 30))).toBeNull();
    expect(kind('dog').makes).toBeUndefined();
  });

  it('the ones that are ready to take come first, and a far-away picture shows fewer', () => {
    const f = newFarm(8);
    const hen = f.items.find((i) => i.kind === 'chicken')!;
    hen.ready = true;
    const pins = pinsFor(f);
    expect(pins[0].kind).toBe('ready');
    expect(visiblePins(pins, 0.4).map((p) => p.kind)).toEqual(['ready']);
    expect(visiblePins(pins, 0.55).map((p) => p.kind)).toEqual(['ready', 'seed']);
    expect(visiblePins(pins, 1.2).length).toBe(pins.length);
  });

  it('never shows more than the most', () => {
    const f = newFarm(9);
    for (let i = 0; i < 60; i++) put(f, 'field', 30 + (i % 10), 30 + Math.floor(i / 10));
    expect(pinsFor(f).length).toBeGreaterThan(60);
    expect(visiblePins(pinsFor(f), 1).length).toBe(36);
  });

  it('keeps its key for as long as it is the same sign, so that the button stays', () => {
    const f = newFarm(10);
    const a = pinsFor(f).map((p) => p.key);
    const b = pinsFor(f).map((p) => p.key);
    expect(a).toEqual(b);
  });
});

describe('the first steps', () => {
  it('a new farm starts at planting, and nothing is done', () => {
    const f = newFarm(11);
    expect(stepsOf(f).every((s) => !s.done)).toBe(true);
    expect(currentStep(f)!.id).toBe('plant');
    expect(showSteps(f, 1)).toBe(true);
    expect(stepTarget(f, 'plant')).toBe(f.items.find((i) => i.kind === 'field')!.id);
    expect(stepTarget(f, 'feed')).toBe(f.items.find((i) => i.kind === 'chicken')!.id);
  });

  it('follow what is done, in order, from the farm itself', () => {
    const f = newFarm(12);
    const field = f.items.find((i) => i.kind === 'field')!;
    plant(f, field.id, 'carrot');
    expect(currentStep(f)!.id).toBe('water');
    water(f, field.id);
    expect(currentStep(f)!.id).toBe('feed');
    f.goods.corn = 1;
    const hen = f.items.find((i) => i.kind === 'chicken')!;
    feed(f, hen.id);
    expect(currentStep(f)!.id).toBe('collect');
    collect(f, hen.id);
    expect(currentStep(f)!.id).toBe('pick');
    water(f, field.id);
    harvest(f, field.id);
    expect(currentStep(f)).toBeNull();
    expect(showSteps(f, 1)).toBe(false);
  });

  it('are not shown to a farm that has grown, and an old farm counts what it did', () => {
    const f = newFarm(13);
    expect(showSteps(f, 3)).toBe(false);
    f.stats.harvests = 40;
    f.stats.produce = 40;
    expect(stepsOf(f).every((s) => s.done)).toBe(true);
    expect(showSteps(f, 2)).toBe(false);
  });
});
