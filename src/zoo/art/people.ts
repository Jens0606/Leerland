// Visitors and staff of the zoo: small people drawn standing at a point of the
// ground, in many skin tones, clothes and hair; they walk, sit, eat and look
// at the animals. Thought bubbles show what a visitor wants.
import { type Ctx, ball, blob, oval, placed, poly, shade, stroke } from './kit';

export type HairStyle = 'short' | 'long' | 'bun' | 'curly' | 'bald' | 'pony' | 'braids' | 'afro' | 'spiky';
export type HatKind = 'none' | 'cap' | 'sun' | 'beanie' | 'straw';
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
  glasses?: boolean;
  bag?: string;
  /** shorts (bare knees) */
  shorts?: boolean;
}
export type PersonPose = 'stand' | 'walk' | 'sit' | 'eat' | 'look' | 'cheer';
export interface PersonFrame {
  pose: PersonPose;
  /** seconds, for the swing of legs and arms */
  t: number;
  /** a thought bubble above the head */
  bubble?: BubbleIcon;
}
export type BubbleIcon = 'hungry' | 'thirsty' | 'toilet' | 'tired' | 'happy' | 'love' | 'sad' | 'angry' | 'money' | 'litter' | 'camera' | 'sick' | 'star';
export const BUBBLE_ICONS: BubbleIcon[] = ['hungry', 'thirsty', 'toilet', 'tired', 'happy', 'love', 'sad', 'angry', 'money', 'litter', 'camera', 'sick', 'star'];

export type StaffRole = 'keeper' | 'vet' | 'maintenance' | 'cleaner' | 'guide' | 'shop' | 'entertainer';
export const STAFF_ROLES: StaffRole[] = ['keeper', 'vet', 'maintenance', 'cleaner', 'guide', 'shop', 'entertainer'];

export const SKIN_TONES = ['#f8d9bd', '#f1c8a0', '#e0a878', '#c98a5a', '#a86a42', '#7a4a2c', '#5a341e'];
export const HAIR_COLOURS = ['#1e1612', '#3a2416', '#5a3a1e', '#8a5a2a', '#c8923a', '#e8c86a', '#b8442a', '#8a8a90', '#e8e8ea'];
const TOPS = ['#e0443a', '#3a78d8', '#3aa860', '#f2b82a', '#9a4ac8', '#f08a2a', '#2ab8b8', '#e86a9a', '#f4f4f0', '#4a4a58'];
const BOTTOMS = ['#2a3a6a', '#3a3a44', '#5a4a38', '#4a6a8a', '#6a3a4a', '#2a5a3a'];

/** A visitor look built from a number, so every visitor id gives the same person. */
export function visitorLook(n: number): VisitorLook {
  const r = (k: number, m: number) => {
    let h = Math.imul(n * 2654435761 + k * 40503, 2246822519);
    h ^= h >>> 15;
    return Math.abs(h) % m;
  };
  const child = r(1, 100) < 32;
  const girl = r(2, 2) === 0;
  const styles: HairStyle[] = girl ? ['long', 'bun', 'pony', 'braids', 'curly', 'short', 'afro'] : ['short', 'bald', 'curly', 'spiky', 'short', 'afro'];
  const hats: HatKind[] = ['none', 'none', 'none', 'cap', 'sun', 'beanie', 'straw'];
  return {
    skin: SKIN_TONES[r(3, SKIN_TONES.length)],
    hair: HAIR_COLOURS[r(4, HAIR_COLOURS.length)],
    hairStyle: styles[r(5, styles.length)],
    top: TOPS[r(6, TOPS.length)],
    bottom: BOTTOMS[r(7, BOTTOMS.length)],
    dress: girl && r(8, 3) === 0,
    child,
    hat: hats[r(9, hats.length)],
    hatColour: TOPS[r(10, TOPS.length)],
    glasses: r(11, 7) === 0,
    bag: r(12, 4) === 0 ? TOPS[r(13, TOPS.length)] : undefined,
    shorts: r(14, 3) === 0,
  };
}

interface Outfit {
  skin: string;
  hair: string;
  hairStyle: HairStyle;
  top: string;
  bottom: string;
  shoes: string;
  child: boolean;
  dress?: boolean;
  shorts?: boolean;
  hat?: HatKind | 'keeper' | 'hard' | 'vet' | 'cleaner' | 'guide' | 'mascot' | 'visor';
  hatColour?: string;
  glasses?: boolean;
  bag?: string;
  sleeves?: string; // different sleeve colour (long sleeves / coat)
  coat?: string; // a long open coat (vet)
  apron?: string;
  vest?: string;
  stripe?: string;
  prop?: 'bucket' | 'bag' | 'wrench' | 'broom' | 'flag' | 'tray' | 'ball' | 'stetho' | 'clipboard' | 'icecream' | 'camera';
  collar?: string;
}

function limbCol(c: string): string {
  return shade(c, 0.82);
}

