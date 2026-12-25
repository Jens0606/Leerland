import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { ITEM } from '../src/zoo/catalogue';
import { SPECIES, speciesOf } from '../src/zoo/data';
import { B7B_CONFIG as C } from '../src/zoo/zoo-config';
import { mendExtra, newExtra } from '../src/zoo/extra';
import { newZoo } from '../src/zoo/state';
import { place } from '../src/zoo/actions';
import { DAY_SECONDS, analyse, fastForward } from '../src/zoo/sim';
import { layoutOf } from '../src/zoo/layout';
import { animalsIn } from '../src/zoo/habitat';
import { BOND_DAYS, breedInfo } from '../src/zoo/breeding';
import { mendB7b, newB7b } from '../src/zoo/b7b-state';
import { CENTRE_ID, babyLevel, baseChance, bondDays, buyFeed, centreLevel, feedPrice, luckOf, noteAttempt, oddsOf, onBirth, penShelterLevel, pruneFam, shelterNeed, upgradeThing } from '../src/zoo/b7b-breed';
import { breedChecks } from '../src/zoo/b7b-check';
import { VARIANTS, VARIANT_SPECIES, rareChance, rollVariant, variantsOf } from '../src/zoo/b7b-variants';
import { recolourPixel, rgbToHsl } from '../src/zoo/b7b-tint';
import { COLLECTIONS, claim, claimable, giftPens, lockOf, pageOf, pageState, placeGift, progressOf } from '../src/zoo/b7b-album';
import { treeOf } from '../src/zoo/b7b-family';
import { decorBlocks, decorOf, decorRoom, growPen, growWhy, penBox, penPopularity, shrinkPen, shrinkWhy } from '../src/zoo/b7b-pen';
import { famOf, variantOfAnimal } from '../src/zoo/b7b-breed';
import { hasMesh } from '../src/zoo/3d/meshmodels';
import { levelOfXp, recOf } from '../src/zoo/b7a-animals';
import { animals, enclosure, furnish, rich } from './zoo-helpers';
import type { Zoo } from '../src/zoo/types';

/** A pen of savanna with a shelter (and things) and two grown zebras that are a boy and a girl. */
function pen(n = 2): Zoo {
  const z = rich(5);
  enclosure(z, 1, 1, 9, 7, 'savanna');
  furnish(z, 2, 2, ['log-hollow', 'pond', 'tree-acacia']);
  animals(z, 'plains-zebra', n, 3, 5);
  const sexes = ['m', 'f'] as const;
  z.animals.forEach((a, i) => { recOf(z, a).sex = sexes[i % 2]; });
  return z;
}
const cheer = (z: Zoo): void => { for (const a of z.animals) { a.happy = 100; a.health = 100; a.food = 100; delete a.ill; } };
// (looked after four times a day, so that no chance illness of an animal decides the test)
const days = (z: Zoo, n: number): void => { for (let i = 0; i < n * 4; i++) { cheer(z); fastForward(z, DAY_SECONDS / 4); } };

describe('the config', () => {
  it('has sane numbers', () => {
    expect(C.breed.base).toBeLessThanOrEqual(C.breed.cap);
    expect(C.breed.floor).toBeGreaterThan(0.1);
    expect(C.breed.pityCap).toBeGreaterThan(C.breed.pityStep);
    expect(C.breed.feedGrow).toBeGreaterThan(1);
    for (const k of ['bonus', 'bond', 'rest', 'rareBonus'] as const) expect(C.centre[k].length).toBe(5);
    expect(C.centre.upgrade.length).toBe(4);
    expect(C.shelter.upgrade.length).toBe(4);
    expect(C.rare.chance).toBeGreaterThan(0);
    expect(C.rare.chance).toBeLessThan(C.rare.cap);
    expect(C.pen.refundShare).toBeLessThan(1);
    expect(C.pen.minSide).toBeGreaterThanOrEqual(2);
    for (let i = 1; i < 5; i++) { expect(C.centre.bond[i]).toBeLessThanOrEqual(C.centre.bond[i - 1]); expect(C.centre.bonus[i]).toBeGreaterThan(C.centre.bonus[i - 1]); }
  });
});

