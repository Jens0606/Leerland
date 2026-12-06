// Farm things that the picture set does not have, drawn here in the same
// friendly style: a field, a well, a wind pump, a barn and so on.
import { svg } from '../ui/dom';

type Draw = (s: SVGSVGElement) => void;

const p = (d: string, fill: string, more: Record<string, string | number> = {}) => svg('path', { d, fill, ...more });
const rect = (x: number, y: number, w: number, h: number, fill: string, rx = 0, more: Record<string, string | number> = {}) => svg('rect', { x, y, width: w, height: h, fill, rx, ...more });
const circle = (cx: number, cy: number, r: number, fill: string, more: Record<string, string | number> = {}) => svg('circle', { cx, cy, r, fill, ...more });
const ellipse = (cx: number, cy: number, rx: number, ry: number, fill: string, more: Record<string, string | number> = {}) => svg('ellipse', { cx, cy, rx, ry, fill, ...more });
const line = (d: string, stroke: string, width: number) => svg('path', { d, fill: 'none', stroke, 'stroke-width': width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });

const ART: Record<string, Draw> = {
  field(s) {
    s.append(rect(6, 8, 88, 84, '#8a5a34', 12), rect(10, 12, 80, 76, '#a06a3c', 9));
    for (const y of [26, 42, 58, 74]) s.append(line(`M16 ${y} Q32 ${y - 6} 50 ${y} T84 ${y}`, '#7b4e2b', 4));
  },
  beehive(s) {
    s.append(rect(22, 80, 56, 8, '#8a5a34', 3));
    for (const [y, w] of [[62, 56], [46, 50], [30, 40], [16, 26]] as const) s.append(ellipse(50, y + 9, w / 2, 10, '#f2b63c', { stroke: '#c98a1b', 'stroke-width': 3 }));
    s.append(ellipse(50, 68, 7, 9, '#5a3a1c'));
    s.append(ellipse(80, 30, 6, 4.5, '#f6d24a', { stroke: '#3a2a12', 'stroke-width': 2 }), ellipse(16, 46, 6, 4.5, '#f6d24a', { stroke: '#3a2a12', 'stroke-width': 2 }));
    s.append(line('M80 26 V34 M16 42 V50', '#3a2a12', 2));
  },
  well(s) {
    s.append(rect(20, 52, 60, 38, '#b9b3a8', 8), rect(26, 58, 48, 26, '#8f897e', 5));
    s.append(ellipse(50, 54, 30, 9, '#6fc3e8', { stroke: '#8f897e', 'stroke-width': 4 }));
    s.append(line('M26 54 V22 M74 54 V22', '#7b4e2b', 6), p('M14 26 L50 6 L86 26 Z', '#c4563a'));
    s.append(line('M50 22 V40', '#5a3a1c', 2.5), rect(43, 40, 14, 12, '#9a6a3a', 2));
  },
  scarecrow(s) {
    s.append(line('M50 40 V92 M22 50 H78', '#8a5a34', 6));
    s.append(p('M30 44 H70 L66 74 H34 Z', '#d9534f'), circle(50, 28, 14, '#f6d79a'));
    s.append(p('M30 20 H70 L60 8 H40 Z', '#c98a1b'), rect(26, 19, 48, 5, '#a8700f', 2));
    s.append(circle(45, 27, 2, '#3a2a12'), circle(55, 27, 2, '#3a2a12'), line('M44 34 Q50 38 56 34', '#3a2a12', 2));
    s.append(line('M22 50 l-6 -6 M22 50 l-7 3 M78 50 l6 -6 M78 50 l7 3', '#e2b84a', 3));
  },
  oven(s) {
    s.append(p('M12 90 V52 A38 38 0 0 1 88 52 V90 Z', '#c8743e'), p('M20 90 V54 A30 30 0 0 1 80 54 V90 Z', '#dd8a52'));
    s.append(p('M32 90 V66 A18 18 0 0 1 68 66 V90 Z', '#3a2a12'), p('M40 90 Q50 62 60 90 Z', '#f6a623'), p('M45 90 Q50 74 55 90 Z', '#ffe08a'));
    s.append(rect(44, 6, 12, 14, '#9a5a30', 2), rect(8, 88, 84, 6, '#8f897e', 3));
  },
  barn(s) {
    s.append(p('M12 92 V44 L30 20 H70 L88 44 V92 Z', '#c0392b'), p('M6 46 L28 16 H72 L94 46 L88 50 L68 24 H32 L12 50 Z', '#7b2a20'));
    s.append(rect(36, 54, 28, 38, '#f4ede0', 2), line('M36 54 L64 92 M64 54 L36 92', '#c0392b', 4), rect(36, 54, 28, 38, 'none', 2, { stroke: '#c0392b', 'stroke-width': 3 }));
    s.append(rect(42, 30, 16, 12, '#f4ede0', 2));
  },
  windpump(s) {
    s.append(line('M38 94 L48 40 M62 94 L52 40 M42 74 H58 M44 58 H56 M41 80 L58 66 M59 80 L42 66', '#7d8590', 4));
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      s.append(line(`M50 30 L${50 + 24 * Math.cos(a)} ${30 + 24 * Math.sin(a)}`, '#b9c0c9', 7));
    }
    s.append(circle(50, 30, 6, '#5d6570'), p('M74 30 L92 22 V38 Z', '#c0392b'));
  },
  silo(s) {
    s.append(rect(28, 30, 44, 62, '#cfd6dd', 4), p('M28 32 A22 20 0 0 1 72 32 Z', '#c0392b'));
    for (const y of [46, 60, 74]) s.append(line(`M28 ${y} H72`, '#a9b2bb', 3));
    s.append(rect(44, 74, 12, 18, '#7d8590', 2));
  },
  dam(s) {
    s.append(ellipse(50, 54, 46, 38, '#d8c79a'), ellipse(50, 54, 40, 32, '#58b6e4'), ellipse(40, 46, 18, 10, '#8fd2f0', { opacity: 0.8 }));
    s.append(line('M24 60 q6 -5 12 0 M56 68 q6 -5 12 0 M60 44 q6 -5 12 0', '#e6f6fd', 3));
    s.append(line('M84 30 V14 M90 34 V20', '#4f9f46', 3), ellipse(84, 13, 3, 6, '#7b4e2b'), ellipse(90, 19, 3, 6, '#7b4e2b'));
  },
  fence(s) {
    s.append(line('M6 44 H94 M6 68 H94', '#b98b55', 7));
    for (const x of [18, 50, 82]) s.append(p(`M${x - 8} 90 V32 L${x} 22 L${x + 8} 32 V90 Z`, '#d3a66e', { stroke: '#a67a45', 'stroke-width': 2.5 }));
  },
  gate(s) {
    s.append(line('M6 90 V24 M94 90 V24', '#a67a45', 9));
    s.append(line('M14 38 H86 M14 62 H86 M14 38 L86 78 M14 78 L86 38', '#d3a66e', 6));
    s.append(circle(78, 54, 4, '#6b4a2a'));
  },
  storehouse(s) {
    s.append(rect(14, 44, 72, 46, '#c98a4a', 4), p('M6 48 L50 14 L94 48 Z', '#a8472f'));
    s.append(rect(38, 58, 24, 32, '#7b4e2b', 3), line('M50 58 V90', '#5a3a1c', 2), circle(55, 76, 2, '#f2b63c'));
    s.append(line('M20 54 H34 M66 54 H80', '#a8702f', 3));
  },
  warehouse(s) {
    s.append(rect(6, 40, 88, 50, '#9aa6b0', 4), p('M2 44 L50 16 L98 44 Z', '#5f7d95'));
    s.append(rect(20, 54, 26, 36, '#6b7a86', 2), rect(54, 54, 26, 36, '#6b7a86', 2));
    s.append(line('M20 64 H46 M20 74 H46 M54 64 H80 M54 74 H80', '#8c9aa6', 2));
  },
  sawmill(s) {
    s.append(rect(10, 46, 56, 44, '#b98b55', 4), p('M4 50 L38 20 L72 50 Z', '#8a5a34'));
    s.append(rect(24, 62, 28, 28, '#5a3a1c', 2));
    s.append(circle(82, 66, 14, '#cfd6dc', { stroke: '#8c9aa6', 'stroke-width': 3 }), circle(82, 66, 3, '#5a6670'));
    for (const [x, y] of [[70, 86], [84, 86], [77, 78]] as const) s.append(ellipse(x, y, 8, 6, '#c98a4a', { stroke: '#8a5a34', 'stroke-width': 2 }));
  },
  kiln(s) {
    s.append(p('M10 90 V52 A40 36 0 0 1 90 52 V90 Z', '#c1583c'));
    for (const y of [60, 72, 84]) s.append(line(`M12 ${y} H88`, '#a8472f', 2));
    s.append(p('M34 90 V68 A16 14 0 0 1 66 68 V90 Z', '#2a1d12'), p('M42 90 Q50 66 58 90 Z', '#f6a623'), p('M46 90 Q50 76 54 90 Z', '#ffe08a'));
    s.append(rect(42, 8, 16, 22, '#8c5a4a', 2), ellipse(50, 8, 8, 3, '#d9d2c9'));
  },
  clay(s) {
    s.append(ellipse(50, 74, 40, 14, '#a9552d'), p('M14 72 Q22 38 50 34 Q80 38 86 72 Z', '#c9693a'), p('M30 66 Q38 46 52 44 Q66 46 70 66 Z', '#dd8451'));
    s.append(ellipse(42, 52, 8, 4, '#f0a074', { opacity: 0.7 }));
  },
  plank(s) {
    for (const [y, c] of [[60, '#c98a4a'], [42, '#d9a05b'], [24, '#e0ae6a']] as const) {
      s.append(rect(8, y, 84, 16, c, 3, { stroke: '#8a5a34', 'stroke-width': 2.5 }));
      s.append(line(`M18 ${y + 8} H46 M58 ${y + 8} H80`, '#a8702f', 2));
    }
  },
  path(s) {
    s.append(rect(4, 4, 92, 92, '#e2cfa0', 14));
    for (const [x, y, rx, ry] of [[28, 26, 16, 11], [66, 30, 18, 12], [42, 54, 17, 12], [74, 66, 14, 11], [26, 76, 15, 10], [56, 82, 11, 8]] as const) {
      s.append(ellipse(x, y, rx, ry, '#c9c2b6', { stroke: '#a8a092', 'stroke-width': 2.5 }));
    }
  },
};

export function hasArt(name: string): boolean {
  return name in ART;
}

/** A drawing of one of the farm's own things. */
export function art(name: string, cls = ''): SVGSVGElement {
  const s = svg('svg', { viewBox: '0 0 100 100', class: `pic farm-art ${cls}`.trim(), 'aria-hidden': 'true' });
  ART[name]?.(s);
  return s;
}
