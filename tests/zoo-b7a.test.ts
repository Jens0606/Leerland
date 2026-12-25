import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { ITEM, ITEMS, itemsOf } from '../src/zoo/catalogue';
import { SPECIES } from '../src/zoo/data';
import { EQUIP_KINDS, SHOP_TAGS, ZOO_CONFIG as C } from '../src/zoo/zoo-config';
import { mendExtra, newExtra } from '../src/zoo/extra';
import { mend, newZoo } from '../src/zoo/state';
import { buyAnimal, isOpen, place } from '../src/zoo/actions';
import { DAY_SECONDS, fastForward, stepZoo } from '../src/zoo/sim';
import { layoutOf } from '../src/zoo/layout';
import { animalsIn } from '../src/zoo/habitat';
import { clampLevel, makeTrack, maxLevel, upgradePrice, upgraded, valueAt } from '../src/zoo/b7a-levels';
import { newB7a, mendB7a } from '../src/zoo/b7a-state';
import { giveCareXp, giveXp7, levelDollars, levelFromXp, levelOpen, lastLimit, mapOldSave, opensAt, playerLevel, playerProgress, shopFull, shopLimitAt, shopSize, speciesFull, speciesLimitAt, syncXp, takeLevelUps, unlockLevel, xpForLevel } from '../src/zoo/b7a-xp';
import { GATE, bankFor, collect, payIn, tillCap, tillHas, tillPins, upgradeTill } from '../src/zoo/b7a-tills';
import { chargeShare, emptyPenalty, gearOf, gearPins, hasGear, refill, refillCost, stepGear, upgradeGear } from '../src/zoo/b7a-equip';
import { animalLevel, appealBonus, inheritedXp, giveAnimalXp, pullBonus, recOf, sexOf, sightOf7, switchSex } from '../src/zoo/b7a-animals';
import { giveWater, needPenalty, pet, piles, play, stepAuto, stepNeeds, sweep, toyChoices, wants } from '../src/zoo/b7a-care';
import { GOALS } from '../src/zoo/goals';
import { factsOf } from '../src/zoo/economy';
import { animals, enclosure, furnish, rich } from './zoo-helpers';
import type { Zoo } from '../src/zoo/types';

/** A new-player zoo (level 1) with a pen of three zebras and a few things in it. */
function pen(): Zoo {
  const z = newZoo(5, 0);
  z.dollars = 100000;
  z.noMissions = true;
  enclosure(z, 1, 1, 9, 7, 'savanna');
  furnish(z, 2, 2, ['log-hollow', 'pond', 'ball', 'tree-acacia']);
  animals(z, 'plains-zebra', 3, 3, 5);
  return z;
}

describe('the config', () => {
  it('has sane numbers', () => {
    expect(C.levels.max).toBeGreaterThanOrEqual(50);
    expect(C.levels.max).toBeLessThanOrEqual(99);
    expect(C.levels.base).toBeGreaterThan(0);
    for (const k of ['learnRound', 'treat', 'heal', 'guest', 'baby', 'goal', 'clean', 'play', 'pet'] as const) expect(C.xp[k]).toBeGreaterThan(0);
    // tiers: from level 1, in order, inside the levels, stars 0 and 1 open at the start
    expect(C.tiers.length).toBe(6);
    expect(C.tiers[0][0]).toBe(1);
    expect(C.tiers[1]).toEqual([1, 1]);
    for (let i = 1; i < C.tiers.length; i++) { expect(C.tiers[i][0]).toBeLessThanOrEqual(C.tiers[i][1]); if (i > 1) expect(C.tiers[i][0]).toBe(C.tiers[i - 1][1] + 1); }
    expect(C.tiers[5][1]).toBeLessThanOrEqual(C.levels.max);
    // tills, equipment: five levels, growing, with four upgrade prices
    for (const a of [C.tills.gateCap, C.tills.shopCap, C.tills.rate, C.equip.maxCharges]) { expect(a.length).toBe(5); for (let i = 1; i < 5; i++) expect(a[i]).toBeGreaterThanOrEqual(a[i - 1]); }
    expect(C.tills.upgrade.length).toBe(4);
    expect(C.equip.upgrade.length).toBe(4);
    expect(C.tills.rate[0]).toBe(1);
    expect(C.tills.overflowKeep).toBeGreaterThanOrEqual(0);
    expect(C.tills.overflowKeep).toBeLessThanOrEqual(1);
    expect(C.equip.lowAt).toBeGreaterThan(0);
    expect(C.equip.lowAt).toBeLessThan(1);
    expect(C.equip.maxPenalty).toBeGreaterThanOrEqual(C.equip.emptyPenalty);
    expect(C.animal.babyVisitors).toBe(2);
    expect(C.shops).toMatchObject({ cart: 3, stall: 2, large: 1 });
    expect(C.speciesLimit.max).toBeGreaterThan(C.speciesLimit.base);
    expect(C.care.playTaps).toBeGreaterThan(1);
  });
  it('names real things', () => {
    for (const k of Object.keys(EQUIP_KINDS)) expect(ITEM.has(k), k).toBe(true);
    for (const t of SHOP_TAGS) expect(ITEMS.some((i) => i.tag === t), t).toBe(true);
  });
});

