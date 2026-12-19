// What batch 7b saves (inside `zoo.extra.b7b`, so that the save keeps its version): each animal's family record (parents, level, rare colour), the luck
// of each kind of animal when breeding, the levels of shelters and Breeding Centres, the collector's album, animals waiting to be placed, and totals.
// Read safely: an old save simply has none of it, and nothing that a save had is ever taken away. Pure.
export type Sex7 = 'm' | 'f';

/** One animal in the family book. It is kept after the animal is sent away, so that a family tree can still show it. `p` are the parents' numbers (0 = not known). */
export interface FamRec { sp: string; n: string; lv: number; v: string; p: [number, number]; sx: Sex7; d: number }
/** The luck of one kind: attempts, babies, the bad-luck bonus now (0 to the cap) and fertility feeds bought for the next attempt. */
export interface SpLuck { tries: number; born: number; pity: number; feed: number }
/** An animal that the album gave to the child and that has not been placed yet. */
export interface Gift { sp: string; v: string; from: string }

export interface B7b {
  fam: Record<string, FamRec>;
  luck: Record<string, SpLuck>;
  /** the level of shelters and Breeding Centres, by the id of the placed thing */
  shelter: Record<string, number>;
  centre: Record<string, number>;
  /** babies born per kind, counted by level (index 0 = level 1), only those born in a pen that suits the kind */
  born: Record<string, number[]>;
  /** collections that were claimed */
  done: string[];
  gifts: Gift[];
  /** totals */
  rareBorn: number;
  fed: number;
  grown: number;
  shrunk: number;
}

export const newB7b = (): B7b => ({ fam: {}, luck: {}, shelter: {}, centre: {}, born: {}, done: [], gifts: [], rareBorn: 0, fed: 0, grown: 0, shrunk: 0 });

const num = (v: unknown, d: number): number => (typeof v === 'number' && Number.isFinite(v) ? v : d);
const clampN = (v: unknown, lo: number, hi: number, d = lo): number => Math.max(lo, Math.min(hi, num(v, d)));
const isObj = (v: unknown): v is Record<string, unknown> => Boolean(v) && typeof v === 'object' && !Array.isArray(v);
const ID = /^[a-z0-9-]{1,40}$/;
const idKey = (k: string): boolean => /^\d{1,9}$/.test(k);
const str = (v: unknown, n: number): string => (typeof v === 'string' ? v.slice(0, n) : '');

export const FAM_MAX = 700;

/** Reads a stored `extra.b7b` (or nothing). Never throws. */
export function mendB7b(raw: unknown): B7b {
  const b = newB7b();
  if (!isObj(raw)) return b;
  if (isObj(raw.fam)) {
    for (const [k, v] of Object.entries(raw.fam)) {
      if (!idKey(k) || !isObj(v) || Object.keys(b.fam).length >= FAM_MAX || typeof v.sp !== 'string' || !ID.test(v.sp)) continue;
      const p = Array.isArray(v.p) ? v.p : [];
      b.fam[k] = {
        sp: v.sp, n: str(v.n, 16), lv: Math.floor(clampN(v.lv, 1, 10, 1)), v: ID.test(str(v.v, 40)) ? str(v.v, 40) : '',
        p: [idKey(String(p[0])) ? Math.floor(clampN(p[0], 0, 1e9, 0)) : 0, idKey(String(p[1])) ? Math.floor(clampN(p[1], 0, 1e9, 0)) : 0],
        sx: v.sx === 'f' ? 'f' : 'm', d: Math.floor(clampN(v.d, 0, 1e7, 0)),
      };
    }
  }
  if (isObj(raw.luck)) for (const [k, v] of Object.entries(raw.luck)) if (ID.test(k) && isObj(v) && Object.keys(b.luck).length < 400) b.luck[k] = { tries: Math.floor(clampN(v.tries, 0, 1e6, 0)), born: Math.floor(clampN(v.born, 0, 1e6, 0)), pity: clampN(v.pity, 0, 1, 0), feed: Math.floor(clampN(v.feed, 0, 50, 0)) };
  for (const key of ['shelter', 'centre'] as const) {
    const src = raw[key];
    if (isObj(src)) for (const [k, v] of Object.entries(src)) if (idKey(k) && Object.keys(b[key]).length < 600) b[key][k] = Math.floor(clampN(v, 1, 5, 1));
  }
  if (isObj(raw.born)) for (const [k, v] of Object.entries(raw.born)) if (ID.test(k) && Array.isArray(v) && Object.keys(b.born).length < 400) b.born[k] = Array.from({ length: 10 }, (_, i) => Math.floor(clampN(v[i], 0, 1e5, 0)));
  b.done = Array.isArray(raw.done) ? raw.done.filter((s): s is string => typeof s === 'string' && ID.test(s)).slice(0, 200) : [];
  if (Array.isArray(raw.gifts)) b.gifts = raw.gifts.filter((g): g is Record<string, unknown> => isObj(g) && typeof g.sp === 'string' && ID.test(g.sp)).slice(0, 30).map((g) => ({ sp: g.sp as string, v: ID.test(str(g.v, 40)) ? str(g.v, 40) : '', from: ID.test(str(g.from, 40)) ? str(g.from, 40) : '' }));
  for (const k of ['rareBorn', 'fed', 'grown', 'shrunk'] as const) b[k] = Math.floor(clampN(raw[k], 0, 1e9, 0));
  return b;
}
