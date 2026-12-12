// Small furry mammals with a drawing of their own: the sitters (squirrel, chipmunk, hamster, rabbit, hare, meerkat, prairie dog,
// marmot, chinchilla, quokka, sugar glider) sit up on their haunches; the low ones (guinea pig, capybara, beaver, muskrat, raccoon,
// bilby, opossum, skunk) walk on four short legs. Everything faces right; the origin is the ground under the animal.
import { type A, eye, groundShadow, zzz } from './animal-kit';
import { type Pt, ball, blob, curve, mix, oval, poly, shade, stroke, taper } from './kit';

type Ears = 'none' | 'small' | 'round' | 'big' | 'long' | 'tuft' | 'point';
type TailK = 'none' | 'stub' | 'bushy-up' | 'bushy-low' | 'thin' | 'flat' | 'ring' | 'cotton' | 'fluff' | 'rat' | 'long-bush' | 'skunk';

interface C {
  pose: 'sit' | 'low';
  /** body height and width (sit) / length and height (low), in L units */
  bh: number;
  bw: number;
  hr: number;
  ears: Ears;
  el: number;
  tail: TailK;
  tl: number;
  snout: number;
  cheeks: number;
  teeth: boolean;
  legs: number;
  col2?: string;
  belly: string;
  face?: string;
  mask?: string;
  stripes?: string;
  lean?: number;
  hop?: boolean;
  holds?: boolean;
  smile?: boolean;
  glider?: boolean;
  earCol?: string;
  noseCol?: string;
}

