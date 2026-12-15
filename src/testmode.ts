// The parent's test profile. A parent can try the app like a child does (play,
// buy on the farm) without touching any child's figures. This file has the
// rules only (no screens): who counts as a test profile, what is left out of
// the reports, the free currency of the test tools and the unlock switch.
import type { GradeBand } from './levels';
import { MAX_LEVEL, MATS, GOODS, pointsFor } from './farm/catalogue';
import { levelOf, newFarm, type Farm } from './farm/logic';
import { FARM_MATS, STUFF, newMine } from './farm/mine-data';
import { PER_GAME, themesFor, type Collection, type Sticker } from './content/stickers';
import type { Profile, RoundRecord } from './db';
import { POINT_KINDS, type PointKind, type Purse } from './wallet';
import { xpForLevel as zooXpForLevel } from './zoo/b7a-xp';
import type { Zoo } from './zoo/types';

export const isTest = (p: { test?: boolean } | null | undefined): boolean => p?.test === true;

/** The children only (the test profile is left out of every list of children and of every total). */
export const childProfiles = <T extends { test?: boolean }>(list: readonly T[]): T[] => list.filter((p) => !isTest(p));
export const testProfileOf = <T extends { test?: boolean }>(list: readonly T[]): T | undefined => list.find((p) => isTest(p));

/** The rounds that count for reports, streak statistics and "needs practice" hints: none from a test profile. */
export function reportRounds(profile: { test?: boolean } | null | undefined, rounds: readonly RoundRecord[]): RoundRecord[] {
  return isTest(profile) ? [] : rounds.filter((r) => !r.test);
}

/** A new test profile; the name is the one in the parent's language. */
export function newTestProfile(o: { id: string; name: string; animal: Profile['animal']; colour: string; lang: Profile['lang']; age?: GradeBand; now?: number }): Profile {
  return {
    id: o.id, name: o.name, animal: o.animal, colour: o.colour, lang: o.lang,
    age: o.age ?? '2-3', challenge: 'gentle', stars: 0, spent: 0, createdAt: o.now ?? Date.now(),
    test: true, unlockAll: true,
  };
}

/**
 * Whether every level, setting and course unit is open. Only a test profile can have it on
 * (`legacy` is the old switch for automatic tests, which a child cannot reach: the app never sets it).
 */
export function unlockAllFor(p: Profile | null | undefined, legacy = false): boolean {
  return legacy || (isTest(p) && p!.unlockAll === true);
}

/** Switches "unlock everything" on or off. Does nothing (returns false) for a child's profile. */
export function setUnlockAll(p: Profile, on: boolean, games: readonly string[]): boolean {
  if (!isTest(p)) return false;
  p.unlockAll = on;
  if (on) giveAllStickers(p, games);
  return true;
}

/** Every sticker of every game on the sticker page (gold and shiny ones). */
export function giveAllStickers(p: Profile, games: readonly string[]): void {
  if (!isTest(p)) return;
  const themes = themesFor(p.age, p.gender);
  const col: Collection = {};
  for (const g of games) {
    const list: Sticker[] = [];
    for (let i = 0; i < PER_GAME; i++) list.push({ theme: themes[i % themes.length], v: i * 3, tier: (i % 4) as Sticker['tier'] });
    col[g] = list;
  }
  p.stickers = { ...p.stickers, ...col };
}

// ----- the test tools: currency -----

/** Only a test profile's purse may be changed with the tools; a child's is never touched. */
function guard(p: Profile): boolean {
  return isTest(p);
}

export function addStars(p: Profile, n: number): boolean {
  if (!guard(p)) return false;
  p.stars = Math.max(p.spent, p.stars + Math.round(n));
  return true;
}

/** Sets the stars that can be spent right now. */
export function setStars(p: Profile, n: number): boolean {
  if (!guard(p)) return false;
  p.stars = p.spent + Math.max(0, Math.round(n));
  return true;
}

export function addPoints(p: Profile, kind: PointKind, n: number): boolean {
  if (!guard(p)) return false;
  const used = p.used?.[kind] ?? 0;
  p.pts = { ...p.pts, [kind]: Math.max(used, (p.pts?.[kind] ?? 0) + Math.round(n)) };
  return true;
}

