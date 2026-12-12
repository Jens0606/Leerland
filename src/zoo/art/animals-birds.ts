// The perched birds: songbirds, parrots, toucans and hornbills, owls, eagles and vultures, game birds
// (turkey, peafowl, capercaillie, chicken), the roadrunner, puffin, kiwi. One body engine, a trait table
// picked from the species id (whole words, so "peafowl" is not an owl).
import { type A, eye, groundShadow, zzz } from './animal-kit';
import { type Pt, ball, blob, mix, oval, poly, shade, stroke, taper } from './kit';

type Beak = 'cone' | 'hook' | 'parrot' | 'toucan' | 'dagger' | 'puffin' | 'kiwi' | 'hummer' | 'short' | 'owl' | 'bare';
type Tail = 'short' | 'wedge' | 'long' | 'fan' | 'train' | 'plumes' | 'cock';
type Crest = 'none' | 'point' | 'fan' | 'spikes' | 'shaggy' | 'comb' | 'tufts' | 'cockatoo';

interface B {
  /** body radius relative to L */
  r: number;
  /** body lean: 0 upright, ~1.2 almost horizontal */
  lean: number;
  /** leg length relative to L */
  legs: number;
  /** neck length (body radii) */
  neck: number;
  /** head radius relative to the body radius */
  head: number;
  beak: Beak;
  tail: Tail;
  tl: number;
  crest: Crest;
  legCol: string;
  beakCol: string;
  /** the head is bare (vultures, turkey) */
  bare?: string;
  wattle?: boolean;
  white?: boolean;
}

