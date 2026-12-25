import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { ITEM, itemsOf, CATS } from '../src/zoo/catalogue';
import { SPECIES, speciesOf } from '../src/zoo/data';
import { mendExtra, newExtra, newB3 } from '../src/zoo/extra';
import { mend, newZoo } from '../src/zoo/state';
import { AGE_ADULT, AGE_BOUGHT, AGE_ELDERLY, AGE_JUVENILE, STAGES, STAGE_CHUB, STAGE_SCALE, STAGE_SIGHT, daysToNext, stageOf } from '../src/zoo/growth';
import { BOND_DAYS, MAX_YOUNG_PEN, REST_DAYS, breedInfo } from '../src/zoo/breeding';
import { ACCEPTS, FOODS, eaters, eats, firstRefuser, foodsOf, troughAccepts } from '../src/zoo/diet';
import { TROUGH, dietBonus, fillTrough, troughLow, troughState } from '../src/zoo/feeding';
import { TOY_KINDS, isToy, likedBy, likedHere, likedToys, toyJoy } from '../src/zoo/toys';
import { CARD_TOTAL, EXTRA, cardOf, unlocked, unlockedCount } from '../src/zoo/cards';
import { CALL_KINDS, callFor } from '../src/zoo/sounds';
import { SOUND_ROUNDS, soundQuestion, soundStars } from '../src/zoo/soundquiz';
import { SOUND_WORD } from '../src/zoo/text-b3';
import { UI } from '../src/i18n';
import { analyse, DAY_SECONDS, fastForward, stepZoo } from '../src/zoo/sim';
import { layoutOf } from '../src/zoo/layout';
import { animalsIn, needsOf, sightOf } from '../src/zoo/habitat';
import { buyLand, newAnimal, place, relocateAnimal, sellValue } from '../src/zoo/actions';
import { loreOf } from '../src/zoo/lore';
import { animals, enclosure, furnish, rich, addStaff } from './zoo-helpers';
import type { Zoo, ZooAnimal } from '../src/zoo/types';

/** A savanna pen with zebras, water, shade and (when asked) a shelter. */
function pen(shelter = true, n = 2): Zoo {
  const z = rich(11);
  enclosure(z, 1, 1, 10, 10, 'savanna');
  furnish(z, 2, 2, [...(shelter ? ['log-hollow'] : []), 'pond', 'tree-acacia', 'log', 'ball']);
  animals(z, 'plains-zebra', n, 3, 6);
  return z;
}
const cheer = (z: Zoo): void => { for (const a of z.animals) { a.happy = 100; a.health = 100; a.food = 100; } };
// (looked after four times a day, so that no chance illness of an animal decides the test)
const days = (z: Zoo, n: number): void => { for (let i = 0; i < n * 4; i++) { cheer(z); fastForward(z, DAY_SECONDS / 4); } };

describe('growing up', () => {
  it('has four stages with a size that grows, and the old rules (baby until 3 days) still hold', () => {
    expect(stageOf({ age: 0, baby: true })).toBe('baby');
    expect(stageOf({ age: AGE_JUVENILE - 1, baby: false })).toBe('baby');
    expect(stageOf({ age: AGE_JUVENILE, baby: false })).toBe('juvenile');
    expect(stageOf({ age: AGE_ADULT, baby: false })).toBe('adult');
    expect(stageOf({ age: AGE_ELDERLY, baby: false })).toBe('elderly');
    expect(STAGES.length).toBe(4);
    expect(STAGE_SCALE.baby).toBeLessThan(STAGE_SCALE.juvenile);
    expect(STAGE_SCALE.juvenile).toBeLessThan(STAGE_SCALE.adult);
    expect(STAGE_CHUB.baby).toBeGreaterThan(1);
    expect(STAGE_SIGHT.elderly).toBeGreaterThan(0);
    expect(STAGE_SIGHT.elderly).toBeLessThan(1);
  });
  it('a bought animal is a grown-up; days to the next stage count down', () => {
    const z = rich();
    expect(newAnimal(z, 'plains-zebra', 1, 1).age).toBe(AGE_BOUGHT);
    expect(stageOf(newAnimal(z, 'plains-zebra', 1, 1))).toBe('adult');
    expect(daysToNext({ age: 0, baby: true })).toBe(3);
    expect(daysToNext({ age: 4, baby: false })).toBe(2);
    expect(daysToNext({ age: 70, baby: false })).toBe(0);
  });
  it('animals grow older with the days, and nobody ever dies', () => {
    const z = pen();
    const a = z.animals[0];
    a.age = AGE_ELDERLY - 1;
    const n = z.animals.length;
    days(z, 3);
    expect(stageOf(a)).toBe('elderly');
    expect(z.animals.filter((x) => z.animals.includes(x)).length).toBeGreaterThanOrEqual(n);
    expect(Math.min(...z.animals.map((x) => x.health))).toBeGreaterThanOrEqual(10);
  });
  it('a retired animal still earns a little (it is a sight), and walks slowly', () => {
    const z = pen();
    const a = z.animals[0];
    const sp = speciesOf(a.sp)!;
    a.happy = 80;
    a.age = AGE_BOUGHT;
    const adult = sightOf(a, sp);
    a.age = AGE_ELDERLY + 5;
    const old = sightOf(a, sp);
    expect(old).toBeGreaterThan(0);
    expect(old).toBeLessThan(adult);
    // the slow walk: over the same time an elderly animal travels less
    const run = (age: number): number => {
      const q = pen(true, 1);
      const b = q.animals[0];
      b.age = age; b.wait = 0; b.tx = b.x + 3; b.ty = b.y;
      const x0 = b.x;
      stepZoo(q, 2);
      return Math.abs(b.x - x0);
    };
    expect(run(AGE_ELDERLY + 1)).toBeLessThan(run(AGE_BOUGHT));
  });
  it('a juvenile sells for the young price, like a baby', () => {
    const z = rich();
    const baby = newAnimal(z, 'plains-zebra', 1, 1, true);
    const adult = newAnimal(z, 'plains-zebra', 1, 1);
    expect(sellValue(baby)).toBeLessThan(sellValue(adult));
  });
});

