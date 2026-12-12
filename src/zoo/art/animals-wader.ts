// Waterbirds with their own silhouettes: swans, geese and ducks that swim; storks, herons, cranes, ibises,
// spoonbills, flamingos, pelicans and the shoebill that stand.
import { type A, eye, groundShadow, zzz } from './animal-kit';
import { ball, blob, curve, mix, oval, poly, shade, stroke, taper } from './kit';
import { ripples } from './animals-sea';

type Kind = 'swan' | 'goose' | 'duck' | 'stork' | 'heron' | 'crane' | 'ibis' | 'spoon' | 'flam' | 'peli' | 'shoe';

function kindOf(a: A): Kind {
  const W = a.word;
  if (W('swan')) return 'swan';
  if (W('goose')) return 'goose';
  if (W('duck', 'mallard', 'teal')) return 'duck';
  if (W('stork')) return 'stork';
  if (W('heron', 'egret')) return 'heron';
  if (W('crane')) return 'crane';
  if (W('ibis')) return 'ibis';
  if (W('spoonbill')) return 'spoon';
  if (W('flamingo')) return 'flam';
  if (W('pelican')) return 'peli';
  if (W('shoebill')) return 'shoe';
  return 'heron';
}

const ORANGE = '#f0a02a';

function swimmer(a: A, kind: Kind): void {
  const { ctx, L } = a;
  const has = a.has;
  const bw = L * (kind === 'swan' ? 0.34 : kind === 'goose' ? 0.3 : 0.27);
  const cy = -bw * 0.45 + Math.sin(a.t * 1.6) * 0.5;
  ripples(a, bw * 1.9);
  const swan = kind === 'swan';
  const mallard = has('mallard');
  const mandarin = has('mandarin');
  const barhead = has('bar-headed');
  const white = swan || (kind === 'duck' && !mallard && !mandarin) || (kind === 'goose' && !barhead);
  const bodyCol = mallard ? '#a9a39a' : mandarin ? '#c8641e' : barhead ? '#a8a49c' : white ? '#f8f8f4' : a.c1;
  // tail
  poly(ctx, [[-bw * 1.0, cy - bw * 0.25], [-bw * 1.75, cy - bw * (swan ? 0.55 : 0.75)], [-bw * 0.6, cy + bw * 0.1]], mallard ? '#2a2a30' : shade(bodyCol, 0.92));
  // body above the water line
  ctx.save();
  ctx.beginPath(); ctx.rect(-bw * 3, -bw * 4, bw * 7, bw * 4 + 1); ctx.clip();
  oval(ctx, 0, cy, bw * 1.3, bw * 0.78, bodyCol, 0, 'rgba(0,0,0,0.18)');
  if (mallard) { oval(ctx, bw * 0.75, cy - bw * 0.05, bw * 0.6, bw * 0.55, '#8a5a3a', 0); oval(ctx, -bw * 0.9, cy - bw * 0.1, bw * 0.4, bw * 0.45, '#2a2a30', 0); }
  if (mandarin) { oval(ctx, bw * 0.75, cy, bw * 0.55, bw * 0.5, '#7a2a6a', 0); poly(ctx, [[-bw * 0.4, cy - bw * 0.3], [-bw * 0.1, cy - bw * 1.35], [bw * 0.3, cy - bw * 0.4]], '#f08a1a'); }
  // the folded wing
  blob(ctx, [[-bw * 0.9, cy - bw * 0.1], [-bw * 0.2, cy - bw * 0.55], [bw * 0.55, cy - bw * 0.2], [-bw * 0.2, cy + bw * 0.35]], mallard ? '#8e8a82' : mandarin ? '#d8772a' : white ? '#e4e6e8' : shade(bodyCol, 0.85), false);
  if (barhead) blob(ctx, [[-bw * 0.9, cy], [-bw * 0.3, cy + bw * 0.1], [bw * 0.1, cy + bw * 0.35], [-bw * 0.7, cy + bw * 0.4]], '#7a766e', false);
  ctx.restore();
  const dip = a.eat ? Math.max(0, Math.sin(a.t * 2)) : 0;
  const nL = swan ? bw * 2.6 : kind === 'goose' ? bw * 1.5 : bw * 0.8;
  const hx = bw * (swan ? 1.45 : 1.15) + dip * bw * 1.2;
  const hy = cy - nL * (1 - dip * 0.9) - bw * 0.2;
  const neckCol = mallard ? '#2a8a4a' : mandarin ? '#c8641e' : barhead ? '#f8f8f4' : white ? '#f8f8f4' : a.c1;
  if (swan) curve(ctx, [[bw * 0.8, cy - bw * 0.3], [bw * 1.5, cy - nL * 0.25], [bw * 0.7, cy - nL * 0.6], [bw * 1.2, cy - nL * 0.92], [hx - bw * 0.15, hy + bw * 0.1]], neckCol, bw * 0.4);
  else if (kind === 'goose') curve(ctx, [[bw * 0.8, cy - bw * 0.3], [bw * 1.4, cy - nL * 0.5], [hx - bw * 0.2, hy + bw * 0.2]], neckCol, bw * 0.42);
  else curve(ctx, [[bw * 0.8, cy - bw * 0.2], [hx - bw * 0.1, hy + bw * 0.2]], neckCol, bw * 0.6);
  if (mallard) stroke(ctx, [[bw * 0.95, cy - bw * 0.42], [bw * 1.05, cy - bw * 0.32]], '#f8f8f4', bw * 0.12);
  const hr = bw * (swan ? 0.3 : 0.4);
  ball(ctx, hx, hy, hr, mallard ? '#2a8a4a' : mandarin ? '#d8a050' : barhead ? '#f8f8f4' : neckCol, 0.1);
  if (barhead) { stroke(ctx, [[hx - hr * 0.5, hy - hr * 0.6], [hx - hr * 0.5, hy + hr * 0.4]], '#2a2a30', 1.3); stroke(ctx, [[hx - hr * 0.1, hy - hr * 0.8], [hx - hr * 0.1, hy + hr * 0.2]], '#2a2a30', 1.1); }
  if (mandarin) { stroke(ctx, [[hx + hr * 0.2, hy - hr * 0.5], [hx - hr * 0.9, hy - hr * 0.2]], '#fff', 1.2); poly(ctx, [[hx - hr * 0.6, hy - hr * 0.5], [hx - hr * 1.6, hy - hr * 0.2], [hx - hr * 0.6, hy + hr * 0.2]], '#f08a1a'); }
  // bill
  const bc = swan ? (has('trumpeter') ? '#202020' : ORANGE) : kind === 'goose' ? ORANGE : mallard ? '#e8d030' : mandarin ? '#e04a3a' : '#f2a020';
  const bl = swan ? 0.95 : kind === 'goose' ? 0.75 : 0.95;
  poly(ctx, [[hx + hr * 0.45, hy - hr * 0.25], [hx + hr * (0.45 + bl * 1.3), hy + hr * 0.2], [hx + hr * 0.4, hy + hr * 0.5]], bc);
  if (swan) { ball(ctx, hx + hr * 0.7, hy - hr * 0.25, hr * 0.28, '#1a1410', 0); stroke(ctx, [[hx + hr * 0.5, hy + hr * 0.05], [hx + hr * 1.4, hy + hr * 0.1]], '#1a1410', 0.9); }
  eye(a, hx + hr * 0.1, hy - hr * 0.2, Math.max(0.9, hr * 0.28), '#111');
  if (a.sleep) zzz(a, hx, hy - bw, 2);
}

