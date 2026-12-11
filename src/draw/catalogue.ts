// What a child is offered to draw and to colour, by grade band.
//
// The simple pictures (the emoji set, and the lessons of levels 1–3) suit the
// youngest. The detailed pictures (level 4, see art/) are for the older
// children: they are drawn step by step AND coloured in on a big page.
import type { GradeBand } from '../levels';
import { ARTS, ART_BY_ID, THEMES } from './art';
import { LESSONS, type Lesson } from './lessons';

export type Gender = 'girl' | 'boy' | 'other' | undefined;

export const ALL_LESSONS: Lesson[] = [...LESSONS, ...ARTS];
export const LESSON_BY_ID = new Map(ALL_LESSONS.map((l) => [l.id, l]));
export { ART_BY_ID, THEMES };

/** Lessons the child sees, in order: Grade 1 only the easier ones first, the oldest the detailed ones first. */
export function lessonsFor(gender: Gender, age: GradeBand): Lesson[] {
  const order: Record<GradeBand, number[]> = { '1': [1, 2, 3], '2-3': [2, 1, 3, 4], '4-5': [4, 3, 2, 1], '6-7': [4, 3, 2, 1] };
  const levels = order[age];
  const likes: Record<string, string[]> = {
    girl: ['unicorn', 'butterfly', 'flower', 'heart', 'cat', 'rabbit', 'ladybird', 'bird'],
    boy: ['car', 'rocket', 'dinosaur', 'train', 'boat', 'lion', 'whale', 'dog'],
    other: [],
  };
  const mine = likes[gender ?? 'other'];
  const rank = (l: Lesson): number => {
    const i = mine.indexOf(l.id);
    return i < 0 ? 99 : i;
  };
  return ALL_LESSONS.filter((l) => levels.includes(l.level)).sort((a, b) => levels.indexOf(a.level) - levels.indexOf(b.level) || rank(a) - rank(b));
}

/** Do the detailed colouring pages come before the simple ones? (Only the youngest start with the simple ones.) */
export const detailedFirst = (age: GradeBand): boolean => age !== '1';

/**
 * The groups of simple pictures that are still offered to the older children: animals, plants, sky and vehicles
 * have something to colour in. A ball, a tool or a musical note is just a blob, so the older ones do not get those.
 */
const OLDER_SIMPLE = new Set(['wild', 'farm', 'birds', 'sea', 'flowers', 'fairy', 'space', 'cars', 'go']);
export const simpleGroupFor = (id: string, age: GradeBand): boolean => age === '1' || OLDER_SIMPLE.has(id);
/** Are the detailed colouring pages shown at all (all the grades get them now: there is no age level under Grade 1)? */
export const detailedShown = (_age: GradeBand): boolean => true;
