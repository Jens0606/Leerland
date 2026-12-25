// Zoo Manager: shared types (agreed between the parts; the core part may add to this file, never rename)
import type { GradeBand } from '../levels';
import type { ZooExtra } from './extra';
export type Habitat = 'savanna'|'forest'|'jungle'|'desert'|'arctic'|'ocean'|'wetland'|'grass'|'rock'|'aviary'|'reptile'|'farm';
/** The part of the world an animal comes from (the build menu can be browsed by it); `world` = found everywhere. */
export type Continent = 'africa'|'asia'|'europe'|'north-america'|'south-america'|'oceania'|'antarctica'|'arctic'|'ocean'|'world';
export const CONTINENTS: Continent[] = ['africa', 'asia', 'europe', 'north-america', 'south-america', 'oceania', 'antarctica', 'arctic', 'ocean', 'world'];
/** The look of the whole zoo (a cosmetic choice of the child: gate, paths and decor). */
export type ThemeId = 'classic' | 'safari' | 'jungle' | 'arctic';
export type Diet = 'meat'|'plants'|'fish'|'both'|'insects'|'nectar';
export interface Species {
  id: string;               // stable kebab id e.g. 'african-lion'
  af: string; en: string;   // names
  habitat: Habitat;
  group: 'africa'|'asia'|'europe'|'oceania'|'americas'|'polar'|'ocean'|'birds'|'reptiles'|'prehistoric';
  continent: Continent;     // where it lives in the wild (the second build-menu filter)
  size: 1|2|3|4;            // 1 tiny .. 4 huge: drawn size and space per animal
  space: number;            // tiles needed per animal
  social: [number, number]; // min and ideal group size
  diet: Diet;
  predator: boolean;        // never kept with prey
  price: number;            // $
  upkeep: number;           // $ per day
  appeal: number;           // 1..10
  stars: 0|1|2|3|4|5;       // zoo rating needed to unlock
  needsWater: boolean;
  colours: [string,string]; // body colour, accent (for the code-drawn sprite)
  shape: string;            // sprite family: 'cat','bigcat','bear','hoofed','tall','elephant','rhino','hippo','primate','bird','bigbird','waterbird','penguin','reptile','snake','croc','turtle','fish','shark','dolphin','whale','seal','manatee','jelly','octopus','starfish','seahorse','ray','armadillo','spiny','rodent','marsupial','bat','frog','sloth','camel','pig','dog','otter','ape' ...
  funAf: string; funEn: string; // one fun fact, 1–2 short sentences, true
  caps?: string;            // optional link to the CAPS animals/habitats topic
}

// ---------------------------------------------------------------------------
// Added by the core part (state, simulation, view). The other parts only read these.
// ---------------------------------------------------------------------------

/** What a tile of the ground is made of (the "habitat" of an enclosure is the mix of these). */
export type Terrain = 'grass' | 'savanna' | 'forest' | 'jungle' | 'sand' | 'snow' | 'rock' | 'mud' | 'wetland' | 'ice' | 'water' | 'ocean';
export type PathKind = 'dirt' | 'stone' | 'brick' | 'wood' | 'plaza';
export type FenceKind = 'wire' | 'wood' | 'stone' | 'glass' | 'moat' | 'mesh';
export type StaffKind = 'keeper' | 'vet' | 'cleaner' | 'guide' | 'entertainer' | 'attendant' | 'security' | 'photographer' | 'mascot' | 'ranger';

/** How a visitor looks: plain CSS colours, so that the sprite code needs no tables. */
export interface VisitorLook {
  skin: string;
  hair: string;
  shirt: string;
  pants: string;
  kid: boolean;
  /** 0 none, 1 cap, 2 sun hat */
  hat: 0 | 1 | 2;
  /** more detail for the code-drawn sprite (all optional: an old look still draws) */
  hairStyle?: string;
  dress?: boolean;
  shorts?: boolean;
  /** 0 none, 1 glasses, 2 sunglasses */
  glasses?: 0 | 1 | 2;
  /** backpack colour */
  bag?: string;
  hatKind?: 'none' | 'cap' | 'sun' | 'beanie' | 'straw' | 'school';
  hatColour?: string;
  /** an open jacket over the shirt */
  jacket?: string;
  stripe?: string;
  shoes?: string;
  elder?: boolean;
  heavy?: boolean;
  /** what they carry with them */
  acc?: 'camera' | 'stick' | 'balloon' | 'pram' | 'clipboard' | 'flag' | 'none';
  balloon?: string;
}

