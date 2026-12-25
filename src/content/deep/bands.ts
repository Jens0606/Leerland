// Which grade bands each deep course has units for. The units themselves are large and loaded late (see lazy.ts),
// but the island screens must know at once which course tiles to show: this small table says so. A unit test
// (tests/grades.test.ts) computes the same table from the units and fails if this one is out of date.
import type { GradeBand } from '../../levels';

export const COURSE_BANDS: Record<string, GradeBand[]> = {
  body: ['2-3', '4-5', '6-7'],
  space: ['2-3', '4-5', '6-7'],
  earth: ['2-3', '4-5', '6-7'],
  science: ['2-3', '4-5', '6-7'],
  tech: ['2-3', '4-5', '6-7'],
  sa: ['4-5', '6-7'],
  history: ['4-5', '6-7'],
  maths: ['1', '2-3', '4-5', '6-7'],
  english: ['1', '2-3', '4-5', '6-7'],
  afrikaans: ['1', '2-3', '4-5', '6-7'],
  geography: ['2-3', '4-5', '6-7'],
  life: ['1', '2-3', '4-5', '6-7'],
};
