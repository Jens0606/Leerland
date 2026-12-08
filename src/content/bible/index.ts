// All the Bible stories, in the order of the Bible, and what the voice has to say for each.
import type { Lang } from '../../i18n';
import type { AgeBand } from '../../levels';
import { GENESIS_1 } from './genesis1';
import type { BibleQuestion, Era, Story } from './types';

export type { Actor, BibleQuestion, Both, Era, Hardness, Scene, Sky, Story } from './types';

/** The parts of the Bible, as the map shows them. */
export const ERAS: Era[] = [
  { id: 'begin', title: { af: 'Die begin', en: 'The beginning' }, pic: 'globe-showing-europe-africa' },
];

export const STORIES: Story[] = [...GENESIS_1];

const BY_ID = new Map(STORIES.map((s) => [s.id, s]));

export const storyById = (id: string): Story | undefined => BY_ID.get(id);
export const storyNumber = (id: string): number => STORIES.findIndex((s) => s.id === id) + 1;

/** The questions a child of an age group is asked: the youngest get the plainest, the oldest all of them. */
export function questionsFor(s: Story, age: AgeBand): BibleQuestion[] {
  const top = age === '3-5' ? 0 : age === '6-8' ? 1 : 2;
  return s.questions.filter((x) => x.level <= top);
}

/** The name of the voice pack of a story: its clips are a file of their own. */
export const packOf = (s: Story): string => `bible/${s.id}`;

/** What the voice says for one story, in one language: its title, its scenes, its questions and answers. */
export function bibleClips(s: Story, lang: Lang): string[] {
  const out = [s.title[lang]];
  for (const sc of s.scenes) out.push(sc.text[lang]);
  for (const x of s.questions) {
    out.push(x.ask[lang], x.right[lang]);
    for (const w of x.wrong) out.push(w[lang]);
  }
  return [...new Set(out)];
}
