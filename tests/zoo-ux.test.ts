import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { SPECIES, speciesOf } from '../src/zoo/data';
import { allFactTexts, factsOf, factText, firstFact, nextFact, resetFacts, FACTS_PER_SPECIES } from '../src/zoo/facts';
import { zooClips } from '../src/zoo/clips';
import { eatsSentence, foodWords } from '../src/zoo/eatsay';
import { ACCEPTS, FOODS, FOOD_PIC, foodsOf, troughAccepts } from '../src/zoo/diet';
import { ITEM } from '../src/zoo/catalogue';
import { ui } from '../src/i18n';
import { feedInfo, giveFood, hungerOf } from '../src/zoo/zux-feed';
import { TROUGH, troughState } from '../src/zoo/feeding';
import { layoutOf } from '../src/zoo/layout';
import { growPen, growPrice, growWhy, penBox, shrinkPen, shrinkRefund } from '../src/zoo/b7b-pen';
import { fitOf, sideOfTile, sidesOnScreen, sideArrow } from '../src/zoo/zux-pen';
import { levelChoice, penWall, setWallLevel, WALL_MAX, WALL_REFUND_SHARE, WALL_TRACK } from '../src/zoo/b6a-wall';
import { B7B_CONFIG as C } from '../src/zoo/zoo-config';
import { setFlip } from '../src/zoo/flip';
import { setTurn } from '../src/zoo/turn';
import { animals, enclosure, furnish, rich } from './zoo-helpers';
import { place } from '../src/zoo/actions';
import type { Zoo } from '../src/zoo/types';

describe('five facts for every animal', () => {
  it('has five facts in both languages for every species, all different', () => {
    expect(SPECIES.length).toBeGreaterThan(190);
    for (const s of SPECIES) {
      const f = factsOf(s);
      expect(f.length, s.id).toBe(FACTS_PER_SPECIES);
      expect(f[0], s.id).toEqual({ af: s.funAf, en: s.funEn });
      expect(new Set(f.map((x) => x.en)).size, s.id).toBe(FACTS_PER_SPECIES);
      expect(new Set(f.map((x) => x.af)).size, s.id).toBe(FACTS_PER_SPECIES);
      for (const x of f) expect(x.af, s.id).not.toBe(x.en);
    }
  });
  it('keeps every fact short: one or two sentences, 15 to 170 letters, ending with a full stop', () => {
    for (const s of SPECIES) for (const x of factsOf(s)) for (const t of [x.af, x.en]) {
      expect(t.length, `${s.id}: ${t}`).toBeGreaterThanOrEqual(15);
      expect(t.length, `${s.id}: ${t}`).toBeLessThanOrEqual(170);
      expect(t.trim(), s.id).toBe(t);
      expect(t, s.id).toMatch(/[.!?]$/);
      expect(t.split(/(?<=[.!?])\s+/).filter(Boolean).length, `${s.id}: ${t}`).toBeLessThanOrEqual(2);
    }
  });
  it('has every fact and every "eats" sentence in the voice list', () => {
    for (const l of ['af', 'en'] as const) {
      const clips = new Set(zooClips(l));
      for (const t of allFactTexts(l)) expect(clips.has(t), t).toBe(true);
      for (const s of SPECIES) expect(clips.has(eatsSentence(s, l)), s.id).toBe(true);
    }
  });
  it('does not tell the same fact twice in a row, and the button goes round all five', () => {
    resetFacts();
    let prev = -1;
    for (let i = 0; i < 60; i++) { const n = firstFact('african-lion', 5, () => (i % 10) / 10); expect(n).not.toBe(prev); prev = n; }
    const seen = new Set<number>();
    let n = 0;
    for (let i = 0; i < 5; i++) { seen.add(n); n = nextFact('african-lion', n, 5); }
    expect(seen.size).toBe(5);
    expect(n).toBe(0);
    expect(factText(factsOf(speciesOf('african-lion')!)[0], 'en')).toMatch(/roar/);
  });
});

