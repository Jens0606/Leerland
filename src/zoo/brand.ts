// The zoo's own look: the colour and emblem of its logo and its theme. All cosmetic, free and kept with the zoo.
// (Drawing is in brand-draw.ts, the panel in brand-view.ts.) Pure data and small actions, no canvas here.
import type { Lang } from '../i18n';
import type { ThemeId, Zoo } from './types';

type Pair = { af: string; en: string };
const P = (af: string, en: string): Pair => ({ af, en });

export interface LogoColour extends Pair { id: string; hex: string }
export const LOGO_COLOURS: readonly LogoColour[] = [
  { id: 'green', hex: '#3aa850', ...P('Groen', 'Green') },
  { id: 'red', hex: '#d84a3a', ...P('Rooi', 'Red') },
  { id: 'orange', hex: '#f08a2a', ...P('Oranje', 'Orange') },
  { id: 'yellow', hex: '#f2c22a', ...P('Geel', 'Yellow') },
  { id: 'teal', hex: '#2aa8a0', ...P('Seegroen', 'Teal') },
  { id: 'blue', hex: '#3a78d8', ...P('Blou', 'Blue') },
  { id: 'navy', hex: '#2a3a78', ...P('Donkerblou', 'Navy') },
  { id: 'purple', hex: '#9a4ac8', ...P('Pers', 'Purple') },
  { id: 'pink', hex: '#e86aa8', ...P('Pienk', 'Pink') },
  { id: 'brown', hex: '#8a5a2a', ...P('Bruin', 'Brown') },
];

/** An emblem is the picture of an animal that the zoo already has, or a simple shape drawn in code. */
export interface Emblem extends Pair { id: string; animal?: string }
export const EMBLEMS: readonly Emblem[] = [
  { id: 'paw', ...P('Pootjie', 'Paw') },
  { id: 'star', ...P('Ster', 'Star') },
  { id: 'leaf', ...P('Blaar', 'Leaf') },
  { id: 'heart', ...P('Hart', 'Heart') },
  { id: 'lion', animal: 'african-lion', ...P('Leeu', 'Lion') },
  { id: 'elephant', animal: 'african-elephant', ...P('Olifant', 'Elephant') },
  { id: 'giraffe', animal: 'giraffe', ...P('Kameelperd', 'Giraffe') },
  { id: 'zebra', animal: 'plains-zebra', ...P('Sebra', 'Zebra') },
  { id: 'tiger', animal: 'bengal-tiger', ...P('Tier', 'Tiger') },
  { id: 'panda', animal: 'giant-panda', ...P('Panda', 'Panda') },
  { id: 'penguin', animal: 'emperor-penguin', ...P('Pikkewyn', 'Penguin') },
  { id: 'flamingo', animal: 'greater-flamingo', ...P('Flamink', 'Flamingo') },
  { id: 'koala', animal: 'koala', ...P('Koala', 'Koala') },
  { id: 'dolphin', animal: 'bottlenose-dolphin', ...P('Tuimelaar', 'Dolphin') },
  { id: 'owl', animal: 'snowy-owl', ...P('Uil', 'Owl') },
  { id: 'turtle', animal: 'green-sea-turtle', ...P('Skilpad', 'Turtle') },
  { id: 'macaw', animal: 'scarlet-macaw', ...P('Ara', 'Macaw') },
  { id: 'meerkat', animal: 'meerkat', ...P('Meerkat', 'Meerkat') },
];

/** How a theme dresses the zoo: the gate, the free dirt path, and a soft tint on the scenery. */
export interface Theme extends Pair {
  id: ThemeId;
  about: Pair;
  /** the gate: pillars, the roofs of the booths, a decoration */
  gate: { pillar: string; trim: string; roof: string; wall: string; deco: 'none' | 'thatch' | 'vines' | 'snow' };
  /** the path: the free dirt path is drawn as this art, with a tint over every path */
  path: { dirtAs: string; tint: string; alpha: number };
  /** the tint over the scenery (trees, bushes, flowers, rocks) */
  decor: { tint: string; alpha: number };
}

