// Goals ("Reach 3 stars", "Own 10 species", "100 guests in one day") that pay dollars. Pure.
import type { Lang } from '../i18n';
import type { GradeBand } from '../levels';
import { ITEM } from './catalogue';
import { SPECIES, speciesOf } from './data';
import { layoutOf } from './layout';
import type { Analysis } from './sim';
import type { Zoo } from './types';

export interface Goal {
  id: string;
  name: Record<Lang, string>;
  dollars: number;
  /** progress as [have, need] */
  progress: (zoo: Zoo, an: Analysis) => [number, number];
  /** a goal for the children of these grades only (the others are for everyone) */
  bands?: readonly GradeBand[];
  /** the sticker (a trophy of the zoo's own page in the sticker book) that this goal gives: 0 grey, 1 coloured, 2 gold, 3 shiny */
  trophy?: 0 | 1 | 2 | 3;
}

const GOALS_LIST: Goal[] = [];
/** Goals pay about half of what the first draft paid: learning stays the main income, goals are the treat. */
const GOAL_SCALE = 0.35;
function G(id: string, af: string, en: string, dollars: number, progress: Goal['progress']): void {
  GOALS_LIST.push({ id, name: { af, en }, dollars: Math.max(20, Math.round((dollars * GOAL_SCALE) / 10) * 10), progress });
}
const kinds = (zoo: Zoo, id: string): number => zoo.items.filter((i) => i.kind === id).length;
const tagged = (zoo: Zoo, ...tags: string[]): number => zoo.items.filter((i) => tags.includes(ITEM.get(i.kind)?.tag ?? '')).length;

[2, 3, 4, 5].forEach((n, i) => G(`stars-${n}`, `Bereik ${n} sterre`, `Reach ${n} stars`, [200, 500, 1500, 4000][i], (z) => [z.bestStars, n]));
[1, 3, 5, 10, 20, 35, 50, 75, 100, 150, 200].forEach((n, i) =>
  G(`species-${n}`, n === 1 ? 'Kry jou eerste dier' : `Kry ${n} soorte diere`, n === 1 ? 'Get your first animal' : `Own ${n} kinds of animals`, [60, 100, 160, 300, 600, 1200, 2000, 3500, 5500, 9000, 14000][i], (_z, an) => [an.facts.species, n]));
[5, 10, 25, 50, 100, 200].forEach((n, i) => G(`animals-${n}`, `Hou ${n} diere`, `Keep ${n} animals`, [80, 200, 500, 1100, 2500, 6000][i], (_z, an) => [an.facts.animals, n]));
[10, 25, 50, 100, 200, 400].forEach((n, i) => G(`day-${n}`, `${n} gaste in een dag`, `${n} guests in one day`, [100, 250, 600, 1500, 3500, 8000][i], (z) => [z.stats.bestDay, n]));
[100, 500, 2000, 10000].forEach((n, i) => G(`guests-${n}`, `${n} gaste altesaam`, `${n} guests in total`, [150, 600, 2500, 9000][i], (z) => [z.stats.guestsTotal, n]));
[1, 5, 20].forEach((n, i) => G(`babies-${n}`, n === 1 ? 'Eerste babadier gebore' : `${n} babadiere gebore`, n === 1 ? 'First baby animal born' : `${n} baby animals born`, [150, 600, 3000][i], (z) => [z.stats.babies, n]));
[2, 4, 8, 16].forEach((n, i) => G(`land-${n}`, `Besit ${n} stukke grond`, `Own ${n} blocks of land`, [200, 800, 3000, 10000][i], (z) => [z.land.length, n]));
[1, 3, 6, 10].forEach((n, i) => G(`staff-${n}`, `Huur ${n} werkers`, `Hire ${n} workers`, [60, 200, 600, 1800][i], (z) => [z.staff.length, n]));
G('toilet', 'Bou toilette', 'Build toilets', 50, (z) => [tagged(z, 'toilet'), 1]);
G('food', 'Bou ’n kos-kraampie', 'Build a food stall', 60, (z) => [tagged(z, 'food', 'snack', 'drink', 'restaurant'), 1]);
G('shop', 'Bou ’n winkel', 'Build a shop', 80, (z) => [tagged(z, 'souvenir'), 1]);
G('bench', 'Sit ’n bankie neer', 'Put down a bench', 30, (z) => [tagged(z, 'bench'), 1]);
G('ride', 'Bou ’n pretrit', 'Build a ride', 400, (z) => [tagged(z, 'ride'), 1]);
G('arena', 'Bou ’n skouarena', 'Build a show arena', 1500, (z) => [kinds(z, 'show-arena'), 1]);
G('trees-10', 'Plant 10 bome', 'Plant 10 trees', 120, (z) => [z.items.filter((i) => ITEM.get(i.kind)?.tag === 'tree').length, 10]);
G('decor-30', 'Versier jou dieretuin met 30 dinge', 'Decorate your zoo with 30 things', 600, (z) => [z.items.length, 30]);
G('see-path', 'Bou ’n pad langs ’n hok waar gaste diere kan sien', 'Build a path next to a pen so guests can see the animals', 80, (z, an) => { const L = layoutOf(z); return [L.exhibits.filter((e) => (an.byEx.get(e.id)?.length ?? 0) > 0 && (L.views.get(e.id)?.length ?? 0) > 0).length, 1]; });
G('path-40', 'Lê 40 stukke pad', 'Lay 40 pieces of path', 100, (z) => [Object.keys(z.paths).length, 40]);
G('learned-1000', 'Verdien $1 000 met leer', 'Earn $1,000 by learning', 200, (z) => [z.stats.learned, 1000]);
G('learned-10000', 'Verdien $10 000 met leer', 'Earn $10,000 by learning', 1500, (z) => [z.stats.learned, 10000]);
G('africa', 'Kry 5 soorte Afrika-diere', 'Own 5 African animals', 250, (z) => [new Set(z.everKept.filter((id) => SPECIES.find((s) => s.id === id)?.group === 'africa')).size, 5]);
G('predator', 'Hou ’n roofdier veilig', 'Keep a predator safely', 200, (z, an) => [z.animals.filter((a) => an.needs.get(a.id) && !an.needs.get(a.id)!.mixed && SPECIES.find((s) => s.id === a.sp)?.predator).length, 1]);
G('happy', 'Gemiddelde dierlike geluk bo 80', 'Animal happiness above 80', 400, (_z, an) => [an.facts.animals >= 4 ? Math.round(an.facts.happy) : 0, 80]);
G('profit', 'Maak $1 000 wins in een dag', 'Make a $1,000 profit in one day', 1200, (z) => [Math.max(0, ...z.history.map((h) => h.income - h.costs)), 1000]);

