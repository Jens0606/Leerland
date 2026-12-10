// The daily challenge: which days were done, the streak of days in a row, and
// the gentle "streak freeze". Nothing is stored apart from the finished rounds
// of the game "daily": the days are worked out from them, so nothing can be lost.
import type { Challenge } from '../levels';

export const DAILY_GAME = 'daily';
export const DAILY_QUESTIONS = 5;
/** Completed days before a used freeze is ready again. */
export const FREEZE_EARN = 5;

const two = (n: number) => String(n).padStart(2, '0');

export function dayKeyOf(ms: number): string {
  const d = new Date(ms);
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
}

/** A day (as "2026-03-14") a number of days later (or earlier, when negative). */
export function addDays(day: string, n: number): string {
  const [y, m, d] = day.split('-').map(Number);
  return dayKeyOf(new Date(y, m - 1, d + n, 12).getTime());
}

export interface Streak {
  /** days in a row, today included when it is done */
  current: number;
  best: number;
  doneToday: boolean;
  /** the missed days that the freeze forgave */
  frozen: string[];
  /** the freeze can be used (a missed day would be forgiven) */
  freezeReady: boolean;
  /** the streak just began again after a longer break (nothing is said of what was lost) */
  fresh: boolean;
}

/**
 * Walks through the days from the first one done up to today. A missed day is
 * forgiven by the freeze (once; it is ready again after FREEZE_EARN done days). A
 * second missed day starts the count again; the best streak is always kept.
 */
export function computeStreak(done: Iterable<string>, today: string): Streak {
  const days = new Set([...done].filter((d) => d <= today));
  const sorted = [...days].sort();
  const empty: Streak = { current: 0, best: 0, doneToday: false, frozen: [], freezeReady: true, fresh: false };
  if (sorted.length === 0) return empty;
  let day = sorted[0];
  const earliest = addDays(today, -800);
  if (day < earliest) day = earliest;
  let current = 0;
  let best = 0;
  let freeze = true;
  let since = 0;
  let fresh = false;
  const frozen: string[] = [];
  for (; day <= today; day = addDays(day, 1)) {
    if (days.has(day)) {
      current++;
      fresh = false;
      best = Math.max(best, current);
      if (!freeze && ++since >= FREEZE_EARN) freeze = true;
    } else if (day < today && current > 0) {
      if (freeze) {
        freeze = false;
        since = 0;
        frozen.push(day);
      } else {
        current = 0;
        fresh = true;
      }
    }
  }
  return { current, best, doneToday: days.has(today), frozen, freezeReady: freeze, fresh };
}

export interface StreakReward {
  days: number;
  /** general stars on top of what the round pays */
  stars: number;
  /** the setting the sticker is made in (it sets how fancy it is) */
  setting: Challenge;
}

export const STREAK_REWARDS: StreakReward[] = [
  { days: 3, stars: 2, setting: 'gentle' },
  { days: 7, stars: 4, setting: 'normal' },
  { days: 14, stars: 6, setting: 'hard' },
  { days: 30, stars: 10, setting: 'veryhard' },
  { days: 100, stars: 20, setting: 'extreme' },
];

/** The reward for reaching exactly this many days (nothing for the others). */
export const rewardFor = (days: number): StreakReward | undefined => STREAK_REWARDS.find((r) => r.days === days);

/** The next reward after this many days. */
export const nextReward = (days: number): StreakReward | undefined => STREAK_REWARDS.find((r) => r.days > days);

// ----- the five questions of the day -----

/** A number that is always the same for the same text. */
export function seedOf(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619) >>> 0;
  return h;
}

/** A small random number generator that gives the same numbers for the same seed. */
export function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface PoolGame {
  id: string;
  /** the subject: the five questions come from different subjects where they can */
  group: string;
}

/** The games of the day: the same for the same child on the same day, from different subjects first. */
export function planDay(profileId: string, day: string, pool: PoolGame[], count = DAILY_QUESTIONS): string[] {
  const rnd = seeded(seedOf(`${profileId}|${day}`));
  const shuffled = <T>(list: T[]): T[] => {
    const out = list.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  };
  const groups = [...new Set(pool.map((g) => g.group))].sort();
  const chosen: string[] = [];
  for (const group of shuffled(groups)) {
    if (chosen.length >= count) break;
    const own = pool.filter((g) => g.group === group).map((g) => g.id).sort();
    chosen.push(shuffled(own)[0]);
  }
  const rest = pool.map((g) => g.id).filter((id) => !chosen.includes(id)).sort();
  for (const id of shuffled(rest)) {
    if (chosen.length >= count) break;
    chosen.push(id);
  }
  return shuffled(chosen);
}
