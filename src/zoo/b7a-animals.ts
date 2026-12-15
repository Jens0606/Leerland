// Each animal's own level (1 to 10), its sex (the child can switch it; breeding will use it in batch 7b) and its small needs (play and thirst).
// The level adds to how much guests like the animal; a baby draws twice the guests. Pure; the numbers are in zoo-config.ts.
import { ZOO_CONFIG as C } from './zoo-config';
import { STAGE_SIGHT, stageOf } from './growth';
import type { AnimalRec, Sex } from './b7a-state';
import type { Zoo, ZooAnimal } from './types';

/** The animal's record (made the first time it is looked at: sex from its number, so that a pair of new animals is usually one of each). */
export function recOf(zoo: Pick<Zoo, 'extra'>, a: Pick<ZooAnimal, 'id'>): AnimalRec {
  const m = zoo.extra.b7a.an;
  const k = String(a.id);
  return (m[k] ??= { xp: 0, sex: a.id % 2 === 0 ? 'f' : 'm', play: 0, thirst: 0 });
}

export const animalLevel = (zoo: Pick<Zoo, 'extra'>, a: Pick<ZooAnimal, 'id'>): number => levelOfXp(zoo.extra.b7a.an[String(a.id)]?.xp ?? 0);
export const levelOfXp = (xp: number): number => Math.max(1, Math.min(C.animal.max, 1 + Math.floor(xp / C.animal.xpPerLevel)));
/** How far into the animal's level (0 to 1). */
export function animalProgress(zoo: Pick<Zoo, 'extra'>, a: Pick<ZooAnimal, 'id'>): number {
  const xp = zoo.extra.b7a.an[String(a.id)]?.xp ?? 0;
  return levelOfXp(xp) >= C.animal.max ? 1 : (xp % C.animal.xpPerLevel) / C.animal.xpPerLevel;
}

/** Care makes an animal grow in level. Returns true when it reached a new level. */
export function giveAnimalXp(zoo: Pick<Zoo, 'extra'>, a: Pick<ZooAnimal, 'id'>, n: number): boolean {
  if (!(n > 0)) return false;
  const r = recOf(zoo, a);
  const before = levelOfXp(r.xp);
  r.xp = Math.min(C.animal.xpPerLevel * C.animal.max, r.xp + n);
  return levelOfXp(r.xp) > before;
}

export const sexOf = (zoo: Pick<Zoo, 'extra'>, a: Pick<ZooAnimal, 'id'>): Sex => recOf(zoo, a).sex;
/** The child switches the animal between male and female (nothing else changes until breeding uses it). */
export function switchSex(zoo: Pick<Zoo, 'extra'>, a: Pick<ZooAnimal, 'id'>): Sex {
  const r = recOf(zoo, a);
  r.sex = r.sex === 'm' ? 'f' : 'm';
  return r.sex;
}

/** The popularity (appeal) that the animal's level adds. */
export const appealBonus = (zoo: Pick<Zoo, 'extra'>, a: Pick<ZooAnimal, 'id'>): number => (animalLevel(zoo, a) - 1) * C.animal.appealPerLevel;

/** How much one animal draws guests through what they can see: its appeal (and level) by happiness, much more for a baby (config). */
export function sightOf7(zoo: Pick<Zoo, 'extra'>, a: ZooAnimal, appeal: number): number {
  const st = stageOf(a);
  const stage = st === 'baby' ? C.animal.babyVisitors : STAGE_SIGHT[st];
  return (appeal + appealBonus(zoo, a)) * (a.happy / 100) * stage;
}

/** The extra pull on the number of guests from the levels of the animals and from the babies (up to six of them count twice). */
export function pullBonus(zoo: Zoo): number {
  let lv = 0;
  let babies = 0;
  for (const a of zoo.animals) {
    lv += animalLevel(zoo, a) - 1;
    if (stageOf(a) === 'baby' && babies < 6) { babies++; lv += (C.animal.babyVisitors - 1) * 0.9 * (a.happy / 100) * 3; }
  }
  return Math.min(12, lv * 0.15);
}

/** The level a baby starts at from its parents (batch 7b will call this; for now only its XP is worked out): a share of the better parent. */
export function inheritedXp(zoo: Pick<Zoo, 'extra'>, parents: ReadonlyArray<Pick<ZooAnimal, 'id'>>): number {
  const best = Math.max(0, ...parents.map((p) => zoo.extra.b7a.an[String(p.id)]?.xp ?? 0));
  return Math.floor(best * 0.5);
}
