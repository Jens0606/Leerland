// Only pictures: what the events and the new staff add to the picture of the zoo. Holiday decorations (lights and a
// tree at Christmas, flags and braai smoke on Heritage Day, balloons and fireworks at New Year), Easter eggs, the vehicles
// that bring the guests, the patient of the conservation centre, the speech bubbles of guests and the guide, and the fireworks sky.
// render.ts calls the three functions at its three places; nothing here changes the zoo.
import { upright } from './flip';
import { toIso } from '../farm/iso';
import { personHeight, fromGuest, drawBubble, type BubbleIcon } from './artapi';
import { openRequests } from './b4-guests';
import type { ReqKind } from './b4-rt';
import { drawEgg, drawFlag, drawLights, drawXmasTree } from './art/extra';
import { ITEM } from './catalogue';
import { speciesOf } from './data';
import { stepArrivals, vehiclesNow, walkersNow } from './arrivals';
import { eggsOf } from './events';
import { forecourtThings, stampVehicle } from './forecourt';
import { ENTRANCE } from './layout';
import { rotPoint } from './turn';
import { realOf } from './turn-zoo';
import type { Scene } from './render';
import { CENTRE } from './rescue';
import { nameInSentence, sayingOf, sentenceText } from './talk';
import type { Species, VisitorLook } from './types';

export interface Drawable { d: number; f: () => void }
interface View { x0: number; y0: number; x1: number; y1: number }
export interface Helpers {
  /** draws an animal standing at a picture position */
  animal: (sp: Species, x: number, y: number, t: number, asleep: boolean) => void;
  /** draws a guest who walks at a picture position */
  person: (id: number, look: VisitorLook, x: number, y: number, t: number, left: boolean) => void;
}

/** How big people are drawn (PEOPLE_SCALE of render.ts). */
const PEOPLE = 1.2;

const tileTop = (x: number, y: number, z: number): [number, number] => {
  const p = toIso(x, y);
  return [p.x, p.y - z];
};