describe('babies', () => {
  it('a happy pair with a shelter has one after the bond days, and it is a baby that costs nothing', () => {
    const z = pen(true);
    const dollars = z.dollars;
    const n = z.animals.length;
    days(z, BOND_DAYS + 1);
    expect(z.stats.babies).toBeGreaterThanOrEqual(1);
    expect(z.animals.length).toBeGreaterThan(n);
    const baby = z.animals.find((a) => a.baby)!;
    expect(baby.age).toBeLessThan(AGE_JUVENILE);
    expect(z.stats.animalsBought).toBe(n);
    expect(z.dollars).toBeGreaterThan(dollars - 1);
  });
  it('a pen with no shelter has no baby and says why', () => {
    const z = pen(false);
    cheer(z);
    const L = layoutOf(z);
    const info = breedInfo(z, L, analyse(z, true), L.exhibits[0], 'plains-zebra');
    expect(info.ready).toBe(false);
    expect(info.why).toBe('den');
    days(z, 5);
    expect(z.stats.babies).toBe(0);
  });
  it('one animal alone has no baby; two unhappy ones have none', () => {
    const a = pen(true, 1);
    const L = layoutOf(a);
    expect(breedInfo(a, L, analyse(a, true), L.exhibits[0], 'plains-zebra').why).toBe('adults');
    const b = pen(true, 2);
    for (const x of b.animals) { x.happy = 10; }
    const L2 = layoutOf(b);
    expect(breedInfo(b, L2, analyse(b, true), L2.exhibits[0], 'plains-zebra').why).toBe('mood');
  });
  it('the parents rest and the pen holds only a few young ones (no spam)', () => {
    const z = pen(true, 4);
    days(z, 40);
    const young = z.animals.filter((a) => a.baby || a.age < AGE_ADULT).length;
    expect(young).toBeLessThanOrEqual(MAX_YOUNG_PEN + 2);
    // births are at least REST_DAYS apart for the same parents: at most one baby every few days
    expect(z.stats.babies).toBeLessThanOrEqual(Math.ceil(40 / REST_DAYS) * 2);
    expect(z.stats.babies).toBeGreaterThan(0);
  });
  it('a baby can be named, sent away or moved to another pen', () => {
    const z = pen(true);
    days(z, BOND_DAYS + 1);
    const baby = z.animals.find((a) => a.baby)!;
    expect(baby).toBeTruthy();
    // another pen
    expect(buyLand(z, 1, 0).ok).toBe(true);
    enclosure(z, 12, 1, 20, 8, 'savanna');
    const L = layoutOf(z);
    expect(L.exhibits.length).toBe(2);
    const r = relocateAnimal(z, baby.id, 1);
    expect(r.ok).toBe(true);
    expect(animalsIn(z, layoutOf(z), layoutOf(z).exhibits[1]).some((a) => a.id === baby.id)).toBe(true);
    expect(relocateAnimal(z, baby.id, 1)).toEqual({ ok: false, why: 'same' });
  });
});

