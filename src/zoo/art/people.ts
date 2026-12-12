// Visitors and staff of the zoo: small people drawn standing at a point of the ground, in many skin
// tones and clothes, with a skeleton that bends (two-bone arms and legs), so that they walk, run,
// sit, eat, drink, take photos, cheer, wave, cry and queue. Their faces show how they feel (faces.ts).
import { guestOf, party } from '../guests';
import type { VisitorLook as GuestLook } from '../types';
import { drawBubble, drawCues, drawFace, type BubbleIcon, type Face } from './faces';
import { type Ctx, type Pt, ball, blob, oval, placed, poly, shade, stroke } from './kit';

export { BUBBLE_ICONS, FACES, drawBubble, drawEmoji } from './faces';
export type { BubbleIcon, Face } from './faces';

export type HairStyle = 'short' | 'long' | 'bun' | 'curly' | 'bald' | 'pony' | 'braids' | 'afro' | 'spiky';
export type HatKind = 'none' | 'cap' | 'sun' | 'beanie' | 'straw' | 'school';
export type Accessory = 'camera' | 'stick' | 'balloon' | 'pram' | 'clipboard' | 'flag' | 'none';
export interface VisitorLook {
  skin: string;
  hair: string;
  hairStyle: HairStyle;
  top: string;
  bottom: string;
  /** a dress or skirt instead of trousers */
  dress?: boolean;
  child?: boolean;
  hat?: HatKind;
  hatColour?: string;
  /** false/0 none, true/1 glasses, 2 sunglasses */
  glasses?: boolean | 0 | 1 | 2;
  /** backpack colour */
  bag?: string;
  /** shorts (bare knees) */
  shorts?: boolean;
  /** an open jacket over the top */
  jacket?: string;
  stripe?: string;
  shoes?: string;
  elder?: boolean;
  heavy?: boolean;
  acc?: Accessory;
  /** the colour of a balloon, a flag or a pram */
  balloon?: string;
}
export type PersonPose =
  | 'stand' | 'walk' | 'run' | 'sit' | 'eat' | 'drink' | 'look' | 'photo' | 'cheer' | 'wave' | 'cry' | 'pose' | 'queue' | 'throw' | 'point' | 'search' | 'work';
export const PERSON_POSES: PersonPose[] = ['stand', 'walk', 'run', 'sit', 'eat', 'drink', 'look', 'photo', 'cheer', 'wave', 'cry', 'pose', 'queue', 'throw', 'point', 'search', 'work'];
export type Carry = 'icecream' | 'cup' | 'burger' | 'balloon';
export interface PersonFrame {
  pose: PersonPose;
  /** seconds, for the swing of legs and arms */
  t: number;
  /** a thought bubble above the head */
  bubble?: BubbleIcon;
  /** 0..1: how much of the bubble shows (fades in and out) */
  bubbleA?: number;
  /** how the person feels (drawn in the face) */
  face?: Face;
  /** something in the hand */
  carry?: Carry | null;
}

export type StaffRole = 'keeper' | 'vet' | 'maintenance' | 'cleaner' | 'guide' | 'shop' | 'entertainer';
export const STAFF_ROLES: StaffRole[] = ['keeper', 'vet', 'maintenance', 'cleaner', 'guide', 'shop', 'entertainer'];

export const SKIN_TONES = ['#f8d9bd', '#f1c8a0', '#e0a878', '#c98a5a', '#a86a42', '#7a4a2c', '#5a341e'];
export const HAIR_COLOURS = ['#1e1612', '#3a2416', '#5a3a1e', '#8a5a2a', '#c8923a', '#e8c86a', '#b8442a', '#8a8a90', '#e8e8ea'];

/** The art look of a guest of the zoo (its saved look has the shirt and trousers under other names). */
export function fromGuest(l: GuestLook): VisitorLook {
  return {
    skin: l.skin, hair: l.hair, hairStyle: (l.hairStyle as HairStyle | undefined) ?? 'short', top: l.shirt, bottom: l.pants, dress: l.dress, child: l.kid,
    hat: l.hatKind ?? (l.hat === 1 ? 'cap' : l.hat === 2 ? 'sun' : 'none'), hatColour: l.hatColour, glasses: l.glasses, bag: l.bag, shorts: l.shorts,
    jacket: l.jacket, stripe: l.stripe, shoes: l.shoes, elder: l.elder, heavy: l.heavy, acc: l.acc, balloon: l.balloon,
  };
}

const KINDS = ['solo', 'family', 'couple', 'school', 'tourist', 'elder', 'pram'] as const;
/** A visitor look built from a number, so every number gives the same person (the sheets and tests use it). */
export function visitorLook(n: number): VisitorLook {
  let s = (Math.imul(n + 1, 2654435761) ^ 0x9e3779b9) >>> 0 || 1;
  const rnd = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const kind = KINDS[Math.floor(rnd() * KINDS.length)];
  const members = party(rnd, kind);
  const m = members[Math.floor(rnd() * members.length)];
  return fromGuest(guestOf(rnd, n, m, kind, 1, 0, { x: 0, y: 0 }).look);
}

// ----- the person -----

interface Outfit extends Omit<VisitorLook, 'hat'> {
  hat?: HatKind | 'keeper' | 'hard' | 'vet' | 'cleaner' | 'guide' | 'mascot' | 'visor';
  sleeves?: string; // long sleeves in another colour
  coat?: string; // a long open coat (vet)
  apron?: string;
  vest?: string;
  collar?: string;
  boots?: boolean;
  prop?: 'bucket' | 'medbag' | 'hose' | 'broom' | 'tray' | 'balloons' | 'clipboard';
  badge?: boolean;
}

const clampN = (v: number, a: number, b: number): number => Math.max(a, Math.min(b, v));
const INKC = '#2a1a10';

/** The middle joint of a two-bone limb from `a` to `b` (the elbow or knee), bending to one side. */
function joint(a: Pt, b: Pt, l1: number, l2: number, bend: 1 | -1): Pt {
  const d0 = Math.hypot(b[0] - a[0], b[1] - a[1]) || 0.01;
  const d = clampN(d0, Math.abs(l1 - l2) + 0.05, l1 + l2 - 0.02);
  const ux = (b[0] - a[0]) / d0;
  const uy = (b[1] - a[1]) / d0;
  const aa = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const hh = Math.sqrt(Math.max(0, l1 * l1 - aa * aa));
  return [a[0] + ux * aa + uy * hh * bend, a[1] + uy * aa - ux * hh * bend];
}
/** Where a limb really ends when the target is out of reach. */
function reach(a: Pt, b: Pt, max: number): Pt {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (d <= max) return b;
  return [a[0] + ((b[0] - a[0]) / d) * max, a[1] + ((b[1] - a[1]) / d) * max];
}

interface Rig {
  k: number;
  hip: Pt;
  sh: Pt;
  head: Pt;
  headR: number;
  feet: [Pt, Pt];
  knees: [Pt, Pt];
  hands: [Pt, Pt];
  seated: boolean;
}

