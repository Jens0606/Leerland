import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { place, rotateItem } from '../src/zoo/actions';
import { BUILDING_IDS, drawBuilding } from '../src/zoo/art';
import { ITEM, ITEMS, sizeOf, zooCatalogueNames } from '../src/zoo/catalogue';
import { MAX_LV, PALETTES, boostOf, canLevel, canUpgrade, gateAttract, gateCost, heatOf, levelOf, mendB6B, newB6B, setGatePalette, upgradeCost, upgradeGate, upgradeItem, upkeepOf, weatherMult } from '../src/zoo/b6b';
import { facingOf, nextFacing, swapsSides } from '../src/zoo/facing';
import { guestsPerDay } from '../src/zoo/economy';
import { mendExtra } from '../src/zoo/extra';
import { mend, newZoo } from '../src/zoo/state';
import { B6B_UI } from '../src/zoo/text-b6b';
import { ZOO_SAY } from '../src/zoo/text';
import { gateStyleOf } from '../src/zoo/brand-draw';
import { rich, smallZoo } from './zoo-helpers';

type Fake = { ctx: CanvasRenderingContext2D; stats: { calls: number; depth: number; minDepth: number } };
function fakeCtx(): Fake {
  const stats = { calls: 0, depth: 0, minDepth: 0 };
  const grad = { addColorStop: () => undefined };
  const props: Record<string, unknown> = {};
  const ctx = new Proxy(props, {
    get(t, k: string) {
      if (k in t) return t[k];
      return (...args: unknown[]) => {
        stats.calls++;
        if (k === 'save') stats.depth++;
        if (k === 'restore') { stats.depth--; stats.minDepth = Math.min(stats.minDepth, stats.depth); }
        if (k === 'createLinearGradient' || k === 'createRadialGradient') return grad;
        if (k === 'measureText') return { width: String(args[0] ?? '').length * 6 };
        return undefined;
      };
    },
    set(t, k: string, v) { t[k] = v; return true; },
  }) as unknown as CanvasRenderingContext2D;
  return { ctx, stats };
}

const SHOPS = ['shop-slushy', 'shop-icecream', 'shop-waffle', 'shop-hotdog', 'shop-candyfloss', 'shop-hotdrinks', 'shop-juice', 'shop-cupcake', 'shop-pretzel', 'shop-toys'];

describe('batch 6: the shops', () => {
  it('ten new shops are in the catalogue with names in both languages, and their names are spoken', () => {
    for (const id of SHOPS) {
      const it = ITEM.get(id);
      expect(it, id).toBeTruthy();
      expect(it!.building).toBe(true);
      expect(it!.name.af.length).toBeGreaterThan(3);
      expect(it!.name.en.length).toBeGreaterThan(3);
      expect(it!.name.af).not.toBe(it!.name.en === id ? '' : id);
      expect(it!.price).toBeGreaterThan(100);
    }
    const spokenAf = zooCatalogueNames('af');
    const spokenEn = zooCatalogueNames('en');
    for (const id of SHOPS) { expect(spokenAf).toContain(ITEM.get(id)!.name.af); expect(spokenEn).toContain(ITEM.get(id)!.name.en); }
    expect(new Set(SHOPS.map((s) => ITEM.get(s)!.name.en)).size).toBe(SHOPS.length);
  });
  it('they sit in the Food and Shops tabs and feed guests by the usual tags', () => {
    expect(ITEM.get('shop-slushy')!.cat).toBe('food');
    expect(ITEM.get('shop-toys')!.cat).toBe('shops');
    expect(ITEM.get('shop-icecream')!.tag).toBe('snack');
    expect(ITEM.get('shop-hotdrinks')!.tag).toBe('drink');
    expect(ITEM.get('shop-waffle')!.fx.hunger).toBeLessThan(0);
  });
  it('the weather matters a little: cool shops on a hot day, warm shops on a cold or rainy day', () => {
    const z = newZoo(11, 0);
    const heats = new Set<string>();
    for (let d = 1; d < 400; d++) {
      z.day = d;
      const h = heatOf(z);
      heats.add(h);
      const cool = weatherMult(z, 'shop-slushy');
      const warm = weatherMult(z, 'shop-hotdrinks');
      if (h === 'hot') { expect(cool).toBeGreaterThan(1); expect(warm).toBeLessThan(1); }
      if (h === 'cold') { expect(cool).toBeLessThan(1); expect(warm).toBeGreaterThan(1); }
      if (h === 'mild') { expect(cool).toBe(1); expect(warm).toBe(1); }
      expect(weatherMult(z, 'bench')).toBe(1);
      expect(cool).toBeGreaterThanOrEqual(0.8);
      expect(cool).toBeLessThanOrEqual(1.25);
    }
    expect(heats.size).toBe(3);
  });
});