/** The things that stand in the world and are drawn with the animals and guests in their order. */
export function extraDrawables(g: CanvasRenderingContext2D, s: Scene, v: View, h: Helpers): Drawable[] {
  const out: Drawable[] = [];
  const { zoo } = s;
  const gate = ENTRANCE;
  const seen = (x: number, y: number): boolean => x >= v.x0 - 2 && x <= v.x1 + 2 && y >= v.y0 - 2 && y <= v.y1 + 2;
  // (what stands by the gate, the eggs, the bus and the patient are worked out for the zoo as it is, then turned with it for the picture)
  const K = s.turn ?? 0;
  const rz = s.real ?? zoo;
  const isoR = (x: number, y: number) => { const q = rotPoint(K, x, y); return toIso(q.x, q.y); };
  const dR = (x: number, y: number): number => { const q = rotPoint(K, x, y); return q.x + q.y; };
  const seenR = (x: number, y: number): boolean => { const q = rotPoint(K, x, y); return seen(q.x, q.y); };
  const tileTopR = (x: number, y: number, z: number): [number, number] => { const q = isoR(x, y); return [q.x, q.y - z]; };
  // holidays
  const hol = s.holiday;
  if (hol && !s.far) {
    if (hol === 'christmas') {
      out.push({ d: dR(gate.x + 3.4, gate.y - 0.6), f: () => { const c = isoR(gate.x + 3.4, gate.y - 0.6); drawXmasTree(g, c.x, c.y, 0.8, s.t); } });
      out.push({ d: dR(gate.x + 1, gate.y + 1.2), f: () => drawLights(g, tileTopR(gate.x - 1, gate.y + 0.2, 42), tileTopR(gate.x + 2.2, gate.y + 0.2, 42), s.t, 9) });
      for (const it of zoo.items) {
        if (ITEM.get(it.kind)?.tag !== 'lamp' || !seen(it.x, it.y)) continue;
        out.push({ d: it.x + it.y + 1.2, f: () => { const [x, y] = tileTop(it.x + 0.5, it.y + 0.5, 30); drawLights(g, [x - 9, y + 6], [x + 9, y + 6], s.t + it.id, 4); } });
      }
    } else if (hol === 'heritage') {
      for (const dx of [-1.4, 2.4]) out.push({ d: dR(gate.x + dx, gate.y + 0.3), f: () => { const c = isoR(gate.x + dx, gate.y + 0.3); drawFlag(g, c.x, c.y, 0.9, s.t + dx); } });
      let n = 0;
      for (const k of Object.keys(zoo.paths)) {
        if (++n % 5 !== 0 || n > 60) continue;
        const [px, py] = k.split(',').map(Number);
        if (!seen(px, py)) continue;
        out.push({ d: px + py + 0.9, f: () => { const c = toIso(px + 0.9, py + 0.9); drawFlag(g, c.x, c.y, 0.6, s.t + px); } });
      }
      // braai smoke over the food stalls
      for (const it of zoo.items) {
        const tag = ITEM.get(it.kind)?.tag;
        if ((tag !== 'food' && tag !== 'restaurant') || !seen(it.x, it.y)) continue;
        out.push({ d: it.x + it.y + 1.6, f: () => {
          const [x, y] = tileTop(it.x + 0.5, it.y + 0.5, 28);
          for (let i = 0; i < 3; i++) {
            const age = ((s.t * 0.5 + i / 3) % 1);
            g.fillStyle = `rgba(210,210,215,${0.45 * (1 - age)})`;
            g.beginPath();
            g.arc(x + Math.sin(age * 6 + i) * 3, y - age * 22, 2.5 + age * 4, 0, Math.PI * 2);
            g.fill();
          }
        } });
      }
    } else if (hol === 'newyear') {
      const cols = ['#e8442a', '#f2b82a', '#3a78d8', '#3aa860', '#9a4ac8'];
      for (let i = 0; i < 5; i++) {
        const dx = -1.8 + i * 1.2;
        out.push({ d: dR(gate.x + dx, gate.y + 0.5), f: () => {
          const [x, y] = tileTopR(gate.x + dx, gate.y + 0.4, 0);
          const sway = Math.sin(s.t * 1.6 + i) * 2;
          g.strokeStyle = 'rgba(60,60,60,0.6)';
          g.lineWidth = 0.8;
          g.beginPath();
          g.moveTo(x, y);
          g.lineTo(x + sway, y - 42);
          g.stroke();
          g.fillStyle = cols[i];
          g.beginPath();
          g.ellipse(x + sway, y - 49, 6, 7.5, 0, 0, Math.PI * 2);
          g.fill();
        } });
      }
    }
  }
  // easter eggs
  for (const e of eggsOf(rz)) {
    if (!seenR(e.x, e.y)) continue;
    out.push({ d: dR(e.x, e.y), f: () => { const c = isoR(e.x, e.y); drawEgg(g, c.x, c.y, e.col, 1.15, s.t); } });
  }
  // the vehicles on the road and in the bays, and the guests on their way between them and the gate
  stepArrivals(rz, s.t);
  if (!s.far) for (const f of forecourtThings(g, rz, K)) if (seenR(f.x, f.y)) out.push({ d: dR(f.x, f.y), f: f.f });
  for (const c of vehiclesNow(rz)) {
    if (!seenR(c.x, c.y)) continue;
    out.push({ d: dR(c.x, c.y) + 0.1, f: () => { const p = isoR(c.x, c.y); stampVehicle(g, c, c.angle + (K * Math.PI) / 2, p.x, p.y); } });
  }
  for (const w of walkersNow(rz)) {
    if (!seenR(w.x, w.y)) continue;
    const p = isoR(w.x, w.y);
    out.push({ d: dR(w.x, w.y), f: () => h.person(w.id, w.look, p.x, p.y, s.t, K === 0 ? w.left : K === 2 ? !w.left : false) });
  }
  // the patient of the conservation centre rests in its pen
  const p = zoo.extra.patient;
  const sp = p ? speciesOf(p.sp) : undefined;
  if (p && sp) {
    const centre = rz.items.find((i) => i.kind === CENTRE);
    if (centre) {
      const px = centre.x + 3.2;
      const py = centre.y + 1.6;
      out.push({ d: dR(px, py) + 0.2, f: () => {
        const c = isoR(px, py);
        h.animal(sp, c.x, c.y, s.t, false);
        // a bandage, and the care meter
        g.strokeStyle = '#f4f4f0';
        g.lineWidth = 3;
        g.beginPath();
        g.moveTo(c.x - 7, c.y - 14 - sp.size * 3);
        g.lineTo(c.x + 7, c.y - 8 - sp.size * 3);
        g.stroke();
        const w = 34;
        const bx = c.x - w / 2;
        const by = c.y - 36 - sp.size * 9;
        g.fillStyle = 'rgba(255,255,255,0.9)';
        g.fillRect(bx - 1.5, by - 1.5, w + 3, 8);
        g.fillStyle = p.care >= 100 ? '#43a047' : '#4fc3f7';
        g.fillRect(bx, by, (w * Math.min(100, p.care)) / 100, 5);
      } });
    }
  }
  return out;
}

