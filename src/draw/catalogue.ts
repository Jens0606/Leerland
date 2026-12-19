// What a child is offered to draw and to colour, by grade band.
//
// The simple pictures (the emoji set, and the lessons of levels 1–3) suit the
// youngest. The detailed pictures (level 4, see art/) are for the older
// children: they are drawn step by step AND coloured in on a big page.
import type { GradeBand } from '../levels';
import { ARTS, ART_BY_ID, THEMES } from './art';
import { LESSONS, type Lesson } from './lessons';
import { COLOURING_MIN_REGIONS, REGIONS } from './complexity';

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

/** Does a detailed picture have enough closed areas to be a colouring page (see docs/colouring-complexity.md)? */
export const isColourable = (l: Lesson): boolean => (REGIONS[l.id] ?? 0) >= COLOURING_MIN_REGIONS;

export interface ColourTab {
  id: string;
  af: string;
  en: string;
  pic: string;
  items: Lesson[];
}

/** A theme needs this many complex pictures to be a tab of its own; the few left over share one tab. */
export const MIN_TAB = 4;

/**
 * The tabs of the colouring list. Only complex pictures are offered, to every grade (Grade 1 too); the plain
 * icons of the picture set and the simple lessons are not colouring pages. A theme with too few complex pictures
 * left gives them to the last tab, "More pictures".
 */
export function colouringTabs(): ColourTab[] {
  const tabs: ColourTab[] = [];
  const rest: Lesson[] = [];
  for (const t of THEMES) {
    const items = t.items.filter(isColourable);
    if (items.length >= MIN_TAB) tabs.push({ ...t, items });
    else rest.push(...items);
  }
  if (rest.length) tabs.push({ id: 'more', af: 'Nog mooi prente', en: 'More pictures', pic: 'framed-picture', items: rest });
  return tabs;
}

/** The colouring pages of the whole catalogue, in tab order. */
export const COLOURING_PAGES = (): Lesson[] => colouringTabs().flatMap((t) => t.items);

