import { describe, expect, it } from 'vitest';
import { buyAnimal, buyLand, paint, place } from '../src/zoo/actions';
import { factsOf, guestsPerDay, priceFactor, ratingOf, worthOf } from '../src/zoo/economy';
import { layoutOf } from '../src/zoo/layout';
import { analyse, fastForward, DAY_SECONDS } from '../src/zoo/sim';
import { addStaff, animals, enclosure, furnish, rich, smallZoo } from './zoo-helpers';
import { mend, newZoo } from '../src/zoo/state';
import { GOALS } from '../src/zoo/goals';

describe('layout', () => {
  it('finds enclosures that a fence closes, and not the grounds', () => {
    const z = smallZoo();
    const L = layoutOf(z);
    expect(L.exhibits.length).toBe(1);
    expect(L.exhibits[0].tiles.length).toBe(7 * 5);
    expect(L.exhibits[0].open.length).toBe(1);
  });
  it('an open fence is not an enclosure', () => {
    const z = rich();
    enclosure(z, 1, 1, 6, 6);
    // take away a piece
    delete z.fences['3,1'];
    z.rev++;
    expect(layoutOf(z).exhibits.length).toBe(0);
  });
  it('guests can reach things on the path network', () => {
    const z = smallZoo();
    const L = layoutOf(z);
    const bench = z.items.findIndex((i) => i.kind === 'bench');
    expect(L.access.get(bench)!.length).toBeGreaterThan(0);
  });
});

describe('animals', () => {
  it('cannot be put outside an enclosure', () => {
    const z = rich();
    const r = buyAnimal(z, 'plains-zebra', 5, 5);
    expect(r.ok).toBe(false);
  });
  it('are happy with the right ground, water and shelter, and sad with the wrong ground', () => {
    const good = smallZoo();
    fastForward(good, 200);
    const happy = good.animals.map((a) => a.happy);
    const bad = rich();
    enclosure(bad, 1, 1, 9, 7, 'snow');
    furnish(bad, 2, 2, ['log-hollow', 'pond']);
    animals(bad, 'plains-zebra', 3, 3, 5);
    fastForward(bad, 200);
    expect(Math.min(...happy)).toBeGreaterThan(60);
    expect(Math.max(...bad.animals.map((a) => a.happy))).toBeLessThan(Math.min(...happy));
  });
  it('predators with prey are unhappy and flagged', () => {
    const z = rich();
    enclosure(z, 1, 1, 9, 9, 'savanna');
    furnish(z, 2, 2, ['log-hollow', 'pond']);
    animals(z, 'plains-zebra', 2, 3, 6);
    animals(z, 'african-lion', 2, 3, 8);
    const an = analyse(z, true);
    expect([...an.needs.values()].every((n) => n.mixed)).toBe(true);
  });
  it('hungry animals get fed by a keeper, and do not die when nobody cares', () => {
    const z = smallZoo();
    for (const a of z.animals) a.food = 10;
    addStaff(z, 'keeper');
    fastForward(z, 60);
    expect(Math.min(...z.animals.map((a) => a.food))).toBeGreaterThan(60);
    const n = smallZoo();
    n.stats.learned = 0;
    fastForward(n, DAY_SECONDS * 6);
    expect(n.animals.length).toBeGreaterThanOrEqual(3);
    expect(Math.min(...n.animals.map((a) => a.health))).toBeGreaterThanOrEqual(10);
  });
  it('a vet heals sick animals', () => {
    const z = smallZoo();
    for (const a of z.animals) a.health = 20;
    addStaff(z, 'vet');
    fastForward(z, 60);
    expect(Math.min(...z.animals.map((a) => a.health))).toBeGreaterThan(90);
  });
  it('happy pairs have babies over some days', () => {
    const z = rich(3);
    enclosure(z, 1, 1, 10, 10, 'savanna');
    furnish(z, 2, 2, ['log-hollow', 'pond', 'tree-acacia', 'log']);
    animals(z, 'plains-zebra', 2, 3, 5);
    addStaff(z, 'keeper');
    fastForward(z, DAY_SECONDS * 12);
    expect(z.animals.length).toBeGreaterThan(2);
    expect(z.stats.babies).toBeGreaterThan(0);
  });
});

