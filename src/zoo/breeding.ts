// Babies. A pair of grown-up animals of one kind that are healthy and happy, in a pen with room, a shelter to raise the baby in and no
// unsuitable neighbours, grow closer day by day; after BOND_DAYS a baby is born. Then the parents rest, and there is a limit to how many young
// animals a pen and a zoo hold at one time, so that it cannot be hurried or spammed. A baby costs nothing and counts as one of its kind.
import { speciesOf } from './data';
import { babyBonus } from './events';
import { animalsIn } from './habitat';
import { isGrownUp, isYoung } from './growth';
import type { Exhibit, Layout } from './layout';
import type { Analysis, Ev } from './sim';
import type { Zoo, ZooAnimal } from './types';
import { bondDays, noteAttempt, onBirth, penShelterLevel, restDays, rollBaby, sexOfAnimal, shelterNeed } from './b7b-breed';
import { groundFit } from './habitat';
import { B7B_CONFIG } from './zoo-config';

/** Days that a ready pair needs before a baby comes (with no Breeding Centre; a centre makes it shorter: b7b-breed.ts `bondDays`). */
export const BOND_DAYS = 2;
/** Days that the parents rest after a baby (with no Breeding Centre: `restDays`). */
export const REST_DAYS = 5;
/** The most young animals (babies and juveniles) of one kind in a pen, and in the whole zoo. */
export const MAX_YOUNG_PEN = 2;
export const MAX_YOUNG_ZOO = 6;
/** Grown-ups must be at least this happy, healthy and fed. */
export const NEED_HAPPY = 65;
export const NEED_HEALTH = 60;
export const NEED_FOOD = 40;

export type BreedWhy = 'adults' | 'mood' | 'room' | 'den' | 'mixed' | 'rest' | 'young' | 'full' | 'shelter' | 'sex';
export interface BreedInfo {
  /** whether a baby is on its way (everything is right) */
  ready: boolean;
  /** the first thing that is missing, or null when ready */
  why: BreedWhy | null;
  /** days the pair has been ready, and days needed */
  days: number;
  need: number;
  /** the grown-ups that would be the parents */
  parents: ZooAnimal[];
}

const youngCount = (zoo: Zoo): number => zoo.animals.filter((a) => isYoung(a)).length;

/** Whether the animals of a kind in a pen may have a baby, and if not, why not. */
export function breedInfo(zoo: Zoo, L: Layout, an: Analysis, ex: Exhibit, spId: string, all?: ZooAnimal[]): BreedInfo {
  const sp = speciesOf(spId);
  const here = all ?? animalsIn(zoo, L, ex);
  const mine = here.filter((a) => a.sp === spId);
  const grown = mine.filter((a) => isGrownUp(a));
  const fit = grown.filter((a) => a.happy > NEED_HAPPY && a.health > NEED_HEALTH && a.food > NEED_FOOD && !a.ill);
  // (7b: a boy and a girl make the pair when the pen has both; else the first two, and the card says that a boy and a girl are needed)
  const boy = fit.find((a) => sexOfAnimal(zoo, a) === 'm');
  const girl = fit.find((a) => sexOfAnimal(zoo, a) === 'f');
  const pair = boy && girl;
  const parents = pair ? [girl, boy] : fit.slice(0, 2);
  const days = parents.length ? Math.min(...parents.map((a) => zoo.extra.b3.bond[String(a.id)] ?? 0)) : 0;
  const out = (why: BreedWhy | null): BreedInfo => ({ ready: why === null, why, days, need: bondDays(zoo), parents });
  if (!sp) return out('adults');
  if (grown.length < 2) return out('adults');
  if (parents.length < 2) return out('mood');
  const needs = an.needs.get(parents[0].id);
  if (needs?.mixed) return out('mixed');
  if (!(needs?.shelter ?? ex.shelters > 0)) return out('den');
  if (penShelterLevel(zoo, ex) < shelterNeed(sp)) return out('shelter');
  if (!pair) return out('sex');
  const used = here.reduce((n, a) => n + (speciesOf(a.sp)?.space ?? 1) * (a.baby ? 0.5 : 1), 0);
  if (ex.tiles.length < (used + sp.space * 0.5) * 1.1) return out('room');
  const day = zoo.day;
  if (parents.some((a) => day - (zoo.extra.b3.last[String(a.id)] ?? -99) < restDays(zoo))) return out('rest');
  if (mine.filter((a) => isYoung(a)).length >= MAX_YOUNG_PEN) return out('young');
  if (youngCount(zoo) >= MAX_YOUNG_ZOO) return out('full');
  return out(null);
}

/** At the end of a day: pairs that are ready grow closer, and a baby is born where the bond is long enough. Returns the babies. */
export function breedDay(zoo: Zoo, L: Layout, an: Analysis, ev: Ev[]): ZooAnimal[] {
  const b3 = zoo.extra.b3;
  const born: ZooAnimal[] = [];
  const seen = new Set<number>();
  for (const ex of L.exhibits) {
    const all = animalsIn(zoo, L, ex);
    for (const id of new Set(all.map((a) => a.sp))) {
      const info = breedInfo(zoo, L, an, ex, id, all);
      // (every grown-up of a kind that is not ready loses a day of its bond, so a pair that is unhappy for a while starts again)
      const mine = all.filter((a) => a.sp === id && isGrownUp(a));
      for (const a of mine) seen.add(a.id);
      if (!info.ready) {
        for (const a of mine) { const k = String(a.id); if (b3.bond[k]) b3.bond[k] = Math.max(0, b3.bond[k] - 1); if (!b3.bond[k]) delete b3.bond[k]; }
        continue;
      }
      for (const a of info.parents) b3.bond[String(a.id)] = (b3.bond[String(a.id)] ?? 0) + 1;
      if (info.days + 1 < info.need) continue;
      if (born.some((b) => b.sp === id) || youngCount(zoo) + born.length >= MAX_YOUNG_ZOO) continue;
      // (7b) the chance of a baby: a failed attempt only makes the next one likelier, and the pair tries again the next day
      if (!rollBaby(zoo, id)) {
        noteAttempt(zoo, id, false);
        for (const a of info.parents) b3.bond[String(a.id)] = Math.max(0, info.need - B7B_CONFIG.breed.retryDays);
        continue;
      }
      noteAttempt(zoo, id, true);
      const mum = info.parents[0];
      const baby: ZooAnimal = { id: zoo.nextId++, sp: id, x: mum.x, y: mum.y, food: 90, health: 100, happy: 70, dirt: 0, age: 0, baby: true, tx: mum.x, ty: mum.y, wait: 1, dir: 1 };
      born.push(baby);
      const fit = groundFit(speciesOf(id)!, ex) >= B7B_CONFIG.album.minFit;
      const rare = onBirth(zoo, baby, info.parents, fit);
      for (const a of info.parents) { b3.last[String(a.id)] = zoo.day; delete b3.bond[String(a.id)]; }
      // a baby is a celebration: a few dollars (the child names it)
      const bonus = babyBonus(id);
      zoo.dollars += bonus;
      ev.push({ type: 'baby', sp: id, x: baby.x, y: baby.y, id: baby.id, bonus, ...(rare ? { rare } : {}) });
    }
  }
  // (bonds and rests of animals that are gone are let go)
  const live = new Set(zoo.animals.map((a) => String(a.id)));
  for (const k of Object.keys(b3.bond)) if (!live.has(k)) delete b3.bond[k];
  for (const k of Object.keys(b3.last)) if (!live.has(k)) delete b3.last[k];
  void seen;
  return born;
}
