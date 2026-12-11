import { describe, it, expect } from 'vitest';
import { SPECIES, speciesById } from '../src/zoo/species';
import type { Species } from '../src/zoo/types';

const GROUPS: Species['group'][] = ['africa', 'asia', 'oceania', 'americas', 'polar', 'ocean', 'birds', 'reptiles', 'farm', 'insects'];
const HABITATS = ['savanna', 'forest', 'jungle', 'desert', 'arctic', 'ocean', 'wetland', 'grass', 'rock', 'aviary', 'reptile', 'farm'];
const DIETS = ['meat', 'plants', 'fish', 'both', 'insects', 'nectar'];
const SHAPES = ['cat', 'bigcat', 'bear', 'hoofed', 'tall', 'elephant', 'rhino', 'hippo', 'primate', 'ape', 'bird', 'bigbird', 'waterbird', 'penguin',
  'reptile', 'snake', 'croc', 'turtle', 'fish', 'shark', 'dolphin', 'seal', 'rodent', 'marsupial', 'bat', 'frog', 'insect', 'sloth', 'camel', 'pig', 'dog', 'otter'];
const MIN_PER_GROUP: Record<string, number> = { africa: 30, asia: 15, oceania: 12, americas: 15, polar: 12, ocean: 15, birds: 20, reptiles: 15, farm: 12, insects: 12 };
// Names that are genuinely the same in Afrikaans and English.
const SAME_NAME_OK = new Set(['koala', 'jaguar', 'boomslang', 'dingo', 'kea', 'ocelot', 'walrus', 'axolotl', 'binturong', 'okapi', 'eland', 'gemsbok',
  'blesbok', 'springbok', 'klipspringer', 'aardwolf', 'springbok']);
const HEX = /^#[0-9a-fA-F]{6}$/;
const mean = (a: number[]) => a.reduce((x, y) => x + y, 0) / a.length;

