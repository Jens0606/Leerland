// "Logic grid": tiny deduction puzzles. Three or four children, each with a
// hat of their own colour (and later a pet), and a few clues. The clues are
// always enough for exactly one answer (the generator checks this with the
// solver), and never more than needed.
import { lang, t } from '../../i18n';
import { word } from '../../content/words';
import type { TierBands } from '../../levels';
import { h, pic, shuffle, svg } from '../../ui/dom';
import type { Option, Question, QuizSpec, Rnd } from '../quiz';
import { HAT_HEX, KIDS, PETS, clueText, whoText, type Attr, type Clue } from './content';

export const DEDUCE_BANDS: TierBands = { '3-5': [1, 1], '6-8': [1, 4], '9-11': [3, 5] };

/** Who has what: `hat[kid]` is the hat of that child, `pet[kid]` its pet (when there are pets). */
export interface Truth {
  hat: number[];
  pet: number[] | null;
}

export function holds(c: Clue, x: Truth): boolean {
  if (c.kind === 'has') {
    const mine = c.attr === 'hat' ? x.hat : x.pet;
    return mine !== null && (mine[c.kid] === c.value) === c.yes;
  }
  if (!x.pet) return false;
  const kid = x.hat.indexOf(c.hat);
  return (x.pet[kid] === c.pet) === c.yes;
}

const permutations = (n: number): number[][] => {
  if (n === 0) return [[]];
  const out: number[][] = [];
  for (const rest of permutations(n - 1)) for (let i = 0; i <= rest.length; i++) out.push([...rest.slice(0, i), n - 1, ...rest.slice(i)]);
  return out;
};

/** In how many ways the clues can be true (counted up to `limit`). */
export function countAnswers(n: number, pets: boolean, clues: Clue[], limit = 2): number {
  let count = 0;
  const perms = permutations(n);
  for (const hat of perms) {
    for (const pet of pets ? perms : [null]) {
      if (clues.every((c) => holds(c, { hat, pet }))) {
        count++;
        if (count >= limit) return count;
      }
    }
  }
  return count;
}

export interface DeducePuzzle {
  n: number;
  pets: boolean;
  truth: Truth;
  clues: Clue[];
  ask: { attr: Attr; value: number };
  /** the child who is asked for */
  answer: number;
}

/** What may be said in the clues of a step: whether the statements may be positive, negative, or about hat and pet together. */
export interface Rules {
  n: number;
  pets: boolean;
  positive: boolean;
  negative: boolean;
  links: boolean;
  /** at least one clue says what somebody does not have */
  needNegative?: boolean;
}

function allClues(r: Rules, x: Truth): Clue[] {
  const out: Clue[] = [];
  const attrs: Attr[] = r.pets ? ['hat', 'pet'] : ['hat'];
  for (const attr of attrs) {
    for (let kid = 0; kid < r.n; kid++) {
      for (let value = 0; value < r.n; value++) {
        for (const yes of [true, false]) {
          if ((yes && !r.positive) || (!yes && !r.negative)) continue;
          const c: Clue = { kind: 'has', attr, kid, value, yes };
          if (holds(c, x)) out.push(c);
        }
      }
    }
  }
  if (r.links && r.pets) {
    for (let hat = 0; hat < r.n; hat++) {
      for (let pet = 0; pet < r.n; pet++) {
        for (const yes of [true, false]) {
          if ((yes && !r.positive) || (!yes && !r.negative)) continue;
          const c: Clue = { kind: 'link', hat, pet, yes };
          if (holds(c, x)) out.push(c);
        }
      }
    }
  }
  return out;
}

/** Clues that give exactly one answer, none of them needless. */
export function makeDeduce(r: Rules, rnd: Rnd): DeducePuzzle {
  const { n, pets } = r;
  let best: DeducePuzzle | null = null;
  let made = 0;
  for (let attempt = 0; attempt < 300 && made < 10; attempt++) {
    const truth: Truth = { hat: shuffle([...Array(n).keys()], rnd), pet: pets ? shuffle([...Array(n).keys()], rnd) : null };
    const pool = shuffle(allClues(r, truth), rnd);
    let clues: Clue[] = [];
    let left = countAnswers(n, pets, clues, Infinity);
    for (const c of pool) {
      if (left === 1) break;
      const next = countAnswers(n, pets, [...clues, c], Infinity);
      if (next < left) {
        clues.push(c);
        left = next;
      }
    }
    if (left !== 1) continue;
    // none is needless: take out any that the others make unnecessary
    for (const c of [...clues]) {
      const rest = clues.filter((o) => o !== c);
      if (countAnswers(n, pets, rest, 2) === 1) clues = rest;
    }
    // something to say about the kind of clue of the step
    if (r.needNegative && !clues.some((c) => !c.yes)) continue;
    // ask for something that is not simply told in a clue
    const told = (attr: Attr, value: number) => clues.some((c) => c.kind === 'has' && c.yes && c.attr === attr && c.value === value);
    const asks: Array<{ attr: Attr; value: number }> = [];
    for (const attr of pets ? (['hat', 'pet'] as Attr[]) : (['hat'] as Attr[])) for (let value = 0; value < n; value++) asks.push({ attr, value });
    const hard = asks.filter((a) => !told(a.attr, a.value));
    const ask = shuffle(hard.length ? hard : asks, rnd)[0];
    const answer = (ask.attr === 'hat' ? truth.hat : truth.pet!).indexOf(ask.value);
    // a few tries, and the one with the fewest clues is kept: short puzzles are nicer to read
    made++;
    if (!best || clues.length < best.clues.length) best = { n, pets, truth, clues: shuffle(clues, rnd), ask, answer };
  }
  if (!best) throw new Error('no puzzle made');
  return best;
}

