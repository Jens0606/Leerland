// Questions about the animals a child really has in the zoo, made from the species data (continent, food, size, home, group name, baby name),
// for the zoo quiz and the question of the day. Pure: the quiz game draws them. A kind of question that fits only some animals is asked only
// about those, and the same animal and kind do not come twice in a row (the caller passes what was asked lately in `avoid`).
import type { Lang } from '../i18n';
import type { GradeBand } from '../levels';
import { BABY_POOL, GROUP_POOL, LORE_IDS, loreOf } from './lore';
import { speciesOf } from './data';
import { ZOO_SAY, type ZooSayKey } from './text';
import type { Continent, Diet, Habitat, Species } from './types';

export type ZqType = 'continent' | 'diet' | 'size' | 'habitat' | 'baby' | 'group';
export type Pair = { af: string; en: string };

/** The kinds of question for each grade band: Grade 1 gets the simple ones (with pictures), the older ones more. */
export const ZQ_TYPES: Record<GradeBand, readonly ZqType[]> = {
  '1': ['continent', 'size', 'diet'],
  '2-3': ['continent', 'size', 'diet', 'habitat', 'baby'],
  '4-5': ['continent', 'diet', 'habitat', 'baby', 'group', 'size'],
  '6-7': ['continent', 'diet', 'habitat', 'baby', 'group'],
};

/** The question each kind asks (a spoken clip: the animal is shown with its name next to it). */
export const ZQ_SAY: Record<ZqType, ZooSayKey> = { continent: 'zqContinent', diet: 'zqDiet', size: 'zqSize', habitat: 'zqHabitat', baby: 'zqBaby', group: 'zqGroup' };

const say = (k: ZooSayKey): Pair => ZOO_SAY[k];
export const CONT: Partial<Record<Continent, ZooSayKey>> = {
  africa: 'zooCoAfrica', asia: 'zooCoAsia', europe: 'zooCoEurope', 'north-america': 'zooCoNorthAmerica', 'south-america': 'zooCoSouthAmerica', oceania: 'zooCoOceania', antarctica: 'zooCoAntarctica', arctic: 'zooCoArctic', ocean: 'zooCoOcean',
};
const DIET: Record<Diet, ZooSayKey> = { meat: 'zooDietMeat', plants: 'zooDietPlants', fish: 'zooDietFish', both: 'zooDietBoth', insects: 'zooDietInsects', nectar: 'zooDietNectar' };
const SIZE: Record<number, ZooSayKey> = { 1: 'zooSize1', 2: 'zooSize2', 3: 'zooSize3', 4: 'zooSize4' };
export const HAB: Partial<Record<Habitat, ZooSayKey>> = {
  savanna: 'zooHaSavanna', forest: 'zooHaForest', jungle: 'zooHaJungle', desert: 'zooHaDesert', arctic: 'zooHaArctic', ocean: 'zooHaOcean', wetland: 'zooHaWetland', grass: 'zooHaGrass', rock: 'zooHaRock',
};
/** Homes that could be mistaken for each other: a savanna animal also lives on grassland, so the two are never offered together. */
export const ALIKE: Partial<Record<Habitat, Habitat[]>> = { savanna: ['grass'], grass: ['savanna'], forest: ['jungle'], jungle: ['forest'] };
/** Animals that live on more than one continent (or whose continent a child could argue about): they get no question about where they come from. */
const WIDE: ReadonlySet<string> = new Set(['grey-wolf', 'arctic-wolf', 'moose', 'puma', 'grizzly-bear', 'red-fox', 'golden-eagle', 'arctic-fox', 'snowy-owl', 'eurasian-eagle-owl', 'white-stork', 'harbour-seal', 'eurasian-otter', 'bearded-vulture', 'european-brown-bear', 'reindeer', 'honey-badger', 'cheetah', 'african-leopard', 'musk-ox', 'polar-bear', 'american-river-otter', 'bald-eagle', 'sea-otter', 'dromedary']);
/** Homes that say where an animal lives in the wild (a bird house or a reptile house is where it lives in the zoo). */
const HOME_OK: ReadonlySet<Habitat> = new Set(['savanna', 'forest', 'jungle', 'desert', 'arctic', 'ocean', 'wetland', 'grass', 'rock']);

export const continentAsked = (sp: Species): boolean => !WIDE.has(sp.id) && sp.continent !== 'world' && !!CONT[sp.continent] && sp.group !== 'prehistoric';

/** Whether a kind of question can be asked about an animal. */
export function fits(type: ZqType, sp: Species): boolean {
  if (type === 'continent') return continentAsked(sp);
  if (type === 'habitat') return HOME_OK.has(sp.habitat);
  if (type === 'baby') return Boolean(loreOf(sp.id)?.baby);
  if (type === 'group') return Boolean(loreOf(sp.id)?.group);
  return true;
}

export interface ZQuestion {
  type: ZqType;
  sp: string;
  /** the answers in both languages, in the order shown, and the place of the right one */
  answers: Pair[];
  correct: number;
  /** what was asked (animal and kind), for not asking it again soon */
  key: string;
}

