// A detailed picture takes real work to build (its patterns are cut to its shapes, lines behind other shapes are
// hidden): all of them together froze the screen for seconds when the drawing code loaded. So the catalogue knows
// every picture's name from the start, and a picture is built only when it is first opened.
import type { Lesson, Piece } from '../lessons';

/** What the list needs before a picture is built: its id and its name in both languages. */
export type Meta = [id: string, af: string, en: string];

/** One picture, built by `build` the first time its steps are asked for. */
export function lazyLesson([id, af, en]: Meta, size: number, build: () => Lesson): Lesson {
  let built: Lesson | null = null;
  return {
    id, af, en, level: 4, size,
    get steps(): Piece[][] {
      built ??= checked(build(), id);
      return built.steps;
    },
  };
}

/** A file's pictures, built together the first time any of them is opened; `build` returns them in the order of `meta`. */
export function lazyScenes(meta: Meta[], build: () => Lesson[], size: number): Lesson[] {
  let built: Lesson[] | null = null;
  return meta.map(([id, af, en], i) => ({
    id, af, en, level: 4 as const, size,
    get steps(): Piece[][] {
      built ??= build();
      return checked(built[i], id).steps;
    },
  }));
}

const checked = (l: Lesson | undefined, id: string): Lesson => {
  if (!l || l.id !== id) throw new Error(`picture ${id}: built as ${l?.id ?? 'nothing'} (the names in lazy.ts are out of step)`);
  return l;
};