function traits(a: A): B {
  const W = a.word;
  const has = a.has;
  const t: B = { r: 0.4, lean: 0.32, legs: 0.2, neck: 0.95, head: 0.6, beak: 'cone', tail: 'short', tl: 0.8, crest: 'none', legCol: '#e8a030', beakCol: '#f2a52a' };
  if (W('owl')) {
    Object.assign(t, { lean: 0.05, legs: 0.16, neck: 0.8, head: 0.95, beak: 'owl', tail: 'short', tl: 0.6, crest: has('little', 'barn', 'snowy') ? 'none' : 'tufts', legCol: '#8a8078', beakCol: '#d8a030' });
    if (has('little')) { t.r = 0.38; t.head = 0.85; }
    return t;
  }
  if (W('vulture', 'condor')) {
    Object.assign(t, { r: 0.44, lean: 0.55, legs: 0.2, neck: 1.3, head: 0.42, beak: 'hook', tail: 'wedge', tl: 1.0, crest: 'none', legCol: '#8a8078', beakCol: '#d8c8a0', bare: has('griffon') ? '#e8d8c0' : has('condor') && has('california') ? '#e89a4a' : has('bearded') ? '' : '#d89a8a' });
    if (has('bearded')) t.bare = undefined;
    if (has('cape')) t.bare = '#c8786a';
    return t;
  }
  if (has('eagle', 'hawk', 'falcon', 'kite', 'osprey', 'buzzard')) {
    Object.assign(t, { r: 0.44, lean: 0.22, legs: 0.2, neck: 0.95, head: 0.58, beak: 'hook', tail: 'wedge', tl: 1.1, legCol: '#f0b830', beakCol: '#f0b830' });
    if (has('bald', 'white-tailed')) t.white = true;
    return t;
  }
  if (has('peafowl')) return Object.assign(t, { r: 0.4, lean: 0.4, legs: 0.28, neck: 1.5, head: 0.4, beak: 'short', tail: 'train', tl: 2.8, crest: 'spikes', legCol: '#a8987a', beakCol: '#c8b890' });
  if (has('monal')) return Object.assign(t, { r: 0.42, lean: 0.4, legs: 0.2, neck: 1.0, head: 0.46, beak: 'short', tail: 'fan', tl: 1.4, crest: 'spikes', legCol: '#8a8a8a', beakCol: '#c8b890' });
  if (W('turkey')) return Object.assign(t, { r: 0.46, lean: 0.55, legs: 0.28, neck: 1.5, head: 0.36, beak: 'short', tail: 'fan', tl: 1.7, crest: 'none', bare: '#6a8ac0', wattle: true, legCol: '#c87a6a', beakCol: '#d8c890' });
  if (has('capercaillie')) return Object.assign(t, { r: 0.44, lean: 0.5, legs: 0.2, neck: 1.1, head: 0.46, beak: 'short', tail: 'fan', tl: 1.3, crest: 'none', legCol: '#5a4a3a', beakCol: '#e8e0c8' });
  if (W('chicken', 'hen', 'rooster')) return Object.assign(t, { r: 0.4, lean: 0.55, legs: 0.2, neck: 1.0, head: 0.46, beak: 'short', tail: 'cock', tl: 1.1, crest: 'comb', wattle: true, legCol: '#d8b040', beakCol: '#e8b030' });
  if (has('roadrunner')) return Object.assign(t, { r: 0.4, lean: 1.2, legs: 0.34, neck: 1.0, head: 0.5, beak: 'dagger', tail: 'long', tl: 2.2, crest: 'shaggy', legCol: '#8a8a8a', beakCol: '#6a5a4a' });
  if (has('puffin')) return Object.assign(t, { r: 0.42, lean: 0.1, legs: 0.14, neck: 0.8, head: 0.7, beak: 'puffin', tail: 'short', tl: 0.6, crest: 'none', legCol: '#f06a28' });
  if (has('kiwi')) return Object.assign(t, { r: 0.5, lean: 0.95, legs: 0.14, neck: 0.7, head: 0.46, beak: 'kiwi', tail: 'short', tl: 0.1, legCol: '#c8a888', beakCol: '#e8d8b8' });
  if (has('humming')) return Object.assign(t, { r: 0.28, lean: 0.75, legs: 0.1, neck: 0.8, head: 0.62, beak: 'hummer', tail: 'wedge', tl: 0.9, legCol: '#3a3a3a', beakCol: '#2a2a2a' });
  if (has('paradise')) return Object.assign(t, { r: 0.38, lean: 0.45, legs: 0.2, neck: 0.95, head: 0.6, beak: 'cone', tail: 'plumes', tl: 2.4, crest: 'none', beakCol: '#e8d890' });
  if (has('toucan', 'hornbill')) return Object.assign(t, { r: 0.4, lean: 0.3, legs: 0.2, neck: 0.95, head: 0.62, beak: 'toucan', tail: 'wedge', tl: 1.1, legCol: '#8a8a9a', beakCol: has('toucan') ? a.c2 : '#e8b030' });
  if (has('parrot', 'macaw', 'cockatoo', 'budgerigar', 'cockatiel', 'lorikeet', 'lovebird', 'kea')) {
    Object.assign(t, { r: 0.4, lean: 0.25, legs: 0.16, beak: 'parrot', tail: 'long', tl: has('macaw') ? 2.4 : has('cockatoo', 'kea', 'parrot') ? 1.3 : 1.9, legCol: '#8a8078', beakCol: has('macaw') ? '#f4efe4' : '#2a2a2a' });
    if (has('cockatoo')) t.crest = 'cockatoo';
    if (has('cockatiel')) t.crest = 'point';
    if (has('grey')) t.tl = 1.0;
    if (has('budgerigar', 'cockatiel')) t.r = 0.36;
    return t;
  }
  if (has('kookaburra', 'kingfisher')) return Object.assign(t, { r: 0.4, lean: 0.12, legs: 0.12, neck: 0.8, head: 0.78, beak: 'dagger', tail: 'short', tl: 0.7, legCol: '#d86a3a', beakCol: has('kookaburra') ? '#4a4038' : '#2a2a2a', crest: has('kookaburra') ? 'tufts' : 'none' });
  if (has('hoopoe')) return Object.assign(t, { lean: 0.5, legs: 0.18, beak: 'kiwi', crest: 'fan', tail: 'short', tl: 0.9, legCol: '#7a7a82', beakCol: '#3a3028' });
  if (has('cardinal')) return Object.assign(t, { crest: 'point', beakCol: '#e8602a', tl: 1.1 });
  if (has('jay')) return Object.assign(t, { crest: 'point', beakCol: '#2a2a2e', tl: 1.2, lean: 0.4 });
  if (has('robin')) return Object.assign(t, { lean: 0.4, legs: 0.2, tl: 0.8, beakCol: '#3a3028', legCol: '#7a5a4a' });
  if (has('sugarbird')) return Object.assign(t, { tail: 'long', tl: 2.2, beak: 'dagger', beakCol: '#3a3028' });
  if (has('roller')) return Object.assign(t, { tl: 1.1, beakCol: '#3a3028', lean: 0.3 });
  return t;
}