describe('zoo species data', () => {
  it('has at least 170 species', () => expect(SPECIES.length).toBeGreaterThanOrEqual(170));

  it('has unique kebab ids and a working lookup', () => {
    const ids = SPECIES.map(s => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const s of SPECIES) {
      expect(s.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(speciesById.get(s.id)).toBe(s);
    }
  });

  it('has unique English and Afrikaans names', () => {
    expect(new Set(SPECIES.map(s => s.en.toLowerCase())).size).toBe(SPECIES.length);
    expect(new Set(SPECIES.map(s => s.af.toLowerCase())).size).toBe(SPECIES.length);
  });

  it('has names and fun facts in both languages, within length limits', () => {
    for (const s of SPECIES) {
      for (const n of [s.af, s.en]) {
        expect(n.trim(), s.id).toBe(n);
        expect(n.length, s.id).toBeGreaterThan(2);
        expect(n.length, s.id).toBeLessThanOrEqual(32);
      }
      for (const f of [s.funAf, s.funEn]) {
        expect(f.length, s.id).toBeGreaterThanOrEqual(15);
        expect(f.length, s.id).toBeLessThanOrEqual(170);
        expect(f.trim(), s.id).toBe(f);
        expect(f, s.id).toMatch(/[.!?]$/);
        // at most two sentences
        const sentences = f.split(/(?<=[.!?])\s+/).filter(Boolean);
        expect(sentences.length, s.id).toBeLessThanOrEqual(2);
      }
      expect(s.funAf, s.id).not.toBe(s.funEn);
    }
  });

  it('does not copy the English name as the Afrikaans one unless truly identical', () => {
    for (const s of SPECIES) {
      if (s.af.toLowerCase() === s.en.toLowerCase()) expect(SAME_NAME_OK.has(s.id), s.id).toBe(true);
    }
  });

  it('has valid fields for every species', () => {
    for (const s of SPECIES) {
      expect(GROUPS, s.id).toContain(s.group);
      expect(HABITATS, s.id).toContain(s.habitat);
      expect(DIETS, s.id).toContain(s.diet);
      expect(SHAPES, s.id).toContain(s.shape);
      expect([1, 2, 3, 4], s.id).toContain(s.size);
      expect(s.space, s.id).toBeGreaterThanOrEqual(1);
      expect(s.space, s.id).toBeLessThanOrEqual(30);
      expect(Number.isInteger(s.space), s.id).toBe(true);
      expect(s.social[0], s.id).toBeGreaterThanOrEqual(1);
      expect(s.social[1], s.id).toBeGreaterThanOrEqual(s.social[0]);
      expect(s.social[1], s.id).toBeLessThanOrEqual(20);
      expect(Number.isInteger(s.price) && s.price >= 50 && s.price <= 20000, s.id).toBe(true);
      expect(Number.isInteger(s.upkeep) && s.upkeep >= 1, s.id).toBe(true);
      const ratio = s.upkeep / s.price;
      expect(ratio, s.id).toBeGreaterThanOrEqual(0.004);
      expect(ratio, s.id).toBeLessThanOrEqual(0.02);
      expect(Number.isInteger(s.appeal) && s.appeal >= 1 && s.appeal <= 10, s.id).toBe(true);
      expect([0, 1, 2, 3, 4, 5], s.id).toContain(s.stars);
      expect(typeof s.needsWater, s.id).toBe('boolean');
      expect(typeof s.predator, s.id).toBe('boolean');
      expect(s.colours.length).toBe(2);
      for (const c of s.colours) expect(c, s.id).toMatch(HEX);
    }
  });

  it('keeps diet, habitat and predator flags consistent', () => {
    for (const s of SPECIES) {
      if (s.predator) expect(['meat', 'fish', 'both', 'insects'], s.id).toContain(s.diet);
      if (s.group === 'polar') expect(s.habitat, s.id).toBe('arctic');
      if (s.group === 'ocean') expect(['ocean', 'rock'], s.id).toContain(s.habitat);
      if (s.group === 'farm') expect(s.habitat, s.id).toBe('farm');
      if (s.shape === 'fish' || s.shape === 'shark' || s.shape === 'dolphin') expect(s.needsWater, s.id).toBe(true);
      if (s.diet === 'nectar') expect(s.size, s.id).toBe(1);
    }
  });

  it('covers every group well and every sprite family', () => {
    for (const g of GROUPS) {
      expect(SPECIES.filter(s => s.group === g).length, g).toBeGreaterThanOrEqual(MIN_PER_GROUP[g]);
    }
    const used = new Set(SPECIES.map(s => s.shape));
    for (const f of SHAPES) expect(used.has(f), `no species uses family ${f}`).toBe(true);
  });

  it('includes the South African highlights', () => {
    const must = ['african-lion', 'african-elephant', 'african-leopard', 'white-rhino', 'black-rhino', 'cape-buffalo', 'springbok', 'kudu', 'nyala',
      'african-wild-dog', 'aardvark', 'ground-pangolin', 'honey-badger', 'meerkat', 'african-penguin', 'cape-fox', 'caracal', 'serval',
      'bat-eared-fox', 'secretary-bird', 'blue-crane', 'greater-flamingo', 'cape-vulture'];
    for (const id of must) expect(speciesById.has(id), id).toBe(true);
  });

  it('is sorted by stars then price', () => {
    for (let i = 1; i < SPECIES.length; i++) {
      const a = SPECIES[i - 1], b = SPECIES[i];
      expect(a.stars < b.stars || (a.stars === b.stars && a.price <= b.price), `${a.id} / ${b.id}`).toBe(true);
    }
  });

  it('has a sensible price and star balance', () => {
    const by = (st: number) => SPECIES.filter(s => s.stars === st);
    for (let st = 0; st <= 5; st++) expect(by(st).length, `stars ${st}`).toBeGreaterThanOrEqual(8);
    const share0 = by(0).length / SPECIES.length;
    expect(share0).toBeGreaterThan(0.15);
    expect(share0).toBeLessThan(0.35);
    // starters are cheap
    for (const s of by(0)) expect(s.price, s.id).toBeLessThanOrEqual(150);
    // mean price rises with stars, and so do the cheapest/priciest bounds roughly
    for (let st = 1; st <= 5; st++) expect(mean(by(st).map(s => s.price))).toBeGreaterThan(mean(by(st - 1).map(s => s.price)));
    for (const s of SPECIES) if (s.stars < 3) expect(s.price, s.id).toBeLessThanOrEqual(4000);
    for (const s of SPECIES) if (s.stars === 5) expect(s.price, s.id).toBeGreaterThanOrEqual(3000);
    // within each group, mean price of higher stars is not lower than the lowest stars
    for (const g of GROUPS) {
      const list = SPECIES.filter(s => s.group === g);
      const lo = list.filter(s => s.stars <= 1), hi = list.filter(s => s.stars >= 3);
      if (lo.length && hi.length) expect(mean(hi.map(s => s.price)), g).toBeGreaterThan(mean(lo.map(s => s.price)));
    }
  });

  it('keeps big animals needing more space than small ones', () => {
    const avg = (size: number) => mean(SPECIES.filter(s => s.size === size).map(s => s.space));
    expect(avg(2)).toBeGreaterThan(avg(1));
    expect(avg(3)).toBeGreaterThan(avg(2));
    expect(avg(4)).toBeGreaterThan(avg(3));
  });
});
