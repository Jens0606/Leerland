// Story sums in South African settings (rand and cents, the tuck shop, the
// minibus taxi, the braai, rugby and soccer, school, animals), with the numbers
// chosen at random so that every answer is a whole number. Every template is
// written out in both languages. The first tiers are one-step problems; the
// last two have two steps, and from the fourth on a number that does not
// belong to the problem is slipped in.
import type { Lang } from '../i18n';

export type Rnd = () => number;
const between = (rnd: Rnd, lo: number, hi: number) => lo + Math.floor(rnd() * (hi - lo + 1));
const pick = <T>(rnd: Rnd, list: readonly T[]): T => list[Math.floor(rnd() * list.length)];

// ----- the bar model that is shown as a hint -----

export interface BarSeg {
  label: string;
  value: number;
  unknown?: boolean;
}
/** One row of a bar model: the parts side by side and the whole above them. */
export interface Bar {
  segs: BarSeg[];
  total: BarSeg;
}
/** A number that is known; the number that is asked for; a part that is not written on. */
type S = number | { q: number } | { blank: number };
const seg = (x: S, u: (n: number) => string): BarSeg =>
  typeof x === 'number' ? { label: u(x), value: x } : 'q' in x ? { label: '?', value: x.q, unknown: true } : { label: '', value: x.blank };
const plain = (n: number) => String(n);
const bar = (segs: S[], total: S, u: (n: number) => string = plain): Bar => ({ segs: segs.map((s) => seg(s, u)), total: seg(total, u) });
const money = (n: number) => `R${n}`;
const cm = (n: number) => `${n} cm`;
const kg = (n: number) => `${n} kg`;
const litre = (n: number) => `${n} l`;
const minutes = (n: number) => `${n} min`;
const same = (n: number, x: S) => Array.from({ length: n }, () => x);

// ----- the templates -----

type Vars = Record<string, string | number>;
interface Made {
  v: Vars;
  answer: number;
  bars: Bar[];
}
interface Template {
  id: string;
  /** the steps of difficulty it is used at */
  tiers: readonly [number, number];
  steps: 1 | 2;
  make(rnd: Rnd, tier: number, names: [string, string]): Made;
  /** the story and the question, in each language */
  af: readonly [string, string];
  en: readonly [string, string];
}

export const NAMES = ['Thabo', 'Lerato', 'Sipho', 'Anika', 'Pieter', 'Zanele', 'Mia', 'Liam', 'Naledi', 'Johan', 'Aisha', 'Kabelo'];

/** The numbers for step 1, 2 or 3 of a one-step problem. */
const at = <T>(tier: number, list: readonly [T, T, T]): T => list[Math.max(1, Math.min(3, tier)) - 1];

type Ranges = readonly [[number, number], [number, number], [number, number]];
const add = (u: (n: number) => string = plain, r: Ranges = [[2, 8], [12, 60], [120, 450]]) => (rnd: Rnd, tier: number): Made => {
  const [lo, hi] = at<[number, number]>(tier, r);
  const a = between(rnd, lo, hi), b = between(rnd, lo, hi);
  return { v: { a: u(a), b: u(b) }, answer: a + b, bars: [bar([a, b], { q: a + b }, u)] };
};
const sub = (u: (n: number) => string = plain, r: Ranges = [[6, 15], [30, 95], [200, 900]]) => (rnd: Rnd, tier: number): Made => {
  const [lo, hi] = at<[number, number]>(tier, r);
  const a = between(rnd, lo, hi), b = between(rnd, 2, Math.floor(a * 0.7));
  return { v: { a: u(a), b: u(b) }, answer: a - b, bars: [bar([b, { q: a - b }], a, u)] };
};
const groups = (maxA: [number, number, number], maxB: [number, number, number], u: (n: number) => string = plain, unitBar: (n: number) => string = u) =>
  (rnd: Rnd, tier: number): Made => {
    const a = between(rnd, 2, at(tier, maxA)), b = between(rnd, 2, at(tier, maxB));
    return { v: { a, b: u(b) }, answer: a * b, bars: [bar(same(a, b), { q: a * b }, unitBar)] };
  };
