// Age levels, challenge levels, and how a game quietly gets harder or easier.
//
// Every game has numbered steps of difficulty ("tiers"). The age level says
// which steps a child may meet, the challenge level says where they start and
// how fast they climb, and after every round the step moves a little up or
// down with how the round went.
import type { SayKey } from './i18n';

export type AgeBand = '3-5' | '6-8' | '9-11';
/** easy, medium, hard, very hard, extremely hard (the ids of the first three are older than the names) */
export type Challenge = 'gentle' | 'normal' | 'hard' | 'veryhard' | 'extreme';

export const AGE_BANDS: AgeBand[] = ['3-5', '6-8', '9-11'];
export const CHALLENGES: Challenge[] = ['gentle', 'normal', 'hard', 'veryhard', 'extreme'];

/** What every round pays extra at each level (a share of the points). */
export const LEVEL_BONUS: Record<Challenge, number> = { gentle: 0, normal: 0.1, hard: 0.2, veryhard: 0.3, extreme: 0.4 };

/** Rounds with three stars that unlock the next level (at the one before it). */
export const UNLOCK_THREES: Record<Challenge, number> = { gentle: 0, normal: 3, hard: 5, veryhard: 8, extreme: 12 };

/** Hard and above run against the clock (if a parent allows it). */
export const levelRank = (c: Challenge): number => CHALLENGES.indexOf(c);

export const AGE_SAY: Record<AgeBand, SayKey> = { '3-5': 'age35', '6-8': 'age68', '9-11': 'age911' };
export const AGE_LABEL: Record<AgeBand, string> = { '3-5': '3–5', '6-8': '6–8', '9-11': '9–11' };
export const CHALLENGE_SAY: Record<Challenge, SayKey> = { gentle: 'gentle', normal: 'normal', hard: 'hard', veryhard: 'veryhard', extreme: 'extreme' };
/** The picture for each challenge level: tortoise, rabbit, leopard. */
export const CHALLENGE_PIC: Record<Challenge, string> = { gentle: 'turtle', normal: 'rabbit', hard: 'leopard', veryhard: 'tiger', extreme: 'dragon' };

export interface Level {
  age: AgeBand;
  challenge: Challenge;
}

/** The lowest and highest step of a game for each age level. */
export type TierBands = Record<AgeBand, readonly [number, number]>;

export interface TierRange {
  min: number;
  max: number;
  start: number;
}

export function tierRange(bands: TierBands, level: Level): TierRange {
  const [min, max] = bands[level.age];
  const span = max - min;
  const part = { gentle: 0, normal: 0.3, hard: 0.6, veryhard: 0.8, extreme: 1 }[level.challenge];
  return { min, max, start: Math.round(min + span * part) };
}

export interface RoundResult {
  /** questions answered right at the first try */
  firstTry: number;
  total: number;
}

/**
 * The step for the next round. Steps are kept as fractions so that it takes
 * more than one good round to move up at the gentle level.
 */
export function nextTier(current: number, result: RoundResult, range: TierRange, challenge: Challenge): number {
  const accuracy = result.total === 0 ? 0 : result.firstTry / result.total;
  let change = 0;
  if (accuracy >= 0.9) change = levelRank(challenge) >= 2 ? 1 : challenge === 'normal' ? 0.75 : 0.5;
  else if (accuracy >= 0.7) change = 0.25;
  else if (accuracy < 0.5) change = challenge === 'gentle' ? -1 : -0.75;
  return Math.min(range.max, Math.max(range.min, current + change));
}

/** Stars for a round of questions. Finishing always earns one. */
export function roundStars(result: RoundResult, challenge: Challenge): 1 | 2 | 3 {
  const accuracy = result.total === 0 ? 0 : result.firstTry / result.total;
  const [three, two] = challenge === 'gentle' ? [0.7, 0.4] : challenge === 'veryhard' ? [0.9, 0.7] : challenge === 'extreme' ? [0.95, 0.8] : [0.85, 0.6];
  return accuracy >= three ? 3 : accuracy >= two ? 2 : 1;
}

/** Questions in a round. */
export function roundLength(age: AgeBand): number {
  return age === '3-5' ? 5 : age === '6-8' ? 7 : 10;
}

/** The clock only runs at the challenge level, never for the youngest, and only if a parent allows it. */
export function isTimed(level: Level, timersAllowed: boolean): boolean {
  return timersAllowed && levelRank(level.challenge) >= 2 && level.age !== '3-5';
}

/** Shorter clocks at the top levels. */
export function clockFactor(c: Challenge): number {
  return c === 'veryhard' ? 0.85 : c === 'extreme' ? 0.7 : 1;
}

