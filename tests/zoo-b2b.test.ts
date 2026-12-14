import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { toIso, type Cam } from '../src/farm/iso';
import { seasonOf, weatherOf } from '../src/zoo/day';
import { SPECIES } from '../src/zoo/data';
import { MAX_SHIFT, comfortOf } from '../src/zoo/climate';
import { flipped, fromScreen, mirrorX, onFlip, pan, setFlip, tileAt, toScreen, zoomAt } from '../src/zoo/flip';
import { mendExtra, newExtra } from '../src/zoo/extra';
import { mend, newZoo } from '../src/zoo/state';
import { GARMENTS, GARMENT, SLOTS, buyGarment, howToGet, mendDress, owns, wear } from '../src/zoo/wardrobe';
import { TROPHIES, trophyKey } from '../src/zoo/trophies';
import { drawMeerkat, MEERKAT_H, MEERKAT_W } from '../src/zoo/art';
import { drawCharm, drawGlasses, drawHat, drawScarf } from '../src/zoo/art/guide-wear';
import { SPECKS, repaint, windOf } from '../src/zoo/weather';
import { ITEM } from '../src/zoo/catalogue';
import { place } from '../src/zoo/actions';
import { newParty, stepZoo } from '../src/zoo/sim';
import { enclosure, furnish, animals, rich } from './zoo-helpers';
import { paint } from '../src/zoo/actions';

const size = { w: 1280, h: 800 };
const phone = { w: 360, h: 740 };
const cam: Cam = { x: 120, y: 260, zoom: 1.3 };

describe('flip view: the screen and the tiles', () => {
  it('is off by default and flips back', () => {
    expect(flipped()).toBe(false);
    setFlip(true);
    expect(flipped()).toBe(true);
    expect(mirrorX(100, size)).toBe(1180);
    setFlip(false);
    expect(mirrorX(100, size)).toBe(100);
  });

  for (const [name, sz] of [['desktop', size], ['phone', phone]] as const) {
    it(`a tap on the middle of a tile finds that tile, flipped or not (${name})`, () => {
      for (const on of [false, true]) {
        setFlip(on);
        for (let tx = 0; tx < 12; tx++) for (let ty = 0; ty < 12; ty++) {
          const s = toScreen(cam, sz, tx + 0.5, ty + 0.5);
          if (s.x < 0 || s.x > sz.w || s.y < 0 || s.y > sz.h) continue;
          expect(tileAt(cam, sz, s.x, s.y)).toEqual({ x: tx, y: ty });
          const f = fromScreen(cam, sz, s.x, s.y);
          expect(f.x).toBeCloseTo(tx + 0.5, 6);
          expect(f.y).toBeCloseTo(ty + 0.5, 6);
        }
      }
      setFlip(false);
    });

    it(`a flipped tile stands where the mirror image of the plain one stands (${name})`, () => {
      for (const [tx, ty] of [[0, 0], [3, 7], [11, 2], [6, 6]]) {
        setFlip(false);
        const a = toScreen(cam, sz, tx + 0.5, ty + 0.5);
        setFlip(true);
        const b = toScreen(cam, sz, tx + 0.5, ty + 0.5);
        expect(b.x).toBeCloseTo(sz.w - a.x, 6);
        expect(b.y).toBeCloseTo(a.y, 6);
      }
      setFlip(false);
    });
  }

  it('a tap left of the middle picks the tile that is right of the middle when it is not flipped', () => {
    const px = 200;
    setFlip(false);
    const plain = tileAt(cam, size, size.w - px, 400);
    setFlip(true);
    expect(tileAt(cam, size, px, 400)).toEqual(plain);
    setFlip(false);
  });

  it('the entrance is under the finger in both orientations', () => {
    for (const on of [false, true]) {
      setFlip(on);
      const e = toScreen({ x: toIso(6.5, 12.5).x, y: toIso(6.5, 12.5).y, zoom: 1 }, size, 6.5, 12.5);
      expect(e.x).toBeCloseTo(size.w / 2, 6);
      expect(tileAt({ x: toIso(6.5, 12.5).x, y: toIso(6.5, 12.5).y, zoom: 1 }, size, e.x, e.y)).toEqual({ x: 6, y: 12 });
    }
    setFlip(false);
  });

  it('dragging moves the ground with the finger and zooming keeps the ground under the fingers', () => {
    for (const on of [false, true]) {
      setFlip(on);
      const before = fromScreen(cam, size, 640, 400);
      const dragged = pan(cam, 50, 20);
      const after = fromScreen(dragged, size, 690, 420);
      expect(after.x).toBeCloseTo(before.x, 6);
      expect(after.y).toBeCloseTo(before.y, 6);
      const zoomed = zoomAt(cam, size, 300, 250, 1.4);
      const a = fromScreen(cam, size, 300, 250);
      const b = fromScreen(zoomed, size, 300, 250);
      expect(b.x).toBeCloseTo(a.x, 6);
      expect(b.y).toBeCloseTo(a.y, 6);
    }
    setFlip(false);
  });

  it('tells the pictures to be made again when the view is flipped (signs, shadows)', () => {
    let n = 0;
    const off = onFlip(() => n++);
    setFlip(true);
    setFlip(true);
    setFlip(false);
    off();
    expect(n).toBe(2);
  });

  it('is saved with the zoo and old saves are not flipped', () => {
    expect(newExtra().flip).toBe(false);
    const z = newZoo(3);
    z.extra.flip = true;
    expect(mend(JSON.parse(JSON.stringify(z))).extra.flip).toBe(true);
    expect(mend({ v: 6, land: ['0,0'], paths: {}, animals: [] }).extra.flip).toBe(false);
    expect(mendExtra({ flip: 'yes' }).flip).toBe(false);
  });
});