function drawPerson(ctx: Ctx, o: Outfit, f: PersonFrame): void {
  const k = o.child ? 0.74 : 1;
  const walking = f.pose === 'walk';
  const sit = f.pose === 'sit' || f.pose === 'eat' && false;
  const t = f.t;
  const swing = walking ? Math.sin(t * 8) : 0;
  const bob = walking ? Math.abs(Math.cos(t * 8)) * 1.1 * k : Math.sin(t * 1.8) * 0.25 * k;
  const legL = 9 * k;
  const bodyH = 10.5 * k;
  const bodyW = 8.2 * k;
  const headR = (o.child ? 4.6 : 4.1);
  // shadow
  ctx.fillStyle = 'rgba(20,30,10,0.24)';
  ctx.beginPath();
  ctx.ellipse(0, 0, 7 * k, 2.8 * k, 0, 0, Math.PI * 2);
  ctx.fill();
  const hipY = -legL - (sit ? -legL * 0.35 : 0) - bob;
  const shoulderY = hipY - bodyH;
  // legs
  const leg = (dx: number, ph: number, far: boolean) => {
    const sw = walking ? Math.sin(t * 8 + ph) : 0;
    const lift = walking ? Math.max(0, Math.cos(t * 8 + ph)) * 2.2 * k : 0;
    const col = far ? shade(o.bottom, 0.75) : o.bottom;
    if (sit) {
      stroke(ctx, [[dx, hipY], [dx + 6 * k, hipY], [dx + 6.5 * k, -1]], col, 3.4 * k);
      oval(ctx, dx + 7.6 * k, -1.2, 2.6 * k, 1.5 * k, o.shoes);
      return;
    }
    const fx = dx + sw * 2.6 * k;
    const bare = o.dress || o.shorts;
    if (bare) {
      stroke(ctx, [[dx, hipY], [fx, hipY + legL * 0.45 - lift]], col, 3.6 * k);
      stroke(ctx, [[fx, hipY + legL * 0.4 - lift], [fx, -1 - lift]], far ? shade(o.skin, 0.8) : o.skin, 2.6 * k);
    } else stroke(ctx, [[dx, hipY], [fx, -1 - lift]], col, 3.4 * k);
    oval(ctx, fx + 1 * k, -0.8 - lift, 2.8 * k, 1.5 * k, o.shoes);
  };
  leg(-1.9 * k, Math.PI, true);
  // far arm
  const armSw = walking ? swing : 0;
  const sleeve = o.sleeves ?? o.top;
  const arm = (dx: number, far: boolean) => {
    const sgn = far ? -1 : 1;
    const a = armSw * sgn;
    let hand: [number, number] = [dx + a * 2.4 * k, shoulderY + 7.6 * k];
    if (f.pose === 'eat' && !far) hand = [dx + 3.6 * k, shoulderY - 2.2 * k + Math.sin(t * 5) * 0.8];
    if (f.pose === 'cheer') hand = [dx + (far ? -3.5 : 3.5) * k, shoulderY - 5 * k - Math.abs(Math.sin(t * 6)) * 2];
    if (f.pose === 'look' && !far) hand = [dx + 4.2 * k, shoulderY - 1.5 * k];
    if (sit && far) hand = [dx + 2.5 * k, shoulderY + 7 * k];
    const long = o.sleeves !== undefined || o.coat !== undefined;
    stroke(ctx, [[dx, shoulderY + 1.5 * k], [hand[0], hand[1]]], far ? limbCol(sleeve) : sleeve, 2.8 * k);
    if (!long && !(o.child && false)) {
      // bare forearm
      const m: [number, number] = [(dx + hand[0]) / 2, (shoulderY + 1.5 * k + hand[1]) / 2];
      stroke(ctx, [m, hand], far ? shade(o.skin, 0.85) : o.skin, 2.4 * k);
    }
    ball(ctx, hand[0], hand[1], 1.7 * k, far ? shade(o.skin, 0.85) : o.skin, 0);
    return hand;
  };
  arm(-bodyW / 2 - 0.2, true);
  // torso
  const topC = o.top;
  if (o.dress) {
    poly(ctx, [[-bodyW / 2, shoulderY], [bodyW / 2, shoulderY], [bodyW * 0.95, hipY + 4 * k], [-bodyW * 0.95, hipY + 4 * k]], topC);
    poly(ctx, [[0, shoulderY], [bodyW / 2, shoulderY], [bodyW * 0.95, hipY + 4 * k], [0, hipY + 4 * k]], shade(topC, 0.9));
  } else {
    blob(ctx, [[-bodyW / 2, shoulderY + 1], [0, shoulderY - 0.5], [bodyW / 2, shoulderY + 1], [bodyW / 2 + 0.4, hipY - 2], [bodyW / 2 - 0.5, hipY + 1], [-bodyW / 2 + 0.5, hipY + 1], [-bodyW / 2 - 0.4, hipY - 2]], topC, false);
    poly(ctx, [[0, shoulderY], [bodyW / 2, shoulderY + 1], [bodyW / 2, hipY], [0, hipY]], 'rgba(0,0,0,0.08)');
    if (o.stripe) for (let y = shoulderY + 2.5 * k; y < hipY - 1; y += 3.4 * k) stroke(ctx, [[-bodyW / 2 + 0.4, y], [bodyW / 2 - 0.4, y]], o.stripe, 1.2 * k);
  }
  if (o.vest) { poly(ctx, [[-bodyW / 2, shoulderY + 0.5], [-bodyW * 0.18, shoulderY], [-bodyW * 0.1, hipY], [-bodyW / 2, hipY]], o.vest); poly(ctx, [[bodyW / 2, shoulderY + 0.5], [bodyW * 0.18, shoulderY], [bodyW * 0.1, hipY], [bodyW / 2, hipY]], o.vest); stroke(ctx, [[-bodyW / 2, hipY - 3 * k], [bodyW / 2, hipY - 3 * k]], '#f6f6e0', 1.1); }
  if (o.apron) { poly(ctx, [[-bodyW * 0.38, shoulderY + 2.5 * k], [bodyW * 0.38, shoulderY + 2.5 * k], [bodyW * 0.5, hipY + 3 * k], [-bodyW * 0.5, hipY + 3 * k]], o.apron); }
  if (o.coat) { poly(ctx, [[-bodyW / 2 - 0.5, shoulderY + 0.5], [-bodyW * 0.12, shoulderY], [-bodyW * 0.1, hipY + 5 * k], [-bodyW / 2 - 1, hipY + 5 * k]], o.coat); poly(ctx, [[bodyW / 2 + 0.5, shoulderY + 0.5], [bodyW * 0.12, shoulderY], [bodyW * 0.1, hipY + 5 * k], [bodyW / 2 + 1, hipY + 5 * k]], shade(o.coat, 0.92)); }
  if (o.collar) poly(ctx, [[-2.4 * k, shoulderY - 0.5], [2.4 * k, shoulderY - 0.5], [0, shoulderY + 2.6 * k]], o.collar);
  if (o.bag) { stroke(ctx, [[-bodyW / 2, shoulderY + 1], [bodyW / 2 + 1, hipY + 1]], shade(o.bag, 0.85), 1.1); oval(ctx, bodyW / 2 + 1, hipY + 1.5, 2.6 * k, 2.2 * k, o.bag, 0, 'rgba(0,0,0,0.25)'); }
  if (sit) oval(ctx, 0, hipY + 0.5, bodyW * 0.55, 1.6, o.bottom);
  else if (!o.dress) poly(ctx, [[-bodyW / 2 + 0.3, hipY - 1], [bodyW / 2 - 0.3, hipY - 1], [bodyW / 2 - 0.5, hipY + 2 * k], [-bodyW / 2 + 0.5, hipY + 2 * k]], o.bottom);
  leg(1.9 * k, 0, false);
  // near arm over body
  const hand = arm(bodyW / 2 + 0.2, false);
  // head
  const hx = 0.5;
  const hy = shoulderY - headR - 0.6 * k + (f.pose === 'look' ? -0.5 : 0);
  stroke(ctx, [[0, shoulderY + 0.5], [0, hy + headR * 0.7]], shade(o.skin, 0.9), 2.4 * k);
  hairBack(ctx, o, hx, hy, headR);
  ball(ctx, hx, hy, headR, o.skin, 0.1);
  // ears
  ball(ctx, hx - headR * 0.95, hy + 0.2, 1, shade(o.skin, 0.92), 0);
  // face: eyes toward the facing side (right)
  const blink = (t * 0.7 + 0.3) % 3 > 2.9;
  if (!blink) { ball(ctx, hx + headR * 0.35, hy - 0.3, 0.75, '#2a1a10', 0); ball(ctx, hx + headR * 0.85, hy - 0.3, 0.7, '#2a1a10', 0); }
  else { stroke(ctx, [[hx + headR * 0.2, hy - 0.2], [hx + headR * 0.5, hy - 0.2]], '#2a1a10', 0.6); }
  if (o.glasses) { ctx.strokeStyle = '#2a2a30'; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.arc(hx + headR * 0.35, hy - 0.3, 1.5, 0, 6.3); ctx.arc(hx + headR * 0.85, hy - 0.3, 1.4, 0, 6.3); ctx.stroke(); }
  const happy = f.pose === 'cheer' || f.pose === 'eat';
  stroke(ctx, [[hx + headR * 0.3, hy + headR * 0.45], [hx + headR * 0.6, hy + headR * (happy ? 0.62 : 0.5)], [hx + headR * 0.85, hy + headR * 0.42]], '#a0503c', 0.7);
  ball(ctx, hx + headR * 0.9, hy + headR * 0.1, 0.6, shade(o.skin, 0.9), 0);
  if (f.pose === 'eat') ball(ctx, hand[0] + 0.5, hand[1] - 1.2, 2, '#f2a32a', 0.2);
  hairFront(ctx, o, hx, hy, headR);
  hat(ctx, o, hx, hy, headR);
  // props
  if (o.prop) prop(ctx, o.prop, hand, k, f);
}

