// Grade bands, challenge levels, and how a game quietly gets harder or easier.
//
// Every game has numbered steps of difficulty ("tiers"). The grade band (Grade 1, Grades 2 and 3,
// Grades 4 and 5, Grades 6 and 7) says which steps a child may meet, the challenge level says where they start and
// how fast they climb, and after every round the step moves a little up or
// down with how the round went.
import type { SayKey } from './i18n';

/**
 * The school grade of the child, in four bands. Grade 1 stands alone, because at Grade 1 the children cannot read yet.
 * (The band ids are what is stored and what `data-age` on the start screen carries.)
 */
export type GradeBand = '1' | '2-3' | '4-5' | '6-7';
/**
 * The OLD age bands. A child no longer has one, but the tier tables of the games (`TierBands`, about a hundred
 * files) and the content tables (`ages: [...]`) are still keyed by them: they are the "tier keys". The grade band
 * of a child is turned into a tier range by `GRADE_TIERS` below. Old saves are read through `normGrade`.
 */
export type AgeBand = '3-5' | '6-8' | '9-11';
/**
 * The three tiers: Easy, Medium, Hard (the ids are older than the names). Each has a map of 100 levels.
 * Older saves also knew 'veryhard' and 'extreme': those are read as 'hard' (see `normChallenge`).
 */
export type Challenge = 'gentle' | 'normal' | 'hard';
/** What an older save may hold: the three tiers and the two that were dropped. */
export type LegacyChallenge = Challenge | 'veryhard' | 'extreme';

export const GRADE_BANDS: GradeBand[] = ['1', '2-3', '4-5', '6-7'];
/** The old age bands (the keys of the tier tables). */
export const TIER_KEYS: AgeBand[] = ['3-5', '6-8', '9-11'];

/**
 * THE MAPPING from a grade band to the tier tables of the games (the one place that says it):
 *   Grade 1      the lower half of the '6-8' range (a game that was only for '3-5' is offered at Grade 1 too: tracing letters, counting)
 *   Grades 2-3   the upper half of the '6-8' range
 *   Grades 4-5   the lower half of the '9-11' range
 *   Grades 6-7   the upper half of the '9-11' range (the part that goes "beyond")
 * The halves share the middle step, rounded outwards (a range 2 to 5 gives 2 to 4 and 3 to 5), so that a half is never empty.
 * `ages` lists the old bands whose games and content a grade band is offered; `first` is the lowest school grade of the band.
 */
export const GRADE_TIERS: Record<GradeBand, { key: AgeBand; half: 'lower' | 'upper'; ages: readonly AgeBand[]; first: number }> = {
  '1': { key: '6-8', half: 'lower', ages: ['3-5', '6-8'], first: 1 },
  '2-3': { key: '6-8', half: 'upper', ages: ['6-8'], first: 2 },
  '4-5': { key: '9-11', half: 'lower', ages: ['9-11'], first: 4 },
  '6-7': { key: '9-11', half: 'upper', ages: ['9-11'], first: 6 },
};

/** The range of steps of a game for a grade band (see GRADE_TIERS). */
export function bandRange(bands: TierBands, grade: GradeBand): readonly [number, number] {
  const { key, half } = GRADE_TIERS[grade];
  const [min, max] = bands[key];
  const mid = (min + max) / 2;
  return half === 'lower' ? [min, Math.ceil(mid)] : [Math.floor(mid), max];
}