export const THEMES: readonly Theme[] = [
  { id: 'classic', ...P('Klassiek', 'Classic'), about: P('Die gewone dieretuin.', 'The ordinary zoo.'),
    gate: { pillar: '#c8a878', trim: '#a88858', roof: '#c8503a', wall: '#f4e2b8', deco: 'none' }, path: { dirtAs: 'path-dirt', tint: '#ffffff', alpha: 0 }, decor: { tint: '#ffffff', alpha: 0 } },
  { id: 'safari', ...P('Safari', 'Safari'), about: P('Warm sand, hout en strooidak.', 'Warm sand, wood and thatch.'),
    gate: { pillar: '#9a6a3a', trim: '#6a4422', roof: '#c8962a', wall: '#ecd49a', deco: 'thatch' }, path: { dirtAs: 'path-dirt', tint: '#e8b04a', alpha: 0.22 }, decor: { tint: '#e8a63a', alpha: 0.16 } },
  { id: 'jungle', ...P('Oerwoud', 'Jungle'), about: P('Plankpaaie, klimop en groen.', 'Boardwalks, vines and green.'),
    gate: { pillar: '#7a5a34', trim: '#3a6a2a', roof: '#3a8a3a', wall: '#cfe2b0', deco: 'vines' }, path: { dirtAs: 'path-boardwalk', tint: '#3aa05a', alpha: 0.14 }, decor: { tint: '#2f9a4a', alpha: 0.16 } },
  { id: 'arctic', ...P('Poolgebied', 'Arctic'), about: P('Ys, sneeu en blou.', 'Ice, snow and blue.'),
    gate: { pillar: '#dbe8f2', trim: '#9ab8d0', roof: '#f4f8fc', wall: '#e6f0f8', deco: 'snow' }, path: { dirtAs: 'path-stone', tint: '#a8d4f2', alpha: 0.26 }, decor: { tint: '#bfe0f6', alpha: 0.22 } },
];
export const THEME = new Map<string, Theme>(THEMES.map((x) => [x.id, x]));
export const THEME_IDS: ReadonlySet<string> = new Set(THEMES.map((x) => x.id));

export const DEFAULT_LOGO = { colour: 'green', emblem: 'paw' } as const;

export const colourOf = (id: string): LogoColour => LOGO_COLOURS.find((c) => c.id === id) ?? LOGO_COLOURS[0];
export const emblemOf = (id: string): Emblem => EMBLEMS.find((e) => e.id === id) ?? EMBLEMS[0];
export const themeOf = (zoo: Pick<Zoo, 'theme'>): Theme => THEME.get(zoo.theme) ?? THEMES[0];
/** The colour of the zoo's logo (also the shirts and hats of the staff, and the signs). */
export const logoHex = (zoo: Pick<Zoo, 'logo'>): string => colourOf(zoo.logo.colour).hex;

export const validLogo = (l: unknown): Zoo['logo'] => {
  const o = (l && typeof l === 'object' ? l : {}) as Partial<Zoo['logo']>;
  return {
    colour: LOGO_COLOURS.some((c) => c.id === o.colour) ? (o.colour as string) : DEFAULT_LOGO.colour,
    emblem: EMBLEMS.some((e) => e.id === o.emblem) ? (o.emblem as string) : DEFAULT_LOGO.emblem,
  };
};

/** Chooses the logo's colour and/or emblem. Free. False when nothing changed or the choice does not exist. */
export function setLogo(zoo: Zoo, change: { colour?: string; emblem?: string }): boolean {
  const next = { ...zoo.logo };
  if (change.colour !== undefined) {
    if (!LOGO_COLOURS.some((c) => c.id === change.colour)) return false;
    next.colour = change.colour;
  }
  if (change.emblem !== undefined) {
    if (!EMBLEMS.some((e) => e.id === change.emblem)) return false;
    next.emblem = change.emblem;
  }
  if (next.colour === zoo.logo.colour && next.emblem === zoo.logo.emblem) return false;
  zoo.logo = next;
  return true;
}

/** Chooses the theme. Free, and only the look changes. */
export function setTheme(zoo: Zoo, id: string): boolean {
  if (!THEME_IDS.has(id) || zoo.theme === id) return false;
  zoo.theme = id as ThemeId;
  return true;
}

/** Everything the voice must be able to say for the logo panel. */
export function brandNames(lang: Lang): string[] {
  return [...LOGO_COLOURS.map((c) => c[lang]), ...EMBLEMS.map((e) => e[lang]), ...THEMES.flatMap((x) => [x[lang], x.about[lang]])];
}
