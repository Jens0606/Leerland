// Small true facts about animals for the zoo quiz: what a group of them is called, and what a baby is called. Matched on the animal's id.
// `ok` lists every word that is also right for that animal (so that a wrong option is never a right one in disguise); the quiz picks its wrong
// options from the pools below, minus the `ok` words. Only animals whose names are well known are here: the others get other questions.

export interface Word { af: string; en: string; okAf: readonly string[]; okEn: readonly string[] }
export interface Lore { match: RegExp; group?: Word; baby?: Word }

const W = (af: string, en: string, okAf: string[] = [], okEn: string[] = []): Word => ({ af, en, okAf: [af, ...okAf], okEn: [en, ...okEn] });

const LORE: Lore[] = [
  { match: /^african-lion$/, group: W('trop', 'pride', ['troep']), baby: W('welpie', 'cub', ['leeuwelpie', 'katjie']) },
  { match: /elephant/, group: W('trop', 'herd', ['kudde']), baby: W('kalfie', 'calf', ['kalf']) },
  { match: /^(grey|arctic)-wolf$/, group: W('trop', 'pack', ['troep']), baby: W('welpie', 'pup', [], ['cub']) },
  { match: /penguin/, group: W('kolonie', 'colony', [], ['flock', 'waddle']), baby: W('kuiken', 'chick') },
  { match: /^(bottlenose-dolphin|beluga|orca|southern-right-whale)$/, group: W('skool', 'pod', ['trop'], ['school']), baby: W('kalfie', 'calf', ['kalf']) },
  { match: /^(clownfish|blue-tang)$/, group: W('skool', 'school', [], ['shoal']) },
  { match: /zebra/, group: W('trop', 'herd', ['kudde'], ['dazzle']), baby: W('vul', 'foal', ['sebravul']) },
  { match: /^giraffe$/, group: W('trop', 'herd', ['kudde'], ['tower']), baby: W('kalfie', 'calf', ['kalf']) },
  { match: /^hippo$/, group: W('trop', 'herd', ['kudde'], ['pod', 'bloat']), baby: W('kalfie', 'calf', ['kalf']) },
  { match: /rhino/, group: W('trop', 'herd', ['kudde'], ['crash']), baby: W('kalfie', 'calf', ['kalf']) },
  { match: /^(cape-buffalo|american-bison|european-bison|blue-wildebeest)$/, group: W('trop', 'herd', ['kudde']), baby: W('kalfie', 'calf', ['kalf']) },
  { match: /^(chacma-baboon|chimpanzee|western-gorilla|japanese-macaque|vervet-monkey|spider-monkey|white-handed-gibbon)$/, group: W('trop', 'troop', ['groep'], ['band', 'family', 'community']) },
  { match: /^(red-kangaroo|red-necked-wallaby)$/, group: W('trop', 'mob', ['groep'], ['troop']), baby: W('joey', 'joey') },
  { match: /bear$/, baby: W('welpie', 'cub', ['beertjie']) },
  { match: /^(siberian-tiger|bengal-tiger|cheetah|african-leopard|jaguar|snow-leopard|amur-leopard|clouded-leopard)$/, baby: W('welpie', 'cub', ['katjie', 'luiperdwelpie']) },
  { match: /^(harbour-seal|cape-fur-seal|california-sea-lion|leopard-seal)$/, baby: W('welpie', 'pup', ['robbaba']) },
  { match: /^(plains-zebra|przewalskis-horse)$/, baby: W('vul', 'foal') },
  { match: /^(dromedary|bactrian-camel)$/, baby: W('kalfie', 'calf', ['kalf']) },
  { match: /^(red-deer|reindeer|springbok|impala|kudu|gemsbok|pronghorn|alpine-ibex|markhor)$/, group: W('trop', 'herd', ['kudde']) },
];

/** The pools that the wrong options come from: a word and its translation. Where Afrikaans has one word for several (a `trop` of anything), it repeats. */
export const GROUP_POOL: ReadonlyArray<{ af: string; en: string }> = [
  { af: 'trop', en: 'herd' }, { af: 'trop', en: 'pack' }, { af: 'trop', en: 'pride' }, { af: 'trop', en: 'troop' },
  { af: 'skool', en: 'school' }, { af: 'swerm', en: 'flock' }, { af: 'kolonie', en: 'colony' }, { af: 'skool', en: 'pod' },
];
export const BABY_POOL: ReadonlyArray<{ af: string; en: string }> = [
  { af: 'welpie', en: 'cub' }, { af: 'welpie', en: 'pup' }, { af: 'kalfie', en: 'calf' }, { af: 'kuiken', en: 'chick' }, { af: 'vul', en: 'foal' }, { af: 'lam', en: 'lamb' }, { af: 'joey', en: 'joey' },
];

export function loreOf(id: string): Lore | null {
  return LORE.find((l) => l.match.test(id)) ?? null;
}

/** Ids that have a group name or a baby name. */
export const hasGroupName = (id: string): boolean => Boolean(loreOf(id)?.group);
export const hasBabyName = (id: string): boolean => Boolean(loreOf(id)?.baby);

/** One word of each kind of lore, for listing every word that the quiz can say. */
export const LORE_IDS: readonly string[] = ['african-lion', 'african-elephant', 'grey-wolf', 'emperor-penguin', 'bottlenose-dolphin', 'clownfish', 'plains-zebra', 'giraffe', 'hippo', 'white-rhino', 'cape-buffalo', 'chimpanzee', 'red-kangaroo', 'grizzly-bear', 'siberian-tiger', 'harbour-seal', 'dromedary', 'springbok'];