/** Perched birds. Origin on the ground between the feet, facing right. */
export function bird(a0: A): void {
  // the bird of paradise is a dark chestnut bird with a yellow cape, not a yellow one
  const a: A = a0.has('paradise') ? { ...a0, c1: '#5a2c1a', c2: '#f0b020', dark: shade('#5a2c1a', 0.74), light: mix('#5a2c1a', '#ffffff', 0.3), belly: mix('#5a2c1a', '#fff4dc', 0.3) } : a0;
  const { ctx, L } = a;
  const has = a.has;
  const t = traits(a);
  const sleep = a.sleep;
  const hop = a.walk ? Math.abs(Math.sin(a.t * 9)) * L * 0.08 : 0;
  const peck = a.eat ? Math.max(0, Math.sin(a.t * 3)) : 0;
  const breath = Math.sin(a.t * 2 + a.seed * 5) * 0.4;
  const R = L * t.r;
  const legH = L * t.legs;
  const lean = t.lean;
  const sn = Math.sin(lean);
  const cs = Math.cos(lean);
  const halfH = Math.sqrt((R * 1.02 * cs) ** 2 + (R * 0.8 * sn) ** 2);
  const cx = 0;
  const cy = -legH - halfH * 0.92 - hop + breath * 0.3;
  /** a point in body units: u along the body axis toward the head, v toward the front/breast */
  const P = (u: number, v: number): Pt => [cx + R * (v * cs + u * sn), cy + R * (v * sn - u * cs)];
  groundShadow(a, R * (t.tail === 'train' ? 2.0 : 1.1), t.tail === 'train' ? -R * 0.8 : 0);

  // legs
  const stride = a.walk ? Math.sin(a.t * 9) * R * 0.45 : 0;
  const legCol = t.legCol;
  if (!sleep) {
    [[-R * 0.15, 1, shade(legCol, 0.8)], [R * 0.2, -1, legCol]].forEach(([dx, sg, col]) => {
      const fx = (dx as number) + stride * (sg as number);
      const lift = a.walk ? Math.max(0, Math.sin(a.t * 9 + (sg === 1 ? 0 : Math.PI))) * 2 : 0;
      stroke(ctx, [[(dx as number) * 0.6 + cx, cy + R * 0.5], [fx, -lift]], col as string, Math.max(1.1, L * 0.04));
      poly(ctx, [[fx - L * 0.02, -lift], [fx + L * 0.09, -lift], [fx + L * 0.01, -lift - L * 0.04]], col as string);
    });
  } else {
    oval(ctx, cx, -L * 0.04, R * 0.5, L * 0.04, shade(legCol, 0.8));
  }

  // tail
  tail(a, t, R, P(-0.6, -0.15), cy);

  // body
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(lean);
  const bodyCol = a.c1;
  oval(ctx, 0, 0, R * 0.82, R * 1.02, bodyCol);
  const breast = a.belly === a.c1 ? a.light : mix(a.c1, '#f4ead0', 0.55);
  if (a.has('owl', 'eagle', 'hawk', 'vulture', 'condor', 'robin', 'puffin', 'jay', 'roller', 'kookaburra', 'kingfisher', 'kiwi', 'sugarbird', 'hoopoe', 'little', 'capercaillie')) {
    oval(ctx, R * 0.18, R * 0.15, R * 0.55, R * 0.8, has('robin') ? '#e8602a' : has('roller') ? '#c89ad8' : has('puffin', 'jay', 'kingfisher') ? '#f6f4ee' : has('capercaillie') ? shade(a.c1, 0.8) : breast);
  } else if (!has('parrot', 'macaw', 'cockatoo', 'budgerigar', 'cockatiel', 'peafowl', 'monal', 'turkey', 'cardinal', 'toucan', 'hornbill', 'paradise', 'kea', 'chicken')) {
    oval(ctx, R * 0.18, R * 0.15, R * 0.55, R * 0.8, a.light);
  }
  if (a.word('owl')) for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) ball(ctx, R * (0.1 + j * 0.3), R * (-0.1 + i * 0.28), R * 0.07, shade(a.c1, 0.7), 0);
  if (has('peafowl', 'monal')) { oval(ctx, R * 0.25, -R * 0.3, R * 0.5, R * 0.55, a.c1); oval(ctx, R * 0.1, R * 0.5, R * 0.6, R * 0.5, shade(a.c2, 0.6)); }
  if (has('turkey')) for (let i = 0; i < 5; i++) stroke(ctx, [[-R * 0.5 + i * R * 0.25, -R * 0.6], [-R * 0.55 + i * R * 0.25, R * 0.5]], shade(a.c1, 0.75), 1);
  if (has('jay')) oval(ctx, R * 0.3, -R * 0.45, R * 0.5, R * 0.12, '#1a1a22', 0.3);
  if (has('paradise')) { oval(ctx, R * 0.05, -R * 0.62, R * 0.6, R * 0.32, '#f4c020', 0.1); oval(ctx, R * 0.3, R * 0.25, R * 0.45, R * 0.55, '#7a3e1e'); }
  if (has('cardinal')) oval(ctx, R * 0.3, R * 0.2, R * 0.5, R * 0.7, shade(a.c1, 1.12));
  ctx.restore();

  // wing
  const flap = a.walk ? Math.sin(a.t * 14) * 0.25 : sleep ? 0 : Math.sin(a.t * 0.7 + a.seed * 8) > 0.96 ? 0.4 : 0;
  ctx.save();
  ctx.translate(cx - R * 0.15, cy - R * 0.2);
  ctx.rotate(lean * 0.6 + 0.15 + flap);
  const wingCol = has('pied') ? '#26262a' : has('parrot', 'macaw', 'cockatoo', 'budgerigar', 'cockatiel', 'kea') ? a.c2 : has('puffin') ? '#1a1a1e' : shade(a.c1, 0.78);
  const wl = t.tail === 'long' || t.beak === 'hook' ? 1.45 : 1.25;
  blob(ctx, [[0, -R * 0.2], [R * 0.5, -R * 0.1], [R * 0.42, R * 0.8], [-R * 0.1, R * wl], [-R * 0.55, R * 0.8], [-R * 0.5, R * 0.1]], wingCol, 'rgba(40,24,10,0.25)');
  if (has('macaw')) blob(ctx, [[-R * 0.3, R * 0.3], [R * 0.3, R * 0.2], [R * 0.2, R * 0.9], [-R * 0.3, R * 0.7]], '#f2d23a', false);
  if (has('pied')) { for (const y of [0.3, 0.6, 0.9]) stroke(ctx, [[-R * 0.4, R * y], [R * 0.3, R * y]], '#f6f6f6', R * 0.1); }
  if (has('jay')) { stroke(ctx, [[-R * 0.3, R * 0.4], [R * 0.3, R * 0.4]], '#f6f6f6', R * 0.12); stroke(ctx, [[-R * 0.3, R * 0.7], [R * 0.2, R * 0.7]], '#f6f6f6', R * 0.12); }
  if (has('vulture', 'condor', 'eagle')) for (let i = 0; i < 4; i++) stroke(ctx, [[-R * 0.4 + i * R * 0.18, R * 0.8], [-R * 0.45 + i * R * 0.18, R * wl]], shade(a.c1, 0.55), R * 0.1);
  ctx.restore();

  // head
  const hr = R * t.head;
  const dip = peck * (L * 0.5);
  const [nx, ny] = P(t.neck, has('kiwi') ? 0.9 : 0.35);
  const hx = nx + (peck ? R * 0.35 : 0) + (a.word('owl') ? -R * 0.1 : 0);
  const hy = ny + dip + (sleep ? R * 0.35 : 0);
  // neck (long-necked game birds)
  if (t.neck > 1.2) {
    const nb = P(0.4, 0.3);
    taper(ctx, nb, [hx - hr * 0.2, hy + hr * 0.4], R * 0.5, hr * 0.7, has('peafowl') ? a.c1 : t.bare ?? a.c1);
  }
  if (a.word('vulture', 'condor')) {
    // a ruff of feathers around the base of the naked neck
    const [kx, ky] = P(0.45, 0.35);
    const ruffCol = a.has('condor') ? '#f4f2ee' : a.has('bearded') ? mix(a.c1, '#fff4dc', 0.5) : mix(a.c1, '#f6f0e0', 0.5);
    for (let i = 0; i < 6; i++) ball(ctx, kx - R * 0.35 + i * R * 0.2, ky + R * 0.1 + (i % 2) * R * 0.15 + (peck ? dipPx(L) * 0.3 : 0), R * 0.3, ruffCol, 0.05);
  }
  head(a, t, hx, hy, hr);
  if (a.has('bearded')) {
    oval(ctx, hx + hr * 0.4, hy + hr * 0.05, hr * 0.45, hr * 0.25, '#1a1a1e', 0);
    stroke(ctx, [[hx + hr * 0.5, hy + hr * 0.5], [hx + hr * 0.45, hy + hr * 1.1]], '#1a1a1e', Math.max(1, hr * 0.2));
  }
  if (a.has('kookaburra')) {
    oval(ctx, hx + hr * 0.2, hy - hr * 0.5, hr * 0.8, hr * 0.28, '#f4efe4', 0);
    stroke(ctx, [[hx - hr * 0.3, hy + hr * 0.02], [hx + hr * 0.8, hy + hr * 0.02]], '#4a3a2a', Math.max(1, hr * 0.22));
    eye(a, hx + hr * 0.35, hy - hr * 0.15, Math.max(1, hr * 0.2));
  }
  if (sleep) zzz(a, hx + hr, hy - hr, 2.5);
}

