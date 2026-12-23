import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { buyAnimal, paint, place, ringTiles } from '../src/zoo/actions';
import { setWallLevel } from '../src/zoo/b6a-wall';
import { ITEM, FENCE } from '../src/zoo/catalogue';
import { zooClips } from '../src/zoo/clips';
import { speciesOf } from '../src/zoo/data';
import { fillTrough, TROUGH, troughState } from '../src/zoo/feeding';
import { setFlip, tileAt, toScreen } from '../src/zoo/flip';
import { needsOf, animalsIn } from '../src/zoo/habitat';
import { layoutOf } from '../src/zoo/layout';
import { animalWhy, cornerFor, footOf, homeOf, moveAnimalTo, moveItem, movePath, moveWhy, pathWhy } from '../src/zoo/move-item';
import { animalNeeds, badCount, bestTerrain, fedFromTrough, needRows, penNeeds, regroundPen, shelterFor, treeFor, worstFirst, NEED_ORDER, type NeedRow } from '../src/zoo/needs';
import { buildReady, findSpot, quoteReady, readyPen, readySpec } from '../src/zoo/readypen';
import { setTurn } from '../src/zoo/turn';
import { ZOO_SAY } from '../src/zoo/text';
import { setLang } from '../src/i18n';
import { NEEDS_UI } from '../src/zoo/text-needs';
import { needLabel } from '../src/zoo/view-needs';
import type { Zoo } from '../src/zoo/types';
import { animals, enclosure, furnish, rich } from './zoo-helpers';

const byId = (rows: NeedRow[]): Record<string, NeedRow> => Object.fromEntries(rows.map((r) => [r.id, r]));

