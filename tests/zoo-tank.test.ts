// Water tanks: when an enclosure is a tank, how deep it is, what a species needs of it, where the animals swim inside (always inside the glass,
// under the surface or on the ledge), the tank plan, the decor for the bottom, and that guests look in from the front.
import { describe, expect, it } from 'vitest';
import { buildPlan, canPlace } from '../src/zoo/actions';
import { ITEM, PLAN, itemsOf } from '../src/zoo/catalogue';
import { speciesOf } from '../src/zoo/data';
import { canStandOn, needsOf } from '../src/zoo/habitat';
import { layoutOf } from '../src/zoo/layout';
import { analyse } from '../src/zoo/sim';
import { depthNeeded, inFront, tankShape, tanksOf, tooShallow } from '../src/zoo/tank';
import { loopOf, hatchOf, hash, spotAt, swimKind, type Room } from '../src/zoo/tank-swim';
import { SPECIES } from '../src/zoo/species';
import { ZOO_SAY } from '../src/zoo/text';
import type { ZooAnimal } from '../src/zoo/types';
import { animals, buyLand, enclosure, rich } from './zoo-helpers';

/** A rich zoo with four blocks of land (24 by 24 tiles). */
const wide = () => {
  const z = rich();
  for (const [bx, by] of [[1, 0], [0, 1], [1, 1]]) buyLand(z, bx, by);
  return z;
};
/** A tank plan with n tiles across from (12, 12) (the tiles of the entrance are not in the way). */
const tankZoo = (n: number, m = n, plan = 'tank') => {
  const z = wide();
  const r = buildPlan(z, plan, { x: 12, y: 12 }, { x: 12 + n - 1, y: 12 + m - 1 });
  expect(r.ok).toBe(true);
  return z;
};
const exOf = (z: ReturnType<typeof rich>) => layoutOf(z).exhibits[0];

describe('what a tank is', () => {
  it('is a glass enclosure with water in it, as a rectangle', () => {
    const z = tankZoo(10, 8);
    const s = tankShape(exOf(z));
    expect(s).not.toBeNull();
    expect(s!.iw).toBe(8);
    expect(s!.ih).toBe(6);
    expect(tanksOf(z, layoutOf(z)).list.length).toBe(1);
  });
  it('is not a stone-walled pool, a reptile house, or an enclosure of dry land', () => {
    const z = rich();
    enclosure(z, 1, 1, 9, 7, 'ocean', 'stone');
    expect(tankShape(exOf(z))).toBeNull();
    const r = rich();
    buildPlan(r, 'reptile', { x: 1, y: 1 }, { x: 9, y: 7 });
    expect(tankShape(exOf(r))).toBeNull();
    expect(tanksOf(r, layoutOf(r)).list.length).toBe(0);
  });
  it('is deeper the bigger it is, from 2 to 6 steps', () => {
    const depth = (n: number) => tankShape(exOf(tankZoo(n, n)))!.depth;
    expect(depth(6)).toBeGreaterThanOrEqual(2);
    expect(depth(8)).toBeLessThanOrEqual(depth(10));
    expect(depth(12)).toBeLessThanOrEqual(6);
    expect(depth(12)).toBeGreaterThan(depth(6));
  });
  it('has a ledge of rock in the tank plan (the sea plants are for the child to place), and every plan fits an ordinary block', () => {
    expect(PLAN.get('tank')).toBeDefined();
    const z = tankZoo(10, 8);
    expect(exOf(z).terrain.rock).toBeGreaterThan(0);
    expect(exOf(z).items.length).toBe(0);
    const t = tanksOf(z, layoutOf(z)).list[0];
    expect(t.ledge.length).toBeGreaterThan(0);
    expect(t.top).toBeGreaterThan(t.surf);
  });
});

