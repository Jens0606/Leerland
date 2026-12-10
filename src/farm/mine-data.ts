// THE MINE: the long game of "My Farm". A design note, then the data.
//
// What it is. A mine with ten depth levels, reached from the farm (its own
// screen: a tab bar of Dig / Smelter / Workshop / Market / Book). Miners (the
// farm's own miner workers, with their levels and paces) are sent down to a
// depth and go on digging while the app is closed, like crops grow: every
// dig takes a set time and gives one find, drawn from the depth's table
// (stone, coal, ores, gems, diamonds, and rare fossils and dinosaur bones).
//
// The long chain (each step is needed for the next, so it cannot be hurried):
//   stone pickaxe -> copper ore (depth 2) -> copper pickaxe -> tin (depth 3)
//   -> bronze -> bronze pickaxe -> iron (depth 4) -> iron pickaxe -> silver
//   (depth 5) -> steel (iron + coal) -> steel pickaxe -> gold (depth 6) ->
//   gems (7, 8) -> diamonds (8) -> diamond pickaxe -> depth 9 and 10.
// Every new depth also costs building points ("stars" of the farm), planks,
// lamps, support beams and ingots. The smelter turns ore and coal into ingots
// (it takes time, also while away), the workshop makes pickaxes, miner gear,
// lamps, beams and decorations that go to the farm's shed. A market sells
// surplus for a few stars a day and buys rare seeds. The collection book
// (minerals, gems, fossils, dinosaur bones) teaches a little geology and pays
// a reward for each finished page.
//
// Pace. A dig takes 7 minutes (depth 1) to over three hours (depth 10) for a
// miner of pace 1; the farm's miners start at pace 0.4 and a miner only works
// up to ten hours between two looks. Each step also needs the one before it
// (ore, then smelting, then the tool, then the next depth). In the simulation
// of tests/mine.test.ts four strong miners with gear that are looked after
// every six hours reach the top (depth 10 and the diamond pickaxe) after about
// eighteen days; three ordinary miners looked after twice a day need about
// eleven weeks, and once a day about fifteen weeks. The stars come on top.
//
// Kindness. Nothing is ever lost or broken: a full store only stops a find
// from being kept (it still goes in the book), a miner is never hurt, a day
// that was missed costs nothing. Each new day brings a lucky vein (the next
// digs give double) and every visit counts towards "safe days" chests. There
// is no money and no timer that can be bought. Crafting offers an optional
// small sum for a bonus; a wrong answer only means "try again" or skip.
import type { Lang } from '../i18n';

export type Name = Record<Lang, string>;
const N = (af: string, en: string): Name => ({ af, en });

export type StuffKind = 'rock' | 'ore' | 'ingot' | 'gem' | 'fossil' | 'bone' | 'made';

export interface Stuff {
  id: string;
  kind: StuffKind;
  name: Name;
  /** the colour of its drawing */
  color: string;
  /** what the market pays for one (stars; the market pays only so much a day) */
  value: number;
  /** a page of the book, and what the page says */
  mohs?: number;
  where?: Name;
  fact?: Name;
}

const S = (id: string, kind: StuffKind, af: string, en: string, color: string, value: number, more: Partial<Stuff> = {}): Stuff => ({ id, kind, name: N(af, en), color, value, ...more });

