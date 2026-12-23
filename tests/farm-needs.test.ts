// What an animal needs (the checklist), the ready pen for a new animal, and moving things back (undo).
import { describe, expect, it } from 'vitest';
import { kind } from '../src/farm/catalogue';
import { brush } from '../src/farm/care';
import { feed, collect, move, moveGroup, newFarm, placeNew, timing, type Farm, type Placed } from '../src/farm/logic';
import { canMove, findPenSpot, innerFor, needsOf, penOf, penWithRoom, readyPenOffer, ringFree, sourceOf, tilesFor, whyNot, worstOf } from '../src/farm/needs';
import { fenceCost, pensOf, ring } from '../src/farm/pens';

timing.scale = 0;

function put(farm: Farm, kindId: string, x: number, y: number, more: Partial<Placed> = {}): Placed {
  const item: Placed = { id: farm.nextId++, kind: kindId, x, y, ...more };
  farm.items.push(item);
  return item;
}

/** A farm at this level (points are set straight). */
function atLevel(level: number): Farm {
  const f = newFarm(5);
  let xp = 0;
  for (let l = 1; l < level; l++) xp += 30 + 19 * (l - 1);
  f.xp = xp;
  return f;
}

/** The land of the home plot cleared of everything but the house: room for pens. */
function bare(level = 20): Farm {
  const f = atLevel(level);
  f.items = f.items.filter((i) => i.kind === 'tent');
  return f;
}

const by = (needs: ReturnType<typeof needsOf>, id: string) => needs.find((n) => n.id === id);