/** Kinds of animal of a group that live in the enclosures of one kind of house (an aquarium, an aviary, a reptile house). */
function kindsIn(zoo: Zoo, an: Analysis, kind: 'aquarium' | 'aviary' | 'reptile'): number {
  const L = layoutOf(zoo);
  const sp = new Set<string>();
  for (const ex of L.exhibits) if (ex.kind === kind) for (const a of an.byEx.get(ex.id) ?? []) if (an.needs.get(a.id) && !an.needs.get(a.id)!.noGlass && !an.needs.get(a.id)!.noMesh) sp.add(a.sp);
  return sp.size;
}
G('aquarium', 'Maak ’n akwarium met 3 soorte seediere', 'Make an aquarium with 3 kinds of sea animals', 600, (z, an) => [kindsIn(z, an, 'aquarium'), 3]);
G('aviary', 'Maak ’n voëlhuis met 3 soorte voëls', 'Make an aviary with 3 kinds of birds', 500, (z, an) => [kindsIn(z, an, 'aviary'), 3]);
G('reptile-house', 'Maak ’n reptielhuis met 3 soorte reptiele', 'Make a reptile house with 3 kinds of reptiles', 500, (z, an) => [kindsIn(z, an, 'reptile'), 3]);
[1, 10, 30].forEach((n, i) => G(`shows-${n}`, n === 1 ? 'Hou jou eerste diere-skou' : `Hou ${n} diere-skoue`, n === 1 ? 'Hold your first animal show' : `Hold ${n} animal shows`, [300, 1500, 5000][i], (z) => [z.stats.shows, n]));
[1, 5, 20].forEach((n, i) => G(`healed-${n}`, n === 1 ? 'Genees jou eerste siek dier' : `Genees ${n} siek diere`, n === 1 ? 'Heal your first sick animal' : `Heal ${n} sick animals`, [100, 300, 1200][i], (z) => [z.stats.healed, n]));
G('name-zoo', 'Gee jou dieretuin ’n naam', 'Name your zoo', 50, (z) => [z.name ? 1 : 0, 1]);
G('name-animal', 'Gee ’n dier ’n naam', 'Name an animal', 50, (z) => [z.animals.some((a) => a.name) ? 1 : 0, 1]);
[30, 60, 100].forEach((n, i) => G(`peak-${n}`, `${n} gaste op een slag`, `${n} guests at once`, [300, 1200, 4000][i], (z) => [z.stats.peakGuests, n]));
G('continents-5', 'Kry diere van 5 vasteland-dele', 'Own animals from 5 parts of the world', 800, (z) => [new Set(z.everKept.map((id) => speciesOf(id)?.continent).filter((c) => c && c !== 'world')).size, 5]);

