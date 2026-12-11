// Small helpers for the Afrikaans coverage units (afrikaans-30.ts and later). Language course: the same Afrikaans text
// sits in the `af` and `en` fields of pages, questions and diagram parts; only unit titles and blurbs are bilingual.
import { B, type Ask, type Diagram, type Page } from './kit';

/** one question: hardness, question, right answer, three wrong answers, why */
export const k = (hard: Ask['hard'], q: string, a: string, w: [string, string, string], why: string, pic?: string): Ask => ({
  hard,
  q: B(q, q),
  a: B(a, a),
  wrong: [B(w[0], w[0]), B(w[1], w[1]), B(w[2], w[2])],
  why: B(why, why),
  ...(pic ? { pic } : {}),
});

/** one page */
export const pg = (title: string, text: string, pic?: string, fun?: string, diagram?: Diagram): Page => ({
  title: B(title, title),
  text: B(text, text),
  ...(pic ? { pic } : {}),
  ...(fun ? { fun: B(fun, fun) } : {}),
  ...(diagram ? { diagram } : {}),
});

/** a diagram whose part names and infos are the same in both languages */
export const dg = (svg: string, parts: Array<[string, number, number, string, string]>): Diagram => ({
  svg,
  parts: parts.map(([id, x, y, name, info]) => ({ id, x, y, name: B(name, name), info: B(info, info) })),
});

export { B };