describe('level helper', () => {
  const T = makeTrack('t', [10, 20, 30], [5, 9]);
  it('reads values, prices and upgrades', () => {
    expect(maxLevel(T)).toBe(3);
    expect(clampLevel(T, 99)).toBe(3);
    expect(clampLevel(T, NaN)).toBe(1);
    expect(valueAt(T, 2)).toBe(20);
    expect(upgradePrice(T, 1)).toBe(5);
    expect(upgradePrice(T, 3)).toBeNull();
    expect(upgraded(T, 1, 4)).toEqual({ ok: false, why: 'money' });
    expect(upgraded(T, 3, 99)).toEqual({ ok: false, why: 'max' });
    expect(upgraded(T, 2, 10)).toEqual({ ok: true, lvl: 3, dollars: 1, cost: 9 });
  });
});

describe('player XP and levels', () => {
  it('has a growing level table from level 1 to the top', () => {
    expect(xpForLevel(1)).toBe(0);
    for (let l = 2; l <= C.levels.max; l++) expect(xpForLevel(l)).toBeGreaterThan(xpForLevel(l - 1));
    expect(levelFromXp(0)).toBe(1);
    expect(levelFromXp(xpForLevel(7))).toBe(7);
    expect(levelFromXp(xpForLevel(7) - 1)).toBe(6);
    expect(levelFromXp(1e9)).toBe(C.levels.max);
    // the early levels come quickly: level 5 in a couple of learning rounds' worth of play
    expect(xpForLevel(5)).toBeLessThan(C.xp.learnRound * 25);
  });
  it('pays dollars and tells the screen for every level reached, once', () => {
    const z = newZoo(3, 0);
    const d0 = z.dollars;
    expect(giveXp7(z, xpForLevel(3))).toBe(2);
    expect(playerLevel(z)).toBe(3);
    expect(z.dollars).toBe(d0 + levelDollars(2) + levelDollars(3));
    const ups = takeLevelUps(z);
    expect(ups.map((u) => u.level)).toEqual([2, 3]);
    expect(takeLevelUps(z)).toEqual([]);
    expect(giveXp7(z, 0)).toBe(0);
    expect(giveXp7(z, -5)).toBe(0);
    const pr = playerProgress(z);
    expect(pr.lvl).toBe(3);
    expect(pr.pct).toBeGreaterThanOrEqual(0);
    expect(pr.pct).toBeLessThan(1);
  });
  it('turns what the zoo did into XP, once', () => {
    const z = newZoo(3, 0);
    z.stats.rounds = 3;
    z.stats.treated = 2;
    z.stats.guestsTotal = 20;
    syncXp(z);
    const want = 3 * C.xp.learnRound + 2 * C.xp.treat + 20 * C.xp.guest;
    expect(z.extra.b7a.xp).toBeCloseTo(want, 5);
    syncXp(z);
    expect(z.extra.b7a.xp).toBeCloseTo(want, 5);
  });
  it('limits the XP from tapping each real day, and pets have a smaller limit', () => {
    const z = newZoo(3, 0);
    let got = 0;
    for (let i = 0; i < 400; i++) got += giveCareXp(z, 5, 'care', 20260101);
    expect(got).toBe(C.xp.careDayCap);
    expect(giveCareXp(z, 5, 'care', 20260102)).toBe(5);
    const y = newZoo(3, 0);
    let pets = 0;
    for (let i = 0; i < 100; i++) pets += giveCareXp(y, 3, 'pet', 20260101);
    expect(pets).toBe(C.xp.petPerDay);
  });
});

