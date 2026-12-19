// One colouring page: a picture split into areas, with an outline on top.
// Three layers lie on each other: the colours of the areas (below), the
// brush strokes (middle) and the black outline (above). Everything the
// child does goes on one list, so that Undo takes back the last thing.
import { BASE } from '../platform';
import { h } from '../ui/dom';
import { StrokeLayer, addPoint, trackPointer, type Dot, type Mask, type Stroke } from './pad';
import { packColour } from './palette';
import { LINE_ART, findRegions, labelLineArt, outlineOf, type Regions } from './regions';
import { lessonSvg, type Lesson } from './lessons';
import type { ToolState } from './tools';

/** The pad of a picture from the picture set is this many units wide and high. */
export const SIZE = 480;
/** The pad of a detailed picture (a lesson drawn as a colouring page): fine lines need many pixels. */
export const DETAIL = ((navigator as { deviceMemory?: number }).deviceMemory ?? 8) >= 4 ? 2048 : 1536;
const LINE = packColour('#2b2b2b');
const WHITE = packColour('#ffffff');

type Op = { k: 'fill'; label: number; prev: number; next: number } | { k: 'stroke' };

export class ColourPage {
  readonly el: HTMLElement;
  readonly regions: Regions;
  /** the pad is this many units wide and high */
  readonly size: number;
  /** strokes stay inside the area they were started in */
  inside = true;
  /** while true a touch is not painting (the picture is being moved about) */
  paused = false;
  private fills: HTMLCanvasElement;
  private fillCtx: CanvasRenderingContext2D;
  private strokes: StrokeLayer;
  private cols: Uint32Array;
  private ops: Op[] = [];
  /** what Undo took away, last one first (Redo puts it back) */
  private undone: Op[] = [];
  private stop: () => void;
  private live: Stroke | null = null;
  private boxes: Int32Array | null = null;
  private masks = new Map<number, Mask>();
  /** called after anything changed */
  onChange: () => void = () => undefined;

  private constructor(regions: Regions, lines: HTMLCanvasElement, private tools: () => ToolState, private width: () => number) {
    this.regions = regions;
    this.size = regions.w;
    this.strokes = new StrokeLayer(this.size);
    this.cols = new Uint32Array(regions.count).fill(WHITE);
    this.fills = document.createElement('canvas');
    this.fills.width = this.size;
    this.fills.height = this.size;
    this.fillCtx = this.fills.getContext('2d', { willReadFrequently: true })!;

    this.el = h('div', { class: 'colour-page', 'data-regions': regions.count, 'data-size': this.size });
    for (const c of [this.fills, this.strokes.canvas, lines]) {
      c.className = 'layer';
      this.el.append(c);
    }
    this.stop = this.listen();
    this.render();
  }

  /** Loads a picture of the set and makes a page of it. */
  static async load(name: string, tools: () => ToolState, width: () => number): Promise<ColourPage> {
    const img = new Image();
    img.src = `${BASE}pics/${name}.svg`;
    await img.decode();
    const c = document.createElement('canvas');
    c.width = SIZE;
    c.height = SIZE;
    const ctx = c.getContext('2d', { willReadFrequently: true })!;
    ctx.drawImage(img, 0, 0, SIZE, SIZE);
    const data = ctx.getImageData(0, 0, SIZE, SIZE);
    const regions = findRegions(data.data, SIZE, SIZE);
    const lines = document.createElement('canvas');
    lines.width = SIZE;
    lines.height = SIZE;
    const lctx = lines.getContext('2d')!;
    const out = lctx.createImageData(SIZE, SIZE);
    const u32 = new Uint32Array(out.data.buffer);
    const edge = outlineOf(regions, 1);
    for (let i = 0; i < edge.length; i++) if (edge[i]) u32[i] = LINE;
    lctx.putImageData(out, 0, 0);
    return new ColourPage(regions, lines, tools, width);
  }