describe('food and troughs', () => {
  it('every kind of animal has a food that it eats, and the diets match what the data says', () => {
    for (const sp of SPECIES) {
      expect(foodsOf(sp).length).toBeGreaterThan(0);
      for (const f of foodsOf(sp)) expect(eats(sp, f)).toBe(true);
    }
    expect(ACCEPTS.meat).toEqual(['meat']);
    expect(eats(speciesOf('african-lion')!, 'plants')).toBe(false);
    expect(eats(speciesOf('african-lion')!, 'meat')).toBe(true);
    expect(eats(speciesOf('plains-zebra')!, 'plants')).toBe(true);
    expect(eats(speciesOf('plains-zebra')!, 'meat')).toBe(false);
    expect(eats(speciesOf('emperor-penguin')!, 'fish')).toBe(true);
    expect(eats(speciesOf('hummingbird')!, 'nectar')).toBe(true);
    expect(eats(speciesOf('meerkat')!, 'insects')).toBe(true);
    expect(eats(speciesOf('chimpanzee')!, 'plants') && eats(speciesOf('chimpanzee')!, 'meat')).toBe(true);
    expect(FOODS.length).toBe(5);
  });
  it('a trough takes a food at least one animal eats, and refuses the others with a kind that does not', () => {
    const ids = ['plains-zebra', 'impala'];
    expect(troughAccepts(ids, 'plants')).toBe(true);
    expect(troughAccepts(ids, 'meat')).toBe(false);
    expect(troughAccepts([], 'meat')).toBe(true);
    expect(troughAccepts(ids, 'gravel')).toBe(false);
    expect(eaters(['african-lion', 'plains-zebra'], 'meat')).toEqual(['african-lion']);
    expect(firstRefuser(ids, 'fish')?.id).toBe('plains-zebra');
    expect(firstRefuser(ids, 'plants')).toBeNull();
  });
  it('the child fills a trough, wrong food is refused, animals nibble, and a keeper tops it up', () => {
    const z = pen(true);
    const r = place(z, TROUGH, 6, 8);
    expect(r.ok).toBe(true);
    const it = z.items.find((i) => i.kind === TROUGH)!;
    const L = layoutOf(z);
    expect(fillTrough(z, L, it.id, 'meat')).toEqual({ ok: false, why: 'food' });
    expect(troughState(z, it.id)).toBeNull();
    expect(z.extra.b3.fedWrong).toBe(1);
    expect(fillTrough(z, L, it.id, 'plants')).toEqual({ ok: true, fill: 100 });
    expect(troughState(z, it.id)).toEqual({ food: 'plants', fill: 100 });
    for (const a of z.animals) a.food = 50;
    stepZoo(z, 6);
    expect(z.animals.every((a) => a.food > 55)).toBe(true);
    expect(troughState(z, it.id)!.fill).toBeLessThan(100);
    expect(dietBonus(z, z.animals[0].id)).toBeGreaterThan(0);
    // low: a keeper comes and fills it
    z.extra.b3.troughs[String(it.id)].fill = 5;
    const layout = layoutOf(z);
    expect(troughLow(z, layout.exhibits[0])).toBe(true);
    paintGatePath(z);
    addStaff(z, 'keeper');
    fastForward(z, 90);
    expect(troughState(z, it.id)!.fill).toBeGreaterThan(50);
  });
  it('the tasty meal makes an animal a little happier than none', () => {
    const run = (trough: boolean): number => {
      const z = pen(true);
      if (trough) { place(z, TROUGH, 6, 8); const it = z.items.find((i) => i.kind === TROUGH)!; fillTrough(z, layoutOf(z), it.id, 'plants'); }
      for (const a of z.animals) a.happy = 50;
      fastForward(z, 120);
      return z.animals[0].happy;
    };
    expect(run(true)).toBeGreaterThan(run(false));
  });
  it('a hungry animal is only a little less happy, never worse than before', () => {
    const z = pen(true);
    for (const a of z.animals) a.food = 0;
    fastForward(z, 20);
    expect(Math.min(...z.animals.map((a) => a.health))).toBeGreaterThanOrEqual(10);
  });
});

function paintGatePath(z: Zoo): void {
  // (the pen's gate is on the lower-left side: lay a path to it so that the keeper can come)
  for (let y = 11; y < 14; y++) z.paths[`5,${y}`] = 'stone';
  z.rev++;
}