describe('the checklist of an animal', () => {
  it('is empty for a thing that is not an animal', () => {
    const f = newFarm(1);
    expect(needsOf(f, f.items.find((i) => i.kind === 'field')!, 0)).toEqual([]);
    expect(needsOf(f, f.items.find((i) => i.kind === 'tent')!, 0)).toEqual([]);
  });

  it('the new farm\'s hen: hungry with corn in the store (amber), safely in her pen, nothing to collect, not brushed yet', () => {
    const f = newFarm(1);
    const hen = f.items.find((i) => i.kind === 'chicken')!;
    const needs = needsOf(f, hen, 1000);
    expect(needs.map((n) => n.id)).toEqual(['food', 'home', 'room', 'collect', 'brush']);
    expect(by(needs, 'food')).toMatchObject({ state: 'soon', have: 2, fix: { type: 'feed' } });
    expect(by(needs, 'home')).toMatchObject({ state: 'ok', fix: { type: 'none' } });
    expect(by(needs, 'room')).toMatchObject({ state: 'ok', used: 1, cap: 3 });
    expect(by(needs, 'collect')).toMatchObject({ state: 'ok', fix: { type: 'none' } });
    expect(by(needs, 'brush')).toMatchObject({ state: 'soon', fix: { type: 'brush' } });
    expect(worstOf(needs)).toBe('soon');
  });

  it('the ticks follow the rules: fed is a tick, an egg waiting is "collect", brushing lasts a while', () => {
    const f = newFarm(1);
    const hen = f.items.find((i) => i.kind === 'chicken')!;
    expect(feed(f, hen.id, 1000).ok).toBe(true);
    let needs = needsOf(f, hen, 1000);
    expect(by(needs, 'food')!.state).toBe('ok');
    expect(by(needs, 'collect')).toMatchObject({ state: 'soon', fix: { type: 'collect' } });
    expect(collect(f, hen.id)).not.toBeNull();
    needs = needsOf(f, hen, 1000);
    expect(by(needs, 'collect')!.state).toBe('ok');
    expect(by(needs, 'food')!.state).toBe('soon');
    // (at the real speed: a brushing lasts ten minutes)
    timing.scale = 1;
    expect(brush(f, hen.id, 1, 1000)).toMatchObject({ ok: true, fresh: true });
    expect(by(needsOf(f, hen, 1000), 'brush')!.state).toBe('ok');
    expect(by(needsOf(f, hen, 1000 + 11 * 60_000), 'brush')!.state).toBe('soon');
    timing.scale = 0;
  });

  it('no food in the store is red, and the fix points at where the food comes from', () => {
    const f = newFarm(1);
    f.goods = {};
    const hen = f.items.find((i) => i.kind === 'chicken')!;
    expect(by(needsOf(f, hen, 0), 'food')).toMatchObject({ state: 'no', have: 0, fix: { type: 'grow', good: 'corn' } });
    expect(worstOf(needsOf(f, hen, 0))).toBe('no');
    expect(sourceOf('corn')).toMatchObject({ kind: 'crop', level: 1 });
    expect(sourceOf('apple')).toMatchObject({ kind: 'tree', level: 3 });
    expect(sourceOf('apple').by?.id).toBe('appletree');
    expect(sourceOf('milk')).toMatchObject({ kind: 'animal' });
    expect(sourceOf('milk').by?.id).toBe('cow');
  });

  it('a pet has food and brushing only; a treat fills it for a while', () => {
    const f = atLevel(10);
    f.goods = { egg: 1 };
    const dog = put(f, 'dog', 6, 2);
    let needs = needsOf(f, dog, 1000);
    expect(needs.map((n) => n.id)).toEqual(['food', 'brush']);
    expect(by(needs, 'food')!.state).toBe('soon');
    timing.scale = 1;
    const fed = feed(f, dog.id, 1000);
    expect(fed.ok && fed.pet).toBe(true);
    needs = needsOf(f, dog, 1000);
    expect(by(needs, 'food')!.state).toBe('ok');
    expect(by(needsOf(f, dog, 1000 + 60_000), 'food')!.state).toBe('no');
    timing.scale = 0;
  });

  it('bees are not brushed', () => {
    const f = atLevel(20);
    const bees = put(f, 'bees', 6, 2);
    expect(needsOf(f, bees, 0).map((n) => n.id)).toEqual(['food', 'collect']);
  });

  it('an animal outside a pen is homeless (red); with another pen that has room the fix is to move, else to build', () => {
    const f = atLevel(20);
    f.goods = {};
    const sheep = put(f, 'sheep', 7, 0);
    let needs = needsOf(f, sheep, 0);
    // the first pen (6 tiles inside, the hen in it: room 3, used 1) has room for a sheep (2)
    expect(pensOf(f, 0)[0]).toMatchObject({ capacity: 3, used: 1 });
    expect(by(needs, 'home')).toMatchObject({ state: 'no', fix: { type: 'move' } });
    expect(by(needs, 'room')).toBeUndefined();
    expect(penWithRoom(f, sheep, 0)).toBeDefined();
    expect(penOf(f, sheep, 0)).toBeUndefined();
    // two more hens: the pen is full, so a pen must be built
    put(f, 'chicken', 2, 5);
    put(f, 'chicken', 4, 5);
    needs = needsOf(f, sheep, 0);
    expect(by(needs, 'home')).toMatchObject({ state: 'no', fix: { type: 'pen' } });
    expect(penWithRoom(f, sheep, 0)).toBeUndefined();
  });

  it('a pen that holds more than it has room for shows "room" in red', () => {
    const f = atLevel(20);
    // the first pen: 6 tiles inside, room 3; with the hen (1) a cow (3) and a sheep (2) are far too many
    put(f, 'cow', 2, 5);
    const sheep = put(f, 'sheep', 4, 6);
    const needs = needsOf(f, sheep, 0);
    expect(by(needs, 'home')!.state).toBe('ok');
    expect(by(needs, 'room')).toMatchObject({ state: 'no', used: 6, cap: 3, fix: { type: 'pen' } });
  });
});