function cfgFor(a: A): C {
  const { has } = a;
  const c: C = { pose: 'sit', bh: 0.62, bw: 0.5, hr: 0.2, ears: 'round', el: 0.2, tail: 'stub', tl: 0.3, snout: 0.5, cheeks: 0, teeth: false, legs: 0.08, belly: a.belly, noseCol: '#e48e98' };
  if (has('rabbit', 'hare')) {
    const hare = has('hare');
    Object.assign(c, { bh: hare ? 0.66 : 0.58, bw: hare ? 0.46 : 0.52, hr: hare ? 0.17 : 0.18, ears: 'long', el: hare ? 0.52 : 0.42, tail: 'cotton', tl: 0.1, snout: 0.5, cheeks: 0.4, hop: true, lean: 0.3, teeth: true });
    c.belly = mix(a.c1, '#ffffff', 0.7);
    if (has('arctic')) { c.earCol = '#e8e4e0'; }
    if (has('snowshoe', 'brown')) c.col2 = shade(a.c1, 0.55);
  } else if (has('squirrel')) {
    Object.assign(c, { bh: 0.6, bw: 0.42, hr: 0.17, ears: 'tuft', el: 0.1, tail: 'bushy-up', tl: 0.95, snout: 0.45, cheeks: 0.2, holds: true, lean: 0.35, teeth: true });
    c.belly = '#f6ead4';
  } else if (has('chipmunk')) {
    Object.assign(c, { bh: 0.55, bw: 0.42, hr: 0.2, ears: 'round', el: 0.1, tail: 'bushy-up', tl: 0.7, snout: 0.45, cheeks: 0.7, holds: true, lean: 0.3, stripes: '#2c1c10' });
    c.belly = '#f6ead4';
  } else if (has('hamster')) {
    Object.assign(c, { bh: 0.56, bw: 0.6, hr: 0.22, ears: 'round', el: 0.1, tail: 'stub', tl: 0.1, snout: 0.35, cheeks: 1, holds: true, lean: 0.25, face: '#f4ecdc' });
    c.belly = a.c2;
  } else if (has('chinchilla')) {
    Object.assign(c, { bh: 0.62, bw: 0.58, hr: 0.22, ears: 'big', el: 0.3, tail: 'long-bush', tl: 0.55, snout: 0.35, cheeks: 0.3, holds: true, lean: 0.25 });
    c.belly = '#f4f1ec';
  } else if (has('prairie-dog')) {
    Object.assign(c, { bh: 0.7, bw: 0.5, hr: 0.2, ears: 'small', el: 0.1, tail: 'stub', tl: 0.15, snout: 0.45, cheeks: 0.3, holds: true, lean: 0.1, teeth: true });
    c.belly = mix(a.c1, '#fff4dc', 0.6);
    c.face = mix(a.c1, '#fff4dc', 0.5);
  } else if (has('marmot')) {
    Object.assign(c, { bh: 0.62, bw: 0.7, hr: 0.22, ears: 'small', el: 0.1, tail: 'bushy-low', tl: 0.35, snout: 0.5, cheeks: 0.3, holds: true, lean: 0.2, teeth: true });
    c.belly = mix(a.c1, '#fff0d0', 0.45);
    c.face = '#f2e6cc';
    c.col2 = shade(a.c1, 0.6);
  } else if (has('meerkat')) {
    Object.assign(c, { bh: 0.9, bw: 0.4, hr: 0.17, ears: 'small', el: 0.08, tail: 'thin', tl: 0.55, snout: 0.8, cheeks: 0, lean: 0.08, mask: '#3a2a1e', holds: true });
    c.belly = mix(a.c1, '#f6e8cc', 0.6);
    c.face = '#f0e2c6';
    c.stripes = shade(a.c1, 0.6);
  } else if (has('quokka')) {
    Object.assign(c, { bh: 0.72, bw: 0.55, hr: 0.2, ears: 'round', el: 0.12, tail: 'thin', tl: 0.45, snout: 0.5, cheeks: 0.4, hop: true, holds: true, lean: 0.25, smile: true, noseCol: '#3a2a24' });
    c.belly = mix(a.c1, '#f2e2c8', 0.55);
  } else if (has('sugar-glider')) {
    Object.assign(c, { bh: 0.5, bw: 0.4, hr: 0.2, ears: 'big', el: 0.2, tail: 'fluff', tl: 0.9, snout: 0.35, cheeks: 0.1, glider: true, lean: 0.3, stripes: '#3a3a3e' });
    c.belly = '#f4f0ea';
    c.face = '#ece8e2';
  } else if (has('guinea')) {
    Object.assign(c, { pose: 'low', bh: 0.45, bw: 0.74, hr: 0.22, ears: 'small', el: 0.1, tail: 'none', snout: 0.4, cheeks: 0.3, legs: 0.05, teeth: false });
    c.col2 = a.c2;
    c.face = mix(a.c1, '#fff', 0.5);
  } else if (has('capybara')) {
    Object.assign(c, { pose: 'low', bh: 0.5, bw: 1.0, hr: 0.25, ears: 'small', el: 0.06, tail: 'none', snout: 0.8, cheeks: 0, legs: 0.12, teeth: false });
    c.belly = mix(a.c1, '#f0dcb4', 0.4);
  } else if (has('beaver')) {
    Object.assign(c, { pose: 'low', bh: 0.52, bw: 0.84, hr: 0.26, ears: 'small', el: 0.06, tail: 'flat', tl: 0.6, snout: 0.45, cheeks: 0.4, legs: 0.08, teeth: true });
    c.belly = mix(a.c1, '#e8d0a8', 0.3);
  } else if (has('muskrat')) {
    Object.assign(c, { pose: 'low', bh: 0.42, bw: 0.74, hr: 0.2, ears: 'small', el: 0.05, tail: 'rat', tl: 0.8, snout: 0.4, cheeks: 0.4, legs: 0.07, teeth: false });
    c.belly = mix(a.c1, '#c8b49c', 0.5);
  } else if (has('raccoon')) {
    Object.assign(c, { pose: 'low', bh: 0.5, bw: 0.8, hr: 0.21, ears: 'round', el: 0.1, tail: 'ring', tl: 0.65, snout: 0.7, cheeks: 0.2, legs: 0.13, mask: '#2a2622', face: '#f2eee6' });
    c.col2 = '#2a2622';
    c.noseCol = '#241a18';
  } else if (has('skunk')) {
    Object.assign(c, { pose: 'low', bh: 0.4, bw: 0.76, hr: 0.18, ears: 'round', el: 0.08, tail: 'skunk', tl: 0.9, snout: 0.6, cheeks: 0, legs: 0.1, stripes: '#ffffff' });
    c.noseCol = '#e0a0a8';
  } else if (has('bilby')) {
    Object.assign(c, { pose: 'low', bh: 0.4, bw: 0.74, hr: 0.19, ears: 'big', el: 0.42, tail: 'long-bush', tl: 0.8, snout: 1.1, cheeks: 0, legs: 0.13 });
    c.belly = '#f6f0e6';
    c.col2 = '#2a2428';
  } else if (has('opossum')) {
    Object.assign(c, { pose: 'low', bh: 0.4, bw: 0.76, hr: 0.19, ears: 'round', el: 0.12, tail: 'rat', tl: 0.85, snout: 1.0, cheeks: 0, legs: 0.1, face: '#f2eee6', earCol: '#2a2428' });
    c.noseCol = '#f0b0b0';
  } else {
    Object.assign(c, { pose: 'low', bh: 0.46, bw: 0.8, tail: 'rat', tl: 0.7 });
  }
  return c;
}

