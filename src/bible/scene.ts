// Draws a scene of a Bible story: a coloured sky and ground, and the pictures
// (people, animals, things) standing in it.
import type { Actor, Scene, Sky } from '../content/bible/types';
import { h, pic, svg } from '../ui/dom';

interface Look {
  top: string;
  bottom: string;
  /** the ground: its colour, and how far up the scene it reaches (percent of the height from the bottom) */
  ground?: [colour: string, back: string, height: number];
  sun?: [x: number, y: number, colour: string];
  moon?: boolean;
  stars?: boolean;
  clouds?: string;
  rain?: boolean;
  waves?: [string, string];
  hills?: string;
  rays?: boolean;
  wall?: boolean;
  city?: boolean;
  peaks?: boolean;
}

const LOOKS: Record<Sky, Look> = {
  day: { top: '#7cc8f5', bottom: '#e1f5ff', ground: ['#5fbf57', '#7ed66b', 22], sun: [128, 20, '#ffd54a'], clouds: '#ffffff', hills: '#8ddf7a' },
  dawn: { top: '#ff9f80', bottom: '#ffe9a8', ground: ['#6cb560', '#85c874', 20], sun: [80, 62, '#ffcf5c'], clouds: '#fff3e0', hills: '#9ad083' },
  dusk: { top: '#5b3f8c', bottom: '#ff9a6b', ground: ['#3f5e3a', '#4f7448', 20], sun: [30, 66, '#ffb347'], clouds: '#ffcba4', hills: '#55734b' },
  night: { top: '#0a1a47', bottom: '#2c428f', ground: ['#1f3a2e', '#2a4a3a', 20], moon: true, stars: true },
  storm: { top: '#3f4754', bottom: '#8e99a8', ground: ['#4b6b4a', '#5c7d58', 20], clouds: '#59616e', rain: true },
  desert: { top: '#ffd48a', bottom: '#fff0c4', ground: ['#f0c27a', '#f7d79b', 30], sun: [130, 18, '#ffb300'], hills: '#f4cf8e' },
  sea: { top: '#7cc8f5', bottom: '#d5f0ff', sun: [130, 18, '#ffd54a'], clouds: '#ffffff', waves: ['#2f8fd8', '#4aa8ec'] },
  water: { top: '#1c7fc4', bottom: '#69c7ee', waves: ['#145f9d', '#1c7fc4'] },
  garden: { top: '#8fd6ff', bottom: '#eaffd9', ground: ['#3fae4c', '#5fcf62', 30], sun: [128, 18, '#ffe066'], clouds: '#ffffff', hills: '#78d37a' },
  field: { top: '#8dd0f5', bottom: '#f3f9d2', ground: ['#c9b94d', '#dccf6d', 28], sun: [128, 18, '#ffd54a'], clouds: '#ffffff', hills: '#b6c95c' },
  mountain: { top: '#7bb8e8', bottom: '#dcefff', ground: ['#6a8f5a', '#7ea46c', 14], sun: [132, 18, '#ffe38a'], clouds: '#ffffff', peaks: true },
  city: { top: '#8fcdf3', bottom: '#f6e7c7', ground: ['#b99b72', '#c9ae88', 14], sun: [132, 18, '#ffd54a'], clouds: '#ffffff', city: true },
  indoor: { top: '#f3dfbd', bottom: '#f8ecd2', ground: ['#a9733f', '#bf8a52', 30], wall: true },
  temple: { top: '#e9d9a8', bottom: '#fdf3d0', ground: ['#c8a45d', '#d9b872', 26], wall: true, rays: true },
  cave: { top: '#3b2a22', bottom: '#6a4e3c', ground: ['#4a3529', '#5a4234', 24] },
  fire: { top: '#4a1d12', bottom: '#f26a1b', ground: ['#3b1e12', '#4d2a18', 18], rays: true },
  heaven: { top: '#ffe9a0', bottom: '#ffffff', clouds: '#ffffff', rays: true, ground: ['#ffffff', '#fff7d6', 14] },
  dark: { top: '#0b1030', bottom: '#1a2152', ground: ['#10162f', '#18204a', 16], stars: true },
};

const W = 160;
const H = 100;

function el(tag: string, attrs: Record<string, string | number>, ...kids: Node[]): SVGElement {
  return svg(tag as 'g', attrs, ...kids);
}

function cloud(x: number, y: number, s: number, colour: string): SVGElement {
  const g = el('g', { transform: `translate(${x} ${y}) scale(${s})`, fill: colour, opacity: 0.95 });
  g.append(el('ellipse', { cx: 0, cy: 0, rx: 14, ry: 6 }), el('ellipse', { cx: -8, cy: -3, rx: 8, ry: 6 }), el('ellipse', { cx: 6, cy: -5, rx: 9, ry: 7 }));
  return g;
}