describe('what opens at which level', () => {
  it('opens everything of the first two star tiers at level 1 (a new player loses nothing)', () => {
    for (const s of SPECIES) if (s.stars <= 1) expect(unlockLevel(s.id, s.stars), s.id).toBe(1);
    for (const i of ITEMS) if (i.stars <= 1) expect(unlockLevel(i.id, i.stars), i.id).toBe(1);
    const z = newZoo(1, 0);
    z.bestStars = 1;
    for (const s of SPECIES) if (s.stars <= 1) expect(isOpen(z, s.id, s.stars), s.id).toBe(true);
  });
  it('spreads the higher tiers over their levels, cheap things first, and never above the top', () => {
    for (const s of SPECIES) {
      const l = unlockLevel(s.id, s.stars);
      expect(l).toBeGreaterThanOrEqual(C.tiers[s.stars][0]);
      expect(l).toBeLessThanOrEqual(C.levels.max);
    }
    const t3 = ITEMS.filter((i) => i.stars === 3).sort((a, b) => a.price - b.price);
    for (let i = 1; i < t3.length; i++) expect(unlockLevel(t3[i].id, 3)).toBeGreaterThanOrEqual(unlockLevel(t3[i - 1].id, 3));
    const levels = new Set(SPECIES.filter((s) => s.stars === 3).map((s) => unlockLevel(s.id, s.stars)));
    expect(levels.size).toBeGreaterThan(2);
  });
  it('is a second gate next to the star rating, and research still opens a thing', () => {
    const z = newZoo(1, 0);
    z.bestStars = 5;
    const hard = SPECIES.find((s) => s.stars === 5)!;
    expect(unlockLevel(hard.id, 5)).toBeGreaterThan(1);
    expect(levelOpen(z, hard.id, 5)).toBe(false);
    expect(isOpen(z, hard.id, 5)).toBe(false);
    giveXp7(z, xpForLevel(C.levels.max));
    expect(isOpen(z, hard.id, 5)).toBe(true);
    const z2 = newZoo(1, 0);
    z2.unlocked.push(hard.id);
    expect(isOpen(z2, hard.id, 5)).toBe(true);
    expect(buyAnimal(newZoo(2, 0), hard.id, 3, 3)).toMatchObject({ ok: false, why: 'locked' });
  });
  it('tells what opens at a level', () => {
    const lvl = unlockLevel(SPECIES.find((s) => s.stars === 2)!.id, 2);
    expect(lvl).toBeGreaterThanOrEqual(2);
    expect(opensAt(1)).toEqual([]);
    expect(opensAt(C.tiers[2][0]).length).toBeGreaterThan(0);
  });
});

describe('limits on kinds of animal and on shops', () => {
  it('lets a new player buy a few of a kind and more as the level rises', () => {
    expect(speciesLimitAt(1, 'plains-zebra')).toBe(C.speciesLimit.base);
    expect(speciesLimitAt(1 + C.speciesLimit.every, 'plains-zebra')).toBe(C.speciesLimit.base + 1);
    for (let l = 2; l <= C.levels.max; l++) expect(speciesLimitAt(l, 'plains-zebra')).toBeGreaterThanOrEqual(speciesLimitAt(l - 1, 'plains-zebra'));
    expect(speciesLimitAt(C.levels.max, 'plains-zebra')).toBeLessThanOrEqual(C.speciesLimit.max);
    // enough room for the guided first pen
    expect(C.speciesLimit.base).toBeGreaterThanOrEqual(3);
  });
  it('stops the purchase at the limit with a reason, and a baby does not count', () => {
    const z = pen();
    expect(z.animals.length).toBe(3);
    const r = buyAnimal(z, 'plains-zebra', 5, 5);
    expect(r.ok).toBe(true);
    expect(speciesFull(z, 'plains-zebra')).toBe(true);
    expect(lastLimit()).toMatchObject({ kind: 'species', id: 'plains-zebra', limit: C.speciesLimit.base });
    expect(lastLimit()!.nextLevel).toBeGreaterThan(1);
    expect(buyAnimal(z, 'plains-zebra', 6, 5)).toMatchObject({ ok: false, why: 'cap' });
    expect(z.animals.length).toBe(4);
    z.animals[0].baby = true;
    expect(speciesFull(z, 'plains-zebra')).toBe(false);
    giveXp7(z, xpForLevel(10));
    expect(speciesFull(z, 'plains-zebra')).toBe(false);
  });
  it('limits shops by size and level', () => {
    const z = newZoo(4, 0);
    z.dollars = 1e6;
    const cart = ITEMS.find((i) => shopSize(i) === 'cart')!;
    const stall = ITEMS.find((i) => shopSize(i) === 'stall')!;
    const large = ITEMS.find((i) => shopSize(i) === 'large')!;
    expect(cart && stall && large).toBeTruthy();
    expect(shopLimitAt(1, 'cart')).toBe(3);
    expect(shopLimitAt(1, 'stall')).toBe(2);
    expect(shopLimitAt(1, 'large')).toBe(1);
    expect(shopLimitAt(C.shops.every, 'large')).toBe(2);
    expect(shopSize(ITEM.get('bench')!)).toBeNull();
    z.bestStars = 5;
    giveXp7(z, xpForLevel(C.levels.max));
    // (at the top level the limit is higher, so use a level-1 zoo to test the stop itself)
    const z1 = newZoo(4, 0);
    z1.dollars = 1e6;
    z1.bestStars = 5;
    z1.unlocked.push(large.id);
    let x = 1;
    expect(place(z1, large.id, x, 3)).toMatchObject({ ok: true });
    x += large.w + 1;
    const r = place(z1, large.id, x, 3);
    expect(r).toMatchObject({ ok: false, why: 'cap' });
    expect(lastLimit()).toMatchObject({ kind: 'shop', id: large.id, limit: 1 });
    expect(shopFull(z1, large.id)).toBe(true);
    expect(shopFull(z1, large.id, z1.items[0].id)).toBe(false);
  });
});

