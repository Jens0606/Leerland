// The life of the zoo: guests come, look, eat, use the toilet and go home; animals get hungry, dirty,
// happy or sad, and sometimes have babies; staff feed, clean, heal and cheer; the days go by and the
// bills are paid. Pure: `stepZoo(zoo, seconds)` changes the zoo and says what happened.
// Nothing is ever lost: animals do not die, dollars never go below zero, and the staff just stop
// working (a gentle strike) when the zoo cannot pay them.
import { ITEM, type Item } from './catalogue';
import { speciesOf } from './data';
import { costsPerDay, factsOf, guestsPerDay, ratingOf, starsOf, worthOf, type Facts } from './economy';
import { checkGoals } from './goals';
import { animalsIn, canStandOn, needsOf, sightOf, targetHappy, type Needs } from './habitat';
import { ENTRANCE, idx, key, layoutOf, nearestWalk, route, unkey, type Exhibit, type Layout } from './layout';
import type { Thought, VisitorLook, Zoo, ZooAnimal, ZooStaff, ZooVisitor } from './types';

/** Seconds a game day lasts while the zoo is open on the screen. */
export const DAY_SECONDS = 900;
/** Game minutes that pass in a second. */
export const GM_PER_SEC = 1440 / DAY_SECONDS;
export const OPEN_AT = 7 * 60;
export const SHUT_AT = 18 * 60;
export const DARK_AT = 19 * 60 + 30;
export const DAWN_AT = 6 * 60;

export type Ev =
  | { type: 'money'; x: number; y: number; n: number }
  | { type: 'baby'; sp: string; x: number; y: number }
  | { type: 'sick'; sp: string }
  | { type: 'day'; day: number; guests: number; income: number; costs: number }
  | { type: 'star'; stars: number }
  | { type: 'goal'; id: string; dollars: number }
  | { type: 'strike' }
  | { type: 'back' };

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
  for (const ex of L.exhibits) {
    const all = animalsIn(zoo, L, ex);
    for (const a of all) {
      const sp = speciesOf(a.sp);
      if (!sp) continue;
      exOf.set(a.id, ex.id);
      needs.set(a.id, needsOf(zoo, ex, sp, all));
    }
  }
  const facts = factsOf(zoo, L);
  const worth = worthOf(zoo, facts);
  const rating = ratingOf(zoo, facts);
  const next: Analysis = { facts, worth, perDay: guestsPerDay(zoo, facts, worth), score: rating.score, needs, exOf, age: 0, rev: zoo.rev };
  memo.set(zoo, next);
  return next;
}

// ----- guests -----

const SKIN = ['#f6d3b0', '#e8b98a', '#c68c5b', '#8d5a36', '#5e3a22'];
const HAIR = ['#2b1d12', '#5a3a1e', '#a8702e', '#d8b24e', '#c0392b', '#6e6e6e'];
const SHIRT = ['#e53935', '#1e88e5', '#43a047', '#fdd835', '#8e24aa', '#ff7043', '#00acc1', '#ec407a'];
const PANTS = ['#37474f', '#3949ab', '#6d4c41', '#455a64', '#7b1fa2', '#2e7d32'];

export function newLook(zoo: Zoo, kid: boolean): VisitorLook {
  return { skin: pickOf(zoo, SKIN), hair: pickOf(zoo, HAIR), shirt: pickOf(zoo, SHIRT), pants: pickOf(zoo, PANTS), kid, hat: (rand(zoo) < 0.3 ? (rand(zoo) < 0.5 ? 1 : 2) : 0) as 0 | 1 | 2 };
}

export function newVisitor(zoo: Zoo): ZooVisitor {
  const kid = rand(zoo) < 0.35;
  return {
    id: zoo.nextId++, look: newLook(zoo, kid), x: ENTRANCE.x + 0.5, y: ENTRANCE.y + 0.5, route: [], plan: { type: 'wander' }, busy: 0,
    hunger: between(zoo, 5, 40), thirst: between(zoo, 5, 40), bladder: between(zoo, 0, 30), energy: between(zoo, 65, 100), happy: 62,
    money: Math.round(kid ? between(zoo, 8, 30) : between(zoo, 25, 90)), stayed: 0, stay: between(zoo, 160, 320), seen: [], thoughtLeft: 0, dir: 1, stuck: 0,
  };
}

