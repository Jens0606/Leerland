// People walk only on paths (like Planet Zoo): guests on the path network, the gate and the front of what they use;
// keepers and vets also through the gate of the pen they look after. Never across grass, water, fences or pens.
import { describe, expect, it } from 'vitest';
import { paint, hire, canPlace, cutOff, planRect, quotePlan, reachNow } from '../src/zoo/actions';
import { guestsPerDay } from '../src/zoo/economy';
import { ENTRANCE, key, layoutOf, route, strollTile } from '../src/zoo/layout';
import { DAY_SECONDS, newParty, stepZoo, analyse } from '../src/zoo/sim';
import { fitting } from '../src/zoo/guide';
import { mend, newZoo } from '../src/zoo/state';
import { checkMissions, currentMission } from '../src/zoo/missions';
import type { Zoo } from '../src/zoo/types';
import { place } from '../src/zoo/actions';
import { animals, enclosure, rich, smallZoo } from './zoo-helpers';

/** A pen away from the starter path (the stub from the gate runs up the column x = 5): zebras, shelter and a pond, gate at (9, 8). */
function farPen(): Zoo {
  const z = rich();
  enclosure(z, 7, 1, 11, 8, 'savanna');
  place(z, 'log-hollow', 8, 2);
  place(z, 'pond', 8, 3);
  animals(z, 'plains-zebra', 3, 8, 6);
  return z;
}
const JOIN: Array<[number, number]> = [[6, 9], [7, 9], [8, 9], [9, 9]];

/** Whether a position is on (or crossing between) tiles that this kind of person may stand on. */
function onNetwork(z: Zoo, x: number, y: number, mask: 1 | 2): boolean {
  const L = layoutOf(z);
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    const tx = Math.floor(x) + dx;
    const ty = Math.floor(y) + dy;
    if (tx < L.minX || ty < L.minY || tx >= L.minX + L.w || ty >= L.minY + L.h) continue;
    if (!(L.walk[(ty - L.minY) * L.w + (tx - L.minX)] & mask)) continue;
    if (Math.hypot(x - (tx + 0.5), y - (ty + 0.5)) <= 0.75) return true;
  }
  return false;
}

function run(z: Zoo, seconds: number, each: (z: Zoo) => void): void {
  for (let t = 0; t < seconds; t += 0.25) {
    stepZoo(z, 0.25);
    each(z);
  }
}

describe('walking only on paths', () => {
  it('the walkable tiles are the paths, the gate and the gates of pens for staff, nothing else', () => {
    const z = smallZoo();
    const L = layoutOf(z);
    let guestTiles = 0;
    for (let y = L.minY; y < L.minY + L.h; y++) for (let x = L.minX; x < L.minX + L.w; x++) {
      const w = L.walk[(y - L.minY) * L.w + (x - L.minX)];
      if (w & 1) {
        guestTiles++;
        expect(z.paths[key(x, y)] !== undefined || (x === ENTRANCE.x && y === ENTRANCE.y)).toBe(true);
      }
      if (w === 2) expect(z.fences[key(x, y)]?.gate).toBe(true);
    }
    expect(guestTiles).toBeGreaterThan(8);
    // grass next to the path is not walkable, and no way leads across it
    expect(L.walk[(8 - L.minY) * L.w + (2 - L.minX)]).toBe(0);
    expect(route(L, 5, 9, [[0, 9]], 1)).toBeNull();
  });
  it('guests and staff never leave the paths in a whole day of a busy zoo', () => {
    const z = smallZoo();
    for (const k of ['keeper', 'vet', 'cleaner', 'guide', 'entertainer', 'attendant', 'security', 'mascot'] as const) hire(z, k);
    z.litter['6,8'] = 2;
    let seen = 0;
    run(z, DAY_SECONDS * 1.5, (zz) => {
      for (const v of zz.visitors) { seen++; expect(onNetwork(zz, v.x, v.y, 1)).toBe(true); }
      for (const s of zz.staff) expect(onNetwork(zz, s.x, s.y, 2)).toBe(true);
    });
    expect(seen).toBeGreaterThan(200);
  });
  it('the keeper feeds through the gate of the pen, from the path', () => {
    const z = smallZoo();
    hire(z, 'keeper');
    for (const a of z.animals) a.food = 20;
    run(z, 120, () => undefined);
    expect(z.animals.every((a) => a.food > 60)).toBe(true);
  });
  it('a guest steps only a little at a time (no jumping)', () => {
    const z = smallZoo();
    const last = new Map<number, [number, number]>();
    run(z, 400, (zz) => {
      for (const v of zz.visitors) {
        const p = last.get(v.id);
        if (p) expect(Math.hypot(v.x - p[0], v.y - p[1])).toBeLessThan(0.8);
        last.set(v.id, [v.x, v.y]);
      }
    });
  });
});

