// Dollars: what a finished activity pays, what the zoo is worth to a guest, how many guests come
// at a price, and the zoo's rating. Pure.
import { boostFor, gateAttract, upkeepOf } from './b6b';
import { PATH, ITEM, BLOCK, canPerform } from './catalogue';
import { speciesOf } from './data';
import { animalsIn } from './habitat';
import { pullBonus, sightOf7 } from './b7a-animals';
import { playerLevel } from './b7a-xp';
import { key, layoutOf, type Layout } from './layout';
import type { Zoo } from './types';
import { LEVEL_BONUS, type Challenge } from '../levels';

// ----- how many guests fit in -----

export const CAPACITY_MAX = 250;
/** Guests that each level of the zoo makes room for. */
export const CAPACITY_PER_LEVEL = 2;
/** How many guests can be in the zoo at once, and what each part of it makes room for (the same parts are shown to the child). */
export function capacityOf(zoo: Zoo, pens: number): { all: number; base: number; level: number; stars: number; pens: number; paths: number; parking: number } {
  const part = {
    base: 12,
    level: CAPACITY_PER_LEVEL * (playerLevel(zoo) - 1),
    stars: 7 * zoo.stars,
    pens: 2 * pens,
    paths: Math.floor(Object.keys(zoo.paths).length / 6),
    parking: 18 * zoo.items.filter((i) => i.kind === 'car-park').length,
  };
  return { ...part, all: Math.min(CAPACITY_MAX, part.base + part.level + part.stars + part.pens + part.paths + part.parking) };
}

// ----- what learning pays -----

/** Dollars for a finished activity at 1, 2 and 3 stars, before the level bonus. */
export const DOLLARS_BY_STARS = [0, 60, 120, 190] as const;
/** The most one activity can pay (3 stars at the hardest setting, first time of many). */
export const DOLLARS_MAX = Math.round(190 * (1 + LEVEL_BONUS.hard));

/**
 * What a finished activity pays in dollars: more for more stars and for the harder setting, and the same
 * game again and again pays less (`factor` is the repeat factor of the points: 1, 1, .8, .6, .4, .25).
 * A map level adds up to 20 % more for the far levels.
 */
export function dollarsFor(stars: number, challenge: Challenge, factor = 1, level = 0): number {
  const s = Math.max(0, Math.min(3, Math.round(stars)));
  if (s === 0) return 0;
  const bonus = 1 + (LEVEL_BONUS[challenge] ?? 0) + Math.min(0.2, Math.max(0, level) / 500);
  return Math.max(5, Math.round((DOLLARS_BY_STARS[s] * bonus * factor) / 5) * 5);
}

// ----- facts about the zoo -----

export interface Facts {
  species: number;
  animals: number;
  /** average animal happiness 0..100 (0 with no animals) */
  happy: number;
  /** the sum of what guests can see: appeal times happiness, one entry per species with a bonus for a group */
  sights: number;
  exhibits: number;
  /** 0..1 */
  clean: number;
  facilities: number;
  scenery: number;
  /** the number of guests the zoo can hold at once */
  capacity: number;
  count: Record<string, number>;
  pathTiles: number;
  sick: number;
  hungry: number;
  /** arenas, and the kinds of animal in the zoo that can perform in a show there */
  arenas: number;
  cast: number;
  /** guests' halls (aquarium hall, aviary dome, reptile house) */
  halls: number;
}

export function countTag(zoo: Zoo, tag: string): number {
  return zoo.items.reduce((n, it) => n + (ITEM.get(it.kind)?.tag === tag ? 1 : 0), 0);
}

