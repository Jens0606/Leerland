// "Move" mode, the parts that need no screen: picking a thing, an animal or a piece of path up and putting it down somewhere else (free),
// each with an undo that puts it back when its old place is still free. The screen (view.ts) maps the finger to tiles through flip.ts (and so
// turn.ts), the same as for placing a new thing, so a turned or mirrored view changes nothing here. Whole pens are moved by b6a-move.ts.
import { canPlace, coveredBy, fail, type Done } from './actions';
import { brushOk } from './actions';
import { ITEM, sizeOf } from './catalogue';
import { speciesOf } from './data';
import { facingOf } from './facing';
import { canStandOn } from './habitat';
import { idx, inside, key, layoutOf } from './layout';
import type { PathKind, Zoo } from './types';

/** What is picked up: a thing (by id), an animal (by id) or one tile of path. */
export type MoveSel = { type: 'item'; id: number } | { type: 'animal'; id: number } | { type: 'path'; x: number; y: number; kind: PathKind };

/** The top corner of a w by h footprint whose middle is on the tapped tile (the same rule as the ghost of a new thing). */
export const cornerFor = (fp: { w: number; h: number }, tile: { x: number; y: number }): { x: number; y: number } => ({ x: tile.x - Math.floor((fp.w - 1) / 2), y: tile.y - Math.floor((fp.h - 1) / 2) });

/** Why a thing cannot go to a corner (null when it can): its own old place does not count as taken. */
export const moveWhy = (zoo: Zoo, id: number, x: number, y: number, f: boolean) => {
  const it = zoo.items.find((o) => o.id === id);
  if (!it) return 'nothing' as const;
  return canPlace(zoo, it.kind, x, y, f, id);
};

/** Puts a thing down with its top corner at (x, y), turned as asked (free). */
export function moveItem(zoo: Zoo, id: number, x: number, y: number, f?: boolean, r?: number): Done {
  const it = zoo.items.find((o) => o.id === id);
  if (!it) return fail('nothing');
  const nf = f ?? Boolean(it.f);
  const nr = r ?? facingOf(it);
  if (it.x === x && it.y === y && nf === Boolean(it.f) && nr === facingOf(it)) return fail('nothing');
  const why = canPlace(zoo, it.kind, x, y, nf, id);
  if (why) return fail(why);
  const was = { x: it.x, y: it.y, f: Boolean(it.f), r: facingOf(it) };
  const set = (p: { x: number; y: number; f: boolean; r: number }): void => {
    it.x = p.x; it.y = p.y;
    if (p.f) it.f = true; else delete it.f;
    if (p.r) it.r = p.r; else delete it.r;
    zoo.rev++;
  };
  set({ x, y, f: nf, r: nr });
  return {
    ok: true, cost: 0,
    undo: () => {
      const now = zoo.items.find((o) => o.id === id);
      if (!now || now.x !== x || now.y !== y || canPlace(zoo, it.kind, was.x, was.y, was.f, id)) return false;
      set(was);
      return true;
    },
  };
}

export type AnimalWhy = 'nothing' | 'noenclosure' | 'taken' | 'ground' | 'mixed' | 'same';

/** Why an animal cannot be put on a tile (null when it can): the tile must be free ground of a pen that it can stand on, with no predator-and-prey mix. */
export function animalWhy(zoo: Zoo, id: number, x: number, y: number): AnimalWhy | null {
  const a = zoo.animals.find((o) => o.id === id);
  const sp = a && speciesOf(a.sp);
  if (!a || !sp) return 'nothing';
  const L = layoutOf(zoo);
  if (!inside(L, x, y)) return 'noenclosure';
  const j = idx(L, x, y);
  const e = L.ex[j];
  if (e < 0) return 'noenclosure';
  if (L.cover[j] >= 0) return 'taken';
  if (!canStandOn(sp, zoo.ground[key(x, y)] ?? 'grass')) return 'ground';
  const here = inside(L, Math.floor(a.x), Math.floor(a.y)) ? L.ex[idx(L, Math.floor(a.x), Math.floor(a.y))] : -1;
  if (here !== e) {
    const others = zoo.animals.filter((o) => o.id !== id && inside(L, Math.floor(o.x), Math.floor(o.y)) && L.ex[idx(L, Math.floor(o.x), Math.floor(o.y))] === e);
    if ([...others, a].some((o) => speciesOf(o.sp)?.predator) && [...others, a].some((o) => !speciesOf(o.sp)?.predator)) return 'mixed';
  }
  if (Math.floor(a.x) === x && Math.floor(a.y) === y) return 'same';
  return null;
}

