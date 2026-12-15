import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { canPlace, paint, place } from '../src/zoo/actions';
import { ITEM, ITEMS, landPrice, zooCatalogueNames } from '../src/zoo/catalogue';
import { ART_ITEMS } from '../src/zoo/art/catalogue-art';
import { mend, newZoo } from '../src/zoo/state';
import { analyse, fastForward, newParty, stepZoo } from '../src/zoo/sim';
import { layoutOf } from '../src/zoo/layout';
import { mendExtra, newExtra } from '../src/zoo/extra';
import { mendB5, newB5, PRICE_CAP, SOUVENIRS, priceBounds } from '../src/zoo/b5-state';
import {
  SAFARI, SHOP_ID, TRAIN_CAP, TRAIN_ID, buyHospital, buySafari, buyChance, careWard, chooseSkin, nextFact, nextPlots, nightKinds, profitOf, releaseWard, safariShare, safariWorth, setShopPrice, setTourPrice, setTrainFee, setZone,
  shopVisit, stepTour, stepWard, stopsOf, toggleStop, tourActive, trainCount, zoneCost, zoneReport, priceTone, type B5Ev,
} from '../src/zoo/b5';
import { HOSP, bedsFree, bedsOf, hasHeli, healMult, offerChance } from '../src/zoo/b5-hosp';
import { acceptOffer, maybeOffer } from '../src/zoo/rescue';
import { habitatRound, habitatStars, HAB_ROUNDS, PAIRS_PER_ROUND } from '../src/zoo/b5-quiz';
import { ambienceState, setAmbience, stopAmbience, VOLUME } from '../src/zoo/ambience';
import { phaseOf } from '../src/zoo/hours';
import { B5_UI } from '../src/zoo/text-b5';
import { ZOO_SAY } from '../src/zoo/text';
import { SPECIES, speciesOf } from '../src/zoo/data';
import { zooClips } from '../src/zoo/clips';
import { animals, enclosure, furnish, rich, addStaff, smallZoo } from './zoo-helpers';
import type { Zoo } from '../src/zoo/types';

const seeded = (seed = 5) => { let x = seed >>> 0 || 1; return () => { x = (Math.imul(x, 1664525) + 1013904223) >>> 0; return x / 4294967296; }; };

describe('batch 5: the saved numbers', () => {
  it('a new zoo has the start values and an old save is made whole', () => {
    const z = newZoo(3, 0);
    expect(z.extra.b5).toEqual(newB5());
    expect(z.extra.b5.shop.price.plush).toBe(7);
    const old = mend({ ...JSON.parse(JSON.stringify(z)), v: 6, extra: { open: 8, close: 18 } });
    expect(old.extra.b5).toEqual(newB5());
    expect(mendExtra(undefined).b5).toEqual(newB5());
  });
  it('nonsense is mended: prices stay in bounds, unknown ids go, the ward is capped', () => {
    const b = mendB5({ shop: { price: { plush: 9999, postcard: -4, snack: 'x' } }, safari: 9, trainFee: 0, zones: { '0,0': 'jungle', '1,1': 'moon', bad: 'jungle' }, skin: 'nope', skins: ['winter', 'zzz'],
      music: { on: 1, style: 'x', vol: 9 }, tour: { price: 99, route: ['1,1', 'zz', '2,2', '3,3', '4,4', '5,5'] }, hosp: { level: 9, ward: [{ sp: 'a', care: 400 }, { sp: 'b' }, { sp: 'c' }, { sp: 'd' }] }, habitat: { best: 9 } });
    expect(b.shop.price.plush).toBe(priceBounds(SOUVENIRS[0])[1]);
    expect(b.shop.price.postcard).toBe(1);
    expect(b.safari).toBe(2);
    expect(b.trainFee).toBe(1);
    expect(b.zones).toEqual({ '0,0': 'jungle' });
    expect(b.skin).toBe('classic');
    expect(b.skins).toContain('winter');
    expect(b.skins).not.toContain('zzz');
    expect(b.music).toEqual({ on: false, style: 'birds', vol: 3 });
    expect(b.tour.price).toBe(20);
    expect(b.tour.route).toEqual(['1,1', '2,2', '3,3', '4,4']);
    expect(b.hosp.level).toBe(3);
    expect(b.hosp.ward.length).toBe(3);
    expect(b.hosp.ward[0].care).toBe(100);
    expect(b.habitat.best).toBe(3);
  });
});

