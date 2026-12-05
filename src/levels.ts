// Age levels, challenge levels, and how a game quietly gets harder or easier.
//
// Every game has numbered steps of difficulty ("tiers"). The age level says
// which steps a child may meet, the challenge level says where they start and
// how fast they climb, and after every round the step moves a little up or
// down with how the round went.
import type { SayKey } from './i18n';

export type AgeBand = '3-5' | '6-8' | '9-11';
export type Challenge = 'gentle' | 'normal' | 'hard';

export const AGE_BANDS: AgeBand[] = ['3-5', '6-8', '9-11'];
export const CHALLENGES: Challenge[] = ['gentle', 'normal', 'hard'];

export const AGE_SAY: Record<AgeBand, SayKey> = { '3-5': 'age35', '6-8': 'age68', '9-11': 'age911' };
export const AGE_LABEL: Record<AgeBand, string> = { '3-5': '3–5', '6-8': '6–8', '9-11': '9–11' };
export const CHALLENGE_SAY: Record<Challenge, SayKey> = { gentle: 'gentle', normal: 'normal', hard: 'hard' };
/** The picture for each challenge level: tortoise, rabbit, leopard. */
export const CHALLENGE_PIC: Record<Challenge, string> = { gentle: 'turtle', normal: 'rabbit', hard: 'leopard' };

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
  const part = level.challenge === 'gentle' ? 0 : level.challenge === 'normal' ? 0.3 : 0.6;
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
  if (accuracy >= 0.9) change = challenge === 'hard' ? 1 : challenge === 'normal' ? 0.75 : 0.5;
  else if (accuracy >= 0.7) change = 0.25;
  else if (accuracy < 0.5) change = challenge === 'gentle' ? -1 : -0.75;
  return Math.min(range.max, Math.max(range.min, current + change));
}

/** Stars for a round of questions. Finishing always earns one. */
export function roundStars(result: RoundResult, challenge: Challenge): 1 | 2 | 3 {
  const accuracy = result.total === 0 ? 0 : result.firstTry / result.total;
  const [three, two] = challenge === 'gentle' ? [0.7, 0.4] : [0.85, 0.6];
  return accuracy >= three ? 3 : accuracy >= two ? 2 : 1;
}

/** Questions in a round. */
export function roundLength(age: AgeBand): number {
  return age === '3-5' ? 5 : age === '6-8' ? 7 : 10;
}

/** The clock only runs at the challenge level, never for the youngest, and only if a parent allows it. */
export function isTimed(level: Level, timersAllowed: boolean): boolean {
  return timersAllowed && level.challenge === 'hard' && level.age !== '3-5';
}