/** A grade band from anything stored: a band id, or an old age band ('3-5' is Grade 1, '6-8' Grades 2-3, '9-11' Grades 4-5). */
export function normGrade(v: unknown): GradeBand {
  if (v === '1' || v === '2-3' || v === '4-5' || v === '6-7') return v;
  return v === '3-5' ? '1' : v === '9-11' ? '4-5' : '2-3';
}
/** True for a stored value that is an old age band. */
export const isLegacyAge = (v: unknown): boolean => v === '3-5' || v === '6-8' || v === '9-11';
/** The grade band of a school grade, 1 to 7 (Grade R counts with Grade 1, anything above 7 with Grades 6-7). */
export const gradeBandOfGrade = (grade: number): GradeBand => (grade <= 1 ? '1' : grade <= 3 ? '2-3' : grade <= 5 ? '4-5' : '6-7');
/** The first school grade of a band (the lowest grade a game with `minGrade` may be offered at). */
export const firstGradeOf = (g: GradeBand): number => GRADE_TIERS[g].first;
/** The old age band that a grade band's content comes from first (for content tables keyed by the old bands). */
export const tierKeyOf = (g: GradeBand): AgeBand => GRADE_TIERS[g].key;
/** True when a table keyed by the old age bands (`ages: [...]`) has something for the grade band. */
export const ageListHas = (ages: readonly AgeBand[] | undefined, g: GradeBand): boolean => !!ages && GRADE_TIERS[g].ages.some((a) => ages.includes(a));
/** The younger children: Grade 1 (before, '3-5'), who cannot read yet. */
export const isYoungest = (g: GradeBand): boolean => g === '1';
/** The older children: Grades 4 to 7 (before, '9-11'). */
export const isOlder = (g: GradeBand): boolean => g === '4-5' || g === '6-7';
export const CHALLENGES: Challenge[] = ['gentle', 'normal', 'hard'];

/** Any stored or typed tier name as one of the three ('veryhard' and 'extreme' of older saves are 'hard'). */
export function normChallenge(c: unknown): Challenge {
  return c === 'normal' ? 'normal' : c === 'hard' || c === 'veryhard' || c === 'extreme' ? 'hard' : 'gentle';
}

/** What every round pays extra at each level (a share of the points). */
export const LEVEL_BONUS: Record<Challenge, number> = { gentle: 0, normal: 0.15, hard: 0.3 };

/** Rounds with three stars that unlock the next level (at the one before it). */
export const UNLOCK_THREES: Record<Challenge, number> = { gentle: 0, normal: 3, hard: 6 };

/** Hard runs against the clock (if a parent allows it). */
export const levelRank = (c: Challenge | LegacyChallenge): number => CHALLENGES.indexOf(normChallenge(c));

export const GRADE_SAY: Record<GradeBand, SayKey> = { '1': 'grade1', '2-3': 'grade23', '4-5': 'grade45', '6-7': 'grade67' };
/** Short label: the same in both languages ("Gr" is the usual short form of Graad and Grade). */
export const GRADE_LABEL: Record<GradeBand, string> = { '1': 'Gr 1', '2-3': 'Gr 2–3', '4-5': 'Gr 4–5', '6-7': 'Gr 6–7' };
/** The animal of each grade band: chick, monkey, owl, eagle. */
export const GRADE_PIC: Record<GradeBand, string> = { '1': 'baby-chick', '2-3': 'monkey', '4-5': 'owl', '6-7': 'eagle' };
export const CHALLENGE_SAY: Record<Challenge, SayKey> = { gentle: 'gentle', normal: 'normal', hard: 'hard' };
/** The picture for each challenge level: tortoise, rabbit, leopard. */
export const CHALLENGE_PIC: Record<Challenge, string> = { gentle: 'turtle', normal: 'rabbit', hard: 'leopard' };

export interface Level {
  /** the grade band of the child (the field keeps its old name) */
  age: GradeBand;
  challenge: Challenge;
}

/** The lowest and highest step of a game for each old age band (the range of a grade band is derived: see GRADE_TIERS). */
export type TierBands = Record<AgeBand, readonly [number, number]>;

export interface TierRange {
  min: number;
  max: number;
  start: number;
}

export function tierRange(bands: TierBands, level: Level): TierRange {
  const [min, max] = bandRange(bands, level.age);
  const span = max - min;
  // Easy starts at the bottom of the climb, Medium a third of the way up, Hard two thirds up
  const part = { gentle: 0, normal: 1 / 3, hard: 2 / 3 }[level.challenge];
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
  const [three, two] = challenge === 'gentle' ? [0.7, 0.4] : challenge === 'hard' ? [0.9, 0.65] : [0.85, 0.6];
  return accuracy >= three ? 3 : accuracy >= two ? 2 : 1;
}

/** Questions in a round. */
export function roundLength(age: GradeBand): number {
  return age === '1' ? 5 : age === '2-3' ? 7 : 10;
}

/** The clock only runs at the challenge level, never for the youngest, and only if a parent allows it. */
export function isTimed(level: Level, timersAllowed: boolean): boolean {
  return timersAllowed && levelRank(level.challenge) >= 2 && level.age !== '1';
}