/** How a guest feels, drawn as a face. */
export type Face = 'happy' | 'neutral' | 'sad' | 'angry' | 'tired' | 'excited' | 'scared' | 'love' | 'cry';
/** The kind of party a guest came with. */
export type GuestKind = 'solo' | 'family' | 'couple' | 'school' | 'tourist' | 'elder' | 'pram';
export type GuestRole = 'adult' | 'child' | 'teacher' | 'elder';
/** What a guest is doing, to draw it and to say it. */
export type Act = 'walk' | 'run' | 'stand' | 'look' | 'photo' | 'pose' | 'eat' | 'drink' | 'sit' | 'queue' | 'cheer' | 'cry' | 'wave' | 'throw' | 'toilet' | 'leave' | 'search';
/** What a guest could be unhappy about (the pressing needs, most urgent first). */
export type Need = 'toilet' | 'thirst' | 'hunger' | 'tired' | 'queue' | 'lost' | 'crowded' | 'litter' | 'pricey' | 'sadanimals' | 'bored';


export interface Placed {
  id: number;
  /** a catalogue id (src/zoo/catalogue.ts) */
  kind: string;
  /** the top (north) corner tile of its footprint */
  x: number;
  y: number;
  /** turned the other way (the picture mirrored, so a w by h thing takes h by w tiles and its door faces the other side) */
  f?: boolean;
  /** the way it faces, 0 to 3 quarter turns (see facing.ts; missing = 0, or 3 when `f` is set in an old save) */
  r?: number;
  /** its level, 2 to 5 (missing = 1; see b6b.ts) */
  lv?: number;
}

export interface ZooAnimal {
  id: number;
  sp: string;
  x: number;
  y: number;
  /** 0 starving .. 100 full */
  food: number;
  /** 0 .. 100 (never below 10: animals do not die) */
  health: number;
  /** 0 .. 100 */
  happy: number;
  /** 0 clean .. 100 filthy */
  dirt: number;
  /** days old; a baby until it is 3 days old */
  age: number;
  baby: boolean;
  /** a walking target inside the enclosure */
  tx: number;
  ty: number;
  /** seconds to stand still */
  wait: number;
  dir: 1 | -1;
  /** the name the child gave this animal (at most 16 letters) */
  name?: string;
  /** sick: gets better with a vet, never dies */
  ill?: boolean;
}

export type Thought = 'hungry' | 'thirsty' | 'toilet' | 'tired' | 'love' | 'broke' | 'dirty' | 'scared' | 'pricey' | 'bored' | 'happy' | 'lost' | 'crowded' | 'wow' | 'queue' | 'litter' | 'sadanimals' | 'photo' | 'sad' | 'angry';

export type Plan =
  | { type: 'enter' }
  | { type: 'item'; id: number; spot: number }
  | { type: 'view'; ex: number }
  | { type: 'leave' }
  | { type: 'wander' };

/** The vehicle a party came with (see arrivals.ts): not saved. */
export interface Ride { id: number; kind: 'car' | 'bakkie' | 'minibus' | 'coach' | 'school' | 'walk'; col: number }

