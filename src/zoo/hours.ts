// Opening hours and the night. The zoo opens in the morning and closes in the evening (the child can move both,
// default 08:00 to 18:00); guests go home at closing; the animals are looked after all the time. A Night Zoo
// (a lantern trail building, enough lamp posts and a night ticket) opens again after closing for a while.
// Animals that live by night are awake then, the others sleep. Pure: nothing here draws or plays.
import { ITEM } from './catalogue';
import { ENTRANCE, route, type Layout } from './layout';
import { HOURS } from './extra';
import type { StaffKind, Zoo } from './types';

export const openAt = (zoo: Pick<Zoo, 'extra'>): number => zoo.extra.open * 60;
export const shutAt = (zoo: Pick<Zoo, 'extra'>): number => zoo.extra.close * 60;

/** The night zoo opens this many minutes after the day closes, and never goes on past this minute. */
export const NIGHT_GAP = 30;
export const NIGHT_END = 22 * 60;
/** How many lamp posts the night zoo needs (the paths must be lit), and the night building. */
export const NIGHT_LAMPS = 4;
export const NIGHT_BUILDING = 'night-zoo';
/** A night guest brings this share of a day's guests, spread over the evening. */
export const NIGHT_SHARE = 0.45;

export type Phase = 'closed' | 'day' | 'night';

/** What the night zoo still needs: the building, the lamps, and enough time between closing and bedtime. */
export function nightNeeds(zoo: Zoo): { building: boolean; lamps: number; need: number; time: boolean; ok: boolean } {
  const building = zoo.items.some((i) => i.kind === NIGHT_BUILDING);
  const lamps = zoo.items.reduce((n, i) => n + (ITEM.get(i.kind)?.tag === 'lamp' ? 1 : 0), 0);
  const time = NIGHT_END - (shutAt(zoo) + NIGHT_GAP) >= 60;
  return { building, lamps, need: NIGHT_LAMPS, time, ok: building && lamps >= NIGHT_LAMPS && time };
}

/** The evening the night zoo is open (game minutes), or null when it is off or not ready. */
export function nightWindow(zoo: Zoo): [number, number] | null {
  if (!zoo.extra.night || !nightNeeds(zoo).ok) return null;
  return [shutAt(zoo) + NIGHT_GAP, NIGHT_END];
}

/** Whether the zoo takes guests at a minute of the day: in the day hours, in the night zoo's evening, or not at all. */
export function phaseOf(zoo: Zoo, minute = zoo.minute): Phase {
  if (minute >= openAt(zoo) && minute < shutAt(zoo)) return 'day';
  const w = nightWindow(zoo);
  if (w && minute >= w[0] && minute < w[1]) return 'night';
  return 'closed';
}
export const isOpenNow = (zoo: Zoo): boolean => phaseOf(zoo) !== 'closed';

/** What a guest pays at the gate now (the day ticket, or the night ticket). */
export const ticketOf = (zoo: Zoo): number => (phaseOf(zoo) === 'night' ? zoo.extra.nightPrice : zoo.price);

/** The next time (a minute of the day, +1440 for tomorrow) the gate opens, or null when it is open. */
export function nextOpening(zoo: Zoo): number | null {
  if (isOpenNow(zoo)) return null;
  const w = nightWindow(zoo);
  if (w && zoo.minute < w[0] && zoo.minute >= shutAt(zoo)) return w[0];
  return zoo.minute < openAt(zoo) ? openAt(zoo) : openAt(zoo) + 1440;
}

const clampI = (v: number, a: number, b: number): number => Math.max(a, Math.min(b, Math.round(v)));
/** Moves the opening and closing hours (kept in range, and at least six hours apart). */
export function setHours(zoo: Zoo, open: number, close: number): void {
  const o = clampI(open, HOURS.openMin, HOURS.openMax);
  const c = clampI(close, HOURS.closeMin, HOURS.closeMax);
  zoo.extra.open = o;
  zoo.extra.close = Math.max(c, o + 6);
}
export function setNight(zoo: Zoo, on: boolean): void {
  zoo.extra.night = on;
}
export function setNightPrice(zoo: Zoo, n: number): void {
  zoo.extra.nightPrice = clampI(n, 0, 100);
}

