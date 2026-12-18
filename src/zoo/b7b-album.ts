// The collector's album (batch 7b): three pages (1, 2 and 3 stars) of collections. A collection is "breed N babies of a kind that are at least level L, in a pen
// that suits the kind". Finishing one gives a rare-colour animal (to place in a pen), XP, dollars and a sticker. Progress is counted when babies are born (b7b-breed.ts `onBirth`).
// The kinds are those that have a rare colour. Page 2 and 3 open when enough of the page before is done. Pure; numbers in zoo-config.ts.
import { awardOnce, type Award } from '../content/stickers';
import type { Profile } from '../db';
import { isOpen } from './actions';
import { speciesOf } from './data';
import { giveXp7, unlockLevel } from './b7a-xp';
import { VARIANT_SPECIES, variantsOf } from './b7b-variants';
import { B7B_CONFIG as C, ZOO_CONFIG } from './zoo-config';
import { ZOO_STICKER_GAME } from './rewards';
import type { Zoo } from './types';
import { newAnimal } from './actions';
import { famOf } from './b7b-breed';
import { markVariant } from './b7b-tint';
import { canStandOn, groundFit } from './habitat';
import { idx, key, layoutOf, type Layout } from './layout';

export type Star = 1 | 2 | 3;
export interface Collection { id: string; star: Star; sp: string; count: number; lvl: number; reward: string }

/** The goals by page: [number of babies, level they must be at]. */
const PAGE: Record<Star, readonly [number, number]> = { 1: [2, 1], 2: [3, 3], 3: [4, 5] };
/** How many collections of the page before must be done for a page to open. */
export const PAGE_OPENS: Record<Star, number> = { 1: 0, 2: 6, 3: 8 };

/** Every collection, in the order of the pages (kinds in the order of their star rating, so that the easy ones come first). */
export const COLLECTIONS: readonly Collection[] = (() => {
  const kinds = [...VARIANT_SPECIES].map((id) => speciesOf(id)).filter((s): s is NonNullable<ReturnType<typeof speciesOf>> => Boolean(s)).sort((a, b) => a.stars - b.stars || a.price - b.price);
  const out: Collection[] = [];
  for (const star of [1, 2, 3] as Star[]) {
    kinds.forEach((s, i) => {
      const list = variantsOf(s.id);
      out.push({ id: `${star}-${s.id}`, star, sp: s.id, count: PAGE[star][0] + (i % 3 === 2 && star > 1 ? 1 : 0), lvl: PAGE[star][1], reward: list[Math.min(list.length - 1, star - 1)].id });
    });
  }
  return out;
})();
export const COLLECTION = new Map(COLLECTIONS.map((c) => [c.id, c]));
export const pageOf = (star: Star): readonly Collection[] => COLLECTIONS.filter((c) => c.star === star);

/** Babies of a kind born at level L or more (in a pen that suited it). */
export function bornAtLeast(zoo: Pick<Zoo, 'extra'>, sp: string, lvl: number): number {
  const arr = zoo.extra.b7b.born[sp];
  if (!arr) return 0;
  let n = 0;
  for (let l = Math.max(1, lvl); l <= arr.length; l++) n += arr[l - 1];
  return n;
}
export const progressOf = (zoo: Pick<Zoo, 'extra'>, c: Collection): number => Math.min(c.count, bornAtLeast(zoo, c.sp, c.lvl));
export const isDone = (zoo: Pick<Zoo, 'extra'>, c: Collection): boolean => zoo.extra.b7b.done.includes(c.id);
export const isFull = (zoo: Pick<Zoo, 'extra'>, c: Collection): boolean => progressOf(zoo, c) >= c.count;

/** How many collections of a page are done (claimed). */
export const doneOn = (zoo: Pick<Zoo, 'extra'>, star: Star): number => pageOf(star).filter((c) => isDone(zoo, c)).length;
/** Whether a page is open, and how many more collections of the page before it needs. */
export function pageState(zoo: Pick<Zoo, 'extra'>, star: Star): { open: boolean; need: number; have: number } {
  const need = PAGE_OPENS[star];
  const have = star === 1 ? 0 : doneOn(zoo, (star - 1) as Star);
  return { open: have >= need, need, have };
}
/** Why a collection cannot be worked on yet: the page is closed, or the kind is not open in the zoo yet (with the zoo level at which it opens); null when it can. */
export function lockOf(zoo: Zoo, c: Collection): { why: 'page' | 'kind'; level?: number } | null {
  if (!pageState(zoo, c.star).open) return { why: 'page' };
  const sp = speciesOf(c.sp);
  if (sp && !isOpen(zoo, c.sp, sp.stars)) return { why: 'kind', level: unlockLevel(c.sp, sp.stars) };
  return null;
}

