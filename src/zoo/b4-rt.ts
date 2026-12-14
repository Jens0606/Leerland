// What batch 4 keeps while the zoo runs (nothing here is saved: requests live a minute, a petted animal rests a minute, a trip lasts an afternoon).
// One object for each zoo, found with `rt(zoo)`. The events of batch 4 are collected in `out` and handed to the screen at the end of each step.
import type { StaffKind, Zoo } from './types';

export type ReqKind = 'toilet' | 'snack' | 'shade' | 'bench' | 'species' | 'photo';
export const REQ_KINDS: readonly ReqKind[] = ['toilet', 'snack', 'shade', 'bench', 'species', 'photo'];

export interface Request {
  kind: ReqKind;
  /** the animal asked for (kind `species`) */
  sp?: string;
  /** where the guest stood when asking (a thing built near there answers it) */
  x: number;
  y: number;
  /** seconds left, and how long it lasts when asked */
  left: number;
  life: number;
  /** the child has answered with a tap (once: the guest waits a little longer) */
  ack: boolean;
}

export type B4Ev =
  | { type: 'b4'; k: 'req'; req: ReqKind; x: number; y: number; n: number; name: string; ack: boolean; sp?: string }
  | { type: 'b4'; k: 'level'; id: number; kind: StaffKind; lvl: number; trained: boolean }
  | { type: 'b4'; k: 'pet'; x: number; y: number; n: number; sp: string }
  | { type: 'b4'; k: 'trip-ask'; need: number }
  | { type: 'b4'; k: 'report'; seen: number; need: number; answered: 'right' | 'wrong' | 'none'; bonus: number; tip: number; kids: number; happy: boolean };

export interface TripTask {
  /** how many kinds of animal the class wants to see, and which they have seen */
  need: number;
  seen: Set<string>;
  asked: boolean;
  answered: 'none' | 'right' | 'wrong';
  bonus: number;
  kids: number;
}

export interface B4Rt {
  rng: number;
  reqs: Map<number, Request>;
  clock: number;
  /** seconds since a guest last had the chance to speak up */
  reqClock?: number;
  /** the zoo day on which `askedToday` counts */
  day: number;
  askedToday: number;
  out: B4Ev[];
  /** animal id to the pets it gave since its last rest, and the seconds of rest left */
  pet: Map<number, { n: number; rest: number }>;
  /** enclosure number to the zoo time (game minutes) that a ranger last walked past it */
  patrolled: Map<number, number>;
  patrolSeen: Map<number, number>;
  safety: { v: number; at: number };
  trip: TripTask | null;
}

const all = new WeakMap<Zoo, B4Rt>();
export function rt(zoo: Zoo): B4Rt {
  let r = all.get(zoo);
  if (!r) {
    r = { rng: ((zoo.seed ^ 0x9e3779b9) >>> 0) || 1, reqs: new Map(), clock: 0, day: 0, askedToday: 0, out: [], pet: new Map(), patrolled: new Map(), patrolSeen: new Map(), safety: { v: 50, at: -1e9 }, trip: null };
    all.set(zoo, r);
  }
  return r;
}
/** Forget it all (a zoo replaced by a saved one). */
export const resetB4 = (zoo: Zoo): void => { all.delete(zoo); };

/** The batch's own random numbers (0 to 1), apart from the zoo's, so that a zoo without any of this plays out exactly as before. */
export function brand(zoo: Zoo): number {
  const r = rt(zoo);
  r.rng = (r.rng + 0x6d2b79f5) >>> 0;
  let t = r.rng;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export const stampOf = (zoo: Pick<Zoo, 'day' | 'minute'>): number => zoo.day * 1440 + zoo.minute;
export const near = (a: { x: number; y: number }, b: { x: number; y: number }, r: number): boolean => Math.hypot(a.x - b.x, a.y - b.y) < r;