const share = (eachMax: [number, number, number], u: (n: number) => string = plain) => (rnd: Rnd, tier: number): Made => {
  const a = between(rnd, 2, at<number>(tier, [4, 6, 9])), each = between(rnd, 2, at(tier, eachMax));
  return { v: { a, t: u(a * each) }, answer: each, bars: [bar(same(a, { q: each }), a * each, u)] };
};
const part = (parts: number) => (rnd: Rnd, tier: number): Made => {
  const each = between(rnd, 2, at<number>(tier, [5, 10, 20]));
  const t = each * parts;
  return { v: { t }, answer: each, bars: [bar([{ q: each }, ...same(parts - 1, { blank: each })], t)] };
};

const TEMPLATES: Template[] = [
  {
    id: 'pencils', tiers: [1, 3], steps: 1, make: add(plain, [[2, 8], [10, 40], [30, 100]]),
    af: ['{n} het {a} potlode. {m} gee vir {n} nog {b} potlode.', 'Hoeveel potlode het {n} nou?'],
    en: ['{n} has {a} pencils. {m} gives {n} {b} more pencils.', 'How many pencils does {n} have now?'],
  },
  {
    id: 'pies', tiers: [1, 3], steps: 1, make: sub(plain, [[6, 15], [20, 60], [50, 120]]),
    af: ['Die snoepie het {a} pasteie. {b} pasteie word verkoop.', 'Hoeveel pasteie is oor?'],
    en: ['The tuck shop has {a} pies. {b} pies are sold.', 'How many pies are left?'],
  },
  {
    id: 'sosaties', tiers: [1, 3], steps: 1, make: groups([5, 8, 12], [4, 6, 10]),
    af: ['Daar is {a} sosaties by die braai. Elke sosatie het {b} stukkies vleis.', 'Hoeveel stukkies vleis is dit altesaam?'],
    en: ['There are {a} sosaties at the braai. Each sosatie has {b} pieces of meat.', 'How many pieces of meat is that altogether?'],
  },
  {
    id: 'teams', tiers: [1, 3], steps: 1, make: share([4, 6, 9]),
    af: ['Die afrigter verdeel {t} leerders in {a} gelyke spanne.', 'Hoeveel leerders is in elke span?'],
    en: ['The coach puts {t} learners into {a} equal teams.', 'How many learners are in each team?'],
  },
  {
    id: 'change', tiers: [1, 3], steps: 1,
    make(rnd, tier) {
      const price = between(rnd, 2, at<number>(tier, [9, 18, 45]));
      const paid = pick(rnd, [10, 20, 50, 100].filter((x) => x > price));
      return { v: { a: money(price), b: money(paid) }, answer: paid - price, bars: [bar([price, { q: paid - price }], paid, money)] };
    },
    af: ["{n} koop 'n koeldrank vir {a} en betaal met {b}.", 'Hoeveel rand kry {n} terug?'],
    en: ['{n} buys a cold drink for {a} and pays with {b}.', 'How many rand change does {n} get?'],
  },
  {
    id: 'taxifare', tiers: [1, 3], steps: 1, make: groups([3, 5, 8], [10, 12, 18], plain, money),
    af: ['Die taksigeld is R{b} per persoon. {a} mense ry in die taksi.', 'Hoeveel rand betaal hulle altesaam?'],
    en: ['The taxi fare is R{b} per person. {a} people ride in the taxi.', 'How many rand do they pay altogether?'],
  },
  {
    id: 'taxistop', tiers: [1, 3], steps: 1, make: sub(plain, [[6, 10], [10, 15], [12, 16]]),
    af: ["'n Minibustaksi het {a} passasiers. By die eerste stop klim {b} passasiers af.", 'Hoeveel passasiers is nog in die taksi?'],
    en: ['A minibus taxi has {a} passengers. At the first stop {b} passengers get off.', 'How many passengers are still in the taxi?'],
  },
  {
    id: 'farm', tiers: [1, 3], steps: 1, make: add(plain, [[2, 8], [10, 40], [40, 160]]),
    af: ["'n Boer het {a} koeie en {b} skape.", 'Hoeveel diere het die boer altesaam?'],
    en: ['A farmer has {a} cows and {b} sheep.', 'How many animals does the farmer have altogether?'],
  },
  {
    id: 'goals', tiers: [1, 3], steps: 1,
    make(rnd, tier, [n, m]) {
      const a = between(rnd, 5, at<number>(tier, [12, 40, 90])), b = between(rnd, 2, a - 2);
      return { v: { a, b, n, m }, answer: a - b, bars: [bar([b, { q: a - b }], a)] };
    },
    af: ['{n} het hierdie seisoen {a} doele aangeteken. {m} het {b} doele aangeteken.', 'Hoeveel meer doele het {n} as {m} aangeteken?'],
    en: ['{n} scored {a} goals this season. {m} scored {b} goals.', 'How many more goals did {n} score than {m}?'],
  },
  {
    id: 'try', tiers: [2, 3], steps: 1,
    make(rnd, tier) {
      const a = between(rnd, 2, at<number>(tier, [6, 9, 12]));
      return { v: { a }, answer: a * 5, bars: [bar(same(a, 5), { q: a * 5 })] };
    },
    af: ["In rugby is 'n drie 5 punte werd. 'n Span teken {a} keer 'n drie aan.", 'Hoeveel punte is dit?'],
    en: ['In rugby a try is worth 5 points. A team scores a try {a} times.', 'How many points is that?'],
  },
  {
    id: 'ribbon', tiers: [1, 3], steps: 1, make: sub(cm, [[6, 15], [20, 60], [60, 150]]),
    af: ["'n Stuk lint is {a} lank. {n} sny {b} daarvan af.", 'Hoeveel cm lint is oor?'],
    en: ['A piece of ribbon is {a} long. {n} cuts {b} off it.', 'How many cm of ribbon are left?'],
  },
  {
    id: 'mealie', tiers: [2, 3], steps: 1, make: groups([4, 6, 9], [5, 10, 25], kg),
    af: ["'n Sak mieliemeel weeg {b}. {n} koop {a} sakke.", 'Hoeveel kg mieliemeel is dit altesaam?'],
    en: ['A bag of maize meal weighs {b}. {n} buys {a} bags.', 'How many kg of maize meal is that altogether?'],
  },
  {
    id: 'tank', tiers: [1, 3], steps: 1, make: sub(litre),
    af: ["'n Watertenk hou {a}. {b} word gebruik.", 'Hoeveel liter water is oor?'],
    en: ['A water tank holds {a}. {b} is used.', 'How many litres of water are left?'],
  },
  {
    id: 'reading', tiers: [1, 3], steps: 1, make: add(minutes, [[5, 15], [10, 45], [20, 90]]),
    af: ['{n} lees Maandag {a} en Dinsdag {b}.', 'Hoeveel minute lees {n} altesaam?'],
    en: ['{n} reads for {a} on Monday and {b} on Tuesday.', 'How many minutes does {n} read altogether?'],
  },
  {
    id: 'half', tiers: [1, 2], steps: 1,
    make(rnd, tier) {
      const m = part(2)(rnd, tier);
      return m;
    },
    af: ['{n} het {t} lekkers en eet die helfte daarvan.', 'Hoeveel lekkers eet {n}?'],
    en: ['{n} has {t} sweets and eats half of them.', 'How many sweets does {n} eat?'],
  },
  {
    id: 'pizza', tiers: [2, 3], steps: 1, make: part(4),
    af: ["'n Pizza het {t} snye. Die gesin eet 'n kwart van die snye.", 'Hoeveel snye eet die gesin?'],
    en: ['A pizza has {t} slices. The family eats a quarter of the slices.', 'How many slices does the family eat?'],
  },
  {
    id: 'third', tiers: [3, 3], steps: 1, make: part(3),
    af: ['Daar is {t} leerders by die sportdag. \'n Derde van hulle speel sokker.', 'Hoeveel leerders speel sokker?'],
    en: ['There are {t} learners at the sports day. A third of them play soccer.', 'How many learners play soccer?'],
  },
  {
    id: 'match', tiers: [2, 3], steps: 1,
    make(rnd, tier) {
      const a = between(rnd, 10, at<number>(tier, [20, 30, 45]));
      return { v: { a }, answer: 2 * a, bars: [bar([a, a], { q: 2 * a }, minutes)] };
    },
    af: ["'n Skoolsokkerwedstryd het twee helftes van {a} minute elk.", 'Hoeveel minute duur die wedstryd altesaam?'],
    en: ['A school soccer match has two halves of {a} minutes each.', 'How many minutes does the match last altogether?'],
  },
  {
    id: 'sweets', tiers: [3, 3], steps: 1,
    make(rnd) {
      const a = 2 * between(rnd, 2, 10);
      return { v: { a }, answer: a / 2, bars: [bar(same(a / 2, 1), { q: a / 2 }, money)] };
    },
    af: ['Lekkers kos 50c elk. {n} koop {a} lekkers.', 'Hoeveel rand betaal {n}?'],
    en: ['Sweets cost 50c each. {n} buys {a} sweets.', 'How many rand does {n} pay?'],
  },
  {
    id: 'friends', tiers: [2, 3], steps: 1, make: share([5, 8, 12], money),
    af: ['{n} deel {t} gelykop tussen {a} vriende.', 'Hoeveel rand kry elke vriend?'],
    en: ['{n} shares {t} equally among {a} friends.', 'How many rand does each friend get?'],
  },

  // ----- two steps -----
  {
    id: 'change2', tiers: [4, 5], steps: 2,
    make(rnd, tier) {
      const b = between(rnd, 6, tier === 4 ? 18 : 35), c = between(rnd, 5, tier === 4 ? 15 : 28);
      const a = pick(rnd, [50, 100].filter((x) => x > b + c + 4));
      return { v: { a: money(a), b: money(b), c: money(c) }, answer: a - b - c, bars: [bar([b, c], { q: b + c }, money), bar([b + c, { q: a - b - c }], a, money)] };
    },
    af: ["{n} het {a}. {n} koop 'n pastei vir {b} en 'n koeldrank vir {c}.", 'Hoeveel rand het {n} oor?'],
    en: ['{n} has {a}. {n} buys a pie for {b} and a cold drink for {c}.', 'How many rand does {n} have left?'],
  },
  {
    id: 'taxi2', tiers: [4, 5], steps: 2,
    make(rnd, tier) {
      const a = between(rnd, 12, tier === 4 ? 30 : 60), b = between(rnd, 4, Math.min(a - 2, 20)), c = between(rnd, 2, tier === 4 ? 12 : 25);
      return { v: { a, b, c }, answer: a - b + c, bars: [bar([b, { q: a - b }], a), bar([a - b, c], { q: a - b + c })] };
    },
    af: ["'n Taksi het {a} passasiers. By die eerste stop klim {b} af en {c} klim op.", 'Hoeveel passasiers is nou in die taksi?'],
    en: ['A taxi has {a} passengers. At the first stop {b} get off and {c} get on.', 'How many passengers are in the taxi now?'],
  },
  {
    id: 'boxes', tiers: [4, 5], steps: 2,
    make(rnd, tier) {
      const a = between(rnd, 3, tier === 4 ? 6 : 9), b = between(rnd, 4, tier === 4 ? 10 : 12), c = between(rnd, 3, 25);
      return { v: { a, b, c }, answer: a * b + c, bars: [bar(same(a, b), { q: a * b }), bar([a * b, c], { q: a * b + c })] };
    },
    af: ['Die snoepie het {a} bokse met {b} appels in elke boks, en nog {c} los appels.', 'Hoeveel appels is dit altesaam?'],
    en: ['The tuck shop has {a} boxes with {b} apples in each box, and {c} loose apples.', 'How many apples is that altogether?'],
  },
  {
    id: 'bread', tiers: [4, 5], steps: 2,
    make(rnd, tier) {
      const a = between(rnd, 2, tier === 4 ? 4 : 7), b = between(rnd, 11, tier === 4 ? 16 : 24);
      const c = pick(rnd, [50, 100, 200].filter((x) => x > a * b));
      return { v: { a, b: money(b), c: money(c) }, answer: c - a * b, bars: [bar(same(a, b), { q: a * b }, money), bar([a * b, { q: c - a * b }], c, money)] };
    },
    af: ['{n} koop {a} brode teen {b} elk en betaal met {c}.', 'Hoeveel rand kry {n} terug?'],
    en: ['{n} buys {a} loaves of bread at {b} each and pays with {c}.', 'How many rand change does {n} get?'],
  },
  {
    id: 'rugby2', tiers: [4, 5], steps: 2,
    make(rnd, tier) {
      const a = between(rnd, 2, tier === 4 ? 5 : 8), b = between(rnd, 2, tier === 4 ? 4 : 7);
      return { v: { a, b }, answer: a * 5 + b * 3, bars: [bar(same(a, 5), { q: a * 5 }), bar(same(b, 3), { q: b * 3 }), bar([a * 5, b * 3], { q: a * 5 + b * 3 })] };
    },
    af: ["In rugby is 'n drie 5 punte werd en 'n strafskop 3 punte. 'n Span teken {a} keer 'n drie en {b} keer 'n strafskop aan.", 'Hoeveel punte is dit altesaam?'],
    en: ['In rugby a try is worth 5 points and a penalty is worth 3 points. A team scores {a} tries and {b} penalties.', 'How many points is that altogether?'],
  },
  {
    id: 'oranges', tiers: [4, 5], steps: 2,
    make(rnd, tier) {
      const a = pick(rnd, [4, 5, 6]), bags = between(rnd, 5, tier === 4 ? 9 : 14), b = between(rnd, 2, bags - 2);
      const t = a * bags;
      return { v: { a, b, t }, answer: bags - b, bars: [bar(same(bags, a), t), bar([b, { q: bags - b }], bags)] };
    },
    af: ['{n} pak {t} lemoene in sakke van {a}. Daarna word {b} sakke verkoop.', 'Hoeveel sakke is oor?'],
    en: ['{n} packs {t} oranges into bags of {a}. Then {b} bags are sold.', 'How many bags are left?'],
  },
  {
    id: 'cakes', tiers: [4, 5], steps: 2,
    make(rnd, tier) {
      const a = between(rnd, 2, 3), b = between(rnd, 2, tier === 4 ? 4 : 6);
      const c = a * b + between(rnd, 2, 9);
      return { v: { a, b, c }, answer: c - a * b, bars: [bar(same(b, a), { q: a * b }, litre), bar([a * b, { q: c - a * b }], c, litre)] };
    },
    af: ['Elke koek het {a} liter melk nodig. {n} bak {b} koeke en het {c} liter melk.', 'Hoeveel liter melk is oor?'],
    en: ['Each cake needs {a} litres of milk. {n} bakes {b} cakes and has {c} litres of milk.', 'How many litres of milk are left?'],
  },
  {
    id: 'bus', tiers: [4, 5], steps: 2,
    make(rnd, tier) {
      const a = between(rnd, 10, tier === 4 ? 25 : 45), b = between(rnd, 3, tier === 4 ? 5 : 8);
      return { v: { a, b }, answer: 2 * a * b, bars: [bar([a, a], { q: 2 * a }, minutes), bar(same(b, 2 * a), { q: 2 * a * b }, minutes)] };
    },
    af: ['Die bus ry {a} minute skool toe. {n} ry elke dag skool toe en terug huis toe.', 'Hoeveel minute ry {n} in {b} dae?'],
    en: ['The bus takes {a} minutes to drive to school. {n} rides to school and back home every day.', 'How many minutes does {n} ride in {b} days?'],
  },
  {
    id: 'walk', tiers: [4, 5], steps: 2,
    make(rnd, tier) {
      const each = between(rnd, 3, tier === 4 ? 8 : 15), t = each * 4;
      return { v: { t }, answer: 3 * each, bars: [bar([each, { q: 3 * each }], t)] };
    },
    af: ["In 'n klas is daar {t} leerders. 'n Kwart van hulle stap skool toe. Die res ry taksi.", 'Hoeveel leerders ry taksi?'],
    en: ['A class has {t} learners. A quarter of them walk to school. The rest come by taxi.', 'How many learners come by taxi?'],
  },
  {
    id: 'zoo', tiers: [4, 5], steps: 2,
    make(rnd, tier) {
      const a = between(rnd, 3, tier === 4 ? 6 : 9), b = between(rnd, 3, tier === 4 ? 5 : 8), c = a * b + between(rnd, 4, 30);
      return { v: { a, b, c }, answer: c - a * b, bars: [bar(same(a, b), { q: a * b }), bar([a * b, { q: c - a * b }], c)] };
    },
    af: ["'n Dieretuin het {a} ape. Elke aap eet {b} piesangs per dag. Die dieretuin het {c} piesangs.", 'Hoeveel piesangs is na een dag oor?'],
    en: ['A zoo has {a} monkeys. Each monkey eats {b} bananas a day. The zoo has {c} bananas.', 'How many bananas are left after one day?'],
  },
  {
    id: 'stationery', tiers: [4, 5], steps: 2,
    make(rnd, tier) {
      const a = between(rnd, 3, tier === 4 ? 8 : 15), b = between(rnd, 2, tier === 4 ? 6 : 12), c = between(rnd, 2, tier === 4 ? 4 : 8);
      return { v: { a: money(a), b: money(b), c }, answer: (a + b) * c, bars: [bar([a, b], { q: a + b }, money), bar(same(c, a + b), { q: (a + b) * c }, money)] };
    },
    af: ["'n Liniaal kos {a} en 'n pen kos {b}. {n} koop {c} van elk.", 'Hoeveel rand betaal {n} altesaam?'],
    en: ['A ruler costs {a} and a pen costs {b}. {n} buys {c} of each.', 'How many rand does {n} pay altogether?'],
  },
  {
    id: 'potatoes', tiers: [4, 5], steps: 2,
    make(rnd, tier) {
      const a = between(rnd, 2, tier === 4 ? 5 : 10), b = between(rnd, 2, tier === 4 ? 4 : 6), c = between(rnd, 2, 9);
      return { v: { a, b, c }, answer: a * b + c, bars: [bar(same(b, a), { q: a * b }, kg), bar([a * b, c], { q: a * b + c }, kg)] };
    },
    af: ["'n Sak aartappels weeg {a} kg. {n} koop {b} sakke en {c} kg uie.", 'Hoeveel kg is dit altesaam?'],
    en: ['A bag of potatoes weighs {a} kg. {n} buys {b} bags and {c} kg of onions.', 'How many kg is that altogether?'],
  },
];

