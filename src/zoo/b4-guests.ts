// Batch 4, the guests: what they ask for (a small speech bubble that the child can answer by building the thing or by a tap), what they get from
// the petting corner, and the litter that guests drop and the child can pick up. Pure: the sim calls these. A zoo without any of it plays as before
// (the random numbers here come from the batch's own generator, see b4-rt.ts).
import { ITEM, type Tag } from './catalogue';
import { SPECIES } from './data';
import { weatherToday } from './climate';
import { animalsIn } from './habitat';
import { isAsleep } from './hours';
import { feel, doing } from './mood';
import { brand, rt, type ReqKind, type Request } from './b4-rt';
import { likeBonus } from './b4-likes';
import { giveXp } from './b4-staff';
import { idx, inside, key, unkey, type Exhibit, type Layout } from './layout';
import type { Zoo, ZooAnimal, ZooVisitor } from './types';

// ----- what guests ask for -----

/** The most requests open at once, how long one lasts (seconds), and how many a day at most. */
export const REQ_MAX = 3;
export const REQ_LIFE = 50;
export const REQ_PER_DAY = 14;
/** The dollars a fulfilled request pays (a tip from the guest), and what a tap alone pays. */
export const REQ_PAY: Record<ReqKind, number> = { toilet: 6, snack: 5, bench: 4, shade: 4, photo: 3, species: 10 };
export const TAP_PAY = 1;
/** A thing "near" a guest is within this many tiles. */
const NEAR = 11;

/** The tags of things that answer a kind of request. */
export const ANSWER_TAGS: Partial<Record<ReqKind, readonly Tag[]>> = {
  toilet: ['toilet'], snack: ['food', 'snack', 'drink', 'restaurant'], bench: ['bench'], shade: ['shade'], photo: ['photo'],
};

/** Whether a thing of one of these tags stands within `r` tiles of a spot. Trees and bushes outside the pens give shade too. */
export function thingNear(zoo: Zoo, L: Layout | null, tags: readonly Tag[], x: number, y: number, r = NEAR): boolean {
  const wantShade = tags.includes('shade');
  for (const it of zoo.items) {
    const def = ITEM.get(it.kind);
    if (!def) continue;
    const ok = tags.includes(def.tag) || (wantShade && (def.tag === 'tree') && (!L || !inside(L, it.x, it.y) || L.ex[idx(L, it.x, it.y)] < 0));
    if (ok && Math.hypot(it.x + def.w / 2 - x, it.y + def.h / 2 - y) <= r) return true;
  }
  return false;
}

export const requestOf = (zoo: Zoo, id: number): Request | undefined => rt(zoo).reqs.get(id);
export const openRequests = (zoo: Zoo): Array<{ id: number; req: Request }> => [...rt(zoo).reqs].map(([id, req]) => ({ id, req }));

/** What a guest could ask for here, with how likely each is (a thing that is missing near them, and a need that is on its way). */
function options(zoo: Zoo, L: Layout, v: ZooVisitor, open: Set<ReqKind>): Array<{ kind: ReqKind; w: number; sp?: string }> {
  const out: Array<{ kind: ReqKind; w: number; sp?: string }> = [];
  const add = (kind: ReqKind, w: number, sp?: string): void => { if (!open.has(kind) && w > 0) out.push({ kind, w, sp }); };
  if (!thingNear(zoo, L, ['toilet'], v.x, v.y)) add('toilet', 3 + (v.bladder > 40 ? 2 : 0));
  if (!thingNear(zoo, L, ANSWER_TAGS.snack!, v.x, v.y)) add('snack', 3 + (v.hunger > 40 || v.thirst > 40 ? 2 : 0));
  if (!thingNear(zoo, L, ['bench'], v.x, v.y)) add('bench', 2 + (v.energy < 60 ? 2 : 0));
  const sunny = weatherToday(zoo) === 'sun';
  if (!thingNear(zoo, L, ['shade'], v.x, v.y, 8)) add('shade', sunny ? 4 : 1);
  if (!thingNear(zoo, L, ['photo'], v.x, v.y, 16)) add('photo', 1.5 + (v.look.acc === 'camera' ? 2 : 0));
  const owned = new Set(zoo.animals.map((a) => a.sp));
  const wish = SPECIES.filter((s) => s.group === v.fav && !owned.has(s.id) && s.stars <= Math.max(zoo.stars, zoo.bestStars) && s.price <= zoo.dollars + 400 && s.group !== 'prehistoric');
  if (wish.length) add('species', 2, wish[Math.floor(brand(zoo) * wish.length) % wish.length].id);
  return out;
}

