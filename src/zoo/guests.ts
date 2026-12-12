// Who comes to the zoo: names, looks and parties (families, couples, school groups with a teacher,
// tourists, elderly guests, a parent with a pram). Pure: all the choosing goes through the `rnd`
// function that the caller gives (the zoo's own generator), so a saved zoo goes on the same way.
import type { GuestKind, GuestRole, Species, VisitorLook, ZooVisitor } from './types';

export type Rnd = () => number;
const pick = <T>(rnd: Rnd, list: readonly T[]): T => list[Math.floor(rnd() * list.length)];
const between = (rnd: Rnd, a: number, b: number): number => a + rnd() * (b - a);

/** Friendly names that read the same in Afrikaans and English. */
export const GUEST_NAMES = [
  'Sipho', 'Thandi', 'Lena', 'Pieter', 'Anri', 'Mia', 'Liam', 'Zola', 'Ayanda', 'Johan', 'Sarah', 'Tumi', 'Karabo', 'Naledi', 'Jaco', 'Elmarie',
  'Ruan', 'Zanele', 'Dewald', 'Amara', 'Noah', 'Emma', 'Kobus', 'Lerato', 'Ben', 'Aisha', 'Henk', 'Mpho', 'Chloe', 'Riaan', 'Fatima', 'Jabu',
  'Sanet', 'Leo', 'Nomsa', 'Tiaan', 'Priya', 'Oliver', 'Marli', 'Themba', 'Ella', 'Wian', 'Busi', 'Ethan', 'Carla', 'Dumi', 'Hannah', 'Mandla',
  'Lize', 'Kyle', 'Rina', 'Tebogo', 'Zoe', 'Stefan', 'Amina', 'Bongani', 'Ilse', 'Max', 'Nandi', 'Gerrit', 'Sofia', 'Thabo', 'Mari', 'Yusuf',
];

export const SKIN = ['#f8d9bd', '#f1c8a0', '#e0a878', '#c98a5a', '#a86a42', '#7a4a2c', '#5a341e'];
const HAIR = ['#1e1612', '#3a2416', '#5a3a1e', '#8a5a2a', '#c8923a', '#e8c86a', '#b8442a'];
const GREY = ['#8a8a90', '#c8c8cc', '#e8e8ea'];
const TOPS = ['#e0443a', '#3a78d8', '#3aa860', '#f2b82a', '#9a4ac8', '#f08a2a', '#2ab8b8', '#e86a9a', '#f4f4f0', '#4a4a58', '#7ac03a', '#ff7a8a'];
const BOTTOMS = ['#2a3a6a', '#3a3a44', '#5a4a38', '#4a6a8a', '#6a3a4a', '#2a5a3a', '#7a6a58'];
const JACKETS = ['#2a4a7a', '#7a3a2a', '#3a5a3a', '#5a4a6a', '#c8b078', '#555a64'];
const SHOES = ['#3a2a22', '#f4f4f0', '#2a2a30', '#b83a3a', '#3a5aa8'];
const GROUPS: Species['group'][] = ['africa', 'asia', 'oceania', 'americas', 'polar', 'ocean', 'birds', 'reptiles', 'farm', 'insects', 'prehistoric'];
const KID_GROUPS: Species['group'][] = ['farm', 'africa', 'polar', 'ocean', 'insects', 'birds', 'oceania', 'prehistoric'];

const GIRL_HAIR = ['long', 'bun', 'pony', 'braids', 'curly', 'short', 'afro'];
const BOY_HAIR = ['short', 'bald', 'curly', 'spiky', 'short', 'afro'];

/** What a kind of party looks like: how many, and in what roles. */
const PARTIES: Array<{ kind: GuestKind; weight: number }> = [
  { kind: 'solo', weight: 22 }, { kind: 'family', weight: 26 }, { kind: 'couple', weight: 14 }, { kind: 'school', weight: 8 },
  { kind: 'tourist', weight: 12 }, { kind: 'elder', weight: 8 }, { kind: 'pram', weight: 10 },
];

export function pickKind(rnd: Rnd): GuestKind {
  let r = rnd() * PARTIES.reduce((n, p) => n + p.weight, 0);
  for (const p of PARTIES) {
    r -= p.weight;
    if (r <= 0) return p.kind;
  }
  return 'solo';
}

export interface Member { role: GuestRole; look: VisitorLook }

interface Shared { shirt?: string; hat?: string; skin?: string }

