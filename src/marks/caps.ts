// The South African CAPS achievement scale (codes 1 to 7) and what each code means.
// Pure: no screen, no storage.
import type { Lang } from '../i18n';

export type CapsCode = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface CapsBand {
  code: CapsCode;
  /** first and last whole percentage of the band */
  from: number;
  to: number;
  name: Record<Lang, string>;
  /** one plain sentence for the parent */
  say: Record<Lang, string>;
}

export const CAPS_BANDS: readonly CapsBand[] = [
  { code: 1, from: 0, to: 29, name: { af: 'Nie bereik nie', en: 'Not achieved' }, say: { af: 'Hierdie werk is nog nie bemeester nie; dit het hulp en baie oefening nodig.', en: 'This work is not mastered yet; it needs help and plenty of practice.' } },
  { code: 2, from: 30, to: 39, name: { af: 'Elementêr', en: 'Elementary' }, say: { af: 'Net die basiese dele is reg; gereelde oefening help.', en: 'Only the basics are in place; regular practice will help.' } },
  { code: 3, from: 40, to: 49, name: { af: 'Matig', en: 'Moderate' }, say: { af: 'Ongeveer die helfte is reg; daar is nog gapings.', en: 'About half is right; there are still gaps.' } },
  { code: 4, from: 50, to: 59, name: { af: 'Voldoende', en: 'Adequate' }, say: { af: 'Die werk word voldoende verstaan.', en: 'The work is adequately understood.' } },
  { code: 5, from: 60, to: 69, name: { af: 'Beduidend', en: 'Substantial' }, say: { af: 'Goeie begrip; net hier en daar \'n foutjie.', en: 'Good understanding; only a slip here and there.' } },
  { code: 6, from: 70, to: 79, name: { af: 'Verdienstelik', en: 'Meritorious' }, say: { af: 'Baie goed; die kind kan die werk met selfvertroue doen.', en: 'Very good; the child does this work with confidence.' } },
  { code: 7, from: 80, to: 100, name: { af: 'Uitmuntend', en: 'Outstanding' }, say: { af: 'Uitstekend; die werk is bemeester.', en: 'Excellent; the work is mastered.' } },
];

/** The percentage as it is shown: whole, from 0 to 100. */
export const wholePercent = (percent: number): number => Math.max(0, Math.min(100, Math.round(percent)));

/** The CAPS code of a mark (the mark is rounded to a whole percentage first, as it is shown). */
export function capsCode(percent: number): CapsCode {
  const p = wholePercent(percent);
  return p >= 80 ? 7 : p >= 70 ? 6 : p >= 60 ? 5 : p >= 50 ? 4 : p >= 40 ? 3 : p >= 30 ? 2 : 1;
}

export const capsBand = (code: CapsCode): CapsBand => CAPS_BANDS[code - 1];
