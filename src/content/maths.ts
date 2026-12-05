// What the number games say that is not a fixed sentence: the names of the
// times on a clock, the names of fractions, and the pieces the word sums are
// put together from. Kept apart from the games so that the list of voice
// clips can be made from it.
import { SAY, type Lang } from '../i18n';

// ----- the clock -----

/** A time on a clock with hands: hour 1 to 12, minutes 0 to 59. */
export interface Time {
  h: number;
  m: number;
}

const WORDS: Record<Lang, string[]> = {
  af: ['', 'een', 'twee', 'drie', 'vier', 'vyf', 'ses', 'sewe', 'agt', 'nege', 'tien', 'elf', 'twaalf'],
  en: ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'],
};
const next = (hour: number) => (hour % 12) + 1;

/** True for the times that have a name: the full hour, half past, quarter past and quarter to. */
export const isNamed = (x: Time) => x.m % 15 === 0;

/**
 * The time in words, as it is shown ("half 4", "quarter to 4") or, with
 * `spoken`, as the voice is given it ("half vier"). In Afrikaans "half vier"
 * is half past three.
 */
export function timeName(x: Time, l: Lang, spoken = false): string {
  const n = (hour: number) => (spoken ? WORDS[l][hour] : String(hour));
  if (l === 'af') {
    if (x.m === 0) return spoken ? `${n(x.h)} uur` : `${x.h}-uur`;
    if (x.m === 30) return `half ${n(next(x.h))}`;
    if (x.m === 15) return `kwart oor ${n(x.h)}`;
    return `kwart voor ${n(next(x.h))}`;
  }
  if (x.m === 0) return `${n(x.h)} o'clock`;
  if (x.m === 30) return `half past ${n(x.h)}`;
  if (x.m === 15) return `quarter past ${n(x.h)}`;
  return `quarter to ${n(next(x.h))}`;
}

/** Every time that has a name, for the list of voice clips. */
export function namedTimes(): Time[] {
  const out: Time[] = [];
  for (let hour = 1; hour <= 12; hour++) for (const m of [0, 15, 30, 45]) out.push({ h: hour, m });
  return out;
}

// ----- fractions -----

export interface Frac {
  n: number;
  d: number;
}

/** The fractions that have a name the voice can say. */
export const NAMED: Record<Lang, Record<string, string>> = {
  af: { '1/2': 'een halwe', '1/3': 'een derde', '2/3': 'twee derdes', '1/4': 'een kwart', '3/4': 'drie kwarte' },
  en: { '1/2': 'one half', '1/3': 'one third', '2/3': 'two thirds', '1/4': 'one quarter', '3/4': 'three quarters' },
};
/** How "a half of" is said in "How much is half of 8?". */
export const HALF_OF: Record<Lang, string> = { af: 'die helfte', en: 'half' };

// ----- word sums -----

/** The animals the stories are about: a word id, and "The monkey has" in each language. */
export const WHO: Array<{ id: string; af: string; en: string }> = [
  { id: 'monkey', af: 'Die aap het', en: 'The monkey has' },
  { id: 'lion', af: 'Die leeu het', en: 'The lion has' },
  { id: 'elephant', af: 'Die olifant het', en: 'The elephant has' },
  { id: 'zebra', af: 'Die sebra het', en: 'The zebra has' },
  { id: 'owl', af: 'Die uil het', en: 'The owl has' },
  { id: 'penguin', af: 'Die pikkewyn het', en: 'The penguin has' },
  { id: 'giraffe', af: 'Die kameelperd het', en: 'The giraffe has' },
  { id: 'tortoise', af: 'Die skilpad het', en: 'The tortoise has' },
];

/** What they have: a word id (for the picture) and the word for more than one. */
export const THINGS: Array<{ id: string; af: string; en: string }> = [
  { id: 'apple', af: 'appels', en: 'apples' },
  { id: 'banana', af: 'piesangs', en: 'bananas' },
  { id: 'nut', af: 'neute', en: 'nuts' },
  { id: 'ball', af: 'balle', en: 'balls' },
  { id: 'book', af: 'boeke', en: 'books' },
  { id: 'flower', af: 'blomme', en: 'flowers' },
  { id: 'egg', af: 'eiers', en: 'eggs' },
  { id: 'carrot', af: 'wortels', en: 'carrots' },
  { id: 'star', af: 'sterre', en: 'stars' },
  { id: 'pencil', af: 'potlode', en: 'pencils' },
  { id: 'feather', af: 'vere', en: 'feathers' },
  { id: 'rock', af: 'klippe', en: 'rocks' },
  { id: 'orange', af: 'lemoene', en: 'oranges' },
  { id: 'balloon', af: 'ballonne', en: 'balloons' },
  { id: 'fish', af: 'visse', en: 'fish' },
  { id: 'strawberry', af: 'aarbeie', en: 'strawberries' },
];

