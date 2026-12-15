// Builders for the zoo tests: a fenced enclosure, a zoo with facilities, a big zoo.
import { buyAnimal, buyLand, hire, paint, place, ringTiles, type Brush } from '../src/zoo/actions';
import type { FenceKind, StaffKind, Terrain, Zoo } from '../src/zoo/types';
import { ITEM } from '../src/zoo/catalogue';
import { newZoo } from '../src/zoo/state';
import { xpForLevel } from '../src/zoo/b7a-xp';

export function rich(seed = 7): Zoo {
  const z = newZoo(seed, 0);
  z.dollars = 10_000_000;
  z.bestStars = 5;
  // (7a: a rich test zoo is also a high-level one, so that the level gates and the limits on kinds and shops do not get in the way of the older tests)
  z.extra.b7a.xp = xpForLevel(60);
  z.extra.b7a.lvlSeen = 60;
  // (the missions of the first visit pay dollars: the tests of the economy do not want them)
  z.noMissions = true;
  return z;
}

/** A ring of fence round (x0,y0)-(x1,y1) with the gate in the middle of the lower-left side, and ground inside. */
export function enclosure(z: Zoo, x0: number, y0: number, x1: number, y1: number, ground: Terrain = 'grass', fence: FenceKind = 'stone'): void {
  const inner: Array<[number, number]> = [];
  for (let x = x0 + 1; x < x1; x++) for (let y = y0 + 1; y < y1; y++) inner.push([x, y]);
  if (ground !== 'grass') paint(z, { type: 'ground', terrain: ground } as Brush, inner);
  // (a fence does not go over a path: the builder takes away any path in the way, like a child who erases it first)
  for (const [x, y] of ringTiles({ x: x0, y: y0 }, { x: x1, y: y1 })) delete z.paths[`${x},${y}`];
  z.rev++;
  paint(z, { type: 'fence', kind: fence }, ringTiles({ x: x0, y: y0 }, { x: x1, y: y1 }));
  const gx = Math.floor((x0 + x1) / 2);
  paint(z, { type: 'fence', kind: fence, gate: true }, [[gx, y1]]);
}

export function furnish(z: Zoo, x0: number, y0: number, kinds: string[]): void {
  let x = x0;
  for (const k of kinds) {
    const r = place(z, k, x, y0);
    if (!r.ok) throw new Error(`cannot place ${k} at ${x},${y0}: ${r.why}`);
    x += ITEM.get(k)?.w ?? 1;
  }
}

export function animals(z: Zoo, sp: string, n: number, x: number, y: number): void {
  for (let i = 0; i < n; i++) {
    const r = buyAnimal(z, sp, x + (i % 3), y + Math.floor(i / 3));
    if (!r.ok) throw new Error(`cannot buy ${sp}: ${r.why}`);
  }
}

/** A small working zoo: one savanna enclosure with zebras, a path, toilets, a stall, benches. */
export function smallZoo(): Zoo {
  const z = rich();
  enclosure(z, 1, 1, 9, 7, 'savanna');
  furnish(z, 2, 2, ['log-hollow', 'pond', 'tree-acacia', 'log', 'ball']);
  animals(z, 'plains-zebra', 3, 3, 5);
  paint(z, { type: 'path', kind: 'stone' }, [[5, 8], [5, 9], [4, 8], [3, 8], [6, 8], [7, 8]]);
  furnish(z, 8, 9, ['toilets', 'bench', 'stall-burger']);
  furnish(z, 9, 10, ['stall-drinks', 'bin']);
  // (guests only walk on paths: one reaches the front of every facility)
  paint(z, { type: 'path', kind: 'stone' }, [[8, 8], [9, 8], [10, 8], [11, 8], [7, 9], [7, 10], [8, 10]]);
  return z;
}

export function addStaff(z: Zoo, ...kinds: StaffKind[]): void {
  for (const k of kinds) hire(z, k);
}

export { buyLand };
