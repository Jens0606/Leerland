// How the guests feel. A guest's mood (0 miserable .. 100 delighted) follows from what they need (hunger,
// thirst, toilet, energy, fun), from the surroundings (crowds, litter, waiting, being lost), from what they
// paid against what the zoo is worth, and from what they saw (sad animals, babies, a favourite animal).
// The mood shows as a face, and the most pressing need as a bubble. Pure and deterministic: the same guest
// in the same surroundings always feels the same. The sim calls `stepMood`; the screen reads the result.
import { ITEM, type Cat } from './catalogue';
import { DISLIKE_WEIGHT, dislikeOf } from './b4-likes';
import type { Act, Face, Need, Zoo, ZooVisitor } from './types';

/** What is around a guest (looked at every half second). */
export interface MoodEnv { crowd: number; litter: number }

/** The needs, most urgent first. */
export const NEEDS: readonly Need[] = ['toilet', 'thirst', 'hunger', 'tired', 'queue', 'lost', 'crowded', 'litter', 'pricey', 'sadanimals', 'bored'];

/** Where the child fixes it: a build-menu category, the price panel, or hiring staff. */
export type Fix = { cat: Cat } | { price: true };
export const NEED_FIX: Record<Need, Fix> = {
  toilet: { cat: 'comfort' }, thirst: { cat: 'food' }, hunger: { cat: 'food' }, tired: { cat: 'comfort' }, queue: { cat: 'comfort' },
  lost: { cat: 'paths' }, crowded: { cat: 'paths' }, litter: { cat: 'comfort' }, pricey: { price: true }, sadanimals: { cat: 'staff' }, bored: { cat: 'animals' },
};

/** The thresholds: a need is "pressing" past these (the same ones that send a guest to a toilet or a stall). */
export const PRESS = { bladder: 60, thirst: 55, hunger: 60, energy: 32, crowd: 8, litter: 2, wait: 8, stuck: 2, fun: 25 } as const;

/** Whether a need is pressing for a guest now. */
export function pressing(v: ZooVisitor, need: Need): boolean {
  switch (need) {
    case 'toilet': return v.bladder > PRESS.bladder;
    case 'thirst': return v.thirst > PRESS.thirst;
    case 'hunger': return v.hunger > PRESS.hunger;
    case 'tired': return v.energy < PRESS.energy;
    case 'queue': return v.wait > PRESS.wait;
    case 'lost': return v.stuck >= PRESS.stuck;
    case 'crowded': return v.crowd >= PRESS.crowd;
    case 'litter': return v.litterNear >= PRESS.litter;
    case 'pricey': return v.priceGap > 0 && v.stayed < 90;
    case 'sadanimals': return v.sadSeen > 0;
    case 'bored': return v.fun < PRESS.fun;
  }
}

/** The most urgent pressing need, or null. */
export function topNeed(v: ZooVisitor): Need | null {
  for (const n of NEEDS) if (pressing(v, n)) return n;
  return null;
}

/** What each need costs the mood (0 when it is not a worry). */
export function penalties(v: ZooVisitor): Record<Need, number> {
  const over = (x: number, from: number, k: number, max: number) => Math.min(max, Math.max(0, x - from) * k);
  const dis = dislikeOf(v);
  return {
    toilet: over(v.bladder, 35, 0.8, 40), thirst: over(v.thirst, 40, 0.6, 28), hunger: over(v.hunger, 45, 0.55, 26), tired: over(38 - v.energy, 0, 0.7, 24),
    queue: over(v.wait, 0, 0.8, 18) * (dis === 'queues' ? DISLIKE_WEIGHT : 1), lost: Math.min(15, v.stuck * 3), crowded: over(v.crowd, 5, 2, 12) * (dis === 'crowds' ? DISLIKE_WEIGHT : 1),
    litter: Math.min(10, v.litterNear * 4) * (dis === 'litter' ? DISLIKE_WEIGHT : 1),
    pricey: v.priceGap > 0 ? Math.min(10, 3 + v.priceGap * 0.2) * Math.max(0, 1 - v.stayed / 90) : 0, sadanimals: v.sadSeen > 0 ? 8 : 0, bored: over(30 - v.fun, 0, 0.5, 15),
  };
}

