// What the meerkat guide wears, drawn in code. Each garment is drawn in the meerkat's own coordinates (guide.ts): hats and glasses in the head's
// frame (the middle of the head at 0,0, so they tilt with it), scarves and charms in the body's frame (the neck at 50,66). Plain canvas calls only.
import type { Ctx } from './kit';

function ell(g: Ctx, x: number, y: number, rx: number, ry: number, fill: string, rot = 0): void {
  g.beginPath();
  g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  g.fillStyle = fill;
  g.fill();
}
function poly(g: Ctx, pts: Array<[number, number]>, fill: string, line?: string, lw = 1): void {
  g.beginPath();
  g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
  g.closePath();
  g.fillStyle = fill;
  g.fill();
  if (line) { g.lineWidth = lw; g.strokeStyle = line; g.stroke(); }
}
function star(g: Ctx, x: number, y: number, r: number, fill: string, line?: string): void {
  const pts: Array<[number, number]> = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]);
  }
  poly(g, pts, fill, line, 0.9);
}
function line(g: Ctx, x0: number, y0: number, x1: number, y1: number, colour: string, w: number): void {
  g.beginPath();
  g.moveTo(x0, y0);
  g.lineTo(x1, y1);
  g.lineWidth = w;
  g.lineCap = 'round';
  g.strokeStyle = colour;
  g.stroke();
}
function dome(g: Ctx, cx: number, cy: number, rx: number, ry: number, fill: string): void {
  g.beginPath();
  g.ellipse(cx, cy, rx, ry, 0, Math.PI, Math.PI * 2);
  g.closePath();
  g.fillStyle = fill;
  g.fill();
}

/** A hat, in the head's frame (the head is an ellipse 20 wide and 18 high round 0,0; the ears are at x = ±17). */
export function drawHat(g: Ctx, id: string): void {
  switch (id) {
    case 'cap':
      dome(g, 0, -11, 17, 11, '#3d7de0');
      ell(g, 11, -11, 12, 3, '#2c5fb3');
      ell(g, 0, -22, 2, 2, '#2c5fb3');
      break;
    case 'party':
      poly(g, [[-11, -14], [11, -14], [0, -44]], '#ff6fae', '#c23a7c', 1);
      for (const [x, y] of [[-3, -22], [3, -30], [-1, -36]] as const) ell(g, x, y, 1.8, 1.8, '#ffe066');
      ell(g, 0, -45, 3.6, 3.6, '#ffe066');
      break;
    case 'woolly':
      dome(g, 0, -10, 18, 12, '#8e5bd6');
      ell(g, 0, -10, 18.5, 4.2, '#6a3fb0');
      ell(g, 0, -24, 4.6, 4.6, '#ffffff');
      break;
    case 'ranger':
      ell(g, 0, -11, 27, 6, '#b89455');
      dome(g, 0, -12, 15, 11, '#caa866');
      ell(g, 0, -12, 15.5, 3, '#6b4a2c');
      break;
    case 'top':
      ell(g, 0, -14, 21, 4.6, '#222228');
      poly(g, [[-12, -14], [12, -14], [12, -38], [-12, -38]], '#2a2a30');
      ell(g, 0, -38, 12, 3.6, '#3a3a44');
      poly(g, [[-12, -21], [12, -21], [12, -16], [-12, -16]], '#c0332b');
      break;
    case 'grad':
      ell(g, 0, -15, 14, 6, '#333');
      poly(g, [[-25, -25], [0, -32], [25, -25], [0, -17]], '#222228', '#111', 1);
      line(g, 20, -25, 23, -13, '#ffc107', 1.6);
      ell(g, 23, -12, 2.4, 2.4, '#ffc107');
      break;
    case 'crown':
      poly(g, [[-14, -13], [-14, -29], [-7, -21], [0, -32], [7, -21], [14, -29], [14, -13]], '#ffd54f', '#c68a00', 1.2);
      ell(g, 0, -17, 2.2, 2.2, '#e53935');
      ell(g, -8, -16.5, 1.6, 1.6, '#42a5f5');
      ell(g, 8, -16.5, 1.6, 1.6, '#66bb6a');
      break;
    default:
  }
}