/** Shorter clocks at the top levels. */
export function clockFactor(c: Challenge): number {
  return c === 'hard' ? 0.85 : 1;
}

/** How many levels a child may choose (the first always). Levels already in use stay open. */
export function levelsOpen(threes: Partial<Record<Challenge, number>> | undefined, current: Challenge): number {
  let open = 1;
  while (open < CHALLENGES.length && (threes?.[CHALLENGES[open - 1]] ?? 0) >= UNLOCK_THREES[CHALLENGES[open]]) open++;
  return Math.max(open, levelRank(current) + 1);
}

// ----- The map of 100 levels -----
//
// (Hard has two hundred more after that, all as hard as its level 100: see HARD_LEVELS.)
// Every activity has a map of levels 1 to 100 for each of the three tiers (Easy,
// Medium, Hard): three hundred levels in one climb. Every level is a very little
// harder than the one before it (0.25%), also from the last level of one tier to
// the first of the next, so the first level of Medium is a bit harder than the
// last of Easy. Written as a sum, with n = 100 × (the tier, 0 to 2) + level − 1:
//
//   difficulty = 1.0025 ^ n
//
// Easy covers the lower third of the climb, Medium the middle third, Hard the top third.

export const LEVELS = 100;
/**
 * Hard goes on after its last step: levels 101 to 300 are as hard as level 100 (and pay the same), so that a
 * child who has got to the top can keep practising with new examples.
 */
export const HARD_LEVELS = 300;
/** How many levels the map of a setting has. */
export const levelsIn = (c: Challenge): number => (c === 'hard' ? HARD_LEVELS : LEVELS);
/** The most a map can hold (the Bible's map has more stories than a map of levels has levels). */
export const LEVEL_CAP = 500;
/** How much harder a level is than the one before it (a quarter of a percent). */
export const LEVEL_STEP = 0.0025;
/** How much harder a tier is than the one below it at the same level: a hundred steps of 0.25% (about 28%). */
export const SETTING_STEP = Math.pow(1 + LEVEL_STEP, 100) - 1;
/** A level at which the next setting opens: it has to be passed. */
export const OPEN_AFTER = 50;
/** A sticker for every this many levels. */
export const STICKER_EVERY = 10;

export function difficulty(challenge: Challenge, level: number): number {
  const l = Math.max(1, Math.min(LEVELS, level));
  return Math.pow(1 + LEVEL_STEP, levelRank(challenge) * LEVELS + l - 1);
}

/** Where a level lies on the whole climb from the easiest level (0) to the hardest (1). */
export function climb(challenge: Challenge, level: number): number {
  const top = difficulty('hard', LEVELS);
  return Math.log(difficulty(challenge, level)) / Math.log(top);
}

/** The step of difficulty of a level, as a fraction, between the lowest and highest step of the game at that grade band. */
export function tierAt(bands: TierBands, age: GradeBand, challenge: Challenge, level: number): number {
  const [min, max] = bandRange(bands, age);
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

/** The levels of one activity at one grade band. `reached` is the level to play next, in each setting. */
export interface GameLevels {
  /** the setting last played */
  setting: Challenge;
  reached: Partial<Record<Challenge, number>>;
}

export const newGameLevels = (): GameLevels => ({ setting: 'gentle', reached: {} });

/**
 * Old saves had five settings: 'veryhard' and 'extreme' are now part of 'hard', and the progress
 * of all three is merged into 'hard' (the furthest of them counts).
 */
export function normGameLevels(g: GameLevels | undefined): GameLevels {
  if (!g) return newGameLevels();
  const reached: Partial<Record<Challenge, number>> = {};
  for (const [k, v] of Object.entries(g.reached ?? {})) {
    if (typeof v !== 'number') continue;
    const c = normChallenge(k);
    reached[c] = Math.max(reached[c] ?? 0, v);
  }
  return { setting: normChallenge(g.setting), reached };
}

/** The same for a count per setting (rounds with three stars). */
export function normCounts(c: Partial<Record<string, number>> | undefined): Partial<Record<Challenge, number>> | undefined {
  if (!c) return c as undefined;
  const out: Partial<Record<Challenge, number>> = {};
  for (const [k, v] of Object.entries(c)) {
    if (typeof v !== 'number') continue;
    const n = normChallenge(k);
    out[n] = Math.max(out[n] ?? 0, v);
  }
  return out;
}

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
