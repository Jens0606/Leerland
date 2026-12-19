// Breeding, the upgrade (batch 7b): the Breeding Centre and its levels, the chance of a baby (base by kind, bad-luck protection, fertility feed), shelter levels,
// what a baby inherits (level, rare colour, parents) and the family book. The older rules (breeding.ts) stay: this file only adds to them. Pure; every number is in zoo-config.ts.
import { ITEM } from './catalogue';
import { speciesOf } from './data';
import { makeTrack, upgradePrice, upgraded, valueAt } from './b7a-levels';
import { levelOfXp, recOf } from './b7a-animals';
import { rollVariant, variantById } from './b7b-variants';
import { markVariant } from './b7b-tint';
import type { FamRec, SpLuck } from './b7b-state';
import { B7B_CONFIG as C, ZOO_CONFIG as Z } from './zoo-config';
import type { Exhibit } from './layout';
import type { Species, Zoo, ZooAnimal } from './types';

export const CENTRE_ID = 'breeding-centre';
const BOND_PLAIN = 2;
const REST_PLAIN = 5;

// ----- the Breeding Centre and shelter levels -----

export const CENTRE_TRACK = makeTrack('centre', C.centre.bonus, C.centre.upgrade);
export const SHELTER_TRACK = makeTrack('shelter', [1, 2, 3, 4, 5], C.shelter.upgrade);

/** The level (1 to 5) of one placed Breeding Centre, shelter... a thing with no record is level 1. */
export const centreLevelOf = (zoo: Pick<Zoo, 'extra'>, id: number): number => valueAtLevel(zoo.extra.b7b.centre[String(id)]);
export const shelterLevelOf = (zoo: Pick<Zoo, 'extra'>, id: number): number => valueAtLevel(zoo.extra.b7b.shelter[String(id)]);
const valueAtLevel = (v: unknown): number => (typeof v === 'number' && Number.isFinite(v) ? Math.max(1, Math.min(5, Math.floor(v))) : 1);

/** The level of the best Breeding Centre in the zoo, 0 when there is none. */
export function centreLevel(zoo: Pick<Zoo, 'items' | 'extra'>): number {
  let best = 0;
  for (const it of zoo.items) if (it.kind === CENTRE_ID) best = Math.max(best, centreLevelOf(zoo, it.id));
  return best;
}
/** Days of bond a pair needs, and days a parent rests, at the zoo's best centre (without one, the old rules: 2 and 5). */
export const bondDays = (zoo: Pick<Zoo, 'items' | 'extra'>): number => { const l = centreLevel(zoo); return l ? C.centre.bond[l - 1] : BOND_PLAIN; };
export const restDays = (zoo: Pick<Zoo, 'items' | 'extra'>): number => { const l = centreLevel(zoo); return l ? C.centre.rest[l - 1] : REST_PLAIN; };

/** Upgrades a Breeding Centre or a shelter by one level for dollars. */
export function upgradeThing(zoo: Zoo, id: number, kind: 'centre' | 'shelter'): { ok: true; lvl: number; cost: number } | { ok: false; why: 'max' | 'money' | 'nothing' } {
  const it = zoo.items.find((x) => x.id === id);
  if (!it || (kind === 'centre' ? it.kind !== CENTRE_ID : ITEM.get(it.kind)?.tag !== 'shelter')) return { ok: false, why: 'nothing' };
  const tr = kind === 'centre' ? CENTRE_TRACK : SHELTER_TRACK;
  const cur = kind === 'centre' ? centreLevelOf(zoo, id) : shelterLevelOf(zoo, id);
  const r = upgraded(tr, cur, zoo.dollars);
  if (!r.ok) return r;
  zoo.dollars = r.dollars;
  zoo.extra.b7b[kind][String(id)] = r.lvl;
  return { ok: true, lvl: r.lvl, cost: r.cost };
}
export const thingUpgradePrice = (zoo: Pick<Zoo, 'extra'>, id: number, kind: 'centre' | 'shelter'): number | null => upgradePrice(kind === 'centre' ? CENTRE_TRACK : SHELTER_TRACK, kind === 'centre' ? centreLevelOf(zoo, id) : shelterLevelOf(zoo, id));

