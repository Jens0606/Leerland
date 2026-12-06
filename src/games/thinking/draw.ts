// Drawings for the thinking games: coloured shapes, pictures made of squares
// on a grid, stacks of blocks.
import type { SayKey } from '../../i18n';
import { svg } from '../../ui/dom';

export interface Colour {
  id: string;
  hex: string;
  name: SayKey;
}

export const COLOURS: Colour[] = [
  { id: 'red', hex: '#e5484d', name: 'colourRed' },
  { id: 'blue', hex: '#3b82f6', name: 'colourBlue' },
  { id: 'yellow', hex: '#f5c518', name: 'colourYellow' },
  { id: 'green', hex: '#3fa34d', name: 'colourGreen' },
  { id: 'purple', hex: '#8e5bd0', name: 'colourPurple' },
  { id: 'orange', hex: '#f28c28', name: 'colourOrange' },
];

export type ShapeId = 'circle' | 'square' | 'triangle' | 'star' | 'heart' | 'rectangle' | 'oval' | 'diamond' | 'pentagon' | 'hexagon' | 'octagon';

export interface ShapeInfo {
  id: ShapeId;
  name: SayKey;
  /** corners, for the shapes that have them */
  corners: number;
}

export const SHAPES: ShapeInfo[] = [
  { id: 'circle', name: 'shapeCircle', corners: 0 },
  { id: 'square', name: 'shapeSquare', corners: 4 },
  { id: 'triangle', name: 'shapeTriangle', corners: 3 },
  { id: 'star', name: 'shapeStar', corners: 0 },
  { id: 'heart', name: 'shapeHeart', corners: 0 },
  { id: 'rectangle', name: 'shapeRectangle', corners: 4 },
  { id: 'oval', name: 'shapeOval', corners: 0 },
  { id: 'diamond', name: 'shapeDiamond', corners: 4 },
  { id: 'pentagon', name: 'shapePentagon', corners: 5 },
  { id: 'hexagon', name: 'shapeHexagon', corners: 6 },
  { id: 'octagon', name: 'shapeOctagon', corners: 8 },
];

export const SHAPE: ReadonlyMap<ShapeId, ShapeInfo> = new Map(SHAPES.map((s) => [s.id, s]));

