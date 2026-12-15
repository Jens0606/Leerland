// "Where do they live?": the habitats game (batch 5). Three animals and three places (continents, or homes such as savanna and jungle): the child matches
// each animal to where it lives. Made from the species data (continent and home) and the words the zoo questions already use. Pure: the panel is in view-b5.ts.
import { SPECIES } from './data';
import { ALIKE, CONT, HAB, continentAsked, fits, type Pair } from './zooquestions';
import { ZOO_SAY } from './text';
import type { Continent, Habitat, Species } from './types';

export const HAB_ROUNDS = 3;
export const PAIRS_PER_ROUND = 3;

export interface HabTarget { id: string; label: Pair; pic?: string }
export interface HabRound {
  kind: 'continent' | 'home';
  /** the animals, each with the place (index into `targets`) where it lives */
  animals: Array<{ sp: Species; target: number }>;
  targets: HabTarget[];
}

const CONT_PIC: Partial<Record<Continent, string>> = {
  africa: 'globe-showing-europe-africa', europe: 'globe-showing-europe-africa', 'north-america': 'globe-showing-americas', 'south-america': 'globe-showing-americas',
  asia: 'globe-showing-asia-australia', oceania: 'globe-showing-asia-australia', antarctica: 'snowflake', arctic: 'snowflake',
};
const HAB_PIC: Partial<Record<Habitat, string>> = { savanna: 'giraffe', forest: 'deciduous-tree', jungle: 'palm-tree', desert: 'cactus', arctic: 'snowflake', ocean: 'water-wave', wetland: 'frog', grass: 'seedling', rock: 'mountain' };

function shuffled<T>(list: readonly T[], rnd: () => number): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** What a round asks: the first is about continents, the second about homes, the third either. */
export const kindOfRound = (index: number, rnd: () => number): HabRound['kind'] => (index === 0 ? 'continent' : index === 1 ? 'home' : rnd() < 0.5 ? 'continent' : 'home');

/** One round: three animals from three different places that cannot be mistaken for each other. `owned` (kinds in the zoo) are preferred; `recent` are left out. Null when the data is too small. */
export function habitatRound(rnd: () => number, index: number, owned: readonly string[] = [], recent: readonly string[] = [], pool: readonly Species[] = SPECIES): HabRound | null {
  const kind = kindOfRound(index, rnd);
  const ok = pool.filter((s) => s.group !== 'prehistoric' && (kind === 'continent' ? continentAsked(s) : fits('habitat', s)) && !recent.includes(s.id));
  const idOf = (s: Species): string => (kind === 'continent' ? s.continent : s.habitat);
  const mine = shuffled(ok.filter((s) => owned.includes(s.id)), rnd);
  const rest = shuffled(ok.filter((s) => !owned.includes(s.id)), rnd);
  // (some of the animals are the child's own, when there are such)
  const order = rnd() < 0.7 ? [...mine, ...rest] : [...rest.slice(0, 20), ...mine, ...rest.slice(20)];
  const chosen: Species[] = [];
  const used: string[] = [];
  for (const s of order) {
    const id = idOf(s);
    if (used.includes(id)) continue;
    if (kind === 'home' && used.some((u) => (ALIKE[id as Habitat] ?? []).includes(u as Habitat))) continue;
    chosen.push(s);
    used.push(id);
    if (chosen.length === PAIRS_PER_ROUND) break;
  }
  if (chosen.length < PAIRS_PER_ROUND) return null;
  const labelOf = (id: string): Pair => (kind === 'continent' ? ZOO_SAY[CONT[id as Continent]!] : ZOO_SAY[HAB[id as Habitat]!]);
  const picOf = (id: string): string | undefined => (kind === 'continent' ? CONT_PIC[id as Continent] : HAB_PIC[id as Habitat]);
  const targets: HabTarget[] = shuffled(used, rnd).map((id) => ({ id, label: labelOf(id), pic: picOf(id) }));
  const animals = chosen.map((sp) => ({ sp, target: targets.findIndex((t) => t.id === idOf(sp)) }));
  return { kind, animals: shuffled(animals, rnd), targets };
}

/** Stars for a game: three with at most one slip, two with up to four, otherwise one (nobody loses; one star still pays). */
export const habitatStars = (mistakes: number): 1 | 2 | 3 => (mistakes <= 1 ? 3 : mistakes <= 4 ? 2 : 1);
