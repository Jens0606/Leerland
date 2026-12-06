// How long a child has played today, and the limit a parent may set for it.
// Nothing here knows about the screen: these are the rules, and the storage.
// By default there is no limit.
import { getValue, setValue } from './db';

export interface PlayTime {
  /** seconds played, by day ("2026-03-14") */
  days: Record<string, number>;
  /** extra seconds a parent allowed on `bonusDay` */
  bonusDay?: string;
  bonus?: number;
  /** on this day a parent lifted the limit altogether */
  freeDay?: string;
  /** on this day the child has been told that the time is nearly up */
  warnedDay?: string;
}

/** The limits a parent can choose from, in minutes a day. 0 is "no limit". */
export const LIMITS = [0, 15, 30, 45, 60, 90, 120] as const;
/** The child is told this many seconds before the end. */
export const WARN_SECONDS = 120;
const KEEP_DAYS = 35;

const two = (n: number) => String(n).padStart(2, '0');

/** The day on the tablet's own calendar. */
export function dayOf(ms: number): string {
  const d = new Date(ms);
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
}

export const newPlayTime = (): PlayTime => ({ days: {} });

/** Fills in what an older version did not store. */
export function mendPlayTime(t: Partial<PlayTime> | undefined | null): PlayTime {
  const days: Record<string, number> = {};
  if (t && typeof t.days === 'object' && t.days) {
    for (const [day, s] of Object.entries(t.days)) if (/^\d{4}-\d{2}-\d{2}$/.test(day) && Number.isFinite(s) && s > 0) days[day] = Math.round(s);
  }
  return { days, bonusDay: t?.bonusDay, bonus: Number.isFinite(t?.bonus) ? t!.bonus : undefined, freeDay: t?.freeDay, warnedDay: t?.warnedDay };
}

/** Adds time played just now. Old days are forgotten after five weeks. */
export function addTime(t: PlayTime, seconds: number, now: number): PlayTime {
  if (!(seconds > 0)) return t;
  const day = dayOf(now);
  const days = { ...t.days, [day]: (t.days[day] ?? 0) + seconds };
  const kept = Object.keys(days).sort().slice(-KEEP_DAYS);
  return { ...t, days: Object.fromEntries(kept.map((d) => [d, days[d]])) };
}

export const usedToday = (t: PlayTime, now: number): number => t.days[dayOf(now)] ?? 0;

/** Seconds of play left today; null when there is no limit (none set, or lifted for today). */
export function secondsLeft(t: PlayTime, limitMinutes: number | undefined, now: number): number | null {
  if (!limitMinutes || limitMinutes <= 0) return null;
  const day = dayOf(now);
  if (t.freeDay === day) return null;
  const bonus = t.bonusDay === day ? (t.bonus ?? 0) : 0;
  return Math.max(0, limitMinutes * 60 + bonus - usedToday(t, now));
}

export const timeIsUp = (t: PlayTime, limitMinutes: number | undefined, now: number): boolean => secondsLeft(t, limitMinutes, now) === 0;

/** True once, when the end is near: the child is told, and that is remembered. */
export function shouldWarn(t: PlayTime, limitMinutes: number | undefined, now: number): boolean {
  const left = secondsLeft(t, limitMinutes, now);
  return left !== null && left > 0 && left <= WARN_SECONDS && t.warnedDay !== dayOf(now);
}

export const warned = (t: PlayTime, now: number): PlayTime => ({ ...t, warnedDay: dayOf(now) });

/** A parent allows more for today: some minutes from now on, or no limit at all. */
export function grant(t: PlayTime, minutes: number | 'free', now: number, limitMinutes: number | undefined): PlayTime {
  const day = dayOf(now);
  if (minutes === 'free') return { ...t, freeDay: day };
  const before = t.bonusDay === day ? (t.bonus ?? 0) : 0;
  // counted from now: what was played beyond the limit (a round that was finished) does not eat into it
  const over = Math.max(0, usedToday(t, now) - ((limitMinutes ?? 0) * 60 + before));
  return { ...t, bonusDay: day, bonus: before + over + minutes * 60, warnedDay: undefined };
}

/** The last `count` days, oldest first, with the seconds played on each. */
export function lastDays(t: PlayTime, now: number, count = 7): Array<{ day: string; seconds: number }> {
  const out: Array<{ day: string; seconds: number }> = [];
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const day = dayOf(d.getTime());
    out.push({ day, seconds: t.days[day] ?? 0 });
  }
  return out;
}

/** "1 h 05 min", "12 min". */
export function minutesText(seconds: number): string {
  const m = Math.round(seconds / 60);
  return m >= 60 ? `${Math.floor(m / 60)} h ${two(m % 60)} min` : `${m} min`;
}

const key = (profileId: string) => `time:${profileId}`;

export async function loadPlayTime(profileId: string): Promise<PlayTime> {
  return mendPlayTime(await getValue<PlayTime>(key(profileId)));
}

export async function savePlayTime(profileId: string, t: PlayTime): Promise<void> {
  await setValue(key(profileId), t);
}
