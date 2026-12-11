// Deep courses: lessons followed by harder questions, for the older children (and gentler ones for 6–8).
// A COURSE is one subject (body, space, science, history ...). It is a list of UNITS. A unit is a short
// lesson of a few pages (skippable) and a bank of questions on exactly what the lesson taught. The 100
// levels of the subject are spread over its units: the first level of a unit offers the lesson
// (with a Skip button), the next levels of the unit ask more and more difficult questions from the bank.
import type { Both } from '../knowledge-kit';

export type { Both };
export type Ages = '6-8' | '9-11';

/** A picture drawn as SVG on a page of 400 × 300, and the parts a child can tap to learn about them. */
export interface Diagram {
  /** the inside of an <svg viewBox="0 0 400 300"> (no <svg> tag, no scripts, no text: labels are added by the app from `parts`) */
  svg: string;
  /** hotspots: x, y in the 400 × 300 space; the app draws a numbered dot there and shows name + info on tap */
  parts: Array<{ id: string; x: number; y: number; name: Both; info: Both }>;
}

export interface Page {
  title: Both;
  /** 30–90 words per language for 9–11, 15–50 for 6–8: clear, accurate, friendly, no baby talk; short paragraphs */
  text: Both;
  /** an emoji picture of the picture set (Noto names, see node_modules/@iconify-json/noto/icons.json) */
  pic?: string;
  /** a diagram to explore (use for anatomy, cells, machines, maps, cycles ...) */
  diagram?: Diagram;
  /** one surprising fact shown in a box ("Did you know?") */
  fun?: Both;
}

/** A question with one right answer and explicit wrong answers that are plausible but clearly wrong. */
export interface Ask {
  q: Both;
  a: Both;
  /** 3 wrong answers per language (exactly three) */
  wrong: [Both, Both, Both];
  /** shown after the answer: why it is so (one or two sentences) */
  why?: Both;
  /** 1 = recall straight from the lesson … 5 = needs reasoning across the lesson or beyond it */
  hard: 1 | 2 | 3 | 4 | 5;
  /** a picture to show with the question (emoji name) */
  pic?: string;
}

/** Where the national curriculum (CAPS) asks for what a unit teaches. */
export interface CapsRef {
  /** the school grade: 1–7 (R is 0) */
  grade: number;
  /** the term of the school year, 1–4, when the curriculum names one */
  term?: 1 | 2 | 3 | 4;
  /** the CAPS subject: 'Mathematics', 'Natural Sciences and Technology', 'Social Sciences', 'English Home Language', 'Afrikaans Huistaal', 'Life Skills' */
  subject: string;
  /** the topic or content area as the CAPS names it, in English (for example 'Fractions', 'Life and Living: Plants') */
  topic: string;
}

export interface Unit {
  id: string;
  title: Both;
  /** one line that makes a child want to open it */
  blurb: Both;
  /** emoji picture for the unit on the level map */
  pic: string;
  /** which ages meet this unit: 6-8 units are gentler and shorter; 9-11 units go deep */
  ages: Ages[];
  /** the CAPS topics that this unit covers (for the coverage view in the parents' report) */
  caps?: CapsRef[];
  pages: Page[];
  /** at least 24 for a 9–11 unit (hard 1–5 spread: about 4/6/6/5/3), at least 14 for a 6–8-only unit */
  asks: Ask[];
}

export interface Course {
  /** body | space | earth | science | tech | sa | history */
  id: string;
  title: Both;
  pic: string;
  units: Unit[];
}

export const B = (af: string, en: string): Both => ({ af, en });