/** A number that does not belong to the problem, in a sentence that does not either. */
const DISTRACTORS: Record<Lang, readonly string[]> = {
  af: ['Dit is {x} km na die winkel.', 'Die skool het {x} klaskamers.', 'Daar is {x} bome op die speelgrond.', 'Die boek het {x} bladsye.', 'Die onderwyser is {x} jaar oud.'],
  en: ['The shop is {x} km away.', 'The school has {x} classrooms.', 'There are {x} trees on the playground.', 'The book has {x} pages.', 'The teacher is {x} years old.'],
};

export interface WordSum {
  id: string;
  steps: 1 | 2;
  vars: Vars;
  answer: number;
  bars: Bar[];
  /** the number that does not belong to the problem (harder steps) */
  distractor?: number;
  /** where in the story the distractor sentence is (an index into DISTRACTORS) */
  distractorAt?: number;
}

export const WORDSUM_IDS = TEMPLATES.map((x) => x.id);

export function templatesAt(tier: number): string[] {
  const step = Math.max(1, Math.min(5, Math.round(tier)));
  return TEMPLATES.filter((x) => x.tiers[0] <= step && step <= x.tiers[1]).map((x) => x.id);
}

/** The whole numbers in everything the problem tells. */
function numbersIn(ws: Pick<WordSum, 'vars' | 'answer' | 'bars'>): Set<number> {
  const out = new Set<number>([ws.answer]);
  for (const x of Object.values(ws.vars)) for (const m of String(x).matchAll(/\d+/g)) out.add(Number(m[0]));
  for (const b of ws.bars) {
    out.add(b.total.value);
    for (const s of b.segs) out.add(s.value);
  }
  return out;
}

