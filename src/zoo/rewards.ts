// Stickers from the zoo. The sticker book has a page for each game; the zoo has one too ("zoo"), filled by the
// big moments: a new star, the first of the big goals and the last mission. Each is given once (kept in `zoo.stickers`).
import { awardOnce, type Award } from '../content/stickers';
import type { Profile } from '../db';
import type { Ev } from './sim';
import type { Zoo } from './types';

/** The page of the sticker book. */
export const ZOO_STICKER_GAME = 'zoo';

/** Goals that give a sticker (the bigger ones), and how fine the sticker is (0 grey, 1 coloured, 2 gold, 3 shiny). */
export const STICKER_GOALS: Readonly<Record<string, 0 | 1 | 2 | 3>> = {
  'species-10': 1, 'species-35': 2, 'species-100': 3, 'animals-50': 2, 'animals-200': 3, 'day-100': 2, 'guests-2000': 2, 'babies-5': 1,
  'land-8': 2, 'release-1': 2, 'release-5': 3, 'trip-1': 1, 'bonus-1': 1, 'night-1': 1, 'learned-10000': 3, arena: 1, happy: 2, predator: 1, 'staff-6': 1, profit: 2, 'decor-30': 1, 'path-40': 0, 'trees-10': 0,
};

/** The sticker (its key and fineness) that an event of the zoo gives, or null. */
export function stickerFor(e: Ev): { at: string; tier: 0 | 1 | 2 | 3 } | null {
  if (e.type === 'star') return { at: `star-${e.stars}`, tier: e.stars >= 5 ? 3 : e.stars >= 4 ? 2 : 1 };
  if (e.type === 'goal' && STICKER_GOALS[e.id] !== undefined) return { at: `goal-${e.id}`, tier: STICKER_GOALS[e.id] };
  // a rescued animal let go: a sticker for each kind (gold)
  if (e.type === 'release') return { at: `release-${e.sp}`, tier: 2 };
  if (e.type === 'mission' && e.id === 'star2') return { at: 'mission-star2', tier: 0 };
  return null;
}

/** Gives the sticker of an event to the child (changes the profile's collection and the zoo's list); null when there is none or it was given. */
export function giveSticker(p: Pick<Profile, 'stickers' | 'age' | 'gender'>, zoo: Zoo, e: Ev): Award | null {
  const s = stickerFor(e);
  if (!s || zoo.stickers.includes(s.at)) return null;
  p.stickers ??= {};
  const won = awardOnce(p.stickers, ZOO_STICKER_GAME, s.at, s.tier, p.age, p.gender);
  zoo.stickers.push(s.at);
  return won;
}