/** Ears of one head at (x, y) with radius r; `far` ones are darker and set a bit back. */
function earsFor(a: A, c: C, x: number, y: number, r: number, far: boolean, tilt: number): void {
  const { ctx, L } = a;
  if (c.ears === 'none') return;
  const col = far ? shade(c.earCol ?? a.c1, 0.78) : (c.earCol ?? a.c1);
  const inner = far ? '#c88890' : '#eaa0a8';
  const dx = far ? -r * 0.55 : -r * 0.05;
  switch (c.ears) {
    case 'long': {
      const len = c.el * L;
      const tipx = x + dx - len * (0.35 + tilt * 0.4);
      const tipy = y - r * 0.5 - len * (0.95 - tilt * 0.3);
      taper(ctx, [x + dx + r * 0.1, y - r * 0.55], [tipx, tipy], r * 0.62, r * 0.3, col);
      taper(ctx, [x + dx + r * 0.05, y - r * 0.6], [tipx + r * 0.05, tipy + r * 0.25], r * 0.28, r * 0.14, inner);
      if (a.has('hare') && !a.has('arctic')) ball(ctx, tipx, tipy, r * 0.28, '#2a2220', 0);
      if (a.has('arctic')) ball(ctx, tipx, tipy, r * 0.26, '#2a2220', 0);
      break;
    }
    case 'big': {
      const k = c.el * L;
      const ex = x + dx - r * 0.1;
      const ey = y - r * 0.8 - k * 0.3;
      oval(ctx, ex, ey, r * 0.55, Math.max(r * 0.7, k * 0.7), col, -0.15);
      oval(ctx, ex + r * 0.04, ey + r * 0.05, r * 0.3, Math.max(r * 0.45, k * 0.45), a.has('bilby') ? '#f0b8b4' : inner, -0.15);
      if (a.has('chinchilla')) oval(ctx, ex, ey, r * 0.55, Math.max(r * 0.7, k * 0.7), 'rgba(0,0,0,0.12)', -0.15);
      break;
    }
    case 'tuft': {
      const ex = x + dx - r * 0.2;
      poly(ctx, [[ex - r * 0.35, y - r * 0.6], [ex - r * 0.15, y - r * 1.5], [ex + r * 0.5, y - r * 0.7]], col);
      stroke(ctx, [[ex - r * 0.15, y - r * 1.4], [ex - r * 0.2, y - r * 1.75]], shade(a.c1, 0.7), Math.max(0.8, r * 0.18));
      break;
    }
    case 'point':
      poly(ctx, [[x + dx - r * 0.4, y - r * 0.5], [x + dx - r * 0.2, y - r * 1.4], [x + dx + r * 0.5, y - r * 0.6]], col);
      break;
    case 'round': {
      const rr = r * (c.el > 0.1 ? 0.45 : 0.38);
      ball(ctx, x + dx - r * 0.1, y - r * 0.82, rr, col, 0.06);
      ball(ctx, x + dx - r * 0.1, y - r * 0.82, rr * 0.55, inner, 0);
      break;
    }
    default: {
      ball(ctx, x + dx - r * 0.15, y - r * 0.8, r * 0.28, col, 0);
    }
  }
}

