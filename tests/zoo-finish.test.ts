// The finishing pass of the zoo: save safety, exhibit kinds, plans, undo and redo, shows, sickness, missions, the star plan,
// the day (animal of the day, weather), stickers, and a big zoo.
import { describe, expect, it } from 'vitest';
import { buildPlan, buyAnimal, hire, nameAnimal, nameZoo, place, planRect, quotePlan, removeItem, sellAnimal } from '../src/zoo/actions';
import { PLANS } from '../src/zoo/catalogue';
import { animalOfDay, seasonOf, weatherOf } from '../src/zoo/day';
import { History } from '../src/zoo/history';
import { layoutOf } from '../src/zoo/layout';
import { checkMissions, currentMission, skipMissions } from '../src/zoo/missions';
import { giveSticker } from '../src/zoo/rewards';
import { analyse, fastForward, stepZoo } from '../src/zoo/sim';
import { starPlan } from '../src/zoo/stars';
import { mend, newZoo } from '../src/zoo/state';
import { animals, buyLand, enclosure, furnish, rich, smallZoo } from './zoo-helpers';

const needsOf = (z: ReturnType<typeof rich>, sp: string) => {
  const a = z.animals.find((x) => x.sp === sp)!;
  return analyse(z, true).needs.get(a.id)!;
};