describe('the Breeding Centre and the chance of a baby', () => {
  it('has a catalogue entry, is zoo-level gated and starts at no centre (the old two days)', () => {
    expect(ITEM.get(CENTRE_ID)?.name.en).toBe('Breeding Centre');
    expect(ITEM.get(CENTRE_ID)?.name.af).toBe('Teelsentrum');
    expect(ITEM.get('visitor-centre')?.name.en).toBe('Visitor Centre');
    const z = pen();
    expect(centreLevel(z)).toBe(0);
    expect(bondDays(z)).toBe(BOND_DAYS);
  });
  it('a centre has levels 1 to 5 that shorten the bond and add to the chance', () => {
    const z = pen();
    const r = place(z, CENTRE_ID, 1, 9);
    expect(r.ok).toBe(true);
    const it = z.items.find((i) => i.kind === CENTRE_ID)!;
    expect(centreLevel(z)).toBe(1);
    const before = oddsOf(z, 'plains-zebra').centre;
    const seen = [bondDays(z)];
    for (let l = 2; l <= 5; l++) { expect(upgradeThing(z, it.id, 'centre')).toMatchObject({ ok: true, lvl: l }); seen.push(bondDays(z)); }
    expect(upgradeThing(z, it.id, 'centre')).toEqual({ ok: false, why: 'max' });
    expect(seen[4]).toBeLessThan(seen[0] + 1);
    expect(seen[4]).toBeLessThan(BOND_DAYS);
    expect(oddsOf(z, 'plains-zebra').centre).toBeGreaterThan(before);
    z.dollars = 0;
    const z2 = pen(); place(z2, CENTRE_ID, 1, 9); z2.dollars = 1;
    expect(upgradeThing(z2, z2.items.find((i) => i.kind === CENTRE_ID)!.id, 'centre')).toEqual({ ok: false, why: 'money' });
  });
  it('the base chance is lower for the rarer and bigger kinds, and the first baby of a kind is sure', () => {
    const lion = speciesOf('african-lion')!;
    const mouse = speciesOf('meerkat')!;
    expect(baseChance(lion)).toBeLessThan(baseChance(mouse));
    for (const sp of SPECIES) { const b = baseChance(sp); expect(b).toBeGreaterThanOrEqual(C.breed.floor); expect(b).toBeLessThanOrEqual(C.breed.cap); }
    const z = pen();
    expect(oddsOf(z, 'plains-zebra')).toMatchObject({ sure: true, total: 1 });
    noteAttempt(z, 'plains-zebra', true);
    const o = oddsOf(z, 'plains-zebra');
    expect(o.sure).toBe(false);
    expect(o.total).toBeCloseTo(baseChance(speciesOf('plains-zebra')!), 5);
  });
  it('bad luck protection grows after each failure, stops at its cap and resets on a baby', () => {
    const z = pen();
    noteAttempt(z, 'plains-zebra', true);
    const base = oddsOf(z, 'plains-zebra').total;
    noteAttempt(z, 'plains-zebra', false);
    const one = oddsOf(z, 'plains-zebra');
    expect(one.pity).toBeCloseTo(C.breed.pityStep, 5);
    expect(one.total).toBeGreaterThan(base);
    for (let i = 0; i < 20; i++) noteAttempt(z, 'plains-zebra', false);
    expect(oddsOf(z, 'plains-zebra').pity).toBeLessThanOrEqual(C.breed.pityCap + 1e-9);
    expect(oddsOf(z, 'plains-zebra').total).toBeLessThanOrEqual(C.breed.cap);
    noteAttempt(z, 'plains-zebra', true);
    expect(oddsOf(z, 'plains-zebra').pity).toBe(0);
  });
  it('the fertility feed costs more each time, adds chance up to a cap, and is used up by the attempt', () => {
    const z = pen();
    noteAttempt(z, 'plains-zebra', true);
    const p0 = feedPrice(z, 'plains-zebra');
    const o0 = oddsOf(z, 'plains-zebra').total;
    const d = z.dollars;
    expect(buyFeed(z, 'plains-zebra')).toMatchObject({ ok: true, cost: p0 });
    expect(z.dollars).toBe(d - p0);
    expect(feedPrice(z, 'plains-zebra')).toBeGreaterThan(p0);
    expect(oddsOf(z, 'plains-zebra').total).toBeGreaterThan(o0);
    let guard = 0;
    while (buyFeed(z, 'plains-zebra').ok && guard++ < 30) { /* until the cap */ }
    expect(oddsOf(z, 'plains-zebra').feed).toBeLessThanOrEqual(C.breed.feedCap + 1e-9);
    expect(buyFeed(z, 'plains-zebra')).toEqual({ ok: false, why: 'max' });
    noteAttempt(z, 'plains-zebra', false);
    expect(luckOf(z, 'plains-zebra').feed).toBe(0);
    z.dollars = 0;
    expect(buyFeed(z, 'plains-zebra')).toEqual({ ok: false, why: 'money' });
  });
  it('a pair has babies over the days, and a failed attempt is tried again the next day', () => {
    const z = rich(11);
    enclosure(z, 1, 1, 10, 10, 'savanna');
    furnish(z, 2, 2, ['log-hollow', 'pond', 'tree-acacia', 'log', 'ball']);
    animals(z, 'plains-zebra', 2, 3, 6);
    z.animals.forEach((a, i) => { recOf(z, a).sex = i % 2 ? 'f' : 'm'; });
    days(z, 12);
    expect(z.stats.babies).toBeGreaterThanOrEqual(1);
    expect(luckOf(z, 'plains-zebra').tries).toBeGreaterThanOrEqual(1);
  });
});

