// Hands-on care: brushing an animal, petting it, and the counters that the daily tasks are measured with.
// The rule of the economy: every action pays what it paid before (watering costs the same water, a treat gives the same
// points and the pet is full for a while); brushing is the only new thing and it is kept small, once per animal for a
// while and only a few times a day, so that it can never be a source that does not end. Pure.
import { kind } from './catalogue';
import { growScale, newLife, type Farm, type Stat } from './logic';

/** An animal that was brushed pays a bonus again after this long (ms, before the test speed). */
export const BRUSH_COOLDOWN_MS = 10 * 60_000;
/** The most brushings that pay points on one real day, over all animals. */
export const BRUSH_DAY_MAX = 12;
/** What a brushing that pays gives (farm points). */
export const BRUSH_XP = 1;

/** Counts what the child did with their own hands (workers and the tractor are not counted). */
export function noteHand(farm: Farm, what: Stat, n = 1): void {
  farm.stats[what] = (farm.stats[what] ?? 0) + n;
}

export type BrushResult = { ok: false } | { ok: true; xp: number; fresh: boolean };

/**
 * An animal is brushed. It always enjoys it (hearts); only the first brushing of a while counts for the tasks, and only that
 * one pays a point, and only until the day's limit.
 */
export function brush(farm: Farm, id: number, today: number, now = Date.now()): BrushResult {
  const item = farm.items.find((i) => i.id === id);
  const k = item && kind(item.kind);
  if (!item || !k?.eats) return { ok: false };
  // (a rest longer than a rest can be is from a clock that was put forward and back: it must not make an animal wait for days)
  const left = (item.brushed ?? 0) - now;
  const rest = left > Math.round(BRUSH_COOLDOWN_MS * growScale()) ? 0 : Math.max(0, left);
  if (rest > 0) return { ok: true, xp: 0, fresh: false };
  item.brushed = now + Math.round(BRUSH_COOLDOWN_MS * growScale());
  noteHand(farm, 'brushed');
  const life = (farm.life = { ...newLife(), ...farm.life });
  if (life.brushDay !== today) {
    life.brushDay = today;
    life.brushPaid = 0;
  }
  if (life.brushPaid >= BRUSH_DAY_MAX) return { ok: true, xp: 0, fresh: true };
  life.brushPaid++;
  farm.xp += BRUSH_XP;
  return { ok: true, xp: BRUSH_XP, fresh: true };
}

/** Petting (a hold on an animal) is for the heart only: it pays nothing. */
export const canPet = (farm: Farm, id: number): boolean => {
  const item = farm.items.find((i) => i.id === id);
  return Boolean(item && kind(item.kind).eats);
};