export const STUFF: Stuff[] = [
  S('stone', 'rock', 'klip', 'stone', '#9aa0a6', 1, {
    where: N('oral in Suid-Afrika', 'everywhere in South Africa'),
    fact: N('Klip is gemaak van minerale wat saamgepers is. Graniet is baie hard.', 'Stone is made of minerals pressed together. Granite is very hard.'),
  }),
  S('coal', 'rock', 'steenkool', 'coal', '#34383d', 1, {
    mohs: 2,
    where: N('Mpumalanga', 'Mpumalanga'),
    fact: N('Steenkool is ou plante wat miljoene jare lank platgedruk is. Dit maak vure en oonde warm.', 'Coal is old plants that were squashed for millions of years. It keeps fires and furnaces hot.'),
  }),
  S('quartz', 'rock', 'kwarts', 'quartz', '#ece7f3', 2, {
    mohs: 7,
    where: N('byna oral', 'almost everywhere'),
    fact: N('Sand is meestal kwarts. ’n Kwartskristal is hard genoeg om glas te krap.', 'Sand is mostly quartz. A quartz crystal is hard enough to scratch glass.'),
  }),
  S('copper_ore', 'ore', 'kopererts', 'copper ore', '#c8744a', 1, {
    mohs: 3,
    where: N('Phalaborwa en Namakwaland', 'Phalaborwa and Namaqualand'),
    fact: N('Koper is sag en buig maklik. Dit gelei elektrisiteit goed, daarom is dit in drade.', 'Copper is soft and bends easily. It carries electricity well, so it is in wires.'),
  }),
  S('tin_ore', 'ore', 'tinerts', 'tin ore', '#9fb1bd', 1, {
    mohs: 2,
    where: N('Rooiberg in Limpopo', 'Rooiberg in Limpopo'),
    fact: N('Tin is baie sag. Koper en tin saam maak brons, en so het die Bronstydperk begin.', 'Tin is very soft. Copper and tin together make bronze, and that is how the Bronze Age began.'),
  }),
  S('iron_ore', 'ore', 'ysterts', 'iron ore', '#9a5a44', 2, {
    mohs: 4,
    where: N('Sishen by Kathu in die Noord-Kaap', 'Sishen near Kathu in the Northern Cape'),
    fact: N('Yster word in baie van ons geboue en motors gebruik. Dit roes as dit nat word.', 'Iron is used in many buildings and cars. It rusts when it gets wet.'),
  }),
  S('silver_ore', 'ore', 'silwererts', 'silver ore', '#cfd6dc', 3, {
    mohs: 3,
    where: N('saam met ander metale', 'together with other metals'),
    fact: N('Silwer blink mooi en gelei elektrisiteit die beste van alle metale.', 'Silver shines beautifully and carries electricity better than any other metal.'),
  }),
  S('gold_ore', 'ore', 'gouderts', 'gold ore', '#f2c230', 4, {
    mohs: 3,
    where: N('die Witwatersrand by Johannesburg', 'the Witwatersrand near Johannesburg'),
    fact: N('Goud is so sag dat jy dit met ’n vingernael kan merk. In 1886 is goud by Johannesburg gekry, en dit word Egoli genoem: die plek van goud.', 'Gold is so soft you can mark it with a fingernail. Gold was found at Johannesburg in 1886, and it is called Egoli: the place of gold.'),
  }),
  S('amethyst', 'gem', 'ametis', 'amethyst', '#9b59d0', 5, {
    mohs: 7,
    where: N('in holtes in vulkaniese rots', 'in hollows of volcanic rock'),
    fact: N('Ametis is pers kwarts. Sy kleur kom van ’n bietjie yster.', 'Amethyst is purple quartz. Its colour comes from a little iron.'),
  }),
  S('emerald', 'gem', 'smarag', 'emerald', '#2ecc71', 8, {
    mohs: 8,
    where: N('Gravelotte in Limpopo', 'Gravelotte in Limpopo'),
    fact: N('’n Smarag is groen berilmineraal. Dit is hard, maar kan maklik krake kry.', 'An emerald is green beryl. It is hard, but it can crack easily.'),
  }),
  S('ruby', 'gem', 'robyn', 'ruby', '#e0245e', 10, {
    mohs: 9,
    where: N('diep in die aarde', 'deep in the earth'),
    fact: N('’n Robyn is rooi korund. ’n Bietjie chroom maak dit rooi.', 'A ruby is red corundum. A little chromium makes it red.'),
  }),
  S('sapphire', 'gem', 'saffier', 'sapphire', '#2e6fe0', 10, {
    mohs: 9,
    where: N('diep in die aarde', 'deep in the earth'),
    fact: N('’n Saffier is ook korund, net soos ’n robyn. Dit is gewoonlik blou.', 'A sapphire is also corundum, just like a ruby. It is usually blue.'),
  }),
  S('diamond', 'gem', 'diamant', 'diamond', '#bfeaff', 20, {
    mohs: 10,
    where: N('Kimberley en Cullinan', 'Kimberley and Cullinan'),
    fact: N('Diamant is die hardste natuurlike ding. By Kimberley is die Groot Gat met hand uitgegrawe. By Cullinan is in 1905 ’n reuse-diamant gekry.', 'Diamond is the hardest natural thing. At Kimberley the Big Hole was dug by hand. A giant diamond was found at Cullinan in 1905.'),
  }),
  S('ammonite', 'fossil', 'ammoniet', 'ammonite', '#c9a46a', 4, {
    where: N('ou seebeddings', 'old sea beds'),
    fact: N('’n Ammoniet was ’n seediertjie met ’n opgekrulde dop. Dit het saam met die dinosourusse geleef.', 'An ammonite was a sea animal with a coiled shell. It lived at the time of the dinosaurs.'),
  }),
  S('trilobite', 'fossil', 'trilobiet', 'trilobite', '#8d7b68', 4, {
    where: N('ou seebeddings', 'old sea beds'),
    fact: N('Trilobiete het meer as 250 miljoen jaar gelede in die see gekruip, lank voor die dinosourusse.', 'Trilobites crawled in the sea more than 250 million years ago, long before the dinosaurs.'),
  }),
  S('fern_fossil', 'fossil', 'varingfossiel', 'fern fossil', '#6f8f5a', 4, {
    where: N('die Karoo', 'the Karoo'),
    fact: N('In die Karoo is blare van ou plante in klip gevind. Hulle het in warm moerasse gegroei en later steenkool geword.', 'In the Karoo, leaves of old plants have been found in stone. They grew in warm swamps and later became coal.'),
  }),
  S('shark_tooth', 'fossil', 'haaitand', 'shark tooth', '#e6dccb', 4, {
    where: N('die kus van Suid-Afrika', 'the coast of South Africa'),
    fact: N('’n Haai verloor sy lewe lank tande en kry nuwes. ’n Tand kan miljoene jare in die grond bly.', 'A shark loses teeth all its life and grows new ones. A tooth can stay in the ground for millions of years.'),
  }),
  S('bone_skull', 'bone', 'dinosourus-skedel', 'dinosaur skull', '#e9dfc8', 6, {
    where: N('Golden Gate in die Vrystaat', 'Golden Gate in the Free State'),
    fact: N('Massospondylus het meer as 200 miljoen jaar gelede in Suid-Afrika gewoon. Sy kop was klein en lank.', 'Massospondylus lived in South Africa more than 200 million years ago. Its head was small and long.'),
  }),
  S('bone_ribs', 'bone', 'dinosourus-ribbes', 'dinosaur ribs', '#e9dfc8', 6, {
    where: N('Golden Gate in die Vrystaat', 'Golden Gate in the Free State'),
    fact: N('By Golden Gate is selfs eiers met dinosourusbabas daarin gekry, van die oudste in die wêreld.', 'At Golden Gate, eggs with baby dinosaurs inside were found, some of the oldest in the world.'),
  }),
  S('bone_leg', 'bone', 'dinosourus-been', 'dinosaur leg', '#e9dfc8', 6, {
    where: N('die Vrystaat', 'the Free State'),
    fact: N('Massospondylus kon op twee of vier bene loop. Dit het plante geëet.', 'Massospondylus could walk on two legs or four. It ate plants.'),
  }),
  S('bone_tail', 'bone', 'dinosourus-stert', 'dinosaur tail', '#e9dfc8', 6, {
    where: N('die Vrystaat', 'the Free State'),
    fact: N('Die lang stert het gehelp om die dinosourus se gewig te balanseer. Dit was omtrent vier tot vyf meter lank.', 'The long tail helped balance the dinosaur. It was about four to five metres long.'),
  }),
  S('bone_claw', 'bone', 'dinosourus-kloue', 'dinosaur claws', '#e9dfc8', 6, {
    where: N('die Vrystaat', 'the Free State'),
    fact: N('Die kloue aan sy hande kon plante en takke gryp.', 'The claws on its hands could grab plants and branches.'),
  }),
  // ingots, made with the smelter
  S('ingot_copper', 'ingot', 'koperstaaf', 'copper ingot', '#c8744a', 2),
  S('ingot_tin', 'ingot', 'tinstaaf', 'tin ingot', '#aab8c2', 2),
  S('ingot_bronze', 'ingot', 'bronsstaaf', 'bronze ingot', '#b0793a', 3),
  S('ingot_iron', 'ingot', 'ysterstaaf', 'iron ingot', '#8e969c', 4),
  S('ingot_steel', 'ingot', 'staalstaaf', 'steel ingot', '#5d7a95', 7),
  S('ingot_silver', 'ingot', 'silwerstaaf', 'silver ingot', '#dfe5ea', 7),
  S('ingot_gold', 'ingot', 'goudstaaf', 'gold ingot', '#f5c518', 9),
  // made in the workshop
  S('lamp', 'made', 'lamp', 'lamp', '#f2b63c', 0),
  S('beam', 'made', 'stutbalk', 'support beam', '#9a6a3a', 0),
];