/** Called often: maybe a guest speaks up; the open requests count down, and those answered by something built are paid. */
export function stepRequests(zoo: Zoo, L: Layout, dt: number, gm: number): void {
  const r = rt(zoo);
  if (r.day !== zoo.day) { r.day = zoo.day; r.askedToday = 0; }
  // the open ones: a guest who has gone home takes the request along; time runs down; a built thing answers it
  for (const [id, q] of [...r.reqs]) {
    const v = zoo.visitors.find((o) => o.id === id);
    if (!v || v.plan.type === 'leave') { r.reqs.delete(id); zoo.extra.b4.reqFaded++; continue; }
    if (answered(zoo, L, q)) { pay(zoo, v, q, false); r.reqs.delete(id); continue; }
    q.left -= dt;
    if (q.left <= 0) { r.reqs.delete(id); zoo.extra.b4.reqFaded++; }
  }
  void gm;
  // a new one now and then
  r.reqClock = (r.reqClock ?? 0) + dt;
  if (r.reqClock < 1.5) return;
  r.reqClock = 0;
  if (r.reqs.size >= REQ_MAX || r.askedToday >= REQ_PER_DAY || zoo.visitors.length < 2 || brand(zoo) > 0.2) return;
  const open = new Set([...r.reqs.values()].map((q) => q.kind));
  const pool = zoo.visitors.filter((v) => !r.reqs.has(v.id) && v.plan.type !== 'leave' && !v.using && v.stayed > 12 && v.mood > 25);
  if (!pool.length) return;
  const v = pool[Math.floor(brand(zoo) * pool.length) % pool.length];
  const opts = options(zoo, L, v, open);
  const total = opts.reduce((n, o) => n + o.w, 0);
  if (!total) return;
  let pick = brand(zoo) * total;
  let o = opts[0];
  for (const c of opts) { pick -= c.w; if (pick <= 0) { o = c; break; } }
  addRequest(zoo, v, o.kind, o.sp);
}

/** A guest asks for something (also used by the tests). */
export function addRequest(zoo: Zoo, v: ZooVisitor, kind: ReqKind, sp?: string): Request {
  const r = rt(zoo);
  const q: Request = { kind, ...(sp ? { sp } : {}), x: v.x, y: v.y, left: REQ_LIFE, life: REQ_LIFE, ack: false };
  r.reqs.set(v.id, q);
  r.askedToday++;
  return q;
}

function answered(zoo: Zoo, L: Layout, q: Request): boolean {
  if (q.kind === 'species') return zoo.animals.some((a) => a.sp === q.sp);
  const tags = ANSWER_TAGS[q.kind];
  return Boolean(tags && thingNear(zoo, L, tags, q.x, q.y, q.kind === 'shade' ? 8 : q.kind === 'photo' ? 16 : NEAR));
}

/** The guest thanks the child: a small tip, a happier guest, a cheer. */
function pay(zoo: Zoo, v: ZooVisitor, q: Request, byTap: boolean): number {
  const n = byTap && q.kind !== 'photo' ? TAP_PAY : REQ_PAY[q.kind];
  zoo.dollars += n;
  zoo.stats.incomeToday += n;
  zoo.stats.guestMoney += n;
  v.happy = Math.min(100, v.happy + (byTap && q.kind !== 'photo' ? 8 : 22));
  v.mood = Math.min(100, v.mood + (byTap && q.kind !== 'photo' ? 3 : 12));
  v.fun = Math.min(100, v.fun + 8);
  if (!byTap || q.kind === 'photo') {
    feel(v, 'love', 5);
    doing(v, q.kind === 'photo' ? 'pose' : 'cheer', 2.5);
    zoo.mood = Math.min(100, zoo.mood + 0.6);
    zoo.extra.b4.reqDone++;
    if (!zoo.extra.b4.reqKinds.includes(q.kind)) zoo.extra.b4.reqKinds.push(q.kind);
  }
  zoo.extra.b4.reqDollars += n;
  rt(zoo).out.push({ type: 'b4', k: 'req', req: q.kind, x: v.x, y: v.y, n, name: v.name, ack: byTap && q.kind !== 'photo', ...(q.sp ? { sp: q.sp } : {}) });
  return n;
}