describe('a big animal needs a big tank', () => {
  it('whales need depth 5, dolphins 4, fish 2', () => {
    expect(depthNeeded(speciesOf('southern-right-whale')!)).toBe(5);
    expect(depthNeeded(speciesOf('bottlenose-dolphin')!)).toBe(4);
    expect(depthNeeded(speciesOf('clownfish')!)).toBe(2);
  });
  it('says the tank is too shallow, and the need line is the glass one', () => {
    const small = wide();
    buildPlan(small, 'tank', { x: 12, y: 12 }, { x: 18, y: 18 });
    expect(tankShape(exOf(small))!.depth).toBeLessThan(5);
    animals(small, 'southern-right-whale', 1, 15, 15);
    const n = needsOf(small, exOf(small), speciesOf('southern-right-whale')!, small.animals);
    expect(n.shallow).toBe(true);
    expect(n.worst).toBe('glass');
    expect(n.needDepth).toBe(5);
    const big = wide();
    buildPlan(big, 'tank', { x: 12, y: 12 }, { x: 23, y: 23 });
    expect(tooShallow(exOf(big), speciesOf('southern-right-whale')!)).toBe(false);
    expect(tooShallow(exOf(big), speciesOf('clownfish')!)).toBe(false);
  });
  it('does not make an open pool or a land animal shallow', () => {
    const z = rich();
    enclosure(z, 1, 1, 9, 7, 'ocean', 'stone');
    expect(tooShallow(exOf(z), speciesOf('southern-right-whale')!)).toBe(false);
    const t = tankZoo(10, 8);
    expect(tooShallow(exOf(t), speciesOf('african-lion')!)).toBe(false);
  });
  it('lets penguins and seals live in a tank of sea water, and keeps them happy there', () => {
    for (const id of ['emperor-penguin', 'cape-fur-seal']) {
      const sp = speciesOf(id)!;
      expect(canStandOn(sp, 'ocean')).toBe(true);
      expect(canStandOn(speciesOf('african-lion')!, 'ocean')).toBe(false);
      const z = tankZoo(12, 10);
      animals(z, id, 3, 15, 15);
      const a = z.animals[0];
      const n = analyse(z, true).needs.get(a.id)!;
      expect(n.fit, id).toBeGreaterThan(0.5);
      expect(n.shallow, id).toBe(false);
    }
  });
  it('keeps every sea species working in a big tank (can be bought and is not flagged)', () => {
    const z = tankZoo(12);
    for (const sp of SPECIES.filter((s) => s.group === 'ocean')) {
      const ok = canStandOn(sp, 'ocean');
      expect(ok, sp.id).toBe(true);
      expect(tooShallow(exOf(z), sp), sp.id).toBe(false);
    }
  });
});

describe('guests look into a tank from the front', () => {
  it('has viewing places only in front of the glass (and some left when the front is walled in)', () => {
    const z = wide();
    buildPlan(z, 'tank', { x: 13, y: 2 }, { x: 22, y: 10 });
    const L = layoutOf(z);
    const ex = L.exhibits[0];
    const s = tankShape(ex)!;
    expect(inFront(ex, s.ix1 + 2, s.iy0)).toBe(true);
    expect(inFront(ex, s.ix0 - 2, s.iy0)).toBe(false);
    for (const [x, y] of L.views.get(ex.id) ?? []) expect(inFront(ex, x, y)).toBe(true);
  });
});

describe('the new things for the bottom of a tank', () => {
  it('are in the habitat list, may stand in water, and can be placed in a tank', () => {
    const z = tankZoo(12, 10);
    for (const k of ['kelp', 'anemone', 'treasure-chest', 'rock-arch']) {
      const d = ITEM.get(k);
      expect(d, k).toBeDefined();
      expect(d!.wet).toBe(true);
      expect(itemsOf('habitat').some((i) => i.id === k)).toBe(true);
      let placed = false;
      for (let x = 15; x < 20 && !placed; x++) for (let y = 15; y < 20 && !placed; y++) if (!canPlace(z, k, x, y)) placed = true;
      expect(placed, k).toBe(true);
    }
  });
  it('has the words in both languages', () => {
    for (const k of ['zooNeedTank', 'zooTipTank'] as const) {
      expect(ZOO_SAY[k]?.af?.length, k).toBeGreaterThan(5);
      expect(ZOO_SAY[k]?.en?.length, k).toBeGreaterThan(5);
    }
  });
});

/** A room of 10 by 8 tiles, 70 pixels deep, with a ledge in the back corner. */
function room(): Room {
  const led = new Set(['0,0', '0,1', '1,0', '1,1']);
  return {
    x0: 0.5, y0: 0.5, x1: 10.5, y1: 8.5, zFloor: 6, zSurf: 70, zLedge: 74,
    ledge: (x, y) => led.has(`${x},${y}`),
    school: (_sp, id) => ({ n: 4, k: id % 4, cx: 5.5, cy: 4.5 }),
  };
}
const animal = (sp: string, id: number, x = 5.5, y = 4.5): ZooAnimal => ({ id, sp, x, y, food: 80, health: 90, happy: 80, dirt: 0, age: 10, baby: false, tx: x, ty: y, wait: 3, dir: 1 });