/** A head at (x, y), radius r (pixels), facing right. */
function headAt(a: A, c: C, x: number, y: number, r: number, mouth: number, tilt = 0): void {
  const { ctx, L } = a;
  earsFor(a, c, x, y, r, true, tilt);
  // skull
  oval(ctx, x, y, r * 1.0, r * 0.92, a.c1);
  ball(ctx, x - r * 0.15, y - r * 0.3, r * 0.5, 'rgba(255,255,255,0.08)', 0);
  // lighter face / cheeks
  if (c.face) oval(ctx, x + r * 0.45, y + r * 0.2, r * 0.7, r * 0.6, c.face);
  // snout
  const sl = c.snout;
  const snCol = c.face ?? mix(a.c1, '#fff4e0', 0.28);
  blob(ctx, [[x + r * 0.2, y - r * 0.15], [x + r * (0.6 + sl * 0.5), y - r * 0.1], [x + r * (0.95 + sl * 0.7), y + r * 0.18], [x + r * (0.9 + sl * 0.6), y + r * 0.55], [x + r * 0.3, y + r * 0.6]], snCol, false);
  // cheeks puffed out
  if (c.cheeks > 0) oval(ctx, x + r * 0.3, y + r * 0.5, r * (0.45 + 0.35 * c.cheeks), r * (0.38 + 0.2 * c.cheeks), mix(a.c1, '#fff4e0', 0.35), 0);
  if (c.mask) {
    if (a.has('raccoon')) {
      oval(ctx, x + r * 0.25, y - r * 0.02, r * 0.78, r * 0.3, c.mask, -0.1);
      oval(ctx, x + r * 0.3, y - r * 0.6, r * 0.5, r * 0.12, '#f4f0e8', 0);
    } else {
      oval(ctx, x + r * 0.3, y - r * 0.02, r * 0.38, r * 0.32, c.mask, 0);
    }
  }
  // nose
  const nx = x + r * (1.0 + sl * 0.7);
  ball(ctx, nx, y + r * 0.22, Math.max(0.9, r * 0.17), c.noseCol ?? '#e48e98', 0);
  // mouth and teeth
  stroke(ctx, [[nx - r * 0.05, y + r * 0.38], [x + r * (0.7 + sl * 0.2), y + r * 0.52 + mouth * r * 0.2]], 'rgba(50,25,20,0.55)', Math.max(0.6, r * 0.05));
  if (c.smile) stroke(ctx, [[x + r * 0.6, y + r * 0.5], [x + r * 0.35, y + r * 0.62], [x + r * 0.1, y + r * 0.45]], 'rgba(50,25,20,0.55)', Math.max(0.6, r * 0.07));
  if (c.teeth && !a.blink) {
    const tx = x + r * (0.7 + sl * 0.3);
    const tcol = a.has('beaver') ? '#f09a3a' : '#fffbe8';
    poly(ctx, [[tx, y + r * 0.42], [tx + r * 0.2, y + r * 0.44], [tx + r * 0.2, y + r * 0.78], [tx, y + r * 0.75]], tcol);
  }
  // eye
  eye(a, x + r * 0.42, y - r * (a.has('meerkat') ? 0.0 : 0.08), Math.max(1, r * (c.ears === 'big' || c.glider ? 0.24 : 0.19)));
  if (c.glider) oval(ctx, x + r * 0.42, y - r * 0.08, r * 0.38, r * 0.34, 'rgba(0,0,0,0.2)', 0);
  if (c.stripes && a.has('chipmunk')) {
    stroke(ctx, [[x - r * 0.8, y - r * 0.55], [x + r * 0.1, y - r * 0.6]], c.stripes, Math.max(0.7, r * 0.13));
    stroke(ctx, [[x - r * 0.8, y - r * 0.12], [x + r * 0.15, y - r * 0.1]], c.stripes, Math.max(0.7, r * 0.15));
    stroke(ctx, [[x - r * 0.7, y - r * 0.34], [x + r * 0.2, y - r * 0.34]], '#f4e8d0', Math.max(0.7, r * 0.14));
  }
  if (c.stripes && a.has('glider')) stroke(ctx, [[x - r * 0.9, y - r * 0.6], [x + r * 0.1, y - r * 0.8], [x + r * 0.5, y - r * 0.3]], c.stripes, Math.max(0.8, r * 0.15));
  if (c.stripes && a.has('skunk')) stroke(ctx, [[x - r * 0.4, y - r * 0.8], [x + r * 0.5, y - r * 0.1], [x + r * 1.0, y + r * 0.2]], c.stripes, Math.max(1, r * 0.25));
  if (a.has('meerkat')) {
    // dark ears and a light, pointed muzzle
    oval(ctx, x - r * 0.1, y - r * 0.85, r * 0.3, r * 0.3, c.stripes ?? '#5a4a3a', 0);
  }
  earsFor(a, c, x, y, r, false, tilt);
  void L;
}

/** Whiskers on a head at small sizes are too fine; only drawn when the head is big enough. */
function whiskers(a: A, x: number, y: number, r: number, sl: number): void {
  if (r < 3.6) return;
  const nx = x + r * (0.8 + sl * 0.5);
  for (const dy of [-0.12, 0.1]) stroke(a.ctx, [[nx - r * 0.1, y + r * 0.3], [nx + r * 0.45, y + r * (0.2 + dy * 2)]], 'rgba(255,255,255,0.5)', 0.4);
}