describe('the "What I need" checklist', () => {
  it('a lion in a bare sand pen with a wooden fence: crosses for the ground, water, shelter, fence, a friend and something to play with', () => {
    const z = rich();
    enclosure(z, 1, 1, 9, 7, 'sand', 'wood');
    animals(z, 'african-lion', 1, 3, 4);
    const r = byId(animalNeeds(z, z.animals[0].id)!.rows);
    expect(r.ground.state).toBe('bad');
    expect(r.ground.fix).toEqual({ kind: 'ground', terrain: 'savanna' });
    expect(r.ground.price).toBeGreaterThan(0);
    expect(r.water.state).toBe('bad');
    expect(r.water.fix).toEqual({ kind: 'place', item: 'pond-small' });
    expect(r.shelter.state).toBe('bad');
    expect(r.shelter.fix).toEqual({ kind: 'place', item: 'shelter-den' });
    expect(r.fence.state).toBe('bad');
    expect(r.fence.fix).toEqual({ kind: 'fence', level: 4 });
    expect(r.friends.state).toBe('bad');
    expect(r.friends.fix).toEqual({ kind: 'buy', sp: 'african-lion', n: 1 });
    expect(r.play.state).toBe('bad');
    expect(r.play.fix).toEqual({ kind: 'place', item: 'scratch-post' });
    expect(r.trough.state).toBe('warn');
    expect(r.trough.fix).toEqual({ kind: 'place', item: TROUGH });
    // a fed, clean, well animal with no bad neighbours
    for (const id of ['hungry', 'clean', 'vet', 'mixed', 'space'] as const) expect(r[id].state, id).toBe('ok');
    for (const row of Object.values(r)) if (row.state === 'ok') expect(row.fix.kind).toBe('none');
  });
  it('every tick is true: a tick means what habitat.ts counts, and the lion pen that has everything shows only ticks', () => {
    const z = rich();
    enclosure(z, 1, 1, 10, 8, 'savanna', 'stone');
    furnish(z, 2, 2, ['pond-small', 'shelter-den', 'tree-acacia', 'scratch-post']);
    animals(z, 'african-lion', 2, 5, 5);
    const L = layoutOf(z);
    expect(setWallLevel(z, L, 0, 4).ok).toBe(true);
    expect(place(z, TROUGH, 8, 6).ok).toBe(true);
    const tid = z.items.find((i) => i.kind === TROUGH)!.id;
    expect(fillTrough(z, layoutOf(z), tid, 'meat').ok).toBe(true);
    const an = animalNeeds(z, z.animals[0].id)!;
    const ex = an.ex;
    const n = needsOf(z, ex, an.sp, animalsIn(z, layoutOf(z), ex));
    const r = byId(an.rows);
    expect(r.ground.state).toBe(n.fit >= 0.5 ? 'ok' : 'bad');
    expect(r.water.state).toBe(n.water ? 'ok' : 'bad');
    expect(r.shelter.state).toBe(n.shelter ? 'ok' : 'bad');
    expect(r.shade.state).toBe(n.shade ? 'ok' : 'bad');
    expect(r.friends.state).toBe(n.social >= 0.7 ? 'ok' : 'bad');
    expect(r.fence.state).toBe(!n.weakFence && !n.wallShort ? 'ok' : 'bad');
    expect(r.trough.state).toBe(fedFromTrough(z, ex, an.sp) ? 'ok' : 'warn');
    expect(badCount(an.rows)).toBe(0);
    expect(an.rows.every((x) => x.state === 'ok')).toBe(true);
  });
  it('sick, hungry and dirty animals come first, with the vet, feed-all and clean-up as the fix', () => {
    const z = rich();
    enclosure(z, 1, 1, 9, 7, 'savanna');
    furnish(z, 2, 2, ['pond-small', 'log-hollow', 'tree-acacia', 'ball']);
    animals(z, 'springbok', 3, 3, 5);
    const a = z.animals[0];
    a.food = 10;
    a.dirt = 80;
    a.ill = true;
    a.health = 40;
    const rows = worstFirst(animalNeeds(z, a.id)!.rows);
    expect(rows.slice(0, 3).map((r) => r.id)).toEqual(['vet', 'hungry', 'clean']);
    expect(rows[0].fix).toEqual({ kind: 'vet' });
    expect(rows[1].fix).toEqual({ kind: 'feedpen' });
    expect(rows[2].fix).toEqual({ kind: 'clean' });
    // the worst thing first: crosses, then amber, then ticks, each in the order of the list
    const ranks = rows.map((r) => (r.state === 'bad' ? 0 : r.state === 'warn' ? 1 : 2));
    expect([...ranks].sort((p, q) => p - q)).toEqual(ranks);
    for (let i = 1; i < rows.length; i++) if (ranks[i] === ranks[i - 1]) expect(NEED_ORDER.indexOf(rows[i].id)).toBeGreaterThan(NEED_ORDER.indexOf(rows[i - 1].id));
    // on the pen card the other two springbok are well: the pen counts the worst one
    const pen = penNeeds(z, 0);
    expect(pen.length).toBe(1);
    expect(byId(pen[0].rows).vet.state).toBe('bad');
    expect(byId(pen[0].rows).vet.n).toBe(1);
  });
  it('a bird in a wooden pen needs mesh, a fish needs glass round a sea tank, and a predator with prey must move', () => {
    const z = rich();
    enclosure(z, 1, 1, 8, 7, 'forest', 'wood');
    animals(z, 'scarlet-macaw', 2, 3, 4);
    const r = byId(animalNeeds(z, z.animals[0].id)!.rows);
    expect(r.mesh.state).toBe('bad');
    expect(r.mesh.fix).toEqual({ kind: 'fencecard' });
    expect(r.shelter.fix).toEqual({ kind: 'place', item: 'nest' });
    const sea = rich();
    enclosure(sea, 1, 1, 8, 7, 'ocean', 'glass');
    animals(sea, 'clownfish', 2, 3, 4);
    const f = byId(animalNeeds(sea, sea.animals[0].id)!.rows);
    expect(f.glass.state).toBe('ok');
    expect(f.water.state).toBe('ok');
    expect(f.shelter.state).toBe('ok');
    expect(f.shade).toBeUndefined();
    const mix = rich();
    enclosure(mix, 1, 1, 10, 8, 'savanna');
    animals(mix, 'plains-zebra', 3, 3, 4);
    animals(mix, 'african-lion', 1, 7, 6);
    const lion = mix.animals.find((a) => a.sp === 'african-lion')!;
    const m = byId(animalNeeds(mix, lion.id)!.rows);
    expect(m.mixed.state).toBe('bad');
    expect(m.mixed.fix).toEqual({ kind: 'move', animal: lion.id });
    const zebra = byId(animalNeeds(mix, mix.animals[0].id)!.rows);
    expect(zebra.mixed.fix).toEqual({ kind: 'move', animal: lion.id });
    // the pen card puts the kind with the worst need first
    const pen = penNeeds(mix, 0);
    expect(pen.map((k) => k.sp.id).length).toBe(2);
    expect(worstFirst(pen[0].rows)[0].id).toBe('mixed');
  });
  it('the ground fix paints the whole floor (not the water) with the kind\'s own ground, for its price, and can be undone', () => {
    const z = rich();
    enclosure(z, 1, 1, 9, 7, 'grass');
    paint(z, { type: 'ground', terrain: 'water' }, [[2, 2], [3, 2]]);
    animals(z, 'african-lion', 1, 5, 5);
    const d = z.dollars;
    const r = regroundPen(z, 0, 'savanna');
    expect(r.ok).toBe(true);
    const L = layoutOf(z);
    const ex = L.exhibits[0];
    expect(ex.terrain.savanna).toBe(ex.tiles.length - 2);
    expect(ex.terrain.water).toBe(2);
    expect(d - z.dollars).toBe((ex.tiles.length - 2) * 2);
    expect(byId(animalNeeds(z, z.animals[0].id)!.rows).ground.state).toBe('ok');
    if (r.ok) expect(r.undo()).toBe(true);
    expect(z.dollars).toBe(d);
    // (grass again is nothing to do: the pen is grass already)
    expect(regroundPen(z, 0, 'grass')).toEqual({ ok: false, why: 'nothing' });
  });
  it('knows the ground, shelter and tree of every kind, and says each need with a line that has a voice clip', () => {
    for (const id of ['african-lion', 'springbok', 'emperor-penguin', 'scarlet-macaw', 'clownfish', 'bearded-dragon', 'meerkat', 'giraffe']) {
      const sp = speciesOf(id)!;
      expect(ITEM.has(shelterFor(sp) ?? 'log-hollow'), id).toBe(true);
      expect(treeFor(sp) === null || ITEM.has(treeFor(sp)!), id).toBe(true);
      expect(bestTerrain(sp), id).toBeTruthy();
    }
    expect(bestTerrain(speciesOf('african-lion')!)).toBe('savanna');
    expect(bestTerrain(speciesOf('clownfish')!)).toBe('ocean');
    expect(bestTerrain(speciesOf('emperor-penguin')!)).toBe('snow');
    expect(bestTerrain(speciesOf('scarlet-macaw')!)).toBe('forest');
    for (const l of ['af', 'en'] as const) {
      setLang(l);
      const clips = new Set([...zooClips(l), ...Object.values(ZOO_SAY).map((p) => p[l])]);
      for (const id of NEED_ORDER) {
        for (const state of ['bad', 'ok'] as const) {
          const words = needLabel({ id, state, fix: { kind: 'none' }, price: 0 });
          // (a fine hungry, dirty or sick animal is shown with a word that is not spoken; every cross is spoken)
          if (state === 'ok' && (id === 'hungry' || id === 'clean')) continue;
          expect(clips.has(words), `${l} ${id} ${state}: ${words}`).toBe(true);
        }
      }
    }
    setLang('af');
    // the five spoken lines of the batch are in the voice list; the rest of the batch is shown only
    for (const k of ['zooNdSick', 'zooNdShade', 'zooNdPlay', 'zooNdTrough', 'zooToolMove'] as const) expect(ZOO_SAY[k].af).not.toBe(ZOO_SAY[k].en);
    expect(Object.keys(NEEDS_UI).length).toBeGreaterThan(40);
  });
});

