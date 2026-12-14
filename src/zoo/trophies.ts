// Zoo trophies: milestones of the zoo (the first pen, stars, kinds of animals, guests, a week of daily tasks ...). Each is given once, as a sticker on
// its own page of the sticker book ("Zoo trophies"). The goals of each grade give one too (see goals.ts, `trophy`). Data driven and pure.
import { awardOnce, type Award } from '../content/stickers';
import type { Profile } from '../db';
import { GOALS } from './goals';
import type { Analysis } from './sim';
import type { Zoo } from './types';

/** The page of the sticker book that holds the trophies. */
export const TROPHY_GAME = 'zootrophy';

export interface Trophy {
  id: string;
  af: string;
  en: string;
  /** 0 grey, 1 coloured, 2 gold, 3 shiny */
  tier: 0 | 1 | 2 | 3;
  earned: (zoo: Zoo, an: Analysis) => boolean;
}

const T = (id: string, af: string, en: string, tier: 0 | 1 | 2 | 3, earned: Trophy['earned']): Trophy => ({ id, af, en, tier, earned });

export const TROPHIES: readonly Trophy[] = [
  T('first-pen', 'Eerste hok', 'First pen', 1, (z) => z.firstPen === 'done'),
  T('first-animal', 'Eerste dier', 'First animal', 0, (z) => z.stats.animalsBought >= 1),
  T('named', 'Dieretuin met ’n naam', 'A zoo with a name', 0, (z) => z.name.length > 0),
  T('star-3', 'Drie sterre', 'Three stars', 1, (z) => z.bestStars >= 3),
  T('star-4', 'Vier sterre', 'Four stars', 2, (z) => z.bestStars >= 4),
  T('star-5', 'Vyf sterre', 'Five stars', 3, (z) => z.bestStars >= 5),
  T('kinds-10', '10 soorte diere', '10 kinds of animals', 1, (_z, an) => an.facts.species >= 10),
  T('kinds-25', '25 soorte diere', '25 kinds of animals', 2, (_z, an) => an.facts.species >= 25),
  T('baby', 'Eerste babadier', 'First baby animal', 1, (z) => z.stats.babies >= 1),
  T('guests-100', '100 gaste', '100 guests', 1, (z) => z.stats.guestsTotal >= 100),
  T('guests-1000', '1 000 gaste', '1,000 guests', 2, (z) => z.stats.guestsTotal >= 1000),
  T('learned-1000', 'Verdien $1 000 met leer', 'Earn $1,000 by learning', 1, (z) => z.stats.learned >= 1000),
  T('daily-3', '3 dae se take klaar', '3 days of tasks done', 1, (z) => z.daily.allDone >= 3),
  T('daily-10', '10 dae se take klaar', '10 days of tasks done', 2, (z) => z.daily.allDone >= 10),
  T('quiz-5', '5 dag-vrae beantwoord', '5 daily questions answered', 1, (z) => z.daily.quizzes >= 5),
  T('quiz-20', '20 dag-vrae beantwoord', '20 daily questions answered', 2, (z) => z.daily.quizzes >= 20),
];
export const TROPHY = new Map(TROPHIES.map((t) => [t.id, t]));

/** The key of a trophy in the zoo's list of stickers given (and in the sticker `at`). */
export const trophyKey = (id: string): string => `trophy-${id}`;
export const goalTrophyKey = (goalId: string): string => `trophy-goal-${goalId}`;

/** Trophies that are earned now and were not given yet. */
export function trophiesDue(zoo: Zoo, an: Analysis): Trophy[] {
  return TROPHIES.filter((t) => !zoo.stickers.includes(trophyKey(t.id)) && t.earned(zoo, an));
}

/** Gives a trophy (changes the profile's collection and the zoo's list); null when it was given before or the page is full. */
export function giveTrophy(p: Pick<Profile, 'stickers' | 'age' | 'gender'>, zoo: Zoo, at: string, tier: 0 | 1 | 2 | 3): Award | null {
  if (zoo.stickers.includes(at)) return null;
  p.stickers ??= {};
  const won = awardOnce(p.stickers, TROPHY_GAME, at, tier, p.age, p.gender);
  zoo.stickers.push(at);
  return won;
}

/** Every trophy of the zoo with a name, for the panel: the milestones and the goals of the child's grade. */
export interface TrophyRow { key: string; af: string; en: string; tier: 0 | 1 | 2 | 3; got: boolean }
export function trophyRows(zoo: Zoo): TrophyRow[] {
  const rows: TrophyRow[] = TROPHIES.map((t) => ({ key: trophyKey(t.id), af: t.af, en: t.en, tier: t.tier, got: zoo.stickers.includes(trophyKey(t.id)) }));
  for (const g of GOALS) if (g.trophy !== undefined && g.bands?.includes(zoo.band)) rows.push({ key: goalTrophyKey(g.id), af: g.name.af, en: g.name.en, tier: g.trophy, got: zoo.stickers.includes(goalTrophyKey(g.id)) });
  return rows;
}

export function trophyNames(lang: 'af' | 'en'): string[] {
  return TROPHIES.map((t) => t[lang]);
}
