// Weather and the zoo's creatures. The weather of a day is a pure function of the zoo's seed and day (day.ts). Until now it was only a picture; this
// gives it a small, kind effect: guests look for a roof when it rains, animals of a warm home dislike a cold or wet day (less if they have a shelter),
// animals of a cold home love snow (and mind a hot sunny day a little, less in shade). Never harsh: the changes are a few points of happiness.
import { seasonOf, weatherOf, type Weather } from './day';
import { CLIMATE_OF } from './needspreview';
import type { Species, Zoo } from './types';

export const weatherToday = (zoo: Pick<Zoo, 'seed' | 'day'>): Weather => weatherOf(zoo, zoo.day);
export const isRainy = (zoo: Pick<Zoo, 'seed' | 'day'>): boolean => weatherToday(zoo) === 'rain';
/** A cold day: snow, or any day of winter. */
export const isColdDay = (zoo: Pick<Zoo, 'seed' | 'day'>): boolean => weatherToday(zoo) === 'snow' || seasonOf(zoo.day) === 3;

/** The buildings that have a roof, where a guest waits for the rain to stop (a cafe, a shop, a hall). */
export const ROOFED: readonly string[] = ['restaurant', 'souvenir', 'hall'];
/** Roofed buildings make a guest stay about this much longer while it rains. */
export const RAIN_STAY = 2.2;
/** The share of guests who look for a roof when it rains (once a day each). */
export const RAIN_SHELTER_SHARE = 0.65;

export type Feel = 'ok' | 'cosy' | 'chilly' | 'wet' | 'snow' | 'hot';
export interface Comfort {
  /** added to the animal's target happiness, in points 0..100 (small) */
  shift: number;
  /** why, for the picture and the card */
  feel: Feel;
  /** the animal would like to be in its shelter now */
  seeksShelter: boolean;
  /** the animal plays in the snow */
  snowPlay: boolean;
}
export const MAX_SHIFT = 6;

/** How today's weather feels to an animal of this species in a pen that has (or has no) shelter and shade. */
export function comfortOf(zoo: Pick<Zoo, 'seed' | 'day'>, sp: Pick<Species, 'habitat'>, shelter: boolean, shade: boolean): Comfort {
  const w = weatherToday(zoo);
  const cl = CLIMATE_OF[sp.habitat];
  const winter = seasonOf(zoo.day) === 3;
  const tropical = cl === 'hotdry' || cl === 'warm' || cl === 'hotwet';
  if (tropical) {
    if (winter || w === 'snow') return { shift: shelter ? -3 : -MAX_SHIFT, feel: 'chilly', seeksShelter: shelter, snowPlay: false };
    if (w === 'rain') return { shift: shelter ? 0 : -3, feel: shelter ? 'cosy' : 'wet', seeksShelter: shelter, snowPlay: false };
  } else if (cl === 'cold') {
    if (w === 'snow') return { shift: 5, feel: 'snow', seeksShelter: false, snowPlay: true };
    if (winter) return { shift: 2, feel: 'snow', seeksShelter: false, snowPlay: false };
    if (seasonOf(zoo.day) === 1 && w === 'sun') return { shift: shade ? 0 : -3, feel: 'hot', seeksShelter: shade, snowPlay: false };
  }
  return { shift: 0, feel: 'ok', seeksShelter: false, snowPlay: false };
}