describe('batch 6: turning', () => {
  it('every building draws at all four facings and all five levels, balanced and without errors', () => {
    for (const id of BUILDING_IDS) {
      for (let r = 0; r < 4; r++) {
        for (const lv of [1, 3, 5]) {
          const { ctx, stats } = fakeCtx();
          expect(() => drawBuilding(ctx, id, 0, 0, 1, 0.3, undefined, r, lv), `${id} r${r} l${lv}`).not.toThrow();
          expect(stats.calls).toBeGreaterThan(0);
          expect(stats.depth).toBe(0);
          expect(stats.minDepth).toBe(0);
        }
      }
    }
  });
  it('a turned building leaves out the doors on the walls that face away (fewer calls than the front)', () => {
    const calls = (r: number): number => { const { ctx, stats } = fakeCtx(); drawBuilding(ctx, 'shop-souvenir', 0, 0, 1, 0, undefined, r, 1); return stats.calls; };
    expect(calls(2)).toBeLessThan(calls(0));
  });
  it('Rotate goes round four ways for a building (the footprint swaps on odd turns) and two for scenery', () => {
    const z = rich(3);
    const r1 = place(z, 'shop-slushy', 8, 2);
    expect(r1.ok).toBe(true);
    const it = z.items[z.items.length - 1];
    const seen: number[] = [facingOf(it)];
    for (let i = 0; i < 4; i++) {
      const r = rotateItem(z, it.id);
      expect(r.ok).toBe(true);
      seen.push(facingOf(it));
      expect(Boolean(it.f)).toBe(swapsSides(facingOf(it)));
      const fp = sizeOf(ITEM.get(it.kind)!, it);
      expect(fp.w * fp.h).toBe(2);
    }
    expect(seen).toEqual([0, 3, 2, 1, 0]);
    expect(nextFacing(0)).toBe(3);
    const t = place(z, 'tree-oak', 2, 2);
    expect(t.ok).toBe(true);
    const tr = z.items[z.items.length - 1];
    rotateItem(z, tr.id);
    expect(facingOf(tr)).toBe(3);
    rotateItem(z, tr.id);
    expect(facingOf(tr)).toBe(0);
  });
  it('an old save that has only `f` is turned the way it was, and the turn is read safely', () => {
    const z = newZoo(5, 0);
    const raw = JSON.parse(JSON.stringify(z));
    raw.items = [{ id: 1, kind: 'stall-burger', x: 10, y: 10, f: true }, { id: 2, kind: 'stall-pizza', x: 12, y: 10, r: 2 }, { id: 3, kind: 'toilets', x: 14, y: 10, r: 9, lv: 99 }, { id: 4, kind: 'bench', x: 16, y: 10 }];
    const m = mend(raw);
    const by = (id: number) => m.items.find((i) => i.id === id)!;
    expect(facingOf(by(1))).toBe(3);
    expect(by(1).f).toBe(true);
    expect(facingOf(by(2))).toBe(2);
    expect(by(2).f).toBeUndefined();
    expect(facingOf(by(3))).toBe(0);
    expect(levelOf(by(3))).toBe(MAX_LV);
    expect(by(4).r).toBeUndefined();
    expect(by(4).lv).toBeUndefined();
  });
});