/** Puts an animal on a tile (its own pen or another one), free. */
export function moveAnimalTo(zoo: Zoo, id: number, x: number, y: number): Done {
  const why = animalWhy(zoo, id, x, y);
  if (why) return fail(why === 'same' || why === 'nothing' ? 'nothing' : why === 'mixed' ? 'blocked' : why === 'ground' ? 'blocked' : why);
  const a = zoo.animals.find((o) => o.id === id)!;
  const was = { x: a.x, y: a.y, tx: a.tx, ty: a.ty };
  const put = (px: number, py: number): void => { a.x = px; a.y = py; a.tx = px; a.ty = py; a.wait = 1; zoo.rev++; };
  put(x + 0.5, y + 0.5);
  return {
    ok: true, cost: 0,
    undo: () => {
      if (!zoo.animals.some((o) => o.id === id) || animalWhy(zoo, id, Math.floor(was.x), Math.floor(was.y)) !== null) return false;
      put(was.x, was.y);
      return true;
    },
  };
}

/** Why a tile of path cannot go to another tile (null when it can). */
export function pathWhy(zoo: Zoo, from: { x: number; y: number }, to: { x: number; y: number }): 'nothing' | 'blocked' | 'same' | null {
  const k = key(from.x, from.y);
  if (!zoo.paths[k]) return 'nothing';
  if (from.x === to.x && from.y === to.y) return 'same';
  if (zoo.paths[key(to.x, to.y)]) return 'blocked';
  if (!brushOk(zoo, { type: 'path', kind: zoo.paths[k] }, to.x, to.y)) return 'blocked';
  const L = layoutOf(zoo);
  if (inside(L, to.x, to.y) && L.ex[idx(L, to.x, to.y)] >= 0) return 'blocked';
  const c = coveredBy(zoo, to.x, to.y);
  if (c && ITEM.get(c.kind)?.solid) return 'blocked';
  return null;
}

/** Lifts one tile of path and lays it on another tile (free). */
export function movePath(zoo: Zoo, from: { x: number; y: number }, to: { x: number; y: number }): Done {
  const why = pathWhy(zoo, from, to);
  if (why) return fail(why === 'same' ? 'nothing' : why);
  const kind = zoo.paths[key(from.x, from.y)];
  delete zoo.paths[key(from.x, from.y)];
  zoo.paths[key(to.x, to.y)] = kind;
  zoo.rev++;
  return {
    ok: true, cost: 0,
    undo: () => {
      if (zoo.paths[key(to.x, to.y)] !== kind || zoo.paths[key(from.x, from.y)]) return false;
      delete zoo.paths[key(to.x, to.y)];
      zoo.paths[key(from.x, from.y)] = kind;
      zoo.rev++;
      return true;
    },
  };
}

/** The footprint of what is picked up (an animal or a path tile takes one tile). */
export function footOf(zoo: Zoo, sel: MoveSel, f?: boolean): { w: number; h: number } {
  if (sel.type !== 'item') return { w: 1, h: 1 };
  const it = zoo.items.find((o) => o.id === sel.id);
  const def = it && ITEM.get(it.kind);
  return def ? sizeOf(def, { f: f ?? Boolean(it.f) }) : { w: 1, h: 1 };
}

/** Where what is picked up stands now (its top corner). */
export function homeOf(zoo: Zoo, sel: MoveSel): { x: number; y: number } | null {
  if (sel.type === 'path') return { x: sel.x, y: sel.y };
  if (sel.type === 'animal') { const a = zoo.animals.find((o) => o.id === sel.id); return a ? { x: Math.floor(a.x), y: Math.floor(a.y) } : null; }
  const it = zoo.items.find((o) => o.id === sel.id);
  return it ? { x: it.x, y: it.y } : null;
}