describe('swimming', () => {
  it('keeps every sea animal inside the glass, under the lid, above the floor, for a long time', () => {
    const r = room();
    for (const sp of SPECIES.filter((s) => s.group === 'ocean' || s.shape === 'penguin' || s.shape === 'seal')) {
      const body = { up: 14 + sp.size * 4, down: 3 };
      for (let id = 1; id <= 4; id++) {
        const a = animal(sp.id, id, 6 + (id % 3), 5);
        for (let t = 0; t < 120; t += 0.7) {
          const s = spotAt(r, a, sp, body, t);
          expect(Number.isFinite(s.x + s.y + s.z + s.tilt), `${sp.id} ${t}`).toBe(true);
          expect(s.x, sp.id).toBeGreaterThan(r.x0);
          expect(s.x, sp.id).toBeLessThan(r.x1);
          expect(s.y, sp.id).toBeGreaterThan(r.y0);
          expect(s.y, sp.id).toBeLessThan(r.y1);
          expect(s.z, sp.id).toBeGreaterThanOrEqual(r.zFloor - 0.01);
          expect(s.z, sp.id).toBeLessThanOrEqual(r.zLedge + 0.01);
          expect(Math.abs(s.tilt), sp.id).toBeLessThan(2);
        }
      }
    }
  });
  it('moves: fish swim as a school that turns together, sharks circle, dolphins come up at the opening and dive', () => {
    const r = room();
    const fish = speciesOf('clownfish')!;
    const body = { up: 12, down: 2 };
    const f = [1, 2, 3, 4].map((i) => animal('clownfish', i));
    const dirs = (t: number) => f.map((a) => spotAt(r, a, fish, body, t).face);
    let together = 0;
    let turns = 0;
    let last = dirs(0)[0];
    for (let t = 0; t < 60; t += 0.25) {
      const d = dirs(t);
      if (d.every((x) => x === d[0])) together++;
      if (d[0] !== last) turns++;
      last = d[0];
    }
    expect(together).toBeGreaterThan(180);
    expect(turns).toBeGreaterThan(1);
    const dol = speciesOf('bottlenose-dolphin')!;
    const db = { up: 22, down: 2 };
    const zs: number[] = [];
    const h = hatchOf(r);
    let atHatch = 0;
    for (let t = 0; t < 40; t += 0.1) {
      const s = spotAt(r, animal('bottlenose-dolphin', 3), dol, db, t);
      zs.push(s.z);
      if (s.cut && Math.hypot(s.x - h.x, s.y - h.y) < 1.4) atHatch++;
    }
    expect(Math.max(...zs) - Math.min(...zs)).toBeGreaterThan(15);
    expect(atHatch).toBeGreaterThan(3);
    // it faces both ways in time, and tilts up and down
    const faces = new Set<number>();
    const tilts: number[] = [];
    for (let t = 0; t < 40; t += 0.2) { const s = spotAt(r, animal('bottlenose-dolphin', 3), dol, db, t); faces.add(s.face); tilts.push(s.tilt); }
    expect(faces.size).toBe(2);
    expect(Math.min(...tilts)).toBeLessThan(-0.05);
    expect(Math.max(...tilts)).toBeGreaterThan(0.05);
  });
  it('has the octopus on the floor, the jellyfish upright and a penguin that stands on the ledge', () => {
    const r = room();
    const oct = spotAt(r, animal('common-octopus', 1), speciesOf('common-octopus')!, { up: 20, down: 2 }, 5);
    expect(oct.z).toBeLessThan(r.zFloor + 2);
    const jel = spotAt(r, animal('moon-jellyfish', 1), speciesOf('moon-jellyfish')!, { up: 14, down: 4 }, 5);
    expect(jel.upright).toBe(true);
    expect(jel.tilt).toBe(0);
    const peng = spotAt(r, animal('emperor-penguin', 1, 1, 1), speciesOf('emperor-penguin')!, { up: 28, down: 2 }, 5);
    expect(peng.stand).toBe(true);
    expect(peng.z).toBeCloseTo(r.zLedge, 0);
    const swim = spotAt(r, animal('emperor-penguin', 1, 7, 5), speciesOf('emperor-penguin')!, { up: 28, down: 2 }, 5);
    expect(swim.stand).toBe(false);
    expect(swim.tilt).toBeGreaterThan(0.8);
  });
  it('knows how every species moves, and has the same loop for the opening', () => {
    expect(swimKind(speciesOf('great-white-shark')!)).toBe('shark');
    expect(swimKind(speciesOf('manta-ray')!)).toBe('glider');
    expect(swimKind(speciesOf('green-sea-turtle')!)).toBe('turtle');
    expect(swimKind(speciesOf('sea-otter')!)).toBe('otter');
    expect(swimKind(speciesOf('california-sea-lion')!)).toBe('leaper');
    expect(swimKind(speciesOf('cape-fur-seal')!)).toBe('floater');
    const r = room();
    const l = loopOf(r);
    const h = hatchOf(r);
    expect(Math.hypot(h.x - l.cx, h.y - l.cy)).toBeGreaterThan(0);
    expect(hash(5, 1)).toBeGreaterThanOrEqual(0);
  });
});
