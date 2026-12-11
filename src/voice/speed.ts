// How fast the recorded voice talks. Only six speeds exist; a parent picks one
// per child (stored on the profile). Without a chosen speed a child gets the
// default of their grade band; with no child active, the global setting is used.
import type { Profile } from '../db';

export const VOICE_SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2] as const;
export type VoiceSpeed = (typeof VOICE_SPEEDS)[number];

/** The band of a profile. When the bands are renamed (age to grade), this is the only line to change. */
export const bandOf = (p: Pick<Profile, 'age'>): string => p.age;

/** The band whose children start with a slower voice. */
const SLOW_BANDS: readonly string[] = ['1', '3-5'];

/** Snaps any number to the nearest of the six speeds (garbage becomes 1). */
export function clampSpeed(n: unknown): VoiceSpeed {
  const x = typeof n === 'number' ? n : Number(n);
  if (!Number.isFinite(x)) return 1;
  let best: VoiceSpeed = 1;
  for (const s of VOICE_SPEEDS) if (Math.abs(s - x) < Math.abs(best - x)) best = s;
  return best;
}

/** True for exactly one of the six speeds. */
export const isVoiceSpeed = (n: unknown): n is VoiceSpeed => VOICE_SPEEDS.includes(n as VoiceSpeed);

/** What a band gets before a parent chooses: Grade 1 slower, everything else normal. */
export function defaultSpeedForBand(band: string): VoiceSpeed {
  return SLOW_BANDS.includes(band) ? 0.75 : 1;
}

/** The speed for a child (their own choice, else their band's default), or the global one when nobody is active. */
export function speedFor(profile: (Pick<Profile, 'age'> & { voiceSpeed?: number }) | null | undefined, globalSpeed?: number): VoiceSpeed {
  if (!profile) return globalSpeed === undefined ? 1 : clampSpeed(globalSpeed);
  return profile.voiceSpeed === undefined ? defaultSpeedForBand(bandOf(profile)) : clampSpeed(profile.voiceSpeed);
}

/** "0.75×", "1×", "2×" */
export const speedLabel = (s: number): string => `${s}×`;
