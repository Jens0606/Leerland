// What batch 5 paints over the picture: a tint on each themed zone and its name, the whole-zoo skin (a soft wash with a few cheap ornaments),
// fireflies by the lamps of the glow safari and the rescue helicopter flying over. Every piece is capped, so that the frame stays as light as before.
import { toIso } from '../farm/iso';
import { upright } from './flip';

export interface B5Scene {
  skin: string;
  safari: number;
  zones: Array<{ bx: number; by: number; colour: string; label: string }>;
  /** seconds since the rescue helicopter appeared (null: none in the sky) */
  heli: number | null;
}

type G = CanvasRenderingContext2D;

/** The tint of each themed zone, in the world (drawn before anything stands on the ground). */
export function drawZoneTints(g: G, zones: B5Scene['zones']): void {
  for (const z of zones.slice(0, 40)) {
    const a = toIso(z.bx * 12, z.by * 12);
    const b = toIso(z.bx * 12 + 12, z.by * 12);
    const c = toIso(z.bx * 12 + 12, z.by * 12 + 12);
    const d = toIso(z.bx * 12, z.by * 12 + 12);
    g.beginPath();
    g.moveTo(a.x, a.y);
    g.lineTo(b.x, b.y);
    g.lineTo(c.x, c.y);
    g.lineTo(d.x, d.y);
    g.closePath();
    g.fillStyle = z.colour;
    g.globalAlpha = 0.22;
    g.fill();
    g.globalAlpha = 0.8;
    g.strokeStyle = z.colour;
    g.lineWidth = 4;
    g.setLineDash([14, 10]);
    g.stroke();
    g.setLineDash([]);
    g.globalAlpha = 1;
  }
}

/** The name of each zone on a little flag at its middle. */
export function drawZoneNames(g: G, zones: B5Scene['zones']): void {
  g.textAlign = 'center';
  g.font = 'bold 15px sans-serif';
  for (const z of zones.slice(0, 40)) {
    const c = toIso(z.bx * 12 + 6, z.by * 12 + 1.2);
    g.save();
    upright(g, c.x);
    const w = g.measureText(z.label).width + 14;
    g.fillStyle = 'rgba(255,255,255,0.82)';
    g.strokeStyle = z.colour;
    g.lineWidth = 2;
    g.beginPath();
    g.roundRect ? g.roundRect(c.x - w / 2, c.y - 16, w, 22, 6) : g.rect(c.x - w / 2, c.y - 16, w, 22);
    g.fill();
    g.stroke();
    g.fillStyle = '#2a2a2a';
    g.fillText(z.label, c.x, c.y);
    g.restore();
  }
}

const WASH: Record<string, { fill: string; mode: GlobalCompositeOperation; edge: string }> = {
  jungle: { fill: 'rgba(40,150,70,0.16)', mode: 'source-over', edge: 'rgba(20,90,40,0.28)' },
  winter: { fill: 'rgba(170,210,255,0.2)', mode: 'source-over', edge: 'rgba(120,170,230,0.3)' },
  fairground: { fill: 'rgba(255,170,90,0.14)', mode: 'source-over', edge: 'rgba(200,60,110,0.22)' },
};

