// Compact row format for species data. Upkeep is derived (0.75% of price per day, at least $1).
import type { Species, Habitat, Diet } from '../types';

export type Row = [
  id: string, af: string, en: string,
  habitat: Habitat, shape: string,
  size: 1 | 2 | 3 | 4, space: number, socialMin: number, socialIdeal: number,
  diet: Diet, predator: 0 | 1,
  price: number, stars: 0 | 1 | 2 | 3 | 4 | 5, appeal: number, needsWater: 0 | 1,
  body: string, accent: string,
  funAf: string, funEn: string,
];

export function build(group: Species['group'], rows: Row[]): Species[] {
  return rows.map(([id, af, en, habitat, shape, size, space, smin, sideal, diet, pred, price, stars, appeal, water, c1, c2, funAf, funEn]) => ({
    id, af, en, habitat, group, size, space, social: [smin, sideal] as [number, number], diet,
    predator: pred === 1, price, upkeep: Math.max(1, Math.round(price * 0.0075)), appeal, stars,
    needsWater: water === 1, colours: [c1, c2] as [string, string], shape, funAf, funEn,
  }));
}