function hairBack(ctx: Ctx, o: Outfit, hx: number, hy: number, r: number): void {
  const c = o.hair;
  switch (o.hairStyle) {
    case 'long': blob(ctx, [[hx - r * 1.1, hy - r * 0.2], [hx - r * 1.15, hy + r * 1.7], [hx - r * 0.2, hy + r * 1.8], [hx + r * 0.3, hy + r * 0.5]], c, false); break;
    case 'braids': for (const dy of [0.7, 1.3, 1.9]) ball(ctx, hx - r * 1.0, hy + r * dy, r * 0.32, c, 0); break;
    case 'pony': stroke(ctx, [[hx - r * 0.9, hy - r * 0.2], [hx - r * 1.7, hy + r * 0.1], [hx - r * 1.5, hy + r * 1.1]], c, r * 0.5); break;
    case 'bun': ball(ctx, hx - r * 0.55, hy - r * 1.15, r * 0.5, c, 0.05); break;
    case 'afro': ball(ctx, hx - r * 0.2, hy - r * 0.2, r * 1.45, c, 0.05); break;
    default: break;
  }
}
function hairFront(ctx: Ctx, o: Outfit, hx: number, hy: number, r: number): void {
  const c = o.hair;
  if (o.hairStyle === 'bald') return;
  if (o.hairStyle === 'spiky') {
    for (let i = 0; i < 5; i++) poly(ctx, [[hx - r + i * r * 0.45, hy - r * 0.7], [hx - r * 0.85 + i * r * 0.45, hy - r * 1.5], [hx - r * 0.55 + i * r * 0.45, hy - r * 0.7]], c);
  }
  ctx.fillStyle = c;
  ctx.beginPath();
  ctx.arc(hx, hy, r * 1.02, Math.PI * (o.hairStyle === 'curly' ? 0.92 : 1.0), Math.PI * (o.hairStyle === 'long' || o.hairStyle === 'braids' ? 2.05 : 1.98));
  ctx.lineTo(hx + r * 0.7, hy - r * 0.5);
  ctx.quadraticCurveTo(hx, hy - r * 0.2, hx - r * 0.9, hy - r * 0.1);
  ctx.closePath();
  ctx.fill();
  if (o.hairStyle === 'curly') for (const [dx, dy] of [[-0.8, -0.5], [-0.4, -1.0], [0.1, -1.1], [0.6, -0.9], [0.95, -0.4]] as const) ball(ctx, hx + r * dx, hy + r * dy, r * 0.32, c, 0);
}
function hat(ctx: Ctx, o: Outfit, hx: number, hy: number, r: number): void {
  const c = o.hatColour ?? '#d83a30';
  switch (o.hat) {
    case 'cap': blob(ctx, [[hx - r * 1.0, hy - r * 0.3], [hx - r * 0.7, hy - r * 1.2], [hx + r * 0.5, hy - r * 1.25], [hx + r * 1.0, hy - r * 0.4]], c, false); poly(ctx, [[hx + r * 0.7, hy - r * 0.45], [hx + r * 1.9, hy - r * 0.25], [hx + r * 0.9, hy - r * 0.05]], shade(c, 0.8)); break;
    case 'sun': oval(ctx, hx, hy - r * 0.55, r * 1.9, r * 0.5, c); blob(ctx, [[hx - r * 0.9, hy - r * 0.5], [hx - r * 0.6, hy - r * 1.3], [hx + r * 0.6, hy - r * 1.3], [hx + r * 0.9, hy - r * 0.5]], shade(c, 1.1), false); stroke(ctx, [[hx - r * 0.9, hy - r * 0.6], [hx + r * 0.9, hy - r * 0.6]], '#fff', 1); break;
    case 'straw': oval(ctx, hx, hy - r * 0.5, r * 1.8, r * 0.45, '#e8cc7a'); blob(ctx, [[hx - r * 0.8, hy - r * 0.5], [hx - r * 0.6, hy - r * 1.2], [hx + r * 0.6, hy - r * 1.2], [hx + r * 0.8, hy - r * 0.5]], '#f0d88a', false); stroke(ctx, [[hx - r * 0.8, hy - r * 0.65], [hx + r * 0.8, hy - r * 0.65]], c, 1.4); break;
    case 'beanie': blob(ctx, [[hx - r * 1.0, hy - r * 0.2], [hx - r * 0.8, hy - r * 1.2], [hx + r * 0.8, hy - r * 1.2], [hx + r * 1.0, hy - r * 0.2]], c, false); stroke(ctx, [[hx - r * 1.0, hy - r * 0.35], [hx + r * 1.0, hy - r * 0.35]], shade(c, 0.8), 1.6); ball(ctx, hx, hy - r * 1.3, r * 0.3, '#fff', 0); break;
    case 'keeper': oval(ctx, hx, hy - r * 0.55, r * 1.9, r * 0.5, '#b89a5a'); blob(ctx, [[hx - r * 0.9, hy - r * 0.5], [hx - r * 0.7, hy - r * 1.3], [hx + r * 0.7, hy - r * 1.3], [hx + r * 0.9, hy - r * 0.5]], '#c8aa66', false); stroke(ctx, [[hx - r * 0.9, hy - r * 0.7], [hx + r * 0.9, hy - r * 0.7]], '#5a3a1a', 1.4); break;
    case 'hard': blob(ctx, [[hx - r * 1.05, hy - r * 0.3], [hx - r * 0.8, hy - r * 1.35], [hx + r * 0.8, hy - r * 1.35], [hx + r * 1.05, hy - r * 0.3]], '#f2c22a', 'rgba(0,0,0,0.25)'); oval(ctx, hx + r * 0.1, hy - r * 0.35, r * 1.3, r * 0.2, '#e0aa1a'); stroke(ctx, [[hx, hy - r * 1.3], [hx, hy - r * 0.5]], '#e0aa1a', 1); break;
    case 'vet': blob(ctx, [[hx - r, hy - r * 0.3], [hx - r * 0.6, hy - r * 1.2], [hx + r * 0.6, hy - r * 1.2], [hx + r, hy - r * 0.3]], '#7ad0d0', false); break;
    case 'cleaner': blob(ctx, [[hx - r, hy - r * 0.3], [hx - r * 0.7, hy - r * 1.2], [hx + r * 0.5, hy - r * 1.25], [hx + r, hy - r * 0.4]], '#3a78d8', false); poly(ctx, [[hx + r * 0.7, hy - r * 0.45], [hx + r * 1.8, hy - r * 0.25], [hx + r * 0.9, hy - r * 0.05]], '#2a58a8'); break;
    case 'guide': oval(ctx, hx, hy - r * 0.55, r * 1.7, r * 0.4, '#c8302a'); blob(ctx, [[hx - r * 0.85, hy - r * 0.5], [hx - r * 0.7, hy - r * 1.4], [hx + r * 0.7, hy - r * 1.4], [hx + r * 0.85, hy - r * 0.5]], '#d83a30', false); stroke(ctx, [[hx - r * 0.85, hy - r * 0.75], [hx + r * 0.85, hy - r * 0.75]], '#f6e6a0', 1.4); break;
    case 'mascot': blob(ctx, [[hx - r * 0.9, hy - r * 0.4], [hx - r * 0.2, hy - r * 2.6], [hx + r * 0.2, hy - r * 2.6], [hx + r * 0.9, hy - r * 0.4]], c, false); stroke(ctx, [[hx - r * 0.7, hy - r * 0.9], [hx + r * 0.6, hy - r * 1.5]], '#f6f6e0', 1.6); stroke(ctx, [[hx - r * 0.5, hy - r * 1.6], [hx + r * 0.3, hy - r * 2.1]], '#f6f6e0', 1.6); ball(ctx, hx, hy - r * 2.7, r * 0.35, '#f2d22a', 0); ball(ctx, hx + r * 0.6, hy + r * 0.25, r * 0.38, '#e0302a', 0); break;
    case 'visor': poly(ctx, [[hx + r * 0.6, hy - r * 0.6], [hx + r * 1.8, hy - r * 0.35], [hx + r * 0.7, hy - r * 0.2]], c); stroke(ctx, [[hx - r, hy - r * 0.6], [hx + r * 0.9, hy - r * 0.6]], c, 1.6); break;
    default: break;
  }
}