function look(rnd: Rnd, role: GuestRole, kind: GuestKind, shared: Shared = {}): VisitorLook {
  const kid = role === 'child';
  const elder = role === 'elder';
  const girl = rnd() < 0.5;
  const hairStyle = pick(rnd, girl ? GIRL_HAIR : BOY_HAIR);
  const skin = shared.skin ?? pick(rnd, SKIN);
  const l: VisitorLook = {
    skin, hair: elder ? pick(rnd, GREY) : pick(rnd, HAIR), shirt: shared.shirt ?? pick(rnd, TOPS), pants: pick(rnd, BOTTOMS), kid, hat: 0,
    hairStyle: elder && !girl && rnd() < 0.5 ? 'bald' : hairStyle, shoes: pick(rnd, SHOES), hatKind: 'none',
  };
  if (elder) l.elder = true;
  if (girl && rnd() < (kid ? 0.45 : 0.3)) l.dress = true;
  else if (rnd() < (kid ? 0.5 : 0.25)) l.shorts = true;
  if (!kid && rnd() < 0.18) l.heavy = true;
  // jackets on the grown-ups, sometimes
  if (!kid && !l.dress && rnd() < 0.3) l.jacket = pick(rnd, JACKETS);
  if (rnd() < 0.3) l.stripe = '#ffffff55';
  // hats
  const hatRoll = rnd();
  if (shared.hat) { l.hatKind = 'school'; l.hatColour = shared.hat; l.hat = 1; }
  else if (kind === 'tourist') { l.hatKind = rnd() < 0.5 ? 'sun' : 'straw'; l.hatColour = pick(rnd, TOPS); l.hat = 2; }
  else if (hatRoll < 0.12) { l.hatKind = 'cap'; l.hatColour = pick(rnd, TOPS); l.hat = 1; }
  else if (hatRoll < 0.2) { l.hatKind = 'sun'; l.hatColour = pick(rnd, TOPS); l.hat = 2; }
  else if (hatRoll < 0.25) { l.hatKind = 'beanie'; l.hatColour = pick(rnd, TOPS); l.hat = 1; }
  // glasses
  const gl = rnd();
  l.glasses = elder ? (gl < 0.6 ? 1 : 0) : kind === 'tourist' ? (gl < 0.5 ? 2 : gl < 0.6 ? 1 : 0) : gl < 0.1 ? 1 : gl < 0.2 ? 2 : 0;
  if (l.hatKind === 'beanie') l.glasses = l.glasses === 2 ? 0 : l.glasses;
  // backpacks and things carried
  if (kind === 'school' || (kid && rnd() < 0.4) || (kind === 'tourist' && rnd() < 0.5) || rnd() < 0.12) l.bag = pick(rnd, TOPS);
  if (elder) l.acc = rnd() < 0.7 ? 'stick' : 'none';
  else if (kind === 'tourist') l.acc = 'camera';
  else if (kid && kind !== 'school' && rnd() < 0.3) { l.acc = 'balloon'; l.balloon = pick(rnd, TOPS); }
  else if (!kid && rnd() < 0.12) l.acc = 'camera';
  return l;
}

/** The members of a party of a kind (the first is the leader). */
export function party(rnd: Rnd, kind: GuestKind): Member[] {
  const out: Member[] = [];
  const add = (role: GuestRole, shared?: Shared) => out.push({ role, look: look(rnd, role, kind, shared) });
  switch (kind) {
    case 'solo': add(rnd() < 0.15 ? 'child' : 'adult'); break;
    case 'family': {
      add('adult');
      if (rnd() < 0.5) add('adult');
      const kids = 1 + Math.floor(rnd() * 2);
      for (let i = 0; i < kids; i++) add('child');
      break;
    }
    case 'couple': add('adult'); add('adult'); break;
    case 'school': {
      const col = pick(rnd, ['#e0443a', '#3a78d8', '#f2b82a', '#3aa860', '#9a4ac8']);
      add('teacher', { shirt: '#f4f4f0' });
      out[0].look.acc = 'flag';
      out[0].look.hat = 0;
      out[0].look.hatKind = 'none';
      out[0].look.balloon = col;
      const n = 4 + Math.floor(rnd() * 3);
      for (let i = 0; i < n; i++) add('child', { shirt: col, hat: col });
      break;
    }
    case 'tourist': add('adult'); if (rnd() < 0.4) add('adult'); break;
    case 'elder': add('elder'); if (rnd() < 0.4) add('elder'); break;
    case 'pram': {
      add('adult');
      out[0].look.acc = 'pram';
      out[0].look.balloon = pick(rnd, ['#f8c8d8', '#c8e0f8', '#f8e8a8', '#d0f0c8']);
      if (rnd() < 0.35) add('child');
      break;
    }
  }
  return out;
}

/** How much a guest brings to spend, compared with the first draft (learning is the main income, guests a bonus). */
export const POCKET_SCALE = 0.45;

/** A new guest from a member of a party. */
export function guestOf(rnd: Rnd, id: number, m: Member, kind: GuestKind, gid: number, leader: number, at: { x: number; y: number }): ZooVisitor {
  const kid = m.role === 'child';
  return {
    id, look: m.look, x: at.x, y: at.y, route: [], plan: { type: 'wander' }, busy: 0,
    hunger: between(rnd, 5, 40), thirst: between(rnd, 5, 40), bladder: between(rnd, 0, 30), energy: m.role === 'elder' ? between(rnd, 50, 80) : between(rnd, 65, 100), happy: 62,
    money: Math.round((kid ? between(rnd, 8, 30) : between(rnd, 25, 90)) * POCKET_SCALE), stayed: 0, stay: between(rnd, 160, 320), seen: [], thoughtLeft: 0, dir: 1, stuck: 0,
    name: pick(rnd, GUEST_NAMES), kind, role: m.role, gid, follow: leader, fav: pick(rnd, kid ? KID_GROUPS : GROUPS),
    fun: 55, mood: 70, face: 'happy', feel: null, feelLeft: 0, doing: null, doingLeft: 0, wait: 0, using: false, waitFor: '', lack: '',
    carry: m.look.acc === 'balloon' ? 'balloon' : null, carryLeft: m.look.acc === 'balloon' ? 1e9 : 0,
    crowd: 0, litterNear: 0, envT: rnd() * 0.5, priceGap: 0, sadSeen: 0, thoughtAge: 0, thoughtCool: 0, lastNeed: '', spent: 0,
  };
}
