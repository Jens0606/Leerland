// The ONE place for the balancing numbers of the zoo's player levels, animal levels, equipment, tills, shop limits and hands-on care
// (batch 7a). The logic (b7a-*.ts) only reads from here, so the game can be tuned without touching it. A unit test checks that these are sane.

export const ZOO_CONFIG = {
  /** XP (experience) the child earns for what they do. Small numbers: a level comes every few minutes early on, then slower. */
  xp: {
    /** one finished learning activity (that paid dollars) */
    learnRound: 8,
    /** a hand-fed animal, a treat, a vet visit, a piece of litter picked up */
    treat: 2,
    heal: 5,
    litter: 1,
    /** a guest who came through the gate */
    guest: 0.15,
    /** a baby born, a goal, a guided mission, a new sticker-worthy star */
    baby: 40,
    goal: 25,
    mission: 15,
    star: 60,
    /** hands-on care */
    clean: 6,
    play: 8,
    pet: 1,
    water: 2,
    collect: 1,
    refill: 2,
    /** most XP per real day from one kind of tapping (so that tapping is a pleasure and not a way to grind) */
    petPerDay: 20,
    careDayCap: 160,
  },
  /** the zoo level table: XP needed in all for level n is round(base * (n - 1) ^ power); levels 1 to `max` */
  levels: { max: 60, base: 16, power: 1.5 },
  /** dollars paid for reaching a level: base + per * level */
  levelReward: { base: 20, per: 6 },
  /**
   * The zoo levels (first, last) at which things of each star tier (0 to 5) open, spread out by price inside the tier. Stars 0 and 1 are open at
   * level 1: a new zoo starts with the same things as before.
   */
  tiers: [[1, 1], [1, 1], [2, 6], [7, 16], [17, 30], [31, 50]],
  /** a rare animal (appeal this high or more) opens this many levels later inside its tier */
  rareAppeal: 9,
  rareDelay: 2,
  /** how many animals of one kind may be bought: base + 1 for every `every` levels (a rare kind: one less), at most `max`; babies born never count against it */
  speciesLimit: { base: 4, every: 3, max: 24, rareLess: 1, min: 2 },
  /** the animal's own level (1 to `max`): the XP for the next level, the popularity (appeal) each level adds and what babies are worth to guests */
  animal: { max: 10, xpPerLevel: 40, appealPerLevel: 0.25, babyVisitors: 2, careXp: 1.5, hoursPerXp: 0.4 },
  /** the shop limit by size of the building (tiles): `cart` up to 2 tiles, `stall` up to 4, `large` bigger; and +1 for every `every` levels */
  shops: { cart: 3, stall: 2, large: 1, cartTiles: 2, stallTiles: 4, every: 12, max: 9 },
  /** tills (gate and every shop): the most dollars a till keeps by level 1 to 5, what an upgrade to the next level costs, and how fast it fills compared with the guests' fees */
  tills: {
    gateCap: [150, 400, 900, 2000, 5000],
    shopCap: [60, 150, 350, 800, 2000],
    upgrade: [100, 300, 800, 2000],
    rate: [1, 1.05, 1.1, 1.15, 1.2],
    /** a full till: this share of the extra dollars still goes straight to the zoo (a helpful guest hands it in) */
    overflowKeep: 0.5,
    /** a pin shows once the till holds at least this many dollars, and shows "full" at this share of the cap */
    pinAt: 6,
    fullAt: 0.9,
  },
  /** equipment: troughs, water and toys have charges that run down; a pin shows below `lowAt` (share of the most) */
  equip: {
    /** the most charges by level 1 to 5, the cost of the upgrade to the next level */
    maxCharges: [60, 100, 160, 240, 360],
    upgrade: [30, 90, 240, 600],
    /** most animals of a pen that wear a thing down (a big herd does not use it up faster than a small one) */
    useAnimals: 4,
    /** dollars for one charge when refilling (feeders, water) or repairing (toys), at least 1 */
    refillCost: { feed: 0.12, water: 0.06, toy: 0.15 },
    /** game minutes between two uses of one thing by one animal */
    useEvery: 120,
    lowAt: 0.25,
    /** how much less happy (target points) an animal is for each empty thing, at most `maxPenalty` */
    emptyPenalty: 2.5,
    maxPenalty: 7.5,
  },
  /** the needs that come back with time (game minutes) and what is lost in happiness when they are not met */
  needs: { playEvery: 900, thirstEvery: 700, thirstFrom: 60, playFrom: 70, penalty: 1.5, dirtFrom: 65, dirtPenalty: 3 },
  /** hands-on care: what one thing gives (happiness points, dollars) */
  care: {
    cleanHappy: 6, cleanDollars: 1,
    playHappy: 10, playLiked: 5, playDollars: 2, playTaps: 6,
    petHappy: 2, petHearts: 3,
    waterHappy: 3,
    /** piles of mess in the clean-up game by how dirty the pen is: one per this many dirt points, between 1 and `maxPiles` */
    dirtPerPile: 14, maxPiles: 9,
  },
  /** staff do the same by themselves: per game minute and per level of the keeper (a level 5 keeper does it five times as often as level 1) */
  auto: { cleanPerMin: 0.004, playPerMin: 0.003, petPerMin: 0.004, happy: 2 },
  /** the old saves: the level an existing zoo starts at, from what it already has */
  migrate: { perSpecies: 0.9, perItems: 0.1, perGoal: 0.5, max: 50 },
} as const;