const think = (v: ZooVisitor, t: Thought, about?: string, secs = 3.5): void => {
  v.thought = t;
  v.thoughtLeft = secs;
  v.about = about;
};

/** Whether a guest wants something now, by priority. */
type Want = { tags: string[]; why: Thought } | null;
function wantOf(v: ZooVisitor): Want {
  if (v.bladder > 72) return { tags: ['toilet'], why: 'toilet' };
  if (v.thirst > 68) return { tags: ['drink', 'fountain', 'snack', 'restaurant'], why: 'thirsty' };
  if (v.hunger > 68) return { tags: ['food', 'snack', 'restaurant'], why: 'hungry' };
  if (v.energy < 28) return { tags: ['bench'], why: 'tired' };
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
    if (needFee && def.fee > v.money) return;
    if ((used.get(item.id) ?? 0) >= def.spots + 2) return;
    if (!L.access.get(i)?.length) return;
    cands.push({ item, def, d: Math.hypot(item.x - v.x, item.y - v.y) + rand(zoo) * 2, i });
  });
  cands.sort((a, b) => a.d - b.d);
  for (const c of cands.slice(0, 3)) {
    const spots = L.access.get(c.i)!;
    return { item: c.item, def: c.def, spots };
  }
  return null;
}

function goTo(L: Layout, v: { x: number; y: number }, goals: Array<[number, number]>, mask: 1 | 2 = 1): Array<[number, number]> | null {
  return route(L, Math.floor(v.x), Math.floor(v.y), goals, mask, 260);
}

function decide(zoo: Zoo, L: Layout, v: ZooVisitor, used: Map<number, number>): void {
  const closing = zoo.minute > SHUT_AT + 60 || zoo.minute < OPEN_AT - 60;
  if (v.plan.type === 'leave') return;
  if (closing || v.stayed > v.stay || v.happy < 10 || (v.money < 2 && v.stayed > v.stay * 0.4)) {
    v.plan = { type: 'leave' };
    const r = goTo(L, v, [[ENTRANCE.x, ENTRANCE.y]]);
    v.route = r ?? [];
    if (!r) v.stayed = 1e9; // cannot find the way: the guest simply goes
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
        return;
      }
    }
    if (v.thoughtLeft <= 0) think(v, want.why);
    if (want.why !== 'tired') v.happy = clamp(v.happy - 1.2);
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
    const f = findItem(zoo, L, v, v.look.kid ? ['playground', 'ride', 'show'] : ['ride', 'show', 'playground'], used);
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
  const choices = L.exhibits.filter((e) => (L.views.get(e.id)?.length ?? 0) > 0 && animalsIn(zoo, L, e).length > 0);
  const fresh = choices.filter((e) => !v.seen.includes(`ex${e.id}`));
  const pool = fresh.length ? fresh : v.seen.length >= choices.length && rand(zoo) < 0.3 ? choices : [];
  if (pool.length) {
    const weights = pool.map((e) => 1 + animalsIn(zoo, L, e).reduce((n, a) => n + (speciesOf(a.sp)?.appeal ?? 0) * (a.happy / 100), 0));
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
      return;
    }
    v.seen.push(`ex${ex.id}`);
  }
  // nothing to do: stroll a little, and go home when everything has been seen
  if (v.seen.length >= choices.length && v.stayed > v.stay * 0.55) {
    v.stay = Math.min(v.stay, v.stayed);
    return;
  }
  const near = nearestWalk(L, Math.floor(v.x + between(zoo, -6, 6)), Math.floor(v.y + between(zoo, -6, 6)));
  if (near && L.reach[idx(L, near[0], near[1])]) {
    v.plan = { type: 'wander' };
    v.route = goTo(L, v, [near]) ?? [];
    v.busy = between(zoo, 1, 3);
  } else v.busy = 2;
}

