// Short ways to write a story down.
import type { Actor, Both, Hardness, Move, BibleQuestion, Scene, Sky, Story } from './types';

const both = (p: [string, string]): Both => ({ af: p[0], en: p[1] });

/**
 * An actor: pic, x, y, size, and letters for the rest: 'f' faces the other way, and one of
 * b (bobs), s (sways), l (floats), p (pulses), w (walks to and fro).
 */
export function a(pic: string, x: number, y: number, size = 14, flags = ''): Actor {
  const move: Move | undefined = flags.includes('b') ? 'bob' : flags.includes('s') ? 'sway' : flags.includes('l') ? 'float' : flags.includes('p') ? 'pulse' : flags.includes('w') ? 'walk' : undefined;
  return { pic, x, y, size, ...(flags.includes('f') ? { flip: true } : {}), ...(move ? { move } : {}) };
}

/** A scene: where, who is in it, and what is said, in Afrikaans and in English. */
export function sc(sky: Sky, actors: Actor[], af: string, en: string): Scene {
  return { sky, actors, text: { af, en } };
}

/** A question: how hard, the question, the right answer, and the wrong ones (each as [af, en]). */
export function q(level: Hardness, ask: [string, string], right: [string, string], ...wrong: Array<[string, string]>): BibleQuestion {
  return { level, ask: both(ask), right: both(right), wrong: wrong.map(both) };
}

export function story(id: string, era: string, ref: string, title: [string, string], cover: string, scenes: Scene[], questions: BibleQuestion[]): Story {
  return { id, era, ref, title: both(title), cover, scenes, questions };
}