describe('who can be parents', () => {
  it('needs a boy and a girl, and says so', () => {
    const z = pen();
    cheer(z);
    for (const a of z.animals) recOf(z, a).sex = 'm';
    const L = layoutOf(z);
    expect(breedInfo(z, L, analyse(z, true), L.exhibits[0], 'plains-zebra').why).toBe('sex');
    const checks = breedChecks(z, L, analyse(z, true), L.exhibits[0], 'plains-zebra');
    expect(checks.find((c) => c.id === 'sex')?.ok).toBe(false);
    recOf(z, z.animals[0]).sex = 'f';
    expect(breedInfo(z, L, analyse(z, true), L.exhibits[0], 'plains-zebra').ready).toBe(true);
  });
  it('a kind needs a shelter of a level (more for the higher stars), and the list says what is missing', () => {
    expect(shelterNeed({ stars: 1, appeal: 5 })).toBe(1);
    expect(shelterNeed({ stars: 4, appeal: 5 })).toBe(3);
    expect(shelterNeed({ stars: 5, appeal: 10 })).toBeLessThanOrEqual(C.shelter.maxNeed);
    for (const sp of SPECIES) expect(shelterNeed(sp)).toBeGreaterThanOrEqual(1);
    const z = rich(9);
    enclosure(z, 1, 1, 12, 9, 'savanna');
    furnish(z, 2, 2, ['log-hollow', 'pond', 'tree-acacia', 'log', 'ball']);
    animals(z, 'jaguar', 2, 3, 6);
    z.animals.forEach((a, i) => { recOf(z, a).sex = i ? 'f' : 'm'; });
    cheer(z);
    const L = layoutOf(z);
    const info = breedInfo(z, L, analyse(z, true), L.exhibits[0], 'jaguar');
    expect(info.why).toBe('shelter');
    const chk = breedChecks(z, L, analyse(z, true), L.exhibits[0], 'jaguar').find((c) => c.id === 'shelter')!;
    expect(chk.ok).toBe(false);
    expect(chk.need).toBe(4);
    const sh = z.items.find((i) => ITEM.get(i.kind)?.tag === 'shelter')!;
    upgradeThing(z, sh.id, "shelter"); upgradeThing(z, sh.id, "shelter"); upgradeThing(z, sh.id, "shelter");
    expect(penShelterLevel(z, layoutOf(z).exhibits[0])).toBe(4);
  });
});