export type StoryKind = 'add' | 'sub' | 'basket' | 'more' | 'baskets' | 'share' | 'twoStep' | 'basketsLost' | 'timesAsMany' | 'pack';

/** A piece of a story: words (shown and spoken), a number, or a full stop or comma (shown only). */
export type Seg = string | number;
const MARKS = new Set(['.', ',']);
export const isMark = (s: Seg) => typeof s === 'string' && MARKS.has(s);

/** The pieces of each kind of story. `n` are its numbers, in the order they appear. */
export function storySegs(kind: StoryKind, l: Lang, who: string, things: string, n: number[]): Seg[] {
  const together = SAY.howManyTogether[l], left = SAY.howManyLeft[l];
  const af = l === 'af';
  switch (kind) {
    case 'add':
      return af ? [who, n[0], things, 'en kry nog', n[1], 'by.', together] : [who, n[0], things, 'and gets', n[1], 'more.', together];
    case 'sub':
      return af ? [who, n[0], things, 'en gee', n[1], 'weg.', left] : [who, n[0], things, 'and gives', n[1], 'away.', left];
    case 'basket':
      return af
        ? ['Daar is', n[0], things, 'in die mandjie en', n[1], 'op die tafel.', 'Hoeveel is daar altesaam?']
        : ['There are', n[0], things, 'in the basket and', n[1], 'on the table.', 'How many are there altogether?'];
    case 'more':
      return af
        ? ['Daar is', n[0], things, 'in die mandjie en', n[1], 'op die tafel.', 'Hoeveel meer is in die mandjie?']
        : ['There are', n[0], things, 'in the basket and', n[1], 'on the table.', 'How many more are in the basket?'];
    case 'baskets':
      return af
        ? ['Daar is', n[0], 'mandjies.', 'In elke mandjie is', n[1], things, '.', together]
        : ['There are', n[0], 'baskets.', 'In each basket there are', n[1], things, '.', together];
    case 'share':
      return af
        ? [n[0], things, 'word gelyk tussen', n[1], 'maats verdeel.', 'Hoeveel kry elke maat?']
        : [n[0], things, 'are shared equally among', n[1], 'friends.', 'How many does each friend get?'];
    case 'twoStep':
      return af
        ? [who, n[0], things, ',', 'kry nog', n[1], 'by en gee', n[2], 'weg.', left]
        : [who, n[0], things, ',', 'gets', n[1], 'more and gives', n[2], 'away.', left];
    case 'basketsLost':
      return af
        ? ['Daar is', n[0], 'mandjies.', 'In elke mandjie is', n[1], things, '.', n[2], 'raak weg.', left]
        : ['There are', n[0], 'baskets.', 'In each basket there are', n[1], things, '.', n[2], 'get lost.', left];
    case 'timesAsMany':
      return af
        ? [who, n[0], things, '.', "'n Maat het", n[1], 'keer soveel.', 'Hoeveel het hulle saam?']
        : [who, n[0], things, '.', 'A friend has', n[1], 'times as many.', 'How many do they have together?'];
    default:
      return af
        ? [who, n[0], things, 'en kry nog', n[1], 'by.', 'Alles word gelyk in', n[2], 'mandjies gepak.', 'Hoeveel is in elke mandjie?']
        : [who, n[0], things, 'and gets', n[1], 'more.', 'They are all packed equally into', n[2], 'baskets.', 'How many are in each basket?'];
  }
}

const KINDS: StoryKind[] = ['add', 'sub', 'basket', 'more', 'baskets', 'share', 'twoStep', 'basketsLost', 'timesAsMany', 'pack'];
/** The kinds of story that are about one of the animals. */
export const WITH_WHO = new Set<StoryKind>(['add', 'sub', 'twoStep', 'timesAsMany', 'pack']);

/** Every piece of words a story can have, for the list of voice clips. */
export function storyClips(l: Lang): string[] {
  const out = new Set<string>();
  for (const kind of KINDS) {
    for (const s of storySegs(kind, l, WHO[0][l], THINGS[0][l], [2, 3, 4])) if (typeof s === 'string' && !isMark(s)) out.add(s);
  }
  for (const w of WHO) out.add(w[l]);
  for (const x of THINGS) out.add(x[l]);
  return [...out];
}

