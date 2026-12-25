// All the Bible stories, in the order of the Bible, and what the voice has to say for each.
import type { Lang } from '../../i18n';
import type { GradeBand } from '../../levels';
import { GENESIS_1 } from './genesis1';
import { GENESIS_2 } from './genesis2';
import { FATHERS_1 } from './fathers1';
import { FATHERS_2 } from './fathers2';
import { JOSEPH } from './joseph';
import { EXODUS_1 } from './exodus1';
import { EXODUS_2 } from './exodus2';
import { LAND } from './land';
import { SAMUEL_1 } from './samuel1';
import { SAMUEL_2 } from './samuel2';
import { KINGS_1 } from './kings1';
import { KINGS_2 } from './kings2';
import { KINGS_3 } from './kings3';
import { RETURN } from './return';
import { SONGS } from './songs';
import { PROPHETS_1 } from './prophets1';
import { PROPHETS_2 } from './prophets2';
import { BORN } from './born';
import { MINISTRY_1 } from './ministry1';
import { MINISTRY_2 } from './ministry2';
import { MINISTRY_3 } from './ministry3';
import { MINISTRY_4 } from './ministry4';
import { CROSS } from './cross';
import { CHURCH_1 } from './church1';
import { CHURCH_2 } from './church2';
import { LETTERS } from './letters';
import type { BibleQuestion, Era, Story } from './types';

export type { Actor, BibleQuestion, Both, Era, Hardness, Scene, Sky, Story } from './types';

/** The parts of the Bible, as the map shows them. */
export const ERAS: Era[] = [
  { id: 'begin', title: { af: 'Die begin', en: 'The beginning' }, pic: 'globe-showing-europe-africa' },
  { id: 'fathers', title: { af: 'Abraham, Isak en Jakob', en: 'Abraham, Isaac and Jacob' }, pic: 'bible-tent' },
  { id: 'joseph', title: { af: 'Josef', en: 'Joseph' }, pic: 'bible-robe' },
  { id: 'exodus', title: { af: 'Moses en Egipte', en: 'Moses and Egypt' }, pic: 'water-wave' },
  { id: 'wilderness', title: { af: 'In die woestyn', en: 'In the desert' }, pic: 'desert' },
  { id: 'land', title: { af: 'Die beloofde land', en: 'The promised land' }, pic: 'bible-houses' },
  { id: 'samuel', title: { af: 'Samuel, Saul en Dawid', en: 'Samuel, Saul and David' }, pic: 'harp' },
  { id: 'kings', title: { af: 'Konings en profete', en: 'Kings and prophets' }, pic: 'crown' },
  { id: 'return', title: { af: 'Terug huis toe', en: 'Coming home' }, pic: 'bible-wall' },
  { id: 'songs', title: { af: 'Liedere en wyse woorde', en: 'Songs and wise words' }, pic: 'musical-notes' },
  { id: 'prophets', title: { af: 'Die profete', en: 'The prophets' }, pic: 'bible-old-man' },
  { id: 'born', title: { af: 'Jesus word gebore', en: 'Jesus is born' }, pic: 'glowing-star' },
  { id: 'ministry', title: { af: 'Jesus leer en genees', en: 'Jesus teaches and heals' }, pic: 'bible-bread' },
  { id: 'cross', title: { af: 'Die kruis en die opstanding', en: 'The cross and the empty tomb' }, pic: 'bible-cross' },
  { id: 'church', title: { af: 'Die eerste kerk', en: 'The first church' }, pic: 'busts-in-silhouette' },
  { id: 'letters', title: { af: 'Briewe aan die kerke', en: 'Letters to the churches' }, pic: 'scroll' },
  { id: 'end', title: { af: 'Die einde en \'n nuwe begin', en: 'The end and a new beginning' }, pic: 'sparkles' },
];

export const STORIES: Story[] = [
  ...GENESIS_1, ...GENESIS_2, ...FATHERS_1, ...FATHERS_2, ...JOSEPH, ...EXODUS_1, ...EXODUS_2, ...LAND, ...SAMUEL_1, ...SAMUEL_2, ...KINGS_1, ...KINGS_2, ...KINGS_3, ...RETURN,
  ...SONGS, ...PROPHETS_1, ...PROPHETS_2, ...BORN, ...MINISTRY_1, ...MINISTRY_2, ...MINISTRY_3, ...MINISTRY_4, ...CROSS, ...CHURCH_1, ...CHURCH_2, ...LETTERS,
];

const BY_ID = new Map(STORIES.map((s) => [s.id, s]));

export const storyById = (id: string): Story | undefined => BY_ID.get(id);
export const storyNumber = (id: string): number => STORIES.findIndex((s) => s.id === id) + 1;

/** The questions a child of a grade band is asked: the youngest get the plainest, the oldest all of them. */
export function questionsFor(s: Story, age: GradeBand): BibleQuestion[] {
  const top = age === '1' ? 0 : age === '2-3' ? 1 : 2;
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