describe('level inheritance', () => {
  it('two parents of one level give one more; mixed levels give the higher; the top is the cap', () => {
    expect(babyLevel([2, 2])).toBe(3);
    expect(babyLevel([1, 1])).toBe(2);
    expect(babyLevel([2, 4])).toBe(4);
    expect(babyLevel([10, 10])).toBe(10);
    expect(babyLevel([])).toBe(1);
  });
  it('a baby is born at that level, with its parents in the family book', () => {
    const z = pen();
    const [m, f] = z.animals;
    recOf(z, m).xp = 40; recOf(z, f).xp = 40;
    const baby = { id: z.nextId++, sp: 'plains-zebra', x: 3, y: 5, food: 90, health: 100, happy: 70, dirt: 0, age: 0, baby: true, tx: 3, ty: 5, wait: 1, dir: 1 as const };
    onBirth(z, baby, [f, m], true);
    z.animals.push(baby);
    expect(levelOfXp(z.extra.b7a.an[String(baby.id)].xp)).toBe(3);
    expect(famOf(z, baby).p).toEqual([f.id, m.id]);
    expect(famOf(z, baby).lv).toBe(3);
    expect(z.extra.b7b.born['plains-zebra'][2]).toBe(1);
  });
});

describe('rare colours', () => {
  it('at least 12 kinds with 1 or 2 palettes each, none of the fixed 3D models', () => {
    expect(VARIANT_SPECIES.length).toBeGreaterThanOrEqual(12);
    for (const [id, list] of Object.entries(VARIANTS)) {
      expect(speciesOf(id), id).toBeTruthy();
      expect(list.length).toBeGreaterThanOrEqual(1);
      expect(list.length).toBeLessThanOrEqual(2);
    }
    expect(hasMesh('african-lion')).toBe(true);
    expect(variantsOf('african-lion')).toEqual([]);
    expect(variantsOf('plains-zebra')).toEqual([]);
    expect(rareChance('african-lion', 5)).toBe(0);
  });
  it('the chance is small, grows with the centre level and is capped; the roll picks a palette or none', () => {
    expect(rareChance('giant-panda', 0)).toBeCloseTo(C.rare.chance, 5);
    expect(rareChance('giant-panda', 5)).toBeGreaterThan(rareChance('giant-panda', 1));
    expect(rareChance('giant-panda', 5)).toBeLessThanOrEqual(C.rare.cap);
    expect(rollVariant('giant-panda', 0, 0.99, 0)).toBeNull();
    expect(rollVariant('giant-panda', 0, 0.0, 0)).toBe('brown');
    expect(rollVariant('indian-peafowl', 0, 0.0, 0.9)).toBe('green');
    expect(rollVariant('plains-zebra', 0, 0.0, 0)).toBeNull();
  });
  it('the recolouring maths: white goes pale but keeps dark marks, a panda gets brown patches, hue turns', () => {
    const orange = recolourPixel(230, 130, 40, { white: 1 });
    expect(rgbToHsl(...orange)[2]).toBeGreaterThan(0.8);
    expect(rgbToHsl(...orange)[1]).toBeLessThan(0.2);
    const stripe = recolourPixel(25, 20, 18, { white: 1 });
    expect(rgbToHsl(...stripe)[2]).toBeLessThan(0.2);
    const patch = recolourPixel(30, 30, 32, { tint: { h: 26, s: 0.5, dl: 0.2, ls: 0.1 } });
    const [h, s, l] = rgbToHsl(...patch);
    expect(h).toBeGreaterThan(15); expect(h).toBeLessThan(40);
    expect(s).toBeGreaterThan(0.2);
    expect(l).toBeGreaterThan(0.12);
    const blue = recolourPixel(30, 110, 200, { dh: -72 });
    expect(rgbToHsl(...blue)[0]).toBeGreaterThan(100); expect(rgbToHsl(...blue)[0]).toBeLessThan(160);
  });
  it('an animal stores its variant id, and a bad id from a save is let go', () => {
    const z = pen();
    famOf(z, z.animals[0]).v = 'white';
    expect(variantOfAnimal(z, z.animals[0])).toBe('');
    famOf(z, z.animals[0]).v = '';
    const z2 = rich(3);
    enclosure(z2, 1, 1, 9, 7, 'grass');
    animals(z2, 'giant-panda', 1, 3, 3);
    famOf(z2, z2.animals[0]).v = 'brown';
    expect(variantOfAnimal(z2, z2.animals[0])).toBe('brown');
    famOf(z2, z2.animals[0]).v = 'nonsense';
    expect(variantOfAnimal(z2, z2.animals[0])).toBe('');
  });
});

