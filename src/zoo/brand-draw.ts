// Drawing the zoo's look (see brand.ts): the logo badge, the gate in the theme's and the logo's colours, and the
// soft tints of the theme. Plain canvas calls; the animal pictures are handed in so that this file does not need render.ts.
import { PALETTE } from './b6b';
import { toIso } from '../farm/iso';
import type { GateStyle } from './artapi';
import { colourOf, emblemOf, themeOf } from './brand';
import { speciesOf } from './data';
import type { Species, Zoo } from './types';

type G = CanvasRenderingContext2D;
type AnimalPic = (g: G, sp: Species, size: number) => void;

const star = (g: G, x: number, y: number, r: number): void => {
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
  }
  g.closePath();
  g.fill();
};

/** An emblem that is a simple shape, drawn in white with its middle at (x, y) and half-size r. */
function shape(g: G, id: string, x: number, y: number, r: number): void {
  g.fillStyle = '#ffffff';
  if (id === 'star') star(g, x, y, r);
  else if (id === 'heart') {
    g.beginPath();
    g.moveTo(x, y + r * 0.9);
    g.bezierCurveTo(x - r * 1.5, y - r * 0.1, x - r * 0.7, y - r * 1.1, x, y - r * 0.35);
    g.bezierCurveTo(x + r * 0.7, y - r * 1.1, x + r * 1.5, y - r * 0.1, x, y + r * 0.9);
    g.fill();
  } else if (id === 'leaf') {
    g.beginPath();
    g.moveTo(x - r * 0.8, y + r * 0.8);
    g.quadraticCurveTo(x - r * 1.1, y - r * 0.9, x + r * 0.9, y - r * 0.9);
    g.quadraticCurveTo(x + r * 1.0, y + r * 0.9, x - r * 0.8, y + r * 0.8);
    g.fill();
  } else {
    // a paw: a pad and four toes
    g.beginPath();
    g.ellipse(x, y + r * 0.35, r * 0.62, r * 0.5, 0, 0, Math.PI * 2);
    g.fill();
    for (const [dx, dy, k] of [[-0.78, -0.1, 0.26], [-0.28, -0.62, 0.28], [0.28, -0.62, 0.28], [0.78, -0.1, 0.26]] as const) {
      g.beginPath();
      g.arc(x + dx * r, y + dy * r, k * r, 0, Math.PI * 2);
      g.fill();
    }
  }
}

/** The logo: a round badge in the logo's colour with its emblem in the middle. `r` is the radius. */
export function drawBadge(g: G, zoo: Pick<Zoo, 'logo'>, x: number, y: number, r: number, animalPic: AnimalPic): void {
  const col = colourOf(zoo.logo.colour).hex;
  const em = emblemOf(zoo.logo.emblem);
  g.save();
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fillStyle = '#fffbe6';
  g.fill();
  g.beginPath();
  g.arc(x, y, r * 0.86, 0, Math.PI * 2);
  g.fillStyle = col;
  g.fill();
  const sp = em.animal ? speciesOf(em.animal) : undefined;
  if (sp) {
    // a pale disc so that any animal can be seen on any colour
    g.beginPath();
    g.arc(x, y, r * 0.78, 0, Math.PI * 2);
    g.fillStyle = 'rgba(255,255,255,0.9)';
    g.fill();
    g.translate(x - r * 0.78, y - r * 0.8);
    animalPic(g, sp, r * 1.56);
  } else shape(g, em.id, x, y, r * 0.52);
  g.restore();
}

/** The look of the gate for this zoo: the theme's pillars and roofs (or the palette the child picked), the logo's colour on the sign, the badge, the level and the name. */
export function gateStyleOf(zoo: Pick<Zoo, 'logo' | 'theme'> & { name?: string; extra?: Pick<Zoo['extra'], 'b6b'> }, animalPic: AnimalPic): GateStyle {
  const th = themeOf(zoo);
  const col = colourOf(zoo.logo.colour).hex;
  const g = zoo.extra?.b6b.gate;
  const pal = g && g.pal !== 'theme' ? PALETTE.get(g.pal) : undefined;
  const base: GateStyle = {
    board: col, boardEdge: th.gate.trim, pillar: th.gate.pillar, pillarTrim: th.gate.trim, roof: th.gate.roof, wall: th.gate.wall,
    flags: [col, th.gate.trim], deco: th.gate.deco,
    logo: (ctx, x, y) => drawBadge(ctx as G, zoo, x, y, 13, animalPic),
    level: g ? g.lv : 4,
    title: g && !g.sign ? 'ZOO' : (zoo.name ?? '').trim().toUpperCase() || 'ZOO',
  };
  // a palette replaces the colours of the theme's gate (the totems and the thatch of a theme stay at the grand levels)
  if (pal) Object.assign(base, { board: pal.board, boardEdge: pal.edge, pillar: pal.wood, pillarTrim: pal.metal, roof: pal.roof, wall: pal.wall, flags: pal.flags });
  return base;
}

/** The tint over a path tile in the zoo's theme (nothing for the classic theme). */
export function tintPath(g: G, zoo: Pick<Zoo, 'theme'>, tx: number, ty: number): void {
  const p = themeOf(zoo).path;
  if (p.alpha <= 0) return;
  const a = toIso(tx, ty);
  const b = toIso(tx + 1, ty);
  const c = toIso(tx + 1, ty + 1);
  const d = toIso(tx, ty + 1);
  g.save();
  g.globalAlpha = p.alpha;
  g.fillStyle = p.tint;
  g.beginPath();
  g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.lineTo(c.x, c.y); g.lineTo(d.x, d.y);
  g.closePath();
  g.fill();
  g.restore();
}

/** Colours a cached picture of scenery with the theme's soft tint, only where the picture has paint. */
export function tintDecor(g: G, zoo: Pick<Zoo, 'theme'>): void {
  const d = themeOf(zoo).decor;
  if (d.alpha <= 0) return;
  g.save();
  g.globalCompositeOperation = 'source-atop';
  g.globalAlpha = d.alpha;
  g.fillStyle = d.tint;
  g.fillRect(-500, -700, 1000, 1000);
  g.restore();
}

/** The art the theme uses for a path (the free dirt path follows the theme's material). */
export function pathArtOf(zoo: Pick<Zoo, 'theme'>, kind: string, art: string): string {
  return kind === 'dirt' ? themeOf(zoo).path.dirtAs : art;
}