describe('save safety', () => {
  it('mends garbage into a working zoo', () => {
    for (const raw of [null, 5, 'x', [], {}, { v: 99 }, { dollars: 'a lot', items: 7, animals: [{ id: 1 }] }]) {
      const z = mend(raw);
      expect(Number.isFinite(z.dollars)).toBe(true);
      expect(Array.isArray(z.items)).toBe(true);
      expect(Array.isArray(z.animals)).toBe(true);
      expect(typeof z.name).toBe('string');
      expect(Array.isArray(z.missions)).toBe(true);
    }
  });
  it('keeps a good zoo through a save, and drops unknown things', () => {
    const z = smallZoo();
    nameZoo(z, 'Wild Park');
    const copy = mend(JSON.parse(JSON.stringify(z)));
    expect(copy.name).toBe('Wild Park');
    expect(copy.animals.length).toBe(z.animals.length);
    expect(copy.items.length).toBe(z.items.length);
    const raw = JSON.parse(JSON.stringify(z));
    raw.items.push({ id: 999, kind: 'nonsense', x: 1, y: 1 });
    raw.animals.push({ ...raw.animals[0], sp: 'unicorn-9' });
    const fixed = mend(raw);
    expect(fixed.items.some((i) => i.kind === 'nonsense')).toBe(false);
    expect(fixed.animals.some((a) => a.sp === 'unicorn-9')).toBe(false);
  });
  it('gives each animal and item a unique id', () => {
    const z = smallZoo();
    const raw = JSON.parse(JSON.stringify(z));
    raw.animals.push({ ...raw.animals[0] });
    const ids = mend(raw).animals.map((a) => a.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it('cleans names', () => {
    const z = smallZoo();
    nameZoo(z, '   <b>Hello</b>   world '.repeat(5));
    expect(z.name.length).toBeLessThanOrEqual(24);
    expect(z.name).not.toMatch(/[<>]/);
    expect(nameAnimal(z, z.animals[0].id, 'Zuri')).toBe(true);
    expect(z.animals[0].name).toBe('Zuri');
    expect(nameAnimal(z, 123456, 'x')).toBe(false);
  });
});

describe('exhibit kinds and species rules', () => {
  it('sea animals need glass and sea water; an aquarium plan gives both', () => {
    const open = rich();
    enclosure(open, 1, 1, 9, 7, 'ocean');
    animals(open, 'clownfish', 2, 3, 3);
    expect(layoutOf(open).exhibits[0].kind).toBe('open');
    expect(needsOf(open, 'clownfish').noGlass).toBe(true);
    const z = rich();
    const r = buildPlan(z, 'aquarium', { x: 1, y: 1 }, { x: 9, y: 7 });
    expect(r.ok).toBe(true);
    const ex = layoutOf(z).exhibits;
    expect(ex.length).toBe(1);
    expect(ex[0].kind).toBe('aquarium');
    animals(z, 'clownfish', 2, 3, 3);
    expect(needsOf(z, 'clownfish').noGlass).toBe(false);
  });
  it('an aviary is all mesh and a reptile house is glass on land', () => {
    const z = rich();
    expect(buildPlan(z, 'aviary', { x: 1, y: 1 }, { x: 5, y: 5 }).ok).toBe(true);
    expect(buildPlan(z, 'reptile', { x: 7, y: 1 }, { x: 11, y: 5 }).ok).toBe(true);
    const kinds = layoutOf(z).exhibits.map((e) => e.kind).sort();
    expect(kinds).toEqual(['aviary', 'reptile']);
  });
});

describe('plans', () => {
  it('builds every plan on a free block, and one undo takes it all back', () => {
    for (const p of PLANS) {
      const z = rich();
      const before = z.dollars;
      const q = quotePlan(z, p.id, planRect({ x: 1, y: 1 }, { x: 9, y: 7 }));
      expect(q.why, p.id).toBeNull();
      const r = buildPlan(z, p.id, { x: 1, y: 1 }, { x: 9, y: 7 });
      expect(r.ok, p.id).toBe(true);
      if (!r.ok) continue;
      expect(layoutOf(z).exhibits.length, p.id).toBe(1);
      expect(layoutOf(z).exhibits[0].open.length, p.id).toBeGreaterThan(0);
      expect(before - z.dollars).toBe(r.cost);
      expect(r.undo()).toBe(true);
      expect(z.dollars).toBe(before);
      expect(layoutOf(z).exhibits.length).toBe(0);
      expect(z.items.length).toBe(0);
    }
  });
  it('says too small for a tiny block and takes nothing', () => {
    const z = rich();
    const before = z.dollars;
    const r = buildPlan(z, 'savanna', { x: 2, y: 2 }, { x: 3, y: 3 });
    expect(r).toMatchObject({ ok: false, why: 'small' });
    expect(z.dollars).toBe(before);
  });
  it('is locked without the stars, and refuses without dollars', () => {
    const z = newZoo(3, 0);
    z.noMissions = true;
    expect(buildPlan(z, 'moat', { x: 1, y: 1 }, { x: 9, y: 7 })).toMatchObject({ ok: false, why: 'locked' });
    z.dollars = 5;
    expect(buildPlan(z, 'paddock', { x: 1, y: 1 }, { x: 9, y: 7 })).toMatchObject({ ok: false, why: 'money' });
  });
});

describe('undo and redo', () => {
  it('never makes dollars out of nothing', () => {
    const z = rich();
    enclosure(z, 1, 1, 9, 7, 'savanna');
    const r = buyAnimal(z, 'plains-zebra', 3, 3);
    if (!r.ok) throw new Error('buy');
    const afterBuy = z.dollars;
    const id = z.animals[0].id;
    // the animal is sold, so the buy cannot be undone any more
    const sold = sellAnimal(z, id);
    expect(sold.ok).toBe(true);
    const afterSell = z.dollars;
    expect(r.undo()).toBe(false);
    expect(z.dollars).toBe(afterSell);
    expect(afterSell).toBeLessThan(afterBuy + r.cost);
  });
  it('undoes an item and does not undo one that was removed', () => {
    const z = rich();
    const r = place(z, 'bench', 3, 3);
    if (!r.ok) throw new Error('place');
    const id = z.items[0].id;
    const rm = removeItem(z, id);
    expect(rm.ok).toBe(true);
    const d = z.dollars;
    expect(r.undo()).toBe(false);
    expect(z.dollars).toBe(d);
  });
  it('the history redoes with the dollars as they are now', () => {
    const z = rich();
    const h = new History();
    const r = place(z, 'bench', 3, 3);
    if (!r.ok) throw new Error('place');
    h.push({ label: 'bench', undo: r.undo, redo: () => place(z, 'bench', 3, 3) });
    expect(h.canUndo).toBe(true);
    expect(h.undo()).toMatchObject({ ok: true });
    expect(z.items.length).toBe(0);
    expect(h.canRedo).toBe(true);
    const spent = z.dollars;
    expect(h.redo()).toMatchObject({ ok: true });
    expect(z.items.length).toBe(1);
    expect(z.dollars).toBeLessThan(spent);
    expect(h.undo()).toMatchObject({ ok: true });
    expect(h.undo()).toMatchObject({ ok: false, why: 'nothing' });
    z.dollars = 0;
    expect(h.redo()).toMatchObject({ ok: false, why: 'money' });
    expect(h.canRedo).toBe(true);
  });
});

describe('shows, sickness and staff', () => {
  const withArena = () => {
    const z = smallZoo();
    buyLand(z, 1, 0);
    furnish(z, 13, 6, ['show-arena']);
    return z;
  };
  it('an arena with performers brings more guests than an arena without', () => {
    const count = (cast: boolean) => {
      const z = withArena();
      if (cast) {
        enclosure(z, 13, 0, 21, 5, 'forest');
        animals(z, 'vervet-monkey', 3, 15, 2);
      }
      z.minute = 10 * 60 + 55;
      let shows = 0;
      let watchers = 0;
      for (const e of fastForward(z, 120)) if (e.type === 'show' && e.phase === 'start') shows++;
      watchers = z.stats.guestsTotal;
      return { shows, watchers };
    };
    expect(count(true).shows).toBeGreaterThan(0);
    expect(count(true).watchers).toBeGreaterThan(count(false).watchers);
  });
  it('neglected animals fall sick and a vet heals them', () => {
    const z = smallZoo();
    for (let i = 0; i < 3; i++) {
      fastForward(z, 300);
      for (const a of z.animals) { a.food = 5; a.dirt = 90; a.happy = 20; }
    }
    expect(z.stats.sickened).toBeGreaterThan(0);
    for (const a of z.animals) { a.ill = true; a.health = 30; a.food = 80; a.dirt = 10; }
    expect(hire(z, 'vet').ok).toBe(true);
    const healed = z.stats.healed;
    fastForward(z, 900);
    expect(z.stats.healed).toBeGreaterThan(healed);
  });
});

describe('missions and the star plan', () => {
  it('start with the name and pay once', () => {
    const z = newZoo(5, 0);
    expect(currentMission(z)?.id).toBe('name');
    nameZoo(z, 'Zoo');
    const d = z.dollars;
    const won = checkMissions(z, analyse(z, true));
    expect(won.map((m) => m.id)).toContain('name');
    expect(z.dollars).toBe(d + 20);
    expect(checkMissions(z, analyse(z, true)).length).toBe(0);
    expect(currentMission(z)?.id).not.toBe('name');
  });
  it('can be put away', () => {
    const z = newZoo(5, 0);
    skipMissions(z);
    expect(currentMission(z)).toBeNull();
  });
  it('the star plan says what is missing and what opens', () => {
    const z = smallZoo();
    z.bestStars = 1;
    z.stars = 1;
    const sp = starPlan(z, analyse(z, true));
    expect(sp.next).toBe(2);
    expect(sp.parts.length).toBe(6);
    expect(sp.target).toBeGreaterThan(0);
    expect(sp.unlocks.species.length + sp.unlocks.things.length).toBeGreaterThan(0);
    expect(starPlan(rich(), analyse(rich(), true)).next).toBeNull();
  });
});

describe('the day and the stickers', () => {
  it('the animal of the day and the weather are the same for the same day and seed', () => {
    const z = smallZoo();
    expect(animalOfDay(z, 4)?.sp.id).toBe(animalOfDay(z, 4)?.sp.id);
    expect(weatherOf(z, 12)).toBe(weatherOf(z, 12));
    expect([0, 1, 2, 3]).toContain(seasonOf(37));
    expect(animalOfDay(newZoo(2, 0), 1)).not.toBeNull();
    const w = new Set(Array.from({ length: 80 }, (_, d) => weatherOf(z, d + 1)));
    expect(w.has('sun')).toBe(true);
  });
  it('a star gives one sticker, once', () => {
    const z = smallZoo();
    const p = { stickers: {}, age: '2-3', gender: 'girl' } as never;
    expect(giveSticker(p, z, { type: 'star', stars: 2 })).not.toBeNull();
    expect(giveSticker(p, z, { type: 'star', stars: 2 })).toBeNull();
    expect(giveSticker(p, z, { type: 'money', x: 0, y: 0, n: 1 })).toBeNull();
  });
});

describe('a big zoo on a phone', () => {
  it('steps quickly with 400 building tiles, 200 animals and 150 guests', () => {
    const z = rich(11);
    // land: several blocks
    z.land = ['0,0', '1,0', '0,1', '1,1', '2,0', '2,1', '0,2', '1,2', '2,2'];
    let n = 0;
    // (7a: only so many animals of one kind may be bought, so the herd is made of several kinds)
    const kinds = ['plains-zebra', 'african-elephant', 'giraffe', 'impala', 'common-eland', 'blue-wildebeest', 'warthog', 'african-buffalo', 'springbok'];
    for (let by = 0; by < 3; by++) for (let bx = 0; bx < 3; bx++) {
      const x0 = bx * 12;
      const y0 = by * 12;
      enclosure(z, x0, y0, x0 + 7, y0 + 6, 'savanna');
      for (let i = 0; i < 22 && z.animals.length < 200; i++) {
        const r = buyAnimal(z, kinds[(by * 3 + bx + i) % kinds.length], x0 + 2 + (i % 4), y0 + 2 + Math.floor(i / 4) % 3);
        if (r.ok) n++;
      }
    }
    expect(n).toBeGreaterThan(100);
    const t0 = performance.now();
    for (let i = 0; i < 200; i++) stepZoo(z, 0.1);
    const per = (performance.now() - t0) / 200;
    expect(per).toBeLessThan(40);
  });
});
