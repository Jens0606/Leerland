// The land, the pens and the people of "My Farm" (rules only).
import { describe, expect, it } from 'vitest';
import { KIND, KINDS, MATS, WORKER_TYPES, workerPrice } from '../src/farm/catalogue';
import { NODE_HITS, hit, key, nodeAt, plotOrigin, strength, wildKind, REGROW_MS } from '../src/farm/land';
import {
  moveGroup, wholePen, addMat, buildPen, canHire, canStore, craft, fits, hire, newFarm, placeNew, plant, storeRoom, store, thirst, move, penCost, type Farm,
} from '../src/farm/logic';
import { timing } from '../src/farm/logic';

// these tests are about the rules: plants grow at once (the timers have their own tests)
timing.scale = 0;
import { animalFits, fenceCost, homeless, penAt, pensOf, planRing, ring } from '../src/farm/pens';
import { AWAY_MAX, catchUp, chooseTask, newRun, stepWorker, wander, walkTo, walkable } from '../src/farm/workers';

const NOW = 1_000_000;

/** A tree close to the home plot: the first one found, going outwards. */
function treeNear(farm: Farm): { x: number; y: number } {
  for (let r = 8; r < 30; r++) {
    for (let x = -r; x <= 8 + r; x++) for (const y of [-r, 8 + r - 1]) if (wildKind(farm.seed, x, y) === 'tree') return { x, y };
  }
  throw new Error('no tree');
}

describe('the wild land', () => {
  it('is the same every time for the same farm, and different for another farm', () => {
    const a = newFarm(11);
    const b = newFarm(11);
    const c = newFarm(12);
    let same = 0;
    let differ = 0;
    for (let x = -40; x < 40; x++) for (let y = -40; y < 40; y++) {
      expect(nodeAt(a, x, y, NOW)).toBe(nodeAt(b, x, y, NOW));
      if (nodeAt(a, x, y, NOW) === nodeAt(c, x, y, NOW)) same++; else differ++;
    }
    expect(differ).toBeGreaterThan(300);
    expect(same).toBeGreaterThan(differ);
  });
  it('leaves the home plot clear and has trees, rocks and clay everywhere else', () => {
    const farm = newFarm(3);
    const o = plotOrigin('0,0');
    for (let x = o.x; x < o.x + 8; x++) for (let y = o.y; y < o.y + 8; y++) expect(nodeAt(farm, x, y, NOW)).toBeNull();
    const seen = { tree: 0, rock: 0, clay: 0 };
    for (let x = 8; x < 108; x++) for (let y = 8; y < 108; y++) { const k = nodeAt(farm, x, y, NOW); if (k) seen[k]++; }
    expect(seen.tree).toBeGreaterThan(600);
    expect(seen.rock).toBeGreaterThan(150);
    expect(seen.clay).toBeGreaterThan(100);
  });
  it('falls after a few strokes, gives what was promised once, and never needs the land to be bought', () => {
    const farm = newFarm(3);
    const t = treeNear(farm);
    expect(strength(farm, t.x, t.y, 'tree')).toBe(1);
    for (let i = 1; i < NODE_HITS.tree; i++) {
      expect(hit(farm, t.x, t.y, NOW, 4)).toBeNull();
      expect(nodeAt(farm, t.x, t.y, NOW)).toBe('tree');
    }
    expect(strength(farm, t.x, t.y, 'tree')).toBeLessThan(0.5);
    expect(hit(farm, t.x, t.y, NOW, 4)).toEqual({ kind: 'tree', gives: 4 });
    expect(nodeAt(farm, t.x, t.y, NOW)).toBeNull();
    expect(hit(farm, t.x, t.y, NOW, 4)).toBeNull();
  });
  it('grows back outside the farm after a while, but stays gone on land that has been bought', () => {
    const farm = newFarm(3);
    const t = treeNear(farm);
    for (let i = 0; i < NODE_HITS.tree; i++) hit(farm, t.x, t.y, NOW, 4);
    expect(nodeAt(farm, t.x, t.y, NOW + REGROW_MS - 1)).toBeNull();
    expect(nodeAt(farm, t.x, t.y, NOW + REGROW_MS)).toBe('tree');
    farm.plots.push(`${Math.floor(t.x / 8)},${Math.floor(t.y / 8)}`);
    expect(nodeAt(farm, t.x, t.y, NOW + 100 * REGROW_MS)).toBeNull();
  });
  it('stops things from being put where a tree still stands', () => {
    const farm = newFarm(3);
    const t = treeNear(farm);
    farm.plots.push(`${Math.floor(t.x / 8)},${Math.floor(t.y / 8)}`);
    expect(fits(farm, KINDS.find((k) => k.id === 'tulip')!, t.x, t.y)).toBe(false);
    for (let i = 0; i < NODE_HITS.tree; i++) hit(farm, t.x, t.y, Date.now(), 4);
    expect(fits(farm, KINDS.find((k) => k.id === 'tulip')!, t.x, t.y)).toBe(true);
  });
});