/** The tail, behind the body: a base point and a few extra numbers for the shapes. */
function tailAt(a: A, c: C, bx: number, by: number, u: number): void {
  const { ctx } = a;
  const sw = Math.sin(a.t * (a.walk ? 8 : 1.7) + a.seed * 7);
  const tl = c.tl * u;
  const col = a.c1;
  const tip = c.col2 ?? shade(a.c1, 0.6);
  const ribbon = (pts: Pt[], w: number[], fill: string): void => {
    const left: Pt[] = [];
    const right: Pt[] = [];
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      const q = pts[Math.min(pts.length - 1, i + 1)];
      const o = pts[Math.max(0, i - 1)];
      const dx = q[0] - o[0];
      const dy = q[1] - o[1];
      const d = Math.hypot(dx, dy) || 1;
      left.push([p[0] - (dy / d) * w[i], p[1] + (dx / d) * w[i]]);
      right.push([p[0] + (dy / d) * w[i], p[1] - (dx / d) * w[i]]);
    }
    blob(ctx, [...left, ...right.reverse()], fill, false);
  };
  switch (c.tail) {
    case 'none': return;
    case 'stub': ball(ctx, bx - u * 0.02, by, Math.max(1.3, u * 0.07), shade(col, 0.92), 0); return;
    case 'cotton': ball(ctx, bx - u * 0.02, by - u * 0.02, Math.max(1.6, u * 0.09), '#fbf8f2', 0.1); return;
    case 'bushy-up': {
      const w = sw * u * 0.04;
      const pts: Pt[] = [[bx, by], [bx - tl * 0.35, by - tl * 0.1], [bx - tl * 0.45, by - tl * 0.55 + w], [bx - tl * 0.25, by - tl * 0.95 + w * 1.5], [bx + tl * 0.05, by - tl * 1.05 + w * 2]];
      ribbon(pts, [u * 0.05, u * 0.1, u * 0.14, u * 0.15, u * 0.1], col);
      if (a.has('squirrel')) ribbon([pts[2], pts[3], pts[4]], [u * 0.06, u * 0.08, u * 0.05], mix(col, '#fff4e0', 0.45));
      if (a.has('chipmunk')) {
        stroke(ctx, [pts[1], pts[2], pts[3]], shade(col, 0.6), Math.max(0.8, u * 0.05));
      }
      return;
    }
    case 'bushy-low': {
      const pts: Pt[] = [[bx, by], [bx - tl * 0.5, by + tl * 0.1], [bx - tl * 1.0, by + tl * 0.15 + sw]];
      ribbon(pts, [u * 0.06, u * 0.1, u * 0.07], col);
      return;
    }
    case 'long-bush': {
      const pts: Pt[] = [[bx, by], [bx - tl * 0.4, by + tl * 0.15 + sw * 0.5], [bx - tl * 0.85, by + tl * 0.05 + sw]];
      if (a.has('bilby')) {
        ribbon(pts, [u * 0.05, u * 0.07, u * 0.05], '#d8d2cc');
        ribbon([pts[0], pts[1]], [u * 0.045, u * 0.06], '#2a2428');
        ball(ctx, pts[2][0], pts[2][1], u * 0.07, '#fbf8f2', 0);
      } else {
        const p2: Pt[] = [[bx, by], [bx - tl * 0.35, by + tl * 0.4], [bx - tl * 0.55, by + tl * 0.85 + sw]];
        ribbon(p2, [u * 0.07, u * 0.12, u * 0.09], col);
      }
      return;
    }
    case 'fluff': {
      const pts: Pt[] = [[bx, by], [bx - tl * 0.3, by + tl * 0.25], [bx - tl * 0.55, by + tl * 0.6], [bx - tl * 0.5 + sw, by + tl * 0.95]];
      ribbon(pts, [u * 0.04, u * 0.09, u * 0.1, u * 0.07], col);
      ribbon([pts[2], pts[3]], [u * 0.08, u * 0.06], '#3a3a3e');
      return;
    }
    case 'thin': {
      const pts: Pt[] = [[bx, by], [bx - tl * 0.5, by + tl * 0.3 + sw * 0.5], [bx - tl * 0.95, by + tl * 0.35]];
      curve(ctx, pts, shade(col, 0.85), Math.max(1.2, u * 0.06));
      ball(ctx, pts[2][0], pts[2][1], Math.max(0.9, u * 0.04), '#2a2018', 0);
      return;
    }
    case 'rat': {
      const pts: Pt[] = [[bx, by], [bx - tl * 0.4, by + tl * 0.3 + sw * 0.5], [bx - tl * 0.8, by + tl * 0.1 - sw], [bx - tl, by + tl * 0.4]];
      curve(ctx, pts, a.has('opossum') ? '#e8b0aa' : shade(mix(a.c1, '#6a5a50', 0.5), 0.85), Math.max(1.1, u * 0.05));
      return;
    }
    case 'flat': {
      const px = bx - tl * 0.55;
      const py = -tl * 0.13 + sw * 0.3;
      oval(ctx, px, py, tl * 0.62, tl * 0.15, '#4a3828', -0.12);
      for (const k of [-0.3, 0, 0.3]) stroke(ctx, [[px + tl * k - tl * 0.1, py - tl * 0.06], [px + tl * k + tl * 0.1, py + tl * 0.07]], 'rgba(255,255,255,0.14)', 0.7);
      curve(ctx, [[bx, by + 1], [bx - tl * 0.25, py - 1]], '#4a3828', Math.max(1.6, u * 0.07));
      return;
    }
    case 'ring': {
      const pts: Pt[] = [[bx, by], [bx - tl * 0.45, by - tl * 0.05 + sw], [bx - tl * 0.9, by + tl * 0.15 + sw * 1.5]];
      ribbon(pts, [u * 0.07, u * 0.1, u * 0.08], mix(a.c1, '#e8e2d8', 0.4));
      for (const t of [0.3, 0.55, 0.8]) {
        const x = bx - tl * t;
        const y = by + (t * 0.15 + (t - 0.4) * 0.03) * tl + sw * t;
        stroke(ctx, [[x, y - u * 0.09], [x - u * 0.01, y + u * 0.09]], '#2a2622', Math.max(1.2, u * 0.06));
      }
      ball(ctx, pts[2][0], pts[2][1], u * 0.075, '#2a2622', 0);
      return;
    }
    case 'skunk': {
      // a big plume that curves up over the back
      const w = sw * u * 0.03;
      const pts: Pt[] = [[bx, by], [bx - tl * 0.35, by - tl * 0.1], [bx - tl * 0.5, by - tl * 0.5 + w], [bx - tl * 0.3, by - tl * 0.85 + w * 1.5], [bx + tl * 0.1, by - tl * 0.9 + w * 2]];
      ribbon(pts, [u * 0.06, u * 0.13, u * 0.17, u * 0.15, u * 0.09], '#201c20');
      ribbon([pts[1], pts[2], pts[3], pts[4]], [u * 0.04, u * 0.06, u * 0.06, u * 0.04], '#ffffff');
      return;
    }
  }
  void tip;
}

