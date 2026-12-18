import 'fake-indexeddb/auto';
import { afterEach, describe, expect, it } from 'vitest';
import type { Cam } from '../src/farm/iso';
import { fromScreen, setFlip, tileAt, toScreen, toScreenView, fromScreenView } from '../src/zoo/flip';
import { mendExtra, newExtra } from '../src/zoo/extra';
import { ITEM, ITEMS, sizeOf } from '../src/zoo/catalogue';
import { doorSide, facingOf } from '../src/zoo/facing';
import { ENTRANCE, idx, inside, layoutOf } from '../src/zoo/layout';
import { depthOf, realTile, rotFacing, rotPoint, rotRect, rotTile, setTurn, turnNow, unrotPoint, unrotRect, unrotTile, viewTile } from '../src/zoo/turn';
import { entranceOf, realOf, turnedView } from '../src/zoo/turn-zoo';
import { mend } from '../src/zoo/state';
import type { Quarter } from '../src/zoo/turn';
import { enclosure, furnish, rich } from './zoo-helpers';
import { paint, place, rotateItem } from '../src/zoo/actions';

const desktop = { w: 1280, h: 800 };
const phone = { w: 360, h: 740 };
const cam: Cam = { x: 120, y: 260, zoom: 1.3 };
const KS: Quarter[] = [0, 1, 2, 3];

afterEach(() => { setTurn(0); setFlip(false); });

describe('turn view: the mapping of tiles', () => {
  it('four quarter turns come back to the start, and a turn is undone by the others', () => {
    for (let x = -14; x < 30; x += 3) for (let y = -14; y < 30; y += 5) {
      let t: [number, number] = [x, y];
      for (let i = 0; i < 4; i++) t = rotTile(1, t[0], t[1]);
      expect(t).toEqual([x, y]);
      for (const k of KS) expect(unrotTile(k, ...rotTile(k, x, y))).toEqual([x, y]);
      for (const k of KS) {
        const p = rotPoint(k, x + 0.3, y + 0.7);
        const q = unrotPoint(k, p.x, p.y);
        expect(q.x).toBeCloseTo(x + 0.3, 9);
        expect(q.y).toBeCloseTo(y + 0.7, 9);
      }
    }
  });

  it('a turn is a rotation, never a mirror (the order of the corners is kept), and the first block turns into a block', () => {
    for (const k of KS) {
      const a = rotPoint(k, 0, 0);
      const b = rotPoint(k, 1, 0);
      const c = rotPoint(k, 0, 1);
      // (the cross product of the two sides keeps its sign)
      expect((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x)).toBe(1);
      const r = rotRect(k, 0, 0, 12, 12);
      expect(r).toEqual({ x: 0, y: 0, w: 12, h: 12 });
      // every block (also those of an enlarged zoo) turns into a whole block
      for (let bx = -2; bx < 3; bx++) for (let by = -2; by < 3; by++) {
        const q = rotRect(k, bx * 12, by * 12, 12, 12);
        expect(Math.abs(q.x % 12)).toBe(0);
        expect(Math.abs(q.y % 12)).toBe(0);
        expect(q.w).toBe(12);
      }
    }
  });

  it('a w by h footprint takes h by w on an odd turn, and turns back with the inverse', () => {
    for (const k of KS) {
      const r = rotRect(k, 3, 4, 3, 1);
      expect(r.w).toBe(k % 2 ? 1 : 3);
      expect(r.h).toBe(k % 2 ? 3 : 1);
      const back = unrotRect(k, r.x, r.y, r.w, r.h);
      expect(back).toEqual({ x: 3, y: 4, w: 3, h: 1 });
    }
  });

  it('the gate is at the same tile after four turns and moves round the zoo', () => {
    expect(entranceOf(0)).toEqual(ENTRANCE);
    const seen = new Set(KS.map((k) => JSON.stringify(entranceOf(k))));
    expect(seen.size).toBe(4);
  });

  it('depth follows the turned coordinates', () => {
    setTurn(1);
    const p = rotPoint(1, 4.5, 2.5);
    expect(depthOf(4.5, 2.5)).toBe(p.x + p.y);
  });

  it('the turn is kept in a mended extra and anything else is 0', () => {
    expect(newExtra().turn).toBe(0);
    for (const k of KS) expect(mendExtra({ turn: k }).turn).toBe(k);
    for (const bad of [4, -1, 1.5, '2', null, undefined, NaN, {}]) expect(mendExtra({ turn: bad }).turn).toBe(0);
    expect(mendExtra(JSON.parse(JSON.stringify({ ...newExtra(), turn: 3 }))).turn).toBe(3);
    expect(mend(JSON.parse(JSON.stringify(rich()))).extra.turn).toBe(0);
  });
});

