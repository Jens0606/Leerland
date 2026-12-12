// Faces and bubbles: how a guest feels, drawn small. `drawFace` paints the face on a head (looking to
// the right, a little turned), `drawCues` adds the little signs round the head (tears, sweat, hearts,
// sparkles), `drawEmoji` a round yellow face for bubbles and the mood meter, and `drawBubble` a
// thought bubble with a picture in it (what a guest needs, or feels).
import { type Ctx, ball, blob, heart, oval, placed, poly, shade, stroke } from './kit';

export type Face = 'happy' | 'neutral' | 'sad' | 'angry' | 'tired' | 'excited' | 'scared' | 'love' | 'cry';
export const FACES: Face[] = ['happy', 'neutral', 'sad', 'angry', 'tired', 'excited', 'scared', 'love', 'cry'];

export type BubbleIcon =
  | 'hungry' | 'thirsty' | 'toilet' | 'tired' | 'happy' | 'love' | 'sad' | 'angry' | 'money' | 'litter' | 'camera' | 'sick' | 'star'
  | 'crowd' | 'lost' | 'wow' | 'hourglass' | 'scared' | 'bored';
export const BUBBLE_ICONS: BubbleIcon[] = [
  'hungry', 'thirsty', 'toilet', 'tired', 'happy', 'love', 'sad', 'angry', 'money', 'litter', 'camera', 'sick', 'star',
  'crowd', 'lost', 'wow', 'hourglass', 'scared', 'bored',
];

const INK = '#2a1a10';