export const STUFF_BY = new Map(STUFF.map((s) => [s.id, s]));

/** Stone, bricks, planks and wood live in the farm's own store; everything else in the mine's. */
export const FARM_MATS = new Set(['wood', 'stone', 'clay', 'plank', 'brick']);

export type Items = Record<string, number>;

// ----- the depths -----

export interface Depth {
  n: number;
  name: Name;
  /** the pickaxe tier that can dig here */
  tier: number;
  /** seconds for one dig of a miner with pace 1 */
  secs: number;
  /** finds: id (or "fossil" / "bone", one of that kind) and weight */
  loot: Array<[string, number]>;
  /** to open this depth (for depth 1: to build the mine): building points, and these things */
  stars: number;
  cost: Items;
}

const D = (n: number, af: string, en: string, tier: number, secs: number, loot: Array<[string, number]>, stars: number, cost: Items): Depth => ({ n, name: N(af, en), tier, secs, loot, stars, cost });

export const DEPTHS: Depth[] = [
  D(1, 'Steengroef', 'Quarry', 0, 400, [['stone', 66], ['coal', 24], ['quartz', 6], ['fossil', 4]], 8, { wood: 10, stone: 6 }),
  D(2, 'Vlak tonnel', 'Shallow tunnel', 1, 800, [['stone', 42], ['coal', 24], ['copper_ore', 24], ['quartz', 6], ['fossil', 4]], 12, { plank: 6, stone: 12, lamp: 1 }),
  D(3, 'Kopersaam', 'Copper seam', 2, 1500, [['stone', 28], ['coal', 20], ['copper_ore', 20], ['tin_ore', 22], ['amethyst', 4], ['fossil', 4], ['quartz', 2]], 20, { plank: 12, stone: 20, lamp: 2, ingot_copper: 2 }),
  D(4, 'Tin en yster', 'Tin and iron', 3, 2200, [['stone', 18], ['coal', 18], ['tin_ore', 14], ['iron_ore', 28], ['amethyst', 6], ['fossil', 5], ['bone', 2], ['copper_ore', 9]], 32, { plank: 32, beam: 4, lamp: 6, ingot_bronze: 8 }),
  D(5, 'Ysterdiepte', 'Iron deeps', 4, 3300, [['stone', 12], ['coal', 16], ['iron_ore', 26], ['silver_ore', 20], ['emerald', 4], ['amethyst', 4], ['fossil', 5], ['bone', 3], ['tin_ore', 10]], 48, { brick: 20, beam: 8, lamp: 8, ingot_iron: 16 }),
  D(6, 'Silwergang', 'Silver tunnel', 5, 4500, [['stone', 10], ['coal', 12], ['iron_ore', 14], ['silver_ore', 22], ['gold_ore', 16], ['emerald', 6], ['sapphire', 5], ['fossil', 4], ['bone', 3], ['ruby', 4], ['copper_ore', 4]], 70, { brick: 28, beam: 12, lamp: 12, ingot_steel: 12, ingot_silver: 8 }),
  D(7, 'Goudrif', 'Gold reef', 5, 6000, [['stone', 8], ['coal', 10], ['iron_ore', 10], ['silver_ore', 14], ['gold_ore', 28], ['ruby', 6], ['sapphire', 6], ['emerald', 6], ['bone', 3], ['fossil', 3], ['amethyst', 6]], 95, { brick: 40, beam: 16, lamp: 16, ingot_steel: 20, ingot_silver: 16 }),
  D(8, 'Edelsteengrot', 'Gem cave', 5, 7800, [['stone', 6], ['coal', 8], ['gold_ore', 20], ['ruby', 10], ['sapphire', 10], ['emerald', 10], ['amethyst', 8], ['diamond', 3], ['bone', 3], ['fossil', 3], ['quartz', 9]], 130, { brick: 48, beam: 20, lamp: 20, ingot_steel: 28, ingot_gold: 12 }),
  D(9, 'Kimberlietpyp', 'Kimberlite pipe', 6, 9900, [['stone', 6], ['coal', 6], ['gold_ore', 18], ['ruby', 12], ['sapphire', 12], ['emerald', 10], ['diamond', 10], ['bone', 3], ['fossil', 3], ['quartz', 8], ['amethyst', 6]], 180, { brick: 60, beam: 28, lamp: 28, ingot_steel: 40, ingot_gold: 20, diamond: 6 }),
  D(10, 'Berghart', 'Heart of the mountain', 6, 12000, [['stone', 4], ['coal', 6], ['gold_ore', 18], ['ruby', 14], ['sapphire', 14], ['emerald', 14], ['diamond', 14], ['bone', 3], ['fossil', 3], ['quartz', 4], ['amethyst', 6]], 250, { brick: 80, beam: 40, lamp: 40, ingot_steel: 60, ingot_gold: 40, diamond: 20 }),
];