/** The corners of a regular shape with n sides, standing on a flat side where it can. */
function regular(n: number, r = 44): string {
  const turn = n % 2 === 0 ? Math.PI / n : 0;
  const pts: string[] = [];
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + turn + (i * 2 * Math.PI) / n;
    pts.push(`${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ');
}

function starPoints(): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 46 : 19;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    pts.push(`${(50 + r * Math.cos(a)).toFixed(1)},${(52 + r * Math.sin(a)).toFixed(1)}`);
  }
  return pts.join(' ');
}

/** A coloured shape. `scale` below 1 draws it smaller in the same frame. */
export function shape(id: ShapeId, hex: string, scale = 1): SVGSVGElement {
  const s = svg('svg', { viewBox: '0 0 100 100', class: 'drawn-shape', 'data-shape': id, 'aria-hidden': 'true' });
  const look = { fill: hex, stroke: 'rgba(0,0,0,0.25)', 'stroke-width': 3, 'stroke-linejoin': 'round' };
  let el: SVGElement;
  switch (id) {
    case 'circle': el = svg('circle', { cx: 50, cy: 50, r: 43, ...look }); break;
    case 'oval': el = svg('ellipse', { cx: 50, cy: 50, rx: 46, ry: 29, ...look }); break;
    case 'square': el = svg('rect', { x: 10, y: 10, width: 80, height: 80, rx: 4, ...look }); break;
    case 'rectangle': el = svg('rect', { x: 4, y: 24, width: 92, height: 52, rx: 4, ...look }); break;
    case 'triangle': el = svg('polygon', { points: '50,8 94,88 6,88', ...look }); break;
    case 'diamond': el = svg('polygon', { points: '50,4 86,50 50,96 14,50', ...look }); break;
    case 'star': el = svg('polygon', { points: starPoints(), ...look }); break;
    case 'heart': el = svg('path', { d: 'M50 88 C16 62 6 44 6 30 C6 16 17 8 28 8 C38 8 46 14 50 22 C54 14 62 8 72 8 C83 8 94 16 94 30 C94 44 84 62 50 88 Z', ...look }); break;
    case 'pentagon': el = svg('polygon', { points: regular(5, 46), ...look }); break;
    case 'hexagon': el = svg('polygon', { points: regular(6, 46), ...look }); break;
    default: el = svg('polygon', { points: regular(8, 46), ...look });
  }
  if (scale !== 1) el.setAttribute('transform', `translate(50 50) scale(${scale}) translate(-50 -50)`);
  s.append(el);
  return s;
}

// ----- pictures of squares on a grid -----

export type Cell = readonly [x: number, y: number];

export const key = (c: Cell) => `${c[0]},${c[1]}`;

/** Moves a set of squares into the top left corner and puts them in a fixed order. */
export function tidy(cells: Cell[]): Cell[] {
  const minX = Math.min(...cells.map((c) => c[0]));
  const minY = Math.min(...cells.map((c) => c[1]));
  return cells.map((c) => [c[0] - minX, c[1] - minY] as Cell).sort((a, b) => a[1] - b[1] || a[0] - b[0]);
}

export const same = (a: Cell[], b: Cell[]) => tidy(a).map(key).join(' ') === tidy(b).map(key).join(' ');

/** A quarter turn to the right inside a square of `n` by `n`. */
export const turnRight = (cells: Cell[], n: number): Cell[] => cells.map(([x, y]) => [n - 1 - y, x] as Cell);
/** Left becomes right. */
export const flip = (cells: Cell[], n: number): Cell[] => cells.map(([x, y]) => [n - 1 - x, y] as Cell);
/** Top becomes bottom. */
export const flipDown = (cells: Cell[], n: number): Cell[] => cells.map(([x, y]) => [x, n - 1 - y] as Cell);

export function turns(cells: Cell[], n: number): Cell[][] {
  const out = [cells];
  for (let i = 0; i < 3; i++) out.push(turnRight(out[out.length - 1], n));
  return out;
}

/** Exactly the same picture, square for square (no moving about). */
export const identical = (a: Cell[], b: Cell[]) => [...a].map(key).sort().join(' ') === [...b].map(key).sort().join(' ');

/** How long the edge around a set of squares is, counted in sides of a square. */
export function edge(cells: Cell[]): number {
  const set = new Set(cells.map(key));
  let n = 0;
  for (const [x, y] of cells) {
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!set.has(`${x + dx},${y + dy}`)) n++;
  }
  return n;
}

/** True when every square can be reached from every other by going over sides. */
export function joined(cells: Cell[]): boolean {
  if (cells.length === 0) return false;
  const set = new Set(cells.map(key));
  const seen = new Set<string>([key(cells[0])]);
  const todo = [cells[0]];
  while (todo.length) {
    const [x, y] = todo.pop()!;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const k = `${x + dx},${y + dy}`;
      if (set.has(k) && !seen.has(k)) {
        seen.add(k);
        todo.push([x + dx, y + dy]);
      }
    }
  }
  return seen.size === set.size;
}

/** Coloured squares on a grid of `w` by `h`. */
export function gridPicture(cells: Cell[], w: number, h: number, hex: string, cls = ''): SVGSVGElement {
  const s = svg('svg', { viewBox: `-2 -2 ${w * 20 + 4} ${h * 20 + 4}`, class: `grid-picture ${cls}`.trim(), 'aria-hidden': 'true' });
  s.append(svg('rect', { x: 0, y: 0, width: w * 20, height: h * 20, fill: '#fff', stroke: '#b9ad94', 'stroke-width': 1.5, rx: 2 }));
  for (const [x, y] of cells) s.append(svg('rect', { x: x * 20, y: y * 20, width: 20, height: 20, fill: hex }));
  let lines = '';
  for (let x = 1; x < w; x++) lines += `M${x * 20} 0 V${h * 20} `;
  for (let y = 1; y < h; y++) lines += `M0 ${y * 20} H${w * 20} `;
  s.append(svg('path', { d: lines, stroke: '#b9ad94', 'stroke-width': 1, fill: 'none' }));
  return s;
}

/** Blocks stacked on a floor, seen from a corner. `heights[y][x]` is how many stand on that square. */
export function blockStack(heights: number[][]): SVGSVGElement {
  const rows = heights.length;
  const cols = heights[0].length;
  const top = Math.max(...heights.flat());
  const dx = 20, dy = 11, up = 22;
  const width = (cols + rows) * dx;
  const height = (cols + rows) * dy + top * up;
  const s = svg('svg', { viewBox: `-3 -3 ${width + 6} ${height + 6}`, class: 'block-stack', 'aria-hidden': 'true' });
  const at = (x: number, y: number, z: number) => [(x - y + rows) * dx, (x + y) * dy + (top - z) * up];
  const poly = (pts: number[][], fill: string) => svg('polygon', { points: pts.map((p) => p.join(',')).join(' '), fill, stroke: '#5b4a2e', 'stroke-width': 1.5, 'stroke-linejoin': 'round' });
  // from the back to the front, from the floor up
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      for (let z = 0; z < heights[y][x]; z++) {
        const a = at(x, y, z + 1), b = at(x + 1, y, z + 1), c = at(x + 1, y + 1, z + 1), d = at(x, y + 1, z + 1);
        const c0 = at(x + 1, y + 1, z), d0 = at(x, y + 1, z), b0 = at(x + 1, y, z);
        s.append(poly([d, c, c0, d0], '#e9a43b'), poly([c, b, b0, c0], '#c9822a'), poly([a, b, c, d], '#ffd27a'));
      }
    }
  }
  return s;
}

/**
 * Tells a game how much room its picture has, now and whenever the screen
 * changes: the question area without the answers below (or beside) it.
 */
export function fitStage(stage: HTMLElement, apply: (width: number, height: number) => void): void {
  const body = stage.parentElement;
  if (!body || typeof ResizeObserver === 'undefined') return;
  let seen = false;
  const measure = () => {
    if (!stage.isConnected) {
      // the question is over: nothing left to fit
      if (seen) stop();
      return;
    }
    seen = true;
    const cs = getComputedStyle(body);
    const answers = body.querySelector<HTMLElement>('.q-answers');
    const beside = cs.gridTemplateColumns.trim().split(/\s+/).length > 1;
    // The room is measured from the screen, not from the box the picture sits
    // in: that box grows with its picture, and would never shrink again.
    const box = body.getBoundingClientRect();
    const screen = body.closest<HTMLElement>('.screen');
    const edge = screen ? parseFloat(getComputedStyle(screen).paddingBottom) || 0 : 0;
    let w = Math.min(body.clientWidth, window.innerWidth - Math.max(0, box.left)) - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    let h = window.innerHeight - edge - (box.top + window.scrollY) - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    if (answers && answers.offsetHeight > 0) {
      if (beside) w -= answers.offsetWidth + (parseFloat(cs.columnGap) || 0);
      else h -= answers.offsetHeight + (parseFloat(cs.rowGap) || 0);
    }
    apply(Math.max(0, Math.floor(w)), Math.max(0, Math.floor(h)));
  };
  const ro = new ResizeObserver(measure);
  const stop = () => {
    ro.disconnect();
    window.removeEventListener('resize', measure);
  };
  ro.observe(body);
  const answers = body.querySelector('.q-answers');
  if (answers) ro.observe(answers);
  window.addEventListener('resize', measure);
}