describe('batch 5: the catalogue', () => {
  it('the new things are in the catalogue with art, names in both languages and a price', () => {
    for (const id of ['zoo-shop', 'zoo-train', 'lamp-lantern', 'lamp-globe', 'sign-paw', 'statue-giraffe', 'statue-penguin', 'flower-tulips']) {
      const it = ITEM.get(id)!;
      expect(it, id).toBeTruthy();
      expect(it.name.af.length).toBeGreaterThan(2);
      expect(it.name.en.length).toBeGreaterThan(2);
      expect(it.price).toBeGreaterThan(0);
      expect(ART_ITEMS.some((a) => a.id === id)).toBe(true);
    }
    expect(ITEM.get('lamp-lantern')!.tag).toBe('lamp');
    expect(ITEM.get('zoo-train')!.tag).toBe('ride');
    expect(ITEM.get('zoo-shop')!.tag).toBe('souvenir');
  });
  it('their names are on the voice list, and the only new spoken words are those names', () => {
    const af = new Set(zoo2(zooClips('af')));
    for (const n of ['Dieretuinwinkel', 'Dieretuintrein', 'Lanternpaal', 'Bolamp', 'Kameelperdbeeld', 'Pikkewynbeeld', 'Tulpbedding', 'Pootjie-bord']) expect(af.has(n), n).toBe(true);
    // (no key of the new text table is among the spoken ones)
    for (const k of Object.keys(B5_UI)) expect(Object.keys(ZOO_SAY)).not.toContain(k);
    expect(zooCatalogueNames('en')).toContain('Zoo shop');
  });
});
const zoo2 = (l: string[]): string[] => l;

/** the zoo grows east by one block, with a path along its north edge for the things to be reached from */
function east(z: Zoo): Zoo {
  z.land.push('1,0');
  z.rev++;
  paint(z, { type: 'path', kind: 'stone' }, Array.from({ length: 8 }, (_, i): [number, number] => [11 + i, 8]));
  return z;
}

describe('batch 5: the zoo shop', () => {
  it('the price stays between the cost and three times the cost, and profit is price minus cost', () => {
    const z = smallZoo();
    for (const s of SOUVENIRS) {
      expect(setShopPrice(z, s.id, 1e9)).toBe(s.cost * PRICE_CAP);
      expect(setShopPrice(z, s.id, -5)).toBe(s.cost);
      expect(profitOf(s, s.cost * 2)).toBe(s.cost);
    }
  });
  it('a cheap price sells more often than a dear one, and a happy guest buys more freely', () => {
    const s = SOUVENIRS[0];
    expect(buyChance(s, s.cost, 50)).toBeGreaterThan(buyChance(s, s.cost * 3, 50));
    expect(buyChance(s, s.cost * 2, 90)).toBeGreaterThan(buyChance(s, s.cost * 2, 20));
    for (const m of [0, 50, 100]) for (let p = s.cost; p <= s.cost * 3; p++) { const c = buyChance(s, p, m); expect(c).toBeGreaterThan(0); expect(c).toBeLessThan(1); }
    expect(priceTone(s, s.cost)).toBe('low');
    expect(priceTone(s, s.cost * 2)).toBe('fair');
    expect(priceTone(s, s.cost * 3)).toBe('high');
  });
  it('a sale gives the zoo the profit (price less cost), takes the price from the guest and is counted', () => {
    const z = smallZoo();
    const v = newParty(z)[0];
    v.money = 100;
    v.mood = 100;
    setShopPrice(z, 'plush', 8);
    setShopPrice(z, 'postcard', 3);
    setShopPrice(z, 'snack', 3);
    setShopPrice(z, 'shirt', 12);
    const rnd = () => 0;
    const before = z.dollars;
    const r = shopVisit(z, v, rnd)!;
    expect(r).toBeTruthy();
    expect(z.dollars).toBe(before + r.price - r.cost);
    expect(v.money).toBe(100 - r.price);
    expect(z.extra.b5.shop.profit).toBe(r.price - r.cost);
    expect(z.extra.b5.shop.sold[r.kind]).toBe(1);
    expect(z.extra.b5.shop.todayN).toBe(1);
  });
  it('a guest with no money buys nothing, and a guest who is not in the mood often does not', () => {
    const z = smallZoo();
    const v = newParty(z)[0];
    v.money = 0;
    expect(shopVisit(z, v, () => 0)).toBeNull();
    v.money = 100;
    v.mood = 0;
    setShopPrice(z, 'plush', 12);
    setShopPrice(z, 'postcard', 3);
    setShopPrice(z, 'snack', 3);
    setShopPrice(z, 'shirt', 18);
    let sold = 0;
    const r = seeded(9);
    for (let i = 0; i < 200; i++) { v.money = 100; if (shopVisit(z, v, r)) sold++; }
    expect(sold).toBeLessThan(120);
  });
  it('guests really buy in a running zoo that has a shop', () => {
    const z = east(smallZoo());
    furnish(z, 13, 9, [SHOP_ID]);
    z.extra.b5.shop.price.plush = 5;
    z.minute = 9 * 60;
    for (let i = 0; i < 6; i++) z.visitors.push(...newParty(z));
    for (const v of z.visitors) { v.money = 200; v.fun = 5; }
    const ev = fastForward(z, 600);
    expect(ev.some((e) => e.type === 'b5' && e.k === 'sale')).toBe(true);
    expect(z.extra.b5.shop.revenue).toBeGreaterThan(0);
    expect(z.extra.b5.shop.profit).toBeGreaterThan(0);
  });
});