  /** Makes a page of a detailed drawing: the lines are drawn crisp at DETAIL pixels, the areas are the shapes they close. */
  static async loadLesson(lesson: Lesson, tools: () => ToolState, width: () => number, px = DETAIL): Promise<ColourPage> {
    const box = lesson.size ?? 100;
    const markup = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${box} ${box}" width="${px}" height="${px}">${lessonSvg(lesson)}</svg>`;
    const img = new Image();
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`;
    await img.decode();
    const lines = document.createElement('canvas');
    lines.width = px;
    lines.height = px;
    const ctx = lines.getContext('2d', { willReadFrequently: true })!;
    ctx.drawImage(img, 0, 0, px, px);
    const data = ctx.getImageData(0, 0, px, px);
    const regions = labelLineArt(data.data, px, px, { speck: Math.round(LINE_ART.speck * (px / 1536) ** 2) + 4 });
    return new ColourPage(regions, lines, tools, width);
  }

  /** Makes a page of a picture file (a scan or a drawing someone put in the own-pictures folder): dark lines on a light ground. */
  static async loadImage(url: string, tools: () => ToolState, width: () => number, px = DETAIL): Promise<ColourPage> {
    const img = new Image();
    img.src = url;
    await img.decode();
    const lines = document.createElement('canvas');
    lines.width = px;
    lines.height = px;
    const ctx = lines.getContext('2d', { willReadFrequently: true })!;
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, px, px);
    const k = Math.min(px / (img.naturalWidth || px), px / (img.naturalHeight || px));
    const w = (img.naturalWidth || px) * k;
    const hh = (img.naturalHeight || px) * k;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, (px - w) / 2, (px - hh) / 2, w, hh);
    const data = ctx.getImageData(0, 0, px, px);
    const regions = labelLineArt(data.data, px, px, { speck: Math.round(LINE_ART.speck * (px / 1536) ** 2) + 4 });
    return new ColourPage(regions, lines, tools, width);
  }

  get count(): number {
    return this.ops.length;
  }

  /** How many areas have a colour now. */
  get coloured(): number {
    let n = 0;
    for (const c of this.cols) if (c !== WHITE) n++;
    return n;
  }

  /** Paints the area under a place; false when it already has that colour. */
  fillAt(p: Dot, hex: string): boolean {
    const label = this.labelAt(p);
    const next = packColour(hex);
    if (this.cols[label] === next) return false;
    this.undone.length = 0;
    this.strokes.undone.length = 0;
    this.ops.push({ k: 'fill', label, prev: this.cols[label], next });
    this.cols[label] = next;
    this.render(label);
    this.onChange();
    return true;
  }

  /** The area under a place. */
  labelAt(p: Dot): number {
    const x = Math.max(0, Math.min(this.size - 1, Math.floor(p.x)));
    const y = Math.max(0, Math.min(this.size - 1, Math.floor(p.y)));
    return this.regions.label[y * this.size + x];
  }

  /** The colour of an area now (as "#rrggbb", or null when it is blank). */
  colourOf(label: number): string | null {
    const c = this.cols[label];
    if (c === WHITE) return null;
    const hex = (v: number): string => v.toString(16).padStart(2, '0');
    return `#${hex(c & 255)}${hex((c >> 8) & 255)}${hex((c >> 16) & 255)}`;
  }

  /** The box round every area, found once: x0, y0, x1, y1 for each. */
  private box(label: number): [number, number, number, number] {
    if (!this.boxes) {
      const { w, h: hh, label: l, count } = this.regions;
      const b = new Int32Array(count * 4);
      for (let i = 0; i < count; i++) {
        b[i * 4] = w;
        b[i * 4 + 1] = hh;
        b[i * 4 + 2] = -1;
        b[i * 4 + 3] = -1;
      }
      for (let y = 0; y < hh; y++) {
        for (let x = 0; x < w; x++) {
          const k = l[y * w + x] * 4;
          if (x < b[k]) b[k] = x;
          if (y < b[k + 1]) b[k + 1] = y;
          if (x > b[k + 2]) b[k + 2] = x;
          if (y > b[k + 3]) b[k + 3] = y;
        }
      }
      this.boxes = b;
    }
    const k = label * 4;
    return [this.boxes[k], this.boxes[k + 1], this.boxes[k + 2], this.boxes[k + 3]];
  }