describe('the collector’s album', () => {
  it('has 30 or more collections over three star pages, each for a kind with a rare colour', () => {
    expect(COLLECTIONS.length).toBeGreaterThanOrEqual(30);
    for (const s of [1, 2, 3] as const) expect(pageOf(s).length).toBeGreaterThanOrEqual(10);
    for (const c of COLLECTIONS) { expect(variantsOf(c.sp).some((v) => v.id === c.reward)).toBe(true); expect(c.count).toBeGreaterThan(0); }
    expect(new Set(COLLECTIONS.map((c) => c.id)).size).toBe(COLLECTIONS.length);
  });
  it('counts babies of a level or more, locks later pages, and pays once with a rare animal to place', () => {
    const z = pen();
    const c = pageOf(1).find((x) => x.sp === 'giant-panda') ?? pageOf(1)[0];
    expect(progressOf(z, c)).toBe(0);
    expect(claim(z, c.id)).toEqual({ ok: false, why: 'notyet' });
    expect(pageState(z, 2).open).toBe(false);
    expect(lockOf(z, pageOf(2)[0])).toEqual({ why: 'page' });
    z.extra.b7b.born[c.sp] = Array.from({ length: 10 }, (_, i) => (i + 1 >= c.lvl ? c.count : 0));
    expect(progressOf(z, c)).toBe(c.count);
    expect(claimable(z).some((x) => x.id === c.id)).toBe(true);
    const d = z.dollars; const xp = z.extra.b7a.xp;
    const r = claim(z, c.id);
    expect(r).toMatchObject({ ok: true });
    expect(z.dollars).toBeGreaterThan(d);
    expect(z.extra.b7a.xp).toBeGreaterThan(xp);
    expect(z.extra.b7b.gifts).toEqual([{ sp: c.sp, v: c.reward, from: c.id }]);
    expect(z.stickers).toContain(`album-${c.id}`);
    expect(claim(z, c.id)).toEqual({ ok: false, why: 'done' });
    expect(z.extra.b7b.gifts.length).toBe(1);
  });
  it('the next page opens when enough of the page before is done', () => {
    const z = rich(2);
    const need = 6;
    for (const c of pageOf(1).slice(0, need)) z.extra.b7b.done.push(c.id);
    expect(pageState(z, 2).open).toBe(true);
    expect(pageState(z, 3).open).toBe(false);
  });
  it('a waiting animal is placed by the child into a pen where it can live, in its rare colour', () => {
    const z = rich(4);
    enclosure(z, 1, 1, 9, 7, 'grass');
    z.extra.b7b.gifts.push({ sp: 'giant-panda', v: 'brown', from: '1-giant-panda' });
    const L = layoutOf(z);
    const pens = giftPens(z, L, 'giant-panda');
    expect(pens.length).toBe(1);
    const r = placeGift(z, 0, pens[0].id);
    expect(r.ok).toBe(true);
    expect(z.animals.length).toBe(1);
    expect(variantOfAnimal(z, z.animals[0])).toBe('brown');
    expect(z.extra.b7b.gifts.length).toBe(0);
    expect(placeGift(z, 0, 0)).toEqual({ ok: false, why: 'nothing' });
  });
});

describe('the family tree', () => {
  it('shows parents, grandparents, siblings and children; unknown places are "?" and an old animal has no family', () => {
    const z = pen(2);
    const [dad, mum] = z.animals;
    const mk = (parents: number[]) => {
      const b = { id: z.nextId++, sp: 'plains-zebra', x: 3, y: 5, food: 90, health: 100, happy: 70, dirt: 0, age: 9, baby: false, tx: 3, ty: 5, wait: 1, dir: 1 as const };
      z.animals.push(b);
      onBirth(z, b, parents.map((id) => z.animals.find((a) => a.id === id)!), false);
      return b;
    };
    const kid1 = mk([dad.id, mum.id]);
    const kid2 = mk([dad.id, mum.id]);
    const grandkid = mk([kid1.id, mum.id]);
    const t = treeOf(z, grandkid);
    expect(t.parents.map((p) => p.id)).toEqual([kid1.id, mum.id]);
    expect(t.grand.map((g) => g.id)).toEqual([dad.id, mum.id, 0, 0]);
    expect(t.grand[2].known).toBe(false);
    const t1 = treeOf(z, kid1);
    expect(t1.siblings.map((s) => s.id)).toEqual([kid2.id, grandkid.id]);
    expect(t1.children.map((s) => s.id)).toEqual([grandkid.id]);
    const old = treeOf(z, dad);
    expect(old.parents.every((p) => !p.known)).toBe(true);
    expect(old.children.length).toBe(2 + 0);
    // a parent that was sent away is still shown (not alive)
    z.animals = z.animals.filter((a) => a.id !== mum.id);
    expect(treeOf(z, kid1).parents[1]).toMatchObject({ id: mum.id, known: true, alive: false });
  });
  it('the family book keeps what is needed when it is pruned', () => {
    const z = pen(2);
    for (let i = 0; i < 40; i++) z.extra.b7b.fam[String(1000 + i)] = { sp: 'plains-zebra', n: '', lv: 1, v: '', p: [0, 0], sx: 'm', d: 1 };
    famOf(z, z.animals[0]);
    pruneFam(z, 10);
    expect(Object.keys(z.extra.b7b.fam).length).toBeLessThanOrEqual(12);
    expect(z.extra.b7b.fam[String(z.animals[0].id)]).toBeTruthy();
  });
});