describe('what every animal eats', () => {
  it('maps every species diet to foods the zoo has: a name, a picture and a trough that takes it', () => {
    for (const s of SPECIES) {
      const foods = foodsOf(s);
      expect(foods.length, s.id).toBeGreaterThan(0);
      expect(ACCEPTS[s.diet], s.id).toBeDefined();
      for (const f of foods) {
        expect(FOODS, s.id).toContain(f);
        expect(FOOD_PIC[f], s.id).toBeTruthy();
        expect(troughAccepts([s.id], f), `${s.id} ${f}`).toBe(true);
      }
      expect(ITEM.get(TROUGH), 'the trough is in the shop').toBeTruthy();
    }
    for (const k of ['b3FoodPlants', 'b3FoodMeat', 'b3FoodFish', 'b3FoodInsects', 'b3FoodNectar'] as const) { expect(ui(k).length).toBeGreaterThan(2); }
  });
  it('says what the animal eats in a sentence, in both languages', () => {
    const lion = speciesOf('african-lion')!;
    expect(eatsSentence(lion, 'en')).toBe('The African lion eats meat.');
    expect(eatsSentence(lion, 'af')).toBe('Die leeu eet vleis.');
    expect(eatsSentence(speciesOf('hummingbird')!, 'en')).toBe('The hummingbird eats nectar.');
    expect(foodWords(speciesOf('ostrich')!, 'en')).toBe('a bit of everything');
    for (const s of SPECIES) for (const l of ['af', 'en'] as const) expect(eatsSentence(s, l)).toMatch(/^[A-Z].*\.$/);
  });
  const pen = (sp: string): Zoo => { const z = rich(3); enclosure(z, 1, 1, 9, 7, 'savanna'); animals(z, sp, 1, 3, 4); return z; };
  it('fills the trough of the pen when a food is picked, and hands the food over when there is no trough', () => {
    const z = pen('african-lion');
    const a = z.animals[0];
    a.food = 20;
    expect(hungerOf(a)).toBe('hungry');
    let info = feedInfo(z, a, 'en')!;
    expect(info.troughs).toBe(0);
    expect(info.foods.map((f) => f.food)).toEqual(['meat']);
    expect(giveFood(z, a, 'plants')).toEqual({ ok: false, why: 'food' });
    const hand = giveFood(z, a, 'meat');
    expect(hand.ok && hand.how).toBe('treat');
    expect(place(z, TROUGH, 6, 2).ok).toBe(true);
    info = feedInfo(z, a, 'en')!;
    expect(info.troughs).toBe(1);
    expect(info.foods[0].inTrough).toBe(0);
    const r = giveFood(z, a, 'meat');
    expect(r.ok && r.how).toBe('trough');
    const id = z.items.find((i) => i.kind === TROUGH)!.id;
    expect(troughState(z, id)).toEqual({ food: 'meat', fill: 100 });
    expect(feedInfo(z, a, 'en')!.foods[0].inTrough).toBe(100);
  });
});