export const MAX_DEPTH = DEPTHS.length;

// ----- pickaxes and gear -----

export interface Tier {
  n: number;
  id: string;
  name: Name;
  color: string;
  mohs: number;
  stars: number;
  cost: Items;
}

const T = (n: number, id: string, af: string, en: string, color: string, mohs: number, stars: number, cost: Items): Tier => ({ n, id, name: N(af, en), color, mohs, stars, cost });

/** Tier 0 is the wooden pickaxe every miner starts with. */
export const TIERS: Tier[] = [
  T(0, 'wood', 'houtpik', 'wooden pickaxe', '#9a6a3a', 2, 0, {}),
  T(1, 'stone', 'klippik', 'stone pickaxe', '#9aa0a6', 6, 4, { stone: 8, wood: 4 }),
  T(2, 'copper', 'koperpik', 'copper pickaxe', '#c8744a', 3, 8, { ingot_copper: 6, wood: 4 }),
  T(3, 'bronze', 'bronspik', 'bronze pickaxe', '#b0793a', 4, 14, { ingot_bronze: 16, plank: 8 }),
  T(4, 'iron', 'ysterpik', 'iron pickaxe', '#8e969c', 5, 22, { ingot_iron: 20, plank: 8, coal: 12 }),
  T(5, 'steel', 'staalpik', 'steel pickaxe', '#5d7a95', 6, 34, { ingot_steel: 20, plank: 8 }),
  T(6, 'diamond', 'diamantpik', 'diamond pickaxe', '#bfeaff', 10, 60, { ingot_steel: 12, diamond: 10 }),
];

