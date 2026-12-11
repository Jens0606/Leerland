// The school subjects of the report card (the learning areas of CAPS, as closely as a play app can),
// and which game belongs to which. Written against the NAMES of the subject islands (maths, english,
// afrikaans, zulu, science, biology, technology, geography, history, social, lifeskills, arts,
// reading, thinking, bible) and not against the list of islands, so it keeps working when islands change.
import type { Lang } from '../i18n';

export type MarkSubject =
  | 'afrikaans' | 'english' | 'zulu' | 'maths' | 'science' | 'biology' | 'technology'
  | 'geography' | 'history' | 'social' | 'lifeskills' | 'arts' | 'thinking' | 'bible';

/** In the order of the report card. */
export const MARK_SUBJECTS: readonly MarkSubject[] = [
  'afrikaans', 'english', 'zulu', 'maths', 'science', 'biology', 'technology',
  'geography', 'history', 'social', 'lifeskills', 'arts', 'thinking', 'bible',
];

export const MARK_SUBJECT_NAME: Record<MarkSubject, Record<Lang, string>> = {
  afrikaans: { af: 'Afrikaans', en: 'Afrikaans' },
  english: { af: 'Engels', en: 'English' },
  zulu: { af: 'isiZulu', en: 'isiZulu' },
  maths: { af: 'Wiskunde', en: 'Mathematics' },
  science: { af: 'Natuurwetenskappe', en: 'Natural Sciences' },
  biology: { af: 'Lewenswetenskappe', en: 'Life Sciences' },
  technology: { af: 'Tegnologie', en: 'Technology' },
  geography: { af: 'Aardrykskunde', en: 'Geography' },
  history: { af: 'Geskiedenis', en: 'History' },
  social: { af: 'Sosiale Wetenskappe', en: 'Social Sciences' },
  lifeskills: { af: 'Lewensvaardighede', en: 'Life Skills' },
  arts: { af: 'Kreatiewe Kunste', en: 'Creative Arts' },
  thinking: { af: 'Dink', en: 'Thinking' },
  bible: { af: 'Bybel', en: 'Bible' },
};

export const isMarkSubject = (x: string): x is MarkSubject => (MARK_SUBJECTS as readonly string[]).includes(x);

/** A picture (Noto emoji name) for each subject. */
export const MARK_SUBJECT_PIC: Record<MarkSubject, string> = {
  afrikaans: 'books', english: 'speech-balloon', zulu: 'handshake', maths: 'abacus', science: 'test-tube', biology: 'seedling',
  technology: 'gear', geography: 'compass', history: 'classical-building', social: 'mountain', lifeskills: 'soap',
  arts: 'artist-palette', thinking: 'brain', bible: 'open-book',
};

/** The deep courses of the Learning Island, each in its subject. */
const DEEP: Record<string, MarkSubject> = {
  body: 'biology', space: 'science', earth: 'science', science: 'science', tech: 'technology',
  sa: 'social', history: 'history', geography: 'geography', maths: 'maths', english: 'english', afrikaans: 'afrikaans', life: 'lifeskills',
};

const BY_GAME: Record<string, MarkSubject> = {};
const put = (s: MarkSubject, ...games: string[]) => games.forEach((g) => (BY_GAME[g] = s));
put('maths', 'drill', 'wordsum', 'measureit', 'graphs', 'digits', 'count', 'compare', 'plus', 'patterns', 'sums', 'tables', 'fractions', 'clock', 'money', 'stories', 'puzzles', 'measure', 'shapes3d');
put('science', 'science', 'earth', 'space');
put('biology', 'animals', 'body', 'nature');
put('technology', 'cars');
put('geography', 'geo', 'maps');
put('history', 'history');
put('social', 'sa', 'culture');
put('lifeskills', 'life');
put('arts', 'music', 'art');
put('zulu', 'zulu');
put('bible', 'bible');
put('english', 'gap', 'listen', 'name', 'readaloud', 'sentence', 'spell', 'vocab');
/** games of the home language: the language the child played in decides */
const HOME_LANGUAGE = new Set(['language', 'words', 'letters', 'first', 'search', 'last', 'build', 'common', 'freehand', 'write', 'hear', 'read', 'cursive', 'joinwrite', 'penpattern']);
/** island names that are, or used to be, the name of a subject */
const BY_ISLAND: Record<string, MarkSubject | 'home'> = { numbers: 'maths', thinking: 'thinking', english: 'english', bible: 'bible', letters: 'home', story: 'home', reading: 'home' };

/** The subject of a game, or null (games for fun, and games of no subject). `lang` is the language the round was played in. */
export function markSubjectOf(game: string, island: string | undefined, lang: Lang): MarkSubject | null {
  if (game.startsWith('deep-')) return DEEP[game.slice(5)] ?? null;
  const home = (): MarkSubject => (lang === 'af' ? 'afrikaans' : 'english');
  if (BY_GAME[game]) return BY_GAME[game];
  if (HOME_LANGUAGE.has(game)) return home();
  if (island && isMarkSubject(island)) return island;
  const viaIsland = island ? BY_ISLAND[island] : undefined;
  if (viaIsland) return viaIsland === 'home' ? home() : viaIsland;
  return null;
}

/** The island that belongs to a subject's offline tasks: the island named like the subject (or its old name). */
export function subjectOfIsland(island: string): MarkSubject | null {
  if (isMarkSubject(island)) return island;
  const old = BY_ISLAND[island];
  return old && old !== 'home' ? old : null;
}
