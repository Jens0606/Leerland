// What batch 6 (part a: walls and moving pens) keeps in `zoo.extra.b6a`. Only the walls that the child changed are kept: a fence tile with
// no entry is a basic wall in its own colour. Read safely: anything odd is dropped.

/** The look of one fence tile: its level (1 basic wood .. 5 glass and steel) and its colour (an index of the wall palette, 0 = natural). */
export interface WallMark { l: number; c: number }

export interface B6A {
  /** fence tile key ("x,y") to its mark */
  walls: Record<string, WallMark>;
  /** counters: walls upgraded (tiles), pens moved */
  upgraded: number;
  moved: number;
}

export const WALL_MAX = 5;
export const WALL_COLOURS = 10;
export const newB6A = (): B6A => ({ walls: {}, upgraded: 0, moved: 0 });

const TILE = /^-?\d{1,4},-?\d{1,4}$/;
const int = (v: unknown, lo: number, hi: number): number => (typeof v === 'number' && Number.isFinite(v) ? Math.max(lo, Math.min(hi, Math.floor(v))) : lo);

export function mendB6A(raw: unknown): B6A {
  const b = newB6A();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return b;
  const r = raw as Partial<B6A>;
  if (r.walls && typeof r.walls === 'object' && !Array.isArray(r.walls)) {
    let n = 0;
    for (const [k, v] of Object.entries(r.walls)) {
      if (n >= 20000) break;
      if (!TILE.test(k) || !v || typeof v !== 'object') continue;
      b.walls[k] = { l: int((v as WallMark).l, 1, WALL_MAX), c: int((v as WallMark).c, 0, WALL_COLOURS - 1) };
      n++;
    }
  }
  b.upgraded = int(r.upgraded, 0, 99999999);
  b.moved = int(r.moved, 0, 99999999);
  return b;
}