describe('the ready pen', () => {
  it('knows what a pen for a kind is made of: fence, level, ground, food and the things inside', () => {
    const z = rich();
    const lion = readySpec(z, speciesOf('african-lion')!);
    expect(lion.fence).toBe('stone');
    expect(lion.level).toBe(4);
    expect(lion.ground).toBe('savanna');
    expect(lion.food).toBe('meat');
    expect(lion.items).toEqual([TROUGH, 'pond-small', 'shelter-den', 'tree-acacia', 'scratch-post']);
    expect(lion.side).toBeGreaterThanOrEqual(6);
    expect(lion.side).toBeLessThanOrEqual(8);
    const bok = readySpec(z, speciesOf('springbok')!);
    expect(bok.fence).toBe('wood');
    expect(bok.level).toBe(1);
    expect(bok.ground).toBe('savanna');
    const bird = readySpec(z, speciesOf('scarlet-macaw')!);
    expect(bird.fence).toBe('mesh');
    expect(bird.items).toContain('nest');
    const fish = readySpec(z, speciesOf('clownfish')!);
    expect(fish.fence).toBe('glass');
    expect(fish.ground).toBe('ocean');
    expect(fish.items).not.toContain('pond-small');
    expect(fish.items).not.toContain('log-hollow');
    // a one-star zoo: stone is open (one star) but iron bars are not (two stars): the lion gets a stone wall at level 3
    const low = rich();
    low.bestStars = 1;
    low.stars = 1;
    const l3 = readySpec(low, speciesOf('african-lion')!);
    expect(l3.fence).toBe('stone');
    expect(l3.level).toBe(3);
  });
  it('finds a free square near the paths, prices it like the brushes and things, builds it, and one undo takes it back', () => {
    const z = rich();
    const sp = speciesOf('african-lion')!;
    const rp = readyPen(z, sp);
    expect(rp.why).toBeNull();
    expect(rp.at).not.toBeNull();
    const q = quoteReady(z, rp.spec, rp.at!.x, rp.at!.y);
    expect(q.why).toBeNull();
    expect(rp.cost).toBe(q.cost);
    expect(q.parts.pen + q.parts.wall + q.parts.things).toBe(q.cost);
    const ring = ringTiles({ x: rp.at!.x, y: rp.at!.y }, { x: rp.at!.x + rp.spec.side - 1, y: rp.at!.y + rp.spec.side - 1 });
    expect(q.parts.pen).toBe((ring.length - 1) * FENCE.get('stone')!.price + FENCE.get('stone')!.price * 2 + (rp.spec.side - 2) ** 2 * 2);
    expect(q.parts.things).toBe(rp.spec.items.reduce((n, k) => n + ITEM.get(k)!.price, 0));
    expect(q.parts.wall).toBeGreaterThan(0);
    const d = z.dollars;
    const r = buildReady(z, sp, rp.at!.x, rp.at!.y);
    expect(r.ok).toBe(true);
    expect(d - z.dollars).toBe(q.cost);
    const L = layoutOf(z);
    expect(L.exhibits.length).toBe(1);
    const ex = L.exhibits[0];
    expect(ex.tiles.length).toBe((rp.spec.side - 2) ** 2);
    expect(ex.gates.length).toBe(1);
    expect(ex.wallLevel).toBe(4);
    expect(ex.water).toBe(true);
    expect(ex.shelters).toBe(1);
    expect(ex.plants).toBe(1);
    expect(ex.terrain.savanna).toBe(ex.tiles.length);
    const tr = ex.items.find((i) => i.kind === TROUGH)!;
    expect(troughState(z, tr.id)).toEqual({ food: 'meat', fill: 100 });
    // the first lion put in it has only ticks (but for a friend and the trough it is fed from already)
    const [tx, ty] = ex.tiles.find(([x, y]) => !ex.items.some((i) => i.x === x && i.y === y))!;
    const bought = buyAnimal(z, sp.id, tx, ty);
    expect(bought.ok).toBe(true);
    const rows = byId(animalNeeds(z, z.animals[0].id)!.rows);
    expect(rows.ground.state).toBe('ok');
    expect(rows.water.state).toBe('ok');
    expect(rows.shelter.state).toBe('ok');
    expect(rows.shade.state).toBe('ok');
    expect(rows.fence.state).toBe('ok');
    expect(rows.play.state).toBe('ok');
    expect(rows.trough.state).toBe('ok');
    expect(rows.space.state).toBe('ok');
    expect(rows.friends.state).toBe('bad');
    // undo (the lion taken back first): everything goes, the dollars come back
    if (bought.ok) expect(bought.undo()).toBe(true);
    if (r.ok) expect(r.undo()).toBe(true);
    expect(layoutOf(z).exhibits.length).toBe(0);
    expect(z.items.length).toBe(0);
    expect(z.dollars).toBe(d);
  });
  it('is blocked, with the reason, when the dollars do not reach or there is no room', () => {
    const z = rich();
    z.dollars = 50;
    const rp = readyPen(z, speciesOf('springbok')!);
    expect(rp.why).toBe('money');
    expect(rp.at).not.toBeNull();
    expect(rp.cost).toBeGreaterThan(50);
    expect(buildReady(z, speciesOf('springbok')!, rp.at!.x, rp.at!.y)).toEqual({ ok: false, why: 'money' });
    const full = rich();
    enclosure(full, 0, 0, 11, 10, 'grass');
    const none = readyPen(full, speciesOf('springbok')!);
    expect(none.why).toBe('space');
    expect(none.at).toBeNull();
    expect(findSpot(full, none.spec)).toBeNull();
    // a square may not run over a path, the gate or another pen
    const paths = rich();
    const spec = readySpec(paths, speciesOf('springbok')!);
    expect(quoteReady(paths, spec, 5, 8).why).not.toBeNull();
    expect(quoteReady(paths, spec, 0, 0).why).toBeNull();
    expect(quoteReady(paths, spec, 11, 0).why).toBe('outside');
  });
});