/** The face of a person: head centre (hx, hy), radius r, the skin colour, the time. Painted over a plain head. */
export function drawFace(ctx: Ctx, face: Face, hx: number, hy: number, r: number, skin: string, t: number, brow = INK): void {
  const e1 = hx + r * 0.2;
  const e2 = hx + r * 0.7;
  const ey = hy + r * 0.0;
  const mx = hx + r * 0.46;
  const my = hy + r * 0.52;
  const eyeR = r * 0.16;
  const blink = face !== 'excited' && face !== 'love' && (t * 0.62 + (hx * 0.13)) % 3.6 > 3.48;
  // tints that tell the mood from afar
  const tint = (c: string) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(hx, hy, r * 0.98, 0, Math.PI * 2);
    ctx.fill();
  };
  if (face === 'angry') tint('rgba(224,50,30,0.26)');
  else if (face === 'scared') tint('rgba(240,250,255,0.3)');
  else if (face === 'tired') tint('rgba(90,90,150,0.14)');
  else if (face === 'cry') tint('rgba(230,90,90,0.1)');
  const cheek = (a: number) => {
    oval(ctx, hx + r * 0.42, hy + r * 0.38, r * 0.2, r * 0.13, `rgba(240,90,110,${a})`);
  };
  const eyeDot = (x: number, y: number, rr: number) => ball(ctx, x, y, rr, INK, 0);
  const browLine = (x: number, y: number, tilt: number, len = r * 0.32) => stroke(ctx, [[x - len, y + tilt * len], [x + len, y - tilt * len]], brow, Math.max(0.55, r * 0.14));
  const smile = (w: number, depth: number, col = '#8a3a2a') => {
    ctx.strokeStyle = col;
    ctx.lineWidth = Math.max(0.6, r * 0.13);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(mx - w, my - depth * 0.2);
    ctx.quadraticCurveTo(mx, my + depth * 1.5, mx + w, my - depth * 0.2);
    ctx.stroke();
  };
  switch (face) {
    case 'happy':
      if (blink) { stroke(ctx, [[e1 - eyeR, ey], [e1 + eyeR, ey]], INK, r * 0.12); stroke(ctx, [[e2 - eyeR, ey], [e2 + eyeR, ey]], INK, r * 0.12); }
      else { eyeDot(e1, ey, eyeR); eyeDot(e2, ey, eyeR); ball(ctx, e1 + eyeR * 0.3, ey - eyeR * 0.4, eyeR * 0.35, '#fff', 0); ball(ctx, e2 + eyeR * 0.3, ey - eyeR * 0.4, eyeR * 0.35, '#fff', 0); }
      cheek(0.4);
      smile(r * 0.26, r * 0.2);
      break;
    case 'neutral':
      if (blink) { stroke(ctx, [[e1 - eyeR, ey], [e1 + eyeR, ey]], INK, r * 0.12); stroke(ctx, [[e2 - eyeR, ey], [e2 + eyeR, ey]], INK, r * 0.12); }
      else { eyeDot(e1, ey, eyeR); eyeDot(e2, ey, eyeR); }
      stroke(ctx, [[mx - r * 0.2, my + r * 0.04], [mx + r * 0.2, my]], '#8a3a2a', Math.max(0.6, r * 0.12));
      break;
    case 'sad':
      eyeDot(e1, ey + r * 0.04, eyeR); eyeDot(e2, ey + r * 0.04, eyeR);
      ball(ctx, e1 + eyeR * 0.3, ey - eyeR * 0.2, eyeR * 0.35, '#fff', 0); ball(ctx, e2 + eyeR * 0.3, ey - eyeR * 0.2, eyeR * 0.35, '#fff', 0);
      browLine(e1, ey - r * 0.36, -0.6, r * 0.24); browLine(e2, ey - r * 0.36, 0.6, r * 0.24);
      ctx.strokeStyle = '#8a3a2a'; ctx.lineWidth = Math.max(0.6, r * 0.13); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(mx - r * 0.24, my + r * 0.2); ctx.quadraticCurveTo(mx, my - r * 0.14, mx + r * 0.24, my + r * 0.2); ctx.stroke();
      break;
    case 'cry': {
      stroke(ctx, [[e1 - eyeR, ey - eyeR * 0.6], [e1 + eyeR * 0.4, ey], [e1 - eyeR, ey + eyeR * 0.6]], INK, r * 0.12);
      stroke(ctx, [[e2 - eyeR, ey - eyeR * 0.6], [e2 + eyeR * 0.4, ey], [e2 - eyeR, ey + eyeR * 0.6]], INK, r * 0.12);
      browLine(e1, ey - r * 0.4, -0.7, r * 0.24); browLine(e2, ey - r * 0.4, 0.7, r * 0.24);
      oval(ctx, mx, my + r * 0.1, r * 0.22, r * 0.2 + Math.abs(Math.sin(t * 9)) * r * 0.06, '#5a1a1a');
      oval(ctx, mx + r * 0.02, my + r * 0.18, r * 0.12, r * 0.07, '#e8607a');
      break;
    }
    case 'angry':
      eyeDot(e1, ey + r * 0.06, eyeR); eyeDot(e2, ey + r * 0.06, eyeR);
      stroke(ctx, [[e1 - r * 0.3, ey - r * 0.4], [e1 + r * 0.26, ey - r * 0.12]], brow, Math.max(0.7, r * 0.18));
      stroke(ctx, [[e2 + r * 0.3, ey - r * 0.4], [e2 - r * 0.26, ey - r * 0.12]], brow, Math.max(0.7, r * 0.18));
      ctx.strokeStyle = '#6a1a10'; ctx.lineWidth = Math.max(0.7, r * 0.15); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(mx - r * 0.24, my + r * 0.2); ctx.quadraticCurveTo(mx, my - r * 0.1, mx + r * 0.24, my + r * 0.2); ctx.stroke();
      break;
    case 'tired':
      // half-closed eyes, bags under them, a yawning mouth
      for (const x of [e1, e2]) {
        ball(ctx, x, ey + r * 0.04, eyeR * 1.05, '#fff', 0);
        eyeDot(x + r * 0.03, ey + r * 0.08, eyeR * 0.7);
        ctx.fillStyle = shade(skin, 0.86);
        ctx.beginPath(); ctx.arc(x, ey + r * 0.02, eyeR * 1.25, Math.PI, 0); ctx.fill();
        stroke(ctx, [[x - eyeR * 1.2, ey + r * 0.02], [x + eyeR * 1.2, ey + r * 0.02]], INK, r * 0.1);
        stroke(ctx, [[x - eyeR, ey + r * 0.28], [x + eyeR, ey + r * 0.28]], 'rgba(80,60,120,0.35)', r * 0.1);
      }
      oval(ctx, mx, my + r * 0.08, r * 0.14, r * 0.12 + Math.abs(Math.sin(t * 1.6)) * r * 0.07, '#6a2a22');
      break;
    case 'excited':
      for (const x of [e1, e2]) { ball(ctx, x, ey, eyeR * 1.35, '#fff', 0); eyeDot(x + r * 0.03, ey, eyeR * 0.85); ball(ctx, x + r * 0.07, ey - r * 0.06, eyeR * 0.38, '#fff', 0); }
      browLine(e1, ey - r * 0.42, 0.25, r * 0.22); browLine(e2, ey - r * 0.42, -0.25, r * 0.22);
      cheek(0.55);
      // a wide open smile
      ctx.fillStyle = '#6a1a1a';
      ctx.beginPath(); ctx.moveTo(mx - r * 0.3, my - r * 0.02); ctx.quadraticCurveTo(mx, my + r * 0.62, mx + r * 0.3, my - r * 0.02); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#e8607a';
      ctx.beginPath(); ctx.ellipse(mx, my + r * 0.2, r * 0.14, r * 0.08, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.fillRect(mx - r * 0.24, my - r * 0.03, r * 0.48, r * 0.07);
      break;
    case 'scared':
      for (const x of [e1, e2]) { ball(ctx, x, ey, eyeR * 1.5, '#fff', 0); stroke(ctx, [[x - eyeR * 1.5, ey], [x + eyeR * 1.5, ey]], 'rgba(0,0,0,0)', 0.1); eyeDot(x + r * 0.04 + Math.sin(t * 14) * r * 0.03, ey, eyeR * 0.6); }
      browLine(e1, ey - r * 0.5, 0.5, r * 0.22); browLine(e2, ey - r * 0.5, -0.1, r * 0.22);
      oval(ctx, mx, my + r * 0.12, r * 0.15, r * 0.19, '#5a1a1a');
      break;
    case 'love':
      heart(ctx, e1, ey, r * 0.22, '#e8284a');
      heart(ctx, e2, ey, r * 0.22, '#e8284a');
      cheek(0.6);
      smile(r * 0.26, r * 0.22);
      break;
  }
}