/** A guest has finished at a thing: pay, and feel better. */
function useItem(zoo: Zoo, v: ZooVisitor, itemId: number, ev: Ev[]): void {
  const item = zoo.items.find((i) => i.id === itemId);
  const def = item && ITEM.get(item.kind);
  if (!item || !def) return;
  const attended = zoo.staff.some((s) => s.kind === 'attendant' && Math.hypot(s.x - item.x, s.y - item.y) < 4);
  const fee = def.fee ? Math.round(def.fee * (attended ? 1.2 : 1)) : 0;
  if (fee > v.money) {
    think(v, 'broke');
    return;
  }
  if (fee) {
    v.money -= fee;
    zoo.dollars += fee;
    zoo.stats.incomeToday += fee;
    zoo.stats.guestMoney += fee;
    ev.push({ type: 'money', x: item.x + def.w / 2, y: item.y + def.h / 2, n: fee });
  }
  const fx = def.fx;
  if (fx.hunger) v.hunger = clamp(v.hunger + fx.hunger);
  if (fx.thirst) v.thirst = clamp(v.thirst + fx.thirst);
  if (fx.bladder) v.bladder = clamp(v.bladder + fx.bladder);
  if (fx.energy) v.energy = clamp(v.energy + fx.energy);
  if (fx.happy) v.happy = clamp(v.happy + fx.happy * (attended ? 1.25 : 1));
  if (def.tag === 'atm') {
    v.money += 40;
    v.seen.push('atm');
  }
  if (fx.happy && fx.happy >= 6 && rand(zoo) < 0.4) think(v, 'happy');
  // litter from food and drink, unless a bin is close
  if (fee && (def.tag === 'food' || def.tag === 'drink' || def.tag === 'snack' || def.tag === 'restaurant')) {
    const bin = zoo.items.some((b) => ITEM.get(b.kind)?.tag === 'bin' && Math.hypot(b.x - v.x, b.y - v.y) < 5);
    if (!bin || rand(zoo) < 0.15) dropLitter(zoo, v);
  }
}

function dropLitter(zoo: Zoo, v: { x: number; y: number }): void {
  const k = key(Math.floor(v.x), Math.floor(v.y));
  if (Object.keys(zoo.litter).length > 90) return;
  zoo.litter[k] = Math.min(3, (zoo.litter[k] ?? 0) + 1);
}

/** What a guest feels about an enclosure after looking at it. */
function lookAt(zoo: Zoo, L: Layout, v: ZooVisitor, exId: number): void {
  const ex = L.exhibits[exId];
  v.seen.push(`ex${exId}`);
  if (!ex) return;
  const all = animalsIn(zoo, L, ex);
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
  const guide = zoo.staff.some((s) => s.kind === 'guide' && Math.hypot(s.x - v.x, s.y - v.y) < 7);
  let gain = Math.min(10, (total / Math.max(1, Math.sqrt(all.length))) * 1.4 + Math.min(3, all.length * 0.4)) * (guide ? 1.3 : 1);
  const scary = all.some((a) => { const sp = speciesOf(a.sp); return sp && (sp.predator || sp.size >= 3); }) && ex.weakest < 3;
  if (scary) { gain -= 4; think(v, 'scared'); }
  else if (avgHappy < 40) { gain -= 3; think(v, 'bored'); }
  else if (best.s > 3.5 && rand(zoo) < 0.7) think(v, 'love', best.sp);
  v.happy = clamp(v.happy + gain);
}

