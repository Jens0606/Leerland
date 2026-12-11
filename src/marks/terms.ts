// The South African school year in four terms. The dates differ a little from year to
// year, so a term here runs from its usual first day to the day before the next term;
// the holidays belong to the term before them. Pure: no screen, no storage.

export type TermNo = 1 | 2 | 3 | 4;

export interface Term {
  year: number;
  term: TermNo;
}

/** The usual first day of each term: [month (0-based), day]. */
export const TERM_STARTS: ReadonlyArray<readonly [number, number]> = [[0, 14], [3, 8], [6, 21], [9, 13]];

/** First moment (local time) of a term. */
export function termStart(t: Term): number {
  const [m, d] = TERM_STARTS[t.term - 1];
  return new Date(t.year, m, d).getTime();
}

export function nextTerm(t: Term): Term {
  return t.term === 4 ? { year: t.year + 1, term: 1 } : { year: t.year, term: (t.term + 1) as TermNo };
}

export function previousTerm(t: Term): Term {
  return t.term === 1 ? { year: t.year - 1, term: 4 } : { year: t.year, term: (t.term - 1) as TermNo };
}

/** The term of a date (before the first day of term 1 it is still term 4 of the year before). */
export function termOf(ms: number): Term {
  const year = new Date(ms).getFullYear();
  for (const term of [4, 3, 2, 1] as TermNo[]) if (ms >= termStart({ year, term })) return { year, term };
  return { year: year - 1, term: 4 };
}

/** The moments a term covers: from (inclusive) to (exclusive). */
export const termRange = (t: Term): { from: number; to: number } => ({ from: termStart(t), to: termStart(nextTerm(t)) });

export type PeriodId = 'term' | 'last' | 'all';

export interface Period {
  id: PeriodId;
  from: number;
  to: number;
  /** the term, when the period is one */
  term?: Term;
}

/** "This term", "Last term" and "All time" as they are on the day `now`. */
export function periodsAt(now: number): Period[] {
  const cur = termOf(now);
  const last = previousTerm(cur);
  return [
    { id: 'term', ...termRange(cur), term: cur },
    { id: 'last', ...termRange(last), term: last },
    { id: 'all', from: 0, to: Infinity },
  ];
}