export function factsOf(zoo: Zoo, L: Layout = layoutOf(zoo)): Facts {
  const count: Record<string, number> = {};
  for (const it of zoo.items) count[it.kind] = (count[it.kind] ?? 0) + 1;
  const bySpecies = new Map<string, { n: number; sight: number }>();
  let happy = 0;
  let sick = 0;
  let hungry = 0;
  const kept = new Set<number>();
  for (const ex of L.exhibits) for (const a of animalsIn(zoo, L, ex)) kept.add(a.id);
  for (const a of zoo.animals) {
    if (!kept.has(a.id)) continue;
    const sp = speciesOf(a.sp);
    if (!sp) continue;
    happy += a.happy;
    if (a.health < 45) sick++;
    if (a.food < 35) hungry++;
    const e = bySpecies.get(a.sp) ?? { n: 0, sight: 0 };
    e.n++;
    e.sight += sightOf7(zoo, a, sp.appeal);
    bySpecies.set(a.sp, e);
  }
  const animals = kept.size;
  let sights = 0;
  for (const [, e] of bySpecies) sights += (e.sight / e.n) * (1 + 0.25 * Math.min(3, e.n - 1)) * Math.min(1.3, 0.7 + 0.15 * e.n);
  const pathTiles = Object.keys(zoo.paths).length;
  const litter = Object.values(zoo.litter).reduce((a, b) => a + b, 0);
  const dirty = zoo.animals.reduce((n, a) => n + (a.dirt > 60 ? 1 : 0), 0);
  const clean = Math.max(0, 1 - litter / (8 + pathTiles * 0.25 + zoo.visitors.length * 0.5) - (animals ? dirty / animals : 0) * 0.5);
  const stars = zoo.stars;
  const parking = (count['car-park'] ?? 0) * 18;
  const room = Math.min(220, 12 + 7 * stars + 2 * L.exhibits.length + parking + Math.floor(pathTiles / 6));
  const capacity = capacityOf(zoo, L.exhibits.length).all;
  const toilets = countTag(zoo, 'toilet') + (count['toilets'] ?? 0) * 2;
  const eats = countTag(zoo, 'food') + countTag(zoo, 'restaurant') * 2 + countTag(zoo, 'snack');
  const drinks = countTag(zoo, 'drink') + countTag(zoo, 'fountain') + countTag(zoo, 'restaurant');
  const seats = countTag(zoo, 'bench') + 0;
  const bins = countTag(zoo, 'bin');
  // (the room that the level of the zoo adds asks for no more shops and toilets here, so that a higher level never costs a star)
  const need = Math.max(1, room / 25);
  const ratio = (have: number, want: number) => Math.min(1, have / Math.max(1, want));
  const extra = (countTag(zoo, 'info') ? 0.4 : 0) + (countTag(zoo, 'firstaid') ? 0.3 : 0) + (countTag(zoo, 'souvenir') ? 0.3 : 0);
  const facilities = Math.min(1, (ratio(toilets, need) + ratio(eats, need) + ratio(drinks, need) + ratio(seats, need) + ratio(bins, Math.max(1, pathTiles / 14))) / 5 * 0.8 + extra * 0.2);
  let scenic = 0;
  for (const it of zoo.items) {
    const d = ITEM.get(it.kind);
    if (d && (d.cat === 'scenery' || d.cat === 'fun' || d.tag === 'lamp')) scenic += d.appeal + (d.building ? boostFor(it).appeal : 0);
  }
  for (const p of Object.values(zoo.paths)) scenic += PATH.get(p)?.nice ? 0.3 : 0;
  const land = zoo.land.length * BLOCK * BLOCK;
  const scenery = Math.min(1, scenic / (4 + land / 14));
  return { species: bySpecies.size, animals, happy: animals ? happy / animals : 0, sights, exhibits: L.exhibits.length, clean, facilities, scenery, capacity, count, pathTiles, sick, hungry, arenas: count['show-arena'] ?? 0, cast: [...bySpecies.keys()].filter(canPerform).length, halls: countTag(zoo, 'hall') };
}

// ----- rating -----

export const STAR_AT = [0, 25, 45, 65, 82] as const;
export const starsOf = (score: number): number => 1 + STAR_AT.slice(1).filter((t) => score >= t).length;

export interface Rating { score: number; stars: number; parts: Record<'animals' | 'happy' | 'guests' | 'clean' | 'facilities' | 'scenery', number> }

/** The zoo rating: 0..100 and 1 to 5 stars. */
export function ratingOf(zoo: Zoo, f: Facts = factsOf(zoo)): Rating {
  const crowd = Math.min(1, f.animals / 8);
  const parts = {
    // variety and number of animals
    animals: 30 * Math.min(1, (f.species * 1.0 + f.animals * 0.25) / 45),
    happy: 20 * (f.happy / 100) * crowd,
    guests: 15 * (zoo.mood / 100) * Math.min(1, 0.4 + f.animals / 10),
    clean: 10 * f.clean * Math.min(1, 0.3 + f.animals / 6),
    facilities: 15 * f.facilities,
    scenery: 10 * f.scenery,
  };
  const score = Math.round(Object.values(parts).reduce((a, b) => a + b, 0) * 10) / 10;
  return { score, stars: starsOf(score), parts };
}

// ----- guests, price and value -----

/** What a guest will pay grows slowly once a zoo is big: past this, each extra dollar of worth counts a third. */
const WORTH_KNEE = 12;
/** What the gate may ask is this part of what a zoo was first worth: learning is the main income, guests are the bonus. */
const GATE_SCALE = 0.4;