/** How many levels a child may choose (the first always). Levels already in use stay open. */
export function levelsOpen(threes: Partial<Record<Challenge, number>> | undefined, current: Challenge): number {
  let open = 1;
  while (open < CHALLENGES.length && (threes?.[CHALLENGES[open - 1]] ?? 0) >= UNLOCK_THREES[CHALLENGES[open]]) open++;
  return Math.max(open, levelRank(current) + 1);
}

// ----- The map of 100 levels -----
//
// Every activity has a map of levels 1 to 100 for each of the five difficulty
// settings. Every level is a very little harder than the one before it; a new
// setting is about a quarter harder than the one below it. Written as a sum:
//
//   difficulty = 1.25 ^ (the setting, 0 to 4) × (1 + 0.25 × (level − 1) / 99)
//
// so one level is 0.25% harder, and level 100 of one setting is as hard as
// level 1 of the next one (the settings run on into each other).

export const LEVELS = 100;
/** The most a map can hold (the Bible's map has more stories than a map of levels has levels). */
export const LEVEL_CAP = 500;
/** How much harder a setting is than the one below it (a quarter: between a fifth and a third). */
export const SETTING_STEP = 0.25;
/** A level at which the next setting opens: it has to be passed. */
export const OPEN_AFTER = 50;
/** A sticker for every this many levels. */
export const STICKER_EVERY = 10;

export function difficulty(challenge: Challenge, level: number): number {
  const l = Math.max(1, Math.min(LEVELS, level));
  return Math.pow(1 + SETTING_STEP, levelRank(challenge)) * (1 + (SETTING_STEP * (l - 1)) / (LEVELS - 1));
}

/** Where a level lies on the whole climb from the easiest level (0) to the hardest (1). */
export function climb(challenge: Challenge, level: number): number {
  const top = difficulty('extreme', LEVELS);
  return Math.log(difficulty(challenge, level)) / Math.log(top);
}

/** The step of difficulty of a level, as a fraction, between the lowest and highest step of the game at that age. */
export function tierAt(bands: TierBands, age: AgeBand, challenge: Challenge, level: number): number {
  const [min, max] = bands[age];
  return min + (max - min) * climb(challenge, level);
}

/**
 * A fraction of a step is made by mixing: at a step of 2.3, three questions in ten
 * come from step 3 and the rest from step 2. So every level feels a little harder.
 */
export function pickTier(tier: number, rnd: () => number, max = Infinity): number {
  const whole = Math.floor(tier);
  return Math.min(max, whole + (rnd() < tier - whole ? 1 : 0));
}

/** The clock gets a little shorter with each level (by a seventh over a hundred levels). */
export function levelClock(level: number): number {
  return 1 - (0.15 * (Math.max(1, Math.min(LEVELS, level)) - 1)) / (LEVELS - 1);
}

/** The levels of one activity at one age. `reached` is the level to play next, in each setting. */
export interface GameLevels {
  /** the setting last played */
  setting: Challenge;
  reached: Partial<Record<Challenge, number>>;
}

export const newGameLevels = (): GameLevels => ({ setting: 'gentle', reached: {} });

/** The level a child plays next in a setting (the first, until something is passed). */
export const reachedIn = (g: GameLevels | undefined, c: Challenge): number => Math.max(1, Math.min(LEVEL_CAP, g?.reached[c] ?? 1));

/** The settings a child may choose: the first always, the next one when more than 50 levels of the one before are passed. */
export function settingsOpen(g: GameLevels | undefined): number {
  let open = 1;
  while (open < CHALLENGES.length && reachedIn(g, CHALLENGES[open - 1]) > OPEN_AFTER) open++;
  return open;
}

export interface Passed {
  levels: GameLevels;
  /** the level passed for the first time (not a replay of an old one) */
  firstTime: boolean;
  /** a sticker level was passed for the first time (10, 20, ...) */
  milestone?: number;
  /** a setting that opened with this level */
  opened?: Challenge;
}

/** The stars needed to pass a level. */
export const PASS_STARS = 2;

/** A round at a level is finished: with enough stars the level is passed and the next one opens. */
export function passLevel(before: GameLevels | undefined, challenge: Challenge, level: number, stars: number): Passed {
  const levels: GameLevels = { setting: challenge, reached: { ...(before?.reached ?? {}) } };
  const had = reachedIn(before, challenge);
  if (stars < PASS_STARS || level > had) return { levels, firstTime: false };
  const open = settingsOpen(before);
  levels.reached[challenge] = Math.max(had, Math.min(LEVEL_CAP, level + 1));
  const firstTime = level === had;
  const opened = settingsOpen(levels) > open ? CHALLENGES[open] : undefined;
  return { levels, firstTime, milestone: firstTime && level % STICKER_EVERY === 0 ? level : undefined, opened };
}