describe('tills', () => {
  it('keep what comes in, up to the cap of their level, and the rest half goes to the wallet', () => {
    const z = newZoo(6, 0);
    z.dollars = 0;
    expect(payIn(z, GATE, 10)).toBe(10);
    expect(tillHas(z, GATE)).toBe(10);
    expect(z.dollars).toBe(0);
    const cap = tillCap(z, GATE);
    expect(cap).toBe(C.tills.gateCap[0]);
    payIn(z, GATE, cap + 100);
    expect(tillHas(z, GATE)).toBe(cap);
    expect(z.dollars).toBe(Math.floor((10 + 100) * C.tills.overflowKeep));
    // a loss (a negative amount) is the wallet's
    const before = z.dollars;
    payIn(z, GATE, -3);
    expect(z.dollars).toBe(before - 3);
  });
  it('are collected into the wallet (whole dollars), counted, and earn a little XP', () => {
    const z = newZoo(6, 0);
    z.dollars = 0;
    payIn(z, GATE, 12);
    const n = collect(z, GATE);
    expect(n).toBe(12);
    expect(z.dollars).toBe(12);
    expect(tillHas(z, GATE)).toBe(0);
    expect(z.extra.b7a.collected).toBe(1);
    expect(z.extra.b7a.collectedDollars).toBe(12);
    expect(collect(z, GATE)).toBe(0);
    expect(collect(z, '999')).toBe(0);
  });
  it('upgrade to five levels, hold more and fill faster', () => {
    const z = newZoo(6, 0);
    z.dollars = 1e6;
    const caps = [tillCap(z, GATE)];
    for (let i = 0; i < 4; i++) { const r = upgradeTill(z, GATE); expect(r.ok).toBe(true); caps.push(tillCap(z, GATE)); }
    expect(caps).toEqual([...C.tills.gateCap]);
    expect(upgradeTill(z, GATE)).toEqual({ ok: false, why: 'max' });
    z.dollars = 0;
    z.extra.b7a.tills[GATE].lvl = 2;
    expect(upgradeTill(z, GATE)).toEqual({ ok: false, why: 'money' });
    z.extra.b7a.tills[GATE].n = 0;
    payIn(z, GATE, 100);
    expect(tillHas(z, GATE)).toBeCloseTo(100 * C.tills.rate[1], 5);
  });
  it('pay the bills when the wallet is short (never a strike for an uncollected coin)', () => {
    const z = newZoo(6, 0);
    z.dollars = 5;
    payIn(z, GATE, 50);
    expect(bankFor(z, 30)).toBe(25);
    expect(z.dollars).toBe(30);
    expect(tillHas(z, GATE)).toBe(25);
    expect(bankFor(z, 20)).toBe(0);
  });
  it('get a coin pin when they hold enough, and a full one says so', () => {
    const z = pen();
    z.items.length = 0;
    furnish(z, 8, 9, ['stall-burger']);
    const stall = z.items.find((i) => i.kind === 'stall-burger')!;
    expect(tillPins(z)).toEqual([]);
    payIn(z, String(stall.id), C.tills.pinAt + 1);
    const pins = tillPins(z);
    expect(pins.length).toBe(1);
    expect(pins[0]).toMatchObject({ key: String(stall.id), kind: 'stall-burger', full: false });
    payIn(z, String(stall.id), 10000);
    expect(tillPins(z)[0].full).toBe(true);
  });
  it('take what the gate and a stall earn in a day of play without double-counting', () => {
    const z = rich(9);
    z.noMissions = true;
    enclosure(z, 1, 1, 9, 7, 'savanna');
    furnish(z, 2, 2, ['log-hollow', 'pond', 'tree-acacia', 'log', 'ball']);
    animals(z, 'plains-zebra', 3, 3, 5);
    // (goals and missions pay dollars too: they are all done, so that only the guests' money moves)
    z.goals = GOALS.map((g) => g.id);
    z.dollars = 0;
    z.extra.b7a.tills = {};
    // (half a day: before the bills of the night are paid out of the tills)
    fastForward(z, DAY_SECONDS * 0.5);
    // whatever the guests paid is in the tills, the wallet or the stats, never more than once
    const inTills = Object.values(z.extra.b7a.tills).reduce((a, t) => a + t.n, 0);
    expect(z.dollars + inTills).toBeLessThanOrEqual(z.stats.guestMoney + 50 + 1);
    if (z.stats.guestsTotal > 0) expect(tillHas(z, GATE) + z.dollars).toBeGreaterThan(0);
  });
  it('are let go with their thing: what was in a sold stall goes to the wallet', () => {
    const z = pen();
    furnish(z, 8, 9, ['stall-burger']);
    const stall = z.items.find((i) => i.kind === 'stall-burger')!;
    payIn(z, String(stall.id), 20);
    z.items = z.items.filter((i) => i !== stall);
    z.rev++;
    const d = z.dollars;
    stepZoo(z, 1);
    expect(z.extra.b7a.tills[String(stall.id)]).toBeUndefined();
    expect(z.dollars).toBeGreaterThanOrEqual(d + 20);
  });
});

