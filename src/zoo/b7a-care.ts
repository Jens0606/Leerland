// Hands-on care and the little needs that come back with time. The child cleans a pen (the mess is the animals' dirt), plays with an animal (a toy it likes
// makes it happier) and pets it; a pen's animals also want to play and drink every so often. Keepers do all of it by themselves, more often with each level,
// so that doing it by hand is rewarded and never needed. Nobody is ever punished: unmet needs only take a little off an animal's happiness. Pure.
import { ITEM } from './catalogue';
import { speciesOf } from './data';
import { animalsIn } from './habitat';
import { likedToys } from './toys';
import { awayAtTraining, giveXp, levelOf } from './b4-staff';
import { emptyPenalty, equipClass, working as gearWorking } from './b7a-equip';
import { giveAnimalXp, recOf } from './b7a-animals';
import { giveCareXp } from './b7a-xp';
import { ZOO_CONFIG as C } from './zoo-config';
import type { Exhibit, Layout } from './layout';
import type { Zoo, ZooAnimal } from './types';

const clamp = (v: number, a = 0, b = 100): number => Math.max(a, Math.min(b, v));

// ----- needs that come back -----

/** The happiness (target points) lost for a thirst or a wish to play that has been waiting, and for a very dirty coat. Negative or 0. */
export function needPenalty(zoo: Pick<Zoo, 'extra'>, a: ZooAnimal): number {
  const r = zoo.extra.b7a.an[String(a.id)];
  let p = 0;
  if (r) {
    if (r.thirst > C.needs.thirstFrom) p += C.needs.penalty;
    if (r.play > C.needs.playFrom) p += C.needs.penalty;
  }
  if (a.dirt > C.needs.dirtFrom) p += C.needs.dirtPenalty;
  return p ? -p : 0;
}

/** What a pen's animals lose in happiness all in all (needs and empty things) for the target of `updateAnimal`. */
export const happyDelta = (zoo: Pick<Zoo, 'extra'>, a: ZooAnimal, ex: Pick<Exhibit, 'items'> | undefined): number => needPenalty(zoo, a) - emptyPenalty(zoo, ex);

/** Game minutes pass: animals want to play and drink again; a toy or water with charges in the pen settles it (and animals of a slow-growing level learn). */
export function stepNeeds(zoo: Zoo, L: Layout, gm: number): void {
  for (const ex of L.exhibits) {
    const list = animalsIn(zoo, L, ex);
    if (!list.length) continue;
    const toy = gearWorking(zoo, ex, 'toy');
    // (water: a pond with charges, or the water of the pen itself when it has no pond to run down)
    const pond = ex.items.some((i) => equipClass(i.kind) === 'water');
    const water = pond ? gearWorking(zoo, ex, 'water') : ex.water;
    for (const a of list) {
      const sp = speciesOf(a.sp);
      if (!sp) continue;
      const r = recOf(zoo, a);
      r.play = clamp(r.play + (toy ? -(gm * 200) / C.needs.playEvery : (gm * 100) / C.needs.playEvery));
      r.thirst = sp.needsWater ? clamp(r.thirst + (water ? -(gm * 300) / C.needs.thirstEvery : (gm * 100) / C.needs.thirstEvery)) : 0;
      // a content animal grows in level slowly by itself
      if (a.happy > 60) giveAnimalXp(zoo, a, (gm / 60) * C.animal.hoursPerXp);
    }
  }
}

// ----- by hand -----

/** The animals of one pen. */
const inPen = (zoo: Zoo, L: Layout, exId: number): ZooAnimal[] => { const ex = L.exhibits[exId]; return ex ? animalsIn(zoo, L, ex) : []; };

/** How many piles of mess a pen has now (0 when it is clean enough). */
export function piles(zoo: Zoo, L: Layout, exId: number): number {
  const list = inPen(zoo, L, exId);
  if (!list.length) return 0;
  const worst = Math.max(...list.map((a) => a.dirt));
  const total = list.reduce((n, a) => n + a.dirt, 0) / list.length;
  const d = Math.max(worst * 0.6, total);
  if (d < C.care.dirtPerPile * 0.6) return 0;
  return Math.max(1, Math.min(C.care.maxPiles, Math.round(d / C.care.dirtPerPile)));
}

/** The child swept some of the piles (`got` of `all`): the pen's dirt goes down in step and the animals are glad. Returns the dollars and XP given. */
export function sweep(zoo: Zoo, L: Layout, exId: number, got: number, all: number): { dollars: number; xp: number; n: number } {
  const list = inPen(zoo, L, exId);
  if (!list.length || got <= 0 || all <= 0) return { dollars: 0, xp: 0, n: 0 };
  const share = Math.min(1, got / all);
  for (const a of list) {
    a.dirt = Math.max(0, a.dirt * (1 - share));
    a.happy = clamp(a.happy + C.care.cleanHappy * share);
    giveAnimalXp(zoo, a, C.animal.careXp * 0.5 * share);
  }
  const dollars = Math.max(0, Math.round(C.care.cleanDollars * got));
  zoo.dollars += dollars;
  zoo.extra.b7a.cleaned += got;
  const xp = giveCareXp(zoo, C.xp.clean * share);
  return { dollars, xp, n: list.length };
}

/** The toys that the child may choose from for an animal: the ones it likes first (catalogue ids that have a picture). */
export function toyChoices(spId: string): string[] {
  const sp = speciesOf(spId);
  const liked = sp ? likedToys(sp).filter((k) => ITEM.has(k)) : [];
  const more = ['ball', 'log', 'tyres', 'rope-swing', 'puzzle-feeder'].filter((k) => ITEM.has(k) && !liked.includes(k));
  return [...liked, ...more].slice(0, 4);
}
export const likesToy = (spId: string, toy: string): boolean => { const sp = speciesOf(spId); return Boolean(sp && likedToys(sp).includes(toy)); };

