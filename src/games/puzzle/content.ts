// What the puzzle games say and show: the lists of things to put in order,
// and the children, hats and pets of the logic puzzles with every sentence
// they can make. Nothing here touches the screen, so that the list of voice
// clips (src/voice/phrases.ts) can ask for it.
import type { Lang, SayKey } from '../../i18n';
import { SAY } from '../../i18n';
import { word } from '../../content/words';
import { HISTORY } from '../../content/know/history';

// ----- timelines -----

export interface TlItem {
  id: string;
  pic: string;
  af: string;
  en: string;
}

const I = (id: string, pic: string, af: string, en: string): TlItem => ({ id, pic, af, en });

export interface TlSet {
  id: string;
  /** the question: "What happens first?" */
  ask: SayKey;
  /** the things, in the right order */
  items: TlItem[];
  /** the lowest step of the game that uses it */
  from: number;
}

export const TL_SETS: TlSet[] = [
  { id: 'day', ask: 'tlDay', from: 1, items: [I('morning', 'sunrise', 'oggend', 'morning'), I('noon', 'sun', 'middag', 'afternoon'), I('evening', 'sunset', 'aand', 'evening'), I('night', 'crescent-moon', 'nag', 'night')] },
  { id: 'chick', ask: 'tlGrow', from: 1, items: [I('egg', 'egg', 'eier', 'egg'), I('hatching', 'hatching-chick', 'uitbroei', 'hatching'), I('chick', 'baby-chick', 'kuiken', 'chick'), I('rooster', 'rooster', 'haan', 'rooster')] },
  { id: 'tree', ask: 'tlGrow', from: 1, items: [I('seedling', 'seedling', 'saailing', 'seedling'), I('tree', 'deciduous-tree', 'boom', 'tree'), I('blossom', 'blossom', 'blom', 'blossom'), I('apple', 'red-apple', 'appel', 'apple')] },
  { id: 'seasons', ask: 'tlSeasons', from: 1, items: [I('spring', 'blossom', 'lente', 'spring'), I('summer', 'sun', 'somer', 'summer'), I('autumn', 'fallen-leaf', 'herfs', 'autumn'), I('winter', 'snowflake', 'winter', 'winter')] },
  { id: 'person', ask: 'tlGrow', from: 2, items: [I('baby', 'baby', 'baba', 'baby'), I('child', 'child', 'kind', 'child'), I('adult', 'woman', 'volwassene', 'adult'), I('elder', 'older-person', 'oumens', 'elder')] },
  { id: 'morning', ask: 'tlMorning', from: 2, items: [I('wake', 'person-in-bed', 'wakker word', 'wake up'), I('teeth', 'toothbrush', 'tande borsel', 'brush teeth'), I('breakfast', 'bowl-with-spoon', 'ontbyt', 'breakfast'), I('school', 'school', 'skool toe', 'go to school')] },
  { id: 'bread', ask: 'tlBread', from: 3, items: [I('grain', 'sheaf-of-rice', 'graan', 'grain'), I('dough', 'bowl-with-spoon', 'deeg', 'dough'), I('bake', 'fire', 'bak', 'bake'), I('loaf', 'bread', 'brood', 'bread'), I('eat', 'fork-and-knife-with-plate', 'eet', 'eat')] },
];

/**
 * History, from long ago to nearly now. Each stage has things that belong to
 * it, one of which is picked: things of the same stage are never in the same
 * puzzle, so the order is always certain. The things are those of the history
 * questions (src/content/know/history.ts), so they have their pictures and voice clips there.
 */
export const HISTORY_STAGES: Array<{ ids: string[] }> = [
  { ids: ['dinosaur'] },
  { ids: ['axe', 'fire', 'mammoth'] },
  { ids: ['seedling', 'maize'] },
  { ids: ['scroll'] },
  { ids: ['castle'] },
  { ids: ['ship'] },
  { ids: ['telescope'] },
  { ids: ['train'] },
  { ids: ['telephone', 'lightbulb'] },
  { ids: ['aeroplane'] },
  { ids: ['computer'] },
  { ids: ['rocket'] },
  { ids: ['moon'] },
];

