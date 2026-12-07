// One colouring page: a picture split into areas, with an outline on top.
// Three layers lie on each other: the colours of the areas (below), the
// brush strokes (middle) and the black outline (above). Everything the
// child does goes on one list, so that Undo takes back the last thing.
import { BASE } from '../platform';
import { h } from '../ui/dom';
import { StrokeLayer, addPoint, trackPointer, type Dot, type Stroke } from './pad';
import { packColour } from './palette';
import { findRegions, outlineOf, type Regions } from './regions';
import type { ToolState } from './tools';

/** The pad is this many units wide and high. */
export const SIZE = 480;
const LINE = packColour('#2b2b2b');
const WHITE = packColour('#ffffff');

type Op = { k: 'fill'; label: number; prev: number } | { k: 'stroke' };

export class ColourPage {
  readonly el: HTMLElement;
  readonly regions: Regions;
  private fills: HTMLCanvasElement;
  private fillCtx: CanvasRenderingContext2D;
  private strokes = new StrokeLayer(SIZE);
  private cols: Uint32Array;
  private ops: Op[] = [];
  private stop: () => void;
  /** called after anything changed */
  onChange: () => void = () => undefined;

  private constructor(regions: Regions, private tools: () => ToolState, private width: () => number) {
    this.regions = regions;
    this.cols = new Uint32Array(regions.count).fill(WHITE);
    this.fills = document.createElement('canvas');
    this.fills.width = SIZE;
    this.fills.height = SIZE;
    this.fillCtx = this.fills.getContext('2d', { willReadFrequently: true })!;

    const lines = document.createElement('canvas');
    lines.width = SIZE;
    lines.height = SIZE;
    const lctx = lines.getContext('2d')!;
    const img = lctx.createImageData(SIZE, SIZE);
    const u32 = new Uint32Array(img.data.buffer);
    const line = outlineOf(regions, 1);
    for (let i = 0; i < line.length; i++) if (line[i]) u32[i] = LINE;
    lctx.putImageData(img, 0, 0);

    this.el = h('div', { class: 'colour-page', 'data-regions': regions.count });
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
    return new ColourPage(findRegions(data.data, SIZE, SIZE), tools, width);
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
    const x = Math.max(0, Math.min(SIZE - 1, Math.floor(p.x)));
    const y = Math.max(0, Math.min(SIZE - 1, Math.floor(p.y)));
    const label = this.regions.label[y * SIZE + x];
    const next = packColour(hex);
    if (this.cols[label] === next) return false;
    this.ops.push({ k: 'fill', label, prev: this.cols[label] });
    this.cols[label] = next;
    this.render();
    this.onChange();
    return true;
  }

  undo(): boolean {
    const op = this.ops.pop();
    if (!op) return false;
    if (op.k === 'fill') {
      this.cols[op.label] = op.prev;
      this.render();
    } else this.strokes.undo();
    this.onChange();
    return true;
  }

  clear(): void {
    this.ops.length = 0;
    this.cols.fill(WHITE);
    this.strokes.clear();
    this.render();
    this.onChange();
  }

  dispose(): void {
    this.stop();
  }

  private render(): void {
    const img = this.fillCtx.createImageData(SIZE, SIZE);
    const u32 = new Uint32Array(img.data.buffer);
    const { label } = this.regions;
    for (let i = 0; i < u32.length; i++) u32[i] = this.cols[label[i]];
    this.fillCtx.putImageData(img, 0, 0);
  }

  private listen(): () => void {
    let live: Stroke | null = null;
    return trackPointer(this.el, SIZE, {
      down: (p) => {
        const s = this.tools();
        if (s.tool === 'fill') {
          this.fillAt(p, s.colour);
          return;
        }
        live = { pts: [p], colour: s.colour, size: this.width(), erase: s.tool === 'erase' };
        this.strokes.preview(live);
      },
      move: (p) => {
        if (!live) return;
        addPoint(live.pts, p);
        this.strokes.preview(live);
      },
      up: () => {
        if (!live) return;
        this.strokes.strokes.push(live);
        this.strokes.redraw();
        this.ops.push({ k: 'stroke' });
        live = null;
        this.onChange();
      },
    });
  }
}
