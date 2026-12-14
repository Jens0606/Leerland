// Events in the zoo: the opening and closing of the gate, holidays (Christmas, Easter, Heritage Day, New Year) that
// follow the date of the device, the Easter egg hunt, school trips (a bus with a teacher and twenty children), and
// the little bonus for a baby animal. Pure and quiet: events only happen while the zoo is running on the screen
// (nothing happens while the child is away), and without a date source (the tests) there are no holidays and no trips.
import { guestOf, party, pickKind, type Member } from './guests';
import { BONUS_FEE_CAP, BONUS_GUESTS, BONUS_TIP, bonusPending, dayNumber } from './bonus';
import { ENTRANCE, unkey, type Layout } from './layout';
import { isNocturnal, phaseOf, sendHome, shutAt, openAt, ticketOf, type Phase } from './hours';
import type { Analysis } from './sim';
import { speciesOf } from './data';
import { tripEnd, tripSee, tripStart } from './b4-trip';
import type { Zoo, ZooVisitor } from './types';

export type HolidayId = 'christmas' | 'easter' | 'heritage' | 'newyear';
export const HOLIDAYS: readonly HolidayId[] = ['christmas', 'easter', 'heritage', 'newyear'];

/** What the events tell the screen (the screen adds them to its own list). */
export type FbEv =
  | { type: 'hours'; phase: Phase }
  | { type: 'holiday'; id: HolidayId }
  | { type: 'eggs'; n: number }
  | { type: 'trip'; phase: 'arrive'; kids: number }
  | { type: 'trip'; phase: 'fact'; sp: string; x: number; y: number }
  | { type: 'trip'; phase: 'end'; happy: boolean; tip: number; kids: number }
  | { type: 'bonus'; phase: 'start'; guests: number }
  | { type: 'bonus'; phase: 'end'; happy: number; tip: number; guests: number }
  | { type: 'tour'; sp: string; x: number; y: number }
  | { type: 'offer'; sp: string }
  | { type: 'patient'; phase: 'well'; sp: string }
  | { type: 'release'; sp: string; dollars: number };

// ----- the date -----

/** Easter Sunday of a year (month 1..12, day), by the anonymous Gregorian algorithm. */
export function easterSunday(year: number): { m: number; d: number } {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return { m: month, d: day };
}

/** The holiday that a calendar date falls in, or null. Christmas 24-26 December, Easter Good Friday to Easter Monday, Heritage Day 24 September, New Year 31 December to 2 January. */
export function holidayOn(date: Date): HolidayId | null {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  if (m === 12 && d >= 24 && d <= 26) return 'christmas';
  if ((m === 12 && d === 31) || (m === 1 && d <= 2)) return 'newyear';
  if (m === 9 && d === 24) return 'heritage';
  const e = easterSunday(date.getFullYear());
  const day = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
  const sunday = new Date(date.getFullYear(), e.m - 1, e.d).getTime();
  const diff = Math.round((day - sunday) / 86400000);
  if (diff >= -2 && diff <= 1) return 'easter';
  return null;
}

let dateFn: (() => Date) | null = null;
let forced: HolidayId | null = null;

/** The screen gives the date of the device (the tests give none: then there are no holidays and no school trips). */
export function setDateSource(fn: (() => Date) | null): void {
  dateFn = fn;
}
/** Try an event (the parents' test mode): this holiday is on, whatever the date. */
export function setHolidayOverride(id: HolidayId | null): void {
  forced = id;
}
export const holidayOverride = (): HolidayId | null => forced;
export function currentHoliday(): HolidayId | null {
  return forced ?? (dateFn ? holidayOn(dateFn()) : null);
}
/** Monday to Friday on the device (false without a date source). */
export function isWeekday(): boolean {
  if (!dateFn) return false;
  const d = dateFn().getDay();
  return d >= 1 && d <= 5;
}

/** More guests on a holiday. */
export function holidayMult(h: HolidayId | null = currentHoliday()): number {
  return h === 'heritage' ? 1.3 : h ? 1.25 : 1;
}
/** What a guest pays at a stall or shop on a holiday (Heritage Day: braai and food; Christmas: gifts; Easter: sweet things). */
export function feeBonus(tag: string, h: HolidayId | null = currentHoliday()): number {
  if (h === 'heritage' && (tag === 'food' || tag === 'restaurant' || tag === 'drink')) return 1.25;
  if (h === 'christmas' && tag === 'souvenir') return 1.2;
  if (h === 'easter' && (tag === 'snack' || tag === 'souvenir')) return 1.2;
  return 1;
}

// ----- what is running -----