export function waterbird(a: A): void {
  const kind = kindOf(a);
  if (kind === 'swan' || kind === 'goose' || kind === 'duck') { swimmer(a, kind); return; }
  const { ctx, L } = a;
  const has = a.has;
  const bw = L * (kind === 'peli' ? 0.34 : kind === 'shoe' ? 0.3 : 0.27);
  const legL = L * (kind === 'peli' ? 0.3 : kind === 'flam' ? 0.78 : kind === 'shoe' ? 0.42 : kind === 'ibis' ? 0.45 : kind === 'crane' ? 0.7 : kind === 'stork' ? 0.66 : 0.6);
  const ph = a.t * 5;
  const bob = a.walk ? Math.abs(Math.sin(ph)) * 1 : 0;
  const cy = -legL - bw * 0.45 - bob;
  groundShadow(a, bw * 1.2, 0, 0.18);
  // colours
  const sacred = has('sacred');
  const hadeda = has('hadeda');
  const redcrown = has('red-crowned');
  const common = has('common-crane');
  const sand = has('sandhill');
  const blueC = has('blue-crane');
  const brown = has('brown-pelican');
  let body = a.c1;
  if (kind === 'stork' || sacred || kind === 'spoon' || has('white')) body = '#f8f8f4';
  if (redcrown) body = '#f8f8f4';
  if (common) body = '#9ea4a8';
  if (sand) body = '#a6a39c';
  if (blueC) body = '#aab6c4';
  if (kind === 'flam') body = '#f08aa0';
  if (kind === 'shoe') body = '#7e8794';
  if (brown) body = '#8a7a6a';
  if (hadeda) body = '#7c6f62';
  const legCol = kind === 'flam' ? '#e0607a' : kind === 'stork' || redcrown || common || sand ? '#d03a2a' : kind === 'heron' ? '#d8b040' : kind === 'peli' ? '#e8a850' : kind === 'ibis' ? (hadeda ? '#c04030' : '#2a2a2a') : kind === 'shoe' ? '#4a5058' : kind === 'crane' ? '#3a3e46' : '#d8b040';
  const lw = Math.max(1.2, L * 0.035);
  const oneLeg = kind === 'flam' && !a.walk && !a.eat;
  for (const [dx, p2, far] of [[-bw * 0.1, Math.PI, true], [bw * 0.25, 0, false]] as const) {
    const col = far ? shade(legCol, 0.8) : legCol;
    const fx = dx + (a.walk ? Math.sin(ph + p2) * bw * 0.7 : 0);
    const fy = a.walk ? -Math.max(0, Math.cos(ph + p2)) * 4 : 0;
    if (oneLeg && far) { stroke(ctx, [[dx, cy + bw * 0.4], [dx + bw * 0.55, cy + legL * 0.55], [dx - bw * 0.1, cy + legL * 0.5]], col, lw); continue; }
    const kx = (dx + fx) / 2 + (kind === 'flam' ? bw * 0.3 : 0);
    stroke(ctx, [[dx, cy + bw * 0.4], [kx, cy + legL * 0.5], [fx, fy]], col, lw);
    stroke(ctx, [[fx - bw * 0.25, fy], [fx + bw * 0.45, fy]], col, kind === 'shoe' ? 1.8 : 1.3);
  }
  // tail and body
  const tailCol = redcrown ? '#2a2a30' : kind === 'stork' ? '#2a2a30' : shade(body, 0.85);
  if (blueC || kind === 'crane') {
    // the long drooping train of a crane
    curve(ctx, [[-bw * 0.5, cy - bw * 0.1], [-bw * 1.2, cy + bw * 0.1], [-bw * 1.6, cy + bw * 0.9]], blueC ? '#7a8898' : tailCol, bw * 0.55);
  } else poly(ctx, [[-bw * 1.0, cy - bw * 0.1], [-bw * 1.6, cy + bw * 0.25], [-bw * 0.6, cy + bw * 0.45]], tailCol);
  const chest = kind === 'peli' ? 0.8 : 0.65;
  oval(ctx, 0, cy, bw * (kind === 'peli' ? 1.3 : 1.15), bw * chest, body, -0.12, 'rgba(0,0,0,0.16)');
  // the wing
  const wing = kind === 'stork' ? '#f8f8f4' : redcrown ? '#f8f8f4' : shade(body, 0.86);
  blob(ctx, [[-bw * 0.8, cy - bw * 0.1], [-bw * 0.1, cy - bw * 0.5], [bw * 0.55, cy - bw * 0.1], [bw * 0.1, cy + bw * 0.4], [-bw * 0.7, cy + bw * 0.35]], wing, false);
  if (kind === 'stork' || sacred) { blob(ctx, [[-bw * 0.95, cy], [-bw * 0.4, cy + bw * 0.1], [-bw * 0.2, cy + bw * 0.4], [-bw * 0.8, cy + bw * 0.38]], '#22242a', false); }
  if (kind === 'flam') blob(ctx, [[-bw * 0.7, cy], [bw * 0.3, cy - bw * 0.2], [bw * 0.1, cy + bw * 0.4], [-bw * 0.9, cy + bw * 0.3]], '#e0446a', false);
  if (common) blob(ctx, [[-bw * 0.95, cy - bw * 0.1], [-bw * 0.3, cy - bw * 0.2], [-bw * 0.3, cy + bw * 0.3], [-bw * 0.9, cy + bw * 0.1]], '#2a2c30', false);
  if (kind === 'heron' || hadeda) for (let i = 0; i < 4; i++) stroke(ctx, [[-bw * (0.8 - i * 0.2), cy - bw * 0.1], [-bw * (0.7 - i * 0.2), cy + bw * 0.25]], 'rgba(0,0,0,0.15)', 1);
  if (sacred) for (let i = 0; i < 5; i++) stroke(ctx, [[-bw * 0.9, cy + bw * (0.0 + i * 0.07)], [-bw * 1.5, cy + bw * (0.3 + i * 0.12)]], '#2a2a30', 1);
  // neck and head
  const dip = a.eat ? Math.max(0, Math.sin(a.t * 1.6)) : 0;
  const tuck = a.sleep ? 1 : 0;
  const nbx = bw * 0.85;
  const nby = cy - bw * 0.25;
  const nlen = L * (kind === 'flam' ? 0.62 : kind === 'peli' ? 0.36 : kind === 'shoe' ? 0.34 : kind === 'ibis' ? 0.4 : kind === 'crane' ? 0.58 : kind === 'stork' ? 0.55 : 0.55);
  const fwd = kind === 'crane' || kind === 'stork' ? 0.45 : kind === 'shoe' ? 0.3 : 0.6;
  const hx = nbx + bw * fwd * (1 - tuck) + dip * bw * 1.4;
  const hy = nby - nlen * (1 - dip) * (1 - tuck * 0.75) + dip * (legL + bw * 0.9) + tuck * bw * 0.5;
  const neckCol = redcrown ? '#2a2a30' : common ? '#262830' : kind === 'ibis' && (sacred || hadeda) ? (sacred ? '#2a2a30' : body) : body;
  const nw = bw * (kind === 'peli' ? 0.42 : kind === 'shoe' ? 0.5 : kind === 'crane' || kind === 'stork' ? 0.26 : 0.28);
  if (kind === 'flam') curve(ctx, [[nbx, nby], [nbx + bw * 1.0, nby - nlen * 0.3], [nbx - bw * 0.4, nby - nlen * 0.65], [hx - bw * 0.1, hy + bw * 0.1]], body, bw * 0.28);
  else if (kind === 'heron' || kind === 'peli' || kind === 'spoon' || kind === 'ibis') curve(ctx, [[nbx, nby], [nbx - bw * 0.35, nby - nlen * 0.4], [nbx + bw * 0.35, nby - nlen * 0.75], [hx - bw * 0.05, hy + bw * 0.15]], neckCol, nw);
  else curve(ctx, [[nbx, nby], [nbx + bw * 0.2, nby - nlen * 0.5], [hx - bw * 0.15, hy + bw * 0.2]], neckCol, nw);
  if (common) stroke(ctx, [[nbx + bw * 0.1, nby - nlen * 0.3], [hx - bw * 0.05, hy + bw * 0.45]], '#f6f4ee', bw * 0.12);
  if (sand || redcrown || common || blueC) { /* heads below */ }
  const hr = bw * (kind === 'peli' ? 0.4 : kind === 'shoe' ? 0.5 : blueC ? 0.4 : 0.3);
  const headCol = sacred ? '#2a2a30' : kind === 'stork' ? '#f8f8f4' : redcrown ? '#f8f8f4' : common ? '#262830' : brown ? '#f0e8a8' : blueC ? '#c4ced8' : sand ? '#b8b4ac' : kind === 'ibis' ? neckCol : body;
  ball(ctx, hx, hy, hr, headCol, 0.08);
  if (kind === 'flam') ball(ctx, hx + 0.5, hy, hr, body, 0.08);
  // bills
  const bx = hx + hr * 0.5;
  if (kind === 'stork') poly(ctx, [[bx, hy - hr * 0.3], [bx + bw * 2.3, hy + hr * 0.2], [bx, hy + hr * 0.45]], '#d83a2a');
  else if (kind === 'heron') { poly(ctx, [[bx, hy - hr * 0.3], [bx + bw * 2.2, hy + hr * 0.1], [bx, hy + hr * 0.42]], '#e8b830'); stroke(ctx, [[hx - hr * 0.5, hy - hr * 0.4], [hx - hr * 2.6, hy - hr * 1.2]], '#1c1c22', 1.1); stroke(ctx, [[hx - hr * 0.4, hy - hr * 0.3], [hx - hr * 2.2, hy - hr * 0.3]], '#1c1c22', 1); if (!has('great-blue')) stroke(ctx, [[hx - hr * 0.2, hy - hr * 0.55], [hx + hr * 0.6, hy - hr * 0.5]], '#1c1c22', 1.4); }
  else if (kind === 'crane') {
    poly(ctx, [[bx, hy - hr * 0.25], [bx + bw * 1.1, hy + hr * 0.15], [bx, hy + hr * 0.4]], redcrown ? '#e8d890' : blueC ? '#c8b070' : '#b8b890');
    if (redcrown || sand) ball(ctx, hx + hr * 0.1, hy - hr * 0.55, hr * 0.5, '#d8283a', 0);
    if (common) ball(ctx, hx - hr * 0.25, hy - hr * 0.5, hr * 0.4, '#d8283a', 0);
    if (blueC) for (let i = 0; i < 3; i++) stroke(ctx, [[hx - hr * 0.6, hy - hr * 0.2 + i], [hx - hr * 1.4, hy + hr * (0.3 + i * 0.3)]], '#c4ced8', 1.4);
  } else if (kind === 'ibis') {
    curve(ctx, [[bx - 1, hy - hr * 0.2], [bx + bw * 1.0, hy - hr * 0.1], [bx + bw * 1.6, hy + hr * 0.8], [bx + bw * 1.7, hy + hr * 1.4]], hadeda ? '#a8483a' : '#2a2a30', Math.max(1.5, hr * 0.55));
    if (hadeda) stroke(ctx, [[hx - hr * 0.3, hy + hr * 0.4], [hx + hr * 0.3, hy + hr * 0.35]], '#f4f0e6', 1.1);
  } else if (kind === 'spoon') {
    stroke(ctx, [[bx, hy], [bx + bw * 1.3, hy + hr * 0.1]], '#2a2a30', Math.max(1.4, hr * 0.5));
    blob(ctx, [[bx + bw * 1.2, hy - hr * 0.3], [bx + bw * 1.9, hy - hr * 0.35], [bx + bw * 2.1, hy + hr * 0.15], [bx + bw * 1.9, hy + hr * 0.6], [bx + bw * 1.2, hy + hr * 0.45]], '#2a2a30', false);
  } else if (kind === 'flam') {
    poly(ctx, [[bx - hr * 0.2, hy - hr * 0.4], [bx + bw * 0.9, hy + hr * 0.1], [bx + bw * 0.5, hy + hr * 0.9], [bx - hr * 0.2, hy + hr * 0.45]], '#f4d8d8');
    poly(ctx, [[bx + bw * 0.4, hy + hr * 0.0], [bx + bw * 0.9, hy + hr * 0.1], [bx + bw * 0.5, hy + hr * 0.9], [bx + bw * 0.25, hy + hr * 0.45]], '#1a1410');
  } else if (kind === 'peli') {
    poly(ctx, [[bx - hr * 0.2, hy - hr * 0.25], [bx + bw * 2.4, hy + hr * 0.3], [bx - hr * 0.2, hy + hr * 0.2]], brown ? '#8a7a6a' : '#e8b060');
    blob(ctx, [[bx, hy + hr * 0.2], [bx + bw * 1.5, hy + hr * 0.3], [bx + bw * 2.1, hy + hr * 0.4], [bx + bw * 1.5, hy + hr * 1.5], [bx + bw * 0.6, hy + hr * 1.3]], brown ? '#b8a080' : '#f0c47a', 'rgba(0,0,0,0.2)');
    poly(ctx, [[bx + bw * 2.2, hy + hr * 0.15], [bx + bw * 2.6, hy + hr * 0.55], [bx + bw * 2.0, hy + hr * 0.45]], '#d85a3a');
  } else if (kind === 'shoe') {
    // the great clog-shaped bill
    blob(ctx, [[bx - hr * 0.3, hy - hr * 0.7], [bx + hr * 0.9, hy - hr * 0.95], [bx + hr * 1.9, hy - hr * 0.5], [bx + hr * 2.0, hy + hr * 0.7], [bx + hr * 1.3, hy + hr * 1.3], [bx + hr * 0.2, hy + hr * 1.1], [bx - hr * 0.3, hy + hr * 0.3]], '#cfc8a8', 'rgba(60,40,20,0.35)');
    stroke(ctx, [[bx + hr * 1.9, hy + hr * 0.3], [bx + hr * 0.3, hy + hr * 0.45]], 'rgba(60,40,20,0.5)', 1);
    poly(ctx, [[bx + hr * 1.8, hy - hr * 0.5], [bx + hr * 2.2, hy + hr * 0.5], [bx + hr * 1.7, hy + hr * 0.6]], '#7a6a4a');
    poly(ctx, [[hx - hr * 0.6, hy - hr * 0.6], [hx - hr * 1.4, hy - hr * 0.9], [hx - hr * 0.5, hy - hr * 0.1]], '#6a727e');
  }
  eye(a, hx + hr * 0.2, hy - hr * 0.15, Math.max(0.9, hr * 0.26), '#111', kind === 'shoe' ? '#f6e08a' : '#f6e8a0');
  if (a.sleep) zzz(a, hx + bw, hy - bw, 2);
  void taper; void mix;
}