function prop(ctx: Ctx, p: NonNullable<Outfit['prop']>, hand: [number, number], k: number, f: PersonFrame): void {
  const [x, y] = hand;
  switch (p) {
    case 'bucket': poly(ctx, [[x - 2.6 * k, y], [x + 2.6 * k, y], [x + 2 * k, y + 4.4 * k], [x - 2 * k, y + 4.4 * k]], '#8a9aa8', 'rgba(0,0,0,0.3)'); stroke(ctx, [[x - 2.4 * k, y], [x, y - 2.4 * k], [x + 2.4 * k, y]], '#5a6a78', 0.8); ball(ctx, x, y + 0.4, 1.6 * k, '#e24a3a', 0); break;
    case 'bag': poly(ctx, [[x - 3.5 * k, y - 0.5], [x + 3.5 * k, y - 0.5], [x + 3.5 * k, y + 4.5 * k], [x - 3.5 * k, y + 4.5 * k]], '#3a2a1e', 'rgba(0,0,0,0.3)'); oval(ctx, x, y + 2.4 * k, 1.5 * k, 1.5 * k, '#fff'); stroke(ctx, [[x - 0.8, y + 2.4 * k], [x + 0.8, y + 2.4 * k]], '#d83a30', 0.7); stroke(ctx, [[x, y + 1.6 * k], [x, y + 3.2 * k]], '#d83a30', 0.7); break;
    case 'wrench': stroke(ctx, [[x, y + 2], [x + 2.5, y - 7 * k]], '#6a7a88', 1.6); ball(ctx, x + 2.7, y - 7.6 * k, 1.9 * k, '#8a9aa8', 0); ball(ctx, x + 2.7, y - 8.4 * k, 0.9 * k, '#e8f4f8', 0); break;
    case 'broom': { const s = Math.sin(f.t * 5) * (f.pose === 'walk' ? 1 : 2); stroke(ctx, [[x, y - 8 * k], [x + 1 + s * 0.3, y + 5 * k]], '#8a5a2a', 1.4); poly(ctx, [[x - 2.8 * k + s, y + 4 * k], [x + 3.2 * k + s, y + 4 * k], [x + 4 * k + s, y + 7.5 * k], [x - 3.4 * k + s, y + 7.5 * k]], '#d8b858'); break; }
    case 'flag': stroke(ctx, [[x, y + 2], [x + 1, y - 16 * k]], '#6a4a2a', 1.2); poly(ctx, [[x + 1, y - 16 * k], [x + 9 * k, y - 13.5 * k], [x + 1, y - 11 * k]], '#e03a30'); ball(ctx, x + 4.5 * k, y - 13.5 * k, 1.1, '#f6e6a0', 0); break;
    case 'tray': oval(ctx, x, y - 0.5, 5 * k, 1.6 * k, '#b8c0c8'); ball(ctx, x - 2 * k, y - 2.6 * k, 1.8 * k, '#e8542a', 0.2); ball(ctx, x + 1.5 * k, y - 2.4 * k, 1.6 * k, '#f2c22a', 0.2); break;
    case 'ball': ball(ctx, x + 1, y - 4 * k - Math.abs(Math.sin(f.t * 5)) * 4, 2.4 * k, '#e24a3a', 0.2); ball(ctx, x - 3, y - 6 * k - Math.abs(Math.cos(f.t * 5)) * 5, 2.2 * k, '#3a78d8', 0.2); break;
    case 'stetho': stroke(ctx, [[x - 4 * k, y - 8 * k], [x - 5 * k, y - 4 * k], [x - 2 * k, y - 3 * k]], '#3a3a44', 0.9); ball(ctx, x - 2 * k, y - 3 * k, 1.1, '#8a9aa8', 0); break;
    case 'clipboard': poly(ctx, [[x - 2.2 * k, y - 4 * k], [x + 2.6 * k, y - 4.6 * k], [x + 2.8 * k, y + 1.4 * k], [x - 2 * k, y + 2 * k]], '#c8a060', 'rgba(0,0,0,0.3)'); poly(ctx, [[x - 1.5 * k, y - 3 * k], [x + 2 * k, y - 3.5 * k], [x + 2.1 * k, y + 0.8 * k], [x - 1.4 * k, y + 1.2 * k]], '#fff'); break;
    case 'icecream': poly(ctx, [[x - 1.3 * k, y - 3 * k], [x + 1.3 * k, y - 3 * k], [x, y + 1 * k]], '#e8b060'); ball(ctx, x, y - 4.2 * k, 2 * k, '#f8a8c8', 0.25); ball(ctx, x, y - 6.2 * k, 1.5 * k, '#fff6d8', 0.25); break;
    case 'camera': poly(ctx, [[x - 2.4 * k, y - 2.6 * k], [x + 2.4 * k, y - 2.6 * k], [x + 2.4 * k, y + 0.8 * k], [x - 2.4 * k, y + 0.8 * k]], '#3a3a44'); ball(ctx, x, y - 0.8 * k, 1.2 * k, '#9ac8e8', 0.2); break;
  }
}