const dipPx = (L: number): number => L * 0.25;

function tail(a: A, t: B, R: number, root: Pt, cy: number): void {
  const { ctx } = a;
  const [rx, ry] = root;
  const col = a.has('macaw') ? '#d83a30' : shade(a.c1, 0.85);
  const sw = Math.sin(a.t * 1.3 + a.seed * 6) * 0.04;
  switch (t.tail) {
    case 'fan': {
      const n = a.has('capercaillie') ? 9 : 11;
      const cols = [shade(a.c1, 0.7), a.has('turkey') ? '#d8b878' : a.c2];
      for (let i = 0; i < n; i++) {
        const u = i / (n - 1);
        const phi = Math.PI * (0.6 + 0.4 * u) + sw;
        const len = R * t.tl * (a.has('turkey') ? 1.0 : 0.85);
        const tip: Pt = [rx + Math.cos(phi) * len, ry - Math.sin(phi) * len * 1.1];
        taper(ctx, [rx, ry], tip, R * 0.34, R * 0.2, cols[i % 2]);
      }
      break;
    }
    case 'train': {
      // a long, trailing train of feathers with eyes
      const n = 9;
      for (let i = 0; i < n; i++) {
        const u = i / (n - 1) - 0.5;
        const end: Pt = [rx - R * (2.2 + Math.abs(u) * -0.6) - u * 0, -R * 0.1 + u * R * 0.9];
        const mid: Pt = [rx - R * 1.0, ry + (end[1] - ry) * 0.4 + R * 0.1];
        stroke(ctx, [[rx, ry], mid, end], shade(a.c2, 0.75), Math.max(0.9, R * 0.1));
        ball(ctx, end[0], end[1] - R * 0.05, R * 0.2, a.c2, 0.1);
        ball(ctx, end[0], end[1] - R * 0.05, R * 0.09, '#2a5ac8', 0);
      }
      break;
    }
    case 'plumes': {
      // a fan of lacy flank plumes and two long wire tails that curl at the ends
      for (let k = 0; k < 5; k++) {
        const u = k / 4;
        const end: Pt = [rx - R * (1.3 + u * 0.9), ry + R * (0.6 + u * 1.4)];
        taper(ctx, [rx, ry - R * 0.2], end, R * 0.4, R * 0.08, k % 2 ? '#f08a20' : '#f6cc30');
      }
      for (const s of [0, 1]) {
        const e1: Pt = [rx - R * (2.2 + s * 0.6), ry + R * (0.9 + s * 0.5)];
        stroke(ctx, [[rx - R * 0.2, ry + R * 0.1], [rx - R * (1.0 + s * 0.2), ry + R * (0.7 + s * 0.2)], e1, [e1[0] + R * 0.3, e1[1] - R * 0.3]], '#2a2018', Math.max(0.7, R * 0.07));
        ball(ctx, e1[0] + R * 0.3, e1[1] - R * 0.3, R * 0.16, '#2a9a6a', 0);
      }
      break;
    }
    case 'long': {
      const len = R * t.tl;
      const ang = a.has('roadrunner') ? -0.12 : 0.95;
      const tip: Pt = [rx - Math.cos(ang) * len, ry + Math.sin(ang) * len];
      taper(ctx, [rx, ry], tip, R * (a.has('roadrunner') ? 0.8 : 0.55), R * 0.3, col);
      if (a.has('macaw')) taper(ctx, [rx - Math.cos(ang) * len * 0.45, ry + Math.sin(ang) * len * 0.45], tip, R * 0.38, R * 0.15, a.c2);
      break;
    }
    case 'cock': {
      for (const [k, c] of [[0.2, a.c2], [0.55, shade(a.c2, 0.8)], [0.9, a.c2]] as const) {
        const tip: Pt = [rx - R * (0.3 + k * 0.5), ry - R * (1.4 - k * 0.4)];
        stroke(ctx, [[rx, ry], [rx - R * 0.6, ry - R * 0.3 * k], tip], c, Math.max(1, R * 0.28));
      }
      break;
    }
    case 'wedge': {
      const len = R * t.tl;
      const tip: Pt = [rx - len * 0.55, ry + len * 0.85];
      taper(ctx, [rx, ry], tip, R * 0.6, R * 0.38, a.has('bald') ? '#f6f6f6' : a.has('white-tailed') ? '#f4f4f0' : col);
      break;
    }
    default: {
      const len = R * t.tl;
      const tip: Pt = [rx - len * 0.5, ry + len * 0.8];
      taper(ctx, [rx, ry], tip, R * 0.55, R * 0.25, col);
    }
  }
  void cy;
}

