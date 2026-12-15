import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { buyAnimal, paint, place, ringTiles, type Brush } from '../src/zoo/actions';
import { drawFenceBack, drawFenceFront } from '../src/zoo/art';
import { WALL_COLOURS, WALL_LEVELS, WALL_MAX, WALL_PALETTE, WALL_TRACK, colourWalls, penWall, tileLevel, upgradeQuote, upgradeWalls, wallNeed } from '../src/zoo/b6a-wall';
import { curve, quote, stepCost, track } from '../src/zoo/b6a-levels';
import { boxAfter, check, homeSpot, isPlan, mapPoint, mapTile, moveEnclosure, planMove, turnSpot, viewOf, type MovePlan, type Spot } from '../src/zoo/b6a-move';
import { mendB6A, newB6A } from '../src/zoo/b6a-state';
import { mendExtra, newExtra } from '../src/zoo/extra';
import { analyse } from '../src/zoo/sim';
import { ENTRANCE, layoutOf } from '../src/zoo/layout';
import { fenceSpans } from '../src/zoo/render';
import { mend, newZoo } from '../src/zoo/state';
import { B6A_UI } from '../src/zoo/text-b6a';
import { ZOO_UI } from '../src/zoo/text';
import { speciesOf } from '../src/zoo/data';
import type { Zoo } from '../src/zoo/types';
import { rich } from './zoo-helpers';

/** A pen of fence round (x0,y0)-(x1,y1) with the gate at `g` (a tile of the ring). */
function pen(z: Zoo, x0: number, y0: number, x1: number, y1: number, g: [number, number], fence: 'wood' | 'stone' | 'wire' = 'wood'): void {
  const ring = ringTiles({ x: x0, y: y0 }, { x: x1, y: y1 }).filter(([x, y]) => x !== g[0] || y !== g[1]);
  for (const [x, y] of [...ring, g]) delete z.paths[`${x},${y}`];
  z.rev++;
  paint(z, { type: 'fence', kind: fence }, ring);
  paint(z, { type: 'fence', kind: fence, gate: true }, [g]);
}

// ----- a drawing context that remembers where it drew -----
function recorder(): { ctx: CanvasRenderingContext2D; xs: number[]; ys: number[]; n: () => number } {
  const xs: number[] = [];
  const ys: number[] = [];
  let calls = 0;
  const pt = (x: number, y: number): void => { if (Number.isFinite(x) && Number.isFinite(y)) { xs.push(x); ys.push(y); } };
  const fns: Record<string, (...a: number[]) => void> = {
    moveTo: (x, y) => pt(x, y), lineTo: (x, y) => pt(x, y), quadraticCurveTo: (a, b, x, y) => { pt(a, b); pt(x, y); },
    bezierCurveTo: (a, b, c, d, x, y) => { pt(a, b); pt(c, d); pt(x, y); },
    arc: (x, y) => pt(x, y), ellipse: (x, y) => pt(x, y), fillRect: (x, y, w, h) => { pt(x, y); pt(x + w, y + h); }, strokeRect: (x, y, w, h) => { pt(x, y); pt(x + w, y + h); },
  };
  const ctx = new Proxy({}, {
    get: (_t, p: string) => (fns[p] ? (...a: number[]) => { calls++; fns[p](...a); } : () => undefined),
    set: () => true,
  }) as unknown as CanvasRenderingContext2D;
  return { ctx, xs, ys, n: () => calls };
}