describe('the ready pen', () => {
  it('is the smallest ring with two free tiles inside for every unit of room, as square as can be', () => {
    expect(tilesFor(1)).toBe(2);
    expect(innerFor(1)).toEqual({ w: 2, h: 1 });
    expect(innerFor(2)).toEqual({ w: 2, h: 2 });
    expect(innerFor(3)).toEqual({ w: 3, h: 2 });
    expect(innerFor(4)).toEqual({ w: 4, h: 2 });
    for (const size of [1, 2, 3, 4]) expect(innerFor(size).w * innerFor(size).h).toBeGreaterThanOrEqual(2 * size);
  });

  it('prices the fence and the animal together: stars for the fence (one for every four pieces), wood for each piece and the gate, the animal\'s own price', () => {
    const f = bare();
    f.mats.wood = 50;
    const cow = kind('cow');
    const offer = readyPenOffer(f, cow, 100, 0);
    const inner = innerFor(3);
    const pieces = ring(0, 0, inner.w + 1, inner.h + 1).length;
    expect(pieces).toBe(2 * (inner.w + 2) + 2 * inner.h);
    const cost = fenceCost(pieces, 1);
    expect(offer).toMatchObject({ penStars: cost.stars, wood: cost.wood, animalStars: 15, total: cost.stars + 15, check: 'ok' });
    expect(offer.pen).not.toBeNull();
    expect(offer.pen!.inside.length).toBe(inner.w * inner.h);
    expect(offer.pen!.pieces.length).toBe(pieces);
  });

  it('is blocked, in order, by the level, the stars, the wood and the space', () => {
    const f = bare(5);
    f.mats.wood = 0;
    const cow = kind('cow');
    expect(readyPenOffer(f, cow, 0, 0).check).toBe('level');
    const f2 = bare(20);
    f2.mats.wood = 0;
    expect(readyPenOffer(f2, cow, 0, 0).check).toBe('stars');
    expect(readyPenOffer(f2, cow, 100, 0).check).toBe('mats');
    f2.mats.wood = 50;
    expect(readyPenOffer(f2, cow, 100, 0).check).toBe('ok');
    // the land covered with fields: nowhere for a pen
    for (let x = 0; x < 8; x++) for (let y = 0; y < 8; y++) if (!f2.items.some((i) => x >= i.x && x < i.x + kind(i.kind).w && y >= i.y && y < i.y + kind(i.kind).h)) put(f2, 'field', x, y);
    expect(readyPenOffer(f2, cow, 100, 0)).toMatchObject({ check: 'space', pen: null });
  });

  it('finds a free spot on the farm\'s own land, near the house, and never over things, wild trees or animals', () => {
    const f = newFarm(7);
    f.items = f.items.filter((i) => i.kind !== 'field');
    const spot = findPenSpot(f, innerFor(1), 0);
    expect(spot).not.toBeNull();
    const all = [...spot!.pieces, ...spot!.inside];
    for (const t of all) {
      expect(f.plots.includes(`${Math.floor(t.x / 8)},${Math.floor(t.y / 8)}`)).toBe(true);
      expect(f.items.some((i) => t.x >= i.x && t.x < i.x + kind(i.kind).w && t.y >= i.y && t.y < i.y + kind(i.kind).h)).toBe(false);
    }
    // a ring over the tent is refused
    expect(ringFree(f, 0, 0, 3, 3, 0)).toBeNull();
    // the animal that is placed in it afterwards fits (the pen is closed and has room)
    const built = spot!;
    for (const p of built.pieces) put(f, p.gate ? 'gate' : 'fence', p.x, p.y);
    expect(placeNew(f, kind('duck'), built.inside[0].x, built.inside[0].y)).not.toBeNull();
  });

  it('the ready pen of a huge animal holds exactly one of it', () => {
    const f = bare(40);
    f.mats.wood = 50;
    const offer = readyPenOffer(f, kind('elephant'), 200, 0);
    expect(offer.check).toBe('ok');
    for (const p of offer.pen!.pieces) put(f, p.gate ? 'gate' : 'fence', p.x, p.y);
    const pen = pensOf(f, 0).find((q) => q.tiles.length === 8)!;
    expect(pen.capacity).toBe(4);
    expect(placeNew(f, kind('elephant'), offer.pen!.inside[4].x, offer.pen!.inside[4].y)).not.toBeNull();
    expect(placeNew(f, kind('chicken'), offer.pen!.inside[0].x, offer.pen!.inside[0].y)).toBeNull();
  });
});