describe('pens', () => {
  it('are made by fence that closes a piece of ground in; the first one is there from the start', () => {
    const farm = newFarm(1);
    const pens = pensOf(farm, NOW);
    expect(pens.length).toBe(1);
    expect(pens[0].tiles.length).toBe(6);
    expect(pens[0].capacity).toBe(3); // 6 free tiles, two for each little animal
    expect(pens[0].used).toBe(1);
    expect(homeless(farm, NOW)).toEqual([]);
  });
  it('are not pens while there is a gap in the fence', () => {
    const farm = newFarm(1);
    const piece = farm.items.find((i) => i.kind === 'fence' && i.x === 5 && i.y === 5)!;
    farm.items = farm.items.filter((i) => i !== piece);
    expect(pensOf(farm, NOW)).toEqual([]);
    expect(homeless(farm, NOW).length).toBe(1);
  });
  it('keep the fence in place while animals live in it, and let it go when they have gone', () => {
    const farm = newFarm(1);
    const piece = farm.items.find((i) => i.kind === 'fence' && i.x === 5 && i.y === 5)!;
    expect(canStore(piece, farm)).toBe(false);
    expect(store(farm, piece.id)).toBe(false);
    expect(move(farm, piece.id, 6, 6)).toBe(false);
    const hen = farm.items.find((i) => i.kind === 'chicken')!;
    store(farm, hen.id);
    expect(store(farm, piece.id)).toBe(true);
  });
  it('take only as many animals as they have room for, big ones more than small ones', () => {
    const farm = newFarm(1);
    farm.xp = 10 ** 6;
    farm.mats = { wood: 99, plank: 99 };
    const chicken = KINDS.find((k) => k.id === 'chicken')!;
    const cow = KINDS.find((k) => k.id === 'cow')!;
    const sheep = KINDS.find((k) => k.id === 'sheep')!;
    expect(fits(farm, cow, 2, 5)).toBe(false); // room for 3: the hen takes 1, a cow 3
    expect(fits(farm, sheep, 2, 5)).toBe(true);
    expect(placeNew(farm, sheep, 2, 5)).not.toBeNull();
    expect(fits(farm, chicken, 4, 5)).toBe(false); // full
    expect(fits(farm, chicken, 6, 6)).toBe(false); // outside every pen
  });
  it('let pets and bees live anywhere on the farm', () => {
    const farm = newFarm(1);
    farm.mats = { wood: 99, plank: 99 };
    for (const id of ['dog', 'cat', 'bees']) expect(fits(farm, KINDS.find((k) => k.id === id)!, 6, 6), id).toBe(true);
  });
  it('are drawn as a ring with a gate at the front, and cost stars and wood', () => {
    const r = ring(0, 0, 4, 3);
    expect(r.length).toBe(14);
    expect(r.filter((p) => p.gate).length).toBe(1);
    expect(r.find((p) => p.gate)).toEqual({ x: 2, y: 3, gate: true });
    expect(ring(0, 0, 1, 5)).toEqual([]);
    expect(fenceCost(14, 1)).toEqual({ stars: 4, wood: 15 });
    expect(fenceCost(0, 0)).toEqual({ stars: 0, wood: 0 });
  });
  it('can be built on bare land that is the farm\'s own, and not on top of things or outside it', () => {
    const farm = newFarm(1);
    farm.mats = { wood: 99 };
    expect(planRing(farm, 1, 1, 4, 4, NOW).ok).toBe(false); // the tent
    expect(planRing(farm, 6, 0, 9, 3, NOW).ok).toBe(false); // sticks out of the land
    const plan = planRing(farm, 6, 0, 7, 5, NOW);
    expect(plan.ok).toBe(false);
    expect(planRing(farm, 0, 1, 7, 1, NOW).why).toBe('small');
    expect(planRing(farm, 5, 0, 7, 3, NOW).ok).toBe(true); // bare ground next to the field at (4,1)
  });
  it('are built and paid for in wood, and then really hold animals', () => {
    const farm = newFarm(1);
    farm.xp = 10 ** 6;
    farm.mats = { wood: 99 };
    farm.plots.push('1,0');
    const o = plotOrigin('1,0');
    for (let x = o.x; x < o.x + 8; x++) for (let y = o.y; y < o.y + 8; y++) farm.cleared[key(x, y)] = 0; // the wild things were cleared
    const plan = planRing(farm, o.x, o.y, o.x + 3, o.y + 3, Date.now());
    expect(plan.ok).toBe(true);
    const cost = penCost(farm, plan.pieces, 100);
    expect(cost).toMatchObject({ stars: 3, wood: 13, check: 'ok' });
    expect(penCost(farm, plan.pieces, 0).check).toBe('stars');
    farm.mats.wood = 2;
    expect(penCost(farm, plan.pieces, 100).check).toBe('mats');
    expect(buildPen(farm, plan.pieces)).toBe(false);
    farm.mats.wood = 99;
    expect(buildPen(farm, plan.pieces)).toBe(true);
    expect(farm.mats.wood).toBe(99 - 13);
    const pens = pensOf(farm, Date.now());
    expect(pens.length).toBe(2);
    const pen = penAt(pens, o.x + 1, o.y + 1)!;
    expect(pen.tiles.length).toBe(4);
    expect(pen.capacity).toBe(2);
    const hen = { id: 999, kind: 'chicken', x: o.x + 1, y: o.y + 1 };
    expect(animalFits(farm, hen, o.x + 1, o.y + 1, Date.now())).toBe(true);
    // an animal can be moved from its pen into another closed pen
    const own = farm.items.find((i) => i.kind === 'chicken')!;
    expect(move(farm, own.id, o.x + 1, o.y + 1)).toBe(true);
    expect(own.x).toBe(o.x + 1);
    // and from there inside the same pen
    expect(move(farm, own.id, o.x + 2, o.y + 2)).toBe(true);
  });
  it('move as a whole, with the animals inside, when picked up together', () => {
    const farm = newFarm(1);
    farm.xp = 10 ** 6;
    farm.mats = { wood: 99 };
    farm.plots.push('1,0');
    const o = plotOrigin('1,0');
    for (let x = o.x; x < o.x + 8; x++) for (let y = o.y; y < o.y + 8; y++) farm.cleared[key(x, y)] = 0;
    expect(buildPen(farm, planRing(farm, o.x, o.y, o.x + 3, o.y + 3, Date.now()).pieces)).toBe(true);
    const hen = placeNew(farm, KIND.get('chicken')!, o.x + 1, o.y + 1)!;
    expect(hen).toBeTruthy();
    const group = wholePen(farm, hen.id);
    expect(group).toContain(hen.id);
    expect(group.length).toBe(13); // twelve pieces of fence, and the hen
    // a piece of fence alone cannot go while a hen is inside; the whole pen can
    const piece = farm.items.find((i) => i.kind === 'fence')!;
    expect(moveGroup(farm, [piece.id], 0, 4, true)).toBe(false);
    expect(moveGroup(farm, group, 0, 3, true)).toBe(true);
    expect(moveGroup(farm, group, 0, 3)).toBe(true);
    expect(hen.y).toBe(o.y + 4);
    expect(pensOf(farm, Date.now()).some((p) => p.animals.includes(hen.id))).toBe(true);
    // off the land it cannot go
    expect(moveGroup(farm, group, 0, 50, true)).toBe(false);
    // dropped onto something else it cannot go
    const tent = farm.items.find((i) => i.kind === 'tent')!;
    expect(moveGroup(farm, group, tent.x - o.x, tent.y - o.y, true)).toBe(false);
  });
  it('make animals wander inside, and never out through the fence', () => {
    const farm = newFarm(1);
    const hen = farm.items.find((i) => i.kind === 'chicken')!;
    let seed = 3;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const inside = new Set(pensOf(farm, NOW)[0].tiles);
    for (let i = 0; i < 300; i++) {
      const to = wander(farm, hen, NOW, rnd);
      if (to) { hen.x = to.x; hen.y = to.y; }
      expect(inside.has(key(hen.x, hen.y))).toBe(true);
    }
  });
});