function updateVisitor(zoo: Zoo, L: Layout, v: ZooVisitor, dt: number, gm: number, used: Map<number, number>, ev: Ev[]): boolean {
  v.stayed += gm;
  v.hunger = clamp(v.hunger + 0.3 * gm);
  v.thirst = clamp(v.thirst + 0.4 * gm);
  v.bladder = clamp(v.bladder + 0.3 * gm);
  v.energy = clamp(v.energy - 0.22 * gm);
  if (v.thoughtLeft > 0) {
    v.thoughtLeft -= dt;
    if (v.thoughtLeft <= 0) v.thought = undefined;
  }
  // litter underfoot is not nice
  const here = key(Math.floor(v.x), Math.floor(v.y));
  if (zoo.litter[here]) v.happy = clamp(v.happy - 0.05 * gm);
  if (v.busy > 0) {
    v.busy -= dt;
    if (v.busy <= 0) {
      if (v.plan.type === 'item') {
        useItem(zoo, v, v.plan.id, ev);
        v.plan = { type: 'wander' };
      }
    }
    return false;
  }
  if (v.route.length) {
    const [tx, ty] = v.route[0];
    const dx = tx + 0.5 - v.x;
    const dy = ty + 0.5 - v.y;
    const d = Math.hypot(dx, dy);
    const step = (v.look.kid ? 1.55 : 1.3) * dt;
    if (dx !== 0) v.dir = dx > 0 || dy > 0 ? 1 : -1;
    if (d <= step) {
      v.x = tx + 0.5;
      v.y = ty + 0.5;
      v.route.shift();
      if (rand(zoo) < 0.012) dropLitter(zoo, v);
    } else {
      v.x += (dx / d) * step;
      v.y += (dy / d) * step;
    }
    return false;
  }
  // arrived (or nothing to do)
  const p = v.plan;
  if (p.type === 'leave') {
    return Math.hypot(v.x - (ENTRANCE.x + 0.5), v.y - (ENTRANCE.y + 0.5)) < 1.6 || v.stayed > 1e8;
  }
  if (p.type === 'item') {
    const item = zoo.items.find((i) => i.id === p.id);
    const def = item && ITEM.get(item.kind);
    if (!def) { v.plan = { type: 'wander' }; return false; }
    // a place may be full: wait a little
    v.busy = def.time * between(zoo, 0.8, 1.2) * (zoo.staff.some((s) => s.kind === 'attendant' && Math.hypot(s.x - item!.x, s.y - item!.y) < 4) ? 0.7 : 1);
    return false;
  }
  if (p.type === 'view') {
    v.busy = between(zoo, 5, 12);
    lookAt(zoo, L, v, p.ex);
    v.plan = { type: 'wander' };
    return false;
  }
  decide(zoo, L, v, used);
  return false;
}

// ----- animals -----