describe('batch 5: the night safari', () => {
  it('levels give more guests and a ticket that feels worth more, and cost dollars once each', () => {
    const z = rich();
    z.dollars = 5000;
    expect(safariShare(z)).toBe(1);
    expect(buySafari(z)).toEqual({ ok: true, cost: SAFARI[1].cost });
    expect(safariShare(z)).toBe(SAFARI[1].share);
    expect(buySafari(z).ok).toBe(true);
    expect(safariWorth(z)).toBe(SAFARI[2].worth);
    expect(buySafari(z)).toEqual({ ok: false, why: 'max' });
    expect(z.dollars).toBe(5000 - SAFARI[1].cost - SAFARI[2].cost);
    const poor = rich();
    poor.dollars = 10;
    expect(buySafari(poor)).toEqual({ ok: false, why: 'money' });
  });
  it('more guests come on a night safari than on a plain night', () => {
    const run = (level: number): number => {
      const z = east(smallZoo());
      furnish(z, 13, 9, ['night-zoo']);
      furnish(z, 12, 7, ['lamp-post', 'lamp-post', 'lamp-post', 'lamp-post']);
      z.extra.night = true;
      z.extra.nightPrice = 2;
      z.extra.b5.safari = level;
      z.minute = 19 * 60;
      let n = 0;
      const seen = new Set<number>();
      for (let t = 0; t < 1400; t++) { stepZoo(z, 0.5); if (phaseOf(z) === 'night') for (const v of z.visitors) if (!seen.has(v.id)) { seen.add(v.id); n++; } }
      return n;
    };
    expect(run(2)).toBeGreaterThan(run(0));
  });
  it('the animals that are awake at night are real night animals', () => {
    const z = rich();
    enclosure(z, 1, 1, 9, 7, 'savanna');
    animals(z, 'verreauxs-eagle-owl', 1, 3, 3);
    animals(z, 'plains-zebra', 1, 5, 5);
    expect(nightKinds(z)).toEqual(['verreauxs-eagle-owl']);
  });
});

describe('batch 5: the zoo train', () => {
  it('at most two can be built, and the fee set by the child is what a rider pays', () => {
    const z = rich();
    for (const x of [1, 6]) expect(place(z, TRAIN_ID, x, 2).ok).toBe(true);
    expect(trainCount(z)).toBe(TRAIN_CAP);
    expect(canPlace(z, TRAIN_ID, 1, 8)).toBe('cap');
    expect(place(z, TRAIN_ID, 1, 8)).toEqual({ ok: false, why: 'cap' });
    expect(setTrainFee(z, 99)).toBe(10);
    expect(setTrainFee(z, 0)).toBe(1);
  });
  it('guests ride, pay the fee and the rides are counted', () => {
    const z = east(smallZoo());
    furnish(z, 13, 9, [TRAIN_ID]);
    setTrainFee(z, 4);
    z.minute = 9 * 60;
    for (let i = 0; i < 6; i++) z.visitors.push(...newParty(z));
    for (const v of z.visitors) { v.money = 200; v.fun = 0; }
    fastForward(z, 800);
    expect(z.extra.b5.rides).toBeGreaterThan(0);
    expect(z.extra.b5.rideDollars).toBe(z.extra.b5.rides * 4);
  });
});

