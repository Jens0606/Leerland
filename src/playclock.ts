// The play clock: counts how long the child who is playing has played today
// (in the games and on the farm, while the app is on the screen), tells them
// shortly before a limit set by a parent, and says when the time is up.
// The rules are in playtime.ts; this is the part that runs.
import type { Profile } from './db';
import { addTime, dayOf, grant, loadPlayTime, newPlayTime, savePlayTime, secondsLeft, shouldWarn, timeIsUp, usedToday, warned, type PlayTime } from './playtime';

/** The screens on which a child is playing. */
export const PLAY_SCREENS: ReadonlySet<string> = new Set(['start', 'map', 'island', 'game', 'farm', 'zoo', 'daily']);

const TICK = 5000;
/** A longer gap than this between two ticks means the tablet slept: that is not play. */
const LONGEST = 15;
const SAVE_EVERY = 15;

export interface ClockHandlers {
  /** two minutes before the end */
  warn: () => void;
  /** the time is up (called on every tick from then on, until the screen has changed) */
  up: () => void;
}

let who: Profile | null = null;
let time: PlayTime = newPlayTime();
let screen = '';
let lastTick = 0;
let unsaved = 0;
let handlers: ClockHandlers | null = null;
let timer = 0;

function save(): Promise<void> {
  if (!who || unsaved === 0) return Promise.resolve();
  unsaved = 0;
  return savePlayTime(who.id, time).catch(() => undefined);
}

/**
 * Tells the clock who is playing (nobody on the first screen), before a screen
 * is drawn. Leaving the child's screens writes the time down at once, so that
 * the parents' area shows it to the second.
 */
export async function clockFor(profile: Profile | null, next: string): Promise<void> {
  if (profile && who && profile.id === who.id) {
    who = profile; // the same child, perhaps with a new limit
    count();
    if (!PLAY_SCREENS.has(next)) await save();
    return;
  }
  count();
  await save();
  who = null;
  time = newPlayTime();
  if (profile) {
    const loaded = await loadPlayTime(profile.id).catch(() => newPlayTime());
    time = loaded;
    who = profile;
  }
  lastTick = Date.now();
}

/** Tells the clock which screen is showing. */
export function clockScreen(name: string): void {
  count();
  screen = name;
}

function playing(): boolean {
  return who !== null && PLAY_SCREENS.has(screen) && document.visibilityState === 'visible';
}

/** Adds the time since the last look. */
function count(now = Date.now()): void {
  if (playing() && lastTick > 0) {
    const seconds = Math.min(LONGEST, Math.max(0, (now - lastTick) / 1000));
    if (seconds > 0) {
      time = addTime(time, seconds, now);
      unsaved += seconds;
    }
  }
  lastTick = now;
}

function check(now = Date.now()): void {
  if (!who) return;
  if (shouldWarn(time, who.limit, now)) {
    time = warned(time, now);
    unsaved += 0.001;
    void save();
    if (PLAY_SCREENS.has(screen)) handlers?.warn();
  }
  if (timeIsUp(time, who.limit, now) && PLAY_SCREENS.has(screen)) handlers?.up();
}

function tick(): void {
  count();
  if (unsaved >= SAVE_EVERY) void save();
  check();
}

/** True when the child who is playing has no time left today. */
export function clockIsUp(): boolean {
  return who !== null && timeIsUp(time, who.limit, Date.now());
}

/** Seconds left today for the child who is playing; null without a limit. */
export function clockLeft(): number | null {
  return who ? secondsLeft(time, who.limit, Date.now()) : null;
}

/** A parent allows more for today. */
export async function clockAllow(minutes: number | 'free'): Promise<void> {
  if (!who) return;
  time = grant(time, minutes, Date.now(), who.limit);
  unsaved += 0.001;
  await save();
}

/** Starts the clock. It runs for as long as the app is open. */
export function startClock(h: ClockHandlers): void {
  handlers = h;
  lastTick = Date.now();
  if (!timer) timer = window.setInterval(tick, TICK);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      // put away: what was played until now counts, and is written down at once
      const visible = who !== null && PLAY_SCREENS.has(screen);
      if (visible && lastTick > 0) {
        const now = Date.now();
        const seconds = Math.min(LONGEST, Math.max(0, (now - lastTick) / 1000));
        time = addTime(time, seconds, now);
        unsaved += seconds;
      }
      void save();
    }
    lastTick = Date.now();
  });
}

/** What the clock knows (for the automatic tests). */
export function clockState(): { profile: string | null; used: number; left: number | null; up: boolean; screen: string } {
  const now = Date.now();
  return { profile: who?.id ?? null, used: Math.round(usedToday(time, now)), left: clockLeft(), up: clockIsUp(), screen };
}

/** For the automatic tests: the child has played this many seconds more. */
export async function clockSkip(seconds: number): Promise<void> {
  if (!who) return;
  if (seconds < 0) {
    // (a negative number takes time away again, so that a test can start the day afresh)
    const day = dayOf(Date.now());
    time = { ...time, days: { ...time.days, [day]: Math.max(0, (time.days[day] ?? 0) + seconds) } };
  } else time = addTime(time, seconds, Date.now());
  unsaved += Math.max(0, seconds);
  await save();
  check();
}