describe('equipment charges', () => {
  it('starts full, runs down with the animals that use it, and is never below nothing', () => {
    const z = pen();
    const pond = z.items.find((i) => i.kind === 'pond')!;
    expect(hasGear('pond')).toBe(true);
    expect(hasGear('bench')).toBe(false);
    expect(gearOf(z, pond)).toMatchObject({ c: C.equip.maxCharges[0], lvl: 1, max: C.equip.maxCharges[0] });
    expect(chargeShare(z, pond)).toBe(1);
    const L = layoutOf(z);
    stepGear(z, L, 120);
    expect(gearOf(z, pond).c).toBeCloseTo(C.equip.maxCharges[0] - (3 * 120) / C.equip.useEvery, 5);
    stepGear(z, L, 1e7);
    expect(gearOf(z, pond).c).toBe(0);
    expect(emptyPenalty(z, L.exhibits[0])).toBeGreaterThan(0);
    expect(emptyPenalty(z, L.exhibits[0])).toBeLessThanOrEqual(C.equip.maxPenalty);
  });
  it('does not wear out in a pen with no animals', () => {
    const z = pen();
    z.animals.length = 0;
    const pond = z.items.find((i) => i.kind === 'pond')!;
    gearOf(z, pond);
    stepGear(z, layoutOf(z), 1e5);
    expect(chargeShare(z, pond)).toBe(1);
  });
  it('is refilled or repaired for a few cheap dollars, and says when it is full or the dollars are short', () => {
    const z = pen();
    const ball = z.items.find((i) => i.kind === 'ball')!;
    expect(refill(z, ball.id)).toEqual({ ok: false, why: 'full' });
    stepGear(z, layoutOf(z), 1e7);
    const q = refillCost(z, ball);
    expect(q.missing).toBe(C.equip.maxCharges[0]);
    expect(q.cost).toBe(Math.max(1, Math.round(q.missing * C.equip.refillCost.toy)));
    expect(q.cost).toBeLessThan(20);
    z.dollars = 0;
    expect(refill(z, ball.id)).toEqual({ ok: false, why: 'money' });
    z.dollars = 100;
    expect(refill(z, ball.id)).toEqual({ ok: true, cost: q.cost });
    expect(z.dollars).toBe(100 - q.cost);
    expect(chargeShare(z, ball)).toBe(1);
    expect(refill(z, 99999)).toEqual({ ok: false, why: 'nothing' });
  });
  it('holds more at a higher level', () => {
    const z = pen();
    const pond = z.items.find((i) => i.kind === 'pond')!;
    for (let i = 1; i < 5; i++) {
      const r = upgradeGear(z, pond.id);
      expect(r.ok).toBe(true);
      expect(gearOf(z, pond).max).toBe(C.equip.maxCharges[i]);
      expect(gearOf(z, pond).c).toBe(C.equip.maxCharges[i]);
    }
    expect(upgradeGear(z, pond.id)).toEqual({ ok: false, why: 'max' });
  });
  it('shows a pin for low things in pens with animals only', () => {
    const z = pen();
    const L = layoutOf(z);
    expect(gearPins(z, L)).toEqual([]);
    stepGear(z, L, 1e7);
    const pins = gearPins(z, L);
    expect(pins.length).toBeGreaterThanOrEqual(2);
    expect(pins.every((p) => p.empty)).toBe(true);
    expect(new Set(pins.map((p) => p.cls))).toEqual(new Set(['water', 'toy']));
    z.animals.length = 0;
    expect(gearPins(z, layoutOf(z))).toEqual([]);
  });
  it('never makes an animal worse than a little unhappy: empty things are a small penalty', () => {
    const z = pen();
    stepGear(z, layoutOf(z), 1e7);
    for (const a of z.animals) { a.happy = 80; a.food = 100; }
    fastForward(z, 30);
    for (const a of z.animals) { expect(a.happy).toBeGreaterThan(30); expect(a.health).toBeGreaterThanOrEqual(10); }
  });
});