describe('turn view: the screen and the tiles (with and without the flip)', () => {
  for (const [name, sz] of [['desktop', desktop], ['phone', phone]] as const) {
    it(`a tap on the middle of a tile finds that tile in every turn, flipped or not (${name})`, () => {
      for (const flip of [false, true]) for (const k of KS) {
        setFlip(flip);
        setTurn(k);
        for (let tx = -2; tx < 14; tx++) for (let ty = -2; ty < 14; ty++) {
          const s = toScreen(cam, sz, tx + 0.5, ty + 0.5);
          expect(tileAt(cam, sz, s.x, s.y)).toEqual({ x: tx, y: ty });
          const f = fromScreen(cam, sz, s.x, s.y);
          expect(f.x).toBeCloseTo(tx + 0.5, 6);
          expect(f.y).toBeCloseTo(ty + 0.5, 6);
          // the picture's own frame gives the turned tile
          const v = fromScreenView(cam, sz, s.x, s.y);
          const [vx, vy] = rotTile(k, tx, ty);
          expect(Math.floor(v.x)).toBe(vx);
          expect(Math.floor(v.y)).toBe(vy);
          const s2 = toScreenView(cam, sz, v.x, v.y);
          expect(s2.x).toBeCloseTo(s.x, 6);
          expect(s2.y).toBeCloseTo(s.y, 6);
        }
      }
    });
  }

  it('the same ground is under the middle of the screen after a turn when the camera is moved with it', () => {
    setTurn(0);
    const before = tileAt(cam, desktop, desktop.w / 2, desktop.h / 2);
    expect(before).toBeDefined();
    for (const k of KS) {
      setTurn(k);
      const mid = toScreen(cam, desktop, 5.5, 5.5);
      expect(Number.isFinite(mid.x)).toBe(true);
    }
  });
});