const STEPS: Rules[] = [
  { n: 3, pets: false, positive: true, negative: false, links: false },
  { n: 3, pets: false, positive: true, negative: true, links: false, needNegative: true },
  { n: 3, pets: true, positive: true, negative: true, links: true },
  { n: 4, pets: false, positive: true, negative: true, links: false, needNegative: true },
  { n: 4, pets: true, positive: true, negative: true, links: true, needNegative: true },
];

export const deduceRules = (tier: number): Rules => STEPS[Math.max(1, Math.min(STEPS.length, Math.round(tier))) - 1];

// ----- the pictures -----

/** A party hat in a colour. */
export function hatPicture(hex: string): SVGSVGElement {
  const s = svg('svg', { viewBox: '0 0 100 100', class: 'dd-hat', 'aria-hidden': 'true' });
  s.append(
    svg('polygon', { points: '50,8 86,84 14,84', fill: hex, stroke: 'rgba(0,0,0,0.3)', 'stroke-width': 3, 'stroke-linejoin': 'round' }),
    svg('circle', { cx: 50, cy: 10, r: 8, fill: '#fffdf6', stroke: 'rgba(0,0,0,0.25)', 'stroke-width': 2.5 }),
    svg('circle', { cx: 40, cy: 52, r: 5, fill: 'rgba(255,255,255,0.7)' }),
    svg('circle', { cx: 58, cy: 40, r: 4, fill: 'rgba(255,255,255,0.7)' }),
    svg('circle', { cx: 60, cy: 68, r: 5, fill: 'rgba(255,255,255,0.7)' }),
    svg('rect', { x: 10, y: 82, width: 80, height: 9, rx: 4, fill: 'rgba(255,255,255,0.8)', stroke: 'rgba(0,0,0,0.2)', 'stroke-width': 2 }),
  );
  return s;
}

const kidPicture = (k: number) => h('span', { class: 'dd-kid' }, pic(KIDS[k].pic), h('span', { class: 'dd-name' }, KIDS[k].name));
const thing = (attr: Attr, value: number): Node => (attr === 'hat' ? hatPicture(HAT_HEX[value]) : pic(word(PETS[value]).pic, 'dd-pet'));

/** A sign between two pictures: equals, or crossed out. */
function sign(yes: boolean): SVGSVGElement {
  const s = svg('svg', { viewBox: '0 0 40 40', class: `dd-sign ${yes ? 'yes' : 'no'}`, 'aria-hidden': 'true' });
  s.append(svg('path', { d: 'M8 15 H32 M8 25 H32', stroke: 'currentColor', 'stroke-width': 4.5, 'stroke-linecap': 'round', fill: 'none' }));
  if (!yes) s.append(svg('path', { d: 'M10 33 L30 7', stroke: '#d9482b', 'stroke-width': 4.5, 'stroke-linecap': 'round', fill: 'none' }));
  return s;
}

function clueCard(c: Clue): HTMLElement {
  const left = c.kind === 'has' ? kidPicture(c.kid) : h('span', { class: 'dd-kid' }, hatPicture(HAT_HEX[c.hat]));
  const right = c.kind === 'has' ? thing(c.attr, c.value) : thing('pet', c.pet);
  return h('div', { class: `dd-clue ${c.yes ? 'yes' : 'no'}`, 'data-kind': c.kind }, h('span', { class: 'dd-pics' }, left, sign(c.yes), right), h('span', { class: 'dd-text' }, clueText(lang(), c)));
}

function deduceQuestion(tier: number, rnd: Rnd): Question {
  const rules = deduceRules(tier);
  const p = makeDeduce(rules, rnd);
  const ask = whoText(lang(), p.ask.attr, p.ask.value);
  const options: Option[] = shuffle([...Array(p.n).keys()], rnd).map((k) => ({ draw: () => kidPicture(k), say: KIDS[k].name }));
  const order = options.map((o) => KIDS.findIndex((k) => k.name === o.say));
  return {
    show(host) {
      host.append(
        h('div', { class: 'dd-clues' }, ...p.clues.map(clueCard)),
        h('div', { class: 'dd-ask' }, thing(p.ask.attr, p.ask.value), h('span', { class: 'dd-ask-text' }, ask)),
      );
    },
    say: [t('ddLook'), ...p.clues.map((c) => clueText(lang(), c)), ask],
    answer: { kind: 'choice', cls: 'dd-options', options, correct: order.indexOf(p.answer) },
    explain: [t('itIs'), KIDS[p.answer].name],
    seconds: 25 + 12 * p.clues.length,
  };
}

export const deduceQuiz: QuizSpec = { game: 'deduce', bands: DEDUCE_BANDS, length: () => 4, make: (tier, rnd) => deduceQuestion(tier, rnd) };
