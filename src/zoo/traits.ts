// What sets one worker apart from another: how hard they work, how quick they are on their feet, how good they are at the job (1 to 5 each; 3 is
// ordinary), and what they are best at (a vet for African animals, a cleaner for busy days ...). Each level a worker reaches gives a point that
// the child spends on one of the three, and at levels 3 and 5 a worker may learn one more thing to be best at. Three people offer themselves for every
// job. Pure: the sim, the crew and the panels call these. An ordinary worker without a specialty works exactly as every worker did before.
import { GUEST_NAMES } from './guests';
import { STAFF, type Item } from './catalogue';
import { speciesOf } from './data';
import { MAX_LEVEL, levelOf } from './b4-staff';
import type { Species, StaffKind, VisitorLook, Zoo, ZooStaff, ZooVisitor } from './types';

export type AttId = 'work' | 'speed' | 'skill';
export type Atts = Record<AttId, number>;
export const ATTS: readonly AttId[] = ['work', 'speed', 'skill'];
export const ATT_MAX = 5;
const PLAIN: Atts = { work: 3, speed: 3, skill: 3 };

/** The kinds of animals a keeper, vet or guide can be best with. */
export const ANIMAL_SPECS = ['africa', 'asia', 'americas', 'woods', 'australia', 'water', 'cold', 'birds', 'reptiles'] as const;
export type AnimalSpec = (typeof ANIMAL_SPECS)[number];
export type SpecId = AnimalSpec | 'sweep' | 'shops' | 'busy' | 'kids' | 'elders' | 'tourists' | 'food' | 'gifts' | 'queues' | 'watch';
export const SPECS: Record<StaffKind, readonly SpecId[]> = {
  keeper: ANIMAL_SPECS, vet: ANIMAL_SPECS, guide: ANIMAL_SPECS,
  cleaner: ['sweep', 'shops', 'busy'],
  entertainer: ['kids', 'elders', 'tourists'], mascot: ['kids', 'elders', 'tourists'], photographer: ['kids', 'elders', 'tourists'],
  attendant: ['food', 'gifts'],
  security: ['queues', 'watch'], ranger: ['queues', 'watch'],
};

/** Where an animal belongs: water animals, birds, reptiles and animals of the cold first, then the part of the world it comes from. */
export function specOfAnimal(sp: Pick<Species, 'group' | 'habitat' | 'continent'>): AnimalSpec {
  if (sp.group === 'ocean' || sp.habitat === 'ocean') return 'water';
  if (sp.group === 'polar' || sp.habitat === 'arctic') return 'cold';
  if (sp.group === 'birds') return 'birds';
  if (sp.group === 'reptiles' || sp.group === 'prehistoric') return 'reptiles';
  if (sp.group === 'africa' || sp.group === 'asia' || sp.group === 'americas') return sp.group;
  if (sp.group === 'oceania') return 'australia';
  return 'woods';
}

const hash = (n: number): number => { let x = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b); x ^= x >>> 13; x = Math.imul(x, 0xc2b2ae35); return ((x ^ (x >>> 16)) >>> 0) / 4294967296; };
const cap = (v: unknown): number => Math.max(1, Math.min(ATT_MAX, Math.round(Number.isFinite(v) ? (v as number) : 3)));

export const attsOf = (s: Pick<ZooStaff, 'att'>): Atts => s.att ?? PLAIN;
export const specsOf = (s: Pick<ZooStaff, 'spec'>): readonly SpecId[] => s.spec ?? [];
export const hasSpec = (s: Pick<ZooStaff, 'spec'>, id: SpecId): boolean => specsOf(s).includes(id);

/** How much quicker this one walks, how much shorter a job takes, and what skill adds (-2 .. 2). */
export const walkMult = (s: Pick<ZooStaff, 'att'>): number => 1 + 0.12 * (attsOf(s).speed - 3);
export const jobMult = (s: Pick<ZooStaff, 'att'>): number => 1 - 0.12 * (attsOf(s).work - 3);
export const skillOf = (s: Pick<ZooStaff, 'att'>): number => attsOf(s).skill - 3;
/** What the work with the guests is worth: 0.7 (a beginner) to 1.3 times as much. */
export const effectMult = (s: Pick<ZooStaff, 'att'>): number => 1 + 0.15 * skillOf(s);
/** How long a worker rests before the next stroll or round (seconds are multiplied by this). */
export const restMult = (s: Pick<ZooStaff, 'att'>): number => 1 - 0.2 * (attsOf(s).work - 3);

