// Goals ("Reach 3 stars", "Own 10 species", "100 guests in one day") that pay dollars. Pure.
import type { Lang } from '../i18n';
import { SPECIES } from './data';
import type { Analysis } from './sim';
import type { Zoo } from './types';

export interface Goal {
  id: string;
  name: Record<Lang, string>;
  dollars: number;
  /** progress as [have, need] */
  progress: (zoo: Zoo, an: Analysis) => [number, number];
}

const GOALS_LIST: Goal[] = [];
function G(id: string, af: string, en: string, dollars: number, progress: Goal['progress']): void {
  GOALS_LIST.push({ id, name: { af, en }, dollars, progress });
}
const kinds = (zoo: Zoo, tag: string): number => zoo.items.filter((i) => i.kind === tag).length;

[2, 3, 4, 5].forEach((n, i) => G(`stars-${n}`, `Bereik ${n} sterre`, `Reach ${n} stars`, [200, 500, 1500, 4000][i], (z) => [z.bestStars, n]));
[1, 3, 5, 10, 20, 35, 50, 75, 100, 150].forEach((n, i) =>
  G(`species-${n}`, n === 1 ? 'Kry jou eerste dier' : `Kry ${n} soorte diere`, n === 1 ? 'Get your first animal' : `Own ${n} kinds of animals`, [60, 100, 160, 300, 600, 1200, 2000, 3500, 5500, 9000][i], (_z, an) => [an.facts.species, n]));
[5, 10, 25, 50, 100, 200].forEach((n, i) => G(`animals-${n}`, `Hou ${n} diere`, `Keep ${n} animals`, [80, 200, 500, 1100, 2500, 6000][i], (_z, an) => [an.facts.animals, n]));
[10, 25, 50, 100, 200, 400].forEach((n, i) => G(`day-${n}`, `${n} gaste in een dag`, `${n} guests in one day`, [100, 250, 600, 1500, 3500, 8000][i], (z) => [z.stats.bestDay, n]));
[100, 500, 2000, 10000].forEach((n, i) => G(`guests-${n}`, `${n} gaste altesaam`, `${n} guests in total`, [150, 600, 2500, 9000][i], (z) => [z.stats.guestsTotal, n]));
[1, 5, 20].forEach((n, i) => G(`babies-${n}`, n === 1 ? 'Eerste babadier gebore' : `${n} babadiere gebore`, n === 1 ? 'First baby animal born' : `${n} baby animals born`, [150, 600, 3000][i], (z) => [z.stats.babies, n]));
[2, 4, 8, 16].forEach((n, i) => G(`land-${n}`, `Besit ${n} stukke grond`, `Own ${n} blocks of land`, [200, 800, 3000, 10000][i], (z) => [z.land.length, n]));
[1, 3, 6, 10].forEach((n, i) => G(`staff-${n}`, `Huur ${n} werkers`, `Hire ${n} workers`, [60, 200, 600, 1800][i], (z) => [z.staff.length, n]));
G('toilet', 'Bou ’n toilet', 'Build a toilet', 50, (z) => [z.items.filter((i) => i.kind.startsWith('toilet')).length, 1]);
G('food', 'Bou ’n kos-kraampie', 'Build a food stall', 60, (z) => [z.items.filter((i) => ['burger-stall', 'hotdog-stand', 'pizza-stand', 'pancake-stand'].includes(i.kind)).length, 1]);
G('shop', 'Bou ’n winkel', 'Build a shop', 80, (z) => [z.items.filter((i) => ['plush-shop', 'gift-shop', 'cap-stand', 'book-shop', 'postcard-stand', 'pet-shop'].includes(i.kind)).length, 1]);
G('bench', 'Sit ’n bankie neer', 'Put down a bench', 30, (z) => [kinds(z, 'bench'), 1]);
G('ride', 'Bou ’n pretrit', 'Build a ride', 400, (z) => [z.items.filter((i) => ['carousel', 'train-ride', 'ferris-wheel', 'safari-jeep', 'monorail', 'bouncy-castle'].includes(i.kind)).length, 1]);
G('arena', 'Bou ’n skouarena', 'Build a show arena', 1500, (z) => [kinds(z, 'show-arena'), 1]);
G('trees-10', 'Plant 10 bome', 'Plant 10 trees', 120, (z) => [z.items.filter((i) => /tree|acacia|baobab|oak|pine|palm|birch|jacaranda|bamboo/.test(i.kind)).length, 10]);
G('decor-30', 'Versier jou dieretuin met 30 dinge', 'Decorate your zoo with 30 things', 600, (z) => [z.items.length, 30]);
G('path-40', 'Lê 40 stukke pad', 'Lay 40 pieces of path', 100, (z) => [Object.keys(z.paths).length, 40]);
G('learned-1000', 'Verdien $1 000 met leer', 'Earn $1,000 by learning', 200, (z) => [z.stats.learned, 1000]);
G('learned-10000', 'Verdien $10 000 met leer', 'Earn $10,000 by learning', 1500, (z) => [z.stats.learned, 10000]);
G('africa', 'Kry 5 soorte Afrika-diere', 'Own 5 African animals', 250, (z) => [new Set(z.everKept.filter((id) => SPECIES.find((s) => s.id === id)?.group === 'africa')).size, 5]);
G('predator', 'Hou ’n roofdier veilig', 'Keep a predator safely', 200, (z, an) => [z.animals.filter((a) => an.needs.get(a.id) && !an.needs.get(a.id)!.mixed && SPECIES.find((s) => s.id === a.sp)?.predator).length, 1]);
G('happy', 'Gemiddelde dierlike geluk bo 80', 'Animal happiness above 80', 400, (_z, an) => [an.facts.animals >= 4 ? Math.round(an.facts.happy) : 0, 80]);
G('profit', 'Maak $1 000 wins in een dag', 'Make a $1,000 profit in one day', 1200, (z) => [Math.max(0, ...z.history.map((h) => h.income - h.costs)), 1000]);

export const GOALS: readonly Goal[] = GOALS_LIST;
export const GOAL = new Map(GOALS_LIST.map((g) => [g.id, g]));

export interface GoalState { goal: Goal; have: number; need: number; done: boolean; paid: boolean }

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
    if (zoo.goals.includes(goal.id)) continue;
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
