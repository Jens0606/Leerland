// The meerkat guide, drawn in code (no pictures): a cute meerkat standing up on its back feet, in a red scarf, that waves and
// opens its mouth while it talks. Only canvas calls, so it runs under test with a fake context.
import { drawCharm, drawGlasses, drawHat, drawScarf } from './guide-wear';
import type { Ctx } from './kit';

export interface MeerkatFrame {
  /** seconds, for the bobbing, blinking and waving */
  t: number;
  /** the guide is saying something: the mouth moves and a paw waves */
  talk: boolean;
}

/** Picture size of the meerkat (width, height), with the feet at (W / 2, H - 6). */
export const MEERKAT_W = 100;
export const MEERKAT_H = 134;

const FUR = '#d6ac74';
const FUR_LIGHT = '#f2e0bb';
const FUR_DARK = '#6b4a2c';
const PATCH = '#4f3522';

function ell(g: Ctx, x: number, y: number, rx: number, ry: number, fill: string, rot = 0): void {
  g.beginPath();
  g.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  g.fillStyle = fill;
  g.fill();
}

/** Draws the meerkat with its feet at (x, y) and the given scale (1 = MEERKAT_W x MEERKAT_H pixels). */
/** `dress` is what it wears: a garment id for each slot (hat, glasses, scarf, charm; see wardrobe.ts). Without it: just the red scarf. */
export function drawMeerkat(g: Ctx, x: number, y: number, scale: number, f: MeerkatFrame, dress: Record<string, string> = { scarf: 'red' }): void {
  const bob = Math.sin(f.t * 2.2) * 1.2;
  const blink = (f.t % 4.3) < 0.14;
  g.save();
  g.translate(x - (MEERKAT_W / 2) * scale, y - (MEERKAT_H - 6) * scale);
  g.scale(scale, scale);
  // the shadow on the ground
  ell(g, 50, MEERKAT_H - 6, 27, 6, 'rgba(60,40,20,0.25)');
  g.translate(0, bob);
  // the tail
  g.beginPath();
  g.moveTo(58, 112);
  g.quadraticCurveTo(86, 112, 90, 90);
  g.lineWidth = 6;
  g.lineCap = 'round';
  g.strokeStyle = FUR;
  g.stroke();
  g.beginPath();
  g.moveTo(88, 98);
  g.lineTo(90, 90);
  g.lineWidth = 6;
  g.strokeStyle = FUR_DARK;
  g.stroke();
  // the feet
  ell(g, 38, 122, 10, 5, FUR_DARK);
  ell(g, 62, 122, 10, 5, FUR_DARK);
  // the body, with a lighter belly and a few stripes on its back
  ell(g, 50, 90, 21, 33, FUR);
  ell(g, 50, 95, 13.5, 25, FUR_LIGHT);
  ell(g, 50, 99, 9, 12, 'rgba(120,86,52,0.28)');
  // the arms: the left on its chest, the right waves while it talks
  ell(g, 36, 88, 5, 11, FUR, 0.25);
  ell(g, 36, 97, 4.2, 3.4, FUR_DARK);
  g.save();
  if (f.talk) {
    g.translate(66, 78);
    g.rotate(-0.9 + Math.sin(f.t * 9) * 0.35);
    ell(g, 0, 8, 5, 11, FUR);
    ell(g, 0, 17, 4.2, 3.4, FUR_DARK);
  } else {
    ell(g, 64, 88, 5, 11, FUR, -0.25);
    ell(g, 64, 97, 4.2, 3.4, FUR_DARK);
  }
  g.restore();
  // the scarf and the charm on the chest
  if (dress.scarf) drawScarf(g, dress.scarf);
  if (dress.charm) drawCharm(g, dress.charm);
  // the head (tilts a little)
  g.save();
  g.translate(50, 44);
  g.rotate(Math.sin(f.t * 1.3) * 0.04);
  ell(g, -17, -7, 5, 6.5, FUR_DARK);
  ell(g, 17, -7, 5, 6.5, FUR_DARK);
  ell(g, -17, -6.5, 2.4, 3.4, '#c98f72');
  ell(g, 17, -6.5, 2.4, 3.4, '#c98f72');
  ell(g, 0, 0, 20, 18, '#dfb882');
  ell(g, 0, 8, 11.5, 9, FUR_LIGHT);
  // the dark patches round the eyes and the eyes
  ell(g, -10, -2, 7.5, 6.2, PATCH, -0.35);
  ell(g, 10, -2, 7.5, 6.2, PATCH, 0.35);
  const eyeH = blink ? 0.6 : 3.8;
  ell(g, -10, -2, 3.4, eyeH, '#1a120c');
  ell(g, 10, -2, 3.4, eyeH, '#1a120c');
  if (!blink) {
    ell(g, -11, -3.4, 1.2, 1.2, '#ffffff');
    ell(g, 9, -3.4, 1.2, 1.2, '#ffffff');
  }
  // the cheeks, the nose and the mouth
  ell(g, -13, 8, 3.6, 2.4, 'rgba(240,120,120,0.35)');
  ell(g, 13, 8, 3.6, 2.4, 'rgba(240,120,120,0.35)');
  ell(g, 0, 5, 3.3, 2.6, '#2b1b12');
  g.beginPath();
  g.moveTo(0, 7.5);
  g.lineTo(0, 10);
  g.lineWidth = 1.2;
  g.strokeStyle = '#2b1b12';
  g.stroke();
  if (f.talk && Math.sin(f.t * 14) > -0.2) {
    ell(g, 0, 13.5, 4, 3 + Math.abs(Math.sin(f.t * 14)) * 2.2, '#7a2a2a');
    ell(g, 0, 12.4, 2.6, 1, '#ffffff');
  } else {
    g.beginPath();
    g.arc(0, 10.5, 4.6, 0.15 * Math.PI, 0.85 * Math.PI);
    g.lineWidth = 1.4;
    g.strokeStyle = '#2b1b12';
    g.stroke();
  }
  // glasses, then the hat
  if (dress.glasses) drawGlasses(g, dress.glasses);
  if (dress.hat) drawHat(g, dress.hat);
  g.restore();
  g.restore();
}