describe('the meerkat wardrobe', () => {
  it('has af and en names, one id each, and every trophy it names exists', () => {
    expect(new Set(GARMENTS.map((g) => g.id)).size).toBe(GARMENTS.length);
    const tro = new Set(TROPHIES.map((t) => t.id));
    for (const g of GARMENTS) {
      expect(g.af.length).toBeGreaterThan(2);
      expect(g.en.length).toBeGreaterThan(2);
      expect(SLOTS).toContain(g.slot);
      if (g.unlock.kind === 'trophy') expect(tro.has(g.unlock.id)).toBe(true);
    }
    for (const s of SLOTS) expect(GARMENTS.filter((g) => g.slot === s).length).toBeGreaterThanOrEqual(3);
  });

  it('starts with the red scarf and nothing else, and mends odd saves', () => {
    expect(newExtra().dress).toEqual({ scarf: 'red' });
    expect(mendDress({ hat: 'crown', scarf: 'glasses-sun', glasses: 'cap', charm: '' })).toEqual({ hat: 'crown', scarf: 'red', charm: '' });
    expect(mendDress(null)).toEqual({ scarf: 'red' });
    expect(mendDress({ hat: 'cap', scarf: '' })).toEqual({ hat: 'cap', scarf: '' });
    expect(mendExtra({ bought: ['cap', 'nonsense', 3] }).bought).toEqual(['cap']);
  });

  it('is unlocked by trophies and goal trophies, or bought with dollars', () => {
    const z = newZoo(5);
    z.dollars = 50;
    expect(owns(z, 'red')).toBe(true);
    expect(owns(z, 'crown')).toBe(false);
    expect(wear(z, 'crown')).toEqual({ ok: false, why: 'locked' });
    z.stickers.push(trophyKey('star-5'));
    expect(owns(z, 'crown')).toBe(true);
    expect(wear(z, 'crown')).toEqual({ ok: true });
    expect(z.extra.dress.hat).toBe('crown');
    // goal trophies
    expect(owns(z, 'goalstar')).toBe(false);
    z.stickers.push('trophy-goal-a', 'trophy-goal-b', 'trophy-goal-c');
    expect(owns(z, 'goalstar')).toBe(true);
    // buying
    expect(howToGet(z, 'cap')).toEqual({ kind: 'price', dollars: 20 });
    expect(buyGarment(z, 'cap')).toEqual({ ok: true });
    expect(z.dollars).toBe(30);
    expect(z.extra.dress.hat).toBe('cap');
    expect(buyGarment(z, 'cap')).toEqual({ ok: false, why: 'owned' });
    z.dollars = 5;
    expect(buyGarment(z, 'sun')).toEqual({ ok: false, why: 'poor' });
    expect(z.dollars).toBe(5);
    expect(buyGarment(z, 'top')).toEqual({ ok: false, why: 'locked' });
    expect(buyGarment(z, 'nope')).toEqual({ ok: false, why: 'unknown' });
    expect(howToGet(z, 'cap')).toBeNull();
  });

  it('keeps the choice in the save, and a garment taken off stays off', () => {
    const z = newZoo(6);
    z.dollars = 500;
    buyGarment(z, 'sun');
    buyGarment(z, 'bow');
    wear(z, '', 'scarf');
    const back = mend(JSON.parse(JSON.stringify(z)));
    expect(back.extra.dress).toEqual({ glasses: 'sun', charm: 'bow', scarf: '' });
    expect(back.extra.bought).toEqual(['sun', 'bow']);
    expect(owns(back, 'sun')).toBe(true);
    wear(z, 'red');
    expect(z.extra.dress.scarf).toBe('red');
  });

  it('draws every garment with balanced save/restore, and the dressed meerkat is more than the plain one', () => {
    const count = (f: (g: CanvasRenderingContext2D) => void) => {
      let depth = 0; let calls = 0;
      const props: Record<string, unknown> = {};
      const ctx = new Proxy(props, {
        get(t, k: string) { if (k in t) return t[k]; return () => { calls++; if (k === 'save') depth++; if (k === 'restore') depth--; if (k === 'createLinearGradient' || k === 'createRadialGradient') return { addColorStop() {} }; }; },
        set(t, k: string, v) { t[k] = v; return true; },
      }) as unknown as CanvasRenderingContext2D;
      f(ctx);
      expect(depth).toBe(0);
      return calls;
    };
    for (const g of GARMENTS) {
      const n = count((c) => (g.slot === 'hat' ? drawHat(c, g.id) : g.slot === 'glasses' ? drawGlasses(c, g.id) : g.slot === 'scarf' ? drawScarf(c, g.id) : drawCharm(c, g.id)));
      expect(n, g.id).toBeGreaterThan(3);
    }
    const plain = count((c) => drawMeerkat(c, MEERKAT_W / 2, MEERKAT_H - 6, 1, { t: 1, talk: false }));
    const dressed = count((c) => drawMeerkat(c, MEERKAT_W / 2, MEERKAT_H - 6, 1, { t: 1, talk: true }, { hat: 'crown', glasses: 'star', scarf: 'rainbow', charm: 'medal' }));
    expect(dressed).toBeGreaterThan(plain + 20);
    expect(GARMENT.size).toBe(GARMENTS.length);
  });
});

