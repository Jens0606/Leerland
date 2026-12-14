// Habitat from scratch: a new pen is bare, the child furnishes it with cheap basics, the pen card's checklist and the animal's
// happiness follow, small animals need small pens, and things can be turned.
import { describe, expect, it } from 'vitest';
import { buildPlan, canPlace, place, quotePlan, planRect, rotateItem, removeItem, paint } from '../src/zoo/actions';
import { ITEM, ITEMS, PLAN, PLANS, sizeOf, itemsOf, CAT_NAME } from '../src/zoo/catalogue';
import { speciesOf } from '../src/zoo/data';
import { PLAY_OK, targetHappy } from '../src/zoo/habitat';
import { fitting } from '../src/zoo/guide';
import { ENTRANCE, layoutOf } from '../src/zoo/layout';
import { analyse } from '../src/zoo/sim';
import { mend, newZoo, START_DOLLARS, ZOO_VERSION } from '../src/zoo/state';
import { newGuide } from '../src/zoo/guide';
import { buyAnimal } from '../src/zoo/actions';
import { rich } from './zoo-helpers';

const BASICS = ['tree-acacia', 'tree-oak', 'bush', 'log-hollow', 'nest', 'pond-small', 'log', 'stump', 'rock-small', 'ball', 'perch', 'feeding-station'];

describe('a new pen is bare fenced ground', () => {
  it('has no things, no water and no shelter when the plan has built it', () => {
    for (const p of PLANS) {
      expect(p.items, p.id).toEqual([]);
      expect(p.pool, p.id).toBe(false);
    }
    const z = rich();
    const r = buildPlan(z, 'forest', { x: 1, y: 1 }, { x: 6, y: 6 });
    expect(r.ok).toBe(true);
    const ex = layoutOf(z).exhibits[0];
    expect(ex.items.length).toBe(0);
    expect(ex.water).toBe(false);
    expect(ex.shelters).toBe(0);
    expect(ex.plants).toBe(0);
    expect(z.items.length).toBe(0);
  });

  it('shows what is missing for the animal that lives there, and the meerkat points it out', () => {
    const z = rich();
    z.noMissions = true;
    buildPlan(z, 'forest', { x: 1, y: 1 }, { x: 6, y: 6 });
    expect(buyAnimal(z, 'european-hedgehog', 3, 3).ok).toBe(true);
    const sp = speciesOf('european-hedgehog')!;
    let an = analyse(z, true);
    const n = an.needs.get(z.animals[0].id)!;
    expect(n.shelter).toBe(false);
    expect(n.needShade).toBe(true);
    expect(n.shade).toBe(false);
    expect(n.enrich).toBeLessThan(PLAY_OK);
    expect(fitting(z, an)).toContain('needHome');
    const bare = targetHappy(z.animals[0], n);
    // the child furnishes it with a few cheap things
    for (const [k, x, y] of [['log-hollow', 2, 2], ['tree-oak', 4, 2], ['log', 2, 4], ['stump', 4, 4], ['bush', 3, 2]] as const) expect(place(z, k, x, y).ok, k).toBe(true);
    an = analyse(z, true);
    const n2 = an.needs.get(z.animals[0].id)!;
    expect(n2.shelter).toBe(true);
    expect(n2.shade).toBe(true);
    expect(n2.enrich).toBeGreaterThanOrEqual(PLAY_OK);
    expect(targetHappy(z.animals[0], n2)).toBeGreaterThan(bare);
    expect(fitting(z, an)).not.toContain('needHome');
    void sp;
  });

  it('water for an animal that drinks comes from a pond, or from water ground', () => {
    const z = rich();
    z.noMissions = true;
    expect(buildPlan(z, 'savanna', { x: 1, y: 1 }, { x: 8, y: 7 }).ok).toBe(true);
    const b = buyAnimal(z, 'plains-zebra', 3, 3);
    expect(b.ok, JSON.stringify(b)).toBe(true);
    expect(analyse(z, true).needs.get(z.animals[0].id)!.water).toBe(false);
    expect(place(z, 'pond-small', 5, 4).ok).toBe(true);
    expect(analyse(z, true).needs.get(z.animals[0].id)!.water).toBe(true);
  });
});

describe('cheap basics and a small footprint', () => {
  it('the basics cost a few dollars, the fancy things more', () => {
    for (const id of BASICS) expect(ITEM.get(id)!.price, id).toBeLessThanOrEqual(20);
    expect(BASICS.reduce((n, id) => n + ITEM.get(id)!.price, 0)).toBeLessThanOrEqual(110);
    expect(ITEM.get('waterfall')!.price).toBeGreaterThan(100);
    expect(ITEM.get('climbing-frame')!.price).toBeGreaterThan(50);
    // nothing in the Habitat tab costs more than a cheap animal
    for (const it of itemsOf('habitat')) expect(it.price, it.id).toBeLessThan(300);
  });

  it('the Habitat tab holds the things for a pen, with the plants, and is called Woonplek / Habitat', () => {
    const ids = itemsOf('habitat').map((i) => i.id);
    for (const id of ['pond-small', 'tree-acacia', 'bush', 'shelter-den', 'log-hollow', 'feeding-station', 'ball', 'rock-small']) expect(ids).toContain(id);
    expect(CAT_NAME.habitat).toEqual({ af: 'Woonplek', en: 'Habitat' });
  });

  it('the things for a pen take few tiles (nothing but the big show pieces takes more than 4)', () => {
    for (const it of itemsOf('habitat')) expect(it.w * it.h, it.id).toBeLessThanOrEqual(it.price > 100 || it.id === 'pond' ? 9 : 4);
    expect(ITEM.get('pond-small')!.w * ITEM.get('pond-small')!.h).toBe(4);
  });

  it('a small animal gets a small pen: every kind of land plan can be 4 by 4 tiles', () => {
    for (const p of PLANS.filter((q) => !['tank', 'aquarium', 'moat'].includes(q.id))) expect(p.min, p.id).toBe(4);
    const z = rich();
    expect(quotePlan(z, 'forest', planRect({ x: 1, y: 1 }, { x: 4, y: 4 })).why).toBeNull();
    expect(quotePlan(z, 'forest', planRect({ x: 1, y: 1 }, { x: 3, y: 3 })).why).toBe('small');
  });

  it('the first pen, a first animal and its basics are paid for with the dollars a zoo starts with', () => {
    const z = newZoo(3);
    expect(z.dollars).toBe(START_DOLLARS);
    const q = quotePlan(z, 'forest', planRect({ x: 1, y: 1 }, { x: 4, y: 4 }));
    expect(q.why).toBeNull();
    const hedgehog = speciesOf('european-hedgehog')!;
    const basics = ['log-hollow', 'tree-oak', 'bush', 'pond-small', 'log', 'stump'].reduce((n, id) => n + ITEM.get(id)!.price, 0);
    expect(q.cost + hedgehog.price + basics).toBeLessThan(START_DOLLARS * 0.6);
  });
});