/** Little signs round a head: tears, sweat, hearts, sparkles, sleep. Drawn after the hair and hat. */
export function drawCues(ctx: Ctx, face: Face, hx: number, hy: number, r: number, t: number): void {
  const drop = (x: number, y: number, s: number, col = '#5ab4f0') => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(x, y - s * 1.3);
    ctx.quadraticCurveTo(x + s, y + s * 0.2, x, y + s);
    ctx.quadraticCurveTo(x - s, y + s * 0.2, x, y - s * 1.3);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.beginPath();
    ctx.arc(x - s * 0.3, y, s * 0.28, 0, 6.3);
    ctx.fill();
  };
  switch (face) {
    case 'cry':
      for (let i = 0; i < 2; i++) {
        const ph = (t * 1.6 + i * 0.5) % 1;
        drop(hx + r * (i ? 0.78 : 0.3), hy + r * 0.22 + ph * r * 1.1, r * 0.17);
      }
      drop(hx - r * 0.2, hy - r * 1.3 - Math.sin(t * 8) * 0.6, r * 0.14);
      break;
    case 'sad': {
      const ph = (t * 0.5) % 1;
      drop(hx + r * 0.78, hy + r * 0.2 + ph * r * 0.7, r * 0.14);
      break;
    }
    case 'scared':
      drop(hx + r * 0.95, hy - r * 0.7 + Math.sin(t * 6) * 0.4, r * 0.2);
      drop(hx - r * 0.7, hy - r * 0.95, r * 0.14);
      break;
    case 'angry': {
      // the "cross" anger mark, pulsing
      const s = r * (0.34 + Math.abs(Math.sin(t * 7)) * 0.08);
      const x = hx - r * 0.72;
      const y = hy - r * 1.15;
      const c = '#e0301e';
      for (const [dx, dy, ex, ey] of [[-1, -1, -0.25, -0.25], [1, -1, 0.25, -0.25], [-1, 1, -0.25, 0.25], [1, 1, 0.25, 0.25]] as const) {
        ctx.strokeStyle = c; ctx.lineWidth = r * 0.14; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(x + ex * s, y + ey * s); ctx.quadraticCurveTo(x + dx * s * 0.9, y + ey * s * 3, x + dx * s, y + dy * s); ctx.stroke();
      }
      break;
    }
    case 'tired':
      for (let i = 0; i < 2; i++) {
        const ph = (t * 0.4 + i * 0.5) % 1;
        ctx.globalAlpha = Math.sin(ph * Math.PI);
        const s = r * (0.22 + i * 0.12);
        stroke(ctx, [[hx + r * 0.9 + ph * r * 0.6 - s, hy - r * 1.0 - ph * r * 1.2 - s], [hx + r * 0.9 + ph * r * 0.6 + s, hy - r * 1.0 - ph * r * 1.2 - s], [hx + r * 0.9 + ph * r * 0.6 - s, hy - r * 1.0 - ph * r * 1.2 + s], [hx + r * 0.9 + ph * r * 0.6 + s, hy - r * 1.0 - ph * r * 1.2 + s]], '#5a6ad8', r * 0.14);
        ctx.globalAlpha = 1;
      }
      break;
    case 'love':
      for (let i = 0; i < 2; i++) {
        const ph = (t * 0.8 + i * 0.5) % 1;
        ctx.globalAlpha = Math.sin(ph * Math.PI);
        heart(ctx, hx + r * (i ? 1.0 : -0.5), hy - r * 1.1 - ph * r * 1.1, r * 0.26, '#ff5a7a');
        ctx.globalAlpha = 1;
      }
      break;
    case 'excited':
      for (let i = 0; i < 3; i++) {
        const a = -2.4 + i * 1.1 + Math.sin(t * 3 + i) * 0.1;
        const s = r * (0.16 + 0.06 * Math.abs(Math.sin(t * 6 + i * 2)));
        const x = hx + Math.cos(a) * r * 1.55;
        const y = hy + Math.sin(a) * r * 1.5;
        stroke(ctx, [[x - s * 1.6, y], [x + s * 1.6, y]], '#ffc82a', r * 0.13);
        stroke(ctx, [[x, y - s * 1.6], [x, y + s * 1.6]], '#ffc82a', r * 0.13);
      }
      break;
    default: break;
  }
}