/** Where the joints are for a pose at a time. Index 0 is the near side, 1 the far side. */
function solve(o: Outfit, f: PersonFrame, face: Face): Rig {
  const k = o.child ? 0.68 : o.elder ? 0.94 : 1;
  const t = f.t;
  const pose = f.pose;
  const L = 5.5 * k;
  const A1 = 4.3 * k;
  const A2 = 4.1 * k;
  const T = 10.6 * k;
  const headR = o.child ? 5.5 : 4.9;
  const run = pose === 'run';
  const walk = pose === 'walk' || run || pose === 'search';
  const rate = run ? 13 : o.elder ? 5.2 : pose === 'search' ? 4.2 : 7.4;
  const ph = t * rate;
  const sit = pose === 'sit';
  let lean = (run ? 1.7 : o.elder ? 1.5 : 0) * k;
  if (face === 'tired') lean += 1.1 * k;
  if (face === 'scared') lean -= 1.2 * k;
  if (pose === 'look') lean += 1.2 * k;
  if (pose === 'cry') lean += 1.8 * k;
  const stride = (run ? 5.4 : 3.7) * k;
  const lift = (run ? 4.4 : 2.5) * k;
  let hipY = -L * 2 * 0.975;
  const hipX = sit ? -1.2 * k : 0;
  if (walk) hipY += Math.abs(Math.sin(ph)) * (run ? 1.6 : 1.0) * k;
  if (run) hipY -= 0.6 * k;
  if (pose === 'cheer') hipY -= Math.abs(Math.sin(t * 6.5)) * 3.2 * k;
  if (pose === 'cry') hipY += 0.8 * k;
  if (sit) hipY = -5.2 * k;
  const hip: Pt = [hipX, hipY];
  const sh: Pt = [hipX + lean + (pose === 'photo' ? 0.8 * k : 0), hipY - T + (pose === 'stand' || pose === 'queue' ? Math.sin(t * 1.9) * 0.25 * k : 0)];
  const bob = (run ? Math.abs(Math.cos(ph)) * 0.9 : walk ? Math.abs(Math.cos(ph)) * 0.35 : 0) * k;
  const slump = face === 'tired' ? 1.4 : face === 'sad' || face === 'cry' ? 1.0 : 0;
  let head: Pt = [sh[0] + (lean > 0 ? 0.6 : 0.3) + (o.elder ? 1.0 : 0), sh[1] - headR - 0.9 * k + slump - bob * 0.5];
  if (pose === 'look') head = [head[0] + 0.6, head[1] - 0.5];
  if (pose === 'photo') head = [head[0] + 0.5, head[1] + 0.2];
  if (pose === 'search') head = [head[0] + Math.sin(t * 1.6) * 0.9, head[1]];
  const foot = (side: number): { foot: Pt; knee: Pt } => {
    const x0 = hipX + (side ? -1.7 : 1.7) * k;
    if (sit) {
      const kn: Pt = [x0 + 5.0 * k + (side ? 0 : 0.7 * k), hipY - 0.2];
      return { foot: [kn[0] + 0.9 * k + (side ? 0.5 : 0) + Math.sin(t * 2 + side) * 0.3, -0.6], knee: kn };
    }
    if (walk) {
      const p = side ? Math.PI : 0;
      const s = Math.sin(ph + p);
      const ft: Pt = [x0 + s * stride, -Math.max(0, Math.cos(ph + p)) * lift];
      return { foot: ft, knee: joint([x0, hipY], ft, L, L, 1) };
    }
    let ft: Pt = [x0 + (side ? -0.6 : 0.8) * k, 0];
    if (pose === 'queue' && !side) ft = [x0 + 2.2 * k, -Math.max(0, Math.sin(t * 6)) * 1.6 * k];
    if (pose === 'pose' && !side) ft = [x0 + 3.6 * k, 0];
    if (pose === 'look' || pose === 'photo') ft = [x0 + (side ? -2.2 : 1.4) * k, 0];
    if (pose === 'throw' && !side) ft = [x0 + 2.4 * k, 0];
    if (pose === 'cheer') ft = [x0 + (side ? -1.6 : 1.6) * k, -Math.abs(Math.sin(t * 6.5)) * 2.6 * k];
    return { foot: ft, knee: joint([x0, hipY], ft, L, L, 1) };
  };
  const n = foot(0);
  const fr = foot(1);
  const w = 3.5 * k * (o.heavy ? 1.2 : 1);
  const shN: Pt = [sh[0] + w * 0.75, sh[1] + 1.4 * k];
  const shF: Pt = [sh[0] - w * 0.9, sh[1] + 1.4 * k];
  const R = (A1 + A2) * 0.93;
  const swing = walk ? (run ? 4.4 : o.elder ? 1.6 : 3.1) * k : 0;
  const idle = Math.sin(t * 1.9) * 0.35 * k;
  let hN: Pt = [shN[0] + Math.sin(ph + Math.PI) * swing + (run ? 1.6 * k : 0) + idle * 0.3, shN[1] + R + (run ? -3.2 * k : 0)];
  let hF: Pt = [shF[0] + Math.sin(ph) * swing + (run ? 1.6 * k : 0) - idle * 0.3, shF[1] + R + (run ? -3.2 * k : 0)];
  const mouth: Pt = [head[0] + headR * 0.75, head[1] + headR * 0.5];
  switch (pose) {
    case 'eat': hN = [mouth[0] - 1.2 + Math.sin(t * 4.5) * 0.9, mouth[1] + 2.2 + Math.max(0, Math.sin(t * 4.5)) * -1.6]; hF = [shF[0] + 1.5 * k, shF[1] + R * 0.75]; break;
    case 'drink': { const q = (Math.sin(t * 1.6) + 1) / 2; hN = [mouth[0] - 0.4 + q * 0.4, mouth[1] + 3 - q * 2.2]; hF = [shF[0] + 1.5 * k, shF[1] + R * 0.78]; break; }
    case 'look': hN = [shN[0] + 5.6 * k, shN[1] + 4.6 * k]; hF = [shF[0] + 6.6 * k, shF[1] + 5.2 * k]; break;
    case 'photo': hN = [head[0] + headR * 1.2, head[1] + 0.4]; hF = [head[0] + headR * 0.9, head[1] + 1.4]; break;
    case 'cheer': { const b = Math.abs(Math.sin(t * 6.5)); hN = [shN[0] + 3.4 * k, shN[1] - 8.4 * k - b * 1.4]; hF = [shF[0] - 3.2 * k, shF[1] - 8.4 * k - (1 - b) * 1.4]; break; }
    case 'wave': hN = [shN[0] + 4.2 * k + Math.sin(t * 9) * 1.8, shN[1] - 7.2 * k]; hF = [shF[0] + 0.5 * k, shF[1] + R * 0.9]; break;
    case 'cry': hN = [head[0] + headR * 0.55 + Math.sin(t * 22) * 0.4, head[1] + 0.7]; hF = [head[0] - headR * 0.1 + Math.sin(t * 22 + 1) * 0.4, head[1] + 0.9]; break;
    case 'pose': hN = [shN[0] + 3.4 * k, shN[1] - 6.8 * k + Math.sin(t * 3) * 0.4]; hF = [shF[0] - 2.8 * k, shF[1] + 4.6 * k]; break;
    case 'queue': hN = [shN[0] - 2.2 * k, shN[1] + 4.2 * k]; hF = [shF[0] + 4.2 * k, shF[1] + 4.6 * k]; break;
    case 'point': hN = [shN[0] + 8 * k, shN[1] + 0.5 * k]; hF = [shF[0] - 0.4 * k, shF[1] + R * 0.8]; break;
    case 'search': hN = [head[0] + headR * 1.0, head[1] - headR * 0.35]; hF = [shF[0] - 3.2 * k, shF[1] + 4.2 * k]; break;
    case 'throw': { const c = (t * 2.2) % 1; hN = c < 0.55 ? [shN[0] - 2.8 * k + c * 4, shN[1] - 3.6 * k - c * 4] : [shN[0] + 5.4 * k, shN[1] - 2 * k + (c - 0.55) * 12]; hF = [shF[0] - 0.4 * k, shF[1] + R * 0.85]; break; }
    case 'sit': hN = [shN[0] + 3.8 * k, shN[1] + 7.2 * k]; hF = [shF[0] + 4.6 * k, shF[1] + 7.4 * k]; break;
    case 'work': hN = [shN[0] + 4.8 * k, shN[1] + 7.2 * k]; hF = [shF[0] + 5.6 * k, shF[1] + 6 * k]; break;
    default: break;
  }
  if (face === 'scared' && (pose === 'stand' || pose === 'queue' || pose === 'look' || pose === 'search')) { hN = [shN[0] + 3 * k, shN[1] + 1.2 * k]; hF = [shF[0] + 3.4 * k, shF[1] + 1.8 * k]; }
  if (face === 'angry' && (pose === 'stand' || pose === 'queue')) { hN = [shN[0] + 3.2 * k, shN[1] + 6.2 * k]; hF = [shF[0] - 3 * k, shF[1] + 6.2 * k]; }
  if (o.acc === 'pram' && (pose === 'walk' || pose === 'stand' || pose === 'queue' || pose === 'look')) { hN = [shN[0] + 7.4 * k, shN[1] + 5.6 * k]; hF = [shF[0] + 8.4 * k, shF[1] + 6 * k]; }
  hN = reach(shN, hN, A1 + A2 - 0.3);
  hF = reach(shF, hF, A1 + A2 - 0.3);
  return { k, hip, sh, head, headR, feet: [n.foot, fr.foot], knees: [n.knee, fr.knee], hands: [hN, hF], seated: sit };
}