function hindFoot(a: A, x: number, y: number, rx: number, col: string): void {
  oval(a.ctx, x, y - rx * 0.18, rx, Math.max(0.9, rx * 0.38), col, 0);
}

/** The sitters. */
function sitter(a: A, c: C): void {
  const { ctx, L } = a;
  const u = L * 1.2;
  const ph = a.t * 7;
  const hopT = a.walk ? Math.abs(Math.sin(ph)) : 0;
  const hopY = c.hop || !a.walk ? hopT * u * 0.28 : hopT * u * 0.1;
  const sleep = a.sleep;
  const eat = a.eat;
  groundShadow(a, u * 0.42, 0, 0.22 - hopY * 0.2 / u);
  if (c.glider && a.walk) return glide(a, c);
  const bh = c.bh * u * (sleep ? 0.72 : 1);
  const bw = c.bw * u;
  const lean = (c.lean ?? 0.2) + (eat ? 0.15 : 0) + (sleep ? 0.3 : 0) + (a.walk ? 0.12 : 0);
  const cx = -u * 0.02;
  const cy = -bh / 2 - u * 0.03 - hopY;
  const bobHead = Math.sin(a.t * 1.6 + a.seed * 6) * u * 0.006;
  // a sugar glider clings to a tree trunk
  if (c.glider) {
    stroke(ctx, [[cx + bw * 0.05, -u * 1.05], [cx + bw * 0.12, 0]], '#7a5230', u * 0.2);
    stroke(ctx, [[cx - bw * 0.02, -u * 1.0], [cx + bw * 0.05, -u * 0.1]], '#946a40', u * 0.06);
  }
  // tail behind
  const tb: Pt = [cx - bw * 0.42, cy + bh * 0.3];
  if (c.glider) tb[1] = cy + bh * 0.1;
  tailAt(a, c, tb[0], tb[1], u);
  const col = a.c1;
  // body (tilted egg)
  const ang = lean * 0.6;
  oval(ctx, cx, cy, bw / 2, bh / 2, col, ang);
  // belly
  oval(ctx, cx + bw * 0.16, cy + bh * 0.08, bw * 0.3, bh * 0.38, c.belly, ang);
  if (c.stripes && a.has('chipmunk')) {
    for (const dx of [-0.12, 0.0]) stroke(ctx, [[cx + bw * dx - bw * 0.1, cy - bh * 0.42], [cx + bw * dx - bw * 0.3, cy + bh * 0.2]], c.stripes, Math.max(0.8, u * 0.05));
  }
  if (c.stripes && a.has('meerkat')) {
    for (const dy of [-0.2, 0.05, 0.3]) stroke(ctx, [[cx - bw * 0.46, cy + bh * dy], [cx - bw * 0.18, cy + bh * dy + bh * 0.04]], c.stripes, Math.max(0.8, u * 0.05));
  }
  if (c.stripes && a.has('glider')) {
    stroke(ctx, [[cx + bw * 0.1, cy - bh * 0.5], [cx - bw * 0.2, cy - bh * 0.1], [cx - bw * 0.4, cy + bh * 0.3]], c.stripes, Math.max(1, u * 0.06));
    // the folded gliding skin: a soft frill from arm to leg
    blob(ctx, [[cx + bw * 0.3, cy - bh * 0.1], [cx + bw * 0.62, cy + bh * 0.05], [cx + bw * 0.58, cy + bh * 0.4], [cx + bw * 0.1, cy + bh * 0.46], [cx - bw * 0.1, cy + bh * 0.3]], mix(col, '#ffffff', 0.18), 'rgba(40,30,40,0.3)');
    stroke(ctx, [[cx + bw * 0.3, cy], [cx + bw * 0.5, cy + bh * 0.3]], 'rgba(0,0,0,0.12)', 0.8);
  }
  if (c.col2 && a.has('hare') && !a.has('arctic')) oval(ctx, cx - bw * 0.05, cy - bh * 0.25, bw * 0.35, bh * 0.12, c.col2, ang);
  // haunch
  const hx = cx - bw * 0.12;
  const hy = cy + bh * 0.32;
  oval(ctx, hx, hy, bw * 0.38, bh * 0.28, shade(col, 0.93), 0.1);
  // hind foot
  const footCol = shade(col, 0.8);
  const footLen = (a.has('hare', 'rabbit') ? 0.2 : a.has('quokka') ? 0.17 : 0.13) * u;
  const swing = a.walk ? Math.sin(ph) * u * 0.05 : 0;
  hindFoot(a, cx + bw * 0.18 + swing, -hopY * 0.2, footLen, footCol);
  // head
  const r = c.hr * u;
  const hdx = cx + bw * 0.3 + lean * r * 0.5;
  const eatDrop = eat ? bh * 0.38 + Math.sin(a.t * 6) * r * 0.06 : 0;
  const hdy = cy - bh * 0.5 - r * 0.4 + eatDrop + (sleep ? bh * 0.2 : 0) + bobHead;
  // neck blend
  oval(ctx, hdx - r * 0.4, hdy + r * 0.7, r * 0.8, r * 0.9, col, 0.4);
  headAt(a, c, hdx, hdy, r, eat ? Math.abs(Math.sin(a.t * 6)) : 0);
  whiskers(a, hdx, hdy, r, c.snout);
  // arms
  const sx = cx + bw * 0.32;
  const sy = cy - bh * 0.05;
  const armCol = shade(col, 0.88);
  if (c.holds && (eat || !a.walk)) {
    const px = hdx + r * 0.75;
    const py = hdy + r * (eat ? 0.85 : 1.25);
    curve(ctx, [[sx, sy], [sx + r * 0.4, sy + r * 0.5], [px, py]], armCol, Math.max(1.3, u * 0.07));
    ball(ctx, px, py, Math.max(0.9, u * 0.045), shade(col, 0.95), 0);
    if (eat) ball(ctx, px + r * 0.2, py - r * 0.1, Math.max(1, u * 0.05), a.has('squirrel') ? '#b08850' : '#e0c870', 0);
  } else {
    const fx = sx + u * 0.1 + (a.walk ? Math.sin(ph + 1.5) * u * 0.04 : 0);
    const fy = sy + bh * (a.has('meerkat') ? 0.3 : 0.4);
    curve(ctx, [[sx, sy], [sx + u * 0.05, sy + bh * 0.2], [fx, fy]], armCol, Math.max(1.3, u * 0.07));
    ball(ctx, fx, fy, Math.max(0.9, u * 0.045), armCol, 0);
  }
  if (sleep) zzz(a, hdx + r * 1.2, hdy - r, Math.max(2, u * 0.1));
}