/** The level of the best shelter in a pen (0 when it has none). */
export function penShelterLevel(zoo: Pick<Zoo, 'extra'>, ex: Pick<Exhibit, 'items'>): number {
  let best = 0;
  for (const it of ex.items) if (ITEM.get(it.kind)?.tag === 'shelter') best = Math.max(best, shelterLevelOf(zoo, it.id));
  return best;
}
/** The shelter level a kind needs to raise a baby: 1 for the first stars, then up with the stars (rare kinds one more), at most 5. */
export function shelterNeed(sp: Pick<Species, 'stars' | 'appeal'>): number {
  const base = [1, 1, 2, 2, 3, 4][Math.max(0, Math.min(5, sp.stars))];
  return Math.min(C.shelter.maxNeed, base + (sp.appeal >= C.shelter.rareAppeal && sp.stars >= 3 ? 1 : 0));
}

// ----- the chance of a baby -----

/** The luck record of a kind (made when first looked at). */
export const luckOf = (zoo: Pick<Zoo, 'extra'>, sp: string): SpLuck => (zoo.extra.b7b.luck[sp] ??= { tries: 0, born: 0, pity: 0, feed: 0 });

/** The base chance of a baby for a kind: less for the rarer and bigger kinds. */
export function baseChance(sp: Pick<Species, 'stars' | 'size'>): number {
  return Math.max(C.breed.floor, Math.min(C.breed.cap, C.breed.base - C.breed.perStar * sp.stars - C.breed.perSize * (sp.size - 1)));
}
export interface Odds { base: number; centre: number; pity: number; feed: number; total: number; sure: boolean }
/** The chance that the next attempt of a kind makes a baby, with the parts it is made of (for the panel). */
export function oddsOf(zoo: Pick<Zoo, 'items' | 'extra'>, spId: string): Odds {
  const sp = speciesOf(spId);
  const l = luckOf(zoo, spId);
  const base = sp ? baseChance(sp) : C.breed.floor;
  const cl = centreLevel(zoo);
  const centre = cl ? valueAt(CENTRE_TRACK, cl) : 0;
  const pity = Math.min(C.breed.pityCap, l.pity);
  const feed = Math.min(C.breed.feedCap, l.feed * C.breed.feedBoost);
  const sure = C.breed.firstSure && l.born === 0 && l.tries === 0;
  const total = sure ? 1 : Math.min(C.breed.cap, base + centre + pity + feed);
  return { base, centre, pity, feed, total, sure };
}
/** The price of the next fertility feed for a kind (it grows with each one bought for the same attempt). */
export function feedPrice(zoo: Pick<Zoo, 'extra'>, spId: string): number {
  const sp = speciesOf(spId);
  const base = Math.max(C.breed.feedMin, Math.round((sp?.price ?? 0) * C.breed.feedShare));
  return Math.round(base * C.breed.feedGrow ** luckOf(zoo, spId).feed);
}
/** Whether another feed would still add to the chance. */
export const feedMaxed = (zoo: Pick<Zoo, 'extra'>, spId: string): boolean => luckOf(zoo, spId).feed * C.breed.feedBoost >= C.breed.feedCap - 1e-9;
/** Buys a fertility feed for the next attempt of a kind. */
export function buyFeed(zoo: Zoo, spId: string): { ok: true; cost: number } | { ok: false; why: 'money' | 'max' } {
  if (feedMaxed(zoo, spId)) return { ok: false, why: 'max' };
  const cost = feedPrice(zoo, spId);
  if (zoo.dollars < cost) return { ok: false, why: 'money' };
  zoo.dollars -= cost;
  luckOf(zoo, spId).feed++;
  zoo.extra.b7b.fed++;
  return { ok: true, cost };
}

// ----- random numbers (the zoo's own generator, so that a saved zoo goes on the same way) -----