const clamp = (v: number, a = 0, b = 100): number => Math.max(a, Math.min(b, v));

/** The mood a guest is heading for: what has happened to them (happy, 40%) and how things are right now (60%). */
export function moodTarget(v: ZooVisitor): number {
  let sum = 0;
  for (const p of Object.values(penalties(v))) sum += p;
  return clamp(0.4 * v.happy + 0.6 * (100 - sum));
}

/** The face for a mood. `prev` makes the change sticky (a few points of give each way, so that faces do not flicker). */
export function faceFor(v: Pick<ZooVisitor, 'energy' | 'feel' | 'wait' | 'priceGap' | 'litterNear' | 'role'>, mood: number, prev?: Face): Face {
  if (v.feel) return v.feel;
  const g = (face: Face, band: number) => (prev === face ? band : 0);
  if (v.energy < 22 + g('tired', 6) && mood < 62) return 'tired';
  if (mood < 14 && v.role === 'child') return 'cry';
  if (mood < 30 + g('angry', 4)) return 'angry';
  if (mood < 46 + g('sad', 4)) return 'sad';
  if (mood < 66 + g('neutral', 4) - g('happy', 4)) return 'neutral';
  return 'happy';
}

/** How the surroundings of a guest are, by the guests and litter close by. */
export function envOf(zoo: Zoo, v: ZooVisitor, grid: Map<number, number>): MoodEnv {
  const cx = Math.floor(v.x / 2);
  const cy = Math.floor(v.y / 2);
  let crowd = 0;
  for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) crowd += grid.get((cx + dx) * 4096 + (cy + dy)) ?? 0;
  let litter = 0;
  for (const k in zoo.litter) {
    const [lx, ly] = k.split(',').map(Number);
    if (Math.abs(lx + 0.5 - v.x) <= 2.5 && Math.abs(ly + 0.5 - v.y) <= 2.5) litter += zoo.litter[k];
  }
  return { crowd: Math.max(0, crowd - 1), litter };
}

/** A grid of 2x2 tile cells with the number of guests in each (to count the crowd quickly). */
export function crowdGrid(zoo: Zoo): Map<number, number> {
  const m = new Map<number, number>();
  for (const v of zoo.visitors) {
    const k = Math.floor(v.x / 2) * 4096 + Math.floor(v.y / 2);
    m.set(k, (m.get(k) ?? 0) + 1);
  }
  return m;
}

/** Lets a guest's mood and face follow the needs. `dt` is in seconds. Returns true when the face changed. */
export function stepMood(v: ZooVisitor, dt: number): boolean {
  if (v.feelLeft > 0) {
    v.feelLeft -= dt;
    if (v.feelLeft <= 0) v.feel = null;
  }
  if (v.doingLeft > 0) {
    v.doingLeft -= dt;
    if (v.doingLeft <= 0) v.doing = null;
  }
  const target = moodTarget(v);
  v.mood += (target - v.mood) * Math.min(1, dt * 0.6);
  const face = faceFor(v, v.mood, v.face);
  const changed = face !== v.face;
  v.face = face;
  return changed;
}

/** A short strong feeling: a face that shows over the mood for a few seconds. */
export function feel(v: ZooVisitor, face: Face, secs = 6): void {
  v.feel = face;
  v.feelLeft = secs;
  v.face = face;
}

/** Something done for a moment: a cheer, a cry, a photo. */
export function doing(v: ZooVisitor, act: Act, secs: number): void {
  v.doing = act;
  v.doingLeft = secs;
}

const FOOD_TAGS = new Set(['food', 'snack', 'restaurant']);