export interface ZooVisitor {
  /** how the guest came, and the seconds left until they reach the gate (still in the vehicle, or walking from it) */
  ride?: Ride;
  come?: number;
  id: number;
  look: VisitorLook;
  x: number;
  y: number;
  /** the tiles still to walk (next first) */
  route: Array<[number, number]>;
  plan: Plan;
  /** seconds to stand there doing something (looking, eating, sitting) */
  busy: number;
  hunger: number;
  thirst: number;
  bladder: number;
  energy: number;
  happy: number;
  money: number;
  /** game minutes spent in the zoo, and how long this guest wants to stay */
  stayed: number;
  stay: number;
  seen: string[];
  /** the zoo day on which this guest already looked for a roof in the rain */
  dry?: number;
  thought?: Thought;
  thoughtLeft: number;
  /** what species the thought is about ("love the lions") */
  about?: string;
  dir: 1 | -1;
  /** a wander or walk that found no way */
  stuck: number;
  // ----- feelings (see mood.ts) -----
  name: string;
  kind: GuestKind;
  role: GuestRole;
  /** the party: guests with the same number came together, and follow the leader */
  gid: number;
  /** the id of the guest to follow (0: none) */
  follow: number;
  /** the favourite group of animals */
  fav: Species['group'];
  /** 0 bored .. 100 amused (what there is to see and do) */
  fun: number;
  /** 0 miserable .. 100 delighted: eased towards what the needs and the surroundings say */
  mood: number;
  face: Face;
  /** a short strong feeling (a baby animal: excited) that shows for a while */
  feel: Face | null;
  feelLeft: number;
  /** something done for a moment (cheer, cry, take a photo) */
  doing: Act | null;
  doingLeft: number;
  /** seconds spent waiting in a queue (or for a free place) */
  wait: number;
  using: boolean;
  /** what is queued for (a catalogue tag) */
  waitFor: string;
  /** the thing that could not be found or reached ('' none) */
  lack: string;
  carry: 'icecream' | 'cup' | 'burger' | 'balloon' | null;
  carryLeft: number;
  /** guests close by, and litter close by (looked at every half second) */
  crowd: number;
  litterNear: number;
  envT: number;
  /** how much dearer the ticket was than the zoo is worth (0 when fair) */
  priceGap: number;
  /** seconds left of being sad about sad animals */
  sadSeen: number;
  thoughtAge: number;
  thoughtCool: number;
  lastNeed: Need | '';
  /** what the guest paid in the shops (for the card) */
  spent: number;
}

export interface ZooStaff {
  id: number;
  kind: StaffKind;
  x: number;
  y: number;
  route: Array<[number, number]>;
  /** what it is doing: an exhibit number, an animal id, a litter key or nothing */
  job: { type: 'feed' | 'heal' | 'clean' | 'litter' | 'mind' | 'wander'; ex?: number; animal?: number; key?: string; item?: number } | null;
  busy: number;
  /** a look for the sprite (0..5) */
  face: number;
  dir: 1 | -1;
  /** the name, what the worker is like (1 to 5), what they are best at, and points still to spend (traits.ts) */
  name?: string;
  att?: { work: number; speed: number; skill: number };
  spec?: import('./traits').SpecId[];
  pts?: number;
  /** wage paid each day (set when hired) */
  wage: number;
  idle: number;
  /** off shift (gone home for the night): not drawn, not working, not tappable */
  off?: boolean;
  /** a guide telling the guests a fun fact (the species) for a few seconds */
  talk?: { sp: string; left: number };
  /** batch 4: experience points and level (1 to 5), and the days left away at training (see b4-staff.ts) */
  xp?: number;
  lvl?: number;
  train?: number;
}

export interface ZooStats {
  guestsToday: number;
  guestsTotal: number;
  incomeToday: number;
  costToday: number;
  bestDay: number;
  babies: number;
  /** all the dollars earned by learning activities */
  learned: number;
  /** all the dollars earned from guests */
  guestMoney: number;
  /** activities that paid */
  rounds: number;
  litterPicked: number;
  animalsFed: number;
  healed: number;
  /** the most guests in the zoo at one time */
  peakGuests: number;
  /** the most dollars taken in one day (gate and shops) */
  bestIncome: number;
  animalsBought: number;
  animalsSent: number;
  /** shows run in the arena, and guests who watched */
  shows: number;
  showGuests: number;
  /** what the guide and the entertainer did */
  guided: number;
  cheered: number;
  /** animals that were sick */
  sickened: number;
  /** shop visits that an attendant helped with */
  served: number;
  /** animals the child fed or gave a treat by hand (the keepers' feeding is not counted) */
  treated: number;
}