export interface Egg { id: number; x: number; y: number; col: number }
interface Trip { ids: Set<number>; kids: number; moods: Map<number, number>; facts: number; seen: Set<number>; bornAt: number }
interface Bonus { ids: Set<number>; moods: Map<number, number> }
interface Rt {
  bonus: Bonus | null;
  eggs: Egg[];
  eggDay: number;
  announced: number;
  bus: number;
  trip: Trip | null;
  phase: Phase | null;
  clock: number;
  eggId: number;
}
const rts = new WeakMap<Zoo, Rt>();
const rt = (zoo: Zoo): Rt => {
  let r = rts.get(zoo);
  if (!r) { r = { bonus: null, eggs: [], eggDay: 0, announced: 0, bus: -1, trip: null, phase: null, clock: 0, eggId: 1 }; rts.set(zoo, r); }
  return r;
};
const stamp = (zoo: Zoo): number => zoo.day * 1440 + zoo.minute;

export const eggsOf = (zoo: Zoo): readonly Egg[] => rt(zoo).eggs;
/** The school bus stands at the gate until this time (a stamp of day and minute), or -1. */
export const busUntil = (zoo: Zoo): number => rt(zoo).bus;
export const nowStamp = stamp;
export const tripOn = (zoo: Zoo): boolean => Boolean(rt(zoo).trip);
export const isTripGuest = (zoo: Zoo, v: ZooVisitor): boolean => Boolean(rt(zoo).trip?.ids.has(v.id));
/** Forget what ran (a zoo replaced by a saved one). */
export function resetEvents(zoo: Zoo): void {
  rts.delete(zoo);
}

type Rnd = () => number;
const between = (rnd: Rnd, a: number, b: number): number => a + rnd() * (b - a);
const dayHash = (seed: number, day: number): number => {
  let n = Math.imul((seed | 0) ^ 0x2545f491, 374761393) + Math.imul(day | 0, 668265263);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return (n ^ (n >>> 16)) >>> 0;
};

// ----- the step -----

/** Called once for each step of the zoo (a few times a second): the gate, holidays, eggs and school trips. */
export function stepEvents(zoo: Zoo, L: Layout, an: Analysis, dt: number, rnd: Rnd, ev: FbEv[]): void {
  const r = rt(zoo);
  r.clock += dt;
  const phase = phaseOf(zoo);
  if (r.phase !== null && phase !== r.phase) {
    if (phase === 'closed') sendHome(zoo, L);
    if (phase === 'night') zoo.extra.stats.nights++;
    ev.push({ type: 'hours', phase });
    if (phase === 'closed') r.eggs.length = 0;
  }
  r.phase = phase;
  if (phase === 'closed') {
    // the school bus drives off when the day is over
    if (r.trip && zoo.minute >= shutAt(zoo) + 90) endTrip(zoo, r, ev);
    if (r.bonus) endBonus(zoo, r, ev);
    return;
  }
  const h = currentHoliday();
  if (h && r.announced !== zoo.day) {
    r.announced = zoo.day;
    ev.push({ type: 'holiday', id: h });
  }
  if (h === 'easter' && phase === 'day' && r.eggDay !== zoo.day) {
    r.eggDay = zoo.day;
    layEggs(zoo, rnd, ev);
  }
  // a school trip: some weekday mornings, an hour after the gate opens
  if (!r.trip && phase === 'day' && zoo.extra.ev.trip !== zoo.day && zoo.minute >= openAt(zoo) + 60 && zoo.minute < shutAt(zoo) - 180 && isWeekday()) {
    if (dayHash(zoo.seed, zoo.day) % 100 < 35 && zoo.visitors.length + 21 <= an.facts.capacity && [...an.byEx.values()].some((a) => a.length > 0)) startTrip(zoo, an, rnd, ev);
  }
  if (r.trip) followTrip(zoo, r, ev);
  // the Learning Bonus Day: earned by learning, held the next time the zoo is open on that real day
  if (!r.bonus && phase === 'day' && dateFn && bonusPending(zoo.extra, dayNumber(dateFn())) && [...an.byEx.values()].some((a) => a.length > 0)) startBonus(zoo, an, rnd, ev);
  if (r.bonus) followBonus(zoo, r, ev);
}

// ----- Easter eggs -----

const EGG_COUNT = 8;
/** Hides the eggs of the hunt next to the paths. Returns how many. */
export function layEggs(zoo: Zoo, rnd: Rnd, ev: FbEv[] = []): number {
  const r = rt(zoo);
  r.eggs.length = 0;
  const tiles = Object.keys(zoo.paths).map(unkey).filter(([x, y]) => !(x === ENTRANCE.x && y === ENTRANCE.y));
  const n = Math.min(EGG_COUNT, tiles.length);
  for (let i = 0; i < n; i++) {
    const [x, y] = tiles.splice(Math.floor(rnd() * tiles.length), 1)[0];
    r.eggs.push({ id: r.eggId++, x: x + 0.25 + rnd() * 0.5, y: y + 0.25 + rnd() * 0.5, col: i % 5 });
  }
  if (r.eggs.length) ev.push({ type: 'eggs', n: r.eggs.length });
  return r.eggs.length;
}

