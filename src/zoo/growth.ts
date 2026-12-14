// How an animal grows up and grows old. Pure. An animal is a baby, then a juvenile, then an adult, and when it is very old it
// retires (it keeps its home, moves slowly, is still a sight for the guests and costs nothing more). Nobody ever dies.
import type { ZooAnimal } from './types';

export type Stage = 'baby' | 'juvenile' | 'adult' | 'elderly';
/** Age in zoo days at which each stage begins (a baby until the day it turns JUVENILE). */
export const AGE_JUVENILE = 3;
export const AGE_ADULT = 6;
export const AGE_ELDERLY = 40;
/** The age of an animal that is bought (a grown-up) and of one that is born. */
export const AGE_BOUGHT = 8;

type Aged = Pick<ZooAnimal, 'age' | 'baby'>;

export function stageOf(a: Aged): Stage {
  if (a.baby || a.age < AGE_JUVENILE) return 'baby';
  if (a.age < AGE_ADULT) return 'juvenile';
  if (a.age >= AGE_ELDERLY) return 'elderly';
  return 'adult';
}

/** How big it is drawn, next to a grown-up of the kind. */
export const STAGE_SCALE: Record<Stage, number> = { baby: 0.58, juvenile: 0.8, adult: 1, elderly: 0.98 };
/** A little rounder and shorter while young (cuter proportions): the picture is made wider and lower by this much. */
export const STAGE_CHUB: Record<Stage, number> = { baby: 1.14, juvenile: 1.05, adult: 1, elderly: 1 };
/** How fast it walks (and how long it rests), against an adult. */
export const STAGE_SPEED: Record<Stage, number> = { baby: 0.9, juvenile: 1, adult: 1, elderly: 0.55 };
/** How much a guest enjoys the sight of it, against an adult. */
export const STAGE_SIGHT: Record<Stage, number> = { baby: 1.3, juvenile: 1.1, adult: 1, elderly: 0.6 };

export const isGrownUp = (a: Aged): boolean => stageOf(a) === 'adult';
export const isRetired = (a: Aged): boolean => stageOf(a) === 'elderly';
export const isYoung = (a: Aged): boolean => { const s = stageOf(a); return s === 'baby' || s === 'juvenile'; };

/** Days until the next stage (0 for an elderly animal, which stays retired). */
export function daysToNext(a: Aged): number {
  const s = stageOf(a);
  if (s === 'baby') return Math.max(1, AGE_JUVENILE - Math.floor(a.age));
  if (s === 'juvenile') return Math.max(1, AGE_ADULT - Math.floor(a.age));
  if (s === 'adult') return Math.max(1, AGE_ELDERLY - Math.floor(a.age));
  return 0;
}

/** The ages of the four stages for a row of pictures (one of each, in order). */
export const STAGES: readonly Stage[] = ['baby', 'juvenile', 'adult', 'elderly'];