describe('materials', () => {
  it('are kept only up to what the storerooms hold, and more room is built', () => {
    const farm = newFarm(1);
    expect(storeRoom(farm)).toBe(30);
    farm.mats = {};
    expect(addMat(farm, 'wood', 100)).toBe(30);
    expect(addMat(farm, 'wood', 1)).toBe(0);
    farm.items.push({ id: 900, kind: 'storehouse', x: 6, y: 6 });
    expect(storeRoom(farm)).toBe(70);
    expect(addMat(farm, 'wood', 100)).toBe(40);
    farm.items.push({ id: 901, kind: 'warehouse', x: 0, y: 0 });
    expect(storeRoom(farm)).toBe(170);
  });
  it('turn into planks and bricks in the workshops, two for one, and only there', () => {
    const farm = newFarm(1);
    farm.mats = { wood: 5, clay: 5 };
    expect(craft(farm, 'sawmill')).toBe(false);
    farm.items.push({ id: 900, kind: 'sawmill', x: 6, y: 6 }, { id: 901, kind: 'kiln', x: 6, y: 0 });
    expect(craft(farm, 'sawmill')).toBe(true);
    expect(farm.mats).toMatchObject({ wood: 3, plank: 1, clay: 5 });
    expect(craft(farm, 'kiln')).toBe(true);
    expect(craft(farm, 'kiln')).toBe(true);
    expect(craft(farm, 'kiln')).toBe(false);
    expect(farm.mats).toMatchObject({ clay: 1, brick: 2 });
  });
  it('have a name in both languages and a picture', () => {
    for (const m of MATS) {
      expect(m.name.af.length).toBeGreaterThan(0);
      expect(m.name.en.length).toBeGreaterThan(0);
      expect(m.pic.length).toBeGreaterThan(0);
    }
  });
});

