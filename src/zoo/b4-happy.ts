// Why the guests are happy or not, in seven simple parts (each 0 to 100): food, toilets, cleanliness, animals seen, queues, weather and safety.
// Worked out from the guests that are in the zoo (their hunger, thirst, bladder, fun and waiting) and, with no guests, from what the zoo has.
// Pure. The panel shows the parts as bars, with a way to fix the worst ones.
import { ITEM, type Tag } from './catalogue';
import { weatherToday } from './climate';
import { NEED_FIX, type Fix } from './mood';
import { litterTiles } from './b4-guests';
import { safetyOf } from './b4-staff';
import { idx, inside, type Layout } from './layout';
import type { Zoo } from './types';

export type PartId = 'food' | 'toilets' | 'clean' | 'animals' | 'queues' | 'weather' | 'safety';
export const PART_IDS: readonly PartId[] = ['food', 'toilets', 'clean', 'animals', 'queues', 'weather', 'safety'];
export interface HapPart { id: PartId; value: number; tone: 'good' | 'mid' | 'bad'; fix: Fix }

const clamp = (v: number, a = 0, b = 100): number => Math.max(a, Math.min(b, v));
const toneOf = (v: number): HapPart['tone'] => (v >= 66 ? 'good' : v >= 36 ? 'mid' : 'bad');
const has = (zoo: Zoo, ...tags: Tag[]): boolean => zoo.items.some((i) => tags.includes(ITEM.get(i.kind)?.tag as Tag));
/** 100 when a need is low, falling to 0 as it nears the top. */
const sat = (x: number): number => clamp(100 - (x - 20) * 1.25);
const avg = (xs: number[]): number => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);

export const FIX_OF: Record<PartId, Fix> = {
  food: NEED_FIX.hunger, toilets: NEED_FIX.toilet, clean: { cat: 'staff' }, animals: { cat: 'animals' }, queues: NEED_FIX.queue, weather: { cat: 'comfort' }, safety: { cat: 'staff' },
};

export function happinessParts(zoo: Zoo, L: Layout): HapPart[] {
  const vs = zoo.visitors;
  const n = vs.length;
  const values: Record<PartId, number> = { food: 0, toilets: 0, clean: 0, animals: 0, queues: 0, weather: 0, safety: 0 };
  // food: hunger and thirst of the guests, and whether there is any food at all
  const foodThere = has(zoo, 'food', 'snack', 'drink', 'restaurant', 'fountain');
  values.food = n ? sat(avg(vs.map((v) => (v.hunger + v.thirst) / 2))) : foodThere ? 72 : 30;
  if (!foodThere) values.food = Math.min(values.food, 25);
  const toiletThere = has(zoo, 'toilet');
  values.toilets = n ? sat(avg(vs.map((v) => v.bladder))) : toiletThere ? 72 : 30;
  if (!toiletThere) values.toilets = Math.min(values.toilets, 25);
  // cleanliness: litter on the paths and dirty animals
  const pieces = Object.values(zoo.litter).reduce((a, b) => a + b, 0);
  const dirt = zoo.animals.length ? avg(zoo.animals.map((a) => a.dirt)) / 100 : 0;
  values.clean = clamp(100 * (1 - pieces / (8 + Object.keys(zoo.paths).length * 0.25 + n * 0.5) - dirt * 0.5));
  if (litterTiles(zoo) === 0 && dirt < 0.1) values.clean = Math.max(values.clean, 95);
  // animals: how happy the animals are and how much the guests enjoyed seeing them
  const kept = zoo.animals.length;
  values.animals = kept ? 0.5 * avg(zoo.animals.map((a) => a.happy)) + 0.5 * (n ? avg(vs.map((v) => v.fun)) : 60) : 20;
  // queues: guests waiting for a free place
  values.queues = n ? clamp(100 - avg(vs.map((v) => v.wait)) * 6 - vs.filter((v) => v.wait > 0).length * 8) : 85;
  // weather: rain wants a roof, sun wants shade
  const w = weatherToday(zoo);
  const roof = has(zoo, 'restaurant', 'souvenir', 'hall');
  const shade = has(zoo, 'shade') || zoo.items.some((i) => ITEM.get(i.kind)?.tag === 'tree' && (!inside(L, i.x, i.y) || L.ex[idx(L, i.x, i.y)] < 0));
  values.weather = w === 'rain' ? (roof ? 76 : 48) : w === 'sun' ? (shade ? 92 : 62) : w === 'snow' ? 70 : 86;
  values.safety = safetyOf(zoo, L);
  return PART_IDS.map((id) => ({ id, value: Math.round(clamp(values[id])), tone: toneOf(values[id]), fix: FIX_OF[id] }));
}
