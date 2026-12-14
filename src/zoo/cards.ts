// The animal fact cards: one card for each kind of animal, with two or three true facts. A card is unlocked when the animal has lived in the zoo.
// The first fact is the one the species list holds (it is read aloud as it always was); the second is what the animal eats and the third is something
// else that is true: a hand-written fact, or the name of a baby or a group (lore.ts), or where it lives. All of them come from checked data.
import type { Lang } from '../i18n';
import { speciesOf, SPECIES } from './data';
import { CONT_NAME, FACT_BABY, FACT_DIET, FACT_EXTINCT, FACT_GROUP, FACT_HOME, HAB_NAME } from './text-b3';
import { loreOf } from './lore';
import type { Species, Zoo } from './types';

type Pair = { af: string; en: string };
const P = (af: string, en: string): Pair => ({ af, en });

/** A hand-written fact for kinds that are well known (each one is plain and true; the species list's own fun fact is never repeated). */
export const EXTRA: Record<string, Pair> = {
  'african-lion': P('’n Leeu slaap tot 20 uur per dag. Hy is een van die Groot Vyf.', 'A lion sleeps for up to 20 hours a day. It is one of the Big Five.'),
  'african-elephant': P('’n Olifant se slurp het geen bene nie. Dis net spiere. Die olifant is een van die Groot Vyf.', 'An elephant’s trunk has no bones, only muscles. The elephant is one of the Big Five.'),
  'african-leopard': P('Die luiperd is een van die Groot Vyf en klim graag in bome.', 'The leopard is one of the Big Five and loves climbing trees.'),
  'cape-buffalo': P('Die buffel is een van die Groot Vyf.', 'The buffalo is one of the Big Five.'),
  'white-rhino': P('Die renoster is een van die Groot Vyf. Daar is wit en swart renosters.', 'The rhino is one of the Big Five. There are white and black rhinos.'),
  'black-rhino': P('Die renoster is een van die Groot Vyf. Daar is wit en swart renosters.', 'The rhino is one of the Big Five. There are white and black rhinos.'),
  giraffe: P('’n Kameelperd se tong is donker en ongeveer 45 sentimeter lank.', 'A giraffe’s tongue is dark and about 45 centimetres long.'),
  cheetah: P('’n Jagluiperd kan nie brul nie. Hy spin soos ’n huiskat.', 'A cheetah cannot roar. It purrs like a house cat.'),
  hippo: P('’n Seekoei kan sy asem tot ongeveer vyf minute inhou onder water.', 'A hippo can hold its breath under water for up to about five minutes.'),
  springbok: P('Die springbok is Suid-Afrika se nasionale dier.', 'The springbok is South Africa’s national animal.'),
  'african-penguin': P('Hierdie pikkewyne woon langs die kus van Suid-Afrika en Namibië.', 'These penguins live along the coast of South Africa and Namibia.'),
  'emperor-penguin': P('Die keiserpikkewyn is die grootste pikkewyn ter wêreld.', 'The emperor penguin is the biggest penguin in the world.'),
  'polar-bear': P('Ysbere is uitstekende swemmers en kan ure lank swem.', 'Polar bears are excellent swimmers and can swim for hours.'),
  'giant-panda': P('’n Pandababa is baie klein en pienk wanneer hy gebore word.', 'A baby panda is tiny and pink when it is born.'),
  meerkat: P('Meerkatte woon in die Kalahari-woestyn en ander droë dele van suidelike Afrika.', 'Meerkats live in the Kalahari Desert and other dry parts of southern Africa.'),
  koala: P('’n Koala is ’n buideldier, nie ’n beer nie.', 'A koala is a marsupial, not a bear.'),
  'red-kangaroo': P('Die rooikangaroe is die grootste buideldier ter wêreld.', 'The red kangaroo is the biggest marsupial in the world.'),
  ostrich: P('’n Volstruis lê die grootste eier van alle voëls.', 'An ostrich lays the biggest egg of any bird.'),
  'greater-flamingo': P('Flaminke staan dikwels op een been.', 'Flamingos often stand on one leg.'),
  'common-octopus': P('’n Seekat het agt arms.', 'An octopus has eight arms.'),
  'bottlenose-dolphin': P('Dolfyne praat met mekaar met fluitgeluide en klikke.', 'Dolphins talk to each other with whistles and clicks.'),
  chimpanzee: P('Sjimpansees is een van die mens se naaste lewende familie.', 'Chimpanzees are among our closest living relatives.'),
  'western-gorilla': P('Gorillas is die grootste primate ter wêreld.', 'Gorillas are the biggest primates in the world.'),
  'bengal-tiger': P('’n Tier se strepe is ook op sy vel, nie net op sy pels nie.', 'A tiger’s stripes are on its skin too, not only on its fur.'),
  'komodo-dragon': P('Die Komodovaraan woon op ’n paar eilande in Indonesië.', 'The Komodo dragon lives on a few islands in Indonesia.'),
  'nile-crocodile': P('’n Krokodil kan nie sy tong uitsteek nie.', 'A crocodile cannot stick out its tongue.'),
  'green-sea-turtle': P('See-skilpaaie haal asem met longe en kom na die oppervlak om lug te kry.', 'Sea turtles breathe with lungs and come up to the surface for air.'),
  'ring-tailed-lemur': P('’n Ringstertmaki se stert het ongeveer 13 ringe.', 'A ring-tailed lemur’s tail has about 13 rings.'),
  'bald-eagle': P('Die witkoparend is die nasionale voël van die Verenigde State van Amerika.', 'The bald eagle is the national bird of the United States.'),
  aardvark: P('Die Engelse woord “aardvark” kom uit Afrikaans en beteken “aarde-vark”.', 'The word aardvark comes from Afrikaans and means “earth pig”.'),
  hummingbird: P('’n Kolibrie kan in die lug bly hang deur sy vlerke baie vinnig te klap.', 'A hummingbird can hover in the air by flapping its wings very fast.'),
  'sea-star': P('’n Seester het nie ’n brein nie.', 'A sea star has no brain.'),
};