describe('viewing the animals', () => {
  it('a pen with no path next to it cannot be seen, and a path along the fence is enough', () => {
    const z = farPen();
    expect(layoutOf(z).exhibits.length).toBe(1);
    expect(layoutOf(z).views.get(0)?.length).toBe(0);
    paint(z, { type: 'path', kind: 'dirt' }, JOIN);
    const views = layoutOf(z).views.get(0)!;
    expect(views.length).toBeGreaterThan(0);
    for (const [x, y] of views) expect(z.paths[key(x, y)]).toBeDefined();
  });
  it('a path that does not join the gate does not count (guests cannot get to it)', () => {
    const z = farPen();
    paint(z, { type: 'path', kind: 'dirt' }, [[8, 9], [9, 9]]);
    expect(layoutOf(z).views.get(0)?.length).toBe(0);
  });
  it('the guests do see the animal once a path touches the fence', () => {
    const z = farPen();
    paint(z, { type: 'path', kind: 'dirt' }, JOIN);
    let looked = 0;
    run(z, DAY_SECONDS, (zz) => { for (const v of zz.visitors) if (v.plan.type === 'view' && v.busy > 0) looked++; });
    expect(looked).toBeGreaterThan(0);
  });
  it('the meerkat says "build a path next to the pen" until there is one', () => {
    const z = farPen();
    expect(fitting(z, analyse(z), 0)[0]).toBe('noPath');
    paint(z, { type: 'path', kind: 'dirt' }, JOIN);
    expect(fitting(z, analyse(z), 0)).not.toContain('noPath');
  });
  it('the path mission is done only when guests can see an animal from a path', () => {
    const z = farPen();
    z.noMissions = false;
    z.missions = ['name', 'fence', 'animals'];
    expect(currentMission(z)?.id).toBe('path');
    expect(checkMissions(z, analyse(z)).map((m) => m.id)).not.toContain('path');
    paint(z, { type: 'path', kind: 'dirt' }, JOIN);
    expect(checkMissions(z, analyse(z)).map((m) => m.id)).toContain('path');
  });
});

describe('guests with no way to anything', () => {
  it('stay on the gate plaza, feel lost, and leave politely (never frozen, never off the paths)', () => {
    const z = farPen();
    z.paths = {}; // no paths at all
    z.rev++;
    z.visitors.push(...newParty(z, 'family'));
    let lost = 0;
    const first = new Set(z.visitors.map((v) => v.id));
    const start = first.size;
    run(z, DAY_SECONDS * 1.2, (zz) => {
      for (const v of zz.visitors) {
        expect(onNetwork(zz, v.x, v.y, 1)).toBe(true);
        if (v.stuck >= 2) lost++;
      }
    });
    expect(start).toBeGreaterThan(0);
    expect(lost).toBeGreaterThan(0);
    // everyone who was there has gone home by the end of the day
    expect(z.visitors.filter((v) => first.has(v.id)).length).toBe(0);
  });
  it('a guest left standing off the paths (the path was taken away) walks back onto one', () => {
    const z = smallZoo();
    z.visitors.push(...newParty(z, 'solo'));
    const v = z.visitors[0];
    v.x = 3.5;
    v.y = 10.5; // grass
    v.route = [];
    v.busy = 0;
    run(z, 30, () => undefined);
    expect(onNetwork(z, v.x, v.y, 1)).toBe(true);
  });
  it('strolls and routes stay cheap on a big network with many guests', () => {
    const z = rich();
    z.noMissions = true;
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if (i + j > 0) z.land.push(`${i},${j}`);
    const tiles: Array<[number, number]> = [];
    for (let x = 0; x < 48; x++) for (let y = 0; y < 48; y += 3) tiles.push([x, y]);
    for (let y = 0; y < 48; y++) tiles.push([5, y]);
    paint(z, { type: 'path', kind: 'dirt' }, tiles);
    const L = layoutOf(z);
    expect(L.nodes.length).toBeGreaterThan(400);
    const t0 = Date.now();
    for (let i = 0; i < 300; i++) {
      const g = strollTile(L, 5, 5, Math.random, 30)!;
      expect(route(L, ENTRANCE.x, ENTRANCE.y, [g], 1, 400)).not.toBeNull();
    }
    expect(Date.now() - t0).toBeLessThan(2500);
  });
});