/**
 * Batch 7b: breeding upgrade, rare colours, the collector's album, pens that grow and shrink, and the room for decorations. Read by `b7b-*.ts`.
 */
export const B7B_CONFIG = {
  /** the base chance of a baby when the bond is long enough: 0.9 for a plain kind, less for each star of the kind and each size above 1 (never under `floor`) */
  breed: {
    base: 0.9, perStar: 0.06, perSize: 0.03, floor: 0.4, cap: 0.97,
    /** the first baby of every kind is always born (a gentle start) */
    firstSure: true,
    /** bad luck protection: each failed attempt adds this to the chance (up to `pityCap`), a baby resets it */
    pityStep: 0.12, pityCap: 0.6,
    /** the fertility feed: +chance per use, at most `feedCap` in all; price = max(feedMin, sp.price * feedShare) * feedGrow ^ uses already bought for this attempt */
    feedBoost: 0.08, feedCap: 0.3, feedMin: 8, feedShare: 0.004, feedGrow: 1.7,
    /** after a failed attempt the pair tries again the next day */
    retryDays: 1,
  },
  /** the Breeding Centre (levels 1 to 5): its chance bonus, days of bond a pair needs, days that parents rest, and the price of each step up */
  centre: { bonus: [0.05, 0.1, 0.15, 0.2, 0.25], bond: [2, 2, 1, 1, 1], rest: [5, 4, 4, 3, 3], upgrade: [200, 500, 1200, 3000], rareBonus: [0, 0.01, 0.02, 0.03, 0.04] },
  /** the shelter (levels 1 to 5): the price of each step up; the shelter level a kind needs to raise a baby is 1 + size above 2 (+1 for a rare kind), at most 5 */
  shelter: { upgrade: [60, 150, 400, 1000], rareAppeal: 9, maxNeed: 5 },
  /** rare colours: the chance a baby is born in one, and what each Breeding Centre level adds */
  rare: { chance: 0.06, perCentre: 0.01, cap: 0.2 },
  /** level inheritance: two parents of one level N give N + 1; the animal level cap is `animal.max` */
  /** the collector's album: dollars and XP for a finished collection by its star page (1 to 3) */
  album: { dollars: [150, 400, 1000], xp: [60, 150, 350], minFit: 0.7 },
  /** pens: dollars for one new row or column (per tile of the row), what shrinking gives back (share), the smallest pen (tiles across) */
  pen: { expandPerTile: 14, refundShare: 0.5, minSide: 2, maxSide: 14 },
  /** decoration room of a pen: floor(tiles * perTile) + base, at least `min`; items cost their footprint in tiles (at least 1) */
  decor: { perTile: 0.4, base: 2, min: 3, animalPopularity: 0.5 },
} as const;

export type EquipClass = 'feed' | 'water' | 'toy';

/** The things that have charges (by catalogue id) and what class each one is. */
export const EQUIP_KINDS: Readonly<Record<string, EquipClass>> = {
  'food-trough': 'feed', 'feeding-station': 'feed',
  'pond-small': 'water', pond: 'water', waterfall: 'water',
  ball: 'toy', 'rope-swing': 'toy', 'tyre-swing': 'toy', tyres: 'toy', 'climbing-frame': 'toy', 'scratch-post': 'toy', 'termite-mound': 'toy', 'mud-pit': 'toy', 'puzzle-feeder': 'toy', 'toy-mirror': 'toy',
};

/** Catalogue tags of the shops that count against the shop limit (the zoo shop too). */
export const SHOP_TAGS: readonly string[] = ['food', 'drink', 'snack', 'restaurant', 'souvenir'];