export interface Card { sp: Species; facts: Array<Pair> }

const sub = (p: Pair, vars: Record<string, Pair>): Pair => {
  let af = p.af;
  let en = p.en;
  for (const [k, v] of Object.entries(vars)) { af = af.replace(`{${k}}`, v.af); en = en.replace(`{${k}}`, v.en); }
  return { af, en };
};

/** The two or three facts of a card, in order. */
export function cardOf(sp: Species): Card {
  const facts: Pair[] = [P(sp.funAf, sp.funEn), FACT_DIET[sp.diet]];
  const extra = EXTRA[sp.id];
  const lore = loreOf(sp.id);
  if (extra) facts.push(extra);
  else if (lore?.baby) facts.push(sub(FACT_BABY, { w: { af: lore.baby.af, en: lore.baby.en } }));
  else if (lore?.group) facts.push(sub(FACT_GROUP, { w: { af: lore.group.af, en: lore.group.en } }));
  else if (sp.group === 'prehistoric') facts.push(FACT_EXTINCT);
  else facts.push(sub(FACT_HOME, { cont: CONT_NAME[sp.continent] ?? P('', ''), hab: HAB_NAME[sp.habitat] ?? P('', '') }));
  return { sp, facts };
}

export const factText = (p: Pair, l: Lang): string => p[l];

/** A card is unlocked when the kind has ever lived in this zoo. */
export const unlocked = (zoo: Pick<Zoo, 'everKept'>, id: string): boolean => zoo.everKept.includes(id);
export const unlockedCount = (zoo: Pick<Zoo, 'everKept'>): number => SPECIES.filter((s) => zoo.everKept.includes(s.id)).length;
export const CARD_TOTAL = (): number => SPECIES.length;
export const knownCard = (id: string): boolean => Boolean(speciesOf(id));