export function historyItem(id: string): TlItem {
  const x = HISTORY.things.find((th) => th.id === id);
  if (!x?.pic) throw new Error(`Unknown history thing: ${id}`);
  return { id, pic: x.pic, af: x.af, en: x.en };
}

export const HISTORY_ITEMS: TlItem[] = HISTORY_STAGES.flatMap((s) => s.ids.map(historyItem));

// ----- the logic puzzles: children, hats and pets -----

export interface Kid {
  name: string;
  pic: string;
}

export const KIDS: Kid[] = [
  { name: 'Anna', pic: 'girl' },
  { name: 'Ben', pic: 'boy' },
  { name: 'Thandi', pic: 'child' },
  { name: 'Sipho', pic: 'baby' },
];

/** The hats: the colours of the colour names of the app. */
export const HAT_NAMES: SayKey[] = ['colourRed', 'colourBlue', 'colourYellow', 'colourGreen'];
export const HAT_HEX = ['#e5484d', '#3b82f6', '#f5c518', '#3fa34d'];
export const PETS = ['dog', 'cat', 'rabbit', 'fish'];

export type Attr = 'hat' | 'pet';

export type Clue =
  | { kind: 'has'; attr: Attr; kid: number; value: number; yes: boolean }
  | { kind: 'link'; hat: number; pet: number; yes: boolean };

const hatName = (lang: Lang, v: number) => SAY[HAT_NAMES[v]][lang];
const petName = (lang: Lang, v: number) => word(PETS[v])[lang];

export function clueText(lang: Lang, c: Clue): string {
  const af = lang === 'af';
  if (c.kind === 'has') {
    const who = KIDS[c.kid].name;
    if (c.attr === 'hat') return af ? (c.yes ? `${who} het die ${hatName(lang, c.value)} hoed.` : `${who} het nie die ${hatName(lang, c.value)} hoed nie.`) : c.yes ? `${who} has the ${hatName(lang, c.value)} hat.` : `${who} does not have the ${hatName(lang, c.value)} hat.`;
    return af ? (c.yes ? `${who} het 'n ${petName(lang, c.value)}.` : `${who} het nie 'n ${petName(lang, c.value)} nie.`) : c.yes ? `${who} has a ${petName(lang, c.value)}.` : `${who} does not have a ${petName(lang, c.value)}.`;
  }
  const who = af ? `Die kind met die ${hatName(lang, c.hat)} hoed` : `The child with the ${hatName(lang, c.hat)} hat`;
  return af ? (c.yes ? `${who} het 'n ${petName(lang, c.pet)}.` : `${who} het nie 'n ${petName(lang, c.pet)} nie.`) : c.yes ? `${who} has a ${petName(lang, c.pet)}.` : `${who} does not have a ${petName(lang, c.pet)}.`;
}

/** "Who has the red hat?" / "Who has the dog?" */
export function whoText(lang: Lang, attr: Attr, value: number): string {
  if (lang === 'af') return attr === 'hat' ? `Wie het die ${hatName(lang, value)} hoed?` : `Wie het die ${petName(lang, value)}?`;
  return attr === 'hat' ? `Who has the ${hatName(lang, value)} hat?` : `Who has the ${petName(lang, value)}?`;
}

/** Every clip the puzzle games say besides the phrases of the app's own list. */
export function puzzleClips(lang: Lang): string[] {
  const out = new Set<string>();
  for (const s of TL_SETS) for (const x of s.items) out.add(x[lang]);
  for (const x of HISTORY_ITEMS) out.add(x[lang]);
  for (const k of KIDS) out.add(k.name);
  for (let kid = 0; kid < KIDS.length; kid++) {
    for (let v = 0; v < 4; v++) {
      for (const attr of ['hat', 'pet'] as const) for (const yes of [true, false]) out.add(clueText(lang, { kind: 'has', attr, kid, value: v, yes }));
      out.add(whoText(lang, 'hat', v));
      out.add(whoText(lang, 'pet', v));
      for (let p = 0; p < 4; p++) for (const yes of [true, false]) out.add(clueText(lang, { kind: 'link', hat: v, pet: p, yes }));
    }
  }
  return [...out];
}