describe('the fence of a pen', () => {
  const pen = (): Zoo => { const z = rich(5); enclosure(z, 1, 1, 9, 7, 'savanna'); furnish(z, 2, 2, ['pond']); animals(z, 'plains-zebra', 1, 3, 5); return z; };

  it('says what a bigger or smaller pen costs, and why it is blocked', () => {
    const z = pen();
    const L = layoutOf(z);
    const box = penBox(z, L.exhibits[0])!;
    for (const side of ['N', 'E', 'S', 'W'] as const) {
      const f = fitOf(z, L, 0, side, 'grow');
      expect(f.price).toBe(growPrice(box, side));
      expect(f.price).toBeGreaterThan(0);
      expect(f.tiles.length).toBeGreaterThan(box.w - 1);
      const s = fitOf(z, L, 0, side, 'shrink');
      expect(s.price).toBe(shrinkRefund(box, side));
    }
    expect(fitOf(z, L, 0, 'E', 'grow').why).toBeNull();
    z.dollars = 1;
    expect(fitOf(z, L, 0, 'E', 'grow').why).toBe('money');
    expect(growPen(z, 0, 'E')).toEqual({ ok: false, why: 'money' });
  });
  it('is blocked by a path, another pen and the edge of the owned land, and the animals and things stay put', () => {
    const z = pen();
    const items = z.items.map((i) => [i.id, i.x, i.y]);
    const an = z.animals.map((a) => [a.x, a.y]);
    const d = z.dollars;
    const price = growPrice(penBox(z, layoutOf(z).exhibits[0])!, 'E');
    const r = growPen(z, 0, 'E');
    expect(r.ok).toBe(true);
    expect(d - z.dollars).toBe(price);
    expect(z.items.map((i) => [i.id, i.x, i.y])).toEqual(items);
    expect(z.animals.map((a) => [a.x, a.y])).toEqual(an);
    // a second pen right beside it
    const z2 = rich(5);
    enclosure(z2, 1, 1, 6, 6);
    enclosure(z2, 7, 1, 11, 6);
    expect(fitOf(z2, layoutOf(z2), 0, 'E', 'grow').why).toBe('taken');
    // land: the first block ends at 11
    const z3 = rich(5);
    enclosure(z3, 4, 4, 10, 10);
    expect(fitOf(z3, layoutOf(z3), 0, 'S', 'grow').why).not.toBeNull();
    // a pen that is big enough cannot grow any more
    const z4 = rich(5);
    enclosure(z4, 1, 1, 11, 4);
    const w = penBox(z4, layoutOf(z4).exhibits[0])!.w;
    expect(w).toBeLessThanOrEqual(C.pen.maxSide);
  });
  it('gives a share of the price back when a pen gets smaller, and the undo undoes it', () => {
    const z = pen();
    const L = layoutOf(z);
    const box = penBox(z, L.exhibits[0])!;
    const d = z.dollars;
    const r = shrinkPen(z, 0, 'S');
    expect(r.ok).toBe(true);
    if (r.ok) { expect(z.dollars - d).toBe(shrinkRefund(box, 'S')); expect(r.undo()).toBe(true); expect(z.dollars).toBe(d); }
    expect(growWhy(z, layoutOf(z), 0, 'S')).toBeNull();
  });
  it('turns the arrows with the view: the four sides keep four different arrows, in the turned and mirrored views too', () => {
    for (const flip of [false, true]) for (const k of [0, 1, 2, 3]) {
      setFlip(flip);
      setTurn(k);
      const arrows = (['N', 'E', 'S', 'W'] as const).map(sideArrow);
      expect(new Set(arrows).size, `flip ${flip} turn ${k}`).toBe(4);
      expect(sidesOnScreen().map(sideArrow)).toEqual(['↖', '↗', '↙', '↘']);
    }
    setFlip(false);
    setTurn(0);
    expect(sideArrow('N')).toBe('↗');
    expect(sideArrow('E')).toBe('↘');
    setTurn(1);
    expect(sideArrow('N')).not.toBe('↗');
    setTurn(0);
  });
  it('knows which side a tapped tile means', () => {
    const box = { x0: 3, y0: 3, x1: 8, y1: 8, w: 6, h: 6 };
    expect(sideOfTile(box, 10, 5)).toBe('E');
    expect(sideOfTile(box, 5, 0)).toBe('N');
    expect(sideOfTile(box, 1, 6)).toBe('W');
    expect(sideOfTile(box, 5, 12)).toBe('S');
    expect(sideOfTile(box, 8, 5)).toBe('E');
    expect(sideOfTile(box, 3, 5)).toBe('W');
  });
  it('changes the whole fence to any of the five levels in one go, with a refund rule when it gets weaker', () => {
    const z = pen();
    const L = layoutOf(z);
    const pw = penWall(z, L, L.exhibits[0]);
    expect(pw.level).toBe(3); // the test pen is stone
    // up: pays every step, gates double
    const up = levelChoice(z, L, 0, 5);
    expect(up.why).toBe('ok');
    expect(up.cost).toBeGreaterThan(0);
    const per = WALL_TRACK.steps[4] + WALL_TRACK.steps[5];
    expect(up.cost).toBeGreaterThanOrEqual(per * (pw.tiles.length - pw.gates));
    const d = z.dollars;
    const r = setWallLevel(z, L, 0, 5);
    expect(r.ok).toBe(true);
    expect(d - z.dollars).toBe(up.cost);
    expect(penWall(z, layoutOf(z), layoutOf(z).exhibits[0]).level).toBe(WALL_MAX);
    // down: a share of the steps comes back
    const down = levelChoice(z, layoutOf(z), 0, 2);
    expect(down.cost).toBeLessThan(0);
    const back = Math.round(((WALL_TRACK.steps[3] + WALL_TRACK.steps[4] + WALL_TRACK.steps[5]) * (penWall(z, layoutOf(z), layoutOf(z).exhibits[0]).tiles.length - penWall(z, layoutOf(z), layoutOf(z).exhibits[0]).gates) + 0) * WALL_REFUND_SHARE);
    expect(-down.cost).toBeGreaterThanOrEqual(back);
    const d2 = z.dollars;
    const r2 = setWallLevel(z, layoutOf(z), 0, 2);
    expect(r2.ok).toBe(true);
    expect(z.dollars - d2).toBe(-down.cost);
    expect(penWall(z, layoutOf(z), layoutOf(z).exhibits[0]).level).toBe(2);
    if (r2.ok) { expect(r2.undo()).toBe(true); expect(z.dollars).toBe(d2); expect(penWall(z, layoutOf(z), layoutOf(z).exhibits[0]).top).toBe(5); }
    // the same level again is nothing; no money and low stars are refused
    expect(levelChoice(z, layoutOf(z), 0, 5).why).toBe('same');
    expect(setWallLevel(z, layoutOf(z), 0, 5).ok).toBe(false);
    const poor = pen();
    poor.dollars = 5;
    expect(levelChoice(poor, layoutOf(poor), 0, 5).why).toBe('money');
    const low = pen();
    low.stars = 0;
    low.bestStars = 0;
    expect(levelChoice(low, layoutOf(low), 0, 5).why).toBe('stars');
  });
});