function limb(ctx: Ctx, a: Pt, m: Pt, b: Pt, w: number, col: string): void {
  stroke(ctx, [a, m], col, w);
  stroke(ctx, [m, b], col, w * 0.94);
}

function drawPerson(ctx: Ctx, o: Outfit, f: PersonFrame): void {
  const face: Face = f.face ?? (f.pose === 'cry' ? 'cry' : f.pose === 'cheer' ? 'excited' : f.pose === 'eat' || f.pose === 'drink' || f.pose === 'wave' ? 'happy' : 'neutral');
  const R = solve(o, f, face);
  const { k } = R;
  const t = f.t;
  const bodyW = 8.4 * k * (o.heavy ? 1.22 : 1);
  const hip = R.hip;
  const sh = R.sh;
  const sleeve = o.sleeves ?? o.jacket ?? o.top;
  const longSleeve = o.sleeves !== undefined || o.jacket !== undefined || o.coat !== undefined;
  const topC = o.top;
  const shoes = o.shoes ?? '#3a2a22';
  const trousers = o.bottom;
  const bare = o.dress || o.shorts;
  // shadow
  ctx.fillStyle = 'rgba(20,30,10,0.26)';
  ctx.beginPath();
  ctx.ellipse(hip[0] * 0.5 + 1, 0.4, 7.4 * k + (R.seated ? 2 : 0), 2.9 * k, 0, 0, Math.PI * 2);
  ctx.fill();

  const leg = (side: number): void => {
    const far = side === 1;
    const x0 = hip[0] + (far ? -1.7 : 1.7) * k;
    const a: Pt = [x0, hip[1]];
    const kn = R.knees[side];
    const ft = R.feet[side];
    const col = far ? shade(trousers, 0.74) : trousers;
    const skin = far ? shade(o.skin, 0.82) : o.skin;
    if (bare) {
      const midT: Pt = [(a[0] + kn[0]) / 2, (a[1] + kn[1]) / 2];
      stroke(ctx, [a, midT], col, 3.7 * k);
      stroke(ctx, [midT, kn], skin, 3.0 * k);
      stroke(ctx, [kn, ft], skin, 2.8 * k);
      if (o.shorts && !o.dress) stroke(ctx, [[ft[0] * 0.4 + kn[0] * 0.6, ft[1] * 0.4 + kn[1] * 0.6], [ft[0], ft[1] - 0.6]], far ? '#c8c8c8' : '#f4f4f4', 3 * k);
    } else {
      limb(ctx, a, kn, ft, 3.7 * k, col);
      stroke(ctx, [[ft[0] * 0.78 + kn[0] * 0.22, ft[1] * 0.78 + kn[1] * 0.22], ft], shade(col, 0.88), 3.8 * k);
    }
    const lift = -ft[1];
    oval(ctx, ft[0] + 1.3 * k, ft[1] - 0.5 - Math.min(1, lift * 0.1), 3.1 * k, 1.7 * k, far ? shade(shoes, 0.8) : shoes, lift > 1 ? -0.3 : 0);
    if (o.boots) stroke(ctx, [[ft[0], ft[1] - 3.2 * k], [ft[0], ft[1] - 0.8]], far ? shade(shoes, 0.8) : shoes, 3.9 * k);
  };
  const arm = (side: number): Pt => {
    const far = side === 1;
    const s: Pt = far ? [sh[0] - bodyW * 0.42, sh[1] + 1.4 * k] : [sh[0] + bodyW * 0.38, sh[1] + 1.4 * k];
    const hand = R.hands[side];
    const el = joint(s, hand, 4.3 * k, 4.1 * k, -1);
    const slv = far ? shade(sleeve, 0.8) : sleeve;
    const skin = far ? shade(o.skin, 0.84) : o.skin;
    if (longSleeve) {
      limb(ctx, s, el, hand, 3.2 * k, slv);
      stroke(ctx, [[el[0] * 0.2 + hand[0] * 0.8, el[1] * 0.2 + hand[1] * 0.8], hand], skin, 2.6 * k);
    } else {
      const mid: Pt = [(s[0] + el[0]) / 2, (s[1] + el[1]) / 2];
      stroke(ctx, [s, mid], slv, 3.3 * k);
      stroke(ctx, [mid, el], skin, 2.7 * k);
      stroke(ctx, [el, hand], skin, 2.5 * k);
    }
    ball(ctx, hand[0], hand[1], 1.75 * k, skin, 0);
    return hand;
  };

  // behind the body: a backpack, the far leg and the far arm
  if (o.bag) {
    const bx = sh[0] - bodyW * 0.62;
    blob(ctx, [[bx - 2.4 * k, sh[1] + 1.2 * k], [bx + 1.6 * k, sh[1] + 0.6 * k], [bx + 2 * k, hip[1] - 1 * k], [bx - 2.2 * k, hip[1] + 0.2 * k]], o.bag, 'rgba(0,0,0,0.3)');
    stroke(ctx, [[bx - 1.4 * k, hip[1] - 3.6 * k], [bx + 1, hip[1] - 3.6 * k]], shade(o.bag, 0.7), 0.9);
    oval(ctx, bx - 0.4 * k, sh[1] + 5.4 * k, 1.2 * k, 1.6 * k, shade(o.bag, 1.2));
  }
  leg(1);
  const farHand = arm(1);
  // the body
  const lx = sh[0] - hip[0];
  if (o.dress) {
    poly(ctx, [[sh[0] - bodyW * 0.45, sh[1]], [sh[0] + bodyW * 0.45, sh[1]], [hip[0] + bodyW * 1.0, hip[1] + 4.4 * k], [hip[0] - bodyW * 1.0, hip[1] + 4.4 * k]], topC);
    poly(ctx, [[sh[0] + bodyW * 0.05, sh[1]], [sh[0] + bodyW * 0.45, sh[1]], [hip[0] + bodyW * 1.0, hip[1] + 4.4 * k], [hip[0] + bodyW * 0.05, hip[1] + 4.4 * k]], 'rgba(0,0,0,0.09)');
    stroke(ctx, [[hip[0] - bodyW * 0.62, hip[1] - 1.6 * k], [hip[0] + bodyW * 0.62, hip[1] - 1.6 * k]], shade(topC, 0.76), 1.2 * k);
    stroke(ctx, [[hip[0] - bodyW * 0.98, hip[1] + 4.0 * k], [hip[0] + bodyW * 0.98, hip[1] + 4.0 * k]], shade(topC, 1.25), 0.9);
  } else {
    blob(ctx, [
      [sh[0] - bodyW * 0.52, sh[1] + 1.2], [sh[0], sh[1] - 0.7], [sh[0] + bodyW * 0.52, sh[1] + 1.2],
      [hip[0] + bodyW * 0.58 + lx * 0.2, hip[1] - 3.2 * k], [hip[0] + bodyW * 0.5, hip[1] + 1.4 * k], [hip[0] - bodyW * 0.5, hip[1] + 1.4 * k], [hip[0] - bodyW * 0.58 + lx * 0.2, hip[1] - 3.2 * k],
    ], topC, 'rgba(40,24,10,0.3)');
    poly(ctx, [[sh[0] + 0.5, sh[1]], [sh[0] + bodyW * 0.5, sh[1] + 1], [hip[0] + bodyW * 0.5, hip[1]], [hip[0] + 0.5, hip[1]]], 'rgba(0,0,0,0.08)');
    if (o.stripe) for (let y = sh[1] + 3.2 * k; y < hip[1] - 1; y += 3.4 * k) stroke(ctx, [[sh[0] - bodyW * 0.46, y], [sh[0] + bodyW * 0.46, y + 0.2]], o.stripe, 1.3 * k);
    poly(ctx, [[hip[0] - bodyW * 0.5, hip[1] - 1.2 * k], [hip[0] + bodyW * 0.5, hip[1] - 1.2 * k], [hip[0] + bodyW * 0.52, hip[1] + 2.6 * k], [hip[0] - bodyW * 0.52, hip[1] + 2.6 * k]], trousers);
    stroke(ctx, [[hip[0] - bodyW * 0.5, hip[1] - 1.2 * k], [hip[0] + bodyW * 0.5, hip[1] - 1.2 * k]], shade(trousers, 0.7), 0.8);
  }
  if (o.sleeves === undefined && o.jacket !== undefined) {
    poly(ctx, [[sh[0] - bodyW * 0.5, sh[1] + 0.6], [sh[0] - bodyW * 0.12, sh[1] - 0.2], [sh[0] - bodyW * 0.06, hip[1] + 1.2 * k], [hip[0] - bodyW * 0.52, hip[1] + 1.2 * k]], o.jacket);
    poly(ctx, [[sh[0] + bodyW * 0.5, sh[1] + 0.6], [sh[0] + bodyW * 0.16, sh[1] - 0.2], [sh[0] + bodyW * 0.1, hip[1] + 1.2 * k], [hip[0] + bodyW * 0.52, hip[1] + 1.2 * k]], shade(o.jacket, 0.88));
  }
  if (o.vest) {
    poly(ctx, [[sh[0] - bodyW * 0.5, sh[1] + 0.5], [sh[0] - bodyW * 0.14, sh[1]], [sh[0] - bodyW * 0.1, hip[1] + 0.6], [hip[0] - bodyW * 0.52, hip[1] + 0.6]], o.vest);
    poly(ctx, [[sh[0] + bodyW * 0.5, sh[1] + 0.5], [sh[0] + bodyW * 0.18, sh[1]], [sh[0] + bodyW * 0.12, hip[1] + 0.6], [hip[0] + bodyW * 0.52, hip[1] + 0.6]], shade(o.vest, 0.92));
    stroke(ctx, [[hip[0] - bodyW * 0.5, hip[1] - 3.4 * k], [hip[0] + bodyW * 0.5, hip[1] - 3.4 * k]], '#f6f6e0', 1.2);
    stroke(ctx, [[sh[0] - bodyW * 0.4, sh[1] + 2.6 * k], [hip[0] - bodyW * 0.4, hip[1] - 1.4 * k]], '#f6f6e0', 0.8);
  }
  if (o.apron) poly(ctx, [[sh[0] - bodyW * 0.36, sh[1] + 2.8 * k], [sh[0] + bodyW * 0.36, sh[1] + 2.8 * k], [hip[0] + bodyW * 0.5, hip[1] + 3.4 * k], [hip[0] - bodyW * 0.5, hip[1] + 3.4 * k]], o.apron);
  if (o.coat) {
    poly(ctx, [[sh[0] - bodyW * 0.55, sh[1] + 0.5], [sh[0] - bodyW * 0.1, sh[1]], [sh[0] - bodyW * 0.08, hip[1] + 6 * k], [hip[0] - bodyW * 0.62, hip[1] + 6 * k]], o.coat, 'rgba(0,0,0,0.12)');
    poly(ctx, [[sh[0] + bodyW * 0.55, sh[1] + 0.5], [sh[0] + bodyW * 0.14, sh[1]], [sh[0] + bodyW * 0.1, hip[1] + 6 * k], [hip[0] + bodyW * 0.62, hip[1] + 6 * k]], shade(o.coat, 0.94), 'rgba(0,0,0,0.12)');
  }
  if (o.collar) poly(ctx, [[sh[0] - 2.6 * k, sh[1] - 0.8], [sh[0] + 2.6 * k, sh[1] - 0.8], [sh[0], sh[1] + 2.8 * k]], o.collar);
  if (o.badge) oval(ctx, sh[0] + bodyW * 0.28, sh[1] + 3.2 * k, 1.3 * k, 0.9 * k, '#f6f0c8', 0, 'rgba(0,0,0,0.3)');
  if (o.acc === 'camera' && f.pose !== 'photo') {
    stroke(ctx, [[sh[0] - bodyW * 0.25, sh[1]], [sh[0] + 1.2, sh[1] + 5.6 * k], [sh[0] + bodyW * 0.3, sh[1]]], '#3a2a22', 0.8);
    poly(ctx, [[sh[0] - 0.8, sh[1] + 5 * k], [sh[0] + 3.4, sh[1] + 5 * k], [sh[0] + 3.4, sh[1] + 8 * k], [sh[0] - 0.8, sh[1] + 8 * k]], '#4a4a54');
    ball(ctx, sh[0] + 1.3, sh[1] + 6.7 * k, 1.1, '#9ac8e8', 0.3);
  }
  leg(0);

  // the head
  const [hx, hy] = R.head;
  const hr = R.headR;
  stroke(ctx, [[sh[0] + 0.2, sh[1] + 0.8], [hx - 0.2, hy + hr * 0.75]], shade(o.skin, 0.9), 2.7 * k);
  hairBack(ctx, o, hx, hy, hr);
  ball(ctx, hx, hy, hr, o.skin, 0.1);
  oval(ctx, hx - hr * 0.2, hy + hr * 0.82, hr * 0.62, hr * 0.28, 'rgba(0,0,0,0.05)');
  ball(ctx, hx - hr * 0.92, hy + hr * 0.1, hr * 0.26, shade(o.skin, 0.94), 0);
  ball(ctx, hx + hr * 0.98, hy + hr * 0.2, hr * 0.17, shade(o.skin, 0.95), 0);
  drawFace(ctx, face, hx, hy, hr, o.skin, t, shade(o.hair, 0.8));
  hairFront(ctx, o, hx, hy, hr);
  hat(ctx, o, hx, hy, hr);
  const gl = o.glasses === true ? 1 : o.glasses || 0;
  if (gl) {
    ctx.strokeStyle = '#2a2a30';
    ctx.lineWidth = 0.8;
    for (const ex of [hx + hr * 0.2, hx + hr * 0.7]) {
      ctx.beginPath();
      ctx.arc(ex, hy + 0.1, hr * 0.27, 0, 6.3);
      if (gl === 2) { ctx.fillStyle = 'rgba(20,20,30,0.88)'; ctx.fill(); }
      ctx.stroke();
    }
    stroke(ctx, [[hx + hr * 0.45, hy], [hx + hr * 0.48, hy]], '#2a2a30', 0.8);
    stroke(ctx, [[hx - hr * 0.1, hy - 0.1], [hx - hr * 0.8, hy - 0.4]], '#2a2a30', 0.7);
    if (gl === 2) stroke(ctx, [[hx + hr * 0.08, hy - hr * 0.15], [hx + hr * 0.26, hy - hr * 0.28]], 'rgba(255,255,255,0.55)', 0.6);
  }

  // the near arm over the body, and what the hands hold
  const hand = arm(0);
  heldThings(ctx, o, f, R, hand, farHand, t);
  drawCues(ctx, face, hx, hy, hr, t);
}

