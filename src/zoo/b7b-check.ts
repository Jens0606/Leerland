// What a pair still needs before a baby can come, as a friendly list (batch 7b): every condition, ticked or not (breedInfo only says the first one that is missing).
// Pure; the panel draws it.
import { MAX_YOUNG_PEN, MAX_YOUNG_ZOO, NEED_FOOD, NEED_HAPPY, NEED_HEALTH } from './breeding';
import { speciesOf } from './data';
import { isGrownUp, isYoung } from './growth';
import { animalsIn } from './habitat';
import { penShelterLevel, restDays, sexOfAnimal, shelterNeed } from './b7b-breed';
import type { Exhibit, Layout } from './layout';
import type { Analysis } from './sim';
import type { Zoo } from './types';

export type CheckId = 'adults' | 'mood' | 'sex' | 'den' | 'shelter' | 'room' | 'mixed' | 'rest' | 'young';
export interface Check { id: CheckId; ok: boolean; have?: number; need?: number }

export function breedChecks(zoo: Zoo, L: Layout, an: Analysis, ex: Exhibit, spId: string): Check[] {
  const sp = speciesOf(spId);
  if (!sp) return [];
  const here = animalsIn(zoo, L, ex);
  const mine = here.filter((a) => a.sp === spId);
  const grown = mine.filter((a) => isGrownUp(a));
  const fit = grown.filter((a) => a.happy > NEED_HAPPY && a.health > NEED_HEALTH && a.food > NEED_FOOD && !a.ill);
  const pair = fit.some((a) => sexOfAnimal(zoo, a) === 'm') && fit.some((a) => sexOfAnimal(zoo, a) === 'f');
  const needs = an.needs.get((fit[0] ?? grown[0] ?? mine[0])?.id ?? -1);
  const used = here.reduce((n, a) => n + (speciesOf(a.sp)?.space ?? 1) * (a.baby ? 0.5 : 1), 0);
  const have = penShelterLevel(zoo, ex);
  const need = shelterNeed(sp);
  const parents = fit.slice(0, 2);
  const rested = !parents.some((a) => zoo.day - (zoo.extra.b3.last[String(a.id)] ?? -99) < restDays(zoo));
  const young = mine.filter((a) => isYoung(a)).length < MAX_YOUNG_PEN && zoo.animals.filter((a) => isYoung(a)).length < MAX_YOUNG_ZOO;
  return [
    { id: 'adults', ok: grown.length >= 2, have: grown.length, need: 2 },
    { id: 'mood', ok: fit.length >= 2 },
    { id: 'sex', ok: pair },
    { id: 'den', ok: needs?.shelter ?? ex.shelters > 0 },
    { id: 'shelter', ok: have >= need, have, need },
    { id: 'room', ok: ex.tiles.length >= (used + sp.space * 0.5) * 1.1 },
    { id: 'mixed', ok: !needs?.mixed },
    { id: 'rest', ok: rested },
    { id: 'young', ok: young },
  ];
}
