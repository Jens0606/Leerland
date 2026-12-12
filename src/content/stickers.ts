// Stickers: a sticker is earned only with three stars in a round. Every game
// has its own collection of 50. The first ones come one after the other; when
// a collection is full, a three-star round at a harder level makes the
// weakest sticker better. A sticker has a tier: grey, coloured, gold, shiny.
// The pictures are drawn in ui/sticker-art.ts (all of them original).
import type { Challenge, GradeBand } from '../levels';

export type Gender = 'girl' | 'boy' | 'other';

export type ThemeId = 'ice' | 'snow' | 'pop' | 'glow' | 'axo' | 'cars' | 'trucks' | 'robots' | 'dinos' | 'rockets' | 'heroes';

export interface Theme {
  id: ThemeId;
  af: string;
  en: string;
}

export const THEMES: Theme[] = [
  { id: 'ice', af: 'Ysprinsesse', en: 'Ice princesses' },
  { id: 'snow', af: 'Sneeuvlokkoninginne', en: 'Snowflake queens' },
  { id: 'pop', af: 'Popsterre', en: 'Pop idols' },
  { id: 'glow', af: 'Gloeiende sangers', en: 'Glowing singers' },
  { id: 'axo', af: 'Axolotls en snoesige diertjies', en: 'Axolotls and cute animals' },
  { id: 'cars', af: 'Motors', en: 'Cars' },
  { id: 'trucks', af: 'Vragmotors', en: 'Trucks' },
  { id: 'robots', af: 'Robotte', en: 'Robots' },
  { id: 'dinos', af: 'Dinosourusse', en: 'Dinosaurs' },
  { id: 'rockets', af: 'Vuurpyle', en: 'Rockets' },
  { id: 'heroes', af: 'Helde', en: 'Heroes' },
];

const GIRL: Record<GradeBand, ThemeId[]> = {
  '1': ['axo', 'ice'],
  '2-3': ['ice', 'snow', 'axo', 'pop'],
  '4-5': ['pop', 'glow', 'snow', 'ice'],
  '6-7': ['pop', 'glow', 'snow', 'ice'],
};
const BOY: Record<GradeBand, ThemeId[]> = {
  '1': ['cars', 'dinos'],
  '2-3': ['cars', 'trucks', 'dinos', 'robots'],
  '4-5': ['robots', 'rockets', 'heroes', 'trucks'],
  '6-7': ['robots', 'rockets', 'heroes', 'trucks'],
};

/** The themes a child gets stickers from: by grade band, and by the choice of girl or boy (or both). */
export function themesFor(age: GradeBand, gender: Gender | undefined): ThemeId[] {
  if (gender === 'girl') return GIRL[age];
  if (gender === 'boy') return BOY[age];
  const mixed: ThemeId[] = [];
  for (let i = 0; i < Math.max(GIRL[age].length, BOY[age].length); i++) {
    if (GIRL[age][i]) mixed.push(GIRL[age][i]);
    if (BOY[age][i]) mixed.push(BOY[age][i]);
  }
  return mixed;
}

/** Stickers in the collection of one game. */
export const PER_GAME = 50;

/** One sticker that a child has: its theme, which one of the theme, and how good it is. */
export interface Sticker {
  theme: ThemeId;
  /** picks the colours and extras */
  v: number;
  /** 0 grey, 1 coloured, 2 gold, 3 shiny */
  tier: 0 | 1 | 2 | 3;
  /** for a sticker of the level map: the setting and level it was won at, like "hard:30" */
  at?: string;
}

export type Collection = Record<string, Sticker[]>;

export const TIER_OF: Record<Challenge, 0 | 1 | 2 | 3> = { gentle: 0, normal: 1, hard: 2 };
/** Sticker tiers: grey, coloured, gold. The top of the Hard map (level 50 and up, and the long streaks) is shiny. */
export const SHINY_FROM = 50;
export const milestoneTier = (setting: Challenge, level: number): 0 | 1 | 2 | 3 => (setting === 'hard' && level >= SHINY_FROM ? 3 : TIER_OF[setting]);
export const TIER_NAME = ['grey', 'coloured', 'gold', 'shiny'] as const;

/** A number that is always the same for the same text. */
export function hashOf(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619) >>> 0;
  return h;
}

export interface Award {
  game: string;
  index: number;
  sticker: Sticker;
  /** a better version of a sticker the child already had */
  upgraded: boolean;
}

/**
 * The sticker for a three-star round. Changes the collection and says what was won
 * (nothing when a full collection is already as good as this level can make it).
 */
export function award(col: Collection, game: string, level: Challenge, age: GradeBand, gender: Gender | undefined): Award | null {
  const mine = (col[game] ??= []);
  const tier = TIER_OF[level];
  if (mine.length < PER_GAME) {
    const themes = themesFor(age, gender);
    const n = mine.length;
    const base = hashOf(game);
    const sticker: Sticker = { theme: themes[(n + base) % themes.length], v: (base % 7) + n * 3, tier };
    mine.push(sticker);
    return { game, index: n, sticker, upgraded: false };
  }
  const weakest = mine.reduce((best, s, i) => (s.tier < mine[best].tier ? i : best), 0);
  if (mine[weakest].tier >= tier) return null;
  mine[weakest] = { ...mine[weakest], tier };
  return { game, index: weakest, sticker: mine[weakest], upgraded: true };
}

/**
 * The sticker for passing level 10, 20, ... 100 of an activity for the first time: one for each
 * level of each setting, so fifty in all (the size of a collection). Nothing when it was won before.
 */
export function awardMilestone(col: Collection, game: string, setting: Challenge, level: number, age: GradeBand, gender: Gender | undefined): Award | null {
  const mine = (col[game] ??= []);
  const at = `${setting}:${level}`;
  if (mine.some((s) => s.at === at)) return null;
  const themes = themesFor(age, gender);
  const n = mine.length;
  const base = hashOf(game);
  const sticker: Sticker = { theme: themes[(n + base) % themes.length], v: (base % 7) + n * 3, tier: milestoneTier(setting, level), at };
  mine.push(sticker);
  return { game, index: n, sticker, upgraded: false };
}

/**
 * A sticker for something done once (a star of the zoo, a goal): `at` says which, so that it is never given twice.
 * Nothing when it was given before or when the collection is full.
 */
export function awardOnce(col: Collection, game: string, at: string, tier: 0 | 1 | 2 | 3, age: GradeBand, gender: Gender | undefined): Award | null {
  const mine = (col[game] ??= []);
  if (mine.some((s) => s.at === at) || mine.length >= PER_GAME) return null;
  const themes = themesFor(age, gender);
  const n = mine.length;
  const base = hashOf(game);
  const sticker: Sticker = { theme: themes[(n + base) % themes.length], v: (base % 7) + n * 3, tier, at };
  mine.push(sticker);
  return { game, index: n, sticker, upgraded: false };
}

export const countOf = (col: Collection | undefined): number => Object.values(col ?? {}).reduce((n, l) => n + l.length, 0);