function carryThing(ctx: Ctx, what: 'icecream' | 'cup' | 'burger', x: number, y: number, k: number): void {
  switch (what) {
    case 'icecream':
      poly(ctx, [[x - 1.5 * k, y - 3 * k], [x + 1.5 * k, y - 3 * k], [x, y + 1.6 * k]], '#e8b060', 'rgba(120,70,20,0.4)');
      ball(ctx, x, y - 4.3 * k, 2.2 * k, '#f8a8c8', 0.3);
      ball(ctx, x + 0.2, y - 6.4 * k, 1.7 * k, '#fff6d8', 0.3);
      break;
    case 'cup':
      poly(ctx, [[x - 2 * k, y - 4 * k], [x + 2 * k, y - 4 * k], [x + 1.5 * k, y + 1 * k], [x - 1.5 * k, y + 1 * k]], '#e8f4fc', '#4a90b8');
      poly(ctx, [[x - 1.7 * k, y - 2 * k], [x + 1.7 * k, y - 2 * k], [x + 1.4 * k, y + 0.8 * k], [x - 1.4 * k, y + 0.8 * k]], '#e8523a');
      stroke(ctx, [[x + 0.4, y - 4 * k], [x + 1.4, y - 7.4 * k]], '#f2c22a', 0.9);
      break;
    case 'burger':
      oval(ctx, x, y - 0.4 * k, 3 * k, 1 * k, '#e8a850');
      oval(ctx, x, y - 1.6 * k, 3.1 * k, 0.9 * k, '#6aa840');
      oval(ctx, x, y - 2.6 * k, 3 * k, 1 * k, '#8a3a1a');
      blob(ctx, [[x - 3 * k, y - 3.2 * k], [x, y - 5.6 * k], [x + 3 * k, y - 3.2 * k], [x, y - 2.6 * k]], '#f0a848', false);
      break;
  }
}