// ----- round faces for bubbles and the mood meter -----

const EMOJI_COL: Record<Face, string> = {
  happy: '#fbd23a', neutral: '#f6d86a', sad: '#f0cf5a', angry: '#ef6a3a', tired: '#b8c4e8', excited: '#ffc82a', scared: '#cfe4f4', love: '#ffd24a', cry: '#f2cc5a',
};

/** A round yellow face with an expression: for bubbles, chips and the mood meter. */
export function drawEmoji(ctx: Ctx, face: Face, x: number, y: number, r: number, t = 0): void {
  ball(ctx, x, y, r, EMOJI_COL[face], 0.22);
  ctx.strokeStyle = 'rgba(80,50,10,0.55)';
  ctx.lineWidth = Math.max(0.6, r * 0.09);
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  const ink = '#3a2410';
  const ex = r * 0.38;
  const ey = y - r * 0.18;
  const dot = (px: number, py: number, rr: number) => ball(ctx, px, py, rr, ink, 0);
  const mouth = (a: number, b: number, depth: number) => {
    ctx.strokeStyle = ink; ctx.lineWidth = Math.max(0.8, r * 0.12); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - r * a, y + r * b); ctx.quadraticCurveTo(x, y + r * (b + depth), x + r * a, y + r * b); ctx.stroke();
  };
  const brows = (tilt: number, col = ink) => {
    stroke(ctx, [[x - ex - r * 0.2, ey - r * 0.3 - tilt * r * 0.18], [x - ex + r * 0.2, ey - r * 0.3 + tilt * r * 0.18]], col, Math.max(0.8, r * 0.12));
    stroke(ctx, [[x + ex - r * 0.2, ey - r * 0.3 + tilt * r * 0.18], [x + ex + r * 0.2, ey - r * 0.3 - tilt * r * 0.18]], col, Math.max(0.8, r * 0.12));
  };
  switch (face) {
    case 'happy': dot(x - ex, ey, r * 0.12); dot(x + ex, ey, r * 0.12); mouth(0.5, 0.3, 0.55); break;
    case 'neutral': dot(x - ex, ey, r * 0.12); dot(x + ex, ey, r * 0.12); mouth(0.35, 0.45, 0); break;
    case 'sad': dot(x - ex, ey, r * 0.12); dot(x + ex, ey, r * 0.12); brows(-1); mouth(0.4, 0.62, -0.4); ball(ctx, x + r * 0.62, y + r * 0.2, r * 0.13, '#5ab4f0', 0); break;
    case 'angry': dot(x - ex, ey + r * 0.05, r * 0.11); dot(x + ex, ey + r * 0.05, r * 0.11); brows(1, '#2a0a04'); mouth(0.4, 0.6, -0.35); break;
    case 'tired':
      stroke(ctx, [[x - ex - r * 0.18, ey], [x - ex + r * 0.18, ey]], ink, Math.max(0.8, r * 0.13));
      stroke(ctx, [[x + ex - r * 0.18, ey], [x + ex + r * 0.18, ey]], ink, Math.max(0.8, r * 0.13));
      oval(ctx, x, y + r * 0.5, r * 0.16, r * 0.2, '#6a2a22');
      break;
    case 'excited':
      for (const s of [-1, 1]) { ball(ctx, x + s * ex, ey, r * 0.2, '#fff', 0); dot(x + s * ex, ey, r * 0.12); }
      ctx.fillStyle = '#6a1a1a'; ctx.beginPath(); ctx.moveTo(x - r * 0.5, y + r * 0.24); ctx.quadraticCurveTo(x, y + r * 0.95, x + r * 0.5, y + r * 0.24); ctx.closePath(); ctx.fill();
      break;
    case 'scared':
      for (const s of [-1, 1]) { ball(ctx, x + s * ex, ey, r * 0.2, '#fff', 0); dot(x + s * ex, ey, r * 0.08); }
      brows(1.1);
      oval(ctx, x, y + r * 0.52, r * 0.16, r * 0.22, '#5a1a1a');
      break;
    case 'love': heart(ctx, x - ex, ey, r * 0.26, '#e8284a'); heart(ctx, x + ex, ey, r * 0.26, '#e8284a'); mouth(0.5, 0.3, 0.55); break;
    case 'cry':
      stroke(ctx, [[x - ex - r * 0.15, ey - r * 0.1], [x - ex + r * 0.1, ey], [x - ex - r * 0.15, ey + r * 0.1]], ink, Math.max(0.8, r * 0.12));
      stroke(ctx, [[x + ex + r * 0.15, ey - r * 0.1], [x + ex - r * 0.1, ey], [x + ex + r * 0.15, ey + r * 0.1]], ink, Math.max(0.8, r * 0.12));
      oval(ctx, x, y + r * 0.5, r * 0.22, r * 0.2, '#6a1a1a');
      ball(ctx, x - ex, y + r * 0.2 + ((t * 1.5) % 1) * r * 0.4, r * 0.12, '#5ab4f0', 0);
      ball(ctx, x + ex, y + r * 0.2 + ((t * 1.5 + 0.5) % 1) * r * 0.4, r * 0.12, '#5ab4f0', 0);
      break;
  }
}