describe('why a thing cannot stand somewhere', () => {
  it('names the reason: not your land, something there, not in a pen, the pen too full', () => {
    const f = newFarm(3);
    const hen = f.items.find((i) => i.kind === 'chicken')!;
    expect(whyNot(f, kind('chicken'), 20, 20, undefined, 0)).toBe('land');
    expect(whyNot(f, kind('tulip'), 1, 1, undefined, 0)).toBe('thing');
    expect(whyNot(f, kind('chicken'), 6, 2, undefined, 0)).toBe('pen');
    expect(whyNot(f, kind('cow'), 3, 6, undefined, 0)).toBe('full');
    expect(whyNot(f, kind('chicken'), 3, 6, undefined, 0)).toBeNull();
    // the hen may step within her own pen, and the field may stand on open ground
    expect(canMove(f, hen.id, 2, 6, 0)).toBe(true);
    expect(whyNot(f, kind('chicken'), 2, 6, hen.id, 0)).toBeNull();
    const field = f.items.find((i) => i.kind === 'field')!;
    expect(canMove(f, field.id, 6, 1, 0)).toBe(true);
  });

  it('a field on the floor of a full pen, or a side piece of fence taken away, would leave an animal without room', () => {
    const f = newFarm(3);
    put(f, 'sheep', 2, 5);
    const field = f.items.find((i) => i.kind === 'field')!;
    expect(whyNot(f, kind('field'), 4, 6, field.id, 0)).toBe('full');
    expect(canMove(f, field.id, 4, 6, 0)).toBe(false);
    const side = f.items.find((i) => i.kind === 'fence' && i.x === 1 && i.y === 5)!;
    expect(whyNot(f, kind('fence'), 7, 7, side.id, 0)).toBe('fence');
    // a corner post can come out without opening the pen (the inside is closed in by the pieces beside it)
    const corner = f.items.find((i) => i.kind === 'fence' && i.x === 1 && i.y === 4)!;
    expect(whyNot(f, kind('fence'), 7, 7, corner.id, 0)).toBeNull();
  });
});

describe('moving and moving back', () => {
  it('a move is undone by moving the same things the same distance back', () => {
    const f = newFarm(3);
    const field = f.items.find((i) => i.kind === 'field')!;
    const was = { x: field.x, y: field.y };
    expect(moveGroup(f, [field.id], 2, 1, false, 0)).toBe(true);
    expect([field.x, field.y]).toEqual([was.x + 2, was.y + 1]);
    expect(moveGroup(f, [field.id], -2, -1, false, 0)).toBe(true);
    expect([field.x, field.y]).toEqual([was.x, was.y]);
  });

  it('a whole pen that was moved comes back with the hen inside it', () => {
    const f = newFarm(3);
    const ids = f.items.filter((i) => i.kind !== 'tent' && i.kind !== 'field').map((i) => i.id);
    const hen = f.items.find((i) => i.kind === 'chicken')!;
    const at = { x: hen.x, y: hen.y };
    // down the plot, where the land is free
    expect(moveGroup(f, ids, 2, 0, false, 0)).toBe(true);
    expect(hen.x).toBe(at.x + 2);
    expect(moveGroup(f, ids, -2, 0, false, 0)).toBe(true);
    expect(hen.x).toBe(at.x);
    expect(pensOf(f, 0)[0].animals).toEqual([hen.id]);
  });

  it('a field cannot be moved onto the floor of a pen if that leaves its animals without room', () => {
    const f = newFarm(3);
    const field = f.items.find((i) => i.kind === 'field')!;
    // the first pen: 6 tiles, room 3, the hen (1) and a sheep (2) fill it; a field on the floor would take two tiles' worth of room
    put(f, 'sheep', 2, 5);
    expect(pensOf(f, 0)[0]).toMatchObject({ capacity: 3, used: 3 });
    expect(move(f, field.id, 4, 6, 0)).toBe(false);
    expect([field.x, field.y]).toEqual([4, 1]);
    // with the sheep gone there is room to spare, and the field may stand there
    f.items = f.items.filter((i) => i.kind !== 'sheep');
    expect(move(f, field.id, 4, 6, 0)).toBe(true);
  });

  it('moving back is refused when something now stands in the way', () => {
    const f = newFarm(3);
    const field = f.items.find((i) => i.kind === 'field')!;
    expect(moveGroup(f, [field.id], 2, 1, false, 0)).toBe(true);
    put(f, 'field', 4, 1);
    expect(moveGroup(f, [field.id], -2, -1, false, 0)).toBe(false);
  });
});