export interface Gear {
  n: number;
  id: string;
  name: Name;
  pic: string;
  /** how much faster a miner works with it (all together) */
  pace: number;
  stars: number;
  cost: Items;
}

const GR = (n: number, id: string, af: string, en: string, pic: string, pace: number, stars: number, cost: Items): Gear => ({ n, id, name: N(af, en), pic, pace, stars, cost });

export const GEARS: Gear[] = [
  GR(1, 'helmet', 'mynhelm', 'miner helmet', 'rescue-workers-helmet', 1.1, 10, { ingot_copper: 4, lamp: 1 }),
  GR(2, 'cart', 'mynkar', 'mine cart', 'tram-car', 1.22, 18, { ingot_bronze: 6, plank: 8 }),
  GR(3, 'drill', 'boor', 'drill', 'gear', 1.38, 30, { ingot_steel: 8, plank: 6, ingot_iron: 6 }),
  GR(4, 'lift', 'hysbak', 'mine lift', 'elevator', 1.6, 50, { ingot_gold: 6, ingot_steel: 10, ingot_silver: 6 }),
];

// ----- the store and the furnace -----

/** How much of each thing the mine can keep: the store is made bigger with `depot`. */
export const DEPOTS: Array<{ room: number; stars: number; cost: Items }> = [
  { room: 60, stars: 0, cost: {} },
  { room: 120, stars: 10, cost: { plank: 8, stone: 10 } },
  { room: 200, stars: 20, cost: { plank: 16, brick: 10, beam: 2 } },
  { room: 320, stars: 40, cost: { brick: 20, beam: 6, ingot_iron: 6 } },
  { room: 500, stars: 70, cost: { brick: 30, beam: 10, ingot_steel: 8 } },
];