/** What a guest is doing now, to draw it and to say it. */
export function actOf(zoo: Zoo, v: ZooVisitor): Act {
  if (v.doing && v.doingLeft > 0) return v.doing;
  const moving = v.route.length > 0 && v.busy <= 0;
  if (v.plan.type === 'leave') return moving ? 'leave' : 'stand';
  if (moving) {
    if (v.lack && v.stuck > 0) return 'search';
    return v.role === 'child' && (v.mood >= 62 || v.feel === 'excited') && v.plan.type !== 'item' && (v.id + Math.floor(v.stayed / 7)) % 3 !== 0 ? 'run' : 'walk';
  }
  if (v.wait > 0 && v.waitFor) return 'queue';
  if (v.busy <= 0) return 'stand';
  if (v.plan.type === 'view') {
    const r = (v.id * 7 + Math.floor(v.stayed / 5)) % 6;
    if (v.look.acc === 'camera' || r === 0) return 'photo';
    if (r === 1 && v.role !== 'child') return 'pose';
    if (v.role === 'child' && r === 2) return 'cheer';
    return 'look';
  }
  if (v.plan.type === 'item') {
    const planId = v.plan.id;
    const it = zoo.items.find((i) => i.id === planId);
    const tag = it ? ITEM.get(it.kind)?.tag : undefined;
    if (tag === 'bench') return 'sit';
    if (tag === 'drink' || tag === 'fountain') return 'drink';
    if (tag && FOOD_TAGS.has(tag)) return 'eat';
    if (tag === 'ride' || tag === 'show' || tag === 'playground') return 'cheer';
    if (tag === 'toilet') return 'toilet';
  }
  return 'stand';
}

/** What the guests of a zoo feel as a whole. */
export interface MoodSummary {
  /** 0..100 */
  avg: number;
  face: Face;
  guests: number;
  /** pressing needs with how many guests have them, the most common first (at most `max`) */
  complaints: Array<{ need: Need; count: number; fix: Fix }>;
  happy: number;
  unhappy: number;
}

/** The face for a whole zoo's mood. */
export const zooFace = (avg: number): Face => (avg >= 68 ? 'happy' : avg >= 50 ? 'neutral' : avg >= 32 ? 'sad' : 'angry');

export function summarise(zoo: Zoo, max = 3): MoodSummary {
  const n = zoo.visitors.length;
  if (!n) return { avg: Math.round(zoo.mood), face: zooFace(zoo.mood), guests: 0, complaints: [], happy: 0, unhappy: 0 };
  let sum = 0;
  let happy = 0;
  let unhappy = 0;
  const count = new Map<Need, number>();
  const tags = new Map<string, number>();
  for (const v of zoo.visitors) {
    sum += v.mood;
    if (v.mood >= 66) happy++;
    else if (v.mood < 46) unhappy++;
    for (const need of NEEDS) {
      if (!pressing(v, need)) continue;
      count.set(need, (count.get(need) ?? 0) + 1);
      if (need === 'queue' && v.waitFor) tags.set(v.waitFor, (tags.get(v.waitFor) ?? 0) + 1);
    }
  }
  const avg = Math.round(sum / n);
  const complaints = [...count.entries()]
    .map(([need, c]) => ({ need, count: c, fix: NEED_FIX[need] }))
    .sort((a, b) => b.count - a.count || NEEDS.indexOf(a.need) - NEEDS.indexOf(b.need))
    .slice(0, max);
  const q = complaints.find((c) => c.need === 'queue');
  if (q) {
    const top = [...tags.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
    q.fix = { cat: top === 'toilet' || top === 'bench' ? 'comfort' : top === 'ride' || top === 'show' || top === 'playground' ? 'fun' : top === 'souvenir' ? 'shops' : 'food' };
  }
  return { avg, face: zooFace(avg), guests: n, complaints, happy, unhappy };
}