describe('batch 5: zones', () => {
  it('land gets dearer with every plot, the first theme costs a little and each one more', () => {
    const z = rich();
    const p = nextPlots(z);
    expect(p[0]).toBeLessThan(p[1]);
    expect(p[1]).toBeLessThan(p[2]);
    expect(p[0]).toBe(landPrice(1));
    const c0 = zoneCost(z);
    expect(setZone(z, '0,0', 'savanna')).toEqual({ ok: true, cost: c0 });
    expect(zoneCost(z)).toBeGreaterThan(c0);
    // (changing a zone that has a theme is free)
    const d = z.dollars;
    expect(setZone(z, '0,0', 'jungle')).toEqual({ ok: true, cost: 0 });
    expect(z.dollars).toBe(d);
    expect(setZone(z, '9,9', 'jungle').ok).toBe(false);
    expect(setZone(z, '0,0', 'moon').ok).toBe(false);
    expect(setZone(z, '0,0', null).ok).toBe(true);
    expect(z.extra.b5.zones).toEqual({});
  });
  it('a pen that matches its zone gives a small bonus, one that does not gives none, and the bonus has a ceiling', () => {
    const z = smallZoo();
    const an0 = analyse(z, true);
    setZone(z, '0,0', 'jungle');
    const L = layoutOf(z);
    expect(zoneReport(z, L, analyse(z, true).byEx).match).toBe(0);
    expect(analyse(z, true).perDay).toBeCloseTo(an0.perDay, 5);
    setZone(z, '0,0', 'savanna');
    const rep = zoneReport(z, layoutOf(z), analyse(z, true).byEx);
    expect(rep.match).toBe(1);
    expect(rep.mult).toBeCloseTo(1.02, 5);
    expect(analyse(z, true).perDay).toBeGreaterThan(an0.perDay);
    expect(rep.rows[0].pens).toBe(1);
  });
});

describe('batch 5: skins', () => {
  it('a skin is bought once and then costs nothing to put on again', () => {
    const z = rich();
    z.dollars = 1000;
    expect(chooseSkin(z, 'winter')).toEqual({ ok: true, cost: 400 });
    expect(z.extra.b5.skin).toBe('winter');
    expect(chooseSkin(z, 'classic')).toEqual({ ok: true, cost: 0 });
    expect(chooseSkin(z, 'winter')).toEqual({ ok: true, cost: 0 });
    expect(z.dollars).toBe(600);
    expect(chooseSkin(z, 'nope').ok).toBe(false);
    z.dollars = 5;
    expect(chooseSkin(z, 'fairground')).toEqual({ ok: false, why: 'money' });
    expect(z.extra.b5.skin).toBe('winter');
  });
});