describe('turning things', () => {
  const zoo = () => { const z = rich(); z.noMissions = true; return z; };

  it('a thing that is turned takes its tiles the other way round, and the turn can be undone', () => {
    const z = zoo();
    const def = ITEM.get('toilets')!;
    expect(def.w).not.toBe(def.h);
    expect(place(z, 'toilets', 8, 3).ok).toBe(true);
    const it = z.items[0];
    expect(sizeOf(def, it)).toEqual({ w: def.w, h: def.h });
    const r = rotateItem(z, it.id);
    expect(r.ok).toBe(true);
    expect(it.f).toBe(true);
    expect(sizeOf(def, it)).toEqual({ w: def.h, h: def.w });
    expect(layoutOf(z).cover[(it.y + 1 - layoutOf(z).minY) * layoutOf(z).w + (it.x - layoutOf(z).minX)]).toBe(0);
    expect(r.ok && r.cost).toBe(0);
    expect(r.ok && r.undo()).toBe(true);
    expect(it.f).toBeUndefined();
    expect(sizeOf(def, it)).toEqual({ w: def.w, h: def.h });
  });

  it('is refused (and nothing changes) when it would lie on a fence, a path or another thing', () => {
    const z = zoo();
    place(z, 'toilets', 8, 3);
    const it = z.items[0];
    const def = ITEM.get('toilets')!;
    expect([def.w, def.h]).toEqual([2, 1]);
    // turned, it would take (8,2) and (8,3): a fence piece on (8,2) says no
    z.fences['8,2'] = { k: 'wood' };
    z.rev++;
    const before = JSON.stringify(z.items);
    const dollars = z.dollars;
    const r = rotateItem(z, it.id);
    expect(r.ok).toBe(false);
    expect(JSON.stringify(z.items)).toBe(before);
    expect(z.dollars).toBe(dollars);
    delete z.fences['8,2'];
    z.paths['8,2'] = 'dirt';
    z.rev++;
    expect(rotateItem(z, it.id).ok).toBe(false);
    delete z.paths['8,2'];
    place(z, 'tree-oak', 8, 2);
    expect(rotateItem(z, it.id).ok).toBe(false);
    expect(rotateItem(z, 99999).ok).toBe(false);
  });

  it('a turned thing is read back from the save, and a zoo from before keeps every pen as it was furnished', () => {
    const z = zoo();
    place(z, 'toilets', 8, 3);
    rotateItem(z, z.items[0].id);
    place(z, 'log-hollow', 2, 2);
    const back = mend(JSON.parse(JSON.stringify(z)));
    expect(back.items.map((i) => [i.kind, i.x, i.y, Boolean(i.f)])).toEqual(z.items.map((i) => [i.kind, i.x, i.y, Boolean(i.f)]));
    // a save of version 4 with a furnished pen: nothing taken away, nothing added
    const old = JSON.parse(JSON.stringify(z));
    old.v = 4;
    const kept = mend(old);
    expect(kept.items.length).toBe(z.items.length);
    expect(kept.v).toBe(ZOO_VERSION);
  });

  it('a building is entered by its door side: the path on that side is its access, and turning moves it', () => {
    const z = zoo();
    z.paths = {};
    for (let x = 3; x <= 12; x++) z.paths[`${x},${ENTRANCE.y}`] = 'dirt';
    for (let y = 3; y <= ENTRANCE.y; y++) z.paths[`5,${y}`] = 'dirt';
    z.rev++;
    // toilets 2 across, 1 down (door on the row below)
    const def = ITEM.get('toilets')!;
    place(z, 'toilets', 6, 5);
    // a path along the row below the toilets and along their right side
    for (let x = 5; x <= 9; x++) z.paths[`${x},${5 + def.h}`] = 'dirt';
    for (let y = 5; y <= 6; y++) z.paths[`${6 + def.w},${y}`] = 'dirt';
    z.paths[`${6 + def.w},${5 + def.h}`] = 'dirt';
    z.rev++;
    const L = layoutOf(z);
    const spots = L.access.get(0)!;
    expect(spots.length).toBeGreaterThan(0);
    for (const [, y] of spots) expect(y).toBeGreaterThanOrEqual(5 + def.h);
    void canPlace; void removeItem; void paint; void ITEMS; void PLAN; void newGuide;
  });
});
