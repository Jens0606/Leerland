// Small helpers shared by the extra English units (english-30.ts and up).
// The lesson language is English only, so the same English text fills both the `af` and `en` fields.
import { B, type Ask, type Both, type CapsRef, type Diagram, type Page } from './kit';

export const T = (s: string): Both => B(s, s);
/** one question: hardness, question, right answer, three wrong answers, why */
export const k = (hard: Ask['hard'], q: string, a: string, w: [string, string, string], why: string, pic?: string): Ask => ({
  hard,
  q: T(q),
  a: T(a),
  wrong: [T(w[0]), T(w[1]), T(w[2])],
  why: T(why),
  ...(pic ? { pic } : {}),
});
/** one page */
export const pg = (title: string, text: string, extra: { pic?: string; fun?: string; diagram?: Diagram } = {}): Page => ({
  title: T(title),
  text: T(text),
  ...(extra.pic ? { pic: extra.pic } : {}),
  ...(extra.fun ? { fun: T(extra.fun) } : {}),
  ...(extra.diagram ? { diagram: extra.diagram } : {}),
});
/** a diagram: svg and parts [id, x, y, name, info] */
export const dg = (svg: string, parts: Array<[string, number, number, string, string]>): Diagram => ({
  svg,
  parts: parts.map(([id, x, y, name, info]) => ({ id, x, y, name: T(name), info: T(info) })),
});
export const S = 'stroke="#333" stroke-width="2"';

const SUBJECT = 'English Home Language';
const AREAS = { L: 'Language Structures and Conventions', R: 'Reading and Viewing', W: 'Writing and Presenting' } as const;
/** a CAPS reference: area (L, R or W), grade, term (or 0 when the CAPS names none), topic */
export const cap = (area: keyof typeof AREAS, grade: number, term: 0 | 1 | 2 | 3 | 4, topic: string): CapsRef => ({
  grade,
  ...(term ? { term } : {}),
  subject: SUBJECT,
  topic: `${AREAS[area]}: ${topic}`,
});