describe('batch 5: tours', () => {
  /** a small zoo with a guide and guests, with the zebra pen on the route */
  function touring(): Zoo {
    const z = smallZoo();
    addStaff(z, 'guide');
    z.minute = 10 * 60;
    const L = layoutOf(z);
    expect(toggleStop(z, L, 0)).toBe(true);
    setTourPrice(z, 6);
    for (let i = 0; i < 3; i++) z.visitors.push(...newParty(z));
    for (const v of z.visitors) { v.money = 100; v.mood = 70; v.stayed = 5; v.stay = 9999; v.using = false; }
    return z;
  }
  it('the route holds at most four pens and can be changed', () => {
    const z = smallZoo();
    const L = layoutOf(z);
    expect(toggleStop(z, L, 0)).toBe(true);
    expect(z.extra.b5.tour.route.length).toBe(1);
    expect(toggleStop(z, L, 0)).toBe(false);
    expect(z.extra.b5.tour.route.length).toBe(0);
    expect(setTourPrice(z, 500)).toBe(20);
  });
  it('a guide leads guests round the route: they pay, the guide stops at the pen and a new fact is told', () => {
    const z = touring();
    const evs: B5Ev[] = [];
    const before = z.dollars;
    for (let i = 0; i < 4000 && !evs.some((e) => e.k === 'tour-end'); i++) {
      const out = stepZoo(z, 0.25);
      for (const e of out) if (e.type === 'b5') evs.push(e);
    }
    const kinds = evs.map((e) => e.k);
    expect(kinds).toContain('tour-start');
    expect(kinds).toContain('tour-stop');
    expect(kinds).toContain('tour-end');
    const start = evs.find((e) => e.k === 'tour-start') as Extract<B5Ev, { k: 'tour-start' }>;
    expect(start.dollars).toBe(start.riders * 6);
    expect(z.extra.b5.tour.given).toBe(1);
    expect(z.extra.b5.tour.earned).toBe(start.dollars);
    expect(z.extra.b5.tour.facts.length).toBeGreaterThan(0);
    expect(z.dollars).toBeGreaterThan(before - 1);
    expect(tourActive(z)).toBe(false);
  });
  it('the facts come from the cards and do not repeat until all have been told', () => {
    const z = smallZoo();
    const seen = new Set<string>();
    for (let i = 0; i < 3; i++) {
      const f = nextFact(z, 'plains-zebra')!;
      expect(f.fact.en.length).toBeGreaterThan(8);
      expect(seen.has(f.key)).toBe(false);
      seen.add(f.key);
      z.extra.b5.tour.facts.push(f.key);
    }
  });
  it('no tour without a guide, a route, enough guests or an open day', () => {
    const z = touring();
    z.staff = [];
    const evs: B5Ev[] = [];
    stepTour(z, layoutOf(z), analyse(z).byEx, evs);
    expect(evs.length).toBe(0);
    const y = touring();
    y.extra.b5.tour.route = [];
    stepTour(y, layoutOf(y), analyse(y).byEx, evs);
    expect(evs.length).toBe(0);
    expect(stopsOf(y, layoutOf(y), analyse(y).byEx)).toEqual([]);
  });
});

describe('batch 5: the animal hospital', () => {
  function centre(): Zoo {
    const z = east(smallZoo());
    furnish(z, 13, 9, ['conservation-centre']);
    z.dollars = 20000;
    return z;
  }
  it('levels cost dollars in order and are capped', () => {
    const z = centre();
    expect(healMult(z)).toBe(1);
    expect(bedsOf(z)).toBe(1);
    for (let i = 1; i <= 3; i++) expect(buyHospital(z)).toEqual({ ok: true, cost: HOSP[i].cost });
    expect(buyHospital(z)).toEqual({ ok: false, why: 'max' });
    expect(healMult(z)).toBe(3);
    expect(bedsOf(z)).toBe(4);
    expect(hasHeli(z)).toBe(true);
    expect(offerChance(z)).toBeGreaterThan(0.5);
    const none = rich();
    expect(buyHospital(none)).toEqual({ ok: false, why: 'need' });
  });
  it('a higher level heals the first patient faster', () => {
    const a = centre();
    const b = centre();
    for (let i = 0; i < 2; i++) buyHospital(b);
    for (const z of [a, b]) { z.extra.patient = { sp: 'white-rhino', care: 0, day: 1, last: -1e9 }; addStaff(z, 'vet'); }
    fastForward(a, 60);
    fastForward(b, 60);
    expect(b.extra.patient!.care).toBeGreaterThan(a.extra.patient!.care * 1.5);
  });
  it('extra beds take more patients: the ward heals, the child can care and let them go', () => {
    const z = centre();
    buyHospital(z);
    buyHospital(z);
    z.extra.patient = { sp: 'white-rhino', care: 10, day: 1, last: -1e9 };
    expect(bedsFree(z)).toBe(2);
    z.extra.offer = 'ground-pangolin';
    expect(acceptOffer(z)).toBe(true);
    expect(z.extra.b5.hosp.ward.length).toBe(1);
    expect(bedsFree(z)).toBe(1);
    const p = z.extra.b5.hosp.ward[0];
    const evs: B5Ev[] = [];
    stepWard(z, 5000, 2, true, evs);
    expect(p.care).toBe(100);
    expect(evs.map((e) => e.k)).toContain('ward-well');
    expect(careWard(z, 0)).toBe(false);
    const d = z.dollars;
    const r = releaseWard(z, 0)!;
    expect(r.sp).toBe('ground-pangolin');
    expect(z.dollars).toBe(d + r.dollars);
    expect(z.extra.b5.hosp.ward.length).toBe(0);
    expect(z.extra.released).toContain('ground-pangolin');
    expect(releaseWard(z, 0)).toBeNull();
  });
  it('a full hospital makes no new offer; one bed free does', () => {
    const z = centre();
    z.extra.patient = { sp: 'white-rhino', care: 10, day: 1, last: -1e9 };
    expect(maybeOffer(z, () => 0, [])).toBe(false);
    buyHospital(z);
    buyHospital(z);
    z.extra.ev.rescue = 0;
    expect(maybeOffer(z, () => 0, [])).toBe(true);
  });
});