/** Glasses, in the head's frame (the eyes are at x = ±10, y = -2). */
export function drawGlasses(g: Ctx, id: string): void {
  switch (id) {
    case 'round':
      for (const x of [-10, 10]) {
        ell(g, x, -2, 6.6, 6.6, 'rgba(200,230,255,0.35)');
        g.beginPath();
        g.ellipse(x, -2, 6.6, 6.6, 0, 0, Math.PI * 2);
        g.lineWidth = 1.7;
        g.strokeStyle = '#4a3520';
        g.stroke();
      }
      line(g, -3.4, -2, 3.4, -2, '#4a3520', 1.4);
      break;
    case 'sun':
      for (const x of [-10, 10]) {
        ell(g, x, -2, 7.2, 5.6, '#1e1e26');
        ell(g, x - 2.4, -4, 2.2, 1.1, 'rgba(255,255,255,0.45)', -0.4);
      }
      line(g, -3, -3, 3, -3, '#1e1e26', 1.6);
      line(g, -17.5, -3, -19, -6, '#1e1e26', 1.4);
      line(g, 17.5, -3, 19, -6, '#1e1e26', 1.4);
      break;
    case 'star':
      for (const x of [-10, 10]) star(g, x, -2, 8.6, 'rgba(255,236,150,0.55)', '#e6a800');
      line(g, -2.4, -2, 2.4, -2, '#e6a800', 1.4);
      break;
    default:
  }
}

const SCARVES: Record<string, [string, string]> = {
  red: ['#e0443a', '#c0332b'], blue: ['#3d7de0', '#2c5fb3'], green: ['#4caf50', '#388e3c'], gold: ['#f2c14e', '#d19b1e'], stripe: ['#e0443a', '#c0332b'], rainbow: ['#e0443a', '#c0332b'],
};
const RAINBOW = ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#8e24aa'];

/** A scarf, in the body's frame: a ring round the neck (50,66) and a tail over the chest. */
export function drawScarf(g: Ctx, id: string): void {
  const c = SCARVES[id];
  if (!c) return;
  ell(g, 50, 66, 17, 6.5, c[0]);
  poly(g, [[56, 68], [66, 80], [59, 82], [52, 71]], c[1]);
  if (id === 'stripe') {
    for (let i = 0; i < 4; i++) {
      line(g, 41 + i * 6, 61.6, 41 + i * 6, 70.4, '#ffffff', 2.2);
    }
    line(g, 58, 72.5, 62, 78, '#ffffff', 2);
  } else if (id === 'rainbow') {
    for (let i = 0; i < RAINBOW.length; i++) {
      g.beginPath();
      g.ellipse(50, 66, 17 - i * 0.2, 6.5 - i * 0.1, 0, (i * Math.PI) / 3 + 0.2, ((i + 1) * Math.PI) / 3 + 0.2);
      g.lineWidth = 3.2;
      g.lineCap = 'butt';
      g.strokeStyle = RAINBOW[i];
      g.stroke();
    }
    for (let i = 0; i < 3; i++) line(g, 55 + i * 3.6, 69 + i * 4.2, 58 + i * 3.6, 72 + i * 4.2, RAINBOW[i + 2], 3);
  }
  // a soft fold along the neck
  g.beginPath();
  g.ellipse(50, 67.4, 15, 4.2, 0, 0.1, Math.PI - 0.1);
  g.lineWidth = 1;
  g.strokeStyle = 'rgba(0,0,0,0.16)';
  g.stroke();
}

/** A charm on the chest, in the body's frame. */
export function drawCharm(g: Ctx, id: string): void {
  switch (id) {
    case 'flower':
      for (let i = 0; i < 5; i++) {
        const a = (i * Math.PI * 2) / 5;
        ell(g, 42 + Math.cos(a) * 3.6, 80 + Math.sin(a) * 3.6, 2.6, 2.6, '#ff8fb8');
      }
      ell(g, 42, 80, 2.3, 2.3, '#ffe066');
      break;
    case 'bow':
      poly(g, [[50, 72], [39, 66], [39, 78]], '#d81b60', '#a5124a', 0.8);
      poly(g, [[50, 72], [61, 66], [61, 78]], '#d81b60', '#a5124a', 0.8);
      ell(g, 50, 72, 3, 3.4, '#ad1457');
      break;
    case 'badge':
      ell(g, 43, 80, 7, 7, '#ffd54f');
      g.beginPath();
      g.ellipse(43, 80, 7, 7, 0, 0, Math.PI * 2);
      g.lineWidth = 1;
      g.strokeStyle = '#a97800';
      g.stroke();
      star(g, 43, 80, 4.4, '#6b4a2c');
      break;
    case 'medal':
      poly(g, [[43, 69], [48, 70], [53, 88], [47, 88]], '#e53935');
      poly(g, [[57, 69], [52, 70], [47, 88], [53, 88]], '#1e88e5');
      ell(g, 50, 91, 6.2, 6.2, '#ffc107');
      g.beginPath();
      g.ellipse(50, 91, 6.2, 6.2, 0, 0, Math.PI * 2);
      g.lineWidth = 1;
      g.strokeStyle = '#a97800';
      g.stroke();
      star(g, 50, 91, 3.6, '#fff3c4');
      break;
    case 'goalstar':
      star(g, 43, 80, 8, '#ff9800', '#b36200');
      star(g, 43, 80, 3.6, '#fff3c4');
      break;
    default:
  }
}