describe('animal levels, sex and babies', () => {
  it('starts at level 1 and grows with care; the level adds appeal', () => {
    const z = pen();
    const a = z.animals[0];
    expect(animalLevel(z, a)).toBe(1);
    expect(appealBonus(z, a)).toBe(0);
    expect(giveAnimalXp(z, a, C.animal.xpPerLevel)).toBe(true);
    expect(animalLevel(z, a)).toBe(2);
    expect(appealBonus(z, a)).toBeCloseTo(C.animal.appealPerLevel, 5);
    giveAnimalXp(z, a, 1e9);
    expect(animalLevel(z, a)).toBe(C.animal.max);
    a.happy = 100;
    expect(sightOf7(z, a, 5)).toBeCloseTo(5 + (C.animal.max - 1) * C.animal.appealPerLevel, 5);
    expect(giveAnimalXp(z, a, -4)).toBe(false);
  });
  it('lets a higher level draw more guests', () => {
    const z = pen();
    for (const a of z.animals) a.happy = 100;
    const before = factsOf(z).sights;
    const pull0 = pullBonus(z);
    for (const a of z.animals) giveAnimalXp(z, a, 1e9);
    expect(factsOf(z).sights).toBeGreaterThan(before);
    expect(pullBonus(z)).toBeGreaterThan(pull0);
  });
  it('makes a baby draw twice (the config number) what a grown-up of the same kind draws', () => {
    const z = pen();
    const a = z.animals[0];
    a.happy = 100;
    a.baby = true;
    a.age = 0;
    const adult = z.animals[1];
    adult.happy = 100;
    expect(sightOf7(z, a, 4)).toBeCloseTo(sightOf7(z, adult, 4) * C.animal.babyVisitors, 5);
  });
  it('has a sex that the child can switch, and a helper for what a baby inherits', () => {
    const z = pen();
    const a = z.animals[0];
    const first = sexOf(z, a);
    expect(['m', 'f']).toContain(first);
    expect(switchSex(z, a)).not.toBe(first);
    expect(sexOf(z, a)).not.toBe(first);
    expect(switchSex(z, a)).toBe(first);
    expect(inheritedXp(z, [])).toBe(0);
    giveAnimalXp(z, z.animals[1], 80);
    expect(inheritedXp(z, [z.animals[1], z.animals[2]])).toBe(40);
  });
  it('keeps breeding as it was for a boy and a girl (7b: two of one sex have no baby until one is switched)', () => {
    const z = rich(11);
    enclosure(z, 1, 1, 10, 10, 'savanna');
    furnish(z, 2, 2, ['log-hollow', 'pond', 'tree-acacia', 'log', 'ball']);
    animals(z, 'plains-zebra', 2, 3, 6);
    for (const a of z.animals) if (sexOf(z, a) !== 'm') switchSex(z, a);
    // (7b: a boy and a girl: one of them is switched)
    switchSex(z, z.animals[0]);
    // (looked after four times a day, so that no chance illness of an animal decides the test)
    for (let i = 0; i < 16; i++) { for (const a of z.animals) { a.happy = 100; a.health = 100; a.food = 100; } fastForward(z, DAY_SECONDS / 4); }
    expect(z.stats.babies).toBeGreaterThanOrEqual(1);
  });
});

