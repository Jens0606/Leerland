// "Whose sound is it?": a short game. The animal calls that the zoo already makes (sounds.ts) are written down as words (Roar! Baa! Quack!),
// and the child picks the animal that makes it from three. The wrong animals make a quite different kind of sound, so only one answer is right.
// Pure: the questions come from a random function and the species list.
import { SPECIES } from './data';
import { callFor, type CallKind } from './sounds';
import type { Species } from './types';

export const SOUND_ROUNDS = 5;

/** Calls that sound alike are in one family, and the wrong options never come from the family of the right one. */
const FAMILY: Record<CallKind, string> = {
  roar: 'big', growl: 'big', grunt: 'big', meow: 'big', oink: 'big', snuffle: 'big',
  bark: 'dog', howl: 'dog', laugh: 'dog',
  chirp: 'bird', hoot: 'bird', screech: 'bird', squawk: 'bird', quack: 'bird', honk: 'bird',
  moo: 'herd', bleat: 'herd', neigh: 'herd', bray: 'herd',
  hiss: 'hiss', ribbit: 'frog', splash: 'water', whistle: 'water', whalesong: 'water',
  chatter: 'small', squeak: 'small', buzz: 'small', trumpet: 'trumpet',
};

export interface SoundQuestion {
  call: CallKind;
  correct: Species;
  /** three animals, the right one among them */
  options: Species[];
  correctIndex: number;
}

const pickOf = <T>(list: readonly T[], rnd: () => number): T => list[Math.min(list.length - 1, Math.floor(rnd() * list.length))];

/** One question. `owned` are the kinds in the child's zoo (preferred for the right answer); `recent` are ids to avoid. Null when there are too few kinds. */
export function soundQuestion(rnd: () => number, owned: readonly string[] = [], recent: readonly string[] = [], pool: readonly Species[] = SPECIES): SoundQuestion | null {
  const usable = pool.filter((s) => s.group !== 'prehistoric');
  const mine = usable.filter((s) => owned.includes(s.id) && !recent.includes(s.id));
  const any = usable.filter((s) => !recent.includes(s.id));
  const from = mine.length ? mine : any.length ? any : usable;
  if (!from.length) return null;
  const correct = pickOf(from, rnd);
  const call = callFor(correct);
  const fam = FAMILY[call];
  // two wrong animals of two different families (and not of the right one's)
  const others = usable.filter((s) => FAMILY[callFor(s)] !== fam);
  const wrong: Species[] = [];
  const used = new Set<string>([fam]);
  const ownedOthers = others.filter((s) => owned.includes(s.id));
  for (let tries = 0; tries < 80 && wrong.length < 2; tries++) {
    const src = ownedOthers.length > 4 && rnd() < 0.5 ? ownedOthers : others;
    if (!src.length) break;
    const s = pickOf(src, rnd);
    const f = FAMILY[callFor(s)];
    if (used.has(f) || wrong.includes(s)) continue;
    used.add(f);
    wrong.push(s);
  }
  if (wrong.length < 2) return null;
  const options = [...wrong];
  const at = Math.min(2, Math.floor(rnd() * 3));
  options.splice(at, 0, correct);
  return { call, correct, options, correctIndex: at };
}

/** The stars for a finished round of the game: how many were right first time. */
export function soundStars(firstTry: number, total = SOUND_ROUNDS): 1 | 2 | 3 {
  if (firstTry >= total - 1) return 3;
  return firstTry >= Math.ceil(total / 2) ? 2 : 1;
}