/** The skin of the whole zoo, in screen space: a soft wash, a coloured edge and a few ornaments (flags, snow dust, drifting leaves). */
export function drawSkin(g: G, skin: string, w: number, h: number, t: number, light: boolean): void {
  const s = WASH[skin];
  if (!s) return;
  g.globalCompositeOperation = s.mode;
  g.fillStyle = s.fill;
  g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = 'source-over';
  const rim = g.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.45, w / 2, h / 2, Math.max(w, h) * 0.75);
  rim.addColorStop(0, 'rgba(0,0,0,0)');
  rim.addColorStop(1, s.edge);
  g.fillStyle = rim;
  g.fillRect(0, 0, w, h);
  if (light) return;
  if (skin === 'fairground') {
    // a string of flags along the top
    const cols = ['#e8445a', '#f2c22a', '#3a78d8', '#3aa850', '#e86aa8'];
    const n = Math.ceil(w / 34);
    g.strokeStyle = 'rgba(60,40,30,0.6)';
    g.lineWidth = 1.2;
    g.beginPath();
    for (let i = 0; i <= n; i++) {
      const x = i * 34;
      const y = 8 + Math.sin(i * 0.7 + t * 1.5) * 1.5 + Math.sin((x / w) * Math.PI) * 10;
      i ? g.lineTo(x, y) : g.moveTo(x, y);
    }
    g.stroke();
    for (let i = 0; i < n; i++) {
      const x = i * 34 + 17;
      const y = 8 + Math.sin((x / w) * Math.PI) * 10;
      g.fillStyle = cols[i % cols.length];
      g.beginPath();
      g.moveTo(x - 8, y);
      g.lineTo(x + 8, y);
      g.lineTo(x, y + 14 + Math.sin(t * 2 + i) * 1.2);
      g.closePath();
      g.fill();
    }
  } else if (skin === 'winter' || skin === 'jungle') {
    // a few specks drifting down: snow dust, or leaves
    const n = 16;
    for (let i = 0; i < n; i++) {
      const sp = 14 + (i % 5) * 5;
      const x = ((i * 97.3 + t * (skin === 'winter' ? 6 : 10) * (1 + (i % 3) * 0.3)) % (w + 40)) - 20;
      const y = ((i * 61.7 + t * sp) % (h + 20)) - 10;
      g.fillStyle = skin === 'winter' ? 'rgba(255,255,255,0.85)' : i % 2 ? 'rgba(90,170,60,0.8)' : 'rgba(200,170,60,0.8)';
      g.beginPath();
      if (skin === 'winter') g.arc(x, y, 1.6 + (i % 3) * 0.5, 0, Math.PI * 2);
      else g.ellipse(x, y, 4, 2, t + i, 0, Math.PI * 2);
      g.fill();
    }
  }
}

/** Fireflies drifting round the lamps (glow safari, in the dark): at most a dozen, drawn additively. */
export function drawFireflies(g: G, spots: Array<[number, number]>, t: number, na: number): void {
  if (!spots.length) return;
  const n = Math.min(12, spots.length * 3);
  for (let i = 0; i < n; i++) {
    const [x, y] = spots[i % spots.length];
    const a = t * (0.4 + (i % 4) * 0.13) + i * 2.1;
    const px = x + Math.cos(a) * (26 + (i % 3) * 10);
    const py = y - 24 + Math.sin(a * 1.3) * 16;
    const pulse = 0.5 + 0.5 * Math.sin(t * 3 + i * 1.7);
    const r = 7 + pulse * 3;
    const gr = g.createRadialGradient(px, py, 0, px, py, r);
    gr.addColorStop(0, `rgba(210,255,120,${na * (0.5 + pulse * 0.4)})`);
    gr.addColorStop(1, 'rgba(210,255,120,0)');
    g.fillStyle = gr;
    g.fillRect(px - r, py - r, r * 2, r * 2);
  }
}

/** The rescue helicopter flying across the top of the picture (six seconds), a little red cross on its side. */
export function drawHeli(g: G, w: number, h: number, secs: number): void {
  if (secs < 0 || secs > 6) return;
  const f = secs / 6;
  const x = w + 60 - f * (w + 160);
  const y = h * 0.16 + Math.sin(f * Math.PI * 2) * 10;
  g.save();
  g.translate(x, y);
  g.fillStyle = 'rgba(0,0,0,0.12)';
  g.beginPath();
  g.ellipse(0, h * 0.5, 30, 7, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#f4f4f0';
  g.strokeStyle = '#6a6a70';
  g.lineWidth = 1.4;
  g.beginPath();
  g.ellipse(0, 0, 24, 14, 0, 0, Math.PI * 2);
  g.fill();
  g.stroke();
  g.fillRect(18, -4, 34, 6);
  g.fillStyle = '#d8453a';
  g.fillRect(-4, -9, 8, 18);
  g.fillRect(-9, -4, 18, 8);
  g.fillStyle = '#9ad2e8';
  g.beginPath();
  g.ellipse(-12, -3, 7, 6, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#6a6a70';
  g.fillRect(-2, -20, 4, 6);
  g.strokeStyle = 'rgba(60,60,70,0.7)';
  g.lineWidth = 2.4;
  const sp = Math.sin(secs * 40) * 38;
  g.beginPath();
  g.moveTo(-sp, -20);
  g.lineTo(sp, -20);
  g.stroke();
  g.beginPath();
  g.moveTo(50, -6);
  g.lineTo(50, 6);
  g.stroke();
  g.restore();
}