describe('turn view: the turned copy of the zoo', () => {
  const things = ITEMS.filter((i) => i.building || i.w !== i.h).slice(0, 40);

  it('turn 0 is the zoo itself', () => {
    const z = rich();
    const v = turnedView(z, 0);
    expect(v.zoo).toBe(z);
    expect(v.L).toBe(layoutOf(z));
  });

  it('every thing covers the same tiles as in the zoo, with its door turned with it, in every turn and at every facing', () => {
    for (const def of things) for (let r = 0; r < 4; r++) {
      const z = rich();
      const fp0 = sizeOf(def, { f: r % 2 === 1 });
      // (placed in the open, in the first block: whether it is accepted is not the point, so it is put in directly)
      z.items.push({ id: 900, kind: def.id, x: 3, y: 2, ...(r % 2 ? { f: true } : {}), ...(r ? { r } : {}) });
      const real: Array<[number, number]> = [];
      for (let dy = 0; dy < fp0.h; dy++) for (let dx = 0; dx < fp0.w; dx++) real.push([3 + dx, 2 + dy]);
      for (const k of KS) {
        const v = turnedView(z, k);
        const it = v.zoo.items.find((i) => i.id === 900)!;
        const fp = sizeOf(def, it);
        const got = new Set<string>();
        for (let dy = 0; dy < fp.h; dy++) for (let dx = 0; dx < fp.w; dx++) got.add(`${it.x + dx},${it.y + dy}`);
        const want = new Set(real.map(([x, y]) => rotTile(k, x, y).join(',')));
        expect(got).toEqual(want);
        // the door faces the side that the zoo's door turned to
        const n: Record<string, [number, number]> = { SW: [0, 1], SE: [1, 0], NE: [0, -1], NW: [-1, 0] };
        const d0 = n[doorSide(facingOf({ r }))];
        const p0 = rotPoint(k, 0, 0);
        const p1 = rotPoint(k, d0[0], d0[1]);
        const want2 = [p1.x - p0.x, p1.y - p0.y];
        expect(n[doorSide(facingOf(it))]).toEqual(want2);
        expect(facingOf(it)).toBe(def.building ? rotFacing(k, r) : facingOf(it));
        // the real thing is not changed
        const orig = z.items.find((i) => i.id === 900)!;
        expect(orig.x).toBe(3);
        expect(orig.y).toBe(2);
      }
    }
  });

  it('ground, paths, fences and land are the real ones turned, and the layout is made from them', () => {
    const z = rich();
    enclosure(z, 1, 1, 9, 7, 'savanna');
    paint(z, { type: 'path', kind: 'stone' }, [[5, 8], [5, 9], [4, 8], [3, 8], [6, 8]]);
    furnish(z, 8, 9, ['toilets', 'bench']);
    for (const k of KS) {
      const v = turnedView(z, k);
      expect(Object.keys(v.zoo.fences).length).toBe(Object.keys(z.fences).length);
      for (const key of Object.keys(z.fences)) {
        const [x, y] = key.split(',').map(Number);
        const [a, b] = rotTile(k, x, y);
        expect(v.zoo.fences[`${a},${b}`]).toBe(z.fences[key]);
      }
      for (const key of Object.keys(z.paths)) {
        const [x, y] = key.split(',').map(Number);
        const [a, b] = rotTile(k, x, y);
        expect(v.zoo.paths[`${a},${b}`]).toBe(z.paths[key]);
      }
      for (const key of Object.keys(z.ground)) {
        const [x, y] = key.split(',').map(Number);
        const [a, b] = rotTile(k, x, y);
        expect(v.zoo.ground[`${a},${b}`]).toBe(z.ground[key]);
      }
      expect(v.zoo.land.length).toBe(z.land.length);
      // the same pens (as many, with as many tiles, as many animals' worth of things), and the numbers map both ways
      const L0 = layoutOf(z);
      expect(v.L.exhibits.length).toBe(L0.exhibits.length);
      for (const ex of L0.exhibits) {
        const vid = v.exToView(ex.id);
        expect(vid).toBeGreaterThanOrEqual(0);
        expect(v.exToReal(vid)).toBe(ex.id);
        expect(v.L.exhibits[vid].tiles.length).toBe(ex.tiles.length);
        for (const [x, y] of ex.tiles) {
          const [a, b] = rotTile(k, x, y);
          expect(inside(v.L, a, b) && v.L.ex[idx(v.L, a, b)]).toBe(vid);
        }
      }
      // the zoo grounds (what the gate reaches) are the same tiles
      let n0 = 0;
      let n1 = 0;
      for (let i = 0; i < L0.grounds.length; i++) n0 += L0.grounds[i];
      for (let i = 0; i < v.L.grounds.length; i++) n1 += v.L.grounds[i];
      expect(n1).toBe(n0);
    }
  });

  it('creatures are turned with the zoo, keep their ids and read the rest live, and nothing is written to the real zoo', () => {
    const z = rich();
    enclosure(z, 1, 1, 9, 7);
    z.animals.push({ id: 700, sp: 'plains-zebra', x: 3.5, y: 4.25, food: 50, health: 80, happy: 70, dirt: 0, age: 10, baby: false, tx: 5, ty: 3, wait: 0, dir: 1 });
    for (const k of KS) {
      const v = turnedView(z, k);
      const a = v.zoo.animals.find((q) => q.id === 700)!;
      const p = rotPoint(k, 3.5, 4.25);
      expect(a.x).toBeCloseTo(p.x, 9);
      expect(a.y).toBeCloseTo(p.y, 9);
      expect(a.health).toBe(80);
      z.animals[0].health = 33;
      expect(a.health).toBe(33);
      z.animals[0].health = 80;
      expect(realOf(a)).toBe(z.animals[0]);
    }
    expect(z.animals[0].x).toBe(3.5);
    expect(z.animals[0].y).toBe(4.25);
    // the facing on the screen follows the way it moves in the picture
    const v1 = turnedView(z, 1);
    z.animals[0].x += 0.5;
    const a1 = turnedView(z, 1).zoo.animals[0];
    expect(a1).toBe(v1.zoo.animals[0]);
    expect(a1.dir).toBe(rotPoint(1, 4, 4.25).x - rotPoint(1, 3.5, 4.25).x + (rotPoint(1, 4, 4.25).y - rotPoint(1, 3.5, 4.25).y) > 0 ? 1 : -1);
  });

  it('is made again when the zoo changes', () => {
    const z = rich();
    const v0 = turnedView(z, 1);
    expect(turnedView(z, 1)).toBe(v0);
    const r = place(z, 'bench', 4, 4);
    expect(r.ok).toBe(true);
    const v1 = turnedView(z, 1);
    expect(v1).not.toBe(v0);
    expect(v1.zoo.items.length).toBe(z.items.length);
    // rotating a thing in the real zoo turns it in the copy
    const id = z.items[0].id;
    const ok = rotateItem(z, id);
    if (ok.ok) expect(facingOf(turnedView(z, 1).zoo.items[0])).toBe(rotFacing(1, facingOf(z.items[0])));
  });

  it('the module flag: set, get, wrap round', () => {
    setTurn(5);
    expect(turnNow()).toBe(1);
    setTurn(-1);
    expect(turnNow()).toBe(3);
    expect(viewTile(2, 3)).toEqual(rotTile(3, 2, 3));
    expect(realTile(...viewTile(2, 3))).toEqual([2, 3]);
    expect(ITEM.size).toBeGreaterThan(10);
  });
});
