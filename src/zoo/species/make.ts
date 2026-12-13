// Compact row format for species data. Upkeep is derived (0.75% of price per day, at least $1).
import type { Continent, Species, Habitat, Diet } from '../types';

export type Row = [
  id: string, af: string, en: string,
  habitat: Habitat, shape: string,
  size: 1 | 2 | 3 | 4, space: number, socialMin: number, socialIdeal: number,
  diet: Diet, predator: 0 | 1,
  price: number, stars: 0 | 1 | 2 | 3 | 4 | 5, appeal: number, needsWater: 0 | 1,
  body: string, accent: string,
  funAf: string, funEn: string,
];

/** The continent of a group when a species does not say otherwise (see CONTINENT_OF for the ones that differ). */
const GROUP_CONTINENT: Record<Species['group'], Continent> = {
  africa: 'africa', asia: 'asia', europe: 'europe', oceania: 'oceania', americas: 'south-america', polar: 'arctic', ocean: 'ocean',
  birds: 'world', reptiles: 'world', insects: 'world', prehistoric: 'world',
};

const NA: Continent = 'north-america';
const AF: Continent = 'africa';
const AS: Continent = 'asia';
const SA: Continent = 'south-america';
const OC: Continent = 'oceania';
const AN: Continent = 'antarctica';
/** Species whose continent is not the default of their group. */
export const CONTINENT_OF: Record<string, Continent> = {
  // the Americas
  'prairie-dog': NA, raccoon: NA, 'nine-banded-armadillo': NA, 'american-bison': NA, 'grey-wolf': NA,
  'american-black-bear': NA, puma: NA, 'grizzly-bear': NA,
  // polar
  'rockhopper-penguin': AN, 'adelie-penguin': AN, 'gentoo-penguin': AN, 'king-penguin': AN, 'emperor-penguin': AN, 'leopard-seal': AN,
  'atlantic-puffin': 'europe',
  // birds
  'lilac-breasted-roller': AF,
  'african-penguin': AF, hummingbird: SA, 'great-white-pelican': AF, 'verreauxs-eagle-owl': AF, 'greater-flamingo': AF,
  'african-grey-parrot': AF, 'blue-crane': AF, 'toco-toucan': SA, 'scarlet-macaw': SA, 'southern-ground-hornbill': AF, 'cape-vulture': AF,
  'great-hornbill': AS, 'secretary-bird': AF, 'african-fish-eagle': AF, 'bald-eagle': NA, 'andean-condor': SA, 'hyacinth-macaw': SA, 'bird-of-paradise': OC,
  'harpy-eagle': SA, shoebill: AF,
  // reptiles and frogs
  'bearded-dragon': OC, 'cape-dwarf-chameleon': AF, 'green-iguana': SA, 'red-eyed-tree-frog': SA,
  axolotl: NA, 'poison-dart-frog': SA, 'leopard-tortoise': AF, 'puff-adder': AF,
  'southern-african-python': AF, 'american-alligator': NA, 'black-mamba': AF, 'reticulated-python': AS, 'nile-crocodile': AF,
  'green-anaconda': SA, 'king-cobra': AS, 'galapagos-tortoise': SA, 'komodo-dragon': AS,
  // the sea
  manatee: NA, 'california-sea-lion': NA, 'sea-otter': NA, 'cape-fur-seal': AF,
  // insects
  'dung-beetle': AF, 'monarch-butterfly': NA, 'blue-morpho': SA, 'baboon-spider': AF, 'emperor-scorpion': AF,
  // the Fossil Park: where each animal lived
  'tyrannosaurus-rex': NA, triceratops: NA, stegosaurus: NA, velociraptor: AS, brachiosaurus: NA, diplodocus: NA, ankylosaurus: NA, spinosaurus: AF,
  parasaurolophus: NA, pachycephalosaurus: NA, compsognathus: 'europe', pteranodon: NA, quetzalcoatlus: NA,
  plesiosaurus: 'ocean', ichthyosaurus: 'ocean', mosasaurus: 'ocean',
  'woolly-mammoth': 'arctic', smilodon: NA, 'giant-ground-sloth': SA,
  dodo: AF,
};


export function build(group: Species['group'], rows: Row[], continent?: Continent): Species[] {
  return rows.map(([id, af, en, habitat, shape, size, space, smin, sideal, diet, pred, price, stars, appeal, water, c1, c2, funAf, funEn]) => ({
    id, af, en, habitat, group, continent: continent ?? CONTINENT_OF[id] ?? GROUP_CONTINENT[group], size, space, social: [smin, sideal] as [number, number], diet,
    predator: pred === 1, price, upkeep: Math.max(1, Math.round(price * 0.0075)), appeal, stars,
    needsWater: water === 1, colours: [c1, c2] as [string, string], shape, funAf, funEn,
  }));
}
