// The family tree of an animal (batch 7b): its parents, grandparents (as far as they are known), its brothers and sisters and its children, from the family book
// (`extra.b7b.fam`). An animal from before 7b, or one that was bought, has no parents ("?"). Pure.
import { famOf } from './b7b-breed';
import type { FamRec } from './b7b-state';
import type { Zoo, ZooAnimal } from './types';

/** One animal on the tree; `known` is false for a place that is just "?". */
export interface Kin { id: number; known: boolean; alive: boolean; rec: FamRec | null }
export interface Tree {
  self: Kin;
  parents: [Kin, Kin];
  /** father's parents then mother's parents: [mum's mum, mum's dad, dad's mum, dad's dad] is not promised; they are in the order of `parents` */
  grand: [Kin, Kin, Kin, Kin];
  siblings: Kin[];
  children: Kin[];
}

const unknown = (): Kin => ({ id: 0, known: false, alive: false, rec: null });

export function kinOf(zoo: Pick<Zoo, 'extra' | 'animals'>, id: number): Kin {
  if (!id) return unknown();
  const rec = zoo.extra.b7b.fam[String(id)] ?? null;
  const alive = zoo.animals.some((a) => a.id === id);
  return { id, known: Boolean(rec) || alive, alive, rec };
}

/** The tree of an animal. */
export function treeOf(zoo: Zoo, a: ZooAnimal): Tree {
  const self = famOf(zoo, a);
  const kin = (id: number): Kin => kinOf(zoo, id);
  const pa = kin(self.p[0]);
  const pb = kin(self.p[1]);
  const grandOf = (p: Kin): [Kin, Kin] => (p.rec ? [kin(p.rec.p[0]), kin(p.rec.p[1])] : [unknown(), unknown()]);
  const [g0, g1] = grandOf(pa);
  const [g2, g3] = grandOf(pb);
  const mine = new Set(self.p.filter(Boolean));
  const siblings: Kin[] = [];
  const children: Kin[] = [];
  for (const [k, r] of Object.entries(zoo.extra.b7b.fam)) {
    const id = Number(k);
    if (id === a.id) continue;
    if (mine.size && (mine.has(r.p[0]) || mine.has(r.p[1])) && r.p.some((p) => p && mine.has(p))) siblings.push(kin(id));
    if (r.p[0] === a.id || r.p[1] === a.id) children.push(kin(id));
  }
  const byId = (x: Kin, y: Kin): number => x.id - y.id;
  return { self: kin(a.id), parents: [pa, pb], grand: [g0, g1, g2, g3], siblings: siblings.sort(byId).slice(0, 12), children: children.sort(byId).slice(0, 12) };
}

/** Whether an animal has any family to show (the button always opens the tree; this says whether it is more than "?"). */
export const hasFamily = (t: Tree): boolean => t.parents.some((p) => p.known) || t.siblings.length > 0 || t.children.length > 0;