function head(a: A, t: B, hx: number, hy: number, hr: number): void {
  const { ctx } = a;
  const has = a.has;
  const owl = a.word('owl');
  const headCol = t.bare ? t.bare : t.white ? '#f6f6f6' : has('golden') ? '#c8a050' : has('capercaillie') ? shade(a.c1, 0.85) : a.c1;
  // crests behind the head
  crest(a, t, hx, hy, hr);
  ball(ctx, hx, hy, hr, headCol, 0.08);
  if (has('robin')) oval(ctx, hx + hr * 0.4, hy + hr * 0.3, hr * 0.7, hr * 0.55, '#e8602a');
  if (has('cardinal')) oval(ctx, hx + hr * 0.55, hy + hr * 0.1, hr * 0.5, hr * 0.5, '#2a1a1a');
  if (has('puffin')) oval(ctx, hx + hr * 0.25, hy + hr * 0.05, hr * 0.8, hr * 0.7, '#f4f2ee');
  if (has('kingfisher')) oval(ctx, hx + hr * 0.2, hy + hr * 0.45, hr * 0.7, hr * 0.4, '#f6f4ee');
  if (has('jay')) { oval(ctx, hx + hr * 0.2, hy + hr * 0.55, hr * 0.7, hr * 0.3, '#f4f4f6'); }
  if (has('peafowl')) { oval(ctx, hx + hr * 0.3, hy + hr * 0.05, hr * 0.5, hr * 0.38, '#f4f4f0'); }
  if (has('capercaillie')) oval(ctx, hx + hr * 0.2, hy - hr * 0.28, hr * 0.45, hr * 0.2, '#c83a2a');
  if (has('paradise')) { ball(ctx, hx - hr * 0.55, hy - hr * 0.1, hr * 0.62, '#f4c020', 0.05); oval(ctx, hx + hr * 0.25, hy + hr * 0.5, hr * 0.6, hr * 0.38, '#1f9a5a'); }
  if (has('toucan')) oval(ctx, hx + hr * 0.6, hy + hr * 0.1, hr * 0.55, hr * 0.5, '#f6d23a');
  if (has('hyacinth')) oval(ctx, hx + hr * 0.7, hy + hr * 0.45, hr * 0.4, hr * 0.3, '#f2d23a');
  if (owl) {
    oval(ctx, hx + hr * 0.35, hy + hr * 0.05, hr * 0.75, hr * 0.7, a.light);
    if (!a.sleep) {
      const ec = has('snowy', 'eagle-owl') ? '#f0a020' : '#f6d23a';
      ball(ctx, hx + hr * 0.2, hy, hr * 0.28, ec, 0); ball(ctx, hx + hr * 0.2, hy, hr * 0.12, '#111', 0);
      ball(ctx, hx + hr * 0.75, hy, hr * 0.26, ec, 0); ball(ctx, hx + hr * 0.75, hy, hr * 0.11, '#111', 0);
    } else stroke(ctx, [[hx, hy], [hx + hr * 0.9, hy]], '#222', 1);
    poly(ctx, [[hx + hr * 0.4, hy + hr * 0.2], [hx + hr * 0.6, hy + hr * 0.2], [hx + hr * 0.5, hy + hr * 0.6]], t.beakCol);
    return;
  }
  // wattle and comb on the front
  if (t.wattle) {
    ball(ctx, hx + hr * 0.5, hy + hr * 0.85, hr * 0.28, '#d8302a', 0);
    if (has('turkey')) { stroke(ctx, [[hx + hr * 0.85, hy - hr * 0.2], [hx + hr * 1.1, hy + hr * 0.3]], '#d8302a', Math.max(1, hr * 0.2)); oval(ctx, hx + hr * 0.1, hy + hr * 0.7, hr * 0.5, hr * 0.5, '#c8402a'); }
  }
  if (has('peafowl')) { /* white face patch only */ }
  beak(a, t, hx, hy, hr);
  const eyeCol = has('eagle', 'hawk', 'falcon') ? '#2a1a08' : '#111';
  eye(a, hx + hr * 0.35, hy - hr * 0.15, Math.max(1, hr * 0.2), eyeCol, has('macaw') ? '#f6f2e8' : undefined);
  if (has('eagle', 'hawk', 'falcon', 'bald') && !a.sleep) stroke(ctx, [[hx + hr * 0.05, hy - hr * 0.45], [hx + hr * 0.8, hy - hr * 0.2]], '#2a2018', Math.max(1, hr * 0.2));
}