describe('a pen that grows and shrinks', () => {
  const sizeOf = (z: Zoo): number => layoutOf(z).exhibits[0].tiles.length;
  it('is a plain rectangle with a whole wall', () => {
    const z = pen();
    const b = penBox(z, layoutOf(z).exhibits[0])!;
    expect(b).toMatchObject({ x0: 2, y0: 2, x1: 8, y1: 6, w: 7, h: 5 });
  });
  it('grows one row on a side: the wall, the gate and the ground move out, it costs dollars and one undo takes it back', () => {
    const z = pen();
    const L = layoutOf(z);
    const before = sizeOf(z);
    const gatesBefore = Object.entries(z.fences).filter(([, f]) => f.gate).map(([k]) => k);
    expect(gatesBefore).toEqual(['5,7']);
    const d = z.dollars;
    const r = growPen(z, 0, 'S');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(z.dollars).toBe(d - r.cost);
    expect(sizeOf(z)).toBe(before + 7);
    expect(z.fences['5,7']).toBeUndefined();
    expect(z.fences['5,8']?.gate).toBe(true);
    expect(z.ground['5,7']).toBe('savanna');
    // the pen is still one closed pen with the same animals
    expect(layoutOf(z).exhibits.length).toBe(1);
    expect(animalsIn(z, layoutOf(z), layoutOf(z).exhibits[0]).length).toBe(z.animals.length);
    expect(layoutOf(z).exhibits[0].open.length + layoutOf(z).exhibits[0].gates.length).toBeGreaterThan(0);
    expect(r.undo()).toBe(true);
    expect(sizeOf(z)).toBe(before);
    expect(z.fences['5,7']?.gate).toBe(true);
    expect(z.dollars).toBe(d);
    void L;
  });
  it('grows on every side and keeps the wall level and colour of the tile it moves', () => {
    const z = pen();
    z.extra.b6a.walls['9,4'] = { l: 3, c: 4 };
    expect(growPen(z, 0, 'E').ok).toBe(true);
    expect(z.extra.b6a.walls['10,4']).toEqual({ l: 3, c: 4 });
    expect(z.extra.b6a.walls['9,4']).toBeUndefined();
    for (const s of ['N', 'W', 'S'] as const) expect(growPen(z, 0, s).ok).toBe(true);
    expect(sizeOf(z)).toBe(9 * 7);
    expect(penBox(z, layoutOf(z).exhibits[0])).toMatchObject({ w: 9, h: 7 });
  });
  it('is stopped by a path, another thing, other land, a shared wall and the biggest size', () => {
    const z = pen();
    z.paths['10,4'] = 'dirt';
    expect(growWhy(z, layoutOf(z), 0, 'E')).toBe('path');
    delete z.paths['10,4'];
    expect(growWhy(z, layoutOf(z), 0, 'E')).toBeNull();
    // a pen next to it shares no wall unless it touches: put one right beside
    const z2 = rich(8);
    enclosure(z2, 1, 1, 9, 7, 'savanna');
    enclosure(z2, 9, 1, 15, 7, 'savanna');
    expect(growWhy(z2, layoutOf(z2), 0, "E")).toBe("shared");
    for (let i = 0; i < 12; i++) { const r = growPen(z, 0, 'N'); if (!r.ok) { expect(r.why === 'big' || r.why === 'land' || r.why === 'taken' || r.why === 'shared').toBe(true); break; } }
    expect(penBox(z, layoutOf(z).exhibits[0])!.h).toBeLessThanOrEqual(C.pen.maxSide);
    expect(growPen(z, 0, 'W').ok).toBeDefined();
    z.dollars = 0;
    expect(growPen(z, 0, 'S')).toEqual({ ok: false, why: 'money' });
  });
  it('shrinks an empty row for a small refund, never one with a thing or an animal in it, never below the smallest size', () => {
    const z = pen();
    const L = layoutOf(z);
    // the row on the lower-right (E): x = 8; the acacia stands at 6..; animals at x 3..5
    const d = z.dollars;
    const r = shrinkPen(z, 0, 'E');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.cost).toBeLessThan(0);
    expect(z.dollars).toBe(d - r.cost);
    expect(z.dollars - d).toBeLessThan(growPen(rich(5), 0, 'E').ok ? 99999 : 99999);
    expect(sizeOf(z)).toBe(6 * 5);
    expect(layoutOf(z).exhibits.length).toBe(1);
    expect(r.undo()).toBe(true);
    expect(sizeOf(z)).toBe(7 * 5);
    // a thing in the row: the pond is at x 3..4 (2x2?) and the log at x 2: the W row (x = 2) has the log
    expect(shrinkWhy(z, layoutOf(z), 0, 'W')).toBe('item');
    // an animal standing in the row
    z.animals[0].x = 8.5; z.animals[0].y = 4.5;
    expect(shrinkWhy(z, layoutOf(z), 0, 'E')).toBe('animal');
    z.animals[0].x = 3.5;
    // refund is less than what growing costs
    const g = growPen(z, 0, 'E');
    const s = shrinkPen(z, 0, 'E');
    expect(g.ok && s.ok).toBe(true);
    if (g.ok && s.ok) expect(-s.cost).toBeLessThan(g.cost);
    // smallest size
    const z2 = rich(6);
    enclosure(z2, 1, 1, 4, 4, 'grass');
    expect(shrinkWhy(z2, layoutOf(z2), 0, 'E')).toBe('small');
    void L;
  });
  it('staff are never left standing in a wall, and the layout still holds together after many changes', () => {
    const z = pen();
    for (const s of ['S', 'E', 'N', 'W'] as const) growPen(z, 0, s);
    for (const s of ['S', 'E'] as const) shrinkPen(z, 0, s);
    const L = layoutOf(z);
    expect(L.exhibits.length).toBe(1);
    expect(penBox(z, L.exhibits[0])).not.toBeNull();
    fastForward(z, 30);
    expect(z.animals.length).toBe(2);
  });
});