describe('weather: what it does to the creatures', () => {
  const dayWith = (pick: (z: { seed: number }, d: number) => boolean, from = 1): number => {
    for (let d = from; d < from + 400; d++) if (pick({ seed: 7 }, d)) return d;
    throw new Error('no such day');
  };
  const rainDay = dayWith((z, d) => weatherOf(z, d) === 'rain' && seasonOf(d) === 1);
  const winterDay = dayWith((z, d) => seasonOf(d) === 3 && weatherOf(z, d) !== 'snow');
  const snowDay = dayWith((z, d) => weatherOf(z, d) === 'snow');
  const sunDay = dayWith((z, d) => weatherOf(z, d) === 'sun' && seasonOf(d) === 1);
  const mildSpring = dayWith((z, d) => weatherOf(z, d) === 'sun' && seasonOf(d) === 0);
  const zd = (d: number) => ({ seed: 7, day: d });

  it('warm-home animals mind the cold and the rain (less with a shelter), cold-home animals love snow', () => {
    const warm = { habitat: 'savanna' } as const;
    const cold = { habitat: 'arctic' } as const;
    expect(comfortOf(zd(snowDay), warm, false, true)).toMatchObject({ shift: -MAX_SHIFT, feel: 'chilly', seeksShelter: false });
    expect(comfortOf(zd(snowDay), warm, true, true)).toMatchObject({ shift: -3, seeksShelter: true });
    expect(comfortOf(zd(winterDay), warm, false, true).shift).toBeLessThan(0);
    expect(comfortOf(zd(rainDay), warm, false, true)).toMatchObject({ shift: -3, feel: 'wet' });
    expect(comfortOf(zd(rainDay), warm, true, true)).toMatchObject({ shift: 0, feel: 'cosy', seeksShelter: true });
    expect(comfortOf(zd(snowDay), cold, false, false)).toMatchObject({ shift: 5, snowPlay: true });
    expect(comfortOf(zd(sunDay), cold, false, false).shift).toBe(-3);
    expect(comfortOf(zd(sunDay), cold, false, true).shift).toBe(0);
    expect(comfortOf(zd(mildSpring), warm, false, false).shift).toBe(0);
    expect(comfortOf(zd(mildSpring), cold, false, false).shift).toBe(0);
    // never harsh
    for (const d of [rainDay, winterDay, snowDay, sunDay, mildSpring]) for (const sp of SPECIES) for (const sh of [false, true]) expect(Math.abs(comfortOf(zd(d), sp, sh, sh).shift)).toBeLessThanOrEqual(MAX_SHIFT);
  });

  const happyAfter = (day: number, spId: string, ground: 'savanna' | 'snow'): number => {
    const z = rich(7);
    z.day = day;
    z.minute = 10 * 60;
    enclosure(z, 1, 1, 9, 7, ground);
    furnish(z, 2, 2, ['log-hollow', 'pond', 'tree-acacia', 'log', 'ball']);
    animals(z, spId, 3, 3, 5);
    for (const a of z.animals) a.happy = 50;
    for (let i = 0; i < 40; i++) stepZoo(z, 5);
    return z.animals.reduce((n, a) => n + a.happy, 0) / z.animals.length;
  };

  it('a zebra is a little less happy on a snowy day than on a sunny spring day', () => {
    const cold = happyAfter(snowDay, 'plains-zebra', 'savanna');
    const mild = happyAfter(mildSpring, 'plains-zebra', 'savanna');
    expect(cold).toBeLessThan(mild);
    expect(mild - cold).toBeLessThan(12);
  });

  it('a polar animal is happier on a snowy day than on a hot sunny day', () => {
    const polar = SPECIES.find((s) => s.habitat === 'arctic' && !s.needsWater)?.id ?? SPECIES.find((s) => s.habitat === 'arctic')!.id;
    const snow = happyAfter(snowDay, polar, 'snow');
    const hot = happyAfter(sunDay, polar, 'snow');
    expect(snow).toBeGreaterThan(hot);
  });

  it('guests look for a roof when it rains, and not on a dry day', () => {
    const run = (day: number) => {
      const z = rich(7);
      z.day = day;
      z.minute = 11 * 60;
      enclosure(z, 1, 1, 9, 7, 'savanna');
      furnish(z, 2, 2, ['log-hollow', 'pond', 'tree-acacia']);
      animals(z, 'plains-zebra', 3, 3, 5);
      paint(z, { type: 'path', kind: 'stone' }, [[5, 8], [5, 9], [4, 8], [3, 8], [6, 8], [7, 8], [8, 8], [9, 8], [10, 8], [11, 8]]);
      const r = place(z, 'cafe', 8, 9);
      expect(r.ok, String(r.ok ? '' : r.why)).toBe(true);
      const cafe = z.items.find((i) => i.kind === 'cafe')!;
      for (let i = 0; i < 4; i++) z.visitors.push(...newParty(z));
      for (const v of z.visitors) v.money = 200;
      let atCafe = 0;
      for (let i = 0; i < 80; i++) {
        stepZoo(z, 1);
        atCafe = Math.max(atCafe, z.visitors.filter((v) => v.plan.type === 'item' && v.plan.id === cafe.id).length);
      }
      return { dry: z.visitors.filter((v) => v.dry === day).length, atCafe, n: z.visitors.length };
    };
    const rain = run(rainDay);
    const sun = run(sunDay);
    expect(rain.dry).toBeGreaterThan(0);
    expect(sun.dry).toBe(0);
    expect(rain.atCafe).toBeGreaterThanOrEqual(sun.atCafe);
    expect(ITEM.get('cafe')?.tag).toBe('restaurant');
  });

  it('the picture is cheap: a cap on specks and a calm wind on calm days', () => {
    expect(SPECKS.normal).toBeLessThanOrEqual(80);
    expect(SPECKS.light).toBeLessThan(SPECKS.normal / 2);
    expect(windOf('leaves')).toBeGreaterThan(windOf('sun'));
    expect(windOf(undefined)).toBe(1);
  });

  it('autumn turns green pixels orange, red or yellow and leaves trunks alone; winter whitens them', () => {
    const px = (r: number, g: number, b: number) => [r, g, b, 255];
    const pic = (): number[] => { const d: number[] = []; for (let i = 0; i < 40 * 40; i++) d.push(...px(60, 150, 50)); for (let i = 0; i < 40; i++) d.push(...px(110 + i % 5, 70, 40)); return d; };
    const a = pic();
    repaint(a, 40, 41, 2); // (the last row is trunk)
    const greens = a.slice(0, 40 * 40 * 4);
    let warm = 0;
    for (let i = 0; i < greens.length; i += 4) if (greens[i] > greens[i + 1] * 0.95 || greens[i] > 150) warm++;
    expect(warm).toBeGreaterThan(40 * 40 * 0.6);
    const w = pic();
    repaint(w, 40, 41, 3);
    let pale = 0;
    for (let i = 0; i < 40 * 40 * 4; i += 4) if (w[i] > 140 && w[i + 2] > 150) pale++;
    expect(pale).toBeGreaterThan(40 * 40 * 0.3);
    const trunk = pic();
    const before = trunk.slice(40 * 40 * 4);
    repaint(trunk, 40, 41, 2);
    expect(trunk.slice(40 * 40 * 4)).toEqual(before);
  });
});