describe('batch 6a: the gate opening', () => {
  it('a fence run that meets a gate stops half way across the tile (in the numbers)', () => {
    const z = rich();
    pen(z, 1, 1, 6, 5, [3, 5]);
    // along the lower side: (2,5) is a fence, (3,5) the gate, (4,5) a fence
    const a = fenceSpans(z.fences, 2, 5);
    const g = fenceSpans(z.fences, 3, 5);
    expect(a.r).toEqual([0, 0.5]);
    expect(g.r).toEqual([0.5, 1]);
    expect(fenceSpans(z.fences, 4, 5).r).toEqual([0, 1]);
    // two gates side by side leave nothing to draw between them
    const w = rich();
    w.fences['4,4'] = { k: 'wood', gate: true };
    w.fences['5,4'] = { k: 'wood', gate: true };
    expect(fenceSpans(w.fences, 4, 4).r).toEqual([0.5, 0.5]);
  });

  it('every gate of a pen, on all four sides and beside a corner, has wall that stops at its posts', () => {
    const z = rich();
    // (x0,y0)-(x1,y1) = 0,0-6,6: gates on the north, east, south and west sides, and one right beside a corner
    const gates: Array<[number, number]> = [[3, 0], [6, 3], [3, 6], [0, 3], [1, 6]];
    for (const g of gates) {
      const w = rich();
      pen(w, 0, 0, 6, 6, g);
      const [gx, gy] = g;
      for (const [dx, dy] of [[-1, 0], [0, -1]]) {
        const nx = gx + dx;
        const ny = gy + dy;
        if (!w.fences[`${nx},${ny}`]) continue;
        // the fence tile before the gate (left or above) draws up to the gate's edge only
        const s = fenceSpans(w.fences, nx, ny);
        const span = dx ? s.r : s.d;
        expect(span?.[1], `gate ${g} from ${nx},${ny}`).toBe(0.5);
      }
      // and the gate draws its own side from half way on
      const own = fenceSpans(w.fences, gx, gy);
      for (const span of [own.r, own.d]) if (span) expect(span[0]).toBe(0.5);
    }
    void z;
  });

  it('the picture of a fence piece that meets a gate does not reach across the gate tile, in every fence kind and wall level', () => {
    const kinds = ['wire', 'wood', 'stone', 'glass', 'aviary', ...Array.from({ length: WALL_MAX }, (_, i) => `wl:${i + 1}:0`), 'wl:2:4', 'wl:3:6', 'wl:4:1', 'wl:5:7'];
    for (const kind of kinds) {
      const full = recorder();
      drawFenceBack(full.ctx, kind, 0, 0, 1, { n: true, w: true });
      const cut = recorder();
      drawFenceBack(cut.ctx, kind, 0, 0, 1, { n: true, w: true, rn: [0, 0.5], rw: [0, 0.5] });
      expect(cut.n(), kind).toBeGreaterThan(0);
      // the whole run reaches the neighbour's middle (x = 32 along the right side, y = 32 along the lower one); the cut one stops by half of it
      expect(Math.max(...full.xs), kind).toBeGreaterThan(28);
      expect(Math.max(...cut.xs), kind).toBeLessThan(20.5);
      expect(Math.max(...cut.ys), kind).toBeLessThan(Math.max(...full.ys) - 6);
      // the far end of a run that starts at the gate (u from 0.5) has nothing in the first half
      const from = recorder();
      drawFenceBack(from.ctx, kind, 0, 0, 1, { n: true, rn: [0.5, 1] });
      expect(Math.min(...from.xs), kind).toBeGreaterThan(9);
      // no post stands in the gate tile: a run cut at half way draws no end post there
      const stub = recorder();
      drawFenceBack(stub.ctx, kind, 0, 0, 1, { n: true, rn: [0, 0] });
      expect(stub.n(), kind).toBe(0);
    }
    // (the front sides of a wall level draw without trouble too)
    const f = recorder();
    drawFenceFront(f.ctx, 'wl:5:2', 0, 0, 1, { e: true, s: true });
    expect(f.n()).toBeGreaterThan(0);
  });
});

describe('batch 6a: the level track', () => {
  it('prices grow and a step costs the price of its level for every unit', () => {
    expect(curve(10, 1.8, 5)).toEqual([0, 0, 10, 18, 32, 58]);
    const tr = track('x', [0, 0, 5, 20], [0, 0, 0, 2]);
    expect(tr.max).toBe(3);
    expect(stepCost(tr, 1, 4)).toBe(20);
    expect(stepCost(tr, 3, 4)).toBeNull();
    expect(quote(tr, 1, 4, 100, 5).why).toBe('ok');
    expect(quote(tr, 1, 4, 10, 5).why).toBe('money');
    expect(quote(tr, 2, 4, 1000, 1).why).toBe('stars');
    expect(quote(tr, 3, 4, 1000, 5).why).toBe('max');
    expect(quote(tr, 1, 0, 1000, 5).why).toBe('none');
  });
  it('the wall track has five levels with growing prices and star needs', () => {
    expect(WALL_TRACK.max).toBe(WALL_MAX);
    for (let l = 3; l <= WALL_MAX; l++) expect(WALL_TRACK.steps[l]).toBeGreaterThan(WALL_TRACK.steps[l - 1]);
    expect(WALL_LEVELS).toHaveLength(WALL_MAX);
    expect(WALL_PALETTE).toHaveLength(WALL_COLOURS);
    expect(new Set(WALL_PALETTE.map((c) => c.hex)).size).toBe(WALL_COLOURS);
  });
});