describe('workers', () => {
  it('cost more for every one that is hired, and need a level', () => {
    for (let n = 0; n < 40; n++) expect(workerPrice(n + 1)).toBeGreaterThan(workerPrice(n));
    const farm = newFarm(1);
    expect(canHire(farm, 'lumberjack', 100)).toBe('level');
    farm.xp = 10 ** 6;
    expect(canHire(farm, 'lumberjack', workerPrice(0) - 1)).toBe('stars');
    expect(canHire(farm, 'lumberjack', workerPrice(0))).toBe('ok');
    const w = hire(farm, 'lumberjack');
    expect(farm.workers).toEqual([w]);
    expect(canHire(farm, 'lumberjack', workerPrice(0))).toBe('stars');
    expect(WORKER_TYPES.length).toBe(4);
  });
  it('walk round fences and through gates, never over trees', () => {
    const farm = newFarm(1);
    expect(walkable(farm, 3, 7, NOW)).toBe(true); // the gate
    expect(walkable(farm, 2, 7, NOW)).toBe(false); // the fence
    expect(walkable(farm, 1, 1, NOW)).toBe(false); // the tent
    expect(walkable(farm, 4, 1, NOW)).toBe(true); // a field
    const path = walkTo(farm, { x: 3, y: 8 }, (x, y) => x === 3 && y === 5, NOW)!;
    expect(path.map((p) => key(p.x, p.y))).toEqual(['3,7', '3,6', '3,5']);
    const shut = walkTo(farm, { x: 0, y: 0 }, (x, y) => x === 2 && y === 5, NOW)!;
    expect(shut.some((p) => p.x === 3 && p.y === 7)).toBe(true);
  });
  it('a woodcutter walks to a tree, chops it a few strokes, and brings in wood', () => {
    const farm = newFarm(1);
    farm.mats = {};
    farm.xp = 10 ** 6;
    const w = hire(farm, 'lumberjack');
    const run = newRun();
    let swings = 0;
    let got = 0;
    let t = 0;
    for (; t < 600 && got === 0; t += 0.1) {
      for (const e of stepWorker(farm, w, run, 0.1, NOW)) {
        if (e.type === 'swing') swings++;
        if (e.type === 'mat') got += e.n;
      }
    }
    expect(got).toBe(4);
    expect(swings).toBe(NODE_HITS.tree);
    expect(farm.mats.wood).toBe(4);
    expect(farm.stats.gathered).toBe(4);
    expect(t).toBeLessThan(120);
  });
  it('a miner brings stone or clay, and stops when the storeroom is full', () => {
    const farm = newFarm(1);
    farm.xp = 10 ** 6;
    farm.mats = { stone: 30, clay: 30 };
    const w = hire(farm, 'miner');
    const run = newRun();
    for (let t = 0; t < 10; t += 0.1) stepWorker(farm, w, run, 0.1, NOW);
    expect(run.reason).toBe('full');
    expect(run.task).toBeUndefined();
    farm.mats = {};
    run.idle = 0;
    let got = 0;
    for (let t = 0; t < 900 && got < 8; t += 0.1) for (const e of stepWorker(farm, w, run, 0.1, NOW)) if (e.type === 'mat') { got += e.n; expect(['stone', 'clay']).toContain(e.mat); }
    expect(got).toBeGreaterThanOrEqual(8);
  });
  it('a herder goes in at the gate, feeds the hen, and later collects the egg', () => {
    const farm = newFarm(1);
    farm.xp = 10 ** 6;
    const w = hire(farm, 'herder');
    const hen = farm.items.find((i) => i.kind === 'chicken')!;
    const run = newRun();
    const done: string[] = [];
    for (let t = 0; t < 120 && !hen.ready; t += 0.1) for (const e of stepWorker(farm, w, run, 0.1, NOW)) done.push(e.type);
    expect(hen.ready).toBe(true);
    expect(done).toContain('fed');
    expect(farm.goods.corn).toBe(1);
    for (let t = 0; t < 120 && (farm.goods.egg ?? 0) === 0; t += 0.1) for (const e of stepWorker(farm, w, run, 0.1, NOW)) done.push(e.type);
    expect(farm.goods.egg).toBeGreaterThan(0);
    expect(hen.ready).toBe(false);
  });
  it('a gardener waters what grows and harvests what is ripe, as long as there is water', () => {
    const farm = newFarm(1);
    farm.xp = 10 ** 6;
    const field = farm.items.find((i) => i.kind === 'field')!;
    plant(farm, field.id, 'carrot');
    const w = hire(farm, 'gardener');
    const run = newRun();
    for (let t = 0; t < 200 && !(farm.goods.carrot > 0); t += 0.1) stepWorker(farm, w, run, 0.1, NOW);
    expect(farm.goods.carrot).toBe(2);
    expect(thirst(field)).toBe(-1);
    // with no water, it waits and says why
    plant(farm, field.id, 'carrot');
    farm.water = 0;
    run.idle = 0;
    for (let t = 0; t < 10; t += 0.1) stepWorker(farm, w, run, 0.1, NOW);
    expect(run.reason).toBe('dry');
  });
  it('chooses nothing when there is nothing to do', () => {
    const farm = newFarm(1);
    farm.xp = 10 ** 6;
    farm.goods = {};
    const w = hire(farm, 'herder');
    expect(chooseTask(farm, w, NOW)).toEqual({ reason: 'nothing' });
  });
});

