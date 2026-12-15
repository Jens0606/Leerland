// The "move pen" mode of the zoo screen as a small controller (batch 6, part a): which pen is lifted, where it hangs now, whether it can be put down
// there (and why not), the copy of the zoo to draw while the child drags it, and the quarter turns. The screen (view.ts) only passes the finger to it.
import { buildLayout, layoutOf, type Layout } from './layout';
import { check, homeSpot, isPlan, mapTile, planMove, turnSpot, viewOf, boxAfter, type MovePlan, type MoveWhy, type Spot } from './b6a-move';
import type { Zoo } from './types';

export interface MoveScene {
  zoo: Zoo;
  L: Layout;
  /** where the pen hangs now (the tiles it covers) and where it was lifted from */
  lift: { tiles: Array<[number, number]>; from: Array<[number, number]>; ok: boolean };
}

export interface MoveCtl {
  active(): boolean;
  /** picks a pen up; says why not when it cannot be moved */
  start(exId: number): MoveWhy | null;
  exId(): number;
  spot(): Spot;
  plan(): MovePlan | null;
  /** the reason the pen cannot be put down here (null: it can) */
  why(): MoveWhy | null;
  setSpot(s: Spot): void;
  /** the middle of the pen goes to this tile */
  centreOn(x: number, y: number): void;
  /** moves the pen by a number of tiles from the spot it had when a drag began */
  dragFrom(base: Spot, dx: number, dy: number): void;
  covers(x: number, y: number): boolean;
  turn(): void;
  scene(): MoveScene | null;
  cancel(): void;
}

const keyOf = (s: Spot): string => `${s.ox},${s.oy},${s.rot}`;

export function createMove(getZoo: () => Zoo): MoveCtl {
  let plan: MovePlan | null = null;
  let id = -1;
  let at: Spot = { ox: 0, oy: 0, rot: 0 };
  let cached: { key: string; rev: number; scene: MoveScene; why: MoveWhy | null } | null = null;
  const tilesOf = (p: MovePlan, s: Spot): Array<[number, number]> => { const f = mapTile(p, s); return [...p.inner.map(([x, y]) => f(x, y)), ...p.walls.map((t) => f(t.x, t.y))]; };
  function build(): { scene: MoveScene; why: MoveWhy | null } | null {
    if (!plan) return null;
    const zoo = getZoo();
    const k = keyOf(at);
    if (cached && cached.key === k && cached.rev === zoo.rev) return cached;
    const why = check(zoo, layoutOf(zoo), plan, at);
    const view = viewOf(zoo, plan, at);
    // (the layout of the copy is worked out once for each place the pen hangs at, not for each frame)
    const scene: MoveScene = {
      zoo: view, L: buildLayout(view),
      lift: { tiles: tilesOf(plan, at), from: tilesOf(plan, homeSpot(plan)), ok: why === null },
    };
    cached = { key: k, rev: zoo.rev, scene, why };
    return cached;
  }
  return {
    active: () => plan !== null,
    start(exId) {
      const zoo = getZoo();
      const p = planMove(zoo, layoutOf(zoo), exId);
      if (!isPlan(p)) return p.why;
      plan = p;
      id = exId;
      at = homeSpot(p);
      cached = null;
      return null;
    },
    exId: () => id,
    spot: () => ({ ...at }),
    plan: () => plan,
    why: () => build()?.why ?? null,
    setSpot(s) { at = { ox: s.ox, oy: s.oy, rot: ((s.rot % 4) + 4) % 4 }; },
    centreOn(x, y) {
      if (!plan) return;
      const b = boxAfter(plan, at.rot);
      at = { ...at, ox: x - Math.floor((b.w - 1) / 2), oy: y - Math.floor((b.h - 1) / 2) };
    },
    dragFrom(base, dx, dy) { at = { ...base, ox: base.ox + dx, oy: base.oy + dy }; },
    covers(x, y) {
      if (!plan) return false;
      const b = boxAfter(plan, at.rot);
      return x >= at.ox && y >= at.oy && x < at.ox + b.w && y < at.oy + b.h;
    },
    turn() { if (plan) at = turnSpot(plan, at); },
    scene: () => build()?.scene ?? null,
    cancel() { plan = null; id = -1; cached = null; },
  };
}
