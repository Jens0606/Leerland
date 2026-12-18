// The little signs that float over the things on the farm that want something:
// a ripe crop to pick, an egg to collect, a thirsty plant, a hungry animal, an
// empty field. They are real buttons (big enough for a finger) laid over the
// picture; this file only works out which ones there should be, and where.
import { GOOD, KIND, GROWING_PIC } from './catalogue';
import { growing, minutesLeft, thirst, type Farm, type Placed } from './logic';

export type PinKind = 'ripe' | 'ready' | 'thirsty' | 'hungry' | 'seed' | 'growing';

export interface Pin {
  /** stays the same for as long as the same sign is shown, so that the button is not made again */
  key: string;
  id: number;
  kind: PinKind;
  pic: string;
  /** a small number or a time beside the picture */
  text?: string;
  /** the tile position the sign points at (animals walk: the caller may swap in where they are now) */
  tx: number;
  ty: number;
  /** how many picture pixels above the middle of the thing's tile the sign's tip is */
  up: number;
}

/** What needs doing, most welcome first: picking and collecting come before watering and feeding. */
const ORDER: Record<PinKind, number> = { ripe: 0, ready: 1, seed: 2, thirsty: 3, hungry: 4, growing: 5 };

export function pinOf(item: Placed): Pin | null {
  const k = KIND.get(item.kind);
  if (!k) return null;
  const base = { id: item.id, tx: item.x + k.w / 2, ty: item.y + k.h / 2 };
  if (k.field || k.fruit) {
    const up = k.fruit ? 66 : 38;
    const need = thirst(item);
    const left = growing(item);
    if (need >= 0 && left) return { ...base, key: `${item.id}:growing`, kind: 'growing', pic: GROWING_PIC, text: minutesLeft(left), up };
    if (need === 0) return { ...base, key: `${item.id}:ripe`, kind: 'ripe', pic: GOOD.get(k.field ? item.crop! : k.fruit!)!.pic, up };
    if (need > 0) return { ...base, key: `${item.id}:thirsty`, kind: 'thirsty', pic: 'droplet', text: String(need), up };
    if (need < 0 && k.field) return { ...base, key: `${item.id}:seed`, kind: 'seed', pic: 'seedling', up: 34 };
    return null;
  }
  if (k.makes && item.ready) return { ...base, key: `${item.id}:ready`, kind: 'ready', pic: GOOD.get(k.makes)!.pic, up: 48 };
  if (k.makes && k.eats && !item.ready) return { ...base, key: `${item.id}:hungry`, kind: 'hungry', pic: GOOD.get(k.eats)!.pic, text: '?', up: 48 };
  return null;
}

/** Every sign the farm shows now, sorted so that the ones that matter most come first. */
export function pinsFor(farm: Farm): Pin[] {
  const out: Pin[] = [];
  for (const item of farm.items) {
    const p = pinOf(item);
    if (p) out.push(p);
  }
  return out.sort((a, b) => ORDER[a.kind] - ORDER[b.kind] || a.id - b.id);
}

/** Signs that can be tapped: the plant that is still growing only tells how long it takes. */
export const tappable = (p: Pin): boolean => p.kind !== 'growing';

/**
 * The most signs shown at one time (a very big farm would be covered). The further away the picture, the fewer kinds:
 * far away only what is ready to take, a little closer also what can be planted and watered, and close up everything.
 */
export function visiblePins(pins: Pin[], zoom: number, max = 36): Pin[] {
  const ready = (p: Pin) => p.kind === 'ripe' || p.kind === 'ready';
  const near = (p: Pin) => ready(p) || p.kind === 'seed' || p.kind === 'thirsty';
  return pins.filter((p) => (zoom < 0.45 ? ready(p) : zoom < 0.65 ? near(p) : true)).slice(0, max);
}
