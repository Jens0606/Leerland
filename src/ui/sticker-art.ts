// The pictures of the stickers, drawn from simple shapes. Every sticker is made
// from its theme and a number: the number picks the colours and the extras, so a
// collection has no two the same. (All original drawings: look-alikes of nothing.)
import type { Sticker, ThemeId } from '../content/stickers';
import { svg } from './dom';

type G = SVGGElement;
const S = (tag: Parameters<typeof svg>[0], attrs: Record<string, string | number>, ...kids: Node[]) => svg(tag as 'g', attrs, ...kids);
const circle = (cx: number, cy: number, r: number, fill: string, extra: Record<string, string | number> = {}) => S('circle', { cx, cy, r, fill, ...extra });
const rect = (x: number, y: number, w: number, h: number, fill: string, rx = 0, extra: Record<string, string | number> = {}) => S('rect', { x, y, width: w, height: h, rx, fill, ...extra });
const path = (d: string, fill: string, extra: Record<string, string | number> = {}) => S('path', { d, fill, ...extra });
const line = (d: string, stroke: string, w = 3) => S('path', { d, fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
const star = (cx: number, cy: number, r: number, fill: string) => {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 ? r * 0.45 : r;
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`);
  }
  return S('polygon', { points: pts.join(' '), fill });
};

const SKIN = ['#ffd9b8', '#f3b98f', '#c98a5b', '#8d5a3b', '#ffe3c8'];
const HAIR = ['#f4d35e', '#7a4a2a', '#2b2b3b', '#e86a92', '#8ec5ff', '#ffffff', '#b57edc', '#ff8c42'];
const ICE = ['#bfe6ff', '#9ad0f5', '#d8f1ff', '#c9b8ff', '#aee9e3'];
const BODY = ['#e63946', '#2a9df4', '#ffbe0b', '#2ec4b6', '#9b5de5', '#ff7f11', '#06d6a0', '#ef476f'];
const pickOf = <T>(list: readonly T[], n: number): T => list[((n % list.length) + list.length) % list.length];

function face(g: G, cx: number, cy: number, r: number, skin: string, v: number): void {
  g.append(circle(cx, cy, r, skin), circle(cx - r * 0.35, cy - r * 0.05, r * 0.1, '#222'), circle(cx + r * 0.35, cy - r * 0.05, r * 0.1, '#222'));
  g.append(line(`M${cx - r * 0.3} ${cy + r * 0.38} Q${cx} ${cy + r * (0.55 + (v % 3) * 0.08)} ${cx + r * 0.3} ${cy + r * 0.38}`, '#c0392b', 2.5));
  g.append(circle(cx - r * 0.58, cy + r * 0.25, r * 0.13, '#ff9aa8', { opacity: 0.6 }), circle(cx + r * 0.58, cy + r * 0.25, r * 0.13, '#ff9aa8', { opacity: 0.6 }));
}

function crown(g: G, cx: number, y: number, w: number, fill: string, gem: string): void {
  g.append(path(`M${cx - w / 2} ${y + 10} L${cx - w / 2} ${y} L${cx - w / 4} ${y + 6} L${cx} ${y - 3} L${cx + w / 4} ${y + 6} L${cx + w / 2} ${y} L${cx + w / 2} ${y + 10} Z`, fill, { stroke: '#b8860b', 'stroke-width': 1 }));
  g.append(circle(cx, y + 5, 2.4, gem));
}

function snowflake(g: G, cx: number, cy: number, r: number, stroke: string, arms: number): void {
  for (let i = 0; i < arms; i++) {
    const a = (Math.PI * 2 * i) / arms;
    const x = cx + r * Math.cos(a);
    const y = cy + r * Math.sin(a);
    g.append(line(`M${cx} ${cy} L${x.toFixed(1)} ${y.toFixed(1)}`, stroke, 3));
    for (const f of [0.55, 0.8]) {
      const bx = cx + r * f * Math.cos(a);
      const by = cy + r * f * Math.sin(a);
      for (const s of [-1, 1]) {
        const b = a + s * 0.7;
        g.append(line(`M${bx.toFixed(1)} ${by.toFixed(1)} L${(bx + r * 0.22 * Math.cos(b)).toFixed(1)} ${(by + r * 0.22 * Math.sin(b)).toFixed(1)}`, stroke, 2.2));
      }
    }
  }
}

const ART: Record<ThemeId, (g: G, v: number) => void> = {
  ice(g, v) {
    const hair = pickOf(HAIR, v + 2);
    const dress = pickOf(ICE, v);
    g.append(path('M50 54 Q22 60 20 90 L80 90 Q78 60 50 54 Z', hair));
    g.append(path('M36 62 L64 62 L76 92 L24 92 Z', dress, { stroke: '#7fb2d9', 'stroke-width': 1.5 }));
    for (let i = 0; i < 3 + (v % 3); i++) g.append(circle(32 + i * 9, 82 - (i % 2) * 6, 1.8, '#fff'));
    face(g, 50, 40, 15, pickOf(SKIN, v + 1), v);
    g.append(path('M35 36 Q50 14 65 36 Q58 26 50 26 Q42 26 35 36 Z', hair));
    crown(g, 50, 17, 22, '#ffe066', pickOf(['#7fd8ff', '#ff8fd0', '#9bf6c3'], v));
    if (v % 2) snowflake(g, 82, 22, 9, '#8fc8ee', 6);
  },
  snow(g, v) {
    snowflake(g, 50, 52, 38, pickOf(['#7fc4f0', '#a58cf0', '#59c9c0', '#ff9ec4'], v), 6 + (v % 3) * 2);
    g.append(circle(50, 52, 11, pickOf(SKIN, v)), circle(46, 51, 1.6, '#222'), circle(54, 51, 1.6, '#222'));
    g.append(line('M46 57 Q50 60 54 57', '#c0392b', 2));
    crown(g, 50, 33, 20, '#ffe066', '#7fd8ff');
    for (let i = 0; i < 4; i++) g.append(circle(14 + ((v * 17 + i * 31) % 72), 12 + ((v * 11 + i * 23) % 76), 2, '#fff', { opacity: 0.9 }));
  },
  pop(g, v) {
    const hair = pickOf(HAIR, v + 3);
    g.append(circle(24, 40, 9, hair), circle(76, 40, 9, hair));
    face(g, 50, 44, 20, pickOf(SKIN, v), v);
    g.append(path('M30 36 Q50 8 70 36 Q50 24 30 36 Z', hair));
    // star glasses
    g.append(star(40, 44, 7, pickOf(['#ff4d8d', '#4dc3ff', '#ffd23f'], v)), star(60, 44, 7, pickOf(['#ff4d8d', '#4dc3ff', '#ffd23f'], v)));
    g.append(path('M32 68 L68 68 L74 92 L26 92 Z', pickOf(BODY, v + 1)));
    g.append(rect(46, 70, 8, 16, '#333', 4), circle(50, 68, 6, '#555'));
    if (v % 3 === 0) g.append(star(84, 18, 7, '#ffd23f'));
  },
  glow(g, v) {
    const c = pickOf(['#ff5fa2', '#59c3ff', '#b46bff', '#5fffa8'], v);
    for (const [r, o] of [[44, 0.15], [36, 0.25], [28, 0.4]] as const) g.append(circle(50, 50, r, c, { opacity: o }));
    g.append(path('M50 34 C38 34 34 44 38 54 C42 62 44 72 44 90 L56 90 C56 72 58 62 62 54 C66 44 62 34 50 34 Z', '#2b2b45'));
    g.append(circle(50, 28, 11, pickOf(SKIN, v)), path('M38 28 Q50 8 62 28 Q50 18 38 28 Z', pickOf(HAIR, v + 5)));
    g.append(rect(61, 38, 5, 14, '#ddd', 2), circle(63.5, 36, 5, c));
    g.append(line('M20 24 L20 38', '#fff', 2.5), circle(17, 39, 3, '#fff'), line('M82 60 L82 74', '#fff', 2.5), circle(79, 75, 3, '#fff'));
    for (let i = 0; i < 3; i++) g.append(star(18 + ((v * 13 + i * 29) % 64), 14 + ((v * 7 + i * 41) % 70), 3, '#fff'));
  },
  axo(g, v) {
    const body = pickOf(['#ffb3c7', '#9fd8ff', '#ffe08a', '#f3f3f3', '#a8e6cf'], v);
    const gill = pickOf(['#ff6f91', '#4ea8de', '#f4a261', '#ff9ec4', '#52b788'], v);
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) g.append(line(`M${50 + s * 26} ${48 + i * 9} L${50 + s * 40} ${40 + i * 12}`, gill, 5));
    g.append(S('ellipse', { cx: 50, cy: 54, rx: 30, ry: 26, fill: body }));
    g.append(circle(40, 50, 4, '#222'), circle(60, 50, 4, '#222'), circle(41.4, 48.6, 1.3, '#fff'), circle(61.4, 48.6, 1.3, '#fff'));
    g.append(line('M43 62 Q50 69 57 62', '#7a3b4f', 2.5), circle(32, 60, 4, gill, { opacity: 0.5 }), circle(68, 60, 4, gill, { opacity: 0.5 }));
    const extra = v % 5;
    if (extra === 0) g.append(circle(62, 30, 5, '#ff6f91'), circle(68, 27, 4, '#ff9ec4'), circle(56, 27, 4, '#ff9ec4'));
    if (extra === 1) g.append(path('M36 30 L44 18 L52 30 Z', '#ffe066'));
    if (extra === 2) for (let i = 0; i < 3; i++) g.append(circle(78 + i * 3, 24 - i * 9, 3.5 - i * 0.6, '#cfeaff', { stroke: '#7fb2d9', 'stroke-width': 1 }));
    if (extra === 3) g.append(path('M40 32 L50 38 L60 32 L50 28 Z', '#ff4d8d'), circle(50, 33, 2.2, '#fff'));
  },
  cars(g, v) {
    const c = pickOf(BODY, v);
    g.append(path('M10 66 L16 50 Q20 42 30 42 L66 42 Q76 42 82 52 L92 58 Q96 62 94 70 L94 72 L8 72 Z', c));
    g.append(path('M24 48 L34 48 L34 58 L18 58 Z M40 48 L62 48 L72 58 L40 58 Z', '#cfeeff'));
    if (v % 3 === 0) g.append(rect(10, 63, 84, 4, '#fff', 0, { opacity: 0.8 }));
    if (v % 3 === 1) g.append(rect(8, 38, 18, 4, '#333', 1), rect(12, 38, 3, 8, '#333'));
    if (v % 3 === 2) g.append(star(50, 66, 5, '#fff'));
    for (const x of [28, 74]) g.append(circle(x, 74, 10, '#333'), circle(x, 74, 4.5, '#ddd'));
    g.append(circle(90, 62, 3, '#fff2a8'));
    if (v % 2) g.append(line('M2 56 L8 56 M0 62 L6 62', '#9aa7b0', 2));
  },
  trucks(g, v) {
    const c = pickOf(BODY, v);
    const box = pickOf(['#f5f5f5', '#ffd166', '#8ecae6', '#b7e4c7'], v + 2);
    g.append(rect(6, 34, 50, 36, box, 3, { stroke: '#555', 'stroke-width': 1.5 }));
    g.append(path('M58 70 L58 42 L78 42 L92 56 L92 70 Z', c), path('M64 46 L76 46 L86 56 L64 56 Z', '#cfeeff'));
    if (v % 2) g.append(rect(14, 44, 34, 12, c, 3)); else g.append(star(31, 52, 9, c));
    for (const x of [22, 44, 78]) g.append(circle(x, 74, 9, '#333'), circle(x, 74, 4, '#ddd'));
    if (v % 3 === 0) g.append(rect(66, 34, 6, 8, '#333'));
  },
  robots(g, v) {
    const c = pickOf(['#a9b8c9', '#ffb703', '#8ecae6', '#95d5b2', '#cdb4db', '#ff9f9f'], v);
    g.append(line('M50 26 L50 14', '#555', 3), circle(50, 12, 4.5, pickOf(BODY, v + 3)));
    g.append(rect(24, 26, 52, 44, c, 9, { stroke: '#4a5560', 'stroke-width': 2 }));
    g.append(rect(18, 40, 6, 14, '#4a5560', 2), rect(76, 40, 6, 14, '#4a5560', 2));
    const eye = v % 3;
    if (eye === 0) g.append(circle(38, 44, 7, '#fff'), circle(62, 44, 7, '#fff'), circle(38, 44, 3, '#222'), circle(62, 44, 3, '#222'));
    if (eye === 1) g.append(rect(30, 38, 40, 12, '#223', 5), rect(34, 42, 8, 4, '#4dffd2', 2), rect(58, 42, 8, 4, '#4dffd2', 2));
    if (eye === 2) g.append(rect(31, 38, 14, 12, '#fff', 3), rect(55, 38, 14, 12, '#fff', 3), circle(38, 44, 3, '#e63946'), circle(62, 44, 3, '#e63946'));
    for (let i = 0; i < 4; i++) g.append(rect(36 + i * 8, 58, 5, 6, '#4a5560', 1));
    g.append(rect(32, 72, 36, 16, c, 4, { stroke: '#4a5560', 'stroke-width': 2 }), circle(50, 80, 4, pickOf(BODY, v)));
  },
  dinos(g, v) {
    const c = pickOf(['#6bbf59', '#4fb0c6', '#f0a04b', '#b185db', '#7a9e3c', '#e56b6f'], v);
    const plate = pickOf(['#ff9f1c', '#ef476f', '#ffd166', '#a0e7e5'], v + 2);
    g.append(path('M10 74 Q8 52 30 46 Q40 22 66 28 Q84 30 86 44 L92 46 L86 52 Q80 60 70 58 L68 74 L58 74 L56 64 L38 64 L36 74 Z', c));
    g.append(path('M10 74 Q2 68 6 58 Q14 66 22 66 Z', c));
    for (let i = 0; i < 4; i++) g.append(path(`M${30 + i * 10} ${48 - (i % 2) * 5} L${34 + i * 10} ${36 - (i % 2) * 5} L${38 + i * 10} ${48 - (i % 2) * 5} Z`, plate));
    g.append(circle(74, 38, 3.4, '#fff'), circle(75, 38, 1.6, '#222'), line('M80 48 Q86 48 88 45', '#7a3b2f', 2));
    if (v % 2) for (let i = 0; i < 3; i++) g.append(circle(44 + i * 8, 56, 2, '#fff', { opacity: 0.7 }));
    if (v % 3 === 0) g.append(star(20, 24, 6, '#ffd23f'));
  },
  rockets(g, v) {
    const c = pickOf(BODY, v);
    g.append(path('M50 8 Q70 28 66 62 L34 62 Q30 28 50 8 Z', '#f4f4f8', { stroke: '#8a94a6', 'stroke-width': 1.5 }));
    g.append(path('M50 8 Q58 14 62 26 L38 26 Q42 14 50 8 Z', c));
    g.append(circle(50, 42, 8, '#9bd8ff', { stroke: '#4a5560', 'stroke-width': 2 }));
    g.append(path('M34 50 L20 72 L34 66 Z M66 50 L80 72 L66 66 Z', c));
    g.append(path('M40 62 L60 62 L56 74 L44 74 Z', '#999'));
    g.append(path(`M44 74 Q50 ${92 + (v % 3) * 3} 56 74 Z`, '#ffb703'), path('M47 74 Q50 86 53 74 Z', '#ff6b35'));
    for (let i = 0; i < 4; i++) g.append(circle(12 + ((v * 19 + i * 23) % 76), 10 + ((v * 13 + i * 37) % 60), 1.8, '#ffe066'));
    if (v % 2) g.append(circle(82, 22, 7, '#d8c3a5'), circle(84, 20, 2, '#b8a283'));
  },
  heroes(g, v) {
    const cape = pickOf(BODY, v);
    const suit = pickOf(BODY, v + 3);
    g.append(path('M32 40 L10 90 L90 90 L68 40 Z', cape, { opacity: 0.9 }));
    g.append(path('M36 44 L64 44 L68 84 L32 84 Z', suit));
    g.append(star(50, 62, 9, '#ffe066'));
    face(g, 50, 30, 15, pickOf(SKIN, v + 2), v);
    g.append(path('M33 27 Q50 20 67 27 L66 36 Q50 30 34 36 Z', pickOf(['#222', '#e63946', '#2a9df4', '#9b5de5'], v)));
    g.append(circle(43, 29, 3, '#fff'), circle(57, 29, 3, '#fff'), circle(43, 29, 1.4, '#222'), circle(57, 29, 1.4, '#222'));
    g.append(path('M32 48 L20 58 L32 60 Z M68 48 L80 58 L68 60 Z', suit));
    if (v % 2) g.append(star(18, 18, 6, '#ffd23f'), star(84, 26, 4, '#fff'));
  },
};

/** The picture of a sticker, as an SVG with a round backing in the colours of its tier. */
export function stickerArt(s: Sticker, cls = ''): SVGSVGElement {
  const root = svg('svg', { viewBox: '0 0 100 100', class: `sticker t${s.tier} theme-${s.theme} ${cls}`.trim(), 'aria-hidden': 'true', 'data-tier': s.tier, 'data-theme': s.theme });
  const ring = ['#9aa3ad', '#7fb2d9', '#e0a800', '#c77dff'][s.tier];
  root.append(circle(50, 50, 48, s.tier === 0 ? '#e8ebee' : '#ffffff', { stroke: ring, 'stroke-width': s.tier >= 2 ? 4 : 2.5 }));
  const g = svg('g', { class: 'sticker-art' });
  ART[s.theme](g, s.v);
  root.append(g);
  if (s.tier >= 2) {
    root.append(path('M18 30 Q30 12 52 10', 'none', { stroke: '#fff', 'stroke-width': 5, 'stroke-linecap': 'round', opacity: 0.8 }));
    root.append(star(84, 20, 6, s.tier === 2 ? '#ffd23f' : '#fff'));
  }
  if (s.tier === 3) {
    root.append(circle(50, 50, 48, 'url(#sticker-shine)', { class: 'sticker-shine', opacity: 0.55 }));
    for (const [x, y] of [[16, 70], [86, 66], [70, 12]]) root.append(star(x, y, 4, '#fff'));
  }
  return root;
}

/** Shared gradient for shiny stickers: put this once in the page (a hidden svg). */
export function stickerDefs(): SVGSVGElement {
  const d = svg('svg', { width: 0, height: 0, class: 'sticker-defs', 'aria-hidden': 'true' });
  const grad = svg('linearGradient', { id: 'sticker-shine', x1: 0, y1: 0, x2: 1, y2: 1 },
    svg('stop', { offset: '0', 'stop-color': '#ffffff', 'stop-opacity': 0 }),
    svg('stop', { offset: '0.35', 'stop-color': '#ffe6ff', 'stop-opacity': 0.9 }),
    svg('stop', { offset: '0.5', 'stop-color': '#bff3ff', 'stop-opacity': 0.9 }),
    svg('stop', { offset: '0.65', 'stop-color': '#fff2b3', 'stop-opacity': 0.9 }),
    svg('stop', { offset: '1', 'stop-color': '#ffffff', 'stop-opacity': 0 }));
  d.append(svg('defs', {}, grad));
  return d;
}