function crest(a: A, t: B, hx: number, hy: number, hr: number): void {
  const { ctx } = a;
  const c = a.has('cockatoo', 'cockatiel') ? a.c2 : shade(a.c1, 0.95);
  switch (t.crest) {
    case 'point': poly(ctx, [[hx - hr * 0.7, hy - hr * 0.2], [hx - hr * 1.15, hy - hr * 1.6], [hx + hr * 0.2, hy - hr * 0.8]], a.has('cardinal') ? '#c8281e' : a.has('jay') ? shade(a.c1, 1.05) : c); break;
    case 'cockatoo': for (let i = 0; i < 3; i++) poly(ctx, [[hx - hr * 0.4 - i * 2, hy - hr * 0.6], [hx - hr * 1.2 - i * 3, hy - hr * 1.5], [hx - hr * 0.1, hy - hr * 0.9]], a.c2); break;
    case 'fan': for (let i = 0; i < 5; i++) { const ang = -2.4 + i * 0.45; poly(ctx, [[hx - hr * 0.1, hy - hr * 0.5], [hx + Math.cos(ang) * hr * 1.7, hy + Math.sin(ang) * hr * 1.7], [hx + hr * 0.3, hy - hr * 0.6]], i % 2 ? '#2a2018' : '#d79a5a'); } break;
    case 'spikes': for (let i = 0; i < 5; i++) { const ex = hx - hr * 0.5 + i * hr * 0.2; stroke(ctx, [[ex, hy - hr * 0.7], [ex - hr * 0.1 + i * hr * 0.05, hy - hr * 1.8]], '#2a4a8a', Math.max(0.7, hr * 0.09)); ball(ctx, ex - hr * 0.1 + i * hr * 0.05, hy - hr * 1.85, Math.max(0.8, hr * 0.14), a.c2, 0); } break;
    case 'shaggy': for (let i = 0; i < 4; i++) poly(ctx, [[hx - hr * 0.5 + i * hr * 0.18, hy - hr * 0.6], [hx - hr * 1.3 + i * hr * 0.2, hy - hr * 1.2 - i * hr * 0.1], [hx - hr * 0.2 + i * hr * 0.2, hy - hr * 0.7]], shade(a.c1, 0.8)); break;
    case 'comb': for (let i = 0; i < 3; i++) ball(ctx, hx - hr * 0.2 + i * hr * 0.35, hy - hr * 0.85, hr * 0.28, '#d8302a', 0); break;
    case 'tufts':
      poly(ctx, [[hx - hr * 0.6, hy - hr * 0.6], [hx - hr * 0.45, hy - hr * 1.3], [hx - hr * 0.1, hy - hr * 0.85]], a.c1);
      poly(ctx, [[hx + hr * 0.1, hy - hr * 0.85], [hx + hr * 0.4, hy - hr * 1.3], [hx + hr * 0.55, hy - hr * 0.6]], a.c1);
      break;
    default: break;
  }
}

