// The life of the zoo: guests come, look, eat, use the toilet and go home; animals get hungry, dirty,
// happy or sad, and sometimes have babies; staff feed, clean, heal and cheer; the days go by and the
// bills are paid. Pure: `stepZoo(zoo, seconds)` changes the zoo and says what happened.
// Nothing is ever lost: animals do not die, dollars never go below zero, and the staff just stop
// working (a gentle strike) when the zoo cannot pay them.
import { boostFor, weatherMult, weatherPull } from './b6b';
import { ITEM, SHOW_LENGTH, SHOW_TIMES, canPerform, sizeOf, type Item } from './catalogue';
import { speciesOf } from './data';
import { costsPerDay, factsOf, guestsPerDay, ratingOf, starsOf, worthOf, type Facts } from './economy';
import { checkGoals } from './goals';
import { checkMissions } from './missions';
import { animalsIn, canStandOn, needsOf, sightOf, targetHappy, type Needs } from './habitat';
import { ENTRANCE, backOnPath, idx, inside, key, layoutOf, lineTo, nearestWalk, route, strollTile, unkey, type Exhibit, type Layout } from './layout';
import { guestOf, party, pickKind } from './guests';
import { PRESS, crowdGrid, doing, envOf, feel, stepMood, topNeed } from './mood';
import type { GuestKind, Need, Thought, Zoo, ZooAnimal, ZooStaff, ZooVisitor } from './types';
import { calmGuest, crewGoal, guardNear, isCrew, stepCrew } from './crew';
import { currentHoliday, feeBonus, hasNightAnimals, holidayMult, isTripGuest, stepEvents, tripLook, type FbEv } from './events';
import { NIGHT_SHARE, isAsleep, nightWindow, onShift, phaseOf, ticketOf } from './hours';
import { maybeOffer, stepRescue } from './rescue';
import { stepTalk, type TalkCtx } from './talk';
import { RAIN_SHELTER_SHARE, RAIN_STAY, ROOFED, comfortOf, isRainy } from './climate';
import { breedDay } from './breeding';
import { STAGE_SPEED, stageOf, type Stage } from './growth';
import { dietBonus, refillTroughs, stepTroughs, troughLow } from './feeding';
import { toyJoy } from './toys';
import { SHOP_ID, TRAIN_ID, noteRide, safariLevel, safariShare, safariWorth, salesTotal, shopVisit, stepTour, stepWard, trainFee, zoneReport, type B5Ev } from './b5';
import { healMult } from './b5-hosp';
import { binNear, crowdLitter, dropLitter as dropLitterB4, isPetCorner, litterMood, stepPet, stepRequests, tryPet } from './b4-guests';
import { likeBonus } from './b4-likes';
import { rt as b4rt, type B4Ev } from './b4-rt';
import { GATE, bankFor, payIn } from './b7a-tills';
import { happyDelta } from './b7a-care';
import { stepB7a } from './b7a';
import { comeBy, vehicleFor } from './arrivals';
import { GUESTS_PER_CLEANER, SPEC_HAPPY, SPEC_TIME, effectMult, goodShare, goodShop, goodWith, guestMult, hasSpec, jobMult, restMult, skillOf, walkMult } from './traits';
import { brand } from './b4-rt';
import { awayAtTraining, careBonus, giveXp, patrolGoal, rangerNear, safetyNow, speedMult, stepPatrol, sweepRadius, trainingDay, workMult } from './b4-staff';

/** Seconds a game day lasts while the zoo is open on the screen. */
export const DAY_SECONDS = 900;
/** Game minutes that pass in a second. */
export const GM_PER_SEC = 1440 / DAY_SECONDS;
/** The default hours (the child can change them, see hours.ts); `DAY_HOURS` is what a day's guest numbers are counted over. */
export const OPEN_AT = 8 * 60;
export const SHUT_AT = 18 * 60;
export const DARK_AT = 19 * 60 + 30;
export const DAWN_AT = 6 * 60;
const DAY_HOURS = SHUT_AT - OPEN_AT;

export type Ev =
  | { type: 'money'; x: number; y: number; n: number }
  | { type: 'baby'; sp: string; x: number; y: number; id?: number; bonus?: number; rare?: string }
  /** an animal grew into a new stage (a retired one is announced, the others only when named) */
  | { type: 'stage'; id: number; sp: string; stage: Stage }
  | { type: 'sick'; sp: string; id: number }
  | { type: 'heal'; sp: string }
  | { type: 'show'; phase: 'start' | 'end'; x: number; y: number; cast: number; guests: number; dollars: number }
  | { type: 'mission'; id: string; dollars: number }
  | { type: 'day'; day: number; guests: number; income: number; costs: number }
  | { type: 'star'; stars: number }
  | { type: 'goal'; id: string; dollars: number }
  | { type: 'strike' }
  | { type: 'back' }
  /** a guest goes home: how they feel and what bothers them most */
  | { type: 'leave'; x: number; y: number; mood: number; face: ZooVisitor['face']; need: Need | null; name: string }
  /** hours, holidays, school trips, tours, rescues (events.ts) */
  | FbEv
  /** requests, staff levels, petting, the school class (b4-rt.ts) */
  | B4Ev
  /** the shop, tours and the ward (b5.ts) */
  | B5Ev;

/** How fast a guest's needs grow, per game minute (a visit lasts 160 to 320 of them). */
export const RATE = { hunger: 0.62, thirst: 0.78, bladder: 0.6, energy: 0.4, fun: 0.16, fade: 0.004 } as const;
/** How a guest rates the zoo as they go home: mostly how they felt (needs met or not), some of what they saw and did. */
export const leaveScore = (v: Pick<ZooVisitor, 'mood' | 'happy'>): number => 0.7 * v.mood + 0.3 * v.happy;
/** What a guest's happiness fades towards. */
export const HAPPY_REST = 55;

// ----- random numbers -----