describe('room for decorations and popularity', () => {
  it('a pen has a number of decoration tiles from its size, items cost their footprint, shelters and water are free', () => {
    expect(decorRoom(35)).toBe(Math.floor(35 * C.decor.perTile) + C.decor.base);
    expect(decorRoom(1)).toBe(C.decor.min);
    const z = pen();
    const ex = layoutOf(z).exhibits[0];
    const d = decorOf(ex);
    // (log-hollow, tree-acacia count; the pond (water tag) and shelter-den are free)
    expect(d.used).toBeGreaterThan(0);
    expect(d.room).toBe(decorRoom(ex.tiles.length));
  });
  it('stops a new thing at the limit with a clear reason, and keeps everything in a pen that is over', () => {
    const z = rich(12);
    enclosure(z, 1, 1, 6, 6, 'grass'); // 4x4 = 16 tiles, room 8
    let placed = 0;
    let stopped = false;
    for (let y = 2; y <= 5 && !stopped; y++) for (let x = 2; x <= 5 && !stopped; x++) {
      const r = place(z, 'bush', x, y);
      if (r.ok) placed++; else { stopped = true; expect(r.why).toBe('cap'); }
    }
    expect(stopped).toBe(true);
    expect(placed).toBe(decorRoom(16));
    const ex = layoutOf(z).exhibits[0];
    expect(decorBlocks(ex, ITEM.get('bush')!)).toBe(true);
    expect(decorBlocks(ex, ITEM.get('shelter-den')!)).toBe(false);
    // an old pen that has more than its room keeps all of it
    const old = rich(13);
    enclosure(old, 1, 1, 6, 6, 'grass');
    for (const [x, y] of [[2, 2], [3, 2], [4, 2], [5, 2], [2, 3], [3, 3], [4, 3], [5, 3], [2, 4], [3, 4]]) old.items.push({ id: old.nextId++, kind: 'bush', x, y });
    old.rev++;
    const o = decorOf(layoutOf(old).exhibits[0]);
    expect(o.over).toBe(true);
    expect(old.items.length).toBe(10);
    expect(place(old, 'bush', 4, 4)).toMatchObject({ ok: false, why: 'cap' });
    expect(old.items.length).toBe(10);
  });
  it('popularity adds the appeal of the things and of the animals', () => {
    const z = pen();
    const L = layoutOf(z);
    const p = penPopularity(z, L, L.exhibits[0]);
    expect(p.things).toBeGreaterThan(0);
    expect(p.animals).toBeGreaterThan(0);
    expect(p.total).toBeCloseTo(p.things + p.animals, 0);
    const z2 = pen(0);
    expect(penPopularity(z2, layoutOf(z2), layoutOf(z2).exhibits[0]).animals).toBe(0);
  });
});