/** The child taps the ground at (x, y) (tile units): an egg close by is found and pays a few dollars. */
export function findEgg(zoo: Zoo, x: number, y: number, rnd: Rnd): { n: number; x: number; y: number; last: boolean; bonus: number } | null {
  const r = rt(zoo);
  let best = -1;
  let bd = 1.15;
  r.eggs.forEach((e, i) => {
    const d = Math.hypot(e.x - x, e.y - y);
    if (d < bd) { bd = d; best = i; }
  });
  if (best < 0) return null;
  const e = r.eggs.splice(best, 1)[0];
  const n = 3 + Math.floor(rnd() * 5);
  const last = r.eggs.length === 0;
  const bonus = last ? 20 : 0;
  zoo.dollars += n + bonus;
  zoo.extra.stats.eggs++;
  return { n, x: e.x, y: e.y, last, bonus };
}

// ----- school trips -----

/** The twenty children and their teacher (the same colours for all, so that they look like one class). */
export function tripMembers(rnd: Rnd, kids = 20): Member[] {
  const first = party(rnd, 'school');
  const teacher = first.find((m) => m.role === 'teacher') ?? first[0];
  const kid = first.find((m) => m.role === 'child');
  const col = kid?.look.shirt ?? '#3a78d8';
  const out: Member[] = [teacher];
  while (out.length < kids + 1) {
    for (const m of party(rnd, 'school')) {
      if (m.role !== 'child' || out.length >= kids + 1) continue;
      m.look.shirt = col;
      m.look.hatKind = 'school';
      m.look.hatColour = col;
      m.look.hat = 1;
      out.push(m);
    }
  }
  return out;
}

/** The bus arrives: the children and their teacher come through the gate (the school pays half a ticket for each child). */
export function startTrip(zoo: Zoo, an: Analysis, rnd: Rnd, ev: FbEv[], force = false): number {
  const r = rt(zoo);
  if (r.trip) return 0;
  const members = tripMembers(rnd);
  const room = force ? members.length : Math.max(0, Math.min(members.length, an.facts.capacity - zoo.visitors.length));
  if (!room) return 0;
  const gid = zoo.nextId++;
  const fee = Math.max(1, Math.round(ticketOf(zoo) * 0.5));
  const ids = new Set<number>();
  let leader = 0;
  let k = 0;
  let paid = 0;
  for (const m of members.slice(0, room)) {
    const v = guestOf(rnd, zoo.nextId++, m, 'school', gid, leader, { x: ENTRANCE.x + 0.5, y: ENTRANCE.y + 0.5 });
    if (!leader) leader = v.id;
    v.busy = k++ * 0.7;
    v.fun = 75;
    v.mood = 80;
    v.happy = 72;
    v.stay = between(rnd, 230, 320);
    if (m.role === 'child') { zoo.dollars += fee; paid += fee; zoo.stats.guestsToday++; zoo.stats.guestsTotal++; }
    zoo.visitors.push(v);
    ids.add(v.id);
  }
  zoo.stats.incomeToday += paid;
  zoo.stats.guestMoney += paid;
  zoo.stats.peakGuests = Math.max(zoo.stats.peakGuests, zoo.visitors.length);
  zoo.extra.ev.trip = zoo.day;
  r.trip = { ids, kids: ids.size - 1, moods: new Map(), facts: 0, seen: new Set(), bornAt: stamp(zoo) };
  tripStart(zoo, an, ids.size - 1);
  r.bus = stamp(zoo) + 80;
  ev.push({ type: 'trip', phase: 'arrive', kids: ids.size - 1 });
  return ids.size;
}

/** A child of the trip has looked at an enclosure: the teacher knows a fun fact (at most three on a trip, each enclosure once). */
export function tripLook(zoo: Zoo, v: ZooVisitor, exId: number, an: Analysis, rnd: Rnd, ev: FbEv[]): void {
  const t = rt(zoo).trip;
  if (!t || !t.ids.has(v.id)) return;
  v.happy = Math.min(100, v.happy + 3);
  v.fun = Math.min(100, v.fun + 8);
  tripSee(zoo, an, exId);
  if (t.facts >= 3 || t.seen.has(exId)) return;
  const all = an.byEx.get(exId) ?? [];
  if (!all.length) return;
  t.seen.add(exId);
  t.facts++;
  ev.push({ type: 'trip', phase: 'fact', sp: all[Math.floor(rnd() * all.length)].sp, x: v.x, y: v.y });
}