/** Wraps a sentence into lines of at most `max` characters. */
function wrap(text: string, max: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    if (cur && (cur + ' ' + w).length > max) { lines.push(cur); cur = w; } else cur = cur ? `${cur} ${w}` : w;
  }
  if (cur) lines.push(cur);
  return lines;
}

function speech(g: CanvasRenderingContext2D, x: number, y: number, lines: string[], k: number, alpha: number, colour: string): void {
  g.save();
  upright(g, x);
  g.globalAlpha = Math.max(0, Math.min(1, alpha));
  g.font = `bold ${Math.round(11 * k)}px sans-serif`;
  g.textAlign = 'center';
  const w = Math.max(...lines.map((l) => g.measureText(l).width)) + 14 * k;
  const h = lines.length * 13 * k + 8 * k;
  g.fillStyle = '#ffffff';
  g.strokeStyle = colour;
  g.lineWidth = 1.6;
  g.beginPath();
  g.roundRect(x - w / 2, y - h, w, h, 8 * k);
  g.fill();
  g.stroke();
  g.beginPath();
  g.moveTo(x - 4 * k, y - 0.5);
  g.lineTo(x, y + 6 * k);
  g.lineTo(x + 4 * k, y - 0.5);
  g.closePath();
  g.fillStyle = '#ffffff';
  g.fill();
  g.fillStyle = '#2a2a38';
  lines.forEach((l, i) => g.fillText(l, x, y - h + 13 * k * (i + 1) + 1 * k));
  g.restore();
}

/** The picture in the bubble of each kind of request. */
const REQ_ICON: Record<ReqKind, BubbleIcon | 'tree'> = { toilet: 'toilet', snack: 'hungry', shade: 'tree', bench: 'tired', species: 'love', photo: 'camera' };