describe('hands-on care', () => {
  it('gives piles of mess for a dirty pen, none for a clean one, and sweeping cleans the animals', () => {
    const z = pen();
    const L = layoutOf(z);
    expect(piles(z, L, 0)).toBe(0);
    for (const a of z.animals) a.dirt = 70;
    const n = piles(z, L, 0);
    expect(n).toBeGreaterThanOrEqual(3);
    expect(n).toBeLessThanOrEqual(C.care.maxPiles);
    const d = z.dollars;
    const h0 = z.animals[0].happy;
    let left = n;
    for (let i = 0; i < n; i++) { sweep(z, L, 0, 1, left); left--; }
    for (const a of z.animals) expect(a.dirt).toBeLessThan(1);
    expect(z.animals[0].happy).toBeGreaterThan(h0);
    expect(z.dollars).toBeGreaterThan(d);
    expect(z.extra.b7a.cleaned).toBe(n);
    expect(piles(z, L, 0)).toBe(0);
  });
  it('lowers an animal that is filthy and thirsty or wants to play, only a little', () => {
    const z = pen();
    const a = z.animals[0];
    expect(needPenalty(z, a)).toBe(0);
    a.dirt = 80;
    recOf(z, a).thirst = 90;
    recOf(z, a).play = 90;
    expect(needPenalty(z, a)).toBeLessThan(0);
    expect(needPenalty(z, a)).toBeGreaterThan(-10);
  });
  it('brings the wish to play and drink back with time, and a pond and toy with charges settle it', () => {
    const z = pen();
    const L = layoutOf(z);
    z.items = z.items.filter((i) => i.kind !== 'pond' && i.kind !== 'ball');
    z.rev++;
    const L2 = layoutOf(z);
    stepNeeds(z, L2, C.needs.playEvery);
    expect(wants(z, L2).map((w) => w.kind).sort()).toEqual(['play', 'water']);
    const z2 = pen();
    const L3 = layoutOf(z2);
    stepNeeds(z2, L3, C.needs.playEvery * 3);
    expect(wants(z2, L3)).toEqual([]);
    void L;
  });
  it('plays with an animal: happier, XP, a toy it likes is better; and pets have a heart', () => {
    const z = pen();
    const a = z.animals[0];
    a.happy = 40;
    const likes = toyChoices(a.sp);
    expect(likes.length).toBeGreaterThan(1);
    expect(likes.length).toBeLessThanOrEqual(4);
    const r = play(z, a.id, likes[0]);
    expect(r.ok).toBe(true);
    expect(r.happy).toBeGreaterThan(0);
    expect(recOf(z, a).play).toBe(0);
    expect(z.extra.b7a.played).toBe(1);
    expect(z.extra.b7a.xp).toBeGreaterThan(0);
    expect(play(z, 424242, 'ball').ok).toBe(false);
    a.happy = 40;
    const p = pet(z, a.id);
    expect(p.ok).toBe(true);
    expect(a.happy).toBe(40 + C.care.petHappy);
    expect(z.extra.b7a.petted).toBe(1);
    expect(pet(z, 424242).ok).toBe(false);
  });
  it('gives water to thirsty animals', () => {
    const z = pen();
    const L = layoutOf(z);
    for (const a of z.animals) recOf(z, a).thirst = 100;
    expect(giveWater(z, L, 0)).toBe(3);
    expect(giveWater(z, L, 0)).toBe(0);
    expect(z.extra.b7a.watered).toBe(3);
  });
  it('lets keepers do it by themselves, more with each level', () => {
    const run = (lvl: number): number => {
      const z = pen();
      z.staff.push({ id: 900, kind: 'keeper', x: 3, y: 3, route: [], job: null, busy: 0, face: 0, dir: 1, wage: 0, idle: 0, lvl });
      for (const a of z.animals) a.dirt = 90;
      // (only the keepers' small cares, called directly: ten game hours)
      for (let i = 0; i < 60; i++) stepAuto(z, layoutOf(z), 10);
      return z.animals.reduce((n, a) => n + (90 - a.dirt), 0);
    };
    expect(run(1)).toBeGreaterThan(0);
    expect(run(5)).toBeGreaterThan(run(1));
    // nobody does it on strike
    const z = pen();
    z.strike = true;
    z.staff.push({ id: 901, kind: 'keeper', x: 3, y: 3, route: [], job: null, busy: 0, face: 0, dir: 1, wage: 0, idle: 0, lvl: 5 });
    for (const a of z.animals) a.dirt = 90;
    for (let i = 0; i < 60; i++) stepAuto(z, layoutOf(z), 10);
    expect(z.animals.every((a) => a.dirt === 90)).toBe(true);
  });
});

