// Small things that make each day of the zoo different: the animal of the day, the season and the weather. Pure
// (the same day of the same zoo always brings the same animal and the same weather).
import { SPECIES } from './data';
import type { Species, Zoo, ZooAnimal } from './types';

const mix = (a: number, b: number): number => {
  let n = Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return (n ^ (n >>> 16)) >>> 0;
};

export interface AnimalOfDay {
  sp: Species;
  /** the animal of the zoo that it is (when the zoo has it), else the visitor is told about a kind the child does not own yet */
  animal: ZooAnimal | null;
}

/** An animal of the zoo (a different one every day), or, in an empty zoo, a kind of animal to look forward to. */
export function animalOfDay(zoo: Zoo, day = zoo.day): AnimalOfDay | null {
  const mine = zoo.animals.filter((a) => SPECIES.some((s) => s.id === a.sp));
  if (mine.length) {
    const a = mine[mix(zoo.seed, day) % mine.length];
    return { sp: SPECIES.find((s) => s.id === a.sp)!, animal: a };
  }
  const open = SPECIES.filter((s) => s.stars <= Math.max(zoo.stars, zoo.bestStars));
  const sp = open[mix(zoo.seed, day + 777) % open.length];
  return sp ? { sp, animal: null } : null;
}

export type Season = 0 | 1 | 2 | 3;
/** Spring, summer, autumn, winter: ten zoo days each. */
export const seasonOf = (day: number): Season => (Math.floor((day - 1) / 10) % 4) as Season;
export type Weather = 'sun' | 'cloud' | 'rain' | 'snow' | 'leaves' | 'petals';

/** The weather of a day: mostly a picture (only a few points of an animal's mood and where guests go depend on it, see climate.ts). Sunny most days. */
export function weatherOf(zoo: Pick<Zoo, 'seed'>, day: number): Weather {
  const r = (mix(zoo.seed, day * 31 + 5) % 100) / 100;
  const s = seasonOf(day);
  if (s === 0) return r < 0.5 ? 'sun' : r < 0.7 ? 'petals' : r < 0.85 ? 'cloud' : 'rain';
  if (s === 1) return r < 0.7 ? 'sun' : r < 0.85 ? 'cloud' : 'rain';
  if (s === 2) return r < 0.4 ? 'sun' : r < 0.7 ? 'leaves' : r < 0.85 ? 'cloud' : 'rain';
  return r < 0.35 ? 'sun' : r < 0.6 ? 'cloud' : r < 0.8 ? 'snow' : 'rain';
}