/** What the guests ask for: a bubble with a picture, a gold ring that glows and a little "!" (the child answers by building the thing, or by a tap). */
function drawRequests(g: CanvasRenderingContext2D, s: Scene, v: View): void {
  if (s.far) return;
  const k = Math.max(1, Math.min(2.4, 1.7 / s.cam.zoom));
  let n = 0;
  for (const { id, req } of openRequests(s.real ?? s.zoo)) {
    const p = s.zoo.visitors.find((o) => o.id === id);
    if (!p || p.x < v.x0 || p.x > v.x1 || p.y < v.y0 || p.y > v.y1 || n++ >= 6) continue;
    const c = toIso(p.x, p.y);
    const top = c.y - personHeight(fromGuest(p.look)) * PEOPLE - 6 - (p.thoughtLeft > 0 ? 30 * k : 0);
    const al = Math.min(1, req.left / 4, (req.life - req.left + 0.3) / 0.3);
    const pop = 0.8 + 0.2 * Math.min(1, (req.life - req.left) / 0.4);
    const sc = k * pop;
    const icon = REQ_ICON[req.kind];
    g.save();
    g.globalAlpha = Math.max(0, al);
    drawBubble(g, icon === 'tree' ? 'happy' : icon, c.x, top, sc, s.t, 1);
    const bob = Math.sin(s.t * 3) * 1.1 * sc;
    const cx = c.x;
    const cy = top - 12.2 * sc + bob;
    if (icon === 'tree') {
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(cx, cy, 9 * sc, 0, Math.PI * 2);
      g.fill();
      // (a shady tree: what the guest asks for)
      g.fillStyle = '#8a5a34';
      g.fillRect(cx - 1.1 * sc, cy + 1 * sc, 2.2 * sc, 6 * sc);
      for (const [dx, dy, r, c2] of [[-3, -0.5, 3.6, '#3f8a30'], [3, -0.5, 3.6, '#3f8a30'], [0, -3.2, 4.2, '#5fae46']] as const) {
        g.fillStyle = c2;
        g.beginPath();
        g.arc(cx + dx * sc, cy + dy * sc, r * sc, 0, Math.PI * 2);
        g.fill();
      }
    }
    // the gold ring (it glows) and a "!"
    g.strokeStyle = `rgba(255,179,0,${0.7 + 0.3 * Math.sin(s.t * 5)})`;
    g.lineWidth = 2.6 * sc;
    g.beginPath();
    g.arc(cx, cy, 12 * sc, 0, Math.PI * 2);
    g.stroke();
    const bx = cx + 9.5 * sc;
    const by = cy - 9.5 * sc;
    g.fillStyle = '#ff6f00';
    g.beginPath();
    g.arc(bx, by, 4.6 * sc, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#ffffff';
    g.lineWidth = 1.5 * sc;
    g.beginPath();
    g.moveTo(bx, by - 2.6 * sc);
    g.lineTo(bx, by + 0.6 * sc);
    g.stroke();
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.arc(bx, by + 2.4 * sc, 0.9 * sc, 0, Math.PI * 2);
    g.fill();
    g.restore();
  }
}

const DID_YOU_KNOW = { af: 'Het jy geweet?', en: 'Did you know?' };

/** The speech bubbles: what guests say, and the "did you know?" of a guide telling a fun fact. Drawn over everything, in the zoo's own coordinates. */
export function drawSpeech(g: CanvasRenderingContext2D, s: Scene, v: View): void {
  if (s.far) return;
  const k = Math.max(1, Math.min(2.2, 1.5 / s.cam.zoom));
  for (const p of s.zoo.visitors) {
    const say = sayingOf(realOf(p));
    if (!say || p.x < v.x0 || p.x > v.x1 || p.y < v.y0 || p.y > v.y1) continue;
    const c = toIso(p.x, p.y);
    const art = fromGuest(p.look);
    const top = c.y - personHeight(art) * PEOPLE - 4 - (p.thoughtLeft > 0 ? 30 * k : 0);
    const al = Math.min(1, say.age / 0.25, say.left / 0.5);
    speech(g, c.x, top, wrap(sentenceText(say.s, say.sp, s.lang), 22), k, al, '#6a8ad8');
  }
  for (const m of s.zoo.staff) {
    if (!m.talk || m.off || m.x < v.x0 || m.x > v.x1 || m.y < v.y0 || m.y > v.y1) continue;
    const c = toIso(m.x, m.y);
    const sp = speciesOf(m.talk.sp);
    const lines = [DID_YOU_KNOW[s.lang]];
    if (sp) lines.push(nameInSentence(sp[s.lang], s.lang).replace(/^./, (ch) => ch.toUpperCase()) + '!');
    speech(g, c.x, c.y - 44 * PEOPLE - 10 - (k - 1) * 6, lines, k, Math.min(1, m.talk.left / 0.5), '#d8a02a');
  }
  drawRequests(g, s, v);
}

/** The sky at night on New Year: fireworks (the screen's own coordinates, after the night has been drawn). */
export function drawSky(g: CanvasRenderingContext2D, s: Scene, dark: number): void {
  if (s.holiday !== 'newyear' || dark < 0.3 || s.far) return;
  const { w, h } = s.size;
  const cols = ['#ff5a4a', '#ffd24a', '#5ac8ff', '#7aff8a', '#ff9ae0'];
  g.save();
  g.globalCompositeOperation = 'lighter';
  for (let b = 0; b < 3; b++) {
    const period = 3.4;
    const age = ((s.t + b * 1.15) % period) / period;
    const n = Math.floor((s.t + b * 1.15) / period);
    const cx = (0.18 + ((n * 37 + b * 29) % 64) / 100) * w;
    const cy = (0.12 + ((n * 17 + b * 23) % 24) / 100) * h;
    const col = cols[(n + b) % cols.length];
    if (age < 0.18) {
      // the rocket going up
      g.fillStyle = col;
      g.fillRect(cx - 1, cy + (0.18 - age) * 900, 2, 8);
      continue;
    }
    const a = (age - 0.18) / 0.82;
    g.strokeStyle = col;
    g.fillStyle = col;
    g.globalAlpha = Math.max(0, 1 - a) * 0.9 * Math.min(1, dark * 1.6);
    g.lineWidth = 2;
    for (let i = 0; i < 14; i++) {
      const ang = (i / 14) * Math.PI * 2;
      const r0 = 10 + a * 50;
      const r1 = 18 + a * 78;
      g.beginPath();
      g.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0 + a * 14);
      g.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1 + a * 22);
      g.stroke();
    }
  }
  g.restore();
}