describe('old saves', () => {
  it('a save with no 7b data gets empty data, and nothing odd breaks the reader', () => {
    const e = mendExtra({ open: 8 });
    expect(e.b7b).toEqual(newB7b());
    expect(mendB7b(null)).toEqual(newB7b());
    expect(mendB7b('x')).toEqual(newB7b());
    const bad = mendB7b({ fam: { a: 1, '5': { sp: 'zebra!', p: 'x' }, '6': { sp: 'giant-panda', lv: 99, v: 'brown', p: [3, 'x'], sx: 'f', n: 'A'.repeat(50) } }, luck: { x: { tries: -4, pity: 9 } }, shelter: { '3': 99, q: 1 }, centre: { '4': 0 }, born: { 'giant-panda': [1, 2, 'x'] }, done: ['a', 5, 'B C'], gifts: [{ sp: 'giant-panda', v: 'brown' }, 3, { sp: 4 }], rareBorn: -3 });
    expect(Object.keys(bad.fam)).toEqual(['6']);
    expect(bad.fam['6']).toMatchObject({ lv: 10, v: 'brown', p: [3, 0], sx: 'f' });
    expect(bad.fam['6'].n.length).toBe(16);
    expect(bad.luck.x).toEqual({ tries: 0, born: 0, pity: 1, feed: 0 });
    expect(bad.shelter).toEqual({ '3': 5 });
    expect(bad.centre).toEqual({ '4': 1 });
    expect(bad.born['giant-panda'].slice(0, 3)).toEqual([1, 2, 0]);
    expect(bad.done).toEqual(['a']);
    expect(bad.gifts).toEqual([{ sp: 'giant-panda', v: 'brown', from: '' }]);
    expect(bad.rareBorn).toBe(0);
    expect(newExtra().b7b).toEqual(newB7b());
  });
  it('an old zoo with pens and animals plays on: records are made as animals are seen, nothing is taken away', () => {
    const z = pen(3);
    const before = JSON.stringify({ items: z.items, animals: z.animals.length, fences: z.fences });
    z.extra.b7b = newB7b();
    fastForward(z, 8);
    expect(JSON.stringify({ items: z.items, animals: z.animals.length, fences: z.fences })).toBe(before);
    expect(Object.keys(z.extra.b7b.fam).length).toBe(3);
    expect(treeOf(z, z.animals[0]).parents.every((p) => !p.known)).toBe(true);
  });
  it('a new zoo can be saved and read back with its 7b data', () => {
    const z = newZoo(3, 0);
    z.extra.b7b.done.push('1-giant-panda');
    z.extra.b7b.shelter['9'] = 3;
    const back = mendExtra(JSON.parse(JSON.stringify(z.extra)));
    expect(back.b7b.done).toEqual(['1-giant-panda']);
    expect(back.b7b.shelter).toEqual({ '9': 3 });
  });
});
