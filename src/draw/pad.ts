// A drawing pad: lines made with a finger or a pen, smoothed, one stroke at a
// time, so that each stroke can be taken back with Undo.

export interface Dot {
  x: number;
  y: number;
}

/** A shape that a stroke may not leave: the area it was started in (the picture's coordinates). */
export interface Mask {
  x: number;
  y: number;
  /** the same size as the area's box; opaque where the stroke may paint */
  canvas: HTMLCanvasElement;
}

export interface Stroke {
  pts: Dot[];
  colour: string;
  /** line width, in pad units */
  size: number;
  /** takes away what is under it instead of painting */
  erase?: boolean;
  /** the stroke only shows inside this */
  mask?: Mask;
  /** how solid it is (0–1; solid when it is not said) */
  alpha?: number;
}

let scratch: HTMLCanvasElement | null = null;

/** Draws one stroke: a dot for a tap, otherwise a smooth line through the points. */
export function drawStroke(ctx: CanvasRenderingContext2D, s: Stroke): void {
  if (!s.pts.length) return;
  if (s.mask && !s.erase) {
    drawMasked(ctx, s, s.mask);
    return;
  }
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = s.size;
  ctx.strokeStyle = s.colour;
  ctx.fillStyle = s.colour;
  ctx.globalCompositeOperation = s.erase ? 'destination-out' : 'source-over';
  if (s.alpha !== undefined && !s.erase) ctx.globalAlpha = s.alpha;
  if (s.pts.length === 1) {
    ctx.beginPath();
    ctx.arc(s.pts[0].x, s.pts[0].y, s.size / 2, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.moveTo(s.pts[0].x, s.pts[0].y);
    for (let i = 1; i < s.pts.length - 1; i++) {
      const mx = (s.pts[i].x + s.pts[i + 1].x) / 2;
      const my = (s.pts[i].y + s.pts[i + 1].y) / 2;
      ctx.quadraticCurveTo(s.pts[i].x, s.pts[i].y, mx, my);
    }
    const last = s.pts[s.pts.length - 1];
    ctx.lineTo(last.x, last.y);
    ctx.stroke();
  }
  ctx.restore();
}

/** A stroke that stays inside a mask: it is drawn on a scratch canvas the size of the part that matters, and cut to the mask. */
function drawMasked(ctx: CanvasRenderingContext2D, s: Stroke, m: Mask): void {
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  for (const p of s.pts) {
    x0 = Math.min(x0, p.x);
    y0 = Math.min(y0, p.y);
    x1 = Math.max(x1, p.x);
    y1 = Math.max(y1, p.y);
  }
  const r = s.size / 2 + 2;
  x0 = Math.max(m.x, Math.floor(x0 - r));
  y0 = Math.max(m.y, Math.floor(y0 - r));
  x1 = Math.min(m.x + m.canvas.width, Math.ceil(x1 + r));
  y1 = Math.min(m.y + m.canvas.height, Math.ceil(y1 + r));
  const w = x1 - x0;
  const hh = y1 - y0;
  if (w <= 0 || hh <= 0) return;
  scratch ??= document.createElement('canvas');
  if (scratch.width < w || scratch.height < hh) {
    scratch.width = Math.max(scratch.width, w);
    scratch.height = Math.max(scratch.height, hh);
  }
  const t = scratch.getContext('2d')!;
  t.setTransform(1, 0, 0, 1, 0, 0);
  t.globalCompositeOperation = 'source-over';
  t.clearRect(0, 0, scratch.width, scratch.height);
  t.translate(-x0, -y0);
  drawStroke(t, { ...s, mask: undefined });
  t.setTransform(1, 0, 0, 1, 0, 0);
  t.globalCompositeOperation = 'destination-in';
  t.drawImage(m.canvas, x0 - m.x, y0 - m.y, w, hh, 0, 0, w, hh);
  ctx.drawImage(scratch, 0, 0, w, hh, x0, y0, w, hh);
}

/** A transparent layer of strokes. The strokes that are done are kept as a picture, so that showing the one being made is cheap. */
export class StrokeLayer {
  readonly canvas: HTMLCanvasElement;
  readonly strokes: Stroke[] = [];
  /** the strokes taken back by Undo, last one first (Redo puts them back) */
  readonly undone: Stroke[] = [];
  private ctx: CanvasRenderingContext2D;
  private base: HTMLCanvasElement;
  private baseCtx: CanvasRenderingContext2D;

  constructor(readonly size: number) {
    this.canvas = document.createElement('canvas');
    this.canvas.width = size;
    this.canvas.height = size;
    this.ctx = this.canvas.getContext('2d', { willReadFrequently: true })!;
    this.base = document.createElement('canvas');
    this.base.width = size;
    this.base.height = size;
    this.baseCtx = this.base.getContext('2d')!;
  }

  /** the stroke waiting to be shown on the next frame (moves come faster than frames: only the last one matters) */
  private pending: Stroke | null = null;
  private frame = 0;

  /** Draws everything again from the list of strokes. */
  redraw(): void {
    this.cancel();
    this.baseCtx.clearRect(0, 0, this.size, this.size);
    for (const s of this.strokes) drawStroke(this.baseCtx, s);
    this.show();
  }

  /** Shows the strokes that are done and, on top, the one being made. Only the part the live stroke touches is drawn again. */
  private show(live?: Stroke, area: Stroke | undefined = live): void {
    const r = area ? this.reach(area) : null;
    if (r) {
      this.ctx.clearRect(r.x, r.y, r.w, r.h);
      this.ctx.drawImage(this.base, r.x, r.y, r.w, r.h, r.x, r.y, r.w, r.h);
    } else {
      this.ctx.clearRect(0, 0, this.size, this.size);
      this.ctx.drawImage(this.base, 0, 0);
    }
    if (live) drawStroke(this.ctx, live);
  }

  /** The box a stroke can reach (with room for its width and the soft edge), cut to the pad; null for nothing to go by. */
  private reach(s: Stroke): { x: number; y: number; w: number; h: number } | null {
    if (!s.pts.length) return null;
    let x0 = Infinity;
    let y0 = Infinity;
    let x1 = -Infinity;
    let y1 = -Infinity;
    for (const p of s.pts) {
      if (p.x < x0) x0 = p.x;
      if (p.y < y0) y0 = p.y;
      if (p.x > x1) x1 = p.x;
      if (p.y > y1) y1 = p.y;
    }
    const m = s.size / 2 + 4;
    x0 = Math.max(0, Math.floor(x0 - m));
    y0 = Math.max(0, Math.floor(y0 - m));
    x1 = Math.min(this.size, Math.ceil(x1 + m));
    y1 = Math.min(this.size, Math.ceil(y1 + m));
    return x1 > x0 && y1 > y0 ? { x: x0, y: y0, w: x1 - x0, h: y1 - y0 } : null;
  }

  private cancel(): void {
    if (this.frame) cancelAnimationFrame(this.frame);
    this.frame = 0;
    this.pending = null;
  }

  add(s: Stroke, keepRedo = false): void {
    if (!keepRedo) this.undone.length = 0;
    this.cancel();
    this.strokes.push(s);
    drawStroke(this.baseCtx, s);
    this.show(undefined, s);
  }

  /** Takes back the last stroke; false when there was none. */
  undo(): boolean {
    const s = this.strokes.pop();
    if (!s) return false;
    this.undone.push(s);
    this.redraw();
    return true;
  }

  /** Puts back the stroke that Undo took away; false when there is none. */
  redo(): boolean {
    const s = this.undone.pop();
    if (!s) return false;
    this.add(s, true);
    return true;
  }

  clear(): void {
    this.undone.length = 0;
    this.strokes.length = 0;
    this.redraw();
  }

  /** Shows the stroke being made (without keeping it): once per frame, however many points came since the last one. */
  preview(s: Stroke): void {
    this.pending = s;
    if (this.frame) return;
    this.frame = requestAnimationFrame(() => {
      this.frame = 0;
      const live = this.pending;
      this.pending = null;
      if (live) this.show(live);
    });
  }
}

export interface PointerHandlers {
  down: (p: Dot) => void;
  move: (p: Dot) => void;
  up: (p: Dot) => void;
}

/** Follows one finger (or pen, or mouse) on an element, in the units of a square pad of the given size. */
export function trackPointer(el: HTMLElement, size: number, on: PointerHandlers): () => void {
  let id: number | null = null;
  const at = (e: PointerEvent): Dot => {
    const r = el.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * size, y: ((e.clientY - r.top) / r.height) * size };
  };
  const down = (e: PointerEvent): void => {
    if (id !== null || (e.pointerType === 'mouse' && e.button !== 0)) return;
    id = e.pointerId;
    try {
      el.setPointerCapture(id);
    } catch {
      /* (a pointer that is already gone) */
    }
    e.preventDefault();
    on.down(at(e));
  };
  const move = (e: PointerEvent): void => {
    if (e.pointerId !== id) return;
    e.preventDefault();
    const list = typeof e.getCoalescedEvents === 'function' ? e.getCoalescedEvents() : [];
    for (const c of list.length ? list : [e]) on.move(at(c));
  };
  const up = (e: PointerEvent): void => {
    if (e.pointerId !== id) return;
    id = null;
    on.up(at(e));
  };
  el.addEventListener('pointerdown', down);
  el.addEventListener('pointermove', move);
  el.addEventListener('pointerup', up);
  el.addEventListener('pointercancel', up);
  el.style.touchAction = 'none';
  return () => {
    el.removeEventListener('pointerdown', down);
    el.removeEventListener('pointermove', move);
    el.removeEventListener('pointerup', up);
    el.removeEventListener('pointercancel', up);
  };
}

/** Keeps points that are not nearly on top of the one before (a finger holding still makes dozens). */
export function addPoint(pts: Dot[], p: Dot, minGap = 1.5): void {
  const last = pts[pts.length - 1];
  if (!last || Math.hypot(p.x - last.x, p.y - last.y) >= minGap) pts.push(p);
}