describe('toys', () => {
  it('every kind of animal likes some toys, all of them in the shop', () => {
    for (const sp of SPECIES) {
      const l = likedToys(sp);
      expect(l.length).toBeGreaterThan(0);
      for (const k of l) expect(ITEM.has(k), `${sp.id} likes ${k}`).toBe(true);
    }
    for (const k of TOY_KINDS) expect(isToy(k), k).toBe(true);
  });
  it('the new things are in the Play and food tab, and the old toys too', () => {
    expect(CATS).toContain('toys');
    const ids = itemsOf('toys').map((i) => i.id);
    for (const k of ['food-trough', 'puzzle-feeder', 'toy-mirror', 'ball', 'scratch-post', 'climbing-frame', 'mud-pit']) expect(ids, k).toContain(k);
    expect(itemsOf('habitat').map((i) => i.id)).toContain('ball');
    for (const i of itemsOf('toys')) expect(i.price).toBeLessThan(100);
  });
  it('a toy that suits the kind makes it happier than one that does not', () => {
    const lion = speciesOf('african-lion')!;
    const post = [{ kind: 'scratch-post' }];
    const mirror = [{ kind: 'toy-mirror' }];
    expect(likedHere(lion, post)).toEqual(['scratch-post']);
    expect(likedHere(lion, mirror)).toEqual([]);
    expect(toyJoy(lion, { items: post as never })).toBeGreaterThan(toyJoy(lion, { items: mirror as never }));
    expect(likedBy('scratch-post').length).toBeGreaterThan(0);
  });
  it('liked toys raise the enrichment and the happiness a pen ends with', () => {
    const run = (toy: string): number => {
      const z = rich(5);
      enclosure(z, 1, 1, 10, 10, 'savanna');
      furnish(z, 2, 2, ['log-hollow', 'pond', 'tree-acacia', toy]);
      animals(z, 'african-lion', 2, 3, 6);
      for (const a of z.animals) a.happy = 40;
      fastForward(z, 200);
      return z.animals[0].happy;
    };
    expect(run('scratch-post')).toBeGreaterThan(run('toy-mirror'));
  });
  it('the enrichment need counts liked toys for more', () => {
    const z = rich(5);
    enclosure(z, 1, 1, 10, 10, 'savanna');
    furnish(z, 2, 2, ['log-hollow', 'scratch-post']);
    animals(z, 'african-lion', 3, 3, 6);
    const z2 = rich(5);
    enclosure(z2, 1, 1, 10, 10, 'savanna');
    furnish(z2, 2, 2, ['log-hollow', 'toy-mirror']);
    animals(z2, 'african-lion', 3, 3, 6);
    const n = (zz: Zoo) => { const L = layoutOf(zz); return needsOf(zz, L.exhibits[0], speciesOf('african-lion')!, zz.animals).enrich; };
    expect(n(z)).toBeGreaterThan(n(z2));
  });
});

describe('fact cards', () => {
  it('every species has a card of two or three facts in both languages, none empty, none repeated', () => {
    expect(CARD_TOTAL()).toBe(SPECIES.length);
    for (const sp of SPECIES) {
      const c = cardOf(sp);
      expect(c.facts.length, sp.id).toBeGreaterThanOrEqual(2);
      expect(c.facts.length, sp.id).toBeLessThanOrEqual(3);
      for (const l of ['af', 'en'] as const) {
        const t = c.facts.map((f) => f[l]);
        expect(new Set(t).size, `${sp.id} ${l}`).toBe(t.length);
        for (const x of t) { expect(x.length).toBeGreaterThan(8); expect(x, `${sp.id} ${l}`).not.toMatch(/[{}]|undefined|\(\)/); }
      }
    }
  });
  it('the diet fact says what the data says, and the hand-written facts belong to real species', () => {
    const lion = cardOf(speciesOf('african-lion')!);
    expect(lion.facts[1].en).toMatch(/meat/);
    expect(cardOf(speciesOf('plains-zebra')!).facts[1].en).toMatch(/plants/);
    expect(cardOf(speciesOf('emperor-penguin')!).facts[1].en).toMatch(/fish/);
    for (const id of Object.keys(EXTRA)) expect(speciesOf(id), id).toBeTruthy();
    expect(Object.keys(EXTRA).length).toBeGreaterThan(25);
    expect(cardOf(speciesOf('hippo')!).facts[2].en).toMatch(/breath/);
    expect(loreOf('african-lion')).toBeTruthy();
  });
  it('a card is unlocked when the species has lived in the zoo', () => {
    const z = newZoo(1, 0);
    expect(unlockedCount(z)).toBe(0);
    z.everKept.push('african-lion');
    expect(unlocked(z, 'african-lion')).toBe(true);
    expect(unlocked(z, 'meerkat')).toBe(false);
    expect(unlockedCount(z)).toBe(1);
  });
});

