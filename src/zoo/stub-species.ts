// PLACEHOLDER until the species part lands (src/zoo/species/index.ts). The merge deletes this file.
import type { Species } from './types';

const S = (id: string, en: string, af: string, habitat: Species['habitat'], group: Species['group'], size: Species['size'], space: number, social: [number, number], diet: Species['diet'], predator: boolean, price: number, upkeep: number, appeal: number, stars: Species['stars'], needsWater: boolean, shape: string, colours: [string, string] = ['#b08050', '#604020']): Species => ({
  id, en, af, habitat, group, size, space, social, diet, predator, price, upkeep, appeal, stars, needsWater, colours, shape,
  funEn: `The ${en.toLowerCase()} is an amazing animal.`, funAf: `Die ${af.toLowerCase()} is 'n wonderlike dier.`,
});

export const SPECIES: Species[] = [
  S('goat', 'Goat', 'Bok', 'farm', 'farm', 1, 3, [2, 3], 'plants', false, 90, 3, 3, 0, false, 'hoofed'),
  S('rabbit', 'Rabbit', 'Haas', 'grass', 'farm', 1, 2, [2, 4], 'plants', false, 60, 2, 3, 0, false, 'rodent'),
  S('meerkat', 'Meerkat', 'Meerkat', 'desert', 'africa', 1, 3, [3, 5], 'insects', false, 220, 6, 5, 0, false, 'rodent'),
  S('zebra', 'Zebra', 'Sebra', 'savanna', 'africa', 2, 6, [2, 4], 'plants', false, 480, 12, 6, 1, true, 'hoofed'),
  S('african-lion', 'African lion', 'Leeu', 'savanna', 'africa', 3, 12, [2, 3], 'meat', true, 900, 25, 8, 1, true, 'bigcat'),
  S('giraffe', 'Giraffe', 'Kameelperd', 'savanna', 'africa', 4, 14, [2, 3], 'plants', false, 1400, 30, 8, 2, true, 'tall'),
  S('african-elephant', 'African elephant', 'Olifant', 'savanna', 'africa', 4, 20, [2, 3], 'plants', false, 3200, 60, 10, 3, true, 'elephant'),
  S('tiger', 'Tiger', 'Tier', 'jungle', 'asia', 3, 12, [1, 2], 'meat', true, 1800, 35, 9, 2, true, 'bigcat'),
  S('polar-bear', 'Polar bear', 'Ysbeer', 'arctic', 'polar', 4, 16, [1, 2], 'meat', true, 2600, 50, 9, 3, true, 'bear'),
  S('african-penguin', 'African penguin', 'Brilpikkewyn', 'arctic', 'polar', 1, 2, [4, 8], 'fish', false, 350, 8, 6, 1, true, 'penguin'),
  S('clownfish', 'Clownfish', 'Anemoonvis', 'ocean', 'ocean', 1, 1, [2, 4], 'both', false, 120, 3, 5, 1, true, 'fish'),
  S('flamingo', 'Flamingo', 'Flamink', 'wetland', 'birds', 2, 2, [4, 8], 'both', false, 300, 6, 6, 1, true, 'waterbird'),
  S('scarlet-macaw', 'Scarlet macaw', 'Skarlakenpapegaai', 'aviary', 'birds', 1, 3, [2, 2], 'plants', false, 700, 10, 7, 2, false, 'bird'),
  S('komodo-dragon', 'Komodo dragon', 'Komodo-akkedis', 'reptile', 'reptiles', 2, 6, [1, 1], 'meat', true, 1600, 20, 7, 2, false, 'reptile'),
];
