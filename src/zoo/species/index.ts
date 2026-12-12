import type { Species } from '../types';
import { AFRICA } from './africa';
import { ASIA } from './asia';
import { EUROPE } from './europe';
import { NORTH_AMERICA } from './northamerica';
import { OCEANIA } from './oceania';
import { AMERICAS } from './americas';
import { POLAR } from './polar';
import { OCEAN } from './ocean';
import { BIRDS } from './birds';
import { REPTILES } from './reptiles';
import { FARM } from './farm';
import { INSECTS } from './insects';
import { PREHISTORIC } from './prehistoric';

export const SPECIES: Species[] = [
  ...AFRICA, ...ASIA, ...EUROPE, ...NORTH_AMERICA, ...OCEANIA, ...AMERICAS, ...POLAR, ...OCEAN, ...BIRDS, ...REPTILES, ...FARM, ...INSECTS, ...PREHISTORIC,
].sort((a, b) => a.stars - b.stars || a.price - b.price || a.id.localeCompare(b.id));

export const speciesById: ReadonlyMap<string, Species> = new Map(SPECIES.map(s => [s.id, s]));