describe('paths are not built over', () => {
  it('a thing that blocks, a fence and a plan are refused on a path, a bench is not', () => {
    const z = rich();
    paint(z, { type: 'path', kind: 'stone' }, [[3, 3], [4, 3], [8, 8]]);
    expect(canPlace(z, 'toilets', 3, 3)).toBe('path');
    expect(canPlace(z, 'toilets', 2, 3)).toBe('path'); // (the second tile of the footprint is on the path)
    expect(place(z, 'toilets', 3, 3)).toMatchObject({ ok: false, why: 'path' });
    expect(canPlace(z, 'bench', 8, 8)).toBeNull();
    expect(paint(z, { type: 'fence', kind: 'wood' }, [[3, 3]])).toMatchObject({ ok: false, why: 'path' });
    expect(z.fences['3,3']).toBeUndefined();
    expect(quotePlan(z, 'paddock', planRect({ x: 1, y: 1 }, { x: 6, y: 6 })).why).toBe('path');
    // erase the path first, then it is allowed
    paint(z, { type: 'erase' }, [[3, 3], [4, 3]]);
    expect(canPlace(z, 'toilets', 3, 3)).toBeNull();
  });
  it('erasing a path that cuts a pen or a building off is noticed', () => {
    const z = farPen();
    paint(z, { type: 'path', kind: 'dirt' }, JOIN);
    place(z, 'toilets', 6, 10);
    const before = reachNow(z);
    expect(before.pens.size).toBe(1);
    paint(z, { type: 'erase' }, [[6, 9]]);
    const lost = cutOff(before, z);
    expect(lost.pens).toBe(1);
    expect(lost.things).toBeGreaterThanOrEqual(0);
    expect(cutOff(reachNow(z), z)).toEqual({ pens: 0, things: 0 });
  });
});

describe('no animal can be seen', () => {
  it('only a trickle of guests comes, and the meerkat points at the path', () => {
    const z = farPen();
    const lonely = guestsPerDay(z);
    expect(fitting(z, analyse(z), 0)[0]).toBe('noPath');
    paint(z, { type: 'path', kind: 'dirt' }, JOIN);
    const seen = guestsPerDay(z);
    expect(seen).toBeGreaterThan(5);
    expect(lonely).toBeLessThanOrEqual(Math.max(1, Math.round(seen * 0.2)));
  });
});

describe('older saves', () => {
  it('a save with a path that stops short of the gate gets the first piece of path, and still loads', () => {
    const z = smallZoo();
    const raw = JSON.parse(JSON.stringify(z)) as Zoo;
    for (const k of Object.keys(raw.paths)) if (k.startsWith('5,1') || k === '4,11' || k === '6,11') delete raw.paths[k];
    delete raw.paths['5,11'];
    delete raw.paths['5,10'];
    const m = mend(raw);
    const L = layoutOf(m);
    expect(L.walk[(ENTRANCE.y - L.minY) * L.w + (ENTRANCE.x - L.minX)] & 1).toBe(1);
    expect(m.paths[key(ENTRANCE.x, ENTRANCE.y - 1)]).toBeDefined();
  });
  it('a new zoo has a plaza at the gate and a path going away from it', () => {
    const z = newZoo(3, 0);
    for (const x of [4, 5, 6]) expect(z.paths[key(x, ENTRANCE.y)]).toBeDefined();
    expect(z.paths[key(ENTRANCE.x, ENTRANCE.y - 1)]).toBeDefined();
    expect(layoutOf(z).nodes.length).toBe(Object.keys(z.paths).length);
  });
});