describe('guests and money', () => {
  it('come, spend and leave; income appears', () => {
    const z = smallZoo();
    z.price = 5;
    const before = z.dollars;
    fastForward(z, DAY_SECONDS * 1.2);
    expect(z.stats.guestsTotal).toBeGreaterThan(3);
    expect(z.dollars).toBeGreaterThan(before - 500);
    expect(z.stats.guestMoney).toBeGreaterThan(0);
  });
  it('a high price brings fewer guests than a fair one', () => {
    const fair = smallZoo();
    const dear = smallZoo();
    dear.price = 100;
    fastForward(fair, DAY_SECONDS);
    fastForward(dear, DAY_SECONDS);
    expect(dear.stats.guestsTotal).toBeLessThan(fair.stats.guestsTotal * 0.3);
  });
  it('the price curve falls with the price', () => {
    expect(priceFactor(0, 10)).toBeGreaterThan(priceFactor(10, 10));
    expect(priceFactor(10, 10)).toBeGreaterThan(priceFactor(20, 10));
    expect(priceFactor(40, 10)).toBe(0);
  });
  it('a zoo without animals has no guests', () => {
    const z = rich();
    expect(guestsPerDay(z)).toBe(0);
  });
  it('litter is picked up by a cleaner', () => {
    const z = smallZoo();
    z.litter['5,8'] = 2;
    z.litter['6,8'] = 1;
    addStaff(z, 'cleaner');
    fastForward(z, 30);
    expect(Object.keys(z.litter).length).toBe(0);
  });
  it('needs are served: guests use toilets and food', () => {
    const z = smallZoo();
    z.price = 2;
    fastForward(z, DAY_SECONDS * 2);
    expect(z.stats.guestMoney).toBeGreaterThan(z.stats.guestsTotal * 2);
  });
});

describe('days, bills and strikes', () => {
  it('pays upkeep and wages at the end of the day, and never goes below zero', () => {
    const z = smallZoo();
    z.dollars = 20;
    addStaff(z, 'keeper');
    z.dollars = 20;
    fastForward(z, DAY_SECONDS * 1.1);
    expect(z.dollars).toBeGreaterThanOrEqual(0);
  });
  it('staff strike gently when the zoo is broke and come back when it can pay', () => {
    const z = smallZoo();
    addStaff(z, 'keeper', 'cleaner', 'keeper', 'cleaner');
    z.goals = GOALS.map((g) => g.id);
    z.dollars = 0;
    z.price = 100;
    fastForward(z, DAY_SECONDS);
    expect(z.strike).toBe(true);
    expect(z.animals.length).toBeGreaterThanOrEqual(3);
    z.dollars = 5000;
    fastForward(z, DAY_SECONDS);
    expect(z.strike).toBe(false);
  });
  it('the zoo has no catch-up for time away: its time is frozen while the child is away', async () => {
    const mod = await import('../src/zoo/sim');
    expect('catchUp' in mod).toBe(false);
    const z = smallZoo();
    const before = JSON.stringify([z.dollars, z.day, z.minute, z.animals.map((a) => [a.food, a.happy, a.dirt])]);
    // nothing runs between visits: loading an old save changes nothing, however long ago it was left
    const back = mend(JSON.parse(JSON.stringify({ ...z, visitors: [], seen: 1 })));
    expect(JSON.stringify([back.dollars, back.day, back.minute, back.animals.map((a) => [a.food, a.happy, a.dirt])])).toBe(before);
    expect('seen' in back).toBe(false);
  });
});

describe('rating', () => {
  it('starts at one star and grows with a bigger, better zoo', () => {
    const start = rich();
    expect(ratingOf(start).stars).toBe(1);
    const z = smallZoo();
    const small = ratingOf(z);
    fastForward(z, 120);
    const better = ratingOf(z);
    expect(better.score).toBeGreaterThan(ratingOf(start).score);
    expect(small.stars).toBeLessThanOrEqual(3);
  });
  it('worth rises with animals', () => {
    const a = rich();
    const b = smallZoo();
    fastForward(b, 100);
    expect(worthOf(b)).toBeGreaterThan(worthOf(a));
  });
  it('land and layout: buying land needs money and a neighbour', () => {
    const z = newZoo(1, 0);
    expect(buyLand(z, 5, 5).ok).toBe(false);
    z.dollars = 100000;
    expect(buyLand(z, 1, 0).ok).toBe(true);
    expect(z.land).toContain('1,0');
    expect(paint(z, { type: 'path', kind: 'dirt' }, [[13, 3]]).ok).toBe(true);
    expect(place(z, 'bench', 14, 3).ok).toBe(true);
  });
  it('factsOf counts species', () => {
    const z = smallZoo();
    expect(factsOf(z).species).toBe(1);
    expect(factsOf(z).animals).toBe(3);
  });
});