// ----- thought bubbles -----

/** A thought bubble with a little picture in it, centred above (x, y). */
export function drawBubble(ctx: Ctx, icon: BubbleIcon, x: number, y: number, scale = 1, t = 0): void {
  placed(ctx, x, y, scale, false, () => {
    const bob = Math.sin(t * 3) * 1.2;
    ctx.translate(0, bob);
    ball(ctx, 0, 2, 1.1, '#ffffff', 0);
    ball(ctx, -1.6, -2.4, 1.7, '#ffffff', 0);
    blob(ctx, [[-8, -14], [0, -17], [8, -14], [9, -8], [0, -5], [-9, -8]], '#ffffff', 'rgba(60,60,60,0.55)');
    const ix = 0;
    const iy = -11;
    switch (icon) {
      case 'hungry': oval(ctx, ix, iy + 1.5, 4.8, 1.6, '#e8b060'); oval(ctx, ix, iy - 0.5, 4.6, 1.6, '#6aa840'); oval(ctx, ix, iy - 1.8, 4.2, 1.3, '#a8502a'); oval(ctx, ix, iy - 3.4, 4.8, 1.8, '#e8b060'); break;
      case 'thirsty': poly(ctx, [[ix - 3, iy - 4], [ix + 3, iy - 4], [ix + 2.2, iy + 4], [ix - 2.2, iy + 4]], '#bfe4f6', '#5aa0c8'); poly(ctx, [[ix - 2.7, iy - 1], [ix + 2.7, iy - 1], [ix + 2.2, iy + 3.5], [ix - 2.2, iy + 3.5]], '#4aa8e8'); break;
      case 'toilet': ball(ctx, ix - 3, iy - 2.6, 1.3, '#3a78d8', 0); poly(ctx, [[ix - 5, iy - 1], [ix - 1, iy - 1], [ix - 1.8, iy + 3.5], [ix - 4.2, iy + 3.5]], '#3a78d8'); ball(ctx, ix + 3, iy - 2.6, 1.3, '#e8549a', 0); poly(ctx, [[ix + 3, iy - 1], [ix + 5.4, iy + 3.5], [ix + 0.6, iy + 3.5]], '#e8549a'); break;
      case 'tired': stroke(ctx, [[ix - 3.5, iy - 3], [ix + 0.5, iy - 3], [ix - 3.5, iy + 1], [ix + 0.5, iy + 1]], '#5a6ad8', 1.4); stroke(ctx, [[ix + 1.5, iy + 0], [ix + 4.5, iy + 0], [ix + 1.5, iy + 3.4], [ix + 4.5, iy + 3.4]], '#5a6ad8', 1.1); break;
      case 'happy': ball(ctx, ix, iy, 4.6, '#f6d23a', 0.2); ball(ctx, ix - 1.6, iy - 1, 0.7, '#3a2a10', 0); ball(ctx, ix + 1.6, iy - 1, 0.7, '#3a2a10', 0); stroke(ctx, [[ix - 2.4, iy + 1], [ix, iy + 3], [ix + 2.4, iy + 1]], '#3a2a10', 0.9); break;
      case 'sad': ball(ctx, ix, iy, 4.6, '#f6d23a', 0.2); ball(ctx, ix - 1.6, iy - 1, 0.7, '#3a2a10', 0); ball(ctx, ix + 1.6, iy - 1, 0.7, '#3a2a10', 0); stroke(ctx, [[ix - 2.2, iy + 3], [ix, iy + 1.4], [ix + 2.2, iy + 3]], '#3a2a10', 0.9); ball(ctx, ix + 3, iy + 1, 0.9, '#5ab0f0', 0); break;
      case 'angry': ball(ctx, ix, iy, 4.6, '#e8503a', 0.15); stroke(ctx, [[ix - 3, iy - 3], [ix - 0.6, iy - 1.4]], '#2a1008', 1); stroke(ctx, [[ix + 3, iy - 3], [ix + 0.6, iy - 1.4]], '#2a1008', 1); stroke(ctx, [[ix - 2, iy + 2.6], [ix + 2, iy + 2.6]], '#2a1008', 1); break;
      case 'love': { const hr = (cx: number, cy: number, s: number) => { ctx.fillStyle = '#e8445a'; ctx.beginPath(); ctx.moveTo(cx, cy + s * 1.1); ctx.bezierCurveTo(cx - s * 1.9, cy - s * 0.2, cx - s * 0.7, cy - s * 1.4, cx, cy - s * 0.5); ctx.bezierCurveTo(cx + s * 0.7, cy - s * 1.4, cx + s * 1.9, cy - s * 0.2, cx, cy + s * 1.1); ctx.fill(); }; hr(ix, iy + 0.5, 3.2); break; }
      case 'money': ball(ctx, ix, iy, 4.6, '#f2c22a', 0.25); stroke(ctx, [[ix + 1.6, iy - 2.2], [ix - 1.6, iy - 1.6], [ix + 1.6, iy + 1.6], [ix - 1.6, iy + 2.2]], '#8a5a0a', 1.1); stroke(ctx, [[ix, iy - 3.4], [ix, iy + 3.4]], '#8a5a0a', 0.8); break;
      case 'litter': poly(ctx, [[ix - 3, iy - 2], [ix + 3, iy - 2], [ix + 2.2, iy + 4], [ix - 2.2, iy + 4]], '#8a9aa8'); oval(ctx, ix, iy - 2.4, 3.6, 1.2, '#6a7a88'); stroke(ctx, [[ix - 1, iy], [ix - 1, iy + 3]], '#5a6a78', 0.6); stroke(ctx, [[ix + 1, iy], [ix + 1, iy + 3]], '#5a6a78', 0.6); break;
      case 'camera': poly(ctx, [[ix - 4.4, iy - 2.6], [ix + 4.4, iy - 2.6], [ix + 4.4, iy + 3.4], [ix - 4.4, iy + 3.4]], '#4a4a54'); poly(ctx, [[ix - 2, iy - 2.6], [ix - 1, iy - 4], [ix + 1, iy - 4], [ix + 2, iy - 2.6]], '#4a4a54'); ball(ctx, ix, iy + 0.6, 2.2, '#9ac8e8', 0.25); break;
      case 'sick': ball(ctx, ix, iy, 4.6, '#9ad86a', 0.15); stroke(ctx, [[ix - 2.4, iy - 1.4], [ix - 0.6, iy - 0.4]], '#2a3a10', 0.9); stroke(ctx, [[ix + 2.4, iy - 1.4], [ix + 0.6, iy - 0.4]], '#2a3a10', 0.9); stroke(ctx, [[ix - 2, iy + 2.2], [ix - 1, iy + 3], [ix + 0, iy + 2.2], [ix + 1, iy + 3], [ix + 2, iy + 2.2]], '#2a3a10', 0.8); break;
      case 'star': { ctx.fillStyle = '#f2b82a'; ctx.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 2 : 5; const an = -Math.PI / 2 + (i * Math.PI) / 5; ctx.lineTo(ix + Math.cos(an) * r, iy + Math.sin(an) * r); } ctx.closePath(); ctx.fill(); break; }
    }
  });
}

