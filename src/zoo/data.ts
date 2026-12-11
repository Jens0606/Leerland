// The one place where the species list comes from. (When the species part is merged, point this at ./species/index.)
import type { Species } from './types';
import { SPECIES } from './stub-species';

export { SPECIES };
export const SPECIES_BY_ID: ReadonlyMap<string, Species> = new Map(SPECIES.map((s) => [s.id, s]));
export const speciesOf = (id: string): Species | undefined => SPECIES_BY_ID.get(id);