function beak(a: A, t: B, hx: number, hy: number, hr: number): void {
  const { ctx } = a;
  const has = a.has;
  switch (t.beak) {
    case 'hook':
      poly(ctx, [[hx + hr * 0.6, hy - hr * 0.3], [hx + hr * 1.6, hy + hr * 0.2], [hx + hr * 1.3, hy + hr * 0.7], [hx + hr * 0.7, hy + hr * 0.4]], t.beakCol);
      poly(ctx, [[hx + hr * 1.3, hy + hr * 0.2], [hx + hr * 1.65, hy + hr * 0.2], [hx + hr * 1.3, hy + hr * 0.8]], '#3a3228');
      break;
    case 'toucan': {
      const bl = hr * 3.0;
      blob(ctx, [[hx + hr * 0.4, hy - hr * 0.4], [hx + bl * 0.6, hy - hr * 0.5], [hx + bl, hy + hr * 0.1], [hx + bl * 0.6, hy + hr * 0.7], [hx + hr * 0.4, hy + hr * 0.5]], t.beakCol, 'rgba(40,24,10,0.3)');
      stroke(ctx, [[hx + hr * 0.5, hy + hr * 0.1], [hx + bl * 0.95, hy + hr * 0.1]], 'rgba(0,0,0,0.3)', 0.8);
      ball(ctx, hx + bl * 0.95, hy - hr * 0.1, hr * 0.15, has('toucan') ? '#2a2a2a' : '#c03a30', 0);
      if (has('hornbill')) poly(ctx, [[hx + hr * 0.6, hy - hr * 0.45], [hx + bl * 0.6, hy - hr * 0.5], [hx + bl * 0.45, hy - hr * 1.0], [hx + hr * 0.8, hy - hr * 0.8]], '#e8a020');
      break;
    }
    case 'parrot':
      oval(ctx, hx + hr * 0.3, hy + hr * 0.1, hr * 0.5, hr * 0.45, has('macaw') ? '#f6f2e8' : has('cockatiel') ? '#f2c22a' : has('budgerigar') ? '#f2d83a' : a.light, 0);
      poly(ctx, [[hx + hr * 0.7, hy - hr * 0.5], [hx + hr * 1.5, hy - hr * 0.1], [hx + hr * 1.4, hy + hr * 0.6], [hx + hr * 1.0, hy + hr * 0.2], [hx + hr * 0.6, hy + hr * 0.5]], t.beakCol);
      poly(ctx, [[hx + hr * 0.6, hy + hr * 0.3], [hx + hr * 1.35, hy + hr * 0.45], [hx + hr * 1.0, hy + hr * 0.9]], '#2a2a2a');
      break;
    case 'dagger':
      poly(ctx, [[hx + hr * 0.6, hy - hr * 0.3], [hx + hr * (has('roadrunner') ? 2.1 : 2.3), hy + hr * 0.12], [hx + hr * 0.6, hy + hr * 0.6]], t.beakCol);
      break;
    case 'puffin':
      poly(ctx, [[hx + hr * 0.5, hy - hr * 0.45], [hx + hr * 1.85, hy + hr * 0.1], [hx + hr * 0.6, hy + hr * 0.75]], '#f06a28');
      poly(ctx, [[hx + hr * 0.5, hy - hr * 0.45], [hx + hr * 0.95, hy - hr * 0.25], [hx + hr * 0.95, hy + hr * 0.5], [hx + hr * 0.6, hy + hr * 0.75]], '#8aa8b8');
      stroke(ctx, [[hx + hr * 1.1, hy - hr * 0.15], [hx + hr * 1.1, hy + hr * 0.45]], '#f2c22a', Math.max(1, hr * 0.14));
      break;
    case 'kiwi':
      stroke(ctx, [[hx + hr * 0.5, hy + hr * 0.1], [hx + hr * 1.9, hy + hr * 0.6], [hx + hr * 2.5, hy + hr * 1.0]], t.beakCol, Math.max(1.2, hr * 0.32));
      break;
    case 'hummer':
      stroke(ctx, [[hx + hr * 0.6, hy + hr * 0.1], [hx + hr * 3.2, hy + hr * 0.3]], '#2a2a2a', Math.max(0.8, hr * 0.14));
      break;
    case 'short':
      poly(ctx, [[hx + hr * 0.65, hy - hr * 0.25], [hx + hr * 1.4, hy + hr * 0.1], [hx + hr * 0.7, hy + hr * 0.4]], t.beakCol);
      break;
    default:
      poly(ctx, [[hx + hr * 0.7, hy - hr * 0.25], [hx + hr * 1.7, hy + hr * 0.1], [hx + hr * 0.7, hy + hr * 0.4]], t.beakCol);
  }
}