export const rewardOf = (c: Collection): { dollars: number; xp: number } => ({ dollars: C.album.dollars[c.star - 1], xp: C.album.xp[c.star - 1] });

/** Claims a finished collection: XP, dollars, a sticker and a waiting animal in the rare colour. Once only. */
export function claim(zoo: Zoo, id: string, profile?: Pick<Profile, 'stickers' | 'age' | 'gender'>): { ok: true; award: Award | null; dollars: number; xp: number } | { ok: false; why: 'unknown' | 'done' | 'notyet' | 'locked' } {
  const c = COLLECTION.get(id);
  if (!c) return { ok: false, why: 'unknown' };
  const b = zoo.extra.b7b;
  if (b.done.includes(id)) return { ok: false, why: 'done' };
  if (lockOf(zoo, c)) return { ok: false, why: 'locked' };
  if (!isFull(zoo, c)) return { ok: false, why: 'notyet' };
  b.done.push(id);
  const r = rewardOf(c);
  zoo.dollars += r.dollars;
  giveXp7(zoo, r.xp);
  if (b.gifts.length < 30) b.gifts.push({ sp: c.sp, v: c.reward, from: id });
  let award: Award | null = null;
  const at = `album-${id}`;
  if (profile && !zoo.stickers.includes(at)) {
    profile.stickers ??= {};
    award = awardOnce(profile.stickers, ZOO_STICKER_GAME, at, (c.star - 1) as 0 | 1 | 2, profile.age, profile.gender);
    zoo.stickers.push(at);
  } else if (!profile && !zoo.stickers.includes(at)) zoo.stickers.push(at);
  return { ok: true, award, dollars: r.dollars, xp: r.xp };
}

/** Collections that are full and can be claimed now. */
export const claimable = (zoo: Zoo): Collection[] => COLLECTIONS.filter((c) => !isDone(zoo, c) && isFull(zoo, c) && !lockOf(zoo, c));

// ----- animals that the album gave (to be placed in a pen by the child) -----


/** The pens where a waiting animal could go (it can stand on some free tile there), best ground first. */
export function giftPens(zoo: Zoo, L: Layout, spId: string): Array<{ id: number; fit: number; free: number }> {
  const sp = speciesOf(spId);
  if (!sp) return [];
  const out: Array<{ id: number; fit: number; free: number }> = [];
  for (const ex of L.exhibits) {
    const free = ex.tiles.filter(([x, y]) => L.cover[idx(L, x, y)] < 0 && canStandOn(sp, zoo.ground[key(x, y)] ?? 'grass')).length;
    if (free > 0) out.push({ id: ex.id, fit: groundFit(sp, ex), free });
  }
  return out.sort((a, b) => b.fit - a.fit || b.free - a.free);
}

/** Puts the first waiting animal of a kind into a pen: a grown-up in its rare colour, at a good level. */
export function placeGift(zoo: Zoo, giftIndex: number, exId: number): { ok: true; id: number } | { ok: false; why: 'nothing' | 'nopen' } {
  const b = zoo.extra.b7b;
  const g = b.gifts[giftIndex];
  const sp = g && speciesOf(g.sp);
  if (!g || !sp) return { ok: false, why: 'nothing' };
  const L = layoutOf(zoo);
  const ex = L.exhibits[exId];
  if (!ex) return { ok: false, why: 'nopen' };
  const spots = ex.tiles.filter(([x, y]) => L.cover[idx(L, x, y)] < 0 && canStandOn(sp, zoo.ground[key(x, y)] ?? 'grass'));
  if (!spots.length) return { ok: false, why: 'nopen' };
  const [tx, ty] = spots[Math.floor(spots.length / 2)];
  const a = newAnimal(zoo, g.sp, tx + 0.5, ty + 0.5);
  a.happy = 70;
  zoo.animals.push(a);
  if (!zoo.everKept.includes(g.sp)) zoo.everKept.push(g.sp);
  const f = famOf(zoo, a);
  f.v = g.v;
  markVariant(a.id, a.sp, g.v);
  zoo.extra.b7a.an[String(a.id)] = { xp: ZOO_CONFIG.animal.xpPerLevel, sex: a.id % 2 === 0 ? 'f' : 'm', play: 0, thirst: 0 };
  b.gifts.splice(giftIndex, 1);
  zoo.rev++;
  return { ok: true, id: a.id };
}