/** The furnace: level 0 = not built; each level has more places to smelt. */
export const FURNACES: Array<{ slots: number; stars: number; cost: Items }> = [
  { slots: 0, stars: 0, cost: {} },
  { slots: 2, stars: 10, cost: { stone: 20, brick: 6 } },
  { slots: 3, stars: 24, cost: { brick: 14, ingot_copper: 4 } },
  { slots: 4, stars: 44, cost: { brick: 24, ingot_iron: 6 } },
  { slots: 6, stars: 80, cost: { brick: 36, ingot_steel: 8, ingot_gold: 2 } },
];

/** Most batches that one place in the furnace takes at a time. */
export const MAX_BATCH = 10;

export interface Smelt {
  id: string;
  /** what comes out, and how many */
  out: string;
  n: number;
  needs: Items;
  /** seconds */
  secs: number;
}

const SM = (out: string, n: number, secs: number, needs: Items): Smelt => ({ id: out, out, n, secs, needs });

export const SMELTS: Smelt[] = [
  SM('ingot_copper', 1, 60, { copper_ore: 2, coal: 1 }),
  SM('ingot_tin', 1, 60, { tin_ore: 2, coal: 1 }),
  SM('ingot_bronze', 2, 90, { ingot_copper: 1, ingot_tin: 1, coal: 1 }),
  SM('ingot_iron', 1, 120, { iron_ore: 2, coal: 1 }),
  SM('ingot_steel', 1, 240, { ingot_iron: 2, coal: 2 }),
  SM('ingot_silver', 1, 150, { silver_ore: 2, coal: 1 }),
  SM('ingot_gold', 1, 200, { gold_ore: 2, coal: 2 }),
];

// ----- things made in the workshop that stand on the farm -----

export interface Wonder {
  id: string;
  /** a picture of the picture set */
  pic: string;
  name: Name;
  /** 'decor' points, or 'building' for the windmill */
  kind: 'decor' | 'building';
  stars: number;
  cost: Items;
  w: number;
  h: number;
  /** water more for every round */
  rain?: number;
  single?: boolean;
  /** only given as a reward, not made */
  reward?: boolean;
}

const WD = (id: string, pic: string, af: string, en: string, kind: 'decor' | 'building', stars: number, cost: Items, more: Partial<Wonder> = {}): Wonder => ({ id, pic, name: N(af, en), kind, stars, cost, w: 1, h: 1, ...more });

export const WONDERS: Wonder[] = [
  WD('statue', 'statue-of-liberty', 'standbeeld', 'statue', 'decor', 20, { ingot_bronze: 10, stone: 20 }),
  WD('gemfountain', 'fountain', 'silwerfontein', 'silver fountain', 'decor', 30, { ingot_silver: 8, quartz: 6, stone: 20 }),
  WD('windmill', 'wind-face', 'windmeul', 'windmill', 'building', 40, { ingot_iron: 12, plank: 20, brick: 10 }, { w: 2, h: 2, rain: 1, single: true }),
  WD('gemgate', 'gem-stone', 'edelsteenhek', 'gem gate', 'decor', 60, { ingot_gold: 6, ruby: 2, sapphire: 2, emerald: 2, amethyst: 2 }),
  WD('goldcrown', 'crown', 'goudkroon', 'gold crown', 'decor', 0, {}, { reward: true, single: true }),
  WD('dinoskeleton', 't-rex', 'dinosourusskelet', 'dinosaur skeleton', 'decor', 0, {}, { w: 2, h: 2, reward: true, single: true }),
];

export const WONDER_BY = new Map(WONDERS.map((w) => [w.id, w]));

// ----- the market -----

/** Most the market pays in a day, in stars: it is a treat, not a way to get rich. */
export const MARKET_DAILY = 30;

export interface Seed {
  id: string;
  /** the good of the farm that comes in the sack */
  good: string;
  n: number;
  stars: number;
  cost: Items;
}

export const SEEDS: Seed[] = [
  { id: 'pineapple', good: 'pineapple', n: 4, stars: 6, cost: { ingot_copper: 2 } },
  { id: 'watermelon', good: 'watermelon', n: 4, stars: 6, cost: { ingot_copper: 2 } },
  { id: 'grapes', good: 'grapes', n: 6, stars: 8, cost: { ingot_bronze: 2 } },
  { id: 'honey', good: 'honey', n: 3, stars: 8, cost: { ingot_silver: 1 } },
  { id: 'coconut', good: 'coconut', n: 5, stars: 8, cost: { ingot_iron: 2 } },
  { id: 'cookies', good: 'cookies', n: 3, stars: 12, cost: { ingot_gold: 1 } },
];