function balloonHead(ctx: Ctx, colour: string, x: number, y: number, k: number, t: number): void {
  const sway = Math.sin(t * 2.2) * 1.4;
  const bx = x + 1.5 + sway;
  const by = y - 20 * k;
  ctx.strokeStyle = 'rgba(60,60,60,0.55)';
  ctx.lineWidth = 0.5;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + sway * 0.2, y - 10 * k, bx, by + 4.4); ctx.stroke();
  oval(ctx, bx, by, 4.4, 5.4, colour, 0, 'rgba(0,0,0,0.25)');
  oval(ctx, bx - 1.5, by - 2, 1.1, 1.7, 'rgba(255,255,255,0.55)', -0.4);
  poly(ctx, [[bx - 0.8, by + 5.3], [bx + 0.8, by + 5.3], [bx, by + 6.5]], shade(colour, 0.8));
}

function heldThings(ctx: Ctx, o: Outfit, f: PersonFrame, R: Rig, hand: Pt, far: Pt, t: number): void {
  const k = R.k;
  const [x, y] = hand;
  const carry = f.carry ?? (f.pose === 'eat' ? 'burger' : f.pose === 'drink' ? 'cup' : null);
  if (f.pose === 'photo') {
    const cx = (hand[0] + far[0]) / 2 + 0.6;
    const cy = (hand[1] + far[1]) / 2 - 0.2;
    poly(ctx, [[cx - 2.8, cy - 2.2], [cx + 2.2, cy - 2.2], [cx + 2.2, cy + 2.2], [cx - 2.8, cy + 2.2]], '#3a3a44');
    ball(ctx, cx + 2.4, cy, 1.4, '#9ac8e8', 0.3);
    const flash = Math.max(0, Math.sin(t * 2.6 + 1) - 0.82) * 5.5;
    if (flash > 0) {
      ctx.fillStyle = `rgba(255,255,255,${Math.min(0.95, flash)})`;
      ctx.beginPath(); ctx.arc(cx + 3.2, cy, 2.2 + flash * 2.4, 0, 6.3); ctx.fill();
    }
    return;
  }
  if (carry === 'icecream' || carry === 'cup' || carry === 'burger') carryThing(ctx, carry, x, y, k);
  else if (carry === 'balloon') balloonHead(ctx, o.balloon ?? '#e8442a', x, y, k, t);
  else if (o.acc === 'balloon') balloonHead(ctx, o.balloon ?? '#e8442a', x, y, k, t);
  if (o.acc === 'stick') {
    const tip = Math.sin(t * 7.4) * 1.4;
    stroke(ctx, [[x, y], [x + 1.6 + tip * 0.3, -0.4]], '#7a4a22', 1.1);
    stroke(ctx, [[x - 1.3, y - 0.2], [x + 0.2, y - 1.1], [x + 0.6, y + 0.8]], '#7a4a22', 1.1);
  }
  if (o.acc === 'flag') {
    stroke(ctx, [[x, y + 2], [x + 0.6, y - 19 * k]], '#6a4a2a', 1.2);
    const fl = Math.sin(t * 3.2) * 0.9;
    poly(ctx, [[x + 0.6, y - 19 * k], [x + 9 * k, y - 17 * k + fl], [x + 7.6 * k, y - 14.6 * k], [x + 0.6, y - 13 * k]], o.balloon ?? '#e03a30');
    ball(ctx, x + 4.8 * k, y - 15.6 * k + fl * 0.5, 1.2, '#f6e6a0', 0);
  }
  if (o.acc === 'clipboard') clipboard(ctx, x, y, k, t, false);
  if (o.acc === 'pram') pram(ctx, o, R, f, t);
  if (o.prop) prop(ctx, o.prop, hand, far, k, f);
}