function followTrip(zoo: Zoo, r: Rt, ev: FbEv[]): void {
  const t = r.trip!;
  let here = 0;
  for (const v of zoo.visitors) if (t.ids.has(v.id)) { here++; t.moods.set(v.id, v.mood); }
  if (here === 0) endTrip(zoo, r, ev);
}

function endTrip(zoo: Zoo, r: Rt, ev: FbEv[]): void {
  const t = r.trip;
  if (!t) return;
  r.trip = null;
  const moods = [...t.moods.values()];
  const happy = moods.length > 0 && moods.every((m) => m >= 55);
  const tip = happy ? 30 + t.kids * 3 : 0;
  if (tip) { zoo.dollars += tip; zoo.stats.incomeToday += tip; zoo.stats.guestMoney += tip; }
  zoo.extra.stats.trips++;
  zoo.extra.stats.tripTips += tip;
  ev.push({ type: 'trip', phase: 'end', happy, tip, kids: t.kids });
  tripEnd(zoo, happy, tip, t.kids);
}

// ----- the Learning Bonus Day -----

/** The extra guests of a bonus day: a few parties of the usual kinds, twenty people in all. */
export function bonusParties(rnd: Rnd, n = BONUS_GUESTS): Member[][] {
  const out: Member[][] = [];
  let have = 0;
  while (have < n) {
    const p = party(rnd, pickKind(rnd)).slice(0, n - have);
    out.push(p);
    have += p.length;
  }
  return out;
}

/** The bonus guests arrive in a bus (each pays the gate fee, at most `BONUS_FEE_CAP`). Returns how many came (0 when there is no room). */
export function startBonus(zoo: Zoo, an: Analysis, rnd: Rnd, ev: FbEv[], force = false, today = dateFn ? dayNumber(dateFn()) : 0): number {
  const r = rt(zoo);
  if (r.bonus) return 0;
  const room = force ? BONUS_GUESTS : Math.min(BONUS_GUESTS, an.facts.capacity - zoo.visitors.length);
  if (room < 5) return 0;
  const fee = Math.min(BONUS_FEE_CAP, ticketOf(zoo));
  const ids = new Set<number>();
  let k = 0;
  let paid = 0;
  for (const members of bonusParties(rnd, room)) {
    const gid = zoo.nextId++;
    let leader = 0;
    for (const m of members) {
      const v = guestOf(rnd, zoo.nextId++, m, 'tourist', gid, leader, { x: ENTRANCE.x + 0.5, y: ENTRANCE.y + 0.5 });
      if (!leader) leader = v.id;
      v.busy = k++ * 0.6;
      v.fun = 70;
      v.mood = 80;
      v.happy = 70;
      v.stay = between(rnd, 200, 300);
      zoo.dollars += fee;
      paid += fee;
      zoo.stats.guestsToday++;
      zoo.stats.guestsTotal++;
      zoo.visitors.push(v);
      ids.add(v.id);
    }
  }
  zoo.stats.incomeToday += paid;
  zoo.stats.guestMoney += paid;
  zoo.stats.peakGuests = Math.max(zoo.stats.peakGuests, zoo.visitors.length);
  if (today) zoo.extra.bonusKey = today;
  zoo.extra.stats.bonusDays++;
  r.bonus = { ids, moods: new Map() };
  r.bus = Math.max(r.bus, stamp(zoo) + 80);
  ev.push({ type: 'bonus', phase: 'start', guests: ids.size });
  return ids.size;
}

export const bonusOn = (zoo: Zoo): boolean => Boolean(rt(zoo).bonus);

function followBonus(zoo: Zoo, r: Rt, ev: FbEv[]): void {
  const b = r.bonus!;
  let here = 0;
  for (const v of zoo.visitors) if (b.ids.has(v.id)) { here++; b.moods.set(v.id, v.mood); }
  if (here === 0) endBonus(zoo, r, ev);
}

function endBonus(zoo: Zoo, r: Rt, ev: FbEv[]): void {
  const b = r.bonus;
  if (!b) return;
  r.bonus = null;
  const happy = [...b.moods.values()].filter((m) => m >= 55).length;
  const tip = happy * BONUS_TIP;
  if (tip) { zoo.dollars += tip; zoo.stats.incomeToday += tip; zoo.stats.guestMoney += tip; }
  ev.push({ type: 'bonus', phase: 'end', happy, tip, guests: b.ids.size });
}

// ----- babies -----

/** The little bonus for a baby animal that is born: a few dollars, more for a lovelier kind. */
export function babyBonus(speciesId: string): number {
  const sp = speciesOf(speciesId);
  return 12 + Math.round((sp?.appeal ?? 3) * 2);
}

// ----- by night -----

/** Whether an enclosure has animals that are up and about at night (night guests like them best). */
export const hasNightAnimals = (an: Analysis, exId: number): boolean => (an.byEx.get(exId) ?? []).some((a) => isNocturnal(a.sp));