function updateAnimal(zoo: Zoo, L: Layout, a: ZooAnimal, ex: Exhibit | undefined, dt: number, gm: number, needs: Needs | undefined): void {
  const sp = speciesOf(a.sp);
  if (!sp) return;
  a.food = clamp(a.food - 0.046 * gm * (0.7 + sp.size * 0.15) * (a.baby ? 0.7 : 1));
  a.dirt = clamp(a.dirt + 0.05 * gm * (0.5 + sp.size * 0.2));
  const target = needs ? targetHappy(a, needs) : 35;
  a.happy += (target - a.happy) * Math.min(1, 0.008 * gm);
  // health: slowly worse when starving or miserable, slowly better otherwise (animals never die)
  const bad = a.food < 12 || a.happy < 18 || a.dirt > 92;
  a.health = clamp(a.health + (bad ? -0.03 : a.happy > 45 ? 0.025 : 0) * gm + (L.clinic && a.health < 90 && !bad ? 0.04 * gm : 0), 10, 100);
  if (a.dirt > 75 && rand(zoo) < 0.00015 * gm) a.health = clamp(a.health - 25, 10, 100);
  // walking about inside the enclosure
  if (a.wait > 0) {
    a.wait -= dt;
    return;
  }
  const dx = a.tx - a.x;
  const dy = a.ty - a.y;
  const d = Math.hypot(dx, dy);
  const speed = (0.45 + 0.1 * (5 - sp.size)) * dt;
  if (d < speed + 0.02) {
    a.x = a.tx;
    a.y = a.ty;
    a.wait = between(zoo, 1.5, 7);
    if (ex && ex.tiles.length) {
      for (let tries = 0; tries < 10; tries++) {
        const [tx, ty] = pickOf(zoo, ex.tiles);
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

function gateFor(L: Layout, ex: Exhibit, s: ZooStaff): Array<[number, number]> {
  void L;
  void s;
  return ex.open;
}

function updateStaff(zoo: Zoo, L: Layout, s: ZooStaff, dt: number, an: Analysis, claimed: Set<string>, ev: Ev[]): void {
  if (zoo.strike) return;
  if (s.busy > 0) {
    s.busy -= dt;
    if (s.busy <= 0 && s.job) finishJob(zoo, L, s, an, ev);
    return;
  }
  if (s.route.length) {
    const [tx, ty] = s.route[0];
    const dx = tx + 0.5 - s.x;
    const dy = ty + 0.5 - s.y;
    const d = Math.hypot(dx, dy);
    const step = 1.5 * dt;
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
    s.busy = s.job.type === 'litter' ? 1.6 : s.job.type === 'heal' ? 6 : 5;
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
      const need = all.reduce((n, a) => n + (a.food < 62 ? (100 - a.food) / 100 : 0) + (a.dirt > 30 ? a.dirt / 100 : 0), 0);
      if (need > 0.35 && (!best || need > best.need)) best = { ex, need };
    }
    if (best && set({ type: 'feed', ex: best.ex.id }, gateFor(L, best.ex, s))) claimed.add(`f${best.ex.id}`);
  } else if (s.kind === 'vet') {
    for (const a of zoo.animals) {
      const exId = an.exOf.get(a.id);
      if (exId === undefined || a.health >= 70 || claimed.has(`h${exId}`)) continue;
      const ex = L.exhibits[exId];
      if (ex.open.length && set({ type: 'heal', ex: exId }, ex.open)) { claimed.add(`h${exId}`); break; }
    }
  } else if (s.kind === 'cleaner') {
    const keys = Object.keys(zoo.litter).filter((k) => !claimed.has(`l${k}`));
    keys.sort((a, b) => { const [ax, ay] = unkey(a); const [bx, by] = unkey(b); return Math.hypot(ax - at[0], ay - at[1]) - Math.hypot(bx - at[0], by - at[1]); });
    for (const k of keys.slice(0, 3)) {
      const [x, y] = unkey(k);
      if (set({ type: 'litter', key: k }, [[x, y]])) { claimed.add(`l${k}`); break; }
    }
  }
  if (!s.job && s.idle > 2.5) {
    // stroll about: guides and entertainers go where the guests are, the others wander the paths
    let goal: [number, number] | null = null;
    if ((s.kind === 'guide' || s.kind === 'entertainer') && zoo.visitors.length) {
      const v = pickOf(zoo, zoo.visitors);
      goal = nearestWalk(L, Math.floor(v.x), Math.floor(v.y));
    } else if (s.kind === 'attendant') {
      const shops = zoo.items.filter((i) => { const t = ITEM.get(i.kind)?.tag; return t === 'food' || t === 'snack' || t === 'drink' || t === 'souvenir'; });
      if (shops.length) { const sh = pickOf(zoo, shops); goal = nearestWalk(L, sh.x, sh.y + 1); }
    }
    goal ??= nearestWalk(L, Math.floor(s.x + between(zoo, -7, 7)), Math.floor(s.y + between(zoo, -7, 7)));
    if (goal && set({ type: 'wander' }, [goal])) s.idle = -between(zoo, 0, 4);
  }
}

function finishJob(zoo: Zoo, L: Layout, s: ZooStaff, an: Analysis, ev: Ev[]): void {
  const job = s.job!;
  s.job = null;
  void ev;
  if (job.type === 'feed' && job.ex !== undefined) {
    const ex = L.exhibits[job.ex];
    if (!ex) return;
    for (const a of animalsIn(zoo, L, ex)) {
      if (a.food < 99) zoo.stats.animalsFed++;
      a.food = 100;
      a.dirt = 0;
    }
  } else if (job.type === 'heal' && job.ex !== undefined) {
    const ex = L.exhibits[job.ex];
    if (!ex) return;
    for (const a of animalsIn(zoo, L, ex)) if (a.health < 70) { a.health = 100; a.happy = clamp(a.happy + 10); zoo.stats.healed++; }
  } else if (job.type === 'litter' && job.key) {
    delete zoo.litter[job.key];
    zoo.stats.litterPicked++;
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
  for (const a of sick.slice(0, can)) { a.health = 100; a.happy = clamp(a.happy + 8); zoo.stats.healed++; }
  zoo.dollars -= can * HEAL_COST;
  return { healed: can, cost: can * HEAL_COST || cost };
}

// ----- the day ends -----

function endOfDay(zoo: Zoo, L: Layout, an: Analysis, ev: Ev[]): void {
  const c = costsPerDay(zoo);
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
  ev.push({ type: 'day', day: zoo.day, guests: zoo.stats.guestsToday, income: zoo.stats.incomeToday, costs: zoo.stats.costToday });
  zoo.day++;
  zoo.stats.guestsToday = 0;
  zoo.stats.incomeToday = 0;
  zoo.stats.costToday = 0;
  // the animals grow older, and happy pairs may have a baby
  for (const a of zoo.animals) {
    a.age++;
    if (a.baby && a.age >= 3) a.baby = false;
  }
  const born: ZooAnimal[] = [];
  for (const ex of L.exhibits) {
    const all = animalsIn(zoo, L, ex);
    const needRoom = (extra: number) => all.reduce((n, a) => n + (speciesOf(a.sp)?.space ?? 1) * (a.baby ? 0.5 : 1), 0) + extra;
    const kinds = new Set(all.map((a) => a.sp));
    for (const id of kinds) {
      const sp = speciesOf(id);
      if (!sp) continue;
      const adults = all.filter((a) => a.sp === id && !a.baby && a.happy > 65 && a.health > 60 && a.food > 40);
      if (adults.length < 2) continue;
      const free = ex.tiles.length;
      if (free < needRoom(sp.space * 0.5) * 1.1) continue;
      if (born.filter((b) => b.sp === id).length >= 1) continue;
      if (rand(zoo) < 0.22 && an.needs.get(adults[0].id)?.mixed !== true) {
        const baby = { id: zoo.nextId++, sp: id, x: adults[0].x, y: adults[0].y, food: 90, health: 100, happy: 70, dirt: 0, age: 0, baby: true, tx: adults[0].x, ty: adults[0].y, wait: 1, dir: 1 as const };
        born.push(baby);
        ev.push({ type: 'baby', sp: id, x: baby.x, y: baby.y });
      }
    }
  }
  if (born.length) {
    zoo.animals.push(...born);
    zoo.stats.babies += born.length;
    zoo.rev++;
  }
  zoo.news.unshift(`day:${zoo.day - 1}`);
  zoo.news.length = Math.min(zoo.news.length, 10);
}

// ----- one step -----

const goalClock = new WeakMap<Zoo, number>();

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
  const open = zoo.minute >= OPEN_AT && zoo.minute < SHUT_AT;
  if (open && an.perDay > 0) {
    const rate = an.perDay / (SHUT_AT - OPEN_AT);
    arrive.set(zoo, (arrive.get(zoo) ?? 0) + rate * gm);
    while ((arrive.get(zoo) ?? 0) >= 1) {
      arrive.set(zoo, (arrive.get(zoo) ?? 0) - 1);
      if (zoo.visitors.length >= an.facts.capacity) continue;
      const v = newVisitor(zoo);
      if (v.money < zoo.price * 1.2) continue;
      v.money -= zoo.price;
      v.happy += Math.max(-14, Math.min(8, (an.worth - zoo.price) * 0.6));
      if (zoo.price > an.worth * 1.25) think(v, 'pricey');
      zoo.dollars += zoo.price;
      zoo.stats.incomeToday += zoo.price;
      zoo.stats.guestMoney += zoo.price;
      zoo.stats.guestsToday++;
      zoo.stats.guestsTotal++;
      if (zoo.price > 0) ev.push({ type: 'money', x: ENTRANCE.x + 0.5, y: ENTRANCE.y + 0.5, n: zoo.price });
      zoo.visitors.push(v);
    }
  }
  // the guests
  const used = usage(zoo);
  const gone: number[] = [];
  for (const v of zoo.visitors) {
    if (updateVisitor(zoo, L, v, dt, gm, used, ev)) gone.push(v.id);
  }
  if (gone.length) {
    for (const v of zoo.visitors) if (gone.includes(v.id)) zoo.mood += (v.happy - zoo.mood) * 0.06;
    zoo.visitors = zoo.visitors.filter((v) => !gone.includes(v.id));
  }
  // the animals
  for (const a of zoo.animals) {
    const exId = an.exOf.get(a.id);
    updateAnimal(zoo, L, a, exId === undefined ? undefined : L.exhibits[exId], dt, gm, an.needs.get(a.id));
  }
  // the staff
  const claimed = new Set<string>();
  for (const s of zoo.staff) if (s.job) claimed.add(s.job.type === 'feed' ? `f${s.job.ex}` : s.job.type === 'heal' ? `h${s.job.ex}` : s.job.type === 'litter' ? `l${s.job.key}` : '');
  for (const s of zoo.staff) updateStaff(zoo, L, s, dt, an, claimed, ev);
  // cheerful staff lift the mood of the guests near them
  for (const s of zoo.staff) {
    if (zoo.strike || (s.kind !== 'entertainer' && s.kind !== 'guide')) continue;
    for (const v of zoo.visitors) if (Math.hypot(v.x - s.x, v.y - s.y) < 4.5) v.happy = clamp(v.happy + (s.kind === 'entertainer' ? 0.1 : 0.04) * gm);
  }
  // goals
  const gc = (goalClock.get(zoo) ?? 0) + dt;
  goalClock.set(zoo, gc);
  if (gc > 3) {
    goalClock.set(zoo, 0);
    for (const g of checkGoals(zoo, an)) ev.push({ type: 'goal', id: g.id, dollars: g.dollars });
  }
}

const arrive = new WeakMap<Zoo, number>();

// ----- time away -----

export interface Away { hours: number; fed: boolean }

/**
 * The zoo was closed for `seconds` of real time. Gentle: no guests, no wages and no bills; the animals
 * get hungry and a bit dirty (but not starving), unless keepers look after them.
 */
export function catchUp(zoo: Zoo, seconds: number): Away {
  const hours = Math.min(6, Math.max(0, seconds) / 3600);
  if (hours < 0.05) return { hours: 0, fed: true };
  const L = layoutOf(zoo);
  const keepers = zoo.staff.filter((s) => s.kind === 'keeper').length;
  const fed = !zoo.strike && keepers >= Math.ceil(L.exhibits.length / 3) && keepers > 0;
  for (const a of zoo.animals) {
    if (fed) {
      a.food = Math.max(a.food, 75);
      a.dirt = Math.min(a.dirt, 25);
    } else {
      a.food = Math.max(Math.min(a.food, 30), a.food - 12 * hours);
      a.dirt = Math.min(Math.max(a.dirt, 60), a.dirt + 8 * hours);
    }
    a.happy = clamp(a.happy + (50 - a.happy) * Math.min(0.5, hours * 0.1));
  }
  zoo.visitors = [];
  zoo.minute = Math.max(zoo.minute, 8 * 60);
  zoo.litter = Object.fromEntries(Object.entries(zoo.litter).slice(0, fed ? 0 : 40));
  return { hours, fed };
}

/** For tests and the first look: lets a lot of time pass at once. */
export function fastForward(zoo: Zoo, seconds: number): Ev[] {
  const ev: Ev[] = [];
  for (let t = 0; t < seconds; t += 0.25) ev.push(...stepZoo(zoo, 0.25));
  return ev;
}

