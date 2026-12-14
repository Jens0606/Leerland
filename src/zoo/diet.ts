// What animals eat. The diet of a kind (`Species.diet`) says which foods it takes: a lion only meat, a zebra only plants, a penguin fish.
// A child picks a food for an animal or for a trough: the right one makes the animal happy, a wrong one is refused with a friendly hint
// (nothing is lost, nobody goes hungry because of it). Pure.
import { speciesOf } from './data';
import type { Diet, Species } from './types';

export type FoodKind = 'plants' | 'meat' | 'fish' | 'insects' | 'nectar';
export const FOODS: readonly FoodKind[] = ['plants', 'meat', 'fish', 'insects', 'nectar'];
export const FOOD_PIC: Record<FoodKind, string> = { plants: 'leafy-green', meat: 'cut-of-meat', fish: 'fish', insects: 'bug', nectar: 'blossom' };

/** Which foods a diet takes. An animal that eats both plants and meat also takes fish. */
export const ACCEPTS: Record<Diet, readonly FoodKind[]> = {
  plants: ['plants'], meat: ['meat'], fish: ['fish'], both: ['plants', 'meat', 'fish'], insects: ['insects'], nectar: ['nectar'],
};

export const isFood = (s: string): s is FoodKind => (FOODS as readonly string[]).includes(s);
export const foodsOf = (sp: Pick<Species, 'diet'>): readonly FoodKind[] => ACCEPTS[sp.diet];
export const eats = (sp: Pick<Species, 'diet'>, food: string): boolean => isFood(food) && ACCEPTS[sp.diet].includes(food);

/** What a trough holds can feed these animals (by id) of a list. */
export const eaters = (ids: readonly string[], food: string): string[] => [...new Set(ids)].filter((id) => { const sp = speciesOf(id); return sp ? eats(sp, food) : false; });

/** The first kind in a list that does not eat the food (for the hint), or null when all of them do. */
export function firstRefuser(ids: readonly string[], food: string): Species | null {
  for (const id of ids) { const sp = speciesOf(id); if (sp && !eats(sp, food)) return sp; }
  return null;
}

/** A trough accepts a food when it is empty of animals (any food) or at least one animal of the pen eats it. */
export function troughAccepts(ids: readonly string[], food: string): boolean {
  if (!isFood(food)) return false;
  if (!ids.length) return true;
  return eaters(ids, food).length > 0;
}

/** How much one meal from a trough feeds and how fast it empties (per animal meal). */
export const MEAL_FOOD = 12;
export const MEAL_FILL = 3;
/** Happiness (points of the target) of an animal that has just eaten the food it likes from a trough. */
export const TASTY_HAPPY = 6;