/** The child played with an animal with a toy. Returns the happiness given, the dollars and whether it reached a new animal level. */
export function play(zoo: Zoo, animalId: number, toy: string): { ok: boolean; happy: number; dollars: number; levelUp: boolean } {
  const a = zoo.animals.find((x) => x.id === animalId);
  if (!a || !speciesOf(a.sp)) return { ok: false, happy: 0, dollars: 0, levelUp: false };
  const before = a.happy;
  a.happy = clamp(a.happy + C.care.playHappy + (likesToy(a.sp, toy) ? C.care.playLiked : 0));
  recOf(zoo, a).play = 0;
  const up = giveAnimalXp(zoo, a, C.animal.careXp * 2);
  zoo.dollars += C.care.playDollars;
  zoo.extra.b7a.played++;
  giveCareXp(zoo, C.xp.play);
  return { ok: true, happy: Math.round(a.happy - before), dollars: C.care.playDollars, levelUp: up };
}

/** A pet: a heart and a little happiness (the XP for it is limited each real day, the happiness is not). */
export function pet(zoo: Zoo, animalId: number): { ok: boolean; happy: number; levelUp: boolean } {
  const a = zoo.animals.find((x) => x.id === animalId);
  if (!a || !speciesOf(a.sp)) return { ok: false, happy: 0, levelUp: false };
  const before = a.happy;
  a.happy = clamp(a.happy + C.care.petHappy);
  const r = recOf(zoo, a);
  r.play = Math.max(0, r.play - 6);
  const up = giveAnimalXp(zoo, a, C.animal.careXp * 0.25);
  zoo.extra.b7a.petted++;
  giveCareXp(zoo, C.xp.pet, 'pet');
  return { ok: true, happy: Math.round(a.happy - before), levelUp: up };
}

/** The child gives water to a pen's thirsty animals (free). Returns how many drank. */
export function giveWater(zoo: Zoo, L: Layout, exId: number): number {
  let n = 0;
  for (const a of inPen(zoo, L, exId)) {
    const r = recOf(zoo, a);
    if (r.thirst > C.needs.thirstFrom * 0.5) { r.thirst = 0; a.happy = clamp(a.happy + C.care.waterHappy); n++; }
  }
  if (n) { zoo.extra.b7a.watered += n; giveCareXp(zoo, C.xp.water); }
  return n;
}

// ----- the pens that want something (for the pins) -----

export type WantKind = 'play' | 'water';
export interface Want { ex: number; kind: WantKind; animal: number }
/** The pens whose animals want to play or to drink, with the animal that has waited longest. */
export function wants(zoo: Zoo, L: Layout): Want[] {
  const out: Want[] = [];
  for (const ex of L.exhibits) {
    const list = animalsIn(zoo, L, ex);
    if (!list.length) continue;
    let w: ZooAnimal | null = null;
    let wv = 0;
    let t: ZooAnimal | null = null;
    let tv = 0;
    for (const a of list) {
      const r = zoo.extra.b7a.an[String(a.id)];
      if (!r) continue;
      if (r.play > C.needs.playFrom && r.play > wv) { w = a; wv = r.play; }
      if (speciesOf(a.sp)?.needsWater && r.thirst > C.needs.thirstFrom && r.thirst > tv) { t = a; tv = r.thirst; }
    }
    if (t) out.push({ ex: ex.id, kind: 'water', animal: t.id });
    if (w) out.push({ ex: ex.id, kind: 'play', animal: w.id });
  }
  return out;
}

// ----- the keepers do it by themselves -----

const acc = new WeakMap<Zoo, Map<number, number>>();
/** A keeper at work cleans, plays with and pets the animals now and then: how often grows with the keeper's level. */
export function stepAuto(zoo: Zoo, L: Layout, gm: number): void {
  if (zoo.strike) return;
  let m = acc.get(zoo);
  if (!m) { m = new Map(); acc.set(zoo, m); }
  for (const s of zoo.staff) {
    if (s.kind !== 'keeper' || s.off || awayAtTraining(s)) continue;
    const lvl = levelOf(s);
    const a = (m.get(s.id) ?? 0) + gm * lvl * (C.auto.cleanPerMin + C.auto.playPerMin + C.auto.petPerMin);
    if (a < 1) { m.set(s.id, a); continue; }
    m.set(s.id, a - 1);
    // the animal that needs it most: the dirtiest, or the one that has waited longest to play, or the least happy
    let pick: ZooAnimal | null = null;
    let score = -1;
    let kind: 'clean' | 'play' | 'pet' = 'pet';
    for (const an of zoo.animals) {
      if (!speciesOf(an.sp)) continue;
      const r = zoo.extra.b7a.an[String(an.id)];
      const sc: Array<['clean' | 'play' | 'pet', number]> = [['clean', an.dirt], ['play', r?.play ?? 0], ['pet', 100 - an.happy]];
      for (const [k, v] of sc) if (v > score) { score = v; pick = an; kind = k; }
    }
    if (!pick) continue;
    if (kind === 'clean') pick.dirt = Math.max(0, pick.dirt - 25);
    else if (kind === 'play') recOf(zoo, pick).play = 0;
    pick.happy = clamp(pick.happy + C.auto.happy);
    giveAnimalXp(zoo, pick, C.animal.careXp * 0.5);
    giveXp(zoo, s, 0.5);
  }
  void L;
}