export type TapAnswer = { done: true; n: number; kind: ReqKind } | { done: false; n: number; kind: ReqKind } | null;
/**
 * The child taps a guest who has a request. A photo is taken (the request is done, full tip); any other request is acknowledged once
 * ("I am on it!": a kind word, a dollar, and the guest waits a bit longer); the thing itself still has to be built.
 */
export function tapGuest(zoo: Zoo, id: number): TapAnswer {
  const r = rt(zoo);
  const q = r.reqs.get(id);
  const v = zoo.visitors.find((o) => o.id === id);
  if (!q || !v) return null;
  if (q.kind === 'photo') {
    pay(zoo, v, q, true);
    r.reqs.delete(id);
    return { done: true, n: REQ_PAY.photo, kind: q.kind };
  }
  if (q.ack) return { done: false, n: 0, kind: q.kind };
  q.ack = true;
  q.left += 25;
  q.life += 25;
  return { done: false, n: pay(zoo, v, q, true), kind: q.kind };
}

// ----- litter -----

/** The most tiles with litter at once (the picture and the sums stay cheap), and how much of it a guest minds before the whole zoo feels it. */
export const LITTER_CAP = 40;
export const LITTER_OK = 12;
/** A full zoo gets dirtier: with more guests there is room for more litter, and a crowd is more careless (see `crowdLitter`). */
export const LITTER_MOST = 140;
export const litterCap = (zoo: Zoo): number => Math.min(LITTER_MOST, LITTER_CAP + Math.floor(Math.max(0, zoo.visitors.length - 20) * 0.6));
export const crowdLitter = (guests: number): number => 1 + Math.max(0, Math.min(1, (guests - 25) / 125));
/** A bin this close takes the litter of a guest (most of it). */
export const BIN_REACH = 4;
export const litterTiles = (zoo: Zoo): number => Object.keys(zoo.litter).length;
export function binNear(zoo: Zoo, x: number, y: number, r = BIN_REACH): boolean {
  for (const it of zoo.items) if (it.kind === 'bin' && Math.hypot(it.x + 0.5 - x, it.y + 0.5 - y) < r) return true;
  return false;
}
/** A piece of litter lands on the ground, unless the tiles are full or a bin catches it. */
export function dropLitter(zoo: Zoo, v: { x: number; y: number }): boolean {
  if (litterTiles(zoo) >= litterCap(zoo)) return false;
  if (binNear(zoo, v.x, v.y) && brand(zoo) < 0.8) { zoo.extra.b4.binned++; return false; }
  const k = key(Math.floor(v.x), Math.floor(v.y));
  zoo.litter[k] = Math.min(3, (zoo.litter[k] ?? 0) + 1);
  return true;
}
/** The piece of litter closest to a point (tile units) within `reach` tiles, or null. */
export function litterAt(zoo: Zoo, x: number, y: number, reach = 0.95): string | null {
  let best: string | null = null;
  let bd = reach;
  for (const k in zoo.litter) {
    const [lx, ly] = unkey(k);
    const d = Math.hypot(lx + 0.5 - x, ly + 0.5 - y);
    if (d < bd) { bd = d; best = k; }
  }
  return best;
}
/** The child picks a piece up: one dollar for each of the first twelve of the day. Returns the dollars, or -1 when nothing was there. */
export function pickLitter(zoo: Zoo, k: string, today: number): number {
  const n = zoo.litter[k];
  if (!n) return -1;
  delete zoo.litter[k];
  zoo.stats.litterPicked += n;
  const b = zoo.extra.b4;
  b.litterTapped += n;
  if (b.tapDay !== today) { b.tapDay = today; b.tapToday = 0; }
  const pay = b.tapToday < 12 ? 1 : 0;
  b.tapToday++;
  zoo.dollars += pay;
  return pay;
}
/** Every guest minds a very littered zoo a little (called with game minutes). */
export function litterMood(zoo: Zoo, gm: number): void {
  const n = litterTiles(zoo);
  if (n <= LITTER_OK) return;
  const k = Math.min(0.12, (n - LITTER_OK) * 0.004) * gm;
  for (const v of zoo.visitors) v.happy = Math.max(0, v.happy - k);
}

