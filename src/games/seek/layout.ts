// Where the things lie in a busy picture, for the hiding game. No drawing
// happens here, so the rules can be tested on their own.
//
// The picture is 160 wide and 100 tall. Easy steps have a few big things
// side by side; hard ones have many small things that lie over each other,
// with the one to find partly behind some of them.
import { SCENE_BY_ID, thing, type SceneId } from '../../content/seek';
import type { Rnd } from '../quiz';

export const PICTURE_W = 160;
export const PICTURE_H = 100;

export interface Placed {
  /** the thing */
  id: string;
  /** the middle of it */
  x: number;
  y: number;
  /** its width and height (it is square) */
  size: number;
  /** lies the other way round (a picture turned over), for variety */
  flip: boolean;
  /** true for the one that is asked for */
  target: boolean;
}

export interface Step {
  /** how many things in the picture, the one to find included */
  count: number;
  /** how big each is */
  size: number;
  /** how much of a thing may lie under another one (a share of its area) */
  overlap: number;
  /** how much of the one to find stays in sight, at least */
  visible: number;
  /** the same thing may appear more than once among the others */
  repeats: boolean;
}

/** The seven steps, from a handful of big things to a crowd of small ones. */
export const STEPS: Record<number, Step> = {
  1: { count: 6, size: 24, overlap: 0, visible: 1, repeats: false },
  2: { count: 9, size: 20, overlap: 0, visible: 1, repeats: false },
  3: { count: 14, size: 17, overlap: 0.1, visible: 0.9, repeats: false },
  4: { count: 20, size: 14.5, overlap: 0.2, visible: 0.8, repeats: true },
  5: { count: 27, size: 12.5, overlap: 0.3, visible: 0.7, repeats: true },
  6: { count: 35, size: 11, overlap: 0.4, visible: 0.6, repeats: true },
  7: { count: 45, size: 9.5, overlap: 0.5, visible: 0.5, repeats: true },
};

export const stepOf = (tier: number): Step => STEPS[Math.max(1, Math.min(7, Math.round(tier)))];

interface Box {
  x: number;
  y: number;
  size: number;
}

/** The area of the overlap of two squares, as a share of the smaller one. */
function overlapShare(a: Box, b: Box): number {
  const w = Math.min(a.x + a.size / 2, b.x + b.size / 2) - Math.max(a.x - a.size / 2, b.x - b.size / 2);
  const h = Math.min(a.y + a.size / 2, b.y + b.size / 2) - Math.max(a.y - a.size / 2, b.y - b.size / 2);
  if (w <= 0 || h <= 0) return 0;
  return (w * h) / (Math.min(a.size, b.size) ** 2);
}

/** What share of a thing is covered by the things lying over it (a close upper estimate: the sum of the overlaps). */
export function covered(box: Box, over: Box[]): number {
  return Math.min(1, over.reduce((sum, o) => sum + overlapShare(box, o) * (Math.min(box.size, o.size) ** 2) / (box.size ** 2), 0));
}

/**
 * The things of a picture: the one to find, and others from the same place.
 * The one to find lies somewhere under the others, never covered more than
 * the step allows.
 */
export function layout(scene: SceneId, tier: number, rnd: Rnd, targetId: string): Placed[] {
  const step = stepOf(tier);
  const pool = SCENE_BY_ID.get(scene)!.things.filter((id) => id !== targetId);
  const margin = 3;
  const sizeOf = () => step.size * (0.92 + rnd() * 0.16);
  const spot = (size: number): Box => ({
    x: margin + size / 2 + rnd() * (PICTURE_W - 2 * margin - size),
    y: margin + size / 2 + rnd() * (PICTURE_H - 2 * margin - size),
    size,
  });
  const placed: Box[] = [];
  const out: Placed[] = [];
  const room = (b: Box, allowed: number) => placed.every((p) => overlapShare(b, p) <= allowed);

  // the one to find goes first (so that it is below the others)
  let target = spot(sizeOf());
  for (let i = 0; i < 40 && (target.x < 14 || target.x > PICTURE_W - 14 || target.y < 10 || target.y > PICTURE_H - 10) && tier > 1; i++) target = spot(sizeOf());
  placed.push(target);
  out.push({ id: targetId, x: target.x, y: target.y, size: target.size, flip: false, target: true });

  // the others: each tries many places, with less and less room asked for
  const used: string[] = [];
  for (let n = 1; n < step.count; n++) {
    const unused = pool.filter((id) => !used.includes(id));
    const id = step.repeats && unused.length === 0 ? pool[Math.floor(rnd() * pool.length)] : unused.length ? unused[Math.floor(rnd() * unused.length)] : pool[Math.floor(rnd() * pool.length)];
    used.push(id);
    const size = sizeOf();
    let box: Box | null = null;
    for (let attempt = 0; attempt < 400 && !box; attempt++) {
      const b = spot(size);
      const allowed = step.overlap * Math.min(1, 0.4 + attempt / 200);
      const hidesTarget = covered(target, [...placed.slice(1), b].filter((p) => overlapShare(target, p) > 0)) > 1 - step.visible;
      if (!hidesTarget && room(b, allowed)) box = b;
    }
    // no room at all: the thing is left out (a very crowded picture)
    if (!box) continue;
    placed.push(box);
    out.push({ id, x: box.x, y: box.y, size: box.size, flip: rnd() < 0.5, target: false });
  }
  return out;
}

/** What is in sight of the one to find: the share of it that is not covered. */
export function visibleShare(items: Placed[]): number {
  const t = items.find((i) => i.target)!;
  const over = items.filter((i) => !i.target);
  return 1 - covered(t, over);
}

/** A thing exists (its picture can be found): for the unit tests. */
export const known = (id: string): boolean => {
  try {
    thing(id);
    return true;
  } catch {
    return false;
  }
};