/** With what they are best at a job takes a little over half as long. */
export const SPEC_TIME = 0.55;
/** ... and an animal is this much happier for it. */
export const SPEC_HAPPY = 6;

/** Whether an animal is one this keeper, vet or guide is best with. */
export function goodWith(s: Pick<ZooStaff, 'spec'>, spId: string): boolean {
  if (!s.spec?.length) return false;
  const sp = speciesOf(spId);
  return Boolean(sp && s.spec.includes(specOfAnimal(sp)));
}
/** The share (0..1) of these animals that the worker is best with. */
export const goodShare = (s: Pick<ZooStaff, 'spec'>, sps: readonly string[]): number => (s.spec?.length && sps.length ? sps.filter((k) => goodWith(s, k)).length / sps.length : 0);

/** Whether a guest is one that this entertainer, mascot or photographer is best with. */
export function goodGuest(s: Pick<ZooStaff, 'spec'>, v: Pick<ZooVisitor, 'kind' | 'role'> & { look: Pick<VisitorLook, 'kid'> }): boolean {
  if (!s.spec?.length) return false;
  return (hasSpec(s, 'kids') && (Boolean(v.look.kid) || v.role === 'child')) || (hasSpec(s, 'elders') && v.role === 'elder') || (hasSpec(s, 'tourists') && v.kind === 'tourist');
}
export const guestMult = (s: ZooStaff, v: ZooVisitor): number => effectMult(s) * (goodGuest(s, v) ? 2 : 1);
/** Whether a shop is one that this shop assistant is best in. */
export const goodShop = (s: Pick<ZooStaff, 'spec'>, tag: Item['tag']): boolean => (hasSpec(s, 'gifts') && tag === 'souvenir') || (hasSpec(s, 'food') && (tag === 'food' || tag === 'drink' || tag === 'snack' || tag === 'restaurant'));

// ----- points for each level -----

/** How many specialties a worker of a level can have (a new worker comes with one). */
export const specRoom = (lvl: number): number => (lvl >= 5 ? 3 : lvl >= 3 ? 2 : 1);
export const pointsOf = (s: Pick<ZooStaff, 'pts'>): number => Math.max(0, s.pts ?? 0);
export const canGrow = (s: ZooStaff, id: AttId): boolean => pointsOf(s) > 0 && attsOf(s)[id] < ATT_MAX;
/** Puts a point into one of the three. */
export function growAtt(s: ZooStaff, id: AttId): boolean {
  if (!canGrow(s, id)) return false;
  s.att = { ...attsOf(s), [id]: attsOf(s)[id] + 1 };
  s.pts = pointsOf(s) - 1;
  if (!s.pts) delete s.pts;
  return true;
}
export const canLearnSpec = (s: ZooStaff): boolean => specsOf(s).length < Math.min(specRoom(levelOf(s)), SPECS[s.kind].length);
export function learnSpec(s: ZooStaff, id: SpecId): boolean {
  if (!canLearnSpec(s) || hasSpec(s, id) || !SPECS[s.kind].includes(id)) return false;
  s.spec = [...specsOf(s), id];
  return true;
}
/** Something waits for the child on this worker's card. */
export const canImprove = (s: ZooStaff): boolean => (pointsOf(s) > 0 && ATTS.some((a) => attsOf(s)[a] < ATT_MAX)) || canLearnSpec(s);

// ----- the people who offer themselves -----

export interface Candidate { name: string; att: Atts; spec: SpecId[]; wage: number; face: number }
/** What a point more or less than ordinary (9 in all) does to the wage. */
const WAGE_STEP = 0.07;
export const wageFor = (kind: StaffKind, att: Atts): number => Math.max(1, Math.round((STAFF.get(kind)?.wage ?? 20) * (1 + WAGE_STEP * (att.work + att.speed + att.skill - 9))));