function rnd(zoo: Pick<Zoo, 'rnd'>): number {
  zoo.rnd = (zoo.rnd + 0x6d2b79f5) >>> 0;
  let t = zoo.rnd;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

// ----- sex, the family book and inheritance -----

export const sexOfAnimal = (zoo: Pick<Zoo, 'extra'>, a: Pick<ZooAnimal, 'id'>): 'm' | 'f' => recOf(zoo, a).sex;

/** The record of an animal in the family book (made from what is known: an animal from before 7b has no parents). */
export function famOf(zoo: Pick<Zoo, 'extra' | 'day'>, a: ZooAnimal): FamRec {
  const f = zoo.extra.b7b.fam;
  const k = String(a.id);
  const r = (f[k] ??= { sp: a.sp, n: a.name ?? '', lv: 1, v: '', p: [0, 0], sx: 'm', d: zoo.day });
  r.sp = a.sp;
  r.n = (a.name ?? '').slice(0, 16);
  r.lv = levelOfXp(zoo.extra.b7a.an[k]?.xp ?? 0);
  r.sx = zoo.extra.b7a.an[k]?.sex ?? (a.id % 2 === 0 ? 'f' : 'm');
  return r;
}
/** The rare colour an animal wears ('' for the normal colours). */
export const variantOfAnimal = (zoo: Pick<Zoo, 'extra'>, a: Pick<ZooAnimal, 'id' | 'sp'>): string => { const v = zoo.extra.b7b.fam[String(a.id)]?.v ?? ''; return v && variantById(a.sp, v) ? v : ''; };

/** The level a baby is born at: two parents of one level N give N + 1 (at most the top level), parents of different levels give the higher one. */
export function babyLevel(parentLevels: readonly number[]): number {
  const max = Z.animal.max;
  if (!parentLevels.length) return 1;
  const hi = Math.max(...parentLevels);
  const lo = Math.min(...parentLevels);
  return Math.max(1, Math.min(max, parentLevels.length >= 2 && hi === lo ? hi + 1 : hi));
}

/** A baby is born: its level, its rare colour (maybe), its parents and the counts; called by breedDay for each baby. Returns the rare colour id or null. */
export function onBirth(zoo: Zoo, baby: ZooAnimal, parents: readonly ZooAnimal[], penFit: boolean): string | null {
  const b = zoo.extra.b7b;
  const lv = babyLevel(parents.map((p) => levelOfXp(zoo.extra.b7a.an[String(p.id)]?.xp ?? 0)));
  const rec = recOf(zoo, baby);
  rec.xp = (lv - 1) * Z.animal.xpPerLevel;
  const v = rollVariant(baby.sp, centreLevel(zoo), rnd(zoo), rnd(zoo));
  for (const p of parents) famOf(zoo, p);
  const f = famOf(zoo, baby);
  f.p = [parents[0]?.id ?? 0, parents[1]?.id ?? 0];
  f.v = v ?? '';
  f.lv = lv;
  f.d = zoo.day;
  if (v) { b.rareBorn++; markVariant(baby.id, baby.sp, v); }
  if (penFit) {
    const arr = (b.born[baby.sp] ??= Array.from({ length: 10 }, () => 0));
    arr[lv - 1]++;
  }
  return v;
}

/** A failed attempt (the bad-luck bonus grows) or a baby (it goes back to 0); the fertility feeds of this attempt are used up either way. */
export function noteAttempt(zoo: Pick<Zoo, 'extra'>, spId: string, born: boolean): void {
  const l = luckOf(zoo, spId);
  l.tries++;
  l.feed = 0;
  if (born) { l.born++; l.pity = 0; } else l.pity = Math.min(C.breed.pityCap, l.pity + C.breed.pityStep);
}
/** Whether this attempt makes a baby (a roll against the odds). */
export const rollBaby = (zoo: Zoo, spId: string): boolean => rnd(zoo) < oddsOf(zoo, spId).total;

/** Keeps the family book at a size: animals that are gone and are nobody's parent or sibling's are let go first. */
export function pruneFam(zoo: Pick<Zoo, 'extra' | 'animals'>, max = 500): void {
  const f = zoo.extra.b7b.fam;
  const keys = Object.keys(f);
  if (keys.length <= max) return;
  const alive = new Set(zoo.animals.map((a) => String(a.id)));
  const needed = new Set<string>();
  for (const k of alive) { needed.add(k); for (const p of f[k]?.p ?? []) if (p) needed.add(String(p)); }
  for (const k of alive) for (const p of f[k]?.p ?? []) if (p) for (const g of f[String(p)]?.p ?? []) if (g) needed.add(String(g));
  for (const k of keys.sort((a, b) => Number(a) - Number(b))) {
    if (Object.keys(f).length <= max) break;
    if (!needed.has(k)) delete f[k];
  }
}