function pram(ctx: Ctx, o: Outfit, R: Rig, f: PersonFrame, t: number): void {
  const k = R.k;
  const col = o.balloon ?? '#f8c8d8';
  const x0 = R.sh[0] + 7.4 * k;
  const moving = f.pose === 'walk';
  const bump = moving ? Math.abs(Math.sin(t * 7.4)) * 0.4 : 0;
  const y0 = -3.6 - bump;
  const spin = moving ? t * 8 : 0;
  stroke(ctx, [[x0 - 1, R.sh[1] + 6.4 * k], [x0 + 5.4, y0 - 6.4]], '#7a7a86', 1.1);
  blob(ctx, [[x0 + 3, y0 - 6.4], [x0 + 15, y0 - 6.4], [x0 + 15.6, y0 - 1.4], [x0 + 9, y0 + 1.4], [x0 + 3.4, y0 - 1.2]], col, 'rgba(60,40,40,0.45)');
  poly(ctx, [[x0 + 3.4, y0 - 5.6], [x0 + 8, y0 - 6], [x0 + 8, y0 - 1.2], [x0 + 3.6, y0 - 1.6]], 'rgba(0,0,0,0.07)');
  ball(ctx, x0 + 11.4, y0 - 8, 2.4, '#f6d4b6', 0.1);
  ball(ctx, x0 + 12.2, y0 - 8.2, 0.35, INKC, 0);
  ball(ctx, x0 + 10.4, y0 - 8.2, 0.35, INKC, 0);
  ctx.fillStyle = shade(col, 0.82);
  ctx.beginPath(); ctx.moveTo(x0 + 6, y0 - 6.2); ctx.quadraticCurveTo(x0 + 9.5, y0 - 14.6, x0 + 15.2, y0 - 6.2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(60,40,40,0.4)'; ctx.lineWidth = 0.6; ctx.stroke();
  for (const wx of [x0 + 5.8, x0 + 13.4]) {
    ball(ctx, wx, -2.2 - bump * 0.5, 2.3, '#4a4a54', 0);
    ball(ctx, wx, -2.2 - bump * 0.5, 0.8, '#b8b8c0', 0);
    stroke(ctx, [[wx + Math.cos(spin) * 1.9, -2.2 + Math.sin(spin) * 1.9], [wx - Math.cos(spin) * 1.9, -2.2 - Math.sin(spin) * 1.9]], '#b8b8c0', 0.5);
  }
  stroke(ctx, [[x0 + 5.8, -2.2], [x0 + 6.4, y0 + 1.4], [x0 + 13.4, -2.2]], '#6a6a76', 0.8);
}

function clipboard(ctx: Ctx, x: number, y: number, k: number, t: number, writing: boolean): void {
  const w = writing ? Math.sin(t * 9) * 0.4 : 0;
  poly(ctx, [[x - 2.6 * k, y - 5 * k], [x + 3 * k, y - 5.6 * k], [x + 3.2 * k, y + 1.6 * k], [x - 2.4 * k, y + 2.2 * k]], '#c8a060', 'rgba(0,0,0,0.3)');
  poly(ctx, [[x - 1.8 * k, y - 3.8 * k], [x + 2.4 * k, y - 4.4 * k], [x + 2.5 * k, y + 0.9 * k], [x - 1.7 * k, y + 1.4 * k]], '#fff');
  for (const dy of [-2.6, -1.2, 0.2]) stroke(ctx, [[x - 1.2 * k, y + dy * k], [x + 1.8 * k, y + (dy - 0.4) * k]], '#9aa4b0', 0.5);
  poly(ctx, [[x - 0.8 * k, y - 5.9 * k], [x + 1.2 * k, y - 6.1 * k], [x + 1.2 * k, y - 4.7 * k], [x - 0.8 * k, y - 4.5 * k]], '#6a6a76');
  if (writing) stroke(ctx, [[x + 2.8 * k + w, y - 0.6 * k], [x + 4.6 * k + w, y - 3.2 * k]], '#d8402a', 0.8);
}

function prop(ctx: Ctx, p: NonNullable<Outfit['prop']>, hand: Pt, far: Pt, k: number, f: PersonFrame): void {
  const [x, y] = hand;
  const working = f.pose === 'work';
  const t = f.t;
  switch (p) {
    case 'bucket': {
      const tilt = working ? Math.min(1, (Math.sin(t * 2) + 1) * 0.7) : 0;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(tilt * 0.9);
      poly(ctx, [[-3 * k, 0], [3 * k, 0], [2.3 * k, 5 * k], [-2.3 * k, 5 * k]], '#8a9aa8', 'rgba(0,0,0,0.3)');
      stroke(ctx, [[-2.8 * k, 0], [0, -2.8 * k], [2.8 * k, 0]], '#5a6a78', 0.8);
      stroke(ctx, [[-2.6 * k, 1.6 * k], [2.6 * k, 1.6 * k]], '#6a7a88', 0.7);
      ball(ctx, 0.4, 0.1, 1.9 * k, '#d8c8a0', 0);
      ctx.restore();
      if (working && tilt > 0.3) for (let i = 0; i < 4; i++) { const q = (t * 2.4 + i * 0.25) % 1; ball(ctx, x + 4.4 + q * 3, y + 3.6 + q * q * 9, 0.7, '#d8b878', 0); }
      break;
    }
    case 'medbag': {
      const open = working ? Math.sin(t * 3) * 0.5 : 0;
      poly(ctx, [[x - 4 * k, y - 0.5], [x + 4 * k, y - 0.5], [x + 4 * k, y + 5.2 * k], [x - 4 * k, y + 5.2 * k]], '#f4f4f0', 'rgba(0,0,0,0.35)');
      stroke(ctx, [[x - 2.4 * k, y - 0.5], [x - 2.4 * k, y - 2.4 * k + open], [x + 2.4 * k, y - 2.4 * k + open], [x + 2.4 * k, y - 0.5]], '#8a8a90', 0.9);
      stroke(ctx, [[x - 1.5 * k, y + 2.6 * k], [x + 1.5 * k, y + 2.6 * k]], '#e03a30', 1.5);
      stroke(ctx, [[x, y + 1.1 * k], [x, y + 4.1 * k]], '#e03a30', 1.5);
      break;
    }
    case 'hose': {
      stroke(ctx, [[x + 0.4, y], [x + 4.6 * k, y - 1.4 * k]], '#2a7a4a', 1.6);
      poly(ctx, [[x + 4 * k, y - 2.4 * k], [x + 6.4 * k, y - 1.6 * k], [x + 6.2 * k, y - 0.2 * k], [x + 4 * k, y - 0.6 * k]], '#e0a82a');
      const sprayX = x + 6.6 * k;
      const sprayY = y - 1 * k;
      if (working) for (let i = 0; i < 8; i++) {
        const q = (t * 1.8 + i / 8) % 1;
        ball(ctx, sprayX + q * 12 * k, sprayY - 2.4 * k * Math.sin(q * 3) + q * q * 8 * k, 0.8 + (1 - q) * 0.4, 'rgba(120,200,255,0.85)', 0);
      }
      stroke(ctx, [[far[0], far[1]], [far[0] - 2 * k, far[1] + 2 * k], [x, y]], '#2a7a4a', 1.5);
      break;
    }
    case 'broom': {
      const s = working || f.pose === 'walk' ? Math.sin(t * (working ? 6 : 4)) * (working ? 3.2 : 1.2) : 0;
      stroke(ctx, [[x - 0.4, y - 9 * k], [x + 1.2 + s * 0.3, y + 5.2 * k]], '#8a5a2a', 1.4);
      poly(ctx, [[x - 2.8 * k + s, y + 4.6 * k], [x + 3.4 * k + s, y + 4.6 * k], [x + 4.4 * k + s, y + 8.2 * k], [x - 3.6 * k + s, y + 8.2 * k]], '#d8b858', 'rgba(90,60,10,0.3)');
      stroke(ctx, [[x - 1.6 * k + s, y + 5 * k], [x - 2 * k + s, y + 8 * k]], '#b8983a', 0.6);
      stroke(ctx, [[x + 1.2 * k + s, y + 5 * k], [x + 1.6 * k + s, y + 8 * k]], '#b8983a', 0.6);
      if (working) for (let i = 0; i < 3; i++) { const q = (t * 2 + i / 3) % 1; ball(ctx, x - 5 + s + q * 6, y + 7 * k - q * 3, 0.7, 'rgba(160,140,100,0.6)', 0); }
      break;
    }
    case 'tray':
      oval(ctx, x, y - 0.5, 5.4 * k, 1.7 * k, '#b8c0c8', 0, 'rgba(0,0,0,0.25)');
      ball(ctx, x - 2 * k, y - 2.8 * k, 2 * k, '#e8542a', 0.25);
      poly(ctx, [[x + 0.5 * k, y - 4.4 * k], [x + 3.2 * k, y - 4.4 * k], [x + 2.8 * k, y - 1 * k], [x + 0.9 * k, y - 1 * k]], '#e8f4fc', '#4a90b8');
      break;
    case 'balloons': {
      const cols = ['#e8442a', '#3a98d8', '#f2c22a', '#4ab860'];
      cols.forEach((c, i) => {
        const sway = Math.sin(t * 2 + i) * 1.4;
        const bx = x + (i - 1.5) * 3.6 + sway;
        const by = y - 20 * k - (i % 2) * 4;
        ctx.strokeStyle = 'rgba(60,60,60,0.5)'; ctx.lineWidth = 0.45;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(bx, by + 4.4); ctx.stroke();
        oval(ctx, bx, by, 3.7, 4.6, c, 0, 'rgba(0,0,0,0.2)');
        oval(ctx, bx - 1.2, by - 1.7, 0.9, 1.4, 'rgba(255,255,255,0.5)', -0.4);
      });
      break;
    }
    case 'clipboard': clipboard(ctx, x, y, k, t, working); break;
  }
}

function hairBack(ctx: Ctx, o: Outfit, hx: number, hy: number, r: number): void {
  const c = o.hair;
  switch (o.hairStyle) {
    case 'long': blob(ctx, [[hx - r * 1.1, hy - r * 0.4], [hx - r * 1.25, hy + r * 1.9], [hx - r * 0.1, hy + r * 2.0], [hx + r * 0.3, hy + r * 0.4]], c, false); break;
    case 'braids': for (const dy of [0.7, 1.4, 2.1]) ball(ctx, hx - r * 1.0, hy + r * dy, r * 0.34, c, 0); stroke(ctx, [[hx - r * 0.8, hy + r * 0.3], [hx - r * 1.0, hy + r * 2.1]], c, r * 0.5); break;
    case 'pony': stroke(ctx, [[hx - r * 0.9, hy - r * 0.3], [hx - r * 1.8, hy + r * 0.2], [hx - r * 1.6, hy + r * 1.3]], c, r * 0.55); break;
    case 'bun': ball(ctx, hx - r * 0.5, hy - r * 1.18, r * 0.52, c, 0.08); break;
    case 'afro': ball(ctx, hx - r * 0.1, hy - r * 0.25, r * 1.42, c, 0.06); break;
    default: break;
  }
}
function hairFront(ctx: Ctx, o: Outfit, hx: number, hy: number, r: number): void {
  const c = o.hair;
  if (o.hairStyle === 'bald') {
    ctx.fillStyle = c;
    ctx.beginPath(); ctx.arc(hx - r * 0.1, hy, r * 1.01, Math.PI * 0.62, Math.PI * 1.0); ctx.lineTo(hx - r * 0.5, hy + r * 0.2); ctx.closePath(); ctx.fill();
    return;
  }
  if (o.hairStyle === 'spiky') for (let i = 0; i < 5; i++) poly(ctx, [[hx - r * 0.95 + i * r * 0.45, hy - r * 0.7], [hx - r * 0.78 + i * r * 0.45, hy - r * 1.6], [hx - r * 0.5 + i * r * 0.45, hy - r * 0.7]], c);
  ctx.fillStyle = c;
  ctx.beginPath();
  ctx.arc(hx, hy, r * 1.03, Math.PI * 0.95, Math.PI * 2.02);
  ctx.quadraticCurveTo(hx + r * 0.7, hy - r * 0.5, hx + r * 0.3, hy - r * 0.42);
  ctx.quadraticCurveTo(hx - r * 0.2, hy - r * 0.2, hx - r * 0.7, hy - r * 0.05);
  ctx.closePath();
  ctx.fill();
  if (o.hairStyle === 'curly' || o.hairStyle === 'afro') for (const [dx, dy] of [[-0.9, -0.4], [-0.5, -1.0], [0.05, -1.15], [0.6, -0.95], [1.0, -0.4]] as const) ball(ctx, hx + r * dx, hy + r * dy, r * 0.34, c, 0);
  stroke(ctx, [[hx - r * 0.3, hy - r * 0.9], [hx + r * 0.4, hy - r * 0.92]], 'rgba(255,255,255,0.18)', r * 0.2);
}
function hat(ctx: Ctx, o: Outfit, hx: number, hy: number, r: number): void {
  const c = o.hatColour ?? '#d83a30';
  switch (o.hat) {
    case 'cap': blob(ctx, [[hx - r * 1.0, hy - r * 0.3], [hx - r * 0.7, hy - r * 1.22], [hx + r * 0.5, hy - r * 1.26], [hx + r * 1.0, hy - r * 0.4]], c, false); poly(ctx, [[hx + r * 0.7, hy - r * 0.48], [hx + r * 1.9, hy - r * 0.28], [hx + r * 0.9, hy - r * 0.08]], shade(c, 0.8)); ball(ctx, hx - r * 0.1, hy - r * 1.28, r * 0.14, shade(c, 0.8), 0); break;
    case 'school': blob(ctx, [[hx - r * 1.05, hy - r * 0.3], [hx - r * 0.8, hy - r * 1.18], [hx + r * 0.8, hy - r * 1.18], [hx + r * 1.05, hy - r * 0.3]], c, false); oval(ctx, hx, hy - r * 0.42, r * 1.45, r * 0.3, shade(c, 0.85)); stroke(ctx, [[hx - r * 0.9, hy - r * 0.68], [hx + r * 0.9, hy - r * 0.68]], '#fff', r * 0.14); break;
    case 'sun': oval(ctx, hx, hy - r * 0.55, r * 1.95, r * 0.5, c, 0, 'rgba(0,0,0,0.15)'); blob(ctx, [[hx - r * 0.9, hy - r * 0.5], [hx - r * 0.6, hy - r * 1.35], [hx + r * 0.6, hy - r * 1.35], [hx + r * 0.9, hy - r * 0.5]], shade(c, 1.1), false); stroke(ctx, [[hx - r * 0.9, hy - r * 0.62], [hx + r * 0.9, hy - r * 0.62]], '#fff', r * 0.2); break;
    case 'straw': oval(ctx, hx, hy - r * 0.5, r * 1.85, r * 0.45, '#e8cc7a', 0, 'rgba(0,0,0,0.15)'); blob(ctx, [[hx - r * 0.8, hy - r * 0.5], [hx - r * 0.6, hy - r * 1.25], [hx + r * 0.6, hy - r * 1.25], [hx + r * 0.8, hy - r * 0.5]], '#f0d88a', false); stroke(ctx, [[hx - r * 0.8, hy - r * 0.68], [hx + r * 0.8, hy - r * 0.68]], c, r * 0.28); break;
    case 'beanie': blob(ctx, [[hx - r * 1.0, hy - r * 0.2], [hx - r * 0.8, hy - r * 1.25], [hx + r * 0.8, hy - r * 1.25], [hx + r * 1.0, hy - r * 0.2]], c, false); stroke(ctx, [[hx - r * 1.0, hy - r * 0.36], [hx + r * 1.0, hy - r * 0.4]], shade(c, 0.78), r * 0.34); ball(ctx, hx, hy - r * 1.32, r * 0.3, '#fff', 0); break;
    case 'keeper': oval(ctx, hx, hy - r * 0.55, r * 1.95, r * 0.5, '#b89a5a', 0, 'rgba(0,0,0,0.2)'); blob(ctx, [[hx - r * 0.9, hy - r * 0.5], [hx - r * 0.7, hy - r * 1.35], [hx + r * 0.7, hy - r * 1.35], [hx + r * 0.9, hy - r * 0.5]], '#c8aa66', false); stroke(ctx, [[hx - r * 0.9, hy - r * 0.72], [hx + r * 0.9, hy - r * 0.72]], '#5a3a1a', r * 0.28); break;
    case 'hard': blob(ctx, [[hx - r * 1.05, hy - r * 0.3], [hx - r * 0.8, hy - r * 1.4], [hx + r * 0.8, hy - r * 1.4], [hx + r * 1.05, hy - r * 0.3]], '#f2c22a', 'rgba(0,0,0,0.25)'); oval(ctx, hx + r * 0.1, hy - r * 0.35, r * 1.35, r * 0.22, '#e0aa1a'); stroke(ctx, [[hx, hy - r * 1.35], [hx, hy - r * 0.5]], '#e0aa1a', 1); break;
    case 'vet': blob(ctx, [[hx - r, hy - r * 0.3], [hx - r * 0.6, hy - r * 1.2], [hx + r * 0.6, hy - r * 1.2], [hx + r, hy - r * 0.3]], '#7ad0d0', false); break;
    case 'cleaner': blob(ctx, [[hx - r, hy - r * 0.3], [hx - r * 0.7, hy - r * 1.22], [hx + r * 0.5, hy - r * 1.27], [hx + r, hy - r * 0.4]], '#3a78d8', false); poly(ctx, [[hx + r * 0.7, hy - r * 0.48], [hx + r * 1.8, hy - r * 0.28], [hx + r * 0.9, hy - r * 0.08]], '#2a58a8'); break;
    case 'guide': oval(ctx, hx, hy - r * 0.55, r * 1.75, r * 0.4, '#c8302a', 0, 'rgba(0,0,0,0.2)'); blob(ctx, [[hx - r * 0.85, hy - r * 0.5], [hx - r * 0.7, hy - r * 1.45], [hx + r * 0.7, hy - r * 1.45], [hx + r * 0.85, hy - r * 0.5]], '#d83a30', false); stroke(ctx, [[hx - r * 0.85, hy - r * 0.78], [hx + r * 0.85, hy - r * 0.78]], '#f6e6a0', r * 0.28); break;
    case 'mascot': blob(ctx, [[hx - r * 0.9, hy - r * 0.4], [hx - r * 0.2, hy - r * 2.7], [hx + r * 0.2, hy - r * 2.7], [hx + r * 0.9, hy - r * 0.4]], c, false); stroke(ctx, [[hx - r * 0.7, hy - r * 0.9], [hx + r * 0.6, hy - r * 1.5]], '#f6f6e0', r * 0.34); stroke(ctx, [[hx - r * 0.5, hy - r * 1.6], [hx + r * 0.3, hy - r * 2.1]], '#f6f6e0', r * 0.34); ball(ctx, hx, hy - r * 2.8, r * 0.36, '#f2d22a', 0); break;
    case 'visor': poly(ctx, [[hx + r * 0.6, hy - r * 0.6], [hx + r * 1.8, hy - r * 0.35], [hx + r * 0.7, hy - r * 0.2]], c); stroke(ctx, [[hx - r, hy - r * 0.6], [hx + r * 0.9, hy - r * 0.6]], c, r * 0.32); break;
    default: break;
  }
}

// ----- the public drawing -----

/** How tall a person is on the screen (to put a bubble above the head). */
export function personHeight(look: Pick<VisitorLook, 'child' | 'hat' | 'elder' | 'hairStyle'>): number {
  const base = look.child ? 31 : look.elder ? 41 : 44;
  const extra = look.hat === 'sun' || look.hat === 'straw' ? 2 : look.hairStyle === 'afro' || look.hairStyle === 'bun' ? 2 : 0;
  return base + extra;
}

export function drawVisitor(ctx: Ctx, look: VisitorLook, frame: PersonFrame, x: number, y: number, scale = 1, flip = false): void {
  const o: Outfit = { ...look, child: !!look.child, shoes: look.shoes ?? '#3a2a22' };
  if (look.child && look.hat === 'sun') o.hat = 'cap';
  placed(ctx, x, y, scale, flip, () => drawPerson(ctx, o, frame));
  if (frame.bubble) drawBubble(ctx, frame.bubble, x, y - (personHeight(look) + 5) * scale, scale, frame.t, frame.bubbleA ?? 1);
}

const STAFF: Record<StaffRole, Outfit> = {
  keeper: { skin: '#e0a878', hair: '#3a2416', hairStyle: 'short', top: '#a8b86a', bottom: '#5a6a3a', shoes: '#4a3a22', child: false, hat: 'keeper', collar: '#8a9a52', prop: 'bucket', boots: true, badge: true },
  vet: { skin: '#f1c8a0', hair: '#8a5a2a', hairStyle: 'pony', top: '#4ab8b8', bottom: '#4ab8b8', shoes: '#f4f4f0', child: false, hat: 'none', coat: '#fafafa', sleeves: '#fafafa', prop: 'medbag', glasses: true, badge: true },
  maintenance: { skin: '#c98a5a', hair: '#1e1612', hairStyle: 'short', top: '#f08a2a', bottom: '#3a58a0', shoes: '#4a3a2a', child: false, hat: 'hard', vest: '#f4a020', sleeves: '#e8e4d8', prop: 'hose', boots: true },
  cleaner: { skin: '#a86a42', hair: '#1e1612', hairStyle: 'curly', top: '#3a78d8', bottom: '#2a4a8a', shoes: '#2a2a30', child: false, hat: 'cleaner', prop: 'broom', collar: '#f4f4f0' },
  guide: { skin: '#f8d9bd', hair: '#b8442a', hairStyle: 'long', top: '#d83a30', bottom: '#2a2a38', shoes: '#2a2a30', child: false, hat: 'guide', prop: 'clipboard', collar: '#f6e6a0', badge: true },
  shop: { skin: '#f1c8a0', hair: '#c8923a', hairStyle: 'bun', top: '#f4f4f0', bottom: '#3a3a44', shoes: '#3a2a22', child: false, hat: 'visor', hatColour: '#3aa860', apron: '#3aa860', stripe: '#d8d8d0', prop: 'tray' },
  entertainer: { skin: '#e0a878', hair: '#e8542a', hairStyle: 'afro', top: '#9a4ac8', bottom: '#f2b82a', shoes: '#e03a30', child: false, hat: 'mascot', hatColour: '#3a98d8', stripe: '#f2d22a', prop: 'balloons' },
};

/** The staff's uniform in the zoo's colour: the shirt, the collar and the hat (the props still say who is who). */
function uniform(o: Outfit, colour: string): Outfit {
  const hat = o.hat === 'visor' || o.hat === 'mascot' || o.hat === 'vet' ? o.hat : o.hat && o.hat !== 'none' ? 'cap' : o.hat;
  return { ...o, top: colour, collar: o.collar ? colour : o.collar, hat, hatColour: colour, apron: o.apron ? colour : o.apron, vest: o.vest ? colour : o.vest };
}

export function drawStaff(ctx: Ctx, role: StaffRole, frame: PersonFrame, x: number, y: number, scale = 1, flip = false, tint?: string): void {
  const base = STAFF[role] ?? STAFF.keeper;
  const o = tint ? uniform(base, tint) : base;
  const f: PersonFrame = frame.pose === 'eat' || frame.pose === 'sit' || frame.pose === 'drink' ? { ...frame, pose: 'stand' } : frame;
  placed(ctx, x, y, scale, flip, () => drawPerson(ctx, o, { ...f, face: f.face ?? (f.pose === 'work' ? 'neutral' : 'happy') }));
  if (frame.bubble) drawBubble(ctx, frame.bubble, x, y - (role === 'entertainer' ? 60 : 47) * scale, scale, frame.t, frame.bubbleA ?? 1);
}
