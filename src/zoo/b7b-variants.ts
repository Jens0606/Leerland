// Rare colours (batch 7b). A rare animal is the same animal in another palette: the picture (flat art or 3D) is drawn as usual and then recoloured (b7b-tint.ts),
// so every kind with a drawing can have one, apart from the kinds that are a fixed 3D model (lion and zebra: see `hasMesh`). The numbers of the chance are in zoo-config.ts.
// A variant is stored on the animal as its id (a short word); no id means the normal colours. Pure.
import { hasMesh } from './3d/meshmodels';
import { B7B_CONFIG as C } from './zoo-config';

/**
 * How a colour is changed. dh: turn of the hue in degrees; sm: saturation times; lm: lightness times; dl: lightness added (strongest in the middle tones);
 * white 0..1: pale everything except the darkest marks; tint: grey parts (black, white) take a hue: dark ones get lighter and warmer, light ones a hint.
 */
export interface Recolour { dh?: number; sm?: number; lm?: number; dl?: number; white?: number; tint?: { h: number; s: number; dl: number; ls: number } }
export interface Variant { id: string; af: string; en: string; op: Recolour }

const V = (id: string, af: string, en: string, op: Recolour): Variant => ({ id, af, en, op });
const WHITE = (af = 'Wit', en = 'White'): Variant => V('white', af, en, { white: 1 });
const BLACK = (): Variant => V('black', 'Swart', 'Black', { lm: 0.32, sm: 0.5 });
const GOLD = (): Variant => V('golden', 'Goud', 'Golden', { dh: 10, sm: 0.8, dl: 0.14 });

/** The rare palettes by kind of animal (one or two each). */
export const VARIANTS: Readonly<Record<string, readonly Variant[]>> = {
  'giant-panda': [V('brown', 'Bruin', 'Brown', { tint: { h: 26, s: 0.5, dl: 0.2, ls: 0.12 } })],
  'bengal-tiger': [WHITE()],
  'siberian-tiger': [GOLD()],
  'indian-peafowl': [WHITE(), V('green', 'Groen', 'Green', { dh: -72, sm: 0.95 })],
  cheetah: [V('cream', 'Room', 'Cream', { sm: 0.4, dl: 0.2 })],
  'red-fox': [V('silver', 'Silwer', 'Silver', { sm: 0.08, dl: -0.04, lm: 0.95 }), WHITE('Sneeu', 'Snow')],
  'african-leopard': [BLACK()],
  jaguar: [BLACK()],
  'snow-leopard': [V('dark', 'Donker', 'Dark', { lm: 0.45, sm: 0.6 })],
  'red-panda': [GOLD()],
  'grey-wolf': [BLACK(), WHITE()],
  'european-brown-bear': [V('blond', 'Blond', 'Blond', { sm: 0.65, dl: 0.2 }), BLACK()],
  'american-black-bear': [V('cinnamon', 'Kaneel', 'Cinnamon', { tint: { h: 22, s: 0.7, dl: 0.3, ls: 0.1 } })],
  'polar-bear': [V('golden', 'Goud', 'Golden', { tint: { h: 42, s: 0.55, dl: 0.1, ls: 0.55 } })],
  'african-elephant': [V('rose', 'Pienk', 'Pink', { tint: { h: 348, s: 0.38, dl: 0.18, ls: 0.4 } })],
  'asian-elephant': [WHITE()],
  'scarlet-macaw': [V('sunset', 'Sonsondergang', 'Sunset', { dh: 38, sm: 1 })],
  llama: [V('chocolate', 'Sjokolade', 'Chocolate', { lm: 0.62, sm: 1.1 })],
  'greater-flamingo': [WHITE()],
  'hyacinth-macaw': [V('green', 'Groen', 'Green', { dh: -135, sm: 0.9 })],
};

/** The kinds that have a rare colour. */
export const VARIANT_SPECIES: readonly string[] = Object.keys(VARIANTS).filter((id) => !hasMesh(id));

export const variantsOf = (sp: string): readonly Variant[] => (hasMesh(sp) ? [] : VARIANTS[sp] ?? []);
export const hasVariants = (sp: string): boolean => variantsOf(sp).length > 0;
export const variantById = (sp: string, id: string): Variant | null => variantsOf(sp).find((v) => v.id === id) ?? null;

/** The chance that a baby of a kind is born in a rare colour: the base plus what the Breeding Centre's level adds (at most `cap`); 0 for a kind with no palette. */
export function rareChance(sp: string, centreLevel: number): number {
  if (!hasVariants(sp)) return 0;
  const lvl = Math.max(0, Math.min(5, Math.floor(centreLevel)));
  return Math.min(C.rare.cap, C.rare.chance + (lvl ? C.centre.rareBonus[lvl - 1] : 0));
}

/** Picks a palette for a baby from a number 0..1 (0 = the first rare palette): null when it is born in the normal colours. `roll` decides whether, `pick` which. */
export function rollVariant(sp: string, centreLevel: number, roll: number, pick: number): string | null {
  const list = variantsOf(sp);
  if (!list.length || roll >= rareChance(sp, centreLevel)) return null;
  return list[Math.min(list.length - 1, Math.floor(pick * list.length))].id;
}
