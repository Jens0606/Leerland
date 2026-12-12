// "Try an event": the parents' test tools can start any of the events at once, to see how it looks (the device date is not needed).
import { analyse, rand } from './sim';
import { layEggs, setHolidayOverride, startTrip, startBonus, babyBonus, HOLIDAYS, type FbEv, type HolidayId } from './events';
import { RESCUE_IDS } from './rescue';
import type { Zoo } from './types';

export type Preview = HolidayId | 'trip' | 'bonus' | 'baby' | 'rescue' | 'none';
export const PREVIEWS: readonly Preview[] = [...HOLIDAYS, 'trip', 'bonus', 'baby', 'rescue', 'none'];

/** Starts the event; the returned events are for the screen to show (toasts, pop-ups). */
export function runPreview(zoo: Zoo, what: Preview): Array<FbEv | { type: 'baby'; sp: string; x: number; y: number; id: number; bonus: number }> {
  const ev: FbEv[] = [];
  const rnd = () => rand(zoo);
  if (what === 'none') { setHolidayOverride(null); return ev; }
  if ((HOLIDAYS as readonly string[]).includes(what)) {
    setHolidayOverride(what as HolidayId);
    ev.push({ type: 'holiday', id: what as HolidayId });
    if (what === 'easter') layEggs(zoo, rnd, ev);
    return ev;
  }
  if (what === 'trip') { startTrip(zoo, analyse(zoo), rnd, ev, true); return ev; }
  if (what === 'bonus') { startBonus(zoo, analyse(zoo), rnd, ev, true); return ev; }
  if (what === 'rescue') {
    zoo.extra.offer = RESCUE_IDS[Math.floor(rnd() * RESCUE_IDS.length)] ?? null;
    if (zoo.extra.offer) ev.push({ type: 'offer', sp: zoo.extra.offer });
    return ev;
  }
  const a = zoo.animals.find((x) => !x.baby);
  if (!a) return ev;
  const bonus = babyBonus(a.sp);
  const baby = { id: zoo.nextId++, sp: a.sp, x: a.x, y: a.y, food: 90, health: 100, happy: 70, dirt: 0, age: 0, baby: true, tx: a.x, ty: a.y, wait: 1, dir: 1 as const };
  zoo.animals.push(baby);
  zoo.dollars += bonus;
  zoo.stats.babies++;
  zoo.rev++;
  return [{ type: 'baby', sp: a.sp, x: a.x, y: a.y, id: baby.id, bonus }];
}