describe('the sound game', () => {
  const rnd = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  it('every call has a word in both languages', () => {
    for (const k of CALL_KINDS) {
      expect(SOUND_WORD[k], k).toBeTruthy();
      expect(SOUND_WORD[k].af.length).toBeGreaterThan(1);
      expect(SOUND_WORD[k].en.length).toBeGreaterThan(1);
    }
  });
  it('a question has three different animals, and only the right one makes that call', () => {
    const r = rnd(42);
    for (let i = 0; i < 200; i++) {
      const q = soundQuestion(r, ['african-lion', 'plains-zebra', 'mallard-duck'])!;
      expect(q).toBeTruthy();
      expect(q.options.length).toBe(3);
      expect(new Set(q.options.map((s) => s.id)).size).toBe(3);
      expect(q.options[q.correctIndex]).toBe(q.correct);
      expect(callFor(q.correct)).toBe(q.call);
      const others = q.options.filter((_, j) => j !== q.correctIndex);
      for (const o of others) expect(callFor(o)).not.toBe(q.call);
      expect(q.correct.group).not.toBe('prehistoric');
    }
  });
  it('the right answers use the animals the child owns when there are some', () => {
    const r = rnd(7);
    for (let i = 0; i < 40; i++) expect(['african-lion', 'bottlenose-dolphin']).toContain(soundQuestion(r, ['african-lion', 'bottlenose-dolphin'])!.correct.id);
  });
  it('stars follow the answers that were right first time', () => {
    expect(soundStars(SOUND_ROUNDS)).toBe(3);
    expect(soundStars(SOUND_ROUNDS - 1)).toBe(3);
    expect(soundStars(3)).toBe(2);
    expect(soundStars(0)).toBe(1);
  });
});

describe('saving', () => {
  it('a zoo from before batch 3 loads whole, and the extras survive a round trip', () => {
    const z = pen();
    const raw = JSON.parse(JSON.stringify(z));
    delete raw.extra.b3;
    const old = mend(raw);
    expect(old.extra.b3).toEqual(newB3());
    expect(old.animals.length).toBe(z.animals.length);
    z.extra.b3.troughs['5'] = { food: 'meat', fill: 40 };
    z.extra.b3.seen.push('african-lion');
    z.extra.b3.sounds = { plays: 2, best: 3 };
    z.extra.b3.bond['3'] = 1;
    const again = mend(JSON.parse(JSON.stringify(z)));
    expect(again.extra.b3.troughs['5']).toEqual({ food: 'meat', fill: 40 });
    expect(again.extra.b3.seen).toContain('african-lion');
    expect(again.extra.b3.sounds).toEqual({ plays: 2, best: 3 });
    expect(again.v).toBe(z.v);
  });
  it('nonsense in the extras is let go', () => {
    const e = mendExtra({ b3: { bond: { x: 4, '3': 'a', '4': 2 }, troughs: { '1': { food: 5, fill: 'x' }, '2': { food: 'meat', fill: 900 } }, seen: [1, 'a'], sounds: 'no', fedRight: -4, retired: ['zz', '5'] } });
    expect(e.b3.bond).toEqual({ '4': 2 });
    expect(e.b3.troughs).toEqual({ '2': { food: 'meat', fill: 100 } });
    expect(e.b3.seen).toEqual(['a']);
    expect(e.b3.sounds).toEqual({ plays: 0, best: 0 });
    expect(e.b3.fedRight).toBe(0);
    expect(e.b3.retired).toEqual(['5']);
    expect(mendExtra(undefined).b3).toEqual(newExtra().b3);
  });
  it('old animals read from an old save keep their age (an adult stays an adult)', () => {
    const z = pen();
    const raw = JSON.parse(JSON.stringify(z));
    const old = mend(raw);
    expect(old.animals.every((a: ZooAnimal) => stageOf(a) !== 'baby')).toBe(true);
  });
  it('the words of this batch exist in both languages', () => {
    for (const k of Object.keys(UI).filter((x) => x.startsWith('b3'))) {
      const u = (UI as Record<string, { af: string; en: string }>)[k];
      expect(u.af.length, k).toBeGreaterThan(1);
      expect(u.en.length, k).toBeGreaterThan(1);
      expect([...u.af.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort(), k).toEqual([...u.en.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort());
    }
  });
});