export function makeWordSum(tier: number, rnd: Rnd, avoid: readonly string[] = []): WordSum {
  const step = Math.max(1, Math.min(5, Math.round(tier)));
  const ids = templatesAt(step);
  const fresh = ids.filter((id) => !avoid.includes(id));
  const chosen = pick(rnd, fresh.length ? fresh : ids);
  const tpl = TEMPLATES.find((x) => x.id === chosen)!;
  const first = pick(rnd, NAMES);
  const second = pick(rnd, NAMES.filter((x) => x !== first));
  const made = tpl.make(rnd, step, [first, second]);
  const ws: WordSum = { id: tpl.id, steps: tpl.steps, vars: { n: first, m: second, ...made.v }, answer: made.answer, bars: made.bars };
  if (step >= 4 && (step === 5 || rnd() < 0.5)) {
    const used = numbersIn(ws);
    let x: number;
    do x = between(rnd, 3, 60);
    while (used.has(x));
    ws.distractor = x;
    ws.distractorAt = between(rnd, 0, DISTRACTORS.af.length - 1);
  }
  return ws;
}

const fill = (text: string, vars: Vars): string => text.replace(/\{(\w+)\}/g, (all, key: string) => (key in vars ? String(vars[key]) : all));

/** The problem as it is read: the story, perhaps a sentence that does not matter, and the question. */
export function wordSumText(ws: WordSum, l: Lang): { story: string; ask: string; text: string } {
  const tpl = TEMPLATES.find((x) => x.id === ws.id)!;
  const [story, ask] = tpl[l];
  const vars: Vars = { ...ws.vars };
  const extra = ws.distractor === undefined ? '' : ` ${fill(DISTRACTORS[l][ws.distractorAt ?? 0], { x: ws.distractor })}`;
  const s = `${fill(story, vars)}${extra}`;
  const q = fill(ask, vars);
  return { story: s, ask: q, text: `${s} ${q}` };
}

/** A hint is a bar model in rows of this many parts at most. */
export const MAX_BAR_PARTS = 12;