  /** What a stroke started in this area may paint (kept for the last few areas). */
  private maskOf(label: number): Mask {
    const have = this.masks.get(label);
    if (have) {
      this.masks.delete(label);
      this.masks.set(label, have);
      return have;
    }
    const [x0, y0, x1, y1] = this.box(label);
    const w = x1 - x0 + 1;
    const hh = y1 - y0 + 1;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = hh;
    const ctx = canvas.getContext('2d')!;
    const img = ctx.createImageData(w, hh);
    const u32 = new Uint32Array(img.data.buffer);
    const { label: l, w: full } = this.regions;
    for (let y = 0; y < hh; y++) for (let x = 0; x < w; x++) if (l[(y + y0) * full + x + x0] === label) u32[y * w + x] = 0xff000000;
    ctx.putImageData(img, 0, 0);
    const m: Mask = { x: x0, y: y0, canvas };
    this.masks.set(label, m);
    if (this.masks.size > 10) this.masks.delete(this.masks.keys().next().value as number);
    return m;
  }

  /** Stops the stroke being made (a second finger has come: the picture is being zoomed). */
  abort(): void {
    if (!this.live) return;
    this.live = null;
    this.strokes.redraw();
  }

  undo(): boolean {
    const op = this.ops.pop();
    if (!op) return false;
    this.undone.push(op);
    if (op.k === 'fill') {
      this.cols[op.label] = op.prev;
      this.render(op.label);
    } else this.strokes.undo();
    this.onChange();
    return true;
  }

  /** Puts back what Undo took away. */
  redo(): boolean {
    const op = this.undone.pop();
    if (!op) return false;
    this.ops.push(op);
    if (op.k === 'fill') {
      this.cols[op.label] = op.next;
      this.render();
    } else this.strokes.redo();
    this.onChange();
    return true;
  }

  get canRedo(): boolean {
    return this.undone.length > 0;
  }

  clear(): void {
    this.ops.length = 0;
    this.undone.length = 0;
    this.cols.fill(WHITE);
    this.strokes.clear();
    this.render();
    this.onChange();
  }

  dispose(): void {
    this.stop();
  }

  /** Paints the colours layer: all of it, or (for one area that changed) only the box round that area. */
  private render(only?: number): void {
    const { label, w } = this.regions;
    let x0 = 0;
    let y0 = 0;
    let bw = this.size;
    let bh = this.size;
    if (only !== undefined) {
      const [a, b, c, d] = this.box(only);
      x0 = a;
      y0 = b;
      bw = c - a + 1;
      bh = d - b + 1;
    }
    const img = this.fillCtx.createImageData(bw, bh);
    const u32 = new Uint32Array(img.data.buffer);
    for (let y = 0; y < bh; y++) {
      const row = (y + y0) * w + x0;
      const out = y * bw;
      for (let x = 0; x < bw; x++) u32[out + x] = this.cols[label[row + x]];
    }
    this.fillCtx.putImageData(img, x0, y0);
  }

  private listen(): () => void {
    const k = this.size / SIZE;
    return trackPointer(this.el, this.size, {
      down: (p) => {
        if (this.paused) return;
        const s = this.tools();
        if (s.tool === 'fill') {
          this.fillAt(p, s.colour);
          return;
        }
        const erase = s.tool === 'erase';
        this.live = { pts: [p], colour: s.colour, size: this.width() * k, erase, alpha: s.alpha };
        if (this.inside && !erase) this.live.mask = this.maskOf(this.labelAt(p));
        this.strokes.preview(this.live);
      },
      move: (p) => {
        const live = this.live;
        if (!live) return;
        addPoint(live.pts, p, 1.5 * k);
        this.strokes.preview(live);
      },
      up: () => {
        const live = this.live;
        if (!live) return;
        this.live = null;
        this.strokes.add(live);
        this.undone.length = 0;
        this.ops.push({ k: 'stroke' });
        this.onChange();
      },
    });
  }
}
