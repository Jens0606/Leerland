// The animal hospital's levels (batch 5). Small and free of other zoo code, so that the rescue rules and the vet's work can ask it without a loop of imports.
import { ITEM } from './catalogue';
import type { Zoo } from './types';

export const CENTRE_ID = 'conservation-centre';
export interface HospLevel { cost: number; heal: number; beds: number; heli: boolean }
/** Level 0 is the plain centre. Level 1 heals faster, level 2 adds beds, level 3 adds a rescue helicopter (rescues come more often). */
export const HOSP: readonly HospLevel[] = [
  { cost: 0, heal: 1, beds: 1, heli: false },
  { cost: 600, heal: 1.5, beds: 1, heli: false },
  { cost: 1500, heal: 2, beds: 3, heli: false },
  { cost: 3200, heal: 3, beds: 4, heli: true },
];
export const MAX_HOSP = HOSP.length - 1;
const centre = (zoo: Pick<Zoo, 'items'>): boolean => zoo.items.some((i) => i.kind === CENTRE_ID && ITEM.has(i.kind));
export const hospLevel = (zoo: Pick<Zoo, 'extra'>): number => Math.max(0, Math.min(MAX_HOSP, zoo.extra.b5.hosp.level));
/** How much faster the vets and the centre heal (1 without a centre). */
export const healMult = (zoo: Pick<Zoo, 'extra' | 'items'>): number => (centre(zoo) ? HOSP[hospLevel(zoo)].heal : 1);
/** Beds in the centre: the first patient's and the ward's. */
export const bedsOf = (zoo: Pick<Zoo, 'extra' | 'items'>): number => (centre(zoo) ? HOSP[hospLevel(zoo)].beds : 1);
/** Beds still free (the first patient and the ward count). */
export const bedsFree = (zoo: Pick<Zoo, 'extra' | 'items'>): number => Math.max(0, bedsOf(zoo) - (zoo.extra.patient ? 1 : 0) - zoo.extra.b5.hosp.ward.length);
export const hasHeli = (zoo: Pick<Zoo, 'extra' | 'items'>): boolean => centre(zoo) && HOSP[hospLevel(zoo)].heli;
/** The chance that a new day brings a rescue (0.5 without the helicopter). */
export const offerChance = (zoo: Pick<Zoo, 'extra' | 'items'>): number => (hasHeli(zoo) ? 0.85 : 0.5);
