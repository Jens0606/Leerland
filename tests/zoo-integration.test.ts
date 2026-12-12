import { describe, expect, it } from 'vitest';
import { BUILDING_IDS, DECOR_IDS, FAMILIES, FENCE_KINDS, TERRAIN_KINDS } from '../src/zoo/art';
import { ART_NOT_FOR_SALE, FENCES, GROUNDS, ITEM, ITEMS, PATHS } from '../src/zoo/catalogue';
import { SPECIES } from '../src/zoo/data';
import { SUITS } from '../src/zoo/habitat';
import { buyAnimal } from '../src/zoo/actions';
import { enclosure, rich } from './zoo-helpers';
import { zooCatalogueNames } from '../src/zoo/catalogue';

describe('the zoo parts fit together', () => {
  it('every art building and piece of scenery is for sale (or used by the zoo itself), and every item has art', () => {
    const ids = new Set(ITEMS.map((i) => i.id));
    for (const id of [...BUILDING_IDS, ...DECOR_IDS]) expect(ids.has(id) || ART_NOT_FOR_SALE.includes(id), id).toBe(true);
    for (const i of ITEMS) expect([...BUILDING_IDS, ...DECOR_IDS], i.id).toContain(i.id);
    expect(ITEMS.length).toBe(BUILDING_IDS.length + DECOR_IDS.length - ART_NOT_FOR_SALE.length);
  });
  it('every art ground, path and fence is on offer', () => {
    const grounds = new Set<string>(GROUNDS.map((g) => ({ sand: 'desert', water: 'water-shallow', ocean: 'water-deep' } as Record<string, string>)[g.id] ?? g.id));
    for (const p of PATHS) grounds.add(({ wood: 'path-boardwalk', plaza: 'plaza' } as Record<string, string>)[p.id] ?? `path-${p.id}`);
    for (const k of TERRAIN_KINDS) expect(grounds.has(k), k).toBe(true);
    const fences = new Set<string>(FENCES.map((f) => (f.id === 'mesh' ? 'aviary' : f.id)));
    for (const k of FENCE_KINDS) expect(fences.has(k), k).toBe(true);
  });
  it('the 340+ species are all there, drawn by a known family, with a habitat that has a ground', () => {
    expect(SPECIES.length).toBeGreaterThanOrEqual(340);
    for (const s of SPECIES) {
      expect(FAMILIES[s.shape], s.id).toBeTypeOf('function');
      expect(Object.keys(SUITS[s.habitat]).length, s.id).toBeGreaterThan(0);
      expect(s.af.length * s.en.length * s.funAf.length * s.funEn.length).toBeGreaterThan(0);
    }
    expect(SPECIES.some((s) => s.stars === 0 && s.price <= 150)).toBe(true);
    expect(ITEM.get('stall-burger')).toBeTruthy();
  });
  it('sea animals go on water, and land animals are not put into the deep sea', () => {
    const z = rich();
    enclosure(z, 1, 1, 9, 7, 'ocean', 'glass');
    expect(buyAnimal(z, 'clownfish', 3, 3).ok).toBe(true);
    const z2 = rich();
    enclosure(z2, 1, 1, 9, 7, 'savanna');
    const r = buyAnimal(z2, 'clownfish', 3, 3);
    expect(r.ok).toBe(false);
    expect(zooCatalogueNames('af').length).toBeGreaterThan(100);
  });
});