/** The sky and ground of a place, as a picture that stretches to fill its frame. */
export function backdrop(kind: Sky): SVGSVGElement {
  const look = LOOKS[kind];
  const id = `sk-${kind}`;
  const root = svg('svg', { viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: 'none', class: `scene-sky sky-${kind}`, 'aria-hidden': 'true' });
  const grad = el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 });
  grad.append(el('stop', { offset: '0', 'stop-color': look.top }), el('stop', { offset: '1', 'stop-color': look.bottom }));
  root.append(el('defs', {}, grad), el('rect', { width: W, height: H, fill: `url(#${id})` }));
  if (look.rays) {
    const rays = el('g', { opacity: 0.22, fill: '#fff6b0', transform: 'translate(80 40)' });
    for (let i = 0; i < 12; i++) rays.append(el('polygon', { points: '0,0 -9,-90 9,-90', transform: `rotate(${i * 30})` }));
    root.append(rays);
  }
  if (look.stars) {
    for (let i = 0; i < 26; i++) root.append(el('circle', { cx: (i * 53) % W, cy: (i * 31) % 55, r: 0.5 + (i % 3) * 0.35, fill: '#fffbe0', opacity: 0.85 }));
  }
  if (look.sun) root.append(el('circle', { cx: look.sun[0], cy: look.sun[1], r: 11, fill: look.sun[2] }), el('circle', { cx: look.sun[0], cy: look.sun[1], r: 16, fill: look.sun[2], opacity: 0.25 }));
  if (look.moon) root.append(el('circle', { cx: 128, cy: 20, r: 10, fill: '#fff5c8' }), el('circle', { cx: 123, cy: 17, r: 9, fill: '#14286b', opacity: 0.35 }));
  if (look.clouds) root.append(cloud(30, 20, 1, look.clouds), cloud(95, 12, 0.8, look.clouds), cloud(60, 34, 0.6, look.clouds));
  if (look.peaks) root.append(el('polygon', { points: '0,70 28,28 52,62 78,22 110,64 138,34 160,66 160,100 0,100', fill: '#9aa8b8' }), el('polygon', { points: '28,28 36,42 28,38 20,44', fill: '#ffffff' }), el('polygon', { points: '78,22 87,38 78,34 70,40', fill: '#ffffff' }));
  if (look.hills) root.append(el('ellipse', { cx: 30, cy: 80, rx: 60, ry: 22, fill: look.hills }), el('ellipse', { cx: 125, cy: 84, rx: 70, ry: 24, fill: look.hills, opacity: 0.9 }));
  if (look.city) {
    // flat-roofed clay houses, close together, some with an upper room
    const g = el('g', {});
    for (let i = 0; i < 8; i++) {
      const x = -4 + i * 21;
      const y = [60, 52, 58, 48, 56, 50, 61, 54][i];
      if (i % 2) g.append(el('rect', { x: x + 4, y: y - 9, width: 11, height: 10, fill: '#dcc197' }), el('rect', { x: x + 8, y: y - 6, width: 3, height: 4, fill: '#9c7a50' }));
      g.append(el('rect', { x, y, width: 23, height: 100 - y, fill: i % 2 ? '#d3b487' : '#dfc69e' }), el('rect', { x: x - 0.8, y, width: 24.6, height: 2, fill: '#c3a171' }), el('rect', { x: x + 4, y: y + 7, width: 3.4, height: 5, rx: 1.5, fill: '#9c7a50' }), el('rect', { x: x + 14, y: y + 7, width: 3.4, height: 5, rx: 1.5, fill: '#9c7a50' }), el('path', { d: `M${x + 8} 88 v-12 q3.5 -5 7 0 v12 Z`, fill: '#a5835a' }));
    }
    root.append(g);
  }
  if (look.wall) {
    root.append(el('rect', { x: 0, y: 0, width: W, height: 70, fill: look.top }), el('path', { d: 'M66 46 V24 Q66 11 80 11 Q94 11 94 24 V46 Z', fill: '#a8dcff', stroke: '#c9a873', 'stroke-width': 3 }), el('path', { d: 'M67.5 45 V39 Q74 35 80 39 T92.5 38 V45 Z', fill: '#9ccf7d' }), el('rect', { x: 61, y: 45, width: 38, height: 4, rx: 1, fill: '#d9bb88' }), el('path', { d: 'M10 18 h9 M24 34 h8 M120 16 h10 M138 36 h9 M112 52 h8 M36 56 h9', stroke: '#dcc094', 'stroke-width': 1.6, 'stroke-linecap': 'round' }));
  }
  if (look.ground) {
    const [c, back, hgt] = look.ground;
    const top = H - hgt;
    root.append(el('path', { d: `M0 ${top + 4} Q40 ${top - 3} 80 ${top + 2} T160 ${top + 1} V100 H0 Z`, fill: back }), el('rect', { x: 0, y: top + 8, width: W, height: H - top - 8, fill: c }));
  }
  if (look.waves) {
    const [deep, light] = look.waves;
    const top = kind === 'water' ? 0 : 52;
    root.append(el('rect', { x: 0, y: top, width: W, height: H - top, fill: light }));
    for (let r = 0; r < 4; r++) {
      const y = top + 8 + r * 11;
      root.append(el('path', { d: `M0 ${y} q10 -5 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 V100 H0 Z`, fill: r % 2 ? light : deep, opacity: 0.55 }));
    }
  }
  if (look.rain) {
    for (let i = 0; i < 40; i++) root.append(el('path', { d: `M${(i * 37) % W} ${(i * 23) % 80} l-3 8`, stroke: '#cfe3ff', 'stroke-width': 0.8, opacity: 0.7 }));
  }
  return root;
}

const PEOPLE = /^bible-(man|woman|old|boy|girl|king|queen|ruler|angel|blind|farmer|shepherd|soldier|adam|eve)/;

function actorEl(a: Actor): HTMLElement {
  const img = pic(a.pic, `actor${a.move ? ` move-${a.move}` : ''}${a.flip ? ' flip' : ''}`);
  img.style.left = `${a.x}%`;
  img.style.top = `${a.y}%`;
  // (the drawn people show head and shoulders, so they are given a little more room than a face)
  img.style.width = `${PEOPLE.test(a.pic) ? a.size * 1.25 : a.size}%`;
  img.dataset.pic = a.pic;
  return img as unknown as HTMLElement;
}

/** A whole scene in its frame. */
export function sceneView(s: Scene): HTMLElement {
  const frame = h('div', { class: 'bible-scene', 'data-sky': s.sky, 'data-actors': s.actors.length });
  frame.append(backdrop(s.sky) as unknown as Node, ...s.actors.map(actorEl));
  return frame;
}