// ----- the book -----

export interface Page {
  id: string;
  pic: string;
  name: Name;
  entries: string[];
  /** the reward for the whole page */
  reward: { stars?: number; items?: Items; wonder?: string };
}

export const PAGES: Page[] = [
  { id: 'rocks', pic: 'rock', name: N('Rotse', 'Rocks'), entries: ['stone', 'coal', 'quartz'], reward: { stars: 4, items: { ingot_copper: 2 } } },
  { id: 'metals', pic: 'coin', name: N('Metale', 'Metals'), entries: ['copper_ore', 'tin_ore', 'iron_ore', 'silver_ore', 'gold_ore'], reward: { stars: 8, items: { ingot_bronze: 3, lamp: 2 } } },
  { id: 'gems', pic: 'gem-stone', name: N('Edelstene', 'Gems'), entries: ['amethyst', 'emerald', 'ruby', 'sapphire', 'diamond'], reward: { stars: 12, items: { ingot_gold: 3, beam: 4 } } },
  { id: 'fossils', pic: 'spiral-shell', name: N('Fossiele', 'Fossils'), entries: ['ammonite', 'trilobite', 'fern_fossil', 'shark_tooth'], reward: { stars: 8, items: { ingot_silver: 3 } } },
  { id: 'dino', pic: 'sauropod', name: N('Dinosourus', 'Dinosaur'), entries: ['bone_skull', 'bone_ribs', 'bone_leg', 'bone_tail', 'bone_claw'], reward: { stars: 12, wonder: 'dinoskeleton' } },
];

/** The reward for the whole book, when every page is complete. */
export const BOOK_REWARD = { stars: 25, wonder: 'goldcrown' };

/** The hardness scale, from softest to hardest (a few well-known things are named). */
export const MOHS: Array<{ n: number; name: Name }> = [
  { n: 1, name: N('talk', 'talc') },
  { n: 2, name: N('gips (vingernael)', 'gypsum (fingernail)') },
  { n: 3, name: N('kalsiet (muntstuk)', 'calcite (coin)') },
  { n: 4, name: N('fluoriet', 'fluorite') },
  { n: 5, name: N('apatiet', 'apatite') },
  { n: 6, name: N('veldspaat', 'feldspar') },
  { n: 7, name: N('kwarts', 'quartz') },
  { n: 8, name: N('topaas', 'topaz') },
  { n: 9, name: N('korund (robyn)', 'corundum (ruby)') },
  { n: 10, name: N('diamant', 'diamond') },
];

/** Chests for coming back: after this many different days. */
export const SAFE_DAYS: Array<{ days: number; stars: number; items: Items }> = [
  { days: 3, stars: 2, items: { lamp: 1 } },
  { days: 7, stars: 4, items: { beam: 2, ingot_copper: 2 } },
  { days: 14, stars: 6, items: { ingot_iron: 3, lamp: 2 } },
  { days: 30, stars: 10, items: { ingot_silver: 4, ruby: 1 } },
  { days: 60, stars: 15, items: { ingot_gold: 4, sapphire: 2 } },
  { days: 100, stars: 25, items: { diamond: 2, emerald: 2 } },
];

/** On each new day the next this many digs give double. */
export const LUCKY_DIGS = 12;

// ----- what the mine remembers (kept in the farm's save as `mine`) -----

export interface MineJob {
  /** the smelt recipe */
  r: string;
  /** when it is done (ms) */
  until: number;
  /** how many batches go through one after the other (1 if missing) */
  q?: number;
  /** an extra ingot, from a right answer */
  extra?: number;
}