// ----- thought bubbles -----

function question(ctx: Ctx, x: number, y: number, s: number, col: string): void {
  ctx.strokeStyle = col; ctx.lineWidth = s * 0.5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(x, y - s * 0.5, s * 0.8, Math.PI * 1.1, Math.PI * 2.35); ctx.quadraticCurveTo(x + s * 0.5, y + s * 0.5, x, y + s * 0.8); ctx.stroke();
  ball(ctx, x, y + s * 1.7, s * 0.34, col, 0);
}

/** A thought bubble with a little picture in it, centred above (x, y). `alpha` fades it in and out. */
export function drawBubble(ctx: Ctx, icon: BubbleIcon, x: number, y: number, scale = 1, t = 0, alpha = 1): void {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha *= Math.min(1, alpha);
  placed(ctx, x, y, scale, false, () => {
    ctx.translate(0, Math.sin(t * 3) * 1.1);
    // the tail, then the round bubble
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = 'rgba(60,60,70,0.6)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.arc(0, -12.2, 10.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ball(ctx, 0.4, 1.8, 1.3, '#ffffff', 0);
    ball(ctx, -1.2, -2.6, 2.0, '#ffffff', 0);
    const ix = 0;
    const iy = -12.2;
    switch (icon) {
      case 'hungry':
        oval(ctx, ix, iy + 3.3, 5.6, 1.7, '#e8a850'); oval(ctx, ix, iy + 1.3, 5.4, 1.4, '#6aa840'); oval(ctx, ix, iy - 0.2, 5.2, 1.5, '#b04a2a'); oval(ctx, ix, iy - 2.2, 5.6, 1.5, '#f2a84a');
        blob(ctx, [[ix - 5.4, iy - 3.2], [ix, iy - 6.6], [ix + 5.4, iy - 3.2], [ix + 4.6, iy - 1.8], [ix - 4.6, iy - 1.8]], '#e8a850', 'rgba(120,70,20,0.5)');
        for (const dx of [-2.4, 0, 2.4]) ball(ctx, ix + dx, iy - 4.4, 0.45, '#fff2c8', 0);
        break;
      case 'thirsty':
        poly(ctx, [[ix - 3.6, iy - 5], [ix + 3.6, iy - 5], [ix + 2.6, iy + 5.2], [ix - 2.6, iy + 5.2]], '#e4f4fc', '#4a90b8');
        poly(ctx, [[ix - 3.1, iy - 1.2], [ix + 3.1, iy - 1.2], [ix + 2.5, iy + 4.7], [ix - 2.5, iy + 4.7]], '#4aa8e8');
        stroke(ctx, [[ix + 1, iy - 3.4], [ix + 3.4, iy - 7.2]], '#e8523a', 1);
        ball(ctx, ix - 1, iy + 1.6, 0.7, 'rgba(255,255,255,0.8)', 0);
        break;
      case 'toilet':
        ball(ctx, ix - 3.6, iy - 3.8, 1.5, '#3a78d8', 0); poly(ctx, [[ix - 6, iy - 2], [ix - 1.2, iy - 2], [ix - 2, iy + 3], [ix - 2.6, iy + 5.6], [ix - 4.6, iy + 5.6], [ix - 5.2, iy + 3]], '#3a78d8');
        ball(ctx, ix + 3.6, iy - 3.8, 1.5, '#e8549a', 0); poly(ctx, [[ix + 3.6, iy - 2.2], [ix + 6.4, iy + 3.4], [ix + 0.8, iy + 3.4]], '#e8549a'); stroke(ctx, [[ix + 2.8, iy + 3.4], [ix + 2.8, iy + 5.6]], '#e8549a', 1.2); stroke(ctx, [[ix + 4.4, iy + 3.4], [ix + 4.4, iy + 5.6]], '#e8549a', 1.2);
        stroke(ctx, [[ix, iy - 5.4], [ix, iy + 5.6]], '#9aa4b0', 0.7);
        break;
      case 'tired':
        ball(ctx, ix - 1, iy, 4.8, '#7a8ae0', 0.2); ball(ctx, ix + 1.6, iy - 1, 4.4, '#ffffff', 0);
        stroke(ctx, [[ix + 2, iy - 4.4], [ix + 5.4, iy - 4.4], [ix + 2, iy - 1], [ix + 5.4, iy - 1]], '#5a6ad8', 1.2);
        break;
      case 'happy': drawEmoji(ctx, 'happy', ix, iy, 5.6, t); break;
      case 'sad': drawEmoji(ctx, 'sad', ix, iy, 5.6, t); break;
      case 'angry': drawEmoji(ctx, 'angry', ix, iy, 5.6, t); break;
      case 'scared': drawEmoji(ctx, 'scared', ix, iy, 5.6, t); break;
      case 'bored': drawEmoji(ctx, 'tired', ix, iy, 5.6, t); break;
      case 'love': heart(ctx, ix, iy + 0.6, 4.2, '#e8445a'); heart(ctx, ix - 3.4, iy - 3.2, 1.6, '#ff8aa0'); break;
      case 'money':
        ball(ctx, ix, iy, 5.4, '#f2c22a', 0.28);
        ctx.strokeStyle = '#8a5a0a'; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.arc(ix, iy, 4.1, 0, 7); ctx.stroke();
        stroke(ctx, [[ix + 1.8, iy - 2.6], [ix - 1.8, iy - 1.8], [ix + 1.8, iy + 1.8], [ix - 1.8, iy + 2.6]], '#8a5a0a', 1.3);
        stroke(ctx, [[ix, iy - 3.8], [ix, iy + 3.8]], '#8a5a0a', 0.9);
        break;
      case 'litter':
        poly(ctx, [[ix - 3.4, iy - 2], [ix + 3.4, iy - 2], [ix + 2.5, iy + 5], [ix - 2.5, iy + 5]], '#8a9aa8', '#5a6a78');
        oval(ctx, ix, iy - 2.6, 4.2, 1.4, '#6a7a88');
        for (const dx of [-1.2, 0, 1.2]) stroke(ctx, [[ix + dx, iy - 0.4], [ix + dx, iy + 3.6]], '#5a6a78', 0.6);
        poly(ctx, [[ix + 2.2, iy - 5.4], [ix + 5, iy - 4.6], [ix + 4.2, iy - 2.4]], '#f4f0e0', '#aaa');
        break;
      case 'camera':
        poly(ctx, [[ix - 5, iy - 2.6], [ix + 5, iy - 2.6], [ix + 5, iy + 4], [ix - 5, iy + 4]], '#4a4a54');
        poly(ctx, [[ix - 2.4, iy - 2.6], [ix - 1.3, iy - 4.4], [ix + 1.3, iy - 4.4], [ix + 2.4, iy - 2.6]], '#4a4a54');
        ball(ctx, ix, iy + 0.8, 2.6, '#9ac8e8', 0.3); ball(ctx, ix, iy + 0.8, 1.2, '#2a4a6a', 0);
        ball(ctx, ix + 3.4, iy - 1.4, 0.7, '#ffd84a', 0);
        break;
      case 'sick': drawEmoji(ctx, 'tired', ix, iy, 5.6, t); ball(ctx, ix, iy + 1.2, 5.6, 'rgba(120,200,80,0.45)', 0); break;
      case 'star': {
        ctx.fillStyle = '#f2b82a'; ctx.beginPath();
        for (let i = 0; i < 10; i++) { const rr = i % 2 ? 2.4 : 5.6; const an = -Math.PI / 2 + (i * Math.PI) / 5; ctx.lineTo(ix + Math.cos(an) * rr, iy + Math.sin(an) * rr); }
        ctx.closePath(); ctx.fill();
        break;
      }
      case 'crowd':
        for (const [dx, dy, c] of [[-3.6, 1.2, '#e0443a'], [3.6, 1.2, '#3a78d8'], [0, -0.6, '#f2b82a']] as const) {
          ball(ctx, ix + dx, iy + dy - 2.2, 2, '#f1c8a0', 0);
          blob(ctx, [[ix + dx - 2.6, iy + dy + 4.4], [ix + dx - 2.3, iy + dy], [ix + dx + 2.3, iy + dy], [ix + dx + 2.6, iy + dy + 4.4]], c, false);
        }
        break;
      case 'lost': question(ctx, ix, iy - 0.8, 3.2, '#3a78d8'); break;
      case 'wow':
        ball(ctx, ix, iy, 5.4, '#ffe45a', 0.25);
        ctx.fillStyle = '#e8284a';
        ctx.beginPath(); ctx.moveTo(ix - 1.6, iy - 4.2); ctx.lineTo(ix + 1.6, iy - 4.2); ctx.lineTo(ix + 0.8, iy + 1.4); ctx.lineTo(ix - 0.8, iy + 1.4); ctx.closePath(); ctx.fill();
        ball(ctx, ix, iy + 3.2, 1.1, '#e8284a', 0);
        for (const a of [0.5, 2.6]) stroke(ctx, [[ix + Math.cos(a) * 6.2, iy + Math.sin(a) * 6.2 - 2], [ix + Math.cos(a) * 7.6, iy + Math.sin(a) * 7.6 - 2]], '#ffc82a', 1);
        break;
      case 'hourglass':
        poly(ctx, [[ix - 3.6, iy - 5], [ix + 3.6, iy - 5], [ix + 0.5, iy], [ix + 3.6, iy + 5], [ix - 3.6, iy + 5], [ix - 0.5, iy]], '#e8f4f8', '#6a8a9a');
        poly(ctx, [[ix - 2.6, iy - 4.2], [ix + 2.6, iy - 4.2], [ix, iy - 0.8]], '#f2b82a');
        poly(ctx, [[ix - 2.8, iy + 4.4], [ix + 2.8, iy + 4.4], [ix, iy + 1.4]], '#f2b82a');
        stroke(ctx, [[ix - 4.2, iy - 5], [ix + 4.2, iy - 5]], '#8a5a2a', 1.1); stroke(ctx, [[ix - 4.2, iy + 5], [ix + 4.2, iy + 5]], '#8a5a2a', 1.1);
        break;
    }
  });
  ctx.restore();
}