// opening hours, events, staff and the conservation centre
G('release-1', 'Laat ’n gered dier vry', 'Set a rescued animal free', 400, (z) => [z.extra.stats.released, 1]);
G('release-5', 'Laat 5 gered diere vry', 'Set 5 rescued animals free', 2000, (z) => [z.extra.stats.released, 5]);
G('trip-1', 'Ontvang ’n skoolbus vol kinders', 'Welcome a school bus full of children', 300, (z) => [z.extra.stats.trips, 1]);
G('bonus-1', 'Beleef ’n Leer-Bonusdag', 'Have a Learning Bonus Day', 150, (z) => [z.extra.stats.bonusDays, 1]);
G('bonus-5', 'Beleef 5 Leer-Bonusdae', 'Have 5 Learning Bonus Days', 600, (z) => [z.extra.stats.bonusDays, 5]);
G('night-1', 'Maak die Nag-dieretuin oop', 'Open the Night Zoo', 400, (z) => [z.extra.stats.nights, 1]);
G('tours-10', 'Gee 10 toere met ’n gids', 'Give 10 tours with a guide', 300, (z) => [z.extra.stats.tours, 10]);


// ----- the goals of each grade: a few for each band, a small reward and a trophy for the sticker book -----

type Needs = NonNullable<ReturnType<Analysis['needs']['get']>>;
/** An animal lives well when its pen has the right ground, enough room, water and a shelter, and keeps safe neighbours. */
const wellHoused = (n: Needs): boolean => !n.mixed && n.fit >= 0.5 && n.space >= 0.7 && n.water && n.shelter && !n.noMesh && !n.noGlass && !n.shallow;
/** The animals that live in a pen (not on the grass), with their kind. */
const housed = (zoo: Zoo, an: Analysis): Array<{ sp: NonNullable<ReturnType<typeof speciesOf>>; ok: boolean; watered: boolean }> => zoo.animals
  .map((a) => ({ sp: speciesOf(a.sp), n: an.needs.get(a.id) }))
  .filter((x): x is { sp: NonNullable<ReturnType<typeof speciesOf>>; n: Needs } => Boolean(x.sp && x.n))
  .map((x) => ({ sp: x.sp, ok: wellHoused(x.n), watered: x.n.water && x.n.fit >= 0.5 && x.n.space >= 0.7 && !x.n.mixed }));
/** The pens (with animals) where every animal lives well, with the animals they hold. */
const goodPens = (zoo: Zoo, an: Analysis): Array<NonNullable<ReturnType<typeof speciesOf>>[]> => {
  const out: Array<NonNullable<ReturnType<typeof speciesOf>>[]> = [];
  for (const list of an.byEx.values()) {
    const sps = list.map((a) => ({ sp: speciesOf(a.sp), n: an.needs.get(a.id) }));
    if (sps.length && sps.every((x) => x.sp && x.n && wellHoused(x.n))) out.push(sps.map((x) => x.sp!));
  }
  void zoo;
  return out;
};
const profitStreak = (zoo: Zoo): number => {
  let best = 0;
  let run = 0;
  for (const d of zoo.history) {
    run = d.income >= d.costs && d.guests > 0 ? run + 1 : 0;
    best = Math.max(best, run);
  }
  return best;
};

function GB(id: string, bands: GradeBand[], af: string, en: string, dollars: number, trophy: 0 | 1 | 2 | 3, progress: Goal['progress']): void {
  GOALS_LIST.push({ id, name: { af, en }, dollars, progress, bands, trophy });
}