export interface Mine {
  v: 1;
  /** the deepest depth that is open (0 = no mine yet) */
  depth: number;
  /** the best pickaxe made (tier) */
  pick: number;
  /** miner gear made (0..4) */
  gear: number;
  /** the store's size (0..4) */
  depot: number;
  /** the furnace (0 = none) */
  furnace: number;
  stock: Items;
  /** everything ever found, for the book */
  found: Items;
  /** the miners at work: worker id -> depth */
  crew: Record<string, number>;
  /** seconds of work done towards the next find, by worker id */
  acc: Record<string, number>;
  /** when the digging was last counted (ms) */
  last: number;
  /** finds so far (it seeds the luck, so that it cannot be tried again) */
  digs: number;
  smelting: MineJob[];
  /** the day of the last visit ("2026-12-10"), the number of days visited, digs left that give double */
  day: string;
  visits: number;
  lucky: number;
  /** what was sold today, in stars */
  soldDay: string;
  sold: number;
  /** rewards already taken: "page:rocks", "book", "days:7" */
  claimed: string[];
  /** right answers to the little sums */
  sums: number;
}

export const newMine = (): Mine => ({
  v: 1, depth: 0, pick: 0, gear: 0, depot: 0, furnace: 0, stock: {}, found: {}, crew: {}, acc: {}, last: 0, digs: 0, smelting: [],
  day: '', visits: 0, lucky: 0, soldDay: '', sold: 0, claimed: [], sums: 0,
});

const num = (x: unknown, lo: number, hi: number, fallback = lo): number => (typeof x === 'number' && Number.isFinite(x) ? Math.max(lo, Math.min(hi, Math.floor(x))) : fallback);
const clean = (o: unknown, ok: (id: string) => boolean): Items => {
  const out: Items = {};
  if (o && typeof o === 'object') for (const [k, v] of Object.entries(o as Items)) if (ok(k) && typeof v === 'number' && v > 0 && Number.isFinite(v)) out[k] = Math.floor(v);
  return out;
};

/** Makes sure a stored mine is sound (an old farm has none: then there is none). */
export function mendMine(raw: unknown): Mine | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const r = raw as Partial<Mine>;
  const m = newMine();
  m.depth = num(r.depth, 0, MAX_DEPTH, 0);
  m.pick = num(r.pick, 0, TIERS.length - 1, 0);
  m.gear = num(r.gear, 0, GEARS.length, 0);
  m.depot = num(r.depot, 0, DEPOTS.length - 1, 0);
  m.furnace = num(r.furnace, 0, FURNACES.length - 1, 0);
  m.stock = clean(r.stock, (id) => STUFF_BY.has(id));
  m.found = clean(r.found, (id) => STUFF_BY.has(id));
  for (const [k, v] of Object.entries(r.crew ?? {})) if (typeof v === 'number' && v >= 1 && v <= MAX_DEPTH) m.crew[k] = Math.floor(v);
  for (const [k, v] of Object.entries(r.acc ?? {})) if (typeof v === 'number' && v >= 0 && Number.isFinite(v) && k in m.crew) m.acc[k] = v;
  m.last = num(r.last, 0, Number.MAX_SAFE_INTEGER, 0);
  m.digs = num(r.digs, 0, Number.MAX_SAFE_INTEGER, 0);
  m.smelting = (Array.isArray(r.smelting) ? r.smelting : []).filter((j) => j && SMELTS.some((s) => s.id === j.r) && typeof j.until === 'number').map((j) => ({ r: j.r, until: j.until, ...(j.q && j.q > 1 ? { q: num(j.q, 1, MAX_BATCH) } : {}), ...(j.extra ? { extra: 1 } : {}) }));
  m.day = typeof r.day === 'string' ? r.day : '';
  m.visits = num(r.visits, 0, 100000, 0);
  m.lucky = num(r.lucky, 0, LUCKY_DIGS * 4, 0);
  m.soldDay = typeof r.soldDay === 'string' ? r.soldDay : '';
  m.sold = num(r.sold, 0, 100000, 0);
  m.claimed = Array.isArray(r.claimed) ? r.claimed.filter((c): c is string => typeof c === 'string') : [];
  m.sums = num(r.sums, 0, 100000, 0);
  return m;
}

// ----- the voice -----

/** Every name and sentence of the mine's data, for the list of clips the voice has. */
export function mineClips(lang: Lang): string[] {
  const out: string[] = [];
  for (const s of STUFF) {
    out.push(s.name[lang]);
    if (s.fact) out.push(s.fact[lang]);
    if (s.where) out.push(s.where[lang]);
  }
  for (const d of DEPTHS) out.push(d.name[lang]);
  for (const x of [...TIERS, ...GEARS, ...WONDERS, ...PAGES]) out.push(x.name[lang]);
  for (const m of MOHS) out.push(m.name[lang]);
  return out;
}