export interface ZooDay {
  day: number;
  guests: number;
  income: number;
  costs: number;
  stars: number;
}

export interface Zoo {
  v: number;
  seed: number;
  /** the random number generator's state */
  rnd: number;
  day: number;
  /** minutes since midnight of the game day, 0..1439 */
  minute: number;
  dollars: number;
  /** the entrance price */
  price: number;
  /** blocks of land owned, "bx,by" (a block is 12 x 12 tiles) */
  land: string[];
  ground: Record<string, Terrain>;
  paths: Record<string, PathKind>;
  fences: Record<string, { k: FenceKind; gate?: boolean }>;
  items: Placed[];
  animals: ZooAnimal[];
  staff: ZooStaff[];
  visitors: ZooVisitor[];
  /** litter on the ground: tile key to how much */
  litter: Record<string, number>;
  nextId: number;
  /** goes up with every change of the layout (the cached map is rebuilt) */
  rev: number;
  /** things opened early with "research" (species and catalogue ids) */
  unlocked: string[];
  /** the goals that have been paid */
  goals: string[];
  /** every species that has ever lived here (for goals) */
  everKept: string[];
  welcomed: boolean;
  /** the first-visit hints that were shown (ids) */
  hints: string[];
  /** zoo rating 0..100 and the stars it gives (1..5) */
  score: number;
  stars: number;
  /** the best rating reached (stars only go down gently: unlocks stay) */
  bestStars: number;
  /** how happy the guests that left were (0..100, a running average) */
  mood: number;
  stats: ZooStats;
  history: ZooDay[];
  /** staff are on strike (no dollars to pay wages) */
  strike: boolean;
  /** the short news of the last days, newest first */
  news: string[];
  /** the name the child gave the zoo */
  name: string;
  /** the guided missions that were finished */
  missions: string[];
  /** the tutorial was put away (the missions are not shown) */
  noMissions: boolean;
  /** the animal of the day that was shown on this day (0: none yet) */
  aotdDay: number;
  /** stickers already given by the zoo ("star-3", "goal-species-10"), so that none is given twice */
  stickers: string[];
  /** opening hours, night zoo, events and the conservation centre (see extra.ts) */
  extra: ZooExtra;
  /** the zoo's logo: a colour (an id of brand.ts) and an emblem (an animal's id or a shape) */
  logo: { colour: string; emblem: string };
  /** the theme the child chose (cosmetic only) */
  theme: ThemeId;
  /** the animal book: for each species the best average happiness of its animals in one enclosure (0..100) */
  best: Record<string, number>;
  /** treats given by tapping an animal's card: animal id to the day, the treats today and the game time of the last one */
  treats: Record<string, { day: number; n: number; at: number }>;
  /** the guided first pen: `on` while the meerkat walks a new child through it (once, never again), then `done` or `skipped` */
  firstPen: FirstPen;
  /** the child's grade band, for the goals of that grade (set when the zoo screen opens) */
  band: GradeBand;
  /** the daily tasks and the quiz of the day (see dailyzoo.ts) */
  daily: DailyZoo;
}

export type FirstPen = 'on' | 'done' | 'skipped';

/** The three tasks of one real day (local time), what they were measured from, and which were paid; the quiz of the day is once a real day too. */
export interface DailyZoo {
  /** the real day (year*10000+month*100+day) of these tasks, 0 for none yet */
  day: number;
  /** the ids of the three tasks (dailyzoo.ts) */
  ids: string[];
  /** the counters at the start of the day (what each task is measured against) */
  base: Record<string, number>;
  /** the tasks that were paid today, and whether the bonus for all three was paid */
  paid: string[];
  bonus: boolean;
  /** the real day the quiz of the day was answered */
  quizDay: number;
  /** days (in all) on which all three tasks were done, and quizzes answered */
  allDone: number;
  quizzes: number;
}