describe('while the farm is closed', () => {
  it('woodcutters and miners go on working, but only for six hours, and only as far as there is room', () => {
    const farm = newFarm(2);
    farm.xp = 10 ** 6;
    farm.mats = {};
    expect(catchUp(farm, 3600, NOW)).toEqual({ wood: 0, stone: 0, clay: 0 });
    hire(farm, 'lumberjack');
    hire(farm, 'miner');
    // a beginner is slow: 600 s at a pace of 0.4 is 24 pieces of wood
    expect(catchUp(farm, 600, NOW).wood).toBe(24);
    farm.mats = {};
    for (const w of farm.workers) w.lvl = 4; // pace 1
    const away = catchUp(farm, 600, NOW);
    expect(away.wood).toBe(30); // 600 s at one unit every 10 s: 60, but the storeroom holds 30
    expect(away.stone + away.clay).toBeGreaterThan(0);
    expect(farm.mats.wood).toBe(30);
    farm.mats = {};
    const a = catchUp(farm, 30, NOW);
    expect(a.wood).toBe(3);
    farm.mats = {};
    const long = catchUp(farm, 100 * 3600, NOW);
    const six = (() => { farm.mats = {}; return catchUp(farm, AWAY_MAX, NOW); })();
    expect(long).toEqual(six);
  });
  it('does not make gardeners or herders work', () => {
    const farm = newFarm(2);
    farm.xp = 10 ** 6;
    hire(farm, 'gardener');
    hire(farm, 'herder');
    expect(catchUp(farm, 3600, NOW)).toEqual({ wood: 0, stone: 0, clay: 0 });
  });
});