describe('older saves', () => {
  it('give a new zoo level 1 and nothing from before', () => {
    const z = newZoo(8, 0);
    expect(playerLevel(z)).toBe(1);
    expect(z.extra.b7a.mapped).toBe(true);
    expect(z.extra.b7a.xp).toBe(0);
  });
  it('map a zoo from before 7a to a level from what it owns, once, and never take anything away', () => {
    const z = rich(2);
    enclosure(z, 1, 1, 9, 7, 'savanna');
    animals(z, 'plains-zebra', 6, 3, 3);
    furnish(z, 2, 2, ['log-hollow', 'pond', 'ball', 'tree-acacia']);
    z.goals = ['stars-2', 'species-1', 'animals-5'];
    const raw = JSON.parse(JSON.stringify(z));
    delete raw.extra.b7a;
    const m = mend(raw);
    expect(m.extra.b7a.mapped).toBe(true);
    const lvl = playerLevel(m);
    expect(lvl).toBeGreaterThan(1);
    // the six zebras are within the limit of the level it was given
    expect(speciesLimitAt(lvl, 'plains-zebra')).toBeGreaterThanOrEqual(6);
    expect(m.animals.length).toBe(z.animals.length);
    expect(m.items.length).toBe(z.items.length);
    // at least the end of the star tier it reached: everything it could buy before is open
    expect(lvl).toBeGreaterThanOrEqual(C.tiers[5][1] > 0 ? Math.min(C.migrate.max, C.tiers[5][1]) : 1);
    // reading it again does not change it
    const again = mend(JSON.parse(JSON.stringify(m)));
    expect(again.extra.b7a.xp).toBe(m.extra.b7a.xp);
    expect(playerLevel(again)).toBe(lvl);
    // and the counters it had are not paid again as XP
    syncXp(again);
    expect(again.extra.b7a.xp).toBe(m.extra.b7a.xp);
  });
  it('map a small old zoo to a small level', () => {
    const z = pen();
    const raw = JSON.parse(JSON.stringify(z));
    delete raw.extra.b7a;
    raw.bestStars = 1;
    const m = mend(raw);
    expect(playerLevel(m)).toBeLessThan(10);
    expect(mapOldSave(m)).toBe(playerLevel(m));
  });
  it('read garbage safely', () => {
    for (const bad of [null, 5, 'x', [], { xp: 'a', tills: 4, gear: { x: 1 }, an: { '1': { sex: 'q', xp: -4, play: 900 } }, seen: { rounds: -9 } }]) {
      const b = mendB7a(bad);
      expect(b.xp).toBeGreaterThanOrEqual(0);
      expect(b.lvlSeen).toBeGreaterThanOrEqual(1);
      for (const a of Object.values(b.an)) { expect(['m', 'f']).toContain(a.sex); expect(a.play).toBeLessThanOrEqual(100); expect(a.xp).toBeGreaterThanOrEqual(0); }
    }
    expect(mendB7a(undefined).mapped).toBe(false);
    expect(mendB7a({}).mapped).toBe(true);
    const x = mendExtra({ b7a: { xp: 50, tills: { gate: { n: 12.345, lvl: 3 }, '!!': { n: 1 } }, gear: { '5': { c: 7, lvl: 2 } }, an: { '7': { xp: 9, sex: 'f', play: 10, thirst: 20 } } } });
    expect(x.b7a.xp).toBe(50);
    expect(x.b7a.tills.gate).toEqual({ n: 12.35, lvl: 3 });
    expect(Object.keys(x.b7a.tills)).toEqual(['gate']);
    expect(x.b7a.gear['5']).toEqual({ c: 7, lvl: 2 });
    expect(x.b7a.an['7']).toEqual({ xp: 9, sex: 'f', play: 10, thirst: 20 });
    expect(newExtra().b7a).toEqual(newB7a());
  });
  it('drop the records of animals and things that are gone', () => {
    const z = pen();
    z.extra.b7a.an['999'] = { xp: 1, sex: 'm', play: 0, thirst: 0 };
    z.extra.b7a.gear['998'] = { c: 5, lvl: 1 };
    z.extra.b7a.tills['997'] = { n: 8, lvl: 1 };
    const d = z.dollars;
    const m = mend(JSON.parse(JSON.stringify(z)));
    expect(m.extra.b7a.an['999']).toBeUndefined();
    expect(m.extra.b7a.gear['998']).toBeUndefined();
    expect(m.extra.b7a.tills['997']).toBeUndefined();
    expect(m.dollars).toBe(d + 8);
    void animalsIn;
    void itemsOf;
  });
});