describe('batch 6: levels for buildings', () => {
  it('upgrading costs more every level, takes dollars, and every effect only gets better', () => {
    const z = rich(5);
    z.dollars = 100000;
    place(z, 'cafe', 1, 3);
    const it = z.items[z.items.length - 1];
    expect(levelOf(it)).toBe(1);
    let last = 0;
    for (let lv = 1; lv < MAX_LV; lv++) {
      const c = upgradeCost(it);
      expect(c).toBeGreaterThan(last);
      last = c;
      const before = z.dollars;
      const r = upgradeItem(z, it.id);
      expect(r.ok).toBe(true);
      expect(before - z.dollars).toBe(c);
      expect(levelOf(it)).toBe(lv + 1);
    }
    expect(canUpgrade(z, it.id)).toBe('max');
    expect(upgradeItem(z, it.id).ok).toBe(false);
    for (let lv = 1; lv < MAX_LV; lv++) {
      const a = boostOf(lv);
      const b = boostOf(lv + 1);
      expect(b.fee).toBeGreaterThan(a.fee);
      expect(b.time).toBeLessThan(a.time);
      expect(b.spots).toBeGreaterThanOrEqual(a.spots);
      expect(b.happy).toBeGreaterThan(a.happy);
      expect(b.upkeep).toBeGreaterThan(a.upkeep);
    }
    expect(upkeepOf(it)).toBeGreaterThan(ITEM.get('cafe')!.upkeep);
    expect(z.extra.b6b.ups).toBe(4);
  });
  it('without the dollars nothing changes', () => {
    const z = rich(6);
    place(z, 'toilets', 5, 3);
    const it = z.items[z.items.length - 1];
    z.dollars = 1;
    expect(canUpgrade(z, it.id)).toBe('money');
    expect(upgradeItem(z, it.id)).toEqual({ ok: false, why: 'money' });
    expect(z.dollars).toBe(1);
    expect(levelOf(it)).toBe(1);
  });
  it('every building but the ones with their own levels can be upgraded; scenery cannot', () => {
    for (const d of ITEMS) {
      if (d.building && d.cat !== 'habitat' && d.id !== 'conservation-centre') expect(canLevel(d), d.id).toBe(true);
      if (!d.building) expect(canLevel(d), d.id).toBe(false);
    }
    expect(canLevel(ITEM.get('conservation-centre'))).toBe(false);
  });
  it('a higher level in the save is kept and old saves start at level 1', () => {
    const z = rich(7);
    place(z, 'gift-shop', 2, 2);
    z.items[z.items.length - 1].lv = 3;
    const back = mend(JSON.parse(JSON.stringify(z)));
    expect(levelOf(back.items[back.items.length - 1])).toBe(3);
    const old = mend({ ...JSON.parse(JSON.stringify(z)), extra: { open: 8 } });
    expect(old.extra.b6b).toEqual(newB6B());
  });
});

describe('batch 6: the entrance gate', () => {
  it('has five levels bought with dollars, each dearer, and draws a little more attraction', () => {
    const z = newZoo(9, 0);
    z.dollars = 100000;
    expect(z.extra.b6b.gate.lv).toBe(1);
    let last = 0;
    let att = gateAttract(z);
    expect(att).toBe(1);
    for (let i = 1; i < MAX_LV; i++) {
      const c = gateCost(z);
      expect(c).toBeGreaterThan(last);
      last = c;
      const r = upgradeGate(z);
      expect(r.ok).toBe(true);
      expect(gateAttract(z)).toBeGreaterThan(att);
      att = gateAttract(z);
    }
    expect(z.extra.b6b.gate.lv).toBe(5);
    expect(upgradeGate(z)).toEqual({ ok: false, why: 'max' });
    expect(att).toBeCloseTo(1.08, 5);
  });
  it('a prettier gate brings slightly more guests (at most 8 %)', () => {
    const z = smallZoo();
    const base = guestsPerDay(z);
    z.extra.b6b.gate.lv = 5;
    const top = guestsPerDay(z);
    expect(top).toBeGreaterThanOrEqual(base);
    expect(top).toBeLessThanOrEqual(Math.ceil(base * 1.09) + 1);
  });
  it('has eight palettes and a theme choice, and every level draws with each', () => {
    expect(PALETTES.length).toBe(8);
    const z = newZoo(10, 0);
    for (const lv of [1, 2, 3, 4, 5]) {
      for (const pal of ['theme', ...PALETTES.map((p) => p.id)]) {
        z.extra.b6b.gate.lv = lv;
        expect(setGatePalette(z, pal) || z.extra.b6b.gate.pal === pal).toBe(true);
        z.name = 'Sipho se Dieretuin';
        const { ctx, stats } = fakeCtx();
        expect(() => drawBuilding(ctx, 'entrance-gate', 0, 0, 1, 0, gateStyleOf(z, () => undefined))).not.toThrow();
        expect(stats.depth).toBe(0);
        expect(stats.calls).toBeGreaterThan(50);
      }
    }
    expect(setGatePalette(z, 'nope')).toBe(false);
  });
  it('is read safely from a save', () => {
    expect(mendB6B(undefined)).toEqual(newB6B());
    expect(mendB6B({ gate: { lv: 99, pal: 'zzz', sign: false }, ups: -3 })).toEqual({ gate: { lv: 5, pal: 'theme', sign: false }, ups: 0 });
    expect(mendB6B({ gate: { lv: 3, pal: 'royal' }, ups: 4 }).gate).toEqual({ lv: 3, pal: 'royal', sign: true });
    expect(mendExtra({ b6b: { gate: { lv: 2 } } }).b6b.gate.lv).toBe(2);
  });
});

describe('batch 6: words', () => {
  it('every new line has both languages and none clashes with a spoken key', () => {
    for (const [k, v] of Object.entries(B6B_UI)) {
      expect(v.af.length, k).toBeGreaterThan(1);
      expect(v.en.length, k).toBeGreaterThan(1);
      expect(k in ZOO_SAY, `${k} is not spoken`).toBe(false);
    }
  });
});