// Grade 1: short and about the first pen
GB('g1-pen', ['1'], 'Bou ’n hok met water vir 1 dier', 'Build a pen with water for 1 animal', 40, 1, (z, an) => [housed(z, an).filter((x) => x.watered).length, 1]);
GB('g1-star2', ['1'], 'Kry 2 sterre', 'Get 2 stars', 60, 1, (z) => [z.bestStars, 2]);
GB('g1-three', ['1'], 'Hou 3 diere', 'Keep 3 animals', 40, 0, (_z, an) => [an.facts.animals, 3]);
GB('g1-trees', ['1'], 'Plant 3 borne', 'Plant 3 trees', 30, 0, (z) => [tagged(z, 'tree'), 3]);
GB('g1-guests', ['1'], 'Verwelkom 10 gaste', 'Welcome 10 guests', 40, 0, (z) => [z.stats.guestsTotal, 10]);
// Grades 2-3
GB('g2-pens', ['2-3'], 'Maak 2 hokke waar diere goed bly', 'Make 2 pens where animals live well', 80, 1, (z, an) => [goodPens(z, an).length, 2]);
GB('g2-star3', ['2-3'], 'Bereik 3 sterre', 'Reach 3 stars', 120, 2, (z) => [z.bestStars, 3]);
GB('g2-africa', ['2-3'], 'Hou 3 Afrika-diere', 'House 3 African animals', 80, 1, (z, an) => [housed(z, an).filter((x) => x.ok && x.sp.continent === 'africa').length, 3]);
GB('g2-bins', ['2-3'], 'Bou 2 asblikke', 'Build 2 bins', 50, 0, (z) => [tagged(z, 'bin'), 2]);
GB('g2-learn', ['2-3'], 'Verdien $500 met leer', 'Earn $500 by learning', 100, 1, (z) => [z.stats.learned, 500]);
// Grades 4-5
GB('g4-polar', ['4-5'], 'Bou ’n pool-hok vir pikkewyne of ysbere', 'Build a polar habitat', 150, 2, (z, an) => [goodPens(z, an).filter((p) => p.some((s) => s.habitat === 'arctic')).length, 1]);
GB('g4-africa', ['4-5'], 'Hou 5 Afrika-diere', 'House 5 African animals', 150, 1, (z, an) => [housed(z, an).filter((x) => x.ok && x.sp.continent === 'africa').length, 5]);
GB('g4-star4', ['4-5'], 'Bereik 4 sterre', 'Reach 4 stars', 250, 2, (z) => [z.bestStars, 4]);
GB('g4-budget', ['4-5'], 'Maak ’n wins: meer inkomste as uitgawes in een dag', 'Balance the budget: earn more than you spend in a day', 120, 1, (z) => [z.history.some((d) => d.income >= d.costs && d.guests > 0) ? 1 : 0, 1]);
GB('g4-world', ['4-5'], 'Kry diere van 4 vastelande', 'Own animals from 4 continents', 150, 1, (z) => [new Set(z.everKept.map((id) => speciesOf(id)?.continent).filter((c) => c && c !== 'world')).size, 4]);
// Grades 6-7
GB('g6-budget', ['6-7'], 'Maak 3 dae in ’n ry wins', 'Make a profit 3 days in a row', 250, 2, (z) => [profitStreak(z), 3]);
GB('g6-star4', ['6-7'], 'Bereik 4 sterre', 'Reach 4 stars', 250, 2, (z) => [z.bestStars, 4]);
GB('g6-habitats', ['6-7'], 'Bou 4 verskillende woonplekke', 'Build 4 different kinds of habitat', 300, 2, (z, an) => [new Set(goodPens(z, an).flatMap((p) => p.map((s) => s.habitat))).size, 4]);
GB('g6-happy', ['6-7'], 'Hou 6 diere se geluk bo 75', 'Keep 6 animals above 75 happiness', 300, 3, (_z, an) => [an.facts.animals >= 6 ? Math.round(an.facts.happy) : 0, 75]);
GB('g6-world', ['6-7'], 'Kry diere van 6 vastelande', 'Own animals from 6 continents', 300, 2, (z) => [new Set(z.everKept.map((id) => speciesOf(id)?.continent).filter((c) => c && c !== 'world')).size, 6]);

/** The goals for a grade band (the goals of that grade only, in the order they are made). */
export const goalsOfBand = (band: GradeBand): Goal[] => GOALS_LIST.filter((g) => g.bands?.includes(band));
/** Whether a goal counts for this zoo: those of other grades are left out. */
const counts = (g: Goal, zoo: Zoo): boolean => !g.bands || g.bands.includes(zoo.band);

export const GOALS: readonly Goal[] = GOALS_LIST;
export const GOAL = new Map(GOALS_LIST.map((g) => [g.id, g]));

export interface GoalState { goal: Goal; have: number; need: number; done: boolean; paid: boolean }

/** The next goals to work for: the ones nearest to done that are not paid. */
export function nextGoals(zoo: Zoo, an: Analysis, n = 3): GoalState[] {
  return goalStates(zoo, an).filter((g) => !g.paid && counts(g.goal, zoo)).sort((a, b) => b.have / b.need - a.have / a.need || a.goal.dollars - b.goal.dollars).slice(0, n);
}

export function goalStates(zoo: Zoo, an: Analysis): GoalState[] {
  return GOALS_LIST.map((goal) => {
    const [have, need] = goal.progress(zoo, an);
    return { goal, have, need, done: have >= need, paid: zoo.goals.includes(goal.id) };
  });
}

/** Pays every goal that has just been reached (once) and returns them. */
export function checkGoals(zoo: Zoo, an: Analysis): Goal[] {
  const won: Goal[] = [];
  for (const goal of GOALS_LIST) {
    if (zoo.goals.includes(goal.id) || !counts(goal, zoo)) continue;
    const [have, need] = goal.progress(zoo, an);
    if (have >= need) {
      zoo.goals.push(goal.id);
      zoo.dollars += goal.dollars;
      won.push(goal);
    }
  }
  return won;
}

export function goalNames(lang: Lang): string[] {
  return GOALS_LIST.map((g) => g.name[lang]);
}