// ----- animals by day and by night -----

/** Animals that are awake at night and sleep by day (ids; ids that are not in the game are simply not found). */
export const NOCTURNAL: ReadonlySet<string> = new Set([
  'tawny-owl', 'barn-owl', 'little-owl', 'great-horned-owl', 'verreauxs-eagle-owl', 'eurasian-eagle-owl', 'brown-kiwi', 'epauletted-fruit-bat', 'large-flying-fox',
  'african-leopard', 'amur-leopard', 'clouded-leopard', 'spotted-hyena', 'brown-hyena', 'aardwolf', 'tarsier', 'slow-loris', 'aye-aye', 'bushbaby', 'cape-porcupine',
  'north-american-porcupine', 'european-hedgehog', 'nine-banded-armadillo', 'aardvark', 'ground-pangolin', 'indian-pangolin', 'honey-badger', 'european-badger', 'fennec-fox',
  'bat-eared-fox', 'cape-fox', 'caracal', 'ocelot', 'serval', 'fishing-cat', 'binturong', 'virginia-opossum', 'sugar-glider', 'tasmanian-devil', 'common-wombat', 'platypus',
  'greater-bilby', 'raccoon', 'striped-skunk', 'pine-marten', 'chinchilla', 'european-hamster', 'emperor-scorpion', 'baboon-spider', 'firefly', 'atlas-moth', 'giant-millipede',
  'leopard-gecko', 'fire-salamander', 'black-backed-jackal', 'european-wildcat', 'bobcat', 'quokka',
]);
export const isNocturnal = (speciesId: string): boolean => NOCTURNAL.has(speciesId);

/** Dark: the lamps are on. */
export const isDark = (minute: number): boolean => minute >= 19 * 60 + 30 || minute < 5 * 60 + 30;

/** Whether an animal is asleep at a minute of the day: day animals sleep in the dead of night, night animals in the bright day. */
export function isAsleep(speciesId: string, minute: number): boolean {
  if (isNocturnal(speciesId)) return minute >= 7 * 60 + 30 && minute < 17 * 60;
  return minute >= 20 * 60 || minute < 5 * 60;
}

// ----- staff shifts -----

/** Keepers and vets work all the time (the animals are always looked after); the rest work while the zoo is open, from half an hour before to half an hour after. */
export function onShift(zoo: Zoo, kind: StaffKind): boolean {
  if (kind === 'keeper' || kind === 'vet') return true;
  const m = zoo.minute;
  if (m >= openAt(zoo) - 30 && m < shutAt(zoo) + 30) return true;
  const w = nightWindow(zoo);
  return Boolean(w && m >= w[0] - 15 && m < w[1] + 15);
}

// ----- closing time -----

/** Everyone goes home: each guest who is not already leaving walks to the gate. Returns how many were sent. */
export function sendHome(zoo: Zoo, L: Layout): number {
  let n = 0;
  for (const v of zoo.visitors) {
    if (v.plan.type === 'leave') continue;
    v.plan = { type: 'leave' };
    v.using = false;
    v.busy = 0;
    v.wait = 0;
    v.follow = 0;
    const r = route(L, Math.floor(v.x), Math.floor(v.y), [[ENTRANCE.x, ENTRANCE.y]], 1, 260);
    v.route = r ?? []; // (no way home: the guest looks again, lost, and goes by the back lane only after a while: see updateVisitor)
    n++;
  }
  return n;
}

/** "08:00" for a minute of the day. */
export const clockText = (m: number): string => `${String(Math.floor((m % 1440) / 60)).padStart(2, '0')}:${String(Math.floor(m % 60)).padStart(2, '0')}`;