/** A random number from 0 to 1, from the zoo's own generator (so a saved zoo goes on the same way). */
export function rand(zoo: Zoo): number {
  zoo.rnd = (zoo.rnd + 0x6d2b79f5) >>> 0;
  let t = zoo.rnd;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const between = (zoo: Zoo, a: number, b: number): number => a + rand(zoo) * (b - a);
const pickOf = <T>(zoo: Zoo, list: readonly T[]): T => list[Math.floor(rand(zoo) * list.length)];
const clamp = (v: number, a = 0, b = 100): number => Math.max(a, Math.min(b, v));

// ----- the analysis, kept for a few seconds -----

export interface Analysis {
  facts: Facts;
  worth: number;
  perDay: number;
  score: number;
  needs: Map<number, Needs>;
  exOf: Map<number, number>;
  /** the animals of each enclosure (kept for a few seconds, so that the guests do not each count them again) */
  byEx: Map<number, ZooAnimal[]>;
  /** the kinds of animal in enclosures that can perform in a show */
  cast: string[];
  age: number;
  rev: number;
}
const memo = new WeakMap<Zoo, Analysis>();

/** What the zoo looks like right now: facts, rating, the price a guest would pay, and what each animal needs. */
export function analyse(zoo: Zoo, force = false): Analysis {
  const L = layoutOf(zoo);
  const old = memo.get(zoo);
  if (old && !force && old.rev === zoo.rev && old.age < 2) return old;
  const needs = new Map<number, Needs>();
  const exOf = new Map<number, number>();
  const byEx = new Map<number, ZooAnimal[]>();
  const cast = new Set<string>();
  for (const ex of L.exhibits) {
    const all = animalsIn(zoo, L, ex);
    byEx.set(ex.id, all);
    for (const a of all) {
      if (canPerform(a.sp) && !a.baby) cast.add(a.sp);
      const sp = speciesOf(a.sp);
      if (!sp) continue;
      exOf.set(a.id, ex.id);
      needs.set(a.id, needsOf(zoo, ex, sp, all));
    }
  }
  const facts = factsOf(zoo, L);
  const worth = worthOf(zoo, facts);
  const rating = ratingOf(zoo, facts);
  const next: Analysis = { facts, worth, perDay: guestsPerDay(zoo, facts, worth) * zoneReport(zoo, L, byEx).mult, score: rating.score, needs, exOf, byEx, cast: [...cast], age: 0, rev: zoo.rev };
  memo.set(zoo, next);
  return next;
}

// ----- guests -----

/** A party of guests (a family, a couple, a school group ...) at the gate; the first is the leader. They have not paid yet. */
export function newParty(zoo: Zoo, kind?: GuestKind): ZooVisitor[] {
  const rnd = () => rand(zoo);
  const k = kind ?? pickKind(rnd);
  const members = party(rnd, k);
  const gid = zoo.nextId++;
  const at = { x: ENTRANCE.x + 0.5, y: ENTRANCE.y + 0.5 };
  let leader = 0;
  return members.map((m) => {
    const v = guestOf(rnd, zoo.nextId++, m, k, gid, leader, at);
    if (!leader) leader = v.id;
    return v;
  });
}

/** Most bubbles over the guests' heads at once (so that a crowd does not drown in them). */
export const MAX_BUBBLES = 7;
const THOUGHT_OF: Record<Need, Thought> = {
  toilet: 'toilet', thirst: 'thirsty', hunger: 'hungry', tired: 'tired', queue: 'queue', lost: 'lost', crowded: 'crowded', litter: 'litter', pricey: 'pricey', sadanimals: 'sadanimals', bored: 'bored',
};
export const thoughtOf = (n: Need): Thought => THOUGHT_OF[n];

/** A bubble over a guest's head; not when the guest already has the same one, or when there are too many bubbles about. */
function think(zoo: Zoo, v: ZooVisitor, t: Thought, about?: string, secs = 3.5, force = false): boolean {
  if (!force) {
    if (v.thoughtLeft > 0) return false;
    let n = 0;
    for (const o of zoo.visitors) if (o.thoughtLeft > 0 && o.id !== v.id) n++;
    if (n >= MAX_BUBBLES) return false;
  }
  v.thought = t;
  v.thoughtLeft = secs;
  v.thoughtAge = 0;
  v.about = about;
  return true;
}

/** Whether a guest wants something now, by priority. */
type Want = { tags: string[]; why: Thought } | null;
function wantOf(v: ZooVisitor): Want {
  if (v.bladder > PRESS.bladder) return { tags: ['toilet'], why: 'toilet' };
  if (v.thirst > PRESS.thirst) return { tags: ['drink', 'fountain', 'snack', 'restaurant'], why: 'thirsty' };
  if (v.hunger > PRESS.hunger) return { tags: ['food', 'snack', 'restaurant'], why: 'hungry' };
  if (v.energy < PRESS.energy) return { tags: ['bench'], why: 'tired' };
  return null;
}

/** how many guests are using each thing now */
function usage(zoo: Zoo): Map<number, number> {
  const m = new Map<number, number>();
  for (const v of zoo.visitors) if (v.plan.type === 'item') m.set(v.plan.id, (m.get(v.plan.id) ?? 0) + 1);
  return m;
}

function findItem(zoo: Zoo, L: Layout, v: ZooVisitor, tags: readonly string[], used: Map<number, number>, needFee = true): { item: (typeof zoo.items)[number]; def: Item; spots: Array<[number, number]> } | null {
  const cands: Array<{ item: (typeof zoo.items)[number]; def: Item; d: number; i: number }> = [];
  zoo.items.forEach((item, i) => {
    const def = ITEM.get(item.kind);
    if (!def || !tags.includes(def.tag)) return;
    if (def.tag === 'show' && !showOn(zoo)) return;
    if (needFee && def.fee > v.money) return;
    if ((used.get(item.id) ?? 0) >= def.spots + boostFor(item).spots + 2) return;
    if (!L.access.get(i)?.length) return;
    cands.push({ item, def, d: Math.hypot(item.x - v.x, item.y - v.y) + rand(zoo) * 2 - weatherPull(zoo, item.kind), i });
  });
  cands.sort((a, b) => a.d - b.d);
  for (const c of cands.slice(0, 3)) {
    const spots = L.access.get(c.i)!;
    return { item: c.item, def: c.def, spots };
  }
  return null;
}

/** Whether a spot is on a tile that this kind of person (1 guest, 2 staff) may stand on. */
function onPath(L: Layout, x: number, y: number, mask: 1 | 2): boolean {
  const tx = Math.floor(x);
  const ty = Math.floor(y);
  return inside(L, tx, ty) && (L.walk[idx(L, tx, ty)] & mask) !== 0;
}

/** Someone stands off the paths (the child took the path away under them): the short walk back onto the nearest path tile. */
function stepBack(L: Layout, x: number, y: number): Array<[number, number]> {
  const [bx, by] = backOnPath(L, x, y);
  return lineTo(Math.floor(x), Math.floor(y), bx, by);
}

function goTo(L: Layout, v: { x: number; y: number }, goals: Array<[number, number]>, mask: 1 | 2 = 1): Array<[number, number]> | null {
  return route(L, Math.floor(v.x), Math.floor(v.y), goals, mask, 260);
}

function decide(zoo: Zoo, L: Layout, v: ZooVisitor, used: Map<number, number>): void {
  const closing = phaseOf(zoo) === 'closed';
  if (v.plan.type === 'leave') return;
  const leader = v.follow ? zoo.visitors.find((o) => o.id === v.follow) : undefined;
  if (v.follow && !leader) v.follow = 0;
  // a guest who has stayed long enough still sees to a pressing need first (a toilet, a drink), when there is time
  const needFirst = v.stayed > v.stay && v.stayed < v.stay + 50 && !closing && v.happy >= 10 && leader?.plan.type !== 'leave' && wantOf(v) !== null;
  if (!needFirst && (closing || v.stayed > v.stay || v.happy < 10 || (v.money < 2 && v.stayed > v.stay * 0.4) || leader?.plan.type === 'leave')) {
    v.plan = { type: 'leave' };
    // a last word on the way out
    if (v.mood < 35) think(zoo, v, v.face === 'angry' ? 'angry' : 'sad', undefined, 4);
    else if (v.mood >= 70) { think(zoo, v, 'happy', undefined, 3); doing(v, 'wave', 2.5); }
    const r = goTo(L, v, [[ENTRANCE.x, ENTRANCE.y]]);
    v.route = r ?? [];
    return;
  }
  // needs first
  const want = wantOf(v);
  if (want) {
    const f = findItem(zoo, L, v, want.tags, used, want.tags.some((t) => t !== 'toilet' && t !== 'bench' && t !== 'fountain'));
    if (f) {
      const r = goTo(L, v, f.spots);
      if (r) {
        v.plan = { type: 'item', id: f.item.id, spot: 0 };
        v.route = r;
        v.stuck = 0;
        v.lack = '';
        return;
      }
    }
    v.lack = want.tags[0];
    v.stuck = Math.min(6, v.stuck + 1);
    if (want.why !== 'tired') v.happy = clamp(v.happy - 1.2);
  } else v.lack = '';
  // the party: stay with the leader (but needs come first)
  if (leader && !want) {
    const dist = Math.hypot(leader.x - v.x, leader.y - v.y);
    if (dist > 2.2) {
      const end = leader.route.length ? leader.route[leader.route.length - 1] : ([Math.floor(leader.x), Math.floor(leader.y)] as [number, number]);
      const near = nearestWalk(L, end[0], end[1]);
      const r = near ? goTo(L, v, [near]) : null;
      if (r) { v.plan = { type: 'wander' }; v.route = r; v.stuck = 0; return; }
    } else if (leader.busy > 0 && leader.plan.type === 'view') {
      v.plan = { type: 'view', ex: leader.plan.ex };
      v.route = [];
      return;
    } else if (leader.busy > 0 || leader.route.length) {
      v.busy = 1 + rand(zoo);
      return;
    }
  }
  // rain: a guest who is not in a hurry looks for a roof (a cafe, a shop, a hall) and waits there for it to ease (once a day); with none, the guest is a bit sadder
  if (isRainy(zoo) && v.dry !== zoo.day && !closing && rand(zoo) < RAIN_SHELTER_SHARE) {
    v.dry = zoo.day;
    const f = findItem(zoo, L, v, ROOFED, used);
    const r = f ? goTo(L, v, f.spots) : null;
    if (f && r) { v.plan = { type: 'item', id: f.item.id, spot: 0 }; v.route = r; v.stuck = 0; return; }
    v.happy = clamp(v.happy - 3);
  }
  // a show in the arena: whoever is free goes to watch
  if (showOn(zoo) && !v.seen.includes(`show${showOn(zoo)!.n}`) && (shows.get(zoo)?.run?.bus.has(v.id) || rand(zoo) < 0.7)) {
    v.seen.push(`show${showOn(zoo)!.n}`);
    const f = findItem(zoo, L, v, ['show'], used);
    if (f) {
      const r = goTo(L, v, f.spots);
      if (r) { v.plan = { type: 'item', id: f.item.id, spot: 0 }; v.route = r; v.stuck = 0; return; }
    }
  }
  // spending money and having fun
  const roll = rand(zoo);
  if (roll < 0.22 && v.money > 5) {
    const f = findItem(zoo, L, v, ['souvenir'], used);
    if (f) {
      const r = goTo(L, v, f.spots);
      if (r) { v.plan = { type: 'item', id: f.item.id, spot: 0 }; v.route = r; return; }
    }
  } else if (roll < 0.4) {
    const night = phaseOf(zoo) === 'night';
    const f = findItem(zoo, L, v, night ? ['night', 'night', 'hall'] : v.look.kid ? ['playground', 'ride', 'hall'] : ['ride', 'hall', 'playground'], used);
    if (f) {
      const r = goTo(L, v, f.spots);
      if (r) { v.plan = { type: 'item', id: f.item.id, spot: 0 }; v.route = r; return; }
    }
  } else if (roll < 0.47 && v.money < 12 && !v.seen.includes('atm')) {
    const f = findItem(zoo, L, v, ['atm'], used, false);
    if (f) {
      const r = goTo(L, v, f.spots);
      if (r) { v.plan = { type: 'item', id: f.item.id, spot: 0 }; v.route = r; return; }
    }
  }
  // animals: the best enclosure not yet seen
  const an = analyse(zoo);
  const kept = (e: Exhibit): ZooAnimal[] => an.byEx.get(e.id) ?? [];
  const choices = L.exhibits.filter((e) => (L.views.get(e.id)?.length ?? 0) > 0 && kept(e).length > 0);
  const fresh = choices.filter((e) => !v.seen.includes(`ex${e.id}`));
  const pool = fresh.length ? fresh : v.seen.length >= choices.length && rand(zoo) < 0.3 ? choices : [];
  if (pool.length) {
    const nightNow = phaseOf(zoo) === 'night';
    const weights = pool.map((e) => 1 + kept(e).reduce((n, a) => n + (speciesOf(a.sp)?.appeal ?? 0) * (a.happy / 100), 0) + (e.kind !== 'open' ? 1.5 : 0) + (isPetCorner(e) && v.look.kid ? 3 : 0) + (nightNow && hasNightAnimals(an, e.id) ? 6 : 0));
    let r = rand(zoo) * weights.reduce((a, b) => a + b, 0);
    let ex = pool[0];
    for (let i = 0; i < pool.length; i++) {
      r -= weights[i];
      if (r <= 0) { ex = pool[i]; break; }
    }
    const spots = L.views.get(ex.id)!;
    // some spots at random, then the nearest way to any of them
    const some: Array<[number, number]> = [];
    for (let i = 0; i < Math.min(14, spots.length); i++) some.push(pickOf(zoo, spots));
    const r2 = goTo(L, v, some);
    if (r2) {
      v.plan = { type: 'view', ex: ex.id };
      v.route = r2;
      v.stuck = 0;
      return;
    }
    v.seen.push(`ex${ex.id}`);
    v.stuck = Math.min(6, v.stuck + 1);
  }
  // nothing to do: stroll a little, and go home when everything has been seen
  if (v.seen.length >= choices.length && v.stayed > v.stay * 0.55) {
    v.stay = Math.min(v.stay, v.stayed);
    return;
  }
  // (a guest with nothing to go to because no path leads to the animals is lost, and says so)
  if (!choices.length && L.exhibits.some((e) => kept(e).length > 0 && !(L.views.get(e.id)?.length))) { v.lack = 'view'; v.stuck = Math.min(6, v.stuck + 1); }
  const near = strollTile(L, v.x, v.y, () => rand(zoo), 6);
  if (near) {
    v.plan = { type: 'wander' };
    v.route = goTo(L, v, [near]) ?? [];
    v.busy = between(zoo, 1, 3);
    if (v.route.length) v.stuck = 0;
  } else {
    v.busy = 2;
    v.stuck = Math.min(6, v.stuck + 1);
  }
}

/** A shop assistant beside the counter serves the guests quicker. */
function serveMult(zoo: Zoo, item: { x: number; y: number }, tag: Item['tag']): number {
  if (zoo.strike) return 1;
  const help = zoo.staff.find((s) => s.kind === 'attendant' && Math.hypot(s.x - item.x, s.y - item.y) < 4);
  return help ? 0.7 * jobMult(help) * (goodShop(help, tag) ? 0.8 : 1) : 1;
}

/** A guest has finished at a thing: pay, and feel better. */
function useItem(zoo: Zoo, v: ZooVisitor, itemId: number, ev: Ev[]): void {
  const item = zoo.items.find((i) => i.id === itemId);
  const def = item && ITEM.get(item.kind);
  if (!item || !def) return;
  const helper = zoo.strike ? undefined : zoo.staff.find((s) => s.kind === 'attendant' && !s.off && Math.hypot(s.x - item.x, s.y - item.y) < 4);
  const attended = Boolean(helper);
  // batch 5: the zoo shop sells what the child priced (b5.ts), the zoo train takes the fee the child set
  if (def.id === SHOP_ID) {
    // (7a: what the shop takes goes into its till)
    const before7 = zoo.dollars;
    const sold = shopVisit(zoo, v, () => rand(zoo));
    if (sold && zoo.dollars > before7) { const got = zoo.dollars - before7; zoo.dollars = before7; payIn(zoo, String(item.id), got); }
    const w = sizeOf(def, item);
    if (sold) {
      ev.push({ type: 'money', x: item.x + w.w / 2, y: item.y + w.h / 2, n: sold.price });
      ev.push({ type: 'b5', k: 'sale', x: item.x + w.w / 2, y: item.y + w.h / 2, n: sold.price - sold.cost, kind: sold.kind });
      v.spent += sold.price;
      v.happy = clamp(v.happy + def.fx.happy! * (attended ? 1.25 : 1));
      v.fun = clamp(v.fun + 12);
      if (helper) giveXp(zoo, helper, 1);
      if (salesTotal(zoo) % 10 === 0) ev.push({ type: 'b5', k: 'milestone', what: 'sales' });
    } else {
      think(zoo, v, 'pricey');
      v.happy = clamp(v.happy + 1);
    }
    return;
  }
  const bst = boostFor(item);
  const fee = def.id === TRAIN_ID ? trainFee(zoo) : def.fee ? Math.round(def.fee * (attended ? 1.2 : 1) * feeBonus(def.tag) * bst.fee * weatherMult(zoo, item.kind)) : 0;
  if (fee > v.money) {
    think(zoo, v, 'broke');
    return;
  }
  if (fee) {
    if (def.id === TRAIN_ID) noteRide(zoo, fee);
    v.money -= fee;
    payIn(zoo, String(item.id), fee);
    zoo.stats.incomeToday += fee;
    zoo.stats.guestMoney += fee;
    ev.push({ type: 'money', x: item.x + sizeOf(def, item).w / 2, y: item.y + sizeOf(def, item).h / 2, n: fee });
  }
  const fx = def.fx;
  if (fx.hunger) v.hunger = clamp(v.hunger + fx.hunger);
  if (fx.thirst) v.thirst = clamp(v.thirst + fx.thirst);
  if (fx.bladder) v.bladder = clamp(v.bladder + fx.bladder);
  if (fx.energy) v.energy = clamp(v.energy + fx.energy);
  if (fx.happy) v.happy = clamp(v.happy + fx.happy * bst.happy * (helper ? 1 + 0.25 * effectMult(helper) * (goodShop(helper, def.tag) ? 2 : 1) : 1));
  if (def.tag === 'atm') {
    v.money += 40;
    v.seen.push('atm');
  }
  v.spent += fee;
  if (attended && fee) { zoo.stats.served++; if (helper) giveXp(zoo, helper, 1); }
  const liked = likeBonus(v, def.tag);
  if (liked) v.happy = clamp(v.happy + liked);
  if (def.tag === 'show') zoo.stats.showGuests++;
  // a treat in the hand for a while, and the fun of rides and shows
  if (fee && (def.tag === 'food' || def.tag === 'restaurant')) { v.carry = 'burger'; v.carryLeft = 14; }
  else if (fee && def.tag === 'snack') { v.carry = 'icecream'; v.carryLeft = 22; }
  else if (fee && def.tag === 'drink') { v.carry = 'cup'; v.carryLeft = 14; }
  if (def.tag === 'ride' || def.tag === 'show' || def.tag === 'hall' || def.tag === 'playground') {
    v.fun = clamp(v.fun + 30);
    feel(v, 'excited', 6);
    doing(v, 'cheer', 2.5);
  } else if (def.tag === 'souvenir') v.fun = clamp(v.fun + 12);
  else if (fx.happy) v.fun = clamp(v.fun + fx.happy * 1.5);
  if (fx.happy && fx.happy >= 6 && rand(zoo) < 0.4) think(zoo, v, 'happy');
  // litter from food and drink, unless a bin is close
  if (fee && (def.tag === 'food' || def.tag === 'drink' || def.tag === 'snack' || def.tag === 'restaurant')) {
    const bin = zoo.items.some((b) => ITEM.get(b.kind)?.tag === 'bin' && Math.hypot(b.x - v.x, b.y - v.y) < 5);
    if (!bin || rand(zoo) < 0.15) dropLitter(zoo, v);
  }
}

/** A piece of litter lands on the ground (a bin close by catches most of it, and there is room for only so many tiles of it: see b4-guests.ts). */
function dropLitter(zoo: Zoo, v: { x: number; y: number }): void {
  dropLitterB4(zoo, v);
}

/** What a guest feels about an enclosure after looking at it. */
function lookAt(zoo: Zoo, L: Layout, v: ZooVisitor, exId: number): void {
  const ex = L.exhibits[exId];
  v.seen.push(`ex${exId}`);
  if (!ex) return;
  const all = analyse(zoo).byEx.get(exId) ?? [];
  if (!all.length) return;
  let best: { sp: string; s: number } = { sp: all[0].sp, s: -1 };
  let total = 0;
  for (const a of all) {
    const sp = speciesOf(a.sp);
    if (!sp) continue;
    const s = sightOf(a, sp);
    total += s;
    if (s > best.s) best = { sp: a.sp, s };
  }
  const avgHappy = all.reduce((n, a) => n + a.happy, 0) / all.length;
  const guide = !zoo.strike && zoo.staff.some((s) => s.kind === 'guide' && !s.off && Math.hypot(s.x - v.x, s.y - v.y) < 7);
  // an aquarium, an aviary or a reptile house is a treat of its own
  let gain = (Math.min(10, (total / Math.max(1, Math.sqrt(all.length))) * 1.4 + Math.min(3, all.length * 0.4)) + (ex.kind !== 'open' ? 1.5 : 0)) * (guide ? 1.3 : 1);
  if (guide) {
    // the guide tells a fact: the guest learns something and has more fun
    zoo.stats.guided++;
    v.fun = clamp(v.fun + 8);
    if (rand(zoo) < 0.35) think(zoo, v, 'wow', best.sp, 4);
  }
  const scary = all.some((a) => { const sp = speciesOf(a.sp); return sp && (sp.predator || sp.size >= 3); }) && ex.weakest < 3;
  const baby = all.find((a) => a.baby);
  const liked = all.find((a) => speciesOf(a.sp)?.group === v.fav);
  // by night the animals that live by night are the stars of the show
  if (phaseOf(zoo) === 'night' && hasNightAnimals(analyse(zoo), exId)) { gain += 2.5 + safariLevel(zoo) * 1.2; v.fun = clamp(v.fun + 10 + safariLevel(zoo) * 4); }
  v.fun = clamp(v.fun + Math.max(0, gain) * 3);
  // (a ranger close by, or a zoo that is safe, calms the fear a little)
  const safe = scary && (rangerNear(zoo, v.x, v.y) || safetyNow(zoo, L) >= 75);
  if (scary && safe) { gain -= 1.5; }
  else if (scary) { gain -= 4; feel(v, 'scared', 5); think(zoo, v, 'scared'); }
  else if (avgHappy < 40) { gain -= 3; v.fun = clamp(v.fun - 8); v.sadSeen = 40; think(zoo, v, 'sadanimals', best.sp); }
  else if (baby) {
    // a baby animal: cheers all round
    gain += 3;
    v.fun = clamp(v.fun + 15);
    feel(v, 'excited', 7);
    doing(v, 'cheer', 3.5);
    think(zoo, v, 'wow', baby.sp, 4);
  } else if (liked && rand(zoo) < 0.8) {
    gain += 2;
    v.fun = clamp(v.fun + 8);
    feel(v, 'love', 6);
    think(zoo, v, 'love', liked.sp, 4);
  } else if (best.s > 3.5 && rand(zoo) < 0.7) think(zoo, v, 'love', best.sp);
  v.happy = clamp(v.happy + gain);
}

function updateVisitor(zoo: Zoo, L: Layout, v: ZooVisitor, dt: number, gm: number, used: Map<number, number>, grid: Map<number, number>, ev: Ev[]): boolean {
  // still on the way from the road to the gate (arrivals.ts)
  if (v.come) { v.come = v.come > dt ? v.come - dt : undefined; return false; }
  v.stayed += gm;
  v.hunger = clamp(v.hunger + RATE.hunger * gm);
  v.thirst = clamp(v.thirst + RATE.thirst * gm);
  v.bladder = clamp(v.bladder + RATE.bladder * gm);
  v.energy = clamp(v.energy - RATE.energy * gm);
  v.fun = clamp(v.fun - RATE.fun * gm);
  // what has happened to a guest fades: a good moment is not enough for the whole day
  v.happy += (HAPPY_REST - v.happy) * Math.min(1, RATE.fade * gm);
  if (v.sadSeen > 0) v.sadSeen -= dt;
  if (v.carryLeft > 0 && v.carry !== 'balloon') {
    v.carryLeft -= dt;
    if (v.carryLeft <= 0) v.carry = null;
  }
  // the surroundings, twice a second
  v.envT -= dt;
  if (v.envT <= 0) {
    v.envT = 0.5;
    const e = envOf(zoo, v, grid);
    v.crowd = e.crowd;
    v.litterNear = e.litter;
    calmGuest(zoo, v);
  }
  // feelings: the mood follows the needs; a bubble when a need becomes pressing or the feeling changes
  const faceChanged = stepMood(v, dt);
  if (v.thoughtLeft > 0) {
    v.thoughtLeft -= dt;
    v.thoughtAge += dt;
    if (v.thoughtLeft <= 0) v.thought = undefined;
  }
  if (v.thoughtCool > 0) v.thoughtCool -= dt;
  if (v.thoughtLeft <= 0 && v.plan.type !== 'leave') {
    const need = topNeed(v);
    if (need) {
      if ((need !== v.lastNeed || v.thoughtCool <= 0) && think(zoo, v, THOUGHT_OF[need])) {
        v.lastNeed = need;
        v.thoughtCool = 28;
      }
    } else {
      v.lastNeed = '';
      if (faceChanged && v.thoughtCool <= 0 && (v.face === 'happy' || v.face === 'sad' || v.face === 'angry') && think(zoo, v, v.face, undefined, 2.5)) v.thoughtCool = 20;
    }
  }
  // litter underfoot is not nice
  const here = key(Math.floor(v.x), Math.floor(v.y));
  if (zoo.litter[here]) v.happy = clamp(v.happy - 0.05 * gm);
  if (v.busy > 0) {
    v.busy -= dt;
    if (v.busy <= 0) {
      if (v.plan.type === 'item' && v.using) {
        useItem(zoo, v, v.plan.id, ev);
        v.using = false;
        v.plan = { type: 'wander' };
      } else if (v.plan.type === 'view') v.plan = { type: 'wander' };
    }
    return false;
  }
  if (!v.route.length && !onPath(L, v.x, v.y, 1)) v.route = stepBack(L, v.x, v.y);
  if (v.route.length) {
    const [tx, ty] = v.route[0];
    const dx = tx + 0.5 - v.x;
    const dy = ty + 0.5 - v.y;
    const d = Math.hypot(dx, dy);
    const step = (v.look.kid ? (v.mood >= 62 && v.plan.type !== 'item' && v.role === 'child' ? 1.8 : 1.55) : v.role === 'elder' ? 1.0 : 1.3) * dt;
    if (dx !== 0) v.dir = dx > 0 || dy > 0 ? 1 : -1;
    if (d <= step) {
      v.x = tx + 0.5;
      v.y = ty + 0.5;
      v.route.shift();
      // unhappy guests drop their litter more readily
      if (rand(zoo) < (v.mood < 40 ? 0.04 : 0.012) * (guardNear(zoo, v.x, v.y) ? 0.4 : 1) * (binNear(zoo, v.x, v.y) ? 0.35 : 1) * crowdLitter(zoo.visitors.length)) {
        dropLitter(zoo, v);
        if (v.mood < 40) doing(v, 'throw', 0.9);
      }
    } else {
      v.x += (dx / d) * step;
      v.y += (dy / d) * step;
    }
    return false;
  }
  // arrived (or nothing to do)
  const p = v.plan;
  if (p.type === 'leave') {
    const out = Math.hypot(v.x - (ENTRANCE.x + 0.5), v.y - (ENTRANCE.y + 0.5)) < 1.6 || v.stayed > 1e8;
    if (out) ev.push({ type: 'leave', x: v.x, y: v.y, mood: Math.round(v.mood), face: v.face, need: topNeed(v), name: v.name });
    else {
      // not at the gate and no way left: look for the way again; a guest who is cut off from the gate waits, lost, and then goes by the back lane
      const r = goTo(L, v, [[ENTRANCE.x, ENTRANCE.y]]);
      if (r?.length) { v.route = r; v.stuck = 0; } else {
        v.stuck = Math.min(6, v.stuck + 1);
        v.busy = 2;
        if (v.stuck >= 6) v.stayed = 1e9;
      }
    }
    return out;
  }
  if (p.type === 'item') {
    const item = zoo.items.find((i) => i.id === p.id);
    const def = item && ITEM.get(item.kind);
    if (!def) { v.plan = { type: 'wander' }; return false; }
    // a place may be full: queue, and give up after a while
    let others = 0;
    for (const o of zoo.visitors) if (o.id !== v.id && o.using && o.plan.type === 'item' && o.plan.id === p.id) others++;
    if (others >= def.spots + boostFor(item!).spots) {
      v.waitFor = def.tag;
      v.wait += 1;
      v.busy = 1;
      if (v.wait > 24) {
        v.plan = { type: 'wander' };
        v.wait = 0;
        v.waitFor = '';
        v.busy = 0;
        v.happy = clamp(v.happy - 6);
        feel(v, 'angry', 4);
        think(zoo, v, 'queue', undefined, 3.5, true);
      }
      return false;
    }
    if (v.wait > 6) v.happy = clamp(v.happy - Math.min(8, v.wait * 0.4));
    v.wait = 0;
    v.waitFor = '';
    v.using = true;
    const shw = def.tag === 'show' ? showOn(zoo) : null;
    v.busy = shw ? Math.max(5, shw.left * 0.625) + between(zoo, 0, 3) : def.time * boostFor(item!).time * between(zoo, 0.8, 1.2) * serveMult(zoo, item!, def.tag);
    if (!shw && ROOFED.includes(def.tag) && isRainy(zoo)) v.busy *= RAIN_STAY; // waiting for the rain to ease
    return false;
  }
  if (p.type === 'view') {
    v.busy = between(zoo, 5, 12);
    lookAt(zoo, L, v, p.ex);
    v.busy += tryPet(zoo, L, v, p.ex);
    tripLook(zoo, v, p.ex, analyse(zoo), () => rand(zoo), ev as FbEv[]);
    return false;
  }
  decide(zoo, L, v, used);
  return false;
}

// ----- animals -----

/** A tile next to (or under) one of the things, picked at random. */
function nearItem(zoo: Zoo, list: Array<{ kind: string; x: number; y: number }>): [number, number] {
  const it = list[Math.floor(rand(zoo) * list.length) % list.length];
  const def = ITEM.get(it.kind);
  return [Math.floor(it.x + (def?.w ?? 1) * rand(zoo)), Math.floor(it.y + (def?.h ?? 1) * rand(zoo) + (rand(zoo) < 0.5 ? 1 : 0))];
}

function updateAnimal(zoo: Zoo, L: Layout, a: ZooAnimal, ex: Exhibit | undefined, dt: number, gm: number, needs: Needs | undefined, ev: Ev[]): void {
  const sp = speciesOf(a.sp);
  if (!sp) return;
  a.food = clamp(a.food - 0.046 * gm * (0.7 + sp.size * 0.15) * (a.baby ? 0.7 : 1));
  a.dirt = clamp(a.dirt + 0.05 * gm * (0.5 + sp.size * 0.2));
  // the weather of the day: a few points either way (a warm-home animal dislikes cold and wet, a cold-home animal loves snow)
  const comfort = needs ? comfortOf(zoo, sp, needs.shelter, needs.shade) : null;
  const target = needs ? Math.max(0, Math.min(100, targetHappy(a, needs) + (comfort?.shift ?? 0) + toyJoy(sp, ex) + dietBonus(zoo, a.id) + happyDelta(zoo, a, ex))) : 35;
  a.happy += (target - a.happy) * Math.min(1, 0.008 * gm);
  // health: slowly worse when starving or miserable, slowly better otherwise (animals never die)
  const bad = a.food < 12 || a.happy < 18 || a.dirt > 92;
  a.health = clamp(a.health + (bad ? -0.03 : a.happy > 45 ? 0.025 : 0) * gm + (L.clinic && a.health < 90 && !bad ? 0.04 * gm : 0), 10, 100);
  // sickness: now and then for any animal, much more for one that is neglected (hungry, filthy, miserable); a vet makes it well again
  const neglect = a.food < 25 || a.dirt > 70 || a.happy < 30;
  if (!a.ill && a.health >= 60 && rand(zoo) < (neglect ? 0.0004 : 0.000004) * gm) {
    a.ill = true;
    a.health = Math.min(a.health, 40);
    zoo.stats.sickened++;
    ev.push({ type: 'sick', sp: a.sp, id: a.id });
  }
  if (a.ill && a.health >= 70) delete a.ill;
  // asleep (day animals in the dead of night, night animals in the bright day): they stay where they are
  if (isAsleep(a.sp, zoo.minute)) {
    a.wait = Math.max(a.wait, 1);
    return;
  }
  // walking about inside the enclosure
  if (a.wait > 0) {
    a.wait -= dt;
    return;
  }
  const dx = a.tx - a.x;
  const dy = a.ty - a.y;
  const d = Math.hypot(dx, dy);
  const stage = stageOf(a);
  const speed = (0.45 + 0.1 * (5 - sp.size)) * dt * STAGE_SPEED[stage];
  if (d < speed + 0.02) {
    a.x = a.tx;
    a.y = a.ty;
    a.wait = between(zoo, 1.5, 7) * (stage === 'elderly' ? 1.8 : 1);
    if (ex && ex.tiles.length) {
      // on a day that it does not like, an animal with a shelter spends its time near it
      const roof = comfort?.seeksShelter ? ex.items.filter((i) => ITEM.get(i.kind)?.tag === 'shelter') : [];
      for (let tries = 0; tries < 10; tries++) {
        const [tx, ty] = roof.length && tries < 6 ? nearItem(zoo, roof) : pickOf(zoo, ex.tiles);
        if (L.cover[idx(L, tx, ty)] < 0 && canStandOn(sp, zoo.ground[key(tx, ty)] ?? 'grass')) {
          a.tx = tx + 0.2 + rand(zoo) * 0.6;
          a.ty = ty + 0.2 + rand(zoo) * 0.6;
          break;
        }
      }
    }
  } else {
    a.x += (dx / d) * speed;
    a.y += (dy / d) * speed;
    if (dx !== 0) a.dir = dx + dy > 0 ? 1 : -1;
  }
}

// ----- staff -----

/** A shop, stall or place to eat close to a tile. */
const nearShop = (zoo: Zoo, x: number, y: number): boolean => zoo.items.some((i) => { const t = ITEM.get(i.kind)?.tag; return (t === 'food' || t === 'snack' || t === 'drink' || t === 'restaurant' || t === 'souvenir') && Math.hypot(i.x - x, i.y - y) < 6; });
/** What a worker is best at goes quicker. */
function specTime(zoo: Zoo, L: Layout, s: ZooStaff): number {
  const j = s.job;
  if (!j || !s.spec?.length) return 1;
  if ((j.type === 'feed' || j.type === 'heal') && j.ex !== undefined && L.exhibits[j.ex]) {
    const all = animalsIn(zoo, L, L.exhibits[j.ex]).filter((a) => j.type === 'feed' || a.health < 70);
    return 1 - (1 - SPEC_TIME) * goodShare(s, all.map((a) => a.sp));
  }
  if (j.type === 'litter' && j.key) {
    if (hasSpec(s, 'busy') && zoo.visitors.length >= GUESTS_PER_CLEANER) return SPEC_TIME;
    if (hasSpec(s, 'shops') && nearShop(zoo, ...unkey(j.key))) return SPEC_TIME;
  }
  return 1;
}

function gateFor(L: Layout, ex: Exhibit, s: ZooStaff): Array<[number, number]> {
  void L;
  void s;
  return ex.open;
}

function updateStaff(zoo: Zoo, L: Layout, s: ZooStaff, dt: number, an: Analysis, claimed: Set<string>, ev: Ev[]): void {
  if (zoo.strike) return;
  // at training: away for a couple of days, and back a level up (b4-staff.ts)
  if (awayAtTraining(s)) {
    if (!s.off) { s.off = true; s.route = []; s.job = null; s.busy = 0; delete s.talk; }
    return;
  }
  // shifts: the staff who look after the guests go home when the zoo is shut (keepers and vets always work, the animals are always looked after)
  if (!onShift(zoo, s.kind)) {
    if (!s.off) { s.off = true; s.route = []; s.job = null; s.busy = 0; delete s.talk; }
    return;
  }
  if (s.off) { s.off = false; s.x = ENTRANCE.x + 0.5; s.y = ENTRANCE.y + 0.5; s.idle = 0; }
  if (s.busy > 0) {
    s.busy -= dt;
    if (s.busy <= 0 && s.job) finishJob(zoo, L, s, an, ev);
    return;
  }
  if (!s.route.length && !onPath(L, s.x, s.y, 2)) s.route = stepBack(L, s.x, s.y);
  if (s.route.length) {
    const [tx, ty] = s.route[0];
    const dx = tx + 0.5 - s.x;
    const dy = ty + 0.5 - s.y;
    const d = Math.hypot(dx, dy);
    const step = 1.5 * dt * speedMult(s) * walkMult(s);
    if (dx !== 0) s.dir = dx + dy > 0 ? 1 : -1;
    if (d <= step) {
      s.x = tx + 0.5;
      s.y = ty + 0.5;
      s.route.shift();
    } else {
      s.x += (dx / d) * step;
      s.y += (dy / d) * step;
    }
    return;
  }
  if (s.job && s.job.type !== 'wander' && s.job.type !== 'mind') {
    // arrived: start the work
    s.busy = ((s.job.type === 'litter' ? 1.6 : s.job.type === 'heal' ? 6 / healMult(zoo) : 5)) * workMult(s) * jobMult(s) * specTime(zoo, L, s);
    return;
  }
  s.job = null;
  s.idle += dt;
  const at: [number, number] = [Math.floor(s.x), Math.floor(s.y)];
  const set = (job: NonNullable<ZooStaff['job']>, goals: Array<[number, number]>): boolean => {
    const r = route(L, at[0], at[1], goals, 2, 300);
    if (!r) return false;
    s.job = job;
    s.route = r;
    s.idle = 0;
    return true;
  };
  if (s.kind === 'keeper') {
    let best: { ex: Exhibit; need: number } | null = null;
    for (const ex of L.exhibits) {
      if (!ex.open.length || claimed.has(`f${ex.id}`)) continue;
      const all = animalsIn(zoo, L, ex);
      if (!all.length) continue;
      const need = all.reduce((n, a) => n + (a.food < 62 ? (100 - a.food) / 100 : 0) + (a.dirt > 30 ? a.dirt / 100 : 0), 0) + (troughLow(zoo, ex) ? 0.5 : 0);
      // (a keeper goes to the animals they are best with first, unless others need it far more)
      const want = need * (1 + 0.6 * goodShare(s, all.map((a) => a.sp)));
      if (need > 0.35 && (!best || want > best.need)) best = { ex, need: want };
    }
    if (best && set({ type: 'feed', ex: best.ex.id }, gateFor(L, best.ex, s))) claimed.add(`f${best.ex.id}`);
  } else if (s.kind === 'vet') {
    // (the animals this vet is best with first)
    const sick = zoo.animals.filter((a) => a.health < 70).sort((a, b) => Number(goodWith(s, b.sp)) - Number(goodWith(s, a.sp)));
    for (const a of sick) {
      const exId = an.exOf.get(a.id);
      if (exId === undefined || a.health >= 70 || claimed.has(`h${exId}`)) continue;
      const ex = L.exhibits[exId];
      if (ex.open.length && set({ type: 'heal', ex: exId }, ex.open)) { claimed.add(`h${exId}`); break; }
    }
  } else if (s.kind === 'cleaner') {
    const keys = Object.keys(zoo.litter).filter((k) => !claimed.has(`l${k}`));
    // (one who is best at the shops goes to the litter near them first)
    const far = (k: string): number => { const [x, y] = unkey(k); return Math.hypot(x - at[0], y - at[1]) - (hasSpec(s, 'shops') && nearShop(zoo, x, y) ? 8 : 0); };
    keys.sort((a, b) => far(a) - far(b));
    for (const k of keys.slice(0, 3)) {
      const [x, y] = unkey(k);
      if (set({ type: 'litter', key: k }, [[x, y]])) { claimed.add(`l${k}`); break; }
    }
  }
  if (!s.job && s.idle > 2.5 * restMult(s)) {
    // stroll about: guides and entertainers go where the guests are, the others wander the paths
    let goal: [number, number] | null = null;
    if (s.kind === 'entertainer' && zoo.visitors.length) {
      const v = pickOf(zoo, zoo.visitors);
      goal = nearestWalk(L, Math.floor(v.x), Math.floor(v.y));
    } else if (s.kind === 'ranger') goal = patrolGoal(zoo, L, s);
    else if ((s.kind === 'guide' || isCrew(s.kind)) && zoo.visitors.length) goal = crewGoal(zoo, L, s, () => rand(zoo)); else if (s.kind === 'attendant') {
      const shops = zoo.items.filter((i) => { const t = ITEM.get(i.kind)?.tag; return t === 'food' || t === 'snack' || t === 'drink' || t === 'souvenir'; });
      if (shops.length) { const sh = pickOf(zoo, shops); goal = nearestWalk(L, sh.x, sh.y + 1); }
    }
    goal ??= strollTile(L, s.x, s.y, () => rand(zoo), 7);
    if (goal && set({ type: 'wander' }, [goal])) s.idle = s.kind === 'ranger' ? -1 : -between(zoo, 0, 4) * restMult(s);
  }
}

function finishJob(zoo: Zoo, L: Layout, s: ZooStaff, an: Analysis, ev: Ev[]): void {
  const job = s.job!;
  s.job = null;
  if (job.type === 'feed' && job.ex !== undefined) {
    const ex = L.exhibits[job.ex];
    if (!ex) return;
    const fed = animalsIn(zoo, L, ex);
    for (const a of fed) {
      if (a.food < 99) zoo.stats.animalsFed++;
      a.food = 100;
      a.dirt = 0;
      a.happy = clamp(a.happy + Math.max(0, careBonus(s) + skillOf(s) * 1.5) + (goodWith(s, a.sp) ? SPEC_HAPPY : 0));
    }
    refillTroughs(zoo, L, ex);
    giveXp(zoo, s, 1 + Math.min(3, fed.length * 0.5));
  } else if (job.type === 'heal' && job.ex !== undefined) {
    const ex = L.exhibits[job.ex];
    if (!ex) return;
    for (const a of animalsIn(zoo, L, ex)) if (a.health < 70) { a.health = 100; delete a.ill; a.happy = clamp(a.happy + 10 + careBonus(s) + skillOf(s) * 3 + (goodWith(s, a.sp) ? SPEC_HAPPY * 2 : 0)); zoo.stats.healed++; ev.push({ type: 'heal', sp: a.sp }); giveXp(zoo, s, 3); }
  } else if (job.type === 'litter' && job.key) {
    delete zoo.litter[job.key];
    zoo.stats.litterPicked++;
    giveXp(zoo, s, 1);
    // a cleaner of level 3 and up sweeps the tiles around as well
    const rad = sweepRadius(s) + (hasSpec(s, 'sweep') ? 1 : 0) + (skillOf(s) >= 2 ? 1 : 0);
    if (rad) {
      const [jx, jy] = unkey(job.key);
      for (const k of Object.keys(zoo.litter)) {
        const [lx, ly] = unkey(k);
        if (Math.abs(lx - jx) <= rad && Math.abs(ly - jy) <= rad) { delete zoo.litter[k]; zoo.stats.litterPicked++; giveXp(zoo, s, 0.5); }
      }
    }
  }
  void an;
}

/** Feed and clean every animal of an enclosure by hand (the child taps "feed"). */
export function feedEnclosure(zoo: Zoo, exId: number): number {
  const L = layoutOf(zoo);
  const ex = L.exhibits[exId];
  if (!ex) return 0;
  let n = 0;
  for (const a of animalsIn(zoo, L, ex)) {
    a.food = 100;
    a.dirt = Math.max(0, a.dirt - 60);
    n++;
  }
  zoo.stats.animalsFed += n;
  zoo.stats.treated += n;
  return n;
}

/** Calls the vet by hand: heals the sick animals of an enclosure (costs a little). */
export const HEAL_COST = 25;
export function healEnclosure(zoo: Zoo, exId: number): { healed: number; cost: number } {
  const L = layoutOf(zoo);
  const ex = L.exhibits[exId];
  if (!ex) return { healed: 0, cost: 0 };
  const sick = animalsIn(zoo, L, ex).filter((a) => a.health < 70);
  const cost = Math.min(zoo.dollars, sick.length * HEAL_COST);
  if (!sick.length || zoo.dollars < HEAL_COST) return { healed: 0, cost: 0 };
  const can = Math.min(sick.length, Math.floor(zoo.dollars / HEAL_COST));
  for (const a of sick.slice(0, can)) { a.health = 100; delete a.ill; a.happy = clamp(a.happy + 8); zoo.stats.healed++; }
  zoo.dollars -= can * HEAL_COST;
  return { healed: can, cost: can * HEAL_COST || cost };
}

// ----- the day ends -----

function endOfDay(zoo: Zoo, L: Layout, an: Analysis, ev: Ev[]): void {
  const c = costsPerDay(zoo);
  // (7a: the tills pay the bills when the wallet cannot, so that a coin nobody collected never causes a strike)
  bankFor(zoo, c.total);
  // upkeep first (what cannot be paid is forgiven), then the wages: when the zoo cannot pay, the staff go on strike
  const upkeep = Math.min(zoo.dollars, c.animals + c.things);
  zoo.dollars -= upkeep;
  let paid = upkeep;
  if (zoo.staff.length) {
    if (zoo.dollars >= c.wages) {
      zoo.dollars -= c.wages;
      paid += c.wages;
      if (zoo.strike) { zoo.strike = false; ev.push({ type: 'back' }); }
    } else if (!zoo.strike) {
      zoo.strike = true;
      ev.push({ type: 'strike' });
    }
  }
  zoo.stats.costToday += paid;
  zoo.history.push({ day: zoo.day, guests: zoo.stats.guestsToday, income: zoo.stats.incomeToday, costs: zoo.stats.costToday, stars: zoo.stars });
  if (zoo.history.length > 14) zoo.history.shift();
  zoo.stats.bestDay = Math.max(zoo.stats.bestDay, zoo.stats.guestsToday);
  zoo.stats.bestIncome = Math.max(zoo.stats.bestIncome, zoo.stats.incomeToday);
  const sh = shows.get(zoo);
  if (sh) sh.run = null;
  ev.push({ type: 'day', day: zoo.day, guests: zoo.stats.guestsToday, income: zoo.stats.incomeToday, costs: zoo.stats.costToday });
  zoo.day++;
  zoo.stats.guestsToday = 0;
  zoo.stats.incomeToday = 0;
  zoo.stats.costToday = 0;
  // whoever is at training is a day closer to being back
  trainingDay(zoo);
  // the animals grow older, and ready pairs have a baby (breeding.ts)
  for (const a of zoo.animals) {
    const was = stageOf(a);
    a.age++;
    if (a.baby && a.age >= 3) a.baby = false;
    const now = stageOf(a);
    if (now !== was && (now === 'elderly' || a.name)) ev.push({ type: 'stage', id: a.id, sp: a.sp, stage: now });
  }
  const born = breedDay(zoo, L, an, ev);
  if (born.length) {
    zoo.animals.push(...born);
    zoo.stats.babies += born.length;
    zoo.rev++;
  }
  zoo.news.unshift(`day:${zoo.day - 1}`);
  zoo.news.length = Math.min(zoo.news.length, 10);
}

// ----- shows -----

interface ShowRun { n: number; left: number; guests0: number; dollars0: number; bus: Set<number> }
interface ShowState { run: ShowRun | null; lastSlot: number; n: number }
const shows = new WeakMap<Zoo, ShowState>();

/** The show that is on now (its number, and how many game minutes are left), or null. */
export function showOn(zoo: Zoo): { n: number; left: number } | null {
  const run = shows.get(zoo)?.run;
  return run ? { n: run.n, left: run.left } : null;
}

/** The next show today (game minute), or tomorrow's first (a minute of the next day, +1440); null without an arena. */
export function nextShow(zoo: Zoo): number | null {
  if (!zoo.items.some((i) => i.kind === 'show-arena')) return null;
  return SHOW_TIMES.find((t) => t > zoo.minute) ?? SHOW_TIMES[0] + 1440;
}

/** Lets a party in (as many as there is room for, and as can pay). Those who came through are added to `inn`, for the vehicle they came with. */
function admit(zoo: Zoo, an: Analysis, members: ZooVisitor[], ev: Ev[], bus?: Set<number>, inn: ZooVisitor[] = []): number {
  let k = 0;
  let n = 0;
  for (const v of members) {
    if (zoo.visitors.length >= an.facts.capacity) break;
    // the day ticket, or the night ticket (a night out is worth more to a guest)
    const fee = ticketOf(zoo);
    const worth = an.worth * (phaseOf(zoo) === 'night' ? 1.3 * safariWorth(zoo) : 1);
    if (v.money < fee * 1.2) continue;
    v.money -= fee;
    v.happy += Math.max(-14, Math.min(8, (worth - fee) * 0.6)) + (currentHoliday() ? 4 : 0);
    if (fee > worth * 1.25) {
      v.priceGap = fee - worth;
      think(zoo, v, 'pricey', undefined, 3.5, true);
    }
    v.busy = k++ * 0.9;
    payIn(zoo, GATE, fee);
    zoo.stats.incomeToday += fee;
    zoo.stats.guestMoney += fee;
    zoo.stats.guestsToday++;
    zoo.stats.guestsTotal++;
    if (fee > 0) ev.push({ type: 'money', x: ENTRANCE.x + 0.5, y: ENTRANCE.y + 0.5, n: fee });
    zoo.visitors.push(v);
    inn.push(v);
    bus?.add(v.id);
    n++;
  }
  zoo.stats.peakGuests = Math.max(zoo.stats.peakGuests, zoo.visitors.length);
  return n;
}

function stepShow(zoo: Zoo, L: Layout, an: Analysis, gm: number, ev: Ev[]): void {
  const st = shows.get(zoo) ?? { run: null, lastSlot: -1, n: 0 };
  shows.set(zoo, st);
  const arena = zoo.items.find((i) => i.kind === 'show-arena');
  const at = arena ? { x: arena.x + 1.5, y: arena.y + 1.5 } : { x: 0, y: 0 };
  if (st.run) {
    st.run.left -= gm;
    if (st.run.left <= 0 || !arena) {
      const r = st.run;
      st.run = null;
      ev.push({ type: 'show', phase: 'end', x: at.x, y: at.y, cast: an.cast.length, guests: Math.max(0, zoo.stats.showGuests - r.guests0), dollars: Math.max(0, zoo.stats.guestMoney - r.dollars0) });
    }
    return;
  }
  if (!arena || !an.cast.length || phaseOf(zoo) !== 'day') return;
  for (let i = 0; i < SHOW_TIMES.length; i++) {
    const t = SHOW_TIMES[i];
    const slot = zoo.day * 10 + i;
    if (zoo.minute < t || zoo.minute >= t + SHOW_LENGTH * 0.5 || st.lastSlot === slot) continue;
    st.lastSlot = slot;
    st.n++;
    zoo.stats.shows++;
    const run: ShowRun = { n: st.n, left: SHOW_LENGTH - (zoo.minute - t), guests0: zoo.stats.showGuests, dollars0: zoo.stats.guestMoney, bus: new Set() };
    st.run = run;
    // a bus of extra guests comes for the show (the better the cast, the bigger the bus)
    const want = Math.min(14, 2 + 3 * Math.min(4, an.cast.length));
    let got = 0;
    const inn: ZooVisitor[] = [];
    for (let tries = 0; tries < 6 && got < want; tries++) got += admit(zoo, an, newParty(zoo), ev, run.bus, inn);
    comeBy(zoo, inn, inn.length >= 5 ? 'coach' : 'minibus');
    // and the guests who are in the zoo and free look up
    for (const v of zoo.visitors) {
      if (v.plan.type === 'leave' || (v.plan.type === 'item' && v.using) || run.bus.has(v.id)) continue;
      if (v.seen.includes(`show${run.n}`) || rand(zoo) > 0.65) continue;
      v.seen.push(`show${run.n}`);
      const f = findItem(zoo, L, v, ['show'], usage(zoo));
      const r = f ? goTo(L, v, f.spots) : null;
      if (f && r) { v.plan = { type: 'item', id: f.item.id, spot: 0 }; v.route = r; v.busy = 0; v.stuck = 0; }
    }
    ev.push({ type: 'show', phase: 'start', x: at.x, y: at.y, cast: an.cast.length, guests: 0, dollars: 0 });
    return;
  }
}

// ----- one step -----

const goalClock = new WeakMap<Zoo, number>();
const cheeredAt = new WeakMap<ZooVisitor, number>();

/** Lets `seconds` of real time pass in the zoo (the zoo is open on the screen). Returns what happened, for pop-ups. */
export function stepZoo(zoo: Zoo, seconds: number): Ev[] {
  const ev: Ev[] = [];
  let left = Math.max(0, seconds);
  while (left > 0) {
    const dt = Math.min(0.25, left);
    left -= dt;
    tick(zoo, dt, ev);
  }
  return ev;
}

function tick(zoo: Zoo, dt: number, ev: Ev[]): void {
  const gm = dt * GM_PER_SEC;
  const L = layoutOf(zoo);
  let an = analyse(zoo);
  const m = memo.get(zoo);
  if (m) m.age += dt;
  // the clock
  zoo.minute += gm;
  if (zoo.minute >= 1440) {
    zoo.minute -= 1440;
    endOfDay(zoo, L, an, ev);
    an = analyse(zoo, true);
    // a rescued animal may be offered on the new day (at most one a day)
    maybeOffer(zoo, () => rand(zoo), ev as FbEv[]);
  }
  // rating: it follows the facts slowly, so that stars do not flicker
  const rating = ratingOf(zoo, an.facts);
  zoo.score += (rating.score - zoo.score) * Math.min(1, dt * 0.5);
  const newStars = starsOf(zoo.score);
  if (newStars !== zoo.stars) {
    zoo.stars = newStars;
    if (newStars > zoo.bestStars) {
      zoo.bestStars = newStars;
      ev.push({ type: 'star', stars: newStars });
    }
  }
  // guests arrive
  const phase = phaseOf(zoo);
  if (phase !== 'closed' && an.perDay > 0) {
    const w = nightWindow(zoo);
    const base = phase === 'night' && w ? (an.perDay * NIGHT_SHARE * safariShare(zoo)) / (w[1] - w[0]) : an.perDay / DAY_HOURS;
    const rate = base * holidayMult();
    arrive.set(zoo, (arrive.get(zoo) ?? 0) + rate * gm);
    while ((arrive.get(zoo) ?? 0) >= 1) {
      // a whole party comes through the gate (every member counts as a guest, so the numbers per day do not change)
      const members = newParty(zoo);
      const kind = members[0].kind;
      // a zoo that is known (two stars) is visited by tours too: a coach full of guests, who then are the guests of the next while
      if (kind !== 'school' && zoo.stars >= 2 && an.facts.capacity - zoo.visitors.length >= 14 && brand(zoo) < 0.05) for (let i = 0; i < 4 && members.length < 10; i++) members.push(...newParty(zoo, i % 2 ? 'couple' : 'tourist'));
      arrive.set(zoo, (arrive.get(zoo) ?? 0) - members.length);
      const inn: ZooVisitor[] = [];
      admit(zoo, an, members, ev, undefined, inn);
      comeBy(zoo, inn, vehicleFor(kind, inn.length, brand(zoo)));
    }
  }
  stepShow(zoo, L, an, gm, ev);
  stepTroughs(zoo, L, dt);
  stepB7a(zoo, L, an, dt, gm);
  // the gate, holidays, school trips, the conservation centre
  stepEvents(zoo, L, an, dt, () => rand(zoo), ev as FbEv[]);
  stepRescue(zoo, gm, ev as FbEv[]);
  // batch 5: the ward of the hospital and the guide's tour
  stepWard(zoo, gm, healMult(zoo), zoo.staff.some((s) => s.kind === 'vet' && !s.off && !zoo.strike), ev as B5Ev[]);
  stepTour(zoo, L, an.byEx, ev as B5Ev[]);
  // batch 4: what the guests ask for, animals resting after a pet, rangers on patrol, litter that all the guests mind
  stepRequests(zoo, L, dt, gm);
  stepPet(zoo, dt);
  stepPatrol(zoo, L, dt);
  litterMood(zoo, gm);
  if (phase !== 'closed') { const sf = safetyNow(zoo, L); if (sf !== 50) for (const v of zoo.visitors) v.happy = clamp(v.happy + (sf - 60) * 0.0012 * gm); }
  // the guests
  const used = usage(zoo);
  const grid = crowdGrid(zoo);
  const gone: number[] = [];
  for (const v of zoo.visitors) {
    if (updateVisitor(zoo, L, v, dt, gm, used, grid, ev)) gone.push(v.id);
  }
  if (gone.length) {
    for (const v of zoo.visitors) if (gone.includes(v.id)) zoo.mood += (leaveScore(v) - zoo.mood) * 0.09;
    zoo.visitors = zoo.visitors.filter((v) => !gone.includes(v.id));
  }
  // the animals
  for (const a of zoo.animals) {
    const exId = an.exOf.get(a.id);
    updateAnimal(zoo, L, a, exId === undefined ? undefined : L.exhibits[exId], dt, gm, an.needs.get(a.id), ev);
  }
  // the staff
  const claimed = new Set<string>();
  for (const s of zoo.staff) if (s.job) claimed.add(s.job.type === 'feed' ? `f${s.job.ex}` : s.job.type === 'heal' ? `h${s.job.ex}` : s.job.type === 'litter' ? `l${s.job.key}` : '');
  for (const s of zoo.staff) updateStaff(zoo, L, s, dt, an, claimed, ev);
  // the crew (guide, guard, photographer, mascot) and what the guests say
  stepCrew(zoo, an, dt, gm, ev as FbEv[], { rnd: () => rand(zoo), think: (v, t, about, secs, force) => think(zoo, v, t, about, secs, force) });
  stepTalk(zoo, dt, talkCtx(zoo, an));
  // cheerful staff lift the mood of the guests near them: the entertainer cheers guests up (and makes the waiting shorter), the guide is felt when they look at animals
  const now = zoo.day * 1440 + zoo.minute;
  for (const s of zoo.staff) {
    if (zoo.strike || s.off || s.kind !== 'entertainer') continue;
    for (const v of zoo.visitors) {
      if (Math.hypot(v.x - s.x, v.y - s.y) >= 4.5) continue;
      v.happy = clamp(v.happy + 0.16 * gm * guestMult(s, v));
      v.fun = clamp(v.fun + 0.3 * gm * guestMult(s, v));
      if (v.wait > 0) v.wait = Math.max(0, v.wait - dt * 1.2);
      if (now - (cheeredAt.get(v) ?? -1e9) > 45) {
        cheeredAt.set(v, now);
        zoo.stats.cheered++;
        giveXp(zoo, s, 0.3);
        if (v.role === 'child' || rand(zoo) < 0.4) { doing(v, 'cheer', 2.5); if (v.mood > 40) feel(v, 'happy', 3); }
      }
    }
  }
  // goals
  const gc = (goalClock.get(zoo) ?? 0) + dt;
  goalClock.set(zoo, gc);
  if (gc > 3) {
    goalClock.set(zoo, 0);
    for (const m of checkMissions(zoo, an)) ev.push({ type: 'mission', id: m.id, dollars: m.dollars });
    for (const g of checkGoals(zoo, an)) ev.push({ type: 'goal', id: g.id, dollars: g.dollars });
  }
  // what batch 4 has to tell the screen
  const out = b4rt(zoo).out;
  if (out.length) ev.push(...out.splice(0, out.length));
}

const arrive = new WeakMap<Zoo, number>();

/** What the guests need to know to say the right thing (see talk.ts). */
export function talkCtx(zoo: Zoo, an: Analysis): TalkCtx {
  const near = (v: ZooVisitor, what: 'guard' | 'mascot'): boolean => zoo.staff.some((s) => s.kind === (what === 'guard' ? 'security' : 'mascot') && !s.off && !zoo.strike && Math.hypot(s.x - v.x, s.y - v.y) < 6);
  return {
    rnd: () => rand(zoo),
    holiday: currentHoliday(),
    night: phaseOf(zoo) === 'night',
    trip: (v) => isTripGuest(zoo, v),
    near,
    species: (v) => {
      const list = v.plan.type === 'view' ? an.byEx.get(v.plan.ex) ?? [] : [];
      if (!list.length) return v.about ? { sp: v.about, baby: false, sad: false } : undefined;
      const a = list.find((x) => x.baby) ?? list[v.id % list.length];
      return { sp: a.sp, baby: a.baby, sad: a.happy < 40 };
    },
  };
}

// (The zoo's time is frozen while the child is away: nothing is made up for afterwards, see zoo-state.ts.)

/** For tests and the first look: lets a lot of time pass at once. */
export function fastForward(zoo: Zoo, seconds: number): Ev[] {
  const ev: Ev[] = [];
  for (let t = 0; t < seconds; t += 0.25) ev.push(...stepZoo(zoo, 0.25));
  return ev;
}