/** The sugar glider leaps with its skin flaps spread. */
function glide(a: A, c: C): void {
  const { ctx, L } = a;
  const u = L;
  const wob = Math.sin(a.t * 3) * u * 0.05;
  const cy = -u * 0.62 + wob;
  const col = a.c1;
  tailAt(a, { ...c, tail: 'fluff' }, -u * 0.35, cy, u);
  // the flap, a wide shape between the arms and legs
  blob(ctx, [[-u * 0.3, cy - u * 0.02], [-u * 0.05, cy - u * 0.38], [u * 0.3, cy - u * 0.34], [u * 0.45, cy - u * 0.1], [u * 0.3, cy + u * 0.34], [-u * 0.05, cy + u * 0.38], [-u * 0.28, cy + u * 0.12]], mix(col, '#ffffff', 0.12), 'rgba(40,30,40,0.3)');
  stroke(ctx, [[-u * 0.1, cy], [u * 0.2, cy - u * 0.3]], 'rgba(0,0,0,0.12)', 1);
  stroke(ctx, [[-u * 0.1, cy], [u * 0.2, cy + u * 0.3]], 'rgba(0,0,0,0.12)', 1);
  oval(ctx, 0, cy, u * 0.3, u * 0.13, c.belly, 0);
  stroke(ctx, [[-u * 0.3, cy - u * 0.03], [u * 0.1, cy - u * 0.03]], '#3a3a3e', Math.max(0.9, u * 0.05));
  headAt(a, c, u * 0.34, cy - u * 0.05, c.hr * u, 0);
  groundShadow(a, u * 0.3, 0, 0.1);
}