const nameAt = (n: number): string => GUEST_NAMES[Math.floor(hash(n) * GUEST_NAMES.length) % GUEST_NAMES.length];

/** The animals of this zoo first: a candidate who is best with animals that live here is worth more to the child than one who is not. */
function specAt(zoo: Zoo, kind: StaffKind, n: number, not: readonly SpecId[]): SpecId {
  const pool = SPECS[kind].filter((k) => !not.includes(k));
  if (!pool.length) return SPECS[kind][0];
  const here = pool.filter((k) => zoo.animals.some((a) => { const sp = speciesOf(a.sp); return sp && specOfAnimal(sp) === k; }));
  const from = here.length && hash(n + 5) < 0.7 ? here : pool;
  return from[Math.floor(hash(n) * from.length) % from.length];
}

/** Three people for a job: they are the same all day, until one of them is hired. */
export function candidates(zoo: Zoo, kind: StaffKind): Candidate[] {
  const kinds = Object.keys(SPECS).indexOf(kind);
  const seed = (zoo.seed % 100000) * 31 + zoo.day * 977 + kinds * 131 + zoo.staff.filter((s) => s.kind === kind).length * 17;
  const out: Candidate[] = [];
  for (let i = 0; i < 3; i++) {
    const n = seed * 7 + i * 1009;
    // each has a strong side (4 or 5), and two that are ordinary or less
    const strong = ATTS[(Math.floor(hash(seed) * 3) + i) % 3];
    const att = { work: 0, speed: 0, skill: 0 };
    ATTS.forEach((a, k) => { att[a] = a === strong ? 4 + (hash(n + 1) < 0.35 ? 1 : 0) : 2 + (hash(n + 2 + k) < 0.55 ? 1 : 0); });
    let name = nameAt(n + 11);
    for (let t = 1; out.some((c) => c.name === name) || zoo.staff.some((s) => s.name === name); t++) { name = nameAt(n + 11 + t * 37); if (t > 30) break; }
    out.push({ name, att, spec: [specAt(zoo, kind, n + 21, out.length < SPECS[kind].length ? out.flatMap((c) => c.spec) : [])], wage: wageFor(kind, att), face: (zoo.staff.length + i) % 6 });
  }
  return out;
}

// ----- saving -----

/** The saved fields of a worker; a worker of an older save (who has none) gets a name, a strong side and a specialty, and the points of the levels reached. */
export function mendTraits(r: Partial<ZooStaff>, kind: StaffKind, id: number, seed: number): Pick<ZooStaff, 'name' | 'att' | 'spec' | 'pts'> {
  const lvl = levelOf(r);
  const n = (seed % 100000) * 13 + id * 101;
  const old = !r.att || typeof r.att !== 'object';
  const strong = ATTS[Math.floor(hash(n) * 3) % 3];
  const att: Atts = old ? { ...PLAIN, [strong]: 4 } : { work: cap(r.att!.work), speed: cap(r.att!.speed), skill: cap(r.att!.skill) };
  const spec = (Array.isArray(r.spec) ? [...new Set(r.spec)] : old ? [SPECS[kind][Math.floor(hash(n + 1) * SPECS[kind].length) % SPECS[kind].length]] : []).filter((k) => SPECS[kind].includes(k)).slice(0, specRoom(MAX_LEVEL));
  const pts = old ? lvl - 1 : Math.max(0, Math.min(MAX_LEVEL, Math.floor(Number(r.pts) || 0)));
  const name = typeof r.name === 'string' && r.name.trim() ? r.name.trim().slice(0, 16) : nameAt(n + 2);
  return { name, att, ...(spec.length ? { spec } : {}), ...(pts ? { pts } : {}) };
}

// ----- how many cleaners a busy zoo wants -----

/** One cleaner keeps up with about this many guests. */
export const GUESTS_PER_CLEANER = 40;
export const cleanersWanted = (guests: number): number => (guests < 15 ? 0 : Math.ceil(guests / GUESTS_PER_CLEANER));