/** What the zoo is worth to a guest in dollars: the most they would happily pay at the gate. */
export function worthOf(zoo: Zoo, f: Facts = factsOf(zoo)): number {
  const sights = Math.log(1 + f.sights / 5) * 7;
  const comfort = 1 + 3 * f.facilities + 2 * f.clean + 2 * f.scenery;
  const fun = zoo.items.reduce((n, it) => n + (ITEM.get(it.kind)?.cat === 'fun' ? 0.8 : 0), 0);
  // (the gate must not pay more than the learning does: a zoo is built with dollars from activities first)
  const w = (2 + sights + comfort * 0.6 + fun) * (0.75 + 0.1 * zoo.stars);
  return Math.max(2, Math.round((w <= WORTH_KNEE ? w : WORTH_KNEE + (w - WORTH_KNEE) * 0.35) * GATE_SCALE * 10) / 10);
}

const PRICE_CURVE: Array<[number, number]> = [[0, 1.3], [0.5, 1.15], [1, 0.7], [1.5, 0.25], [2, 0.05], [3, 0]];

/** How many guests come at this price compared with a fair one: 1.3 when it is a bargain, 0 when it is far too much. */
export function priceFactor(price: number, worth: number): number {
  const r = worth > 0 ? price / worth : 9;
  for (let i = 1; i < PRICE_CURVE.length; i++) {
    const [r1, v1] = PRICE_CURVE[i];
    const [r0, v0] = PRICE_CURVE[i - 1];
    if (r <= r1) return v0 + ((v1 - v0) * (r - r0)) / (r1 - r0);
  }
  return 0;
}

export type Value = 'free' | 'cheap' | 'fair' | 'pricey' | 'toomuch';
/** The hint beside the price slider. */
export function valueHint(price: number, worth: number): Value {
  if (price <= 0) return 'free';
  const r = price / Math.max(1, worth);
  return r < 0.6 ? 'cheap' : r <= 1.05 ? 'fair' : r <= 1.6 ? 'pricey' : 'toomuch';
}

/** How many guests come on a day at the current price (before the zoo is full). */
export function guestsPerDay(zoo: Zoo, f: Facts = factsOf(zoo), worth: number = worthOf(zoo, f)): number {
  if (f.animals === 0) return 0;
  // (each new kind draws fewer guests than the one before after the tenth, so that a big zoo does not pay for itself)
  const kinds = 4 * Math.min(10, f.species) + 0.9 * Math.max(0, f.species - 10);
  const raw = 10 + kinds + 0.9 * Math.min(f.animals, 50) * (f.happy / 100) + (f.arenas ? 3 * Math.min(4, f.cast) : 0) + 2 * Math.min(3, f.halls) + pullBonus(zoo);
  // a small zoo draws what it always did; past 40 each extra point of pull counts less than half
  const pull = raw <= 40 ? raw : 40 + (raw - 40) * 0.45;
  const pop = 0.55 + 0.12 * zoo.stars;
  // (a zoo of a higher level is better known: each level draws a little more)
  const known = 1 + 0.008 * (playerLevel(zoo) - 1);
  const full = Math.min(160, pull * pop) * known * priceFactor(zoo.price, worth) * (0.55 + 0.45 * Math.min(1, zoo.mood / 70));
  // guests walk only on paths: when no animal can be seen from a path, hardly anyone comes (the ones who do are lost and leave)
  return Math.round(full * gateAttract(zoo) * (anySeen(zoo) ? 1 : UNSEEN_SHARE));
}

/** The share of the guests that still come when no animal can be seen from a path. */
export const UNSEEN_SHARE = 0.12;

/** Whether some enclosure that has animals in it can be seen from a path that the gate reaches. */
export function anySeen(zoo: Zoo): boolean {
  const L = layoutOf(zoo);
  return L.exhibits.some((e) => (L.views.get(e.id)?.length ?? 0) > 0 && animalsIn(zoo, L, e).length > 0);
}

/** The upkeep of everything for a day: animals, things and wages. */
export function costsPerDay(zoo: Zoo): { animals: number; things: number; wages: number; total: number } {
  const animals = zoo.animals.reduce((n, a) => n + (speciesOf(a.sp)?.upkeep ?? 0), 0);
  const things = zoo.items.reduce((n, it) => n + upkeepOf(it), 0);
  const wages = Math.round(zoo.staff.reduce((n, s) => n + s.wage, 0) * (zoo.items.some((i) => ITEM.get(i.kind)?.tag === 'staffroom') ? 0.9 : 1));
  return { animals, things, wages, total: animals + things + wages };
}

export const tileKey = key;