export function setPoints(p: Profile, kind: PointKind, n: number): boolean {
  if (!guard(p)) return false;
  p.pts = { ...p.pts, [kind]: (p.used?.[kind] ?? 0) + Math.max(0, Math.round(n)) };
  return true;
}

// ----- the test tools: the farm -----

/** What the farm tools can change: id and where it lives. */
export type StockPlace = 'mat' | 'good' | 'mine';
export interface StockItem { id: string; place: StockPlace; }

/** Every farm material, farm good and mine item (rock, ore, ingot, gem, fossil, bone, made things). */
export function stockItems(): StockItem[] {
  const out: StockItem[] = MATS.map((m) => ({ id: m.id, place: 'mat' as const }));
  for (const g of GOODS) out.push({ id: g.id, place: 'good' });
  for (const s of STUFF) if (!FARM_MATS.has(s.id)) out.push({ id: s.id, place: 'mine' });
  return out;
}

function bag(farm: Farm, item: StockItem): Record<string, number> {
  if (item.place === 'mat') return farm.mats;
  if (item.place === 'good') return farm.goods;
  farm.mine ??= newMine();
  return farm.mine.stock;
}

export function stockOf(farm: Farm, item: StockItem): number {
  return bag(farm, item)[item.id] ?? 0;
}

export function addStock(farm: Farm, item: StockItem, n: number): void {
  const b = bag(farm, item);
  b[item.id] = Math.max(0, (b[item.id] ?? 0) + Math.round(n));
  if (item.place === 'mine') {
    const found = farm.mine!.found;
    if (n > 0) found[item.id] = Math.max(found[item.id] ?? 0, b[item.id]);
  }
}

export function setStock(farm: Farm, item: StockItem, n: number): void {
  bag(farm, item)[item.id] = 0;
  addStock(farm, item, Math.max(0, n));
}

export function addWater(farm: Farm, n: number): void {
  farm.water = Math.max(0, farm.water + Math.round(n));
}

export function setWater(farm: Farm, n: number): void {
  farm.water = Math.max(0, Math.round(n));
}

/** Farm points needed to be at the start of a level. */
export function xpForLevel(level: number): number {
  let xp = 0;
  for (let l = 1; l < Math.min(MAX_LEVEL, Math.max(1, level)); l++) xp += pointsFor(l);
  return xp;
}

export function setFarmLevel(farm: Farm, level: number): void {
  farm.xp = xpForLevel(level);
}

export function addFarmXp(farm: Farm, n: number): void {
  farm.xp = Math.max(0, farm.xp + Math.round(n));
}

export const farmLevelOf = (farm: Farm): number => levelOf(farm.xp).level;

// ----- the test tools: the zoo -----

/** Free dollars for the zoo (test profile only: a child's zoo is never touched). */
export function addDollars(p: Profile, zoo: Zoo, n: number): boolean {
  if (!guard(p)) return false;
  zoo.dollars = Math.max(0, zoo.dollars + Math.round(n));
  return true;
}

export function setDollars(p: Profile, zoo: Zoo, n: number): boolean {
  if (!guard(p)) return false;
  zoo.dollars = Math.max(0, Math.round(n));
  return true;
}

/** Opens everything in the zoo (five stars). Test profile only. */
export function unlockAllZoo(p: Profile, zoo: Zoo): boolean {
  if (!guard(p)) return false;
  zoo.bestStars = 5;
  zoo.stars = Math.max(zoo.stars, 5);
  zoo.score = Math.max(zoo.score, 100);
  // (7a: and the top zoo level, so that the level gates and the limits open too)
  zoo.extra.b7a.xp = Math.max(zoo.extra.b7a.xp, zooXpForLevel(60));
  zoo.extra.b7a.lvlSeen = 60;
  zoo.rev++;
  return true;
}

/** "Give me a lot": a thousand of everything. */
export function giveALot(p: Profile, farm: Farm, n = 1000): boolean {
  if (!guard(p)) return false;
  addStars(p, n);
  for (const k of POINT_KINDS) addPoints(p, k, n);
  addWater(farm, n);
  for (const it of stockItems()) addStock(farm, it, n);
  if (farmLevelOf(farm) < 10) setFarmLevel(farm, 10);
  return true;
}

/** "Reset the test farm": a brand new farm (the purse is not touched). */
export function resetFarm(): Farm {
  return newFarm();
}

export type { Purse };