describe('batch 6a: upgrading the walls of a pen', () => {
  it('walls start basic, an upgrade costs the price of the step for every wall piece (a gate twice) and makes them stronger', () => {
    const z = rich();
    pen(z, 1, 1, 5, 5, [3, 5]);
    const L = layoutOf(z);
    expect(L.exhibits).toHaveLength(1);
    expect(L.exhibits[0].wallLevel).toBe(1);
    const pw = penWall(z, L, L.exhibits[0]);
    expect(pw.tiles.length).toBe(16);
    expect(pw.level).toBe(1);
    const q = upgradeQuote(z, L, 0)!;
    expect(q.to).toBe(2);
    expect(q.cost).toBe(10 * (15 + 2));
    const before = z.dollars;
    const r = upgradeWalls(z, L, 0);
    expect(r.ok).toBe(true);
    expect(before - z.dollars).toBe(170);
    const L2 = layoutOf(z);
    expect(L2.exhibits[0].wallLevel).toBe(2);
    expect(L2.exhibits[0].weakest).toBe(2);
    expect(penWall(z, L2, L2.exhibits[0]).level).toBe(2);
    // the gate is upgraded too
    expect(tileLevel(z, '3,5', z.fences['3,5'])).toBe(2);
    // and so on up to the top
    for (let lv = 3; lv <= WALL_MAX; lv++) {
      const ll = layoutOf(z);
      const u = upgradeWalls(z, ll, 0);
      expect(u.ok, `level ${lv}`).toBe(true);
      expect(layoutOf(z).exhibits[0].wallLevel).toBe(lv);
    }
    expect(upgradeQuote(z, layoutOf(z), 0)!.why).toBe('max');
    expect(upgradeWalls(z, layoutOf(z), 0).ok).toBe(false);
    expect(z.extra.b6a.upgraded).toBeGreaterThan(0);
  });

  it('it is refused without the dollars or the stars, and an undo gives the dollars back', () => {
    const z = rich();
    pen(z, 1, 1, 5, 5, [3, 5]);
    z.dollars = 50;
    const r0 = upgradeWalls(z, layoutOf(z), 0);
    expect(r0.ok).toBe(false);
    expect(z.dollars).toBe(50);
    z.dollars = 100000;
    z.bestStars = 1;
    z.stars = 1;
    expect(upgradeWalls(z, layoutOf(z), 0).ok).toBe(true); // level 2: no stars
    expect(upgradeWalls(z, layoutOf(z), 0).ok).toBe(true); // level 3: one star
    const r = upgradeWalls(z, layoutOf(z), 0);
    expect(r.ok).toBe(false); // level 4 needs two stars
    expect(r.ok === false && r.why).toBe('locked');
    z.bestStars = 5;
    const d = z.dollars;
    const u = upgradeWalls(z, layoutOf(z), 0);
    expect(u.ok).toBe(true);
    expect(z.dollars).toBeLessThan(d);
    if (u.ok) expect(u.undo()).toBe(true);
    expect(z.dollars).toBe(d);
    expect(layoutOf(z).exhibits[0].wallLevel).toBe(3);
  });

  it('a stone wall starts at level 3, a glass or mesh pen has a special wall that is not upgraded', () => {
    const z = rich();
    pen(z, 1, 1, 5, 5, [3, 5], 'stone');
    expect(layoutOf(z).exhibits[0].wallLevel).toBe(3);
    expect(upgradeQuote(z, layoutOf(z), 0)!.to).toBe(4);
    const g = rich();
    for (const [x, y] of ringTiles({ x: 1, y: 1 }, { x: 5, y: 5 })) paint(g, { type: 'fence', kind: 'glass' } as Brush, [[x, y]]);
    const L = layoutOf(g);
    expect(upgradeQuote(g, L, 0)).toBeNull();
    expect(upgradeWalls(g, L, 0).ok).toBe(false);
    expect(L.exhibits[0].wallLevel).toBe(5);
  });

  it('colours: the whole wall takes a colour from the palette (free), and natural gives the basic look back', () => {
    const z = rich();
    pen(z, 1, 1, 5, 5, [3, 5]);
    const before = z.dollars;
    const r = colourWalls(z, layoutOf(z), 0, 6);
    expect(r.ok).toBe(true);
    expect(z.dollars).toBe(before);
    const pw = penWall(z, layoutOf(z), layoutOf(z).exhibits[0]);
    expect(pw.colour).toBe(6);
    expect(Object.keys(z.extra.b6a.walls)).toHaveLength(16);
    // upgrading keeps the colour
    upgradeWalls(z, layoutOf(z), 0);
    expect(z.extra.b6a.walls['1,1']).toEqual({ l: 2, c: 6 });
    // an undo of the colour
    expect(colourWalls(z, layoutOf(z), 0, 6).ok).toBe(false);
    const n = colourWalls(z, layoutOf(z), 0, 0);
    expect(n.ok).toBe(true);
    expect(z.extra.b6a.walls['1,1']).toEqual({ l: 2, c: 0 });
    expect(colourWalls(z, layoutOf(z), 0, 99).ok).toBe(false);
  });

  it('erasing a wall piece or building a new one makes it basic again, and an undo of the erase brings the look back', () => {
    const z = rich();
    pen(z, 1, 1, 5, 5, [3, 5]);
    colourWalls(z, layoutOf(z), 0, 3);
    const e = paint(z, { type: 'erase' }, [[1, 1]]);
    expect(e.ok).toBe(true);
    expect(z.extra.b6a.walls['1,1']).toBeUndefined();
    if (e.ok) e.undo();
    expect(z.fences['1,1']).toBeDefined();
    expect(z.extra.b6a.walls['1,1']).toEqual({ l: 1, c: 3 });
    paint(z, { type: 'fence', kind: 'stone' }, [[1, 1]]);
    expect(z.extra.b6a.walls['1,1']).toBeUndefined();
  });

  it('wall level matters to the animals: big dangerous kinds want iron bars, and a weaker wall lowers their happiness a little', () => {
    const lion = speciesOf('african-lion')!;
    expect(wallNeed(lion)).toBe(4);
    expect(wallNeed(speciesOf('plains-zebra')!)).toBe(3);
    expect(wallNeed(speciesOf('meerkat')!)).toBe(1);
    const z = rich();
    pen(z, 1, 1, 8, 8, [4, 8], 'stone');
    for (let i = 0; i < 2; i++) buyAnimal(z, 'african-lion', 3 + i, 3);
    const an = analyse(z);
    const a = z.animals[0];
    const n0 = an.needs.get(a.id)!;
    expect(n0.wallNeed).toBe(4);
    expect(n0.wallShort).toBe(true);
    expect(n0.weakFence).toBe(false); // stone is already strong enough for the old rule
    upgradeWalls(z, layoutOf(z), 0);
    const n1 = analyse(z).needs.get(a.id)!;
    expect(n1.wallShort).toBe(false);
  });

  it('the saved marks are made safe on reading and dropped when the fence is gone', () => {
    const b = mendB6A({ walls: { '1,2': { l: 9, c: 99 }, bad: { l: 1, c: 1 }, '3,4': 'x', '5,5': { l: 2, c: 3 } }, upgraded: -5, moved: 'x' });
    expect(b.walls['1,2']).toEqual({ l: 5, c: 9 });
    expect(b.walls.bad).toBeUndefined();
    expect(b.walls['3,4']).toBeUndefined();
    expect(b.upgraded).toBe(0);
    expect(mendB6A(null)).toEqual(newB6A());
    expect(mendExtra(undefined).b6a).toEqual(newB6A());
    expect(newExtra().b6a).toEqual(newB6A());
    // an old save (no b6a) is whole, and marks with no fence under them go
    const z = rich();
    pen(z, 1, 1, 5, 5, [3, 5]);
    colourWalls(z, layoutOf(z), 0, 2);
    z.extra.b6a.walls['9,9'] = { l: 3, c: 1 };
    const back = mend(JSON.parse(JSON.stringify(z)));
    expect(back.extra.b6a.walls['9,9']).toBeUndefined();
    expect(back.extra.b6a.walls['1,1']).toEqual({ l: 1, c: 2 });
    const raw = JSON.parse(JSON.stringify(z));
    delete raw.extra.b6a;
    expect(mend(raw).extra.b6a).toEqual(newB6A());
    expect(mend(raw).v).toBe(newZoo(1, 0).v);
  });
});