function pickOne<T>(list: readonly T[], rnd: () => number): T {
  return list[Math.min(list.length - 1, Math.floor(rnd() * list.length))];
}
function shuffled<T>(list: readonly T[], rnd: () => number): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** The right answer and the pool that wrong ones come from (all as pairs, so that they can be shown in either language). */
function answerSet(type: ZqType, sp: Species): { right: Pair; wrong: Pair[] } | null {
  if (type === 'continent') {
    const right = say(CONT[sp.continent]!);
    const wrong = (Object.keys(CONT) as Continent[]).filter((c) => c !== sp.continent).map((c) => say(CONT[c]!));
    return { right, wrong };
  }
  if (type === 'diet') {
    const wrong = (Object.keys(DIET) as Diet[]).filter((d) => d !== sp.diet && d !== 'nectar' && d !== 'insects').map((d) => say(DIET[d]));
    // (an animal that eats insects or nectar is asked with all kinds of food in the pool)
    if (sp.diet === 'nectar' || sp.diet === 'insects') wrong.push(...(['meat', 'plants', 'fish'] as Diet[]).map((d) => say(DIET[d])));
    return { right: say(DIET[sp.diet]), wrong: wrong.filter((w) => w.en !== say(DIET[sp.diet]).en) };
  }
  if (type === 'size') {
    return { right: say(SIZE[sp.size]), wrong: [1, 2, 3, 4].filter((n) => n !== sp.size).map((n) => say(SIZE[n])) };
  }
  if (type === 'habitat') {
    const alike = new Set<Habitat>([sp.habitat, ...(ALIKE[sp.habitat] ?? [])]);
    const wrong = (Object.keys(HAB) as Habitat[]).filter((h) => !alike.has(h)).map((h) => say(HAB[h]!));
    return { right: say(HAB[sp.habitat]!), wrong };
  }
  const lore = loreOf(sp.id);
  const w = type === 'baby' ? lore?.baby : lore?.group;
  if (!w) return null;
  const pool = type === 'baby' ? BABY_POOL : GROUP_POOL;
  // (a pair is left out when either of its words is also right for this animal, and no word is offered twice in a language)
  const out: Pair[] = [];
  for (const p of pool) {
    if (w.okEn.includes(p.en) || w.okAf.includes(p.af) || out.some((o) => o.af === p.af || o.en === p.en)) continue;
    out.push(p);
  }
  return { right: { af: w.af, en: w.en }, wrong: out };
}

/**
 * A question about one of the animals in `owned` (species ids). `avoid` holds the keys asked lately; they are used again only when nothing else
 * is left. Returns null when there is no animal at all.
 */
export function zooQuestion(owned: readonly string[], band: GradeBand, tier: number, rnd: () => number, avoid: readonly string[] = []): ZQuestion | null {
  const kinds = owned.map(speciesOf).filter((s): s is Species => Boolean(s));
  if (!kinds.length) return null;
  const types = ZQ_TYPES[band];
  const options: Array<{ sp: Species; type: ZqType; key: string }> = [];
  for (const sp of kinds) for (const type of types) if (fits(type, sp)) options.push({ sp, type, key: `${sp.id}:${type}` });
  if (!options.length) for (const sp of kinds) options.push({ sp, type: 'diet', key: `${sp.id}:diet` });
  const fresh = options.filter((o) => !avoid.includes(o.key));
  // (a kind of question that has not been asked lately comes first, then an animal that has not been asked about)
  const lastTypes = avoid.slice(-2).map((k) => k.split(':')[1]);
  const lastAnimals = avoid.slice(-3).map((k) => k.split(':')[0]);
  const better = fresh.filter((o) => !lastTypes.includes(o.type) && !lastAnimals.includes(o.sp.id));
  const pick = pickOne(better.length ? better : fresh.length ? fresh : options, rnd);
  const set = answerSet(pick.type, pick.sp);
  if (!set) return null;
  const n = tier <= 2 || band === '1' ? 3 : 4;
  const wrong = shuffled(set.wrong, rnd).slice(0, n - 1);
  const all = shuffled([set.right, ...wrong], rnd);
  return { type: pick.type, sp: pick.sp.id, answers: all, correct: all.findIndex((a) => a === set.right), key: pick.key };
}

/** The text of an answer in a language. */
export const answerText = (a: Pair, l: Lang): string => a[l];

/** The words of the answers that are not already a spoken text of the zoo (group and baby names): they are read when tapped, so each is a voice clip. */
export function zqClips(lang: Lang): string[] {
  const out = new Set<string>();
  for (const p of [...GROUP_POOL, ...BABY_POOL]) out.add(p[lang]);
  for (const id of LORE_IDS) {
    const l = loreOf(id);
    if (l?.group) out.add(l.group[lang]);
    if (l?.baby) out.add(l.baby[lang]);
  }
  return [...out];
}
