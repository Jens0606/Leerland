// Enrichment: what animals like to play with. A toy that suits a kind makes it happier than a toy that does not. Pure.
import { ITEM } from './catalogue';
import type { Exhibit } from './layout';
import type { Species } from './types';

/** The things in a pen that count as toys (a placed thing of one of these kinds). */
export const TOY_KINDS: readonly string[] = [
  'ball', 'rope-swing', 'tyre-swing', 'tyres', 'climbing-frame', 'scratch-post', 'termite-mound', 'mud-pit', 'perch', 'log', 'stump', 'puzzle-feeder', 'toy-mirror', 'ice-block', 'ice-pile', 'seaweed', 'kelp', 'coral', 'treasure-chest',
];

interface Rule { match: (sp: Species) => boolean; likes: readonly string[]; label: { af: string; en: string } }
const shapeIn = (...s: string[]) => (sp: Species): boolean => s.includes(sp.shape);
const idIn = (re: RegExp) => (sp: Species): boolean => re.test(sp.id);

/** The first rule that fits a kind decides what it likes (up to four toys). */
const RULES: readonly Rule[] = [
  { match: idIn(/goat|ibex|markhor|tahr|chamois|mouflon/), likes: ['climbing-frame', 'stump', 'ball'], label: { af: 'Bergbokke', en: 'Mountain goats' } },
  { match: idIn(/meerkat|aardvark|anteater|pangolin|echidna/), likes: ['termite-mound', 'log', 'puzzle-feeder'], label: { af: 'Miere-eters en meerkatte', en: 'Meerkats and ant-eaters' } },
  { match: shapeIn('bigcat', 'cat'), likes: ['scratch-post', 'ball', 'puzzle-feeder', 'log'], label: { af: 'Katte', en: 'Cats' } },
  { match: shapeIn('bear'), likes: ['puzzle-feeder', 'log', 'mud-pit', 'tyres'], label: { af: 'Bere', en: 'Bears' } },
  { match: shapeIn('dog'), likes: ['ball', 'tyres', 'puzzle-feeder', 'log'], label: { af: 'Honde en wolwe', en: 'Dogs and wolves' } },
  { match: shapeIn('ape', 'primate'), likes: ['climbing-frame', 'rope-swing', 'tyre-swing', 'puzzle-feeder'], label: { af: 'Ape', en: 'Apes and monkeys' } },
  { match: shapeIn('sloth'), likes: ['rope-swing', 'climbing-frame'], label: { af: 'Luiaards', en: 'Sloths' } },
  { match: shapeIn('elephant'), likes: ['mud-pit', 'ball', 'tyres', 'log'], label: { af: 'Olifante', en: 'Elephants' } },
  { match: shapeIn('rhino', 'hippo', 'pig'), likes: ['mud-pit', 'ball', 'puzzle-feeder'], label: { af: 'Rynosse, seekoeie en varke', en: 'Rhinos, hippos and pigs' } },
  { match: shapeIn('hoofed', 'camel', 'tall'), likes: ['ball', 'tyres', 'log', 'scratch-post'], label: { af: 'Hoefdiere', en: 'Hoofed animals' } },
  { match: shapeIn('rodent', 'marsupial', 'armadillo', 'spiny'), likes: ['log', 'climbing-frame', 'puzzle-feeder', 'tyres'], label: { af: 'Klein soogdiere', en: 'Small mammals' } },
  { match: shapeIn('penguin'), likes: ['ice-block', 'ball', 'toy-mirror'], label: { af: 'Pikkewyne', en: 'Penguins' } },
  { match: shapeIn('seal', 'otter', 'manatee'), likes: ['ball', 'puzzle-feeder', 'seaweed', 'mud-pit'], label: { af: 'Robbe en otters', en: 'Seals and otters' } },
  { match: shapeIn('dolphin', 'whale', 'shark', 'ray'), likes: ['ball', 'kelp', 'coral'], label: { af: 'Seediere', en: 'Sea animals' } },
  { match: shapeIn('fish', 'seahorse', 'jelly', 'starfish', 'octopus'), likes: ['coral', 'kelp', 'seaweed', 'treasure-chest'], label: { af: 'Visse en seediere', en: 'Fish and sea animals' } },
  { match: shapeIn('bird', 'bigbird'), likes: ['perch', 'toy-mirror', 'puzzle-feeder', 'rope-swing'], label: { af: 'Voëls', en: 'Birds' } },
  { match: shapeIn('waterbird'), likes: ['perch', 'toy-mirror', 'ball'], label: { af: 'Watervoëls', en: 'Water birds' } },
  { match: shapeIn('croc', 'turtle'), likes: ['mud-pit', 'log', 'seaweed'], label: { af: 'Krokodille en skilpaaie', en: 'Crocodiles and turtles' } },
  { match: shapeIn('reptile', 'snake'), likes: ['log', 'climbing-frame', 'puzzle-feeder'], label: { af: 'Reptiele', en: 'Reptiles' } },
  { match: shapeIn('frog'), likes: ['mud-pit', 'log', 'seaweed'], label: { af: 'Paddas', en: 'Frogs' } },
];
const FALLBACK: Rule = { match: () => true, likes: ['ball', 'log', 'puzzle-feeder'], label: { af: 'Diere', en: 'Animals' } };

const ruleOf = (sp: Species): Rule => RULES.find((r) => r.match(sp)) ?? FALLBACK;
export const likedToys = (sp: Species): readonly string[] => ruleOf(sp).likes;
/** A short name of the sort of animal that a toy is for (for the "likes" hint). */
export const likeLabel = (sp: Species): { af: string; en: string } => ruleOf(sp).label;

/** The kinds of animal (by label) that like a toy, in the order of the rules. */
export function likedBy(toy: string): Array<{ af: string; en: string }> {
  const out: Array<{ af: string; en: string }> = [];
  for (const r of RULES) if (r.likes.includes(toy) && !out.includes(r.label)) out.push(r.label);
  return out;
}

/** How many of the toys that suit a kind stand in the pen (each kind of toy counts once, at most three). */
export function likedHere(sp: Species, items: ReadonlyArray<{ kind: string }>): string[] {
  const want = likedToys(sp);
  const have = new Set(items.map((i) => i.kind));
  return want.filter((k) => have.has(k)).slice(0, 3);
}

/** How much a pen's liked toys add to an animal's happiness (target points). */
export const TOY_JOY = 2.5;
export const toyJoy = (sp: Species, ex: Pick<Exhibit, 'items'> | undefined): number => (ex ? likedHere(sp, ex.items).length * TOY_JOY : 0);

/** Whether a thing is a toy that the shop knows. */
export const isToy = (kind: string): boolean => TOY_KINDS.includes(kind) && ITEM.has(kind);