// ----- the petting corner -----

/** The gentle kinds that children may pet (the catalogue has no farm animals: these are the soft, calm ones). */
export const PET_SPECIES: ReadonlySet<string> = new Set([
  'quokka', 'prairie-dog', 'alpine-ibex', 'markhor', 'llama', 'capybara', 'leopard-tortoise', 'red-necked-wallaby', 'springbok', 'impala',
]);
export const PET_FEE = 1;
/** After this many pets an animal rests, for this many seconds. */
export const PET_LIMIT = 3;
export const PET_REST = 45;
export const isPettable = (sp: string): boolean => PET_SPECIES.has(sp);

export const isPetCorner = (ex: Exhibit): boolean => ex.items.some((i) => i.kind === 'pet-corner');
/** The petting corners: each with the animals that can be petted right now, and those that are resting. */
export function petInfo(zoo: Zoo, L: Layout, ex: Exhibit): { corner: boolean; ready: ZooAnimal[]; resting: ZooAnimal[]; tame: number } {
  const corner = isPetCorner(ex);
  const tame = animalsIn(zoo, L, ex).filter((a) => isPettable(a.sp));
  const r = rt(zoo);
  const ready: ZooAnimal[] = [];
  const resting: ZooAnimal[] = [];
  for (const a of tame) {
    const st = r.pet.get(a.id);
    if (a.ill || a.happy < 25 || isAsleep(a.sp, zoo.minute) || (st && st.rest > 0)) resting.push(a);
    else ready.push(a);
  }
  return { corner, ready, resting, tame: tame.length };
}

/** A guest who has just looked at a pen with a petting corner may pet an animal. Returns the seconds it takes (0 when nothing happened). */
export function tryPet(zoo: Zoo, L: Layout, v: ZooVisitor, exId: number): number {
  const ex = L.exhibits[exId];
  if (!ex || !isPetCorner(ex)) return 0;
  const kid = v.role === 'child' || v.look.kid;
  if (!kid && brand(zoo) > 0.35) return 0;
  const info = petInfo(zoo, L, ex);
  if (!info.ready.length) return 0;
  const a = info.ready[Math.floor(brand(zoo) * info.ready.length) % info.ready.length];
  const r = rt(zoo);
  const st = r.pet.get(a.id) ?? { n: 0, rest: 0 };
  st.n++;
  if (st.n >= PET_LIMIT) { st.n = 0; st.rest = PET_REST; }
  r.pet.set(a.id, st);
  const fee = v.money >= PET_FEE ? PET_FEE : 0;
  if (fee) {
    v.money -= PET_FEE;
    v.spent += PET_FEE;
    zoo.dollars += fee;
    zoo.stats.incomeToday += fee;
    zoo.stats.guestMoney += fee;
    zoo.extra.b4.petDollars += fee;
  }
  v.happy = Math.min(100, v.happy + 10 + likeBonus(v, 'petting'));
  v.fun = Math.min(100, v.fun + 18);
  feel(v, 'love', 5);
  doing(v, 'wave', 3);
  a.happy = Math.min(100, a.happy + 2);
  zoo.extra.b4.petted++;
  r.out.push({ type: 'b4', k: 'pet', x: a.x, y: a.y, n: fee, sp: a.sp });
  // the nearest keeper learns from the visit: animals are used to people
  const keeper = zoo.staff.find((s) => s.kind === 'keeper' && !s.off);
  if (keeper) giveXp(zoo, keeper, 0.5);
  return 4 + brand(zoo) * 2;
}

/** The animals of a pet corner rest: called with real seconds. */
export function stepPet(zoo: Zoo, dt: number): void {
  const r = rt(zoo);
  if (!r.pet.size) return;
  for (const [id, st] of r.pet) {
    if (st.rest > 0) st.rest = Math.max(0, st.rest - dt);
    else if (st.n > 0 && brand(zoo) < dt * 0.02) st.n = Math.max(0, st.n - 1);
    if (st.rest <= 0 && st.n <= 0) r.pet.delete(id);
  }
}

