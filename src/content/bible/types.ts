// The Bible island: stories in the order of the Bible, each told in scenes (a
// picture and some words) and followed by questions.
import type { Lang } from '../../i18n';

export type Both = Record<Lang, string>;

/** The place a scene is set in: its sky and ground. */
export type Sky =
  | 'day' | 'dawn' | 'dusk' | 'night' | 'storm' | 'desert' | 'sea' | 'water'
  | 'garden' | 'field' | 'mountain' | 'city' | 'indoor' | 'temple' | 'cave' | 'fire' | 'heaven' | 'dark';

export type Move = 'bob' | 'sway' | 'float' | 'pulse' | 'walk';

/** One thing in a picture: [picture, x, y, size, flags]. x and y are percentages of the scene, the size a percentage of its width. */
export interface Actor {
  pic: string;
  x: number;
  y: number;
  size: number;
  flip?: boolean;
  move?: Move;
}

export interface Scene {
  sky: Sky;
  actors: Actor[];
  text: Both;
}

/** 0 is for every child, 1 for the older two age groups, 2 for the oldest only. */
export type Hardness = 0 | 1 | 2;

export interface BibleQuestion {
  level: Hardness;
  ask: Both;
  right: Both;
  /** two or three wrong answers */
  wrong: Both[];
  /** a picture shown with the question */
  pic?: string;
}

export interface Era {
  id: string;
  title: Both;
  pic: string;
}

export interface Story {
  id: string;
  era: string;
  /** where it is in the Bible, as a parent can look it up (the facts come from there) */
  ref: string;
  title: Both;
  /** the picture on the map */
  cover: string;
  scenes: Scene[];
  questions: BibleQuestion[];
}