const sortKeys = (o: Record<string, unknown>): Array<[string, unknown]> => Object.entries(o).sort((a, b) => (a[0] < b[0] ? -1 : 1));
const shot = (z: Zoo): string => JSON.stringify({ g: sortKeys(z.ground), f: sortKeys(z.fences), i: z.items, w: sortKeys(z.extra.b6a.walls), a: z.animals.map((a) => [Math.round(a.x * 100) / 100, Math.round(a.y * 100) / 100]) });

describe('batch 6a: moving a whole enclosure', () => {
  function stocked(): Zoo {
    const z = rich();
    z.land = ['0,0', '1,0', '0,1', '1,1'];
    pen(z, 1, 1, 7, 6, [4, 6]);
    place(z, 'tree-acacia', 2, 2);
    place(z, 'log-hollow', 5, 4);
    buyAnimal(z, 'plains-zebra', 3, 4);
    buyAnimal(z, 'plains-zebra', 4, 4);
    paint(z, { type: 'ground', terrain: 'savanna' }, [[2, 4], [3, 4], [4, 5]]);
    colourWalls(z, layoutOf(z), 0, 5);
    upgradeWalls(z, layoutOf(z), 0);
    return z;
  }
  const plan = (z: Zoo): MovePlan => { const p = planMove(z, layoutOf(z), 0); if (!isPlan(p)) throw new Error(p.why); return p; };

  it('lifts the ground, the wall with its gate, the things and the animals as one piece', () => {
    const z = stocked();
    const p = plan(z);
    expect(p.inner.length).toBe(5 * 4);
    expect(p.walls.length).toBe(7 * 2 + 4 * 2 - 0);
    expect(p.walls.every((t) => t.moves)).toBe(true);
    expect(p.items).toHaveLength(2);
    expect(p.animals).toHaveLength(2);
    expect([p.x0, p.y0, p.w, p.h]).toEqual([1, 1, 7, 6]);
    expect(boxAfter(p, 1)).toEqual({ w: 6, h: 7 });
  });

  it('moves it to a free place: the old place is empty, the new one has the pen, the animals are inside, the walls keep level and colour', () => {
    const z = stocked();
    const before = z.dollars;
    const L = layoutOf(z);
    const p = plan(z);
    const s: Spot = { ox: 13, oy: 1, rot: 0 };
    expect(check(z, L, p, s)).toBeNull();
    const r = moveEnclosure(z, 0, s);
    expect(r.ok).toBe(true);
    expect(z.dollars).toBe(before);
    expect(z.fences['1,1']).toBeUndefined();
    expect(z.fences['13,1']).toBeDefined();
    expect(z.fences['16,6']?.gate).toBe(true);
    expect(z.extra.b6a.walls['13,1']).toEqual({ l: 2, c: 5 });
    expect(z.extra.b6a.walls['1,1']).toBeUndefined();
    const L2 = layoutOf(z);
    expect(L2.exhibits).toHaveLength(1);
    const ex = L2.exhibits[0];
    expect(ex.tiles).toHaveLength(20);
    expect(ex.gates).toHaveLength(1);
    expect(ex.items).toHaveLength(2);
    expect(ex.wallLevel).toBe(2);
    for (const a of z.animals) expect(L2.ex[(Math.floor(a.y) - L2.minY) * L2.w + (Math.floor(a.x) - L2.minX)]).toBe(0);
    expect(Object.values(z.ground).filter((g) => g === 'savanna')).toHaveLength(3);
    expect(z.ground['14,4']).toBe('savanna');
    expect(z.ground['2,4']).toBeUndefined();
    expect(z.extra.b6a.moved).toBe(1);
  });

  it('a quarter turn turns the pen about: ground, gate side, things and animals stay inside and the footprints turn', () => {
    const z = stocked();
    const p = plan(z);
    const turned = turnSpot(p, homeSpot(p));
    expect(turned.rot).toBe(1);
    const L = layoutOf(z);
    expect(check(z, L, p, turned)).toBeNull();
    const logBefore = z.items.find((i) => i.kind === 'log-hollow')!;
    const was = { f: Boolean(logBefore.f) };
    const r = moveEnclosure(z, 0, turned);
    expect(r.ok).toBe(true);
    const L2 = layoutOf(z);
    expect(L2.exhibits).toHaveLength(1);
    const ex = L2.exhibits[0];
    expect(ex.tiles).toHaveLength(20);
    // the box is 6 across and 7 down now
    const xs = Object.keys(z.fences).map((k) => Number(k.split(',')[0]));
    const ys = Object.keys(z.fences).map((k) => Number(k.split(',')[1]));
    expect(Math.max(...xs) - Math.min(...xs) + 1).toBe(6);
    expect(Math.max(...ys) - Math.min(...ys) + 1).toBe(7);
    expect(Boolean(logBefore.f)).toBe(!was.f);
    for (const a of z.animals) expect(L2.ex[(Math.floor(a.y) - L2.minY) * L2.w + (Math.floor(a.x) - L2.minX)]).toBe(0);
    for (const it of ex.items) expect(it).toBeDefined();
    // four turns bring it back to how it was
    const f4 = rich();
    f4.land = z.land;
    const p4 = plan(stocked());
    let s = homeSpot(p4);
    for (let i = 0; i < 4; i++) s = turnSpot(p4, s);
    expect(s.rot).toBe(0);
    expect([s.ox, s.oy]).toEqual([p4.x0, p4.y0]);
  });

  it('is refused on a path, on another pen or thing, on the entrance and on land that is not yours', () => {
    const z = stocked();
    const L = layoutOf(z);
    const p = plan(z);
    paint(z, { type: 'path', kind: 'stone' }, [[14, 3]]);
    expect(check(z, layoutOf(z), p, { ox: 13, oy: 1, rot: 0 })).toBe('path');
    expect(check(z, L, p, { ox: 40, oy: 40, rot: 0 })).toBe('land');
    pen(z, 14, 8, 18, 11, [16, 11]);
    const L2 = layoutOf(z);
    const p2 = planMove(z, L2, L2.ex[(3 - L2.minY) * L2.w + (3 - L2.minX)]);
    expect(isPlan(p2)).toBe(true);
    if (isPlan(p2)) {
      expect(check(z, L2, p2, { ox: 14, oy: 7, rot: 0 })).toBe('taken');
      expect(check(z, L2, p2, { ox: p2.x0, oy: p2.y0, rot: 0 })).toBe('same');
      expect(check(z, L2, p2, { ox: ENTRANCE.x - 2, oy: ENTRANCE.y - 3, rot: 0 })).not.toBeNull();
    }
    const refused = moveEnclosure(z, L2.ex[(3 - L2.minY) * L2.w + (3 - L2.minX)], { ox: 14, oy: 7, rot: 0 });
    expect(refused.ok).toBe(false);
  });

  it('a pen can be put down overlapping where it was (a step of one tile)', () => {
    const z = stocked();
    const p = plan(z);
    const s = { ox: p.x0 + 1, oy: p.y0, rot: 0 };
    expect(check(z, layoutOf(z), p, s)).toBeNull();
    expect(moveEnclosure(z, 0, s).ok).toBe(true);
    expect(layoutOf(z).exhibits[0].tiles).toHaveLength(20);
    expect(z.fences['2,1']).toBeDefined();
    expect(z.fences['1,1']).toBeUndefined();
  });

  it('a wall shared with another pen stays, and the moved pen gets a copy', () => {
    const z = rich();
    z.land = ['0,0', '1,0', '0,1', '1,1'];
    pen(z, 1, 1, 5, 5, [3, 5]);
    // a second pen that shares the east wall of the first (x = 5)
    for (const [x, y] of ringTiles({ x: 5, y: 1 }, { x: 9, y: 5 })) if (!z.fences[`${x},${y}`]) paint(z, { type: 'fence', kind: 'wood' }, [[x, y]]);
    paint(z, { type: 'fence', kind: 'wood', gate: true }, [[7, 5]]);
    delete z.paths['7,5'];
    const L = layoutOf(z);
    expect(L.exhibits).toHaveLength(2);
    const left = L.ex[(2 - L.minY) * L.w + (2 - L.minX)];
    const p = planMove(z, L, left);
    expect(isPlan(p)).toBe(true);
    if (!isPlan(p)) return;
    const shared = p.walls.filter((t) => !t.moves);
    expect(shared.length).toBeGreaterThan(0);
    const r = moveEnclosure(z, left, { ox: 11, oy: 7, rot: 0 });
    expect(r.ok).toBe(true);
    // the other pen is still closed
    const L2 = layoutOf(z);
    expect(L2.exhibits).toHaveLength(2);
    for (const e of L2.exhibits) expect(e.tiles.length).toBeGreaterThan(8);
    expect(z.fences['5,3']).toBeDefined();
  });

  it('an undo puts everything back exactly, and is refused when something was built in the way since', () => {
    const z = stocked();
    const snapshot = shot(z);
    const r = moveEnclosure(z, 0, { ox: 13, oy: 1, rot: 0 });
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.undo()).toBe(true);
    expect(shot(z)).toBe(snapshot);
    // and a turned move comes back too
    const t = moveEnclosure(z, 0, turnSpot(plan(z), homeSpot(plan(z))));
    expect(t.ok).toBe(true);
    if (t.ok) expect(t.undo()).toBe(true);
    expect(shot(z)).toBe(snapshot);
    const m = moveEnclosure(z, 0, { ox: 13, oy: 1, rot: 0 });
    expect(m.ok).toBe(true);
    delete z.fences['13,1'];
    if (m.ok) expect(m.undo()).toBe(false);
  });

  it('the picture of a lifted pen is a copy: the zoo itself is not touched', () => {
    const z = stocked();
    const raw = JSON.stringify(z);
    const p = plan(z);
    const v = viewOf(z, p, { ox: 13, oy: 1, rot: 0 });
    expect(JSON.stringify(z)).toBe(raw);
    expect(v.fences['13,1']).toBeDefined();
    expect(v.fences['1,1']).toBeUndefined();
    expect(v.extra.b6a.walls['13,1']).toEqual({ l: 2, c: 5 });
    expect(v.animals[0].x).toBeGreaterThan(12);
    expect(layoutOf(v).exhibits).toHaveLength(1);
  });

  it('points and tiles turn together: four quarter turns are the identity and an animal stays in the same tile as its ground', () => {
    const z = stocked();
    const p = plan(z);
    let s: Spot = homeSpot(p);
    const tile = mapTile(p, s);
    const pt = mapPoint(p, s);
    expect(tile(3, 3)).toEqual([3, 3]);
    expect(pt(3.5, 3.5)).toEqual([3.5, 3.5]);
    s = turnSpot(p, s);
    const t1 = mapTile(p, s)(3, 3);
    const q1 = mapPoint(p, s)(3.5, 3.5);
    expect([Math.floor(q1[0]), Math.floor(q1[1])]).toEqual(t1);
  });

  it('a pen with an open side (it leans on the edge of the land) cannot be moved', () => {
    const z = rich();
    z.land = ['0,0'];
    // a wall of fence with a gap at the edge: the pen is closed by the end of the land, not by its own wall
    for (const [x, y] of ringTiles({ x: 8, y: 8 }, { x: 11, y: 11 })) paint(z, { type: 'fence', kind: 'wood' }, [[x, y]]);
    paint(z, { type: 'erase' }, [[11, 9]]);
    const L = layoutOf(z);
    const any = L.exhibits.length;
    if (any) { const p = planMove(z, L, 0); expect(isPlan(p)).toBe(false); }
  });
});

describe('batch 6a: the words', () => {
  it('every new word is in Afrikaans and English, and the shown words are not in the spoken list', () => {
    for (const [k, v] of Object.entries(B6A_UI)) {
      expect(v.af.length, k).toBeGreaterThan(2);
      expect(v.en.length, k).toBeGreaterThan(2);
      expect(ZOO_UI[k as keyof typeof ZOO_UI], k).toBeDefined();
    }
    for (const c of WALL_PALETTE) expect(c.af && c.en).toBeTruthy();
    for (const l of WALL_LEVELS) expect(l.af && l.en && l.about.af && l.about.en).toBeTruthy();
  });
});