describe('Move mode', () => {
  const zooWith = (): Zoo => {
    const z = rich();
    enclosure(z, 1, 1, 7, 6, 'savanna');
    enclosure(z, 8, 1, 11, 6, 'savanna');
    furnish(z, 2, 2, ['bench', 'stump']);
    animals(z, 'springbok', 1, 4, 4);
    paint(z, { type: 'path', kind: 'stone' }, [[2, 8], [3, 8]]);
    return z;
  };
  it('maps the finger to the same tile in every turned and mirrored view, and centres the footprint on it', () => {
    const cam = { x: 0, y: 0, zoom: 1 };
    const sz = { w: 800, h: 600 };
    for (const flip of [false, true]) for (const k of [0, 1, 2, 3]) {
      setFlip(flip);
      setTurn(k);
      for (const [tx, ty] of [[3, 4], [0, 0], [11, 7], [-2, 9]]) {
        const s = toScreen(cam, sz, tx + 0.5, ty + 0.5);
        const tile = tileAt(cam, sz, s.x, s.y);
        expect(tile, `flip ${flip} turn ${k}`).toEqual({ x: tx, y: ty });
        expect(cornerFor({ w: 1, h: 1 }, tile)).toEqual({ x: tx, y: ty });
        expect(cornerFor({ w: 2, h: 1 }, tile)).toEqual({ x: tx, y: ty });
        expect(cornerFor({ w: 3, h: 3 }, tile)).toEqual({ x: tx - 1, y: ty - 1 });
      }
    }
    setFlip(false);
    setTurn(0);
  });
  it('moves a thing (free), refuses a taken or fenced tile, and the undo puts it back', () => {
    const z = zooWith();
    const bench = z.items.find((i) => i.kind === 'bench')!;
    expect(homeOf(z, { type: 'item', id: bench.id })).toEqual({ x: 2, y: 2 });
    expect(footOf(z, { type: 'item', id: bench.id })).toEqual({ w: ITEM.get('bench')!.w, h: ITEM.get('bench')!.h });
    const d = z.dollars;
    expect(moveWhy(z, bench.id, 1, 1, false)).toBe('blocked');
    expect(moveItem(z, bench.id, 2, 2).ok).toBe(false);
    const r = moveItem(z, bench.id, 3, 3);
    expect(r.ok).toBe(true);
    expect(z.dollars).toBe(d);
    expect([bench.x, bench.y]).toEqual([3, 3]);
    if (r.ok) { expect(r.undo()).toBe(true); expect([bench.x, bench.y]).toEqual([2, 2]); }
    // out of the pen onto the grounds (a bench may stand on a path, guests sit on it); a stump on a path is refused (it blocks walking)
    expect(moveItem(z, bench.id, 2, 9).ok).toBe(true);
    const stump = z.items.find((i) => i.kind === 'stump')!;
    expect(moveItem(z, stump.id, 2, 8)).toEqual({ ok: false, why: 'path' });
    expect(moveItem(z, stump.id, 4, 9).ok).toBe(true);
  });
  it('moves an animal between pens, not out of a pen and not in with a predator', () => {
    const z = zooWith();
    const a = z.animals[0];
    expect(animalWhy(z, a.id, 9, 3)).toBeNull();
    expect(animalWhy(z, a.id, 0, 9)).toBe('noenclosure');
    expect(animalWhy(z, a.id, 4, 4)).toBe('same');
    const r = moveAnimalTo(z, a.id, 9, 3);
    expect(r.ok).toBe(true);
    expect([Math.floor(a.x), Math.floor(a.y)]).toEqual([9, 3]);
    if (r.ok) { expect(r.undo()).toBe(true); expect([Math.floor(a.x), Math.floor(a.y)]).toEqual([4, 4]); }
    animals(z, 'african-lion', 1, 9, 4);
    expect(animalWhy(z, a.id, 9, 3)).toBe('mixed');
    expect(moveAnimalTo(z, a.id, 9, 3).ok).toBe(false);
  });
  it('moves a piece of path, never onto a pen or another path, and the undo puts it back', () => {
    const z = zooWith();
    expect(pathWhy(z, { x: 2, y: 8 }, { x: 4, y: 8 })).toBeNull();
    expect(pathWhy(z, { x: 2, y: 8 }, { x: 3, y: 8 })).toBe('blocked');
    expect(pathWhy(z, { x: 2, y: 8 }, { x: 3, y: 3 })).toBe('blocked');
    expect(pathWhy(z, { x: 5, y: 5 }, { x: 4, y: 8 })).toBe('nothing');
    const r = movePath(z, { x: 2, y: 8 }, { x: 4, y: 8 });
    expect(r.ok).toBe(true);
    expect(z.paths['4,8']).toBe('stone');
    expect(z.paths['2,8']).toBeUndefined();
    if (r.ok) { expect(r.undo()).toBe(true); expect(z.paths['2,8']).toBe('stone'); }
  });
  it('the needs of a pen ask for things the shop has, and every fix of a place kind is a thing', () => {
    const z = zooWith();
    for (const k of penNeeds(z, 0)) for (const r of k.rows) if (r.fix.kind === 'place') expect(ITEM.has(r.fix.item), r.id).toBe(true);
    const rows = needRows(z, layoutOf(z).exhibits[0], speciesOf('springbok')!, needsOf(z, layoutOf(z).exhibits[0], speciesOf('springbok')!, z.animals), z.animals, z.animals);
    expect(rows.map((r) => r.id)).toContain('shade');
  });
});
