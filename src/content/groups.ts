// What belongs together: groups of the picture words, for the thinking games
// (find it, the odd one out, sorting).
import type { SayKey } from '../i18n';

export interface Group {
  id: string;
  /** the name of the group, for a sorting basket */
  name: SayKey;
  /** "Which one is an animal?" */
  ask: SayKey;
  /** a picture that stands for the whole group */
  pic: string;
  words: string[];
}

const G = (id: string, name: SayKey, ask: SayKey, pic: string, words: string): Group => ({ id, name, ask, pic, words: words.split(' ') });

export const GROUPS: Group[] = [
  G('animals', 'groupAnimals', 'askAnimal', 'paw-prints',
    'lion elephant giraffe zebra rhino hippo leopard monkey crocodile penguin flamingo owl tortoise dolphin whale shark snake tiger kangaroo parrot bat fox wolf bear cat dog horse pig rabbit goat sheep cow duck chicken mouse frog fish octopus crab bee butterfly snail spider'),
  G('food', 'groupFood', 'askFood', 'fork-and-knife',
    'apple banana carrot egg tomato watermelon strawberry grapes orange pineapple pear lemon bread cheese cake potato mango mushroom hamburger popcorn'),
  G('vehicles', 'groupVehicles', 'askVehicle', 'automobile',
    'bicycle car van bus train boat plane rocket ship tractor helicopter motorcycle ambulance'),
  G('clothes', 'groupClothes', 'askClothes', 't-shirt', 'coat hat shoe sock cap shirt dress tie'),
  G('body', 'groupBody', 'askBody', 'flexed-biceps', 'nose tooth hand arm leg foot mouth ear eye'),
  G('toys', 'groupToys', 'askToy', 'teddy-bear', 'ball balloon kite teddy yoyo drum robot'),
  // groups inside the animals and the food: for harder questions
  G('fruit', 'groupFruit', 'askFruit', 'red-apple', 'apple banana watermelon strawberry grapes orange pineapple pear lemon mango'),
  G('otherfood', 'groupOtherFood', 'askFood', 'fork-and-knife', 'carrot egg tomato bread cheese cake potato mushroom hamburger popcorn'),
  G('farm', 'groupFarm', 'askFarm', 'tractor', 'horse pig goat sheep cow duck chicken'),
  G('wild', 'groupWild', 'askWild', 'deciduous-tree', 'lion elephant giraffe zebra rhino hippo leopard monkey crocodile tiger kangaroo wolf bear'),
  G('sea', 'groupSea', 'askSea', 'water-wave', 'dolphin whale shark fish octopus crab'),
  G('birds', 'groupBirds', 'askBird', 'bird', 'penguin flamingo owl parrot duck chicken'),
  G('land', 'groupLand', 'askLand', 'deciduous-tree', 'lion elephant giraffe zebra monkey tiger kangaroo wolf bear cat dog horse pig rabbit goat sheep cow mouse'),
];

export const GROUP: ReadonlyMap<string, Group> = new Map(GROUPS.map((g) => [g.id, g]));

export function group(id: string): Group {
  const g = GROUP.get(id);
  if (!g) throw new Error(`Unknown group: ${id}`);
  return g;
}

/** Pairs of groups that have nothing to do with each other: easy to tell apart. */
export const FAR_PAIRS: Array<[string, string]> = [
  ['animals', 'food'], ['animals', 'vehicles'], ['animals', 'clothes'], ['food', 'vehicles'], ['food', 'clothes'], ['food', 'toys'],
  ['vehicles', 'clothes'], ['vehicles', 'body'], ['clothes', 'fruit'], ['toys', 'animals'], ['body', 'food'],
];

/** Pairs of groups that are close: it takes some thought. */
export const CLOSE_PAIRS: Array<[string, string]> = [
  ['farm', 'wild'], ['fruit', 'otherfood'], ['sea', 'land'], ['birds', 'land'], ['sea', 'farm'], ['clothes', 'body'], ['toys', 'vehicles'],
];

/**
 * Groups that are never the one asked for: "which one can you eat?" has no
 * single answer among fruit, nor "which one lives on land?" among birds.
 * (They are still what the others are: "which one is a fruit?" among other food.)
 */
const NEVER_ASKED: ReadonlySet<string> = new Set(['otherfood', 'land']);

/** Of two groups: the one a question asks for, and the one the wrong answers come from. */
export function askedAndOthers(pair: readonly [string, string], rnd: () => number): [Group, Group] {
  const [a, b] = pair.map(group);
  if (NEVER_ASKED.has(a.id)) return [b, a];
  if (NEVER_ASKED.has(b.id)) return [a, b];
  return rnd() < 0.5 ? [a, b] : [b, a];
}

/** Three groups for three baskets. */
export const TRIPLES: Array<[string, string, string]> = [
  ['animals', 'food', 'vehicles'], ['animals', 'clothes', 'food'], ['vehicles', 'toys', 'fruit'], ['farm', 'sea', 'fruit'], ['clothes', 'body', 'food'],
];

/** Pictures used by the groups that are not words. */
export const GROUP_PICS = [...new Set(GROUPS.map((g) => g.pic))];