describe('batch 5: the habitats game', () => {
  it('a round has three animals of three different places, each one with its place among the answers', () => {
    for (let seed = 1; seed < 40; seed++) {
      for (let i = 0; i < HAB_ROUNDS; i++) {
        const q = habitatRound(seeded(seed * 7 + i), i, [], [])!;
        expect(q).toBeTruthy();
        expect(q.animals.length).toBe(PAIRS_PER_ROUND);
        expect(q.targets.length).toBe(PAIRS_PER_ROUND);
        expect(new Set(q.targets.map((t) => t.id)).size).toBe(PAIRS_PER_ROUND);
        for (const a of q.animals) {
          const home = q.kind === 'continent' ? a.sp.continent : a.sp.habitat;
          expect(q.targets[a.target].id).toBe(home);
          expect(a.sp.group).not.toBe('prehistoric');
        }
        expect(new Set(q.animals.map((a) => a.target)).size).toBe(PAIRS_PER_ROUND);
        for (const t of q.targets) { expect(t.label.af.length).toBeGreaterThan(2); expect(t.label.en.length).toBeGreaterThan(2); }
      }
    }
  });
  it('the animals of the zoo come first, and what was asked lately is left out', () => {
    const owned = SPECIES.filter((s) => s.continent === 'africa').slice(0, 6).map((s) => s.id);
    let mine = 0;
    for (let seed = 1; seed < 30; seed++) {
      const q = habitatRound(seeded(seed), 0, owned, [])!;
      mine += q.animals.filter((a) => owned.includes(a.sp.id)).length;
    }
    expect(mine).toBeGreaterThan(10);
    const q = habitatRound(seeded(3), 0, [], ['lion'])!;
    expect(q.animals.every((a) => a.sp.id !== 'lion')).toBe(true);
    expect(speciesOf('plains-zebra')).toBeTruthy();
  });
  it('stars: three for at most one slip, and one star still pays', () => {
    expect(habitatStars(0)).toBe(3);
    expect(habitatStars(1)).toBe(3);
    expect(habitatStars(4)).toBe(2);
    expect(habitatStars(30)).toBe(1);
  });
});

describe('batch 5: the ambience', () => {
  it('follows its switch, keeps a style and a volume in range and never throws without a sound system', () => {
    setAmbience({ on: true, style: 'stream', vol: 9 });
    const s = ambienceState();
    expect(s.on).toBe(true);
    expect(s.style).toBe('stream');
    expect(s.vol).toBe(3);
    setAmbience({ on: true, style: 'nope', vol: 0 });
    expect(ambienceState().style).toBe('birds');
    expect(ambienceState().vol).toBe(1);
    setAmbience({ on: false, style: 'birds', vol: 2 });
    expect(ambienceState().on).toBe(false);
    stopAmbience();
    expect(VOLUME[1]).toBeLessThan(VOLUME[2]);
    expect(VOLUME[2]).toBeLessThan(VOLUME[3]);
  });
});

describe('batch 5: the text and the old zoos', () => {
  it('every string of the new text is there in both languages', () => {
    for (const [k, v] of Object.entries(B5_UI)) { expect(v.af.length, k).toBeGreaterThan(0); expect(v.en.length, k).toBeGreaterThan(0); }
  });
  it('a long game with everything on keeps the numbers sane (no NaN, no negative dollars)', () => {
    const z = east(smallZoo());
    furnish(z, 13, 9, [SHOP_ID, TRAIN_ID]);
    addStaff(z, 'guide', 'vet');
    toggleStop(z, layoutOf(z), 0);
    z.extra.b5.safari = 2;
    z.extra.b5.skin = 'jungle';
    z.extra.night = true;
    fastForward(z, 900);
    expect(Number.isFinite(z.dollars)).toBe(true);
    expect(z.dollars).toBeGreaterThanOrEqual(0);
    expect(Number.isFinite(z.extra.b5.shop.profit)).toBe(true);
    expect(newExtra().b5).toEqual(newB5());
    expect(ITEMS.length).toBeGreaterThan(90);
  });
});