// ----- the public drawing -----

export function drawVisitor(ctx: Ctx, look: VisitorLook, frame: PersonFrame, x: number, y: number, scale = 1, flip = false): void {
  const o: Outfit = {
    skin: look.skin, hair: look.hair, hairStyle: look.hairStyle, top: look.top, bottom: look.bottom,
    shoes: '#3a2a22', child: !!look.child, dress: look.dress, shorts: look.shorts, hat: look.hat, hatColour: look.hatColour,
    glasses: look.glasses, bag: look.bag,
  };
  if (look.dress) o.bottom = shade(look.top, 0.9);
  if (look.child && look.hat === 'sun') o.hat = 'cap';
  const holdIce = frame.pose === 'eat';
  if (holdIce) o.prop = 'icecream';
  placed(ctx, x, y, scale, flip, () => drawPerson(ctx, o, frame));
  if (frame.bubble) drawBubble(ctx, frame.bubble, x, y - (look.child ? 27 : 36) * scale, scale, frame.t);
}

const STAFF: Record<StaffRole, Outfit> = {
  keeper: { skin: '#e0a878', hair: '#3a2416', hairStyle: 'short', top: '#a8b86a', bottom: '#5a6a3a', shoes: '#4a3a22', child: false, hat: 'keeper', collar: '#8a9a52', prop: 'bucket' },
  vet: { skin: '#f1c8a0', hair: '#8a5a2a', hairStyle: 'pony', top: '#4ab8b8', bottom: '#4ab8b8', shoes: '#f4f4f0', child: false, hat: 'none', coat: '#fafafa', sleeves: '#fafafa', prop: 'bag', glasses: true },
  maintenance: { skin: '#c98a5a', hair: '#1e1612', hairStyle: 'short', top: '#f08a2a', bottom: '#3a58a0', shoes: '#4a3a2a', child: false, hat: 'hard', vest: '#f4a020', sleeves: '#e8e4d8', prop: 'wrench' },
  cleaner: { skin: '#a86a42', hair: '#1e1612', hairStyle: 'curly', top: '#3a78d8', bottom: '#2a4a8a', shoes: '#2a2a30', child: false, hat: 'cleaner', prop: 'broom', collar: '#f4f4f0' },
  guide: { skin: '#f8d9bd', hair: '#b8442a', hairStyle: 'long', top: '#d83a30', bottom: '#2a2a38', shoes: '#2a2a30', child: false, hat: 'guide', prop: 'flag', collar: '#f6e6a0' },
  shop: { skin: '#f1c8a0', hair: '#c8923a', hairStyle: 'bun', top: '#f4f4f0', bottom: '#3a3a44', shoes: '#3a2a22', child: false, hat: 'visor', hatColour: '#3aa860', apron: '#3aa860', stripe: '#d8d8d0', prop: 'tray' },
  entertainer: { skin: '#e0a878', hair: '#e8542a', hairStyle: 'afro', top: '#9a4ac8', bottom: '#f2b82a', shoes: '#e03a30', child: false, hat: 'mascot', hatColour: '#3a98d8', stripe: '#f2d22a', prop: 'ball' },
};

export function drawStaff(ctx: Ctx, role: StaffRole, frame: PersonFrame, x: number, y: number, scale = 1, flip = false): void {
  const o = STAFF[role] ?? STAFF.keeper;
  const f: PersonFrame = frame.pose === 'eat' || frame.pose === 'sit' ? { ...frame, pose: 'stand' } : frame;
  placed(ctx, x, y, scale, flip, () => drawPerson(ctx, o, f));
  if (frame.bubble) drawBubble(ctx, frame.bubble, x, y - 37 * scale, scale, frame.t);
}