/** The ones on four short legs. */
function lowOne(a: A, c: C): void {
  const { ctx, L } = a;
  const u = L * 1.2;
  const ph = a.t * 8;
  const sleep = a.sleep;
  const eat = a.eat;
  const bl = c.bw * u;
  const bh = c.bh * u * (sleep ? 0.8 : 1);
  const legH = sleep ? c.legs * u * 0.2 : c.legs * u;
  const bob = a.walk ? Math.abs(Math.sin(ph)) * u * 0.02 : 0;
  const cy = -legH - bh / 2 - bob + (sleep ? u * 0.02 : 0);
  groundShadow(a, bl * 0.58, 0, 0.22);
  const col = a.c1;
  // tail
  tailAt(a, c, -bl * 0.47, cy + (a.has('skunk', 'raccoon') ? 0 : bh * 0.1), u);
  // far legs
  const leg = (x: number, far: boolean, off: number): void => {
    if (sleep) return;
    const s = a.walk ? Math.sin(ph + off) : 0;
    const lift = a.walk ? Math.max(0, Math.cos(ph + off)) * u * 0.04 : 0;
    const fx = x + s * u * 0.08;
    const colL = far ? shade(col, 0.7) : shade(col, 0.88);
    taper(ctx, [x, cy + bh * 0.25], [fx, -lift - 0.5], u * 0.1, u * 0.07, colL);
    oval(ctx, fx + u * 0.03, -lift - u * 0.025, u * 0.075, u * 0.04, shade(colL, 0.85), 0);
  };
  leg(bl * 0.3, true, Math.PI);
  leg(-bl * 0.3, true, 0);
  // body
  const pts: Pt[] = [[-bl * 0.5, cy - bh * 0.1], [-bl * 0.35, cy - bh * 0.5], [0, cy - bh * (a.has('raccoon', 'capybara') ? 0.55 : 0.5)], [bl * 0.32, cy - bh * 0.45], [bl * 0.5, cy - bh * 0.05], [bl * 0.4, cy + bh * 0.42], [0, cy + bh * 0.5], [-bl * 0.4, cy + bh * 0.4]];
  blob(ctx, pts, col, false);
  oval(ctx, 0, cy + bh * 0.32, bl * 0.38, bh * 0.15, c.belly, 0);
  // markings
  if (a.has('guinea') && c.col2) {
    oval(ctx, -bl * 0.2, cy - bh * 0.2, bl * 0.22, bh * 0.25, c.col2, 0.3);
    oval(ctx, bl * 0.12, cy + bh * 0.05, bl * 0.12, bh * 0.2, c.face ?? '#fff', 0.2);
  }
  if (a.has('skunk')) {
    for (const dy of [-0.3, -0.1]) stroke(ctx, [[bl * 0.38, cy + bh * dy - bh * 0.1], [-bl * 0.15, cy - bh * 0.42 - dy * bh * 0.2], [-bl * 0.48, cy - bh * 0.1 + dy * bh * 0.3]], '#ffffff', Math.max(1.1, u * 0.065));
  }
  if (a.has('raccoon')) oval(ctx, bl * 0.05, cy - bh * 0.15, bl * 0.35, bh * 0.3, shade(col, 0.88), 0);
  oval(ctx, -bl * 0.25, cy + bh * 0.08, bl * 0.2, bh * 0.28, shade(col, 0.94), 0.2);
  // near legs
  leg(bl * 0.3, false, 0);
  leg(-bl * 0.3, false, Math.PI);
  // head
  const r = c.hr * u;
  const hdx = bl * 0.46 + r * 0.25;
  const drop = eat ? bh * 0.45 + Math.sin(a.t * 6) * r * 0.05 : sleep ? bh * 0.1 : 0;
  const hdy = cy - bh * 0.08 + drop;
  oval(ctx, hdx - r * 0.6, hdy + r * 0.2, r * 0.9, r * 0.8, col, 0);
  const capy = a.has('capybara');
  if (capy) {
    // blocky head with the nose high up
    blob(ctx, [[hdx - r * 0.9, hdy - r * 0.7], [hdx + r * 0.3, hdy - r * 0.95], [hdx + r * 1.5, hdy - r * 0.55], [hdx + r * 1.7, hdy + r * 0.2], [hdx + r * 1.3, hdy + r * 0.8], [hdx - r * 0.6, hdy + r * 0.9]], col, false);
    oval(ctx, hdx + r * 1.3, hdy + r * 0.45, r * 0.5, r * 0.4, mix(col, '#f0dcb4', 0.3), 0);
    oval(ctx, hdx + r * 1.55, hdy - r * 0.4, r * 0.14, r * 0.1, '#2a1c14', -0.3);
    ball(ctx, hdx + r * 1.6, hdy + r * 0.0, r * 0.2, '#2a1c14', 0);
    eye(a, hdx + r * 0.45, hdy - r * 0.2, Math.max(1, r * 0.17));
    ball(ctx, hdx - r * 0.35, hdy - r * 0.85, r * 0.3, shade(col, 0.85), 0);
    stroke(ctx, [[hdx + r * 1.5, hdy + r * 0.6], [hdx + r * 0.8, hdy + r * 0.62]], 'rgba(50,25,20,0.6)', 0.7);
  } else {
    headAt(a, c, hdx, hdy, r, eat ? Math.abs(Math.sin(a.t * 6)) : 0);
    whiskers(a, hdx, hdy, r, c.snout);
  }
  if (sleep) zzz(a, hdx + r, hdy - r * 1.5, Math.max(2, u * 0.1));
}

export function critter(a: A): void {
  const c = cfgFor(a);
  if (c.pose === 'sit') sitter(a, c);
  else lowOne(a, c);
}
