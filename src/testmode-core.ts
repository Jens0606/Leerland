// The parent's test profile. A parent can try the app like a child does (play,
// buy on the farm) without touching any child's figures. This file has the
// rules only (no screens): who counts as a test profile, what is left out of
// the reports, the free currency of the test tools and the unlock switch.
import type { GradeBand } from './levels';
import { PER_GAME, themesFor, type Collection, type Sticker } from './content/stickers';
import type { Profile, RoundRecord } from './db';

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

