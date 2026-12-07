// A drawing pad: lines made with a finger or a pen, smoothed, one stroke at a
// time, so that each stroke can be taken back with Undo.

export interface Dot {
  x: number;
  y: number;
}

export interface Stroke {
  pts: Dot[];
  colour: string;
  /** line width, in pad units */
  size: number;
  /** takes away what is under it instead of painting */
  erase?: boolean;
}

/** Draws one stroke: a dot for a tap, otherwise a smooth line through the points. */
export function drawStroke(ctx: CanvasRenderingContext2D, s: Stroke): void {
  if (!s.pts.length) return;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = s.size;
  ctx.strokeStyle = s.colour;
  ctx.fillStyle = s.colour;
  ctx.globalCompositeOperation = s.erase ? 'destination-out' : 'source-over';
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

/** A transparent layer of strokes. */
export class StrokeLayer {
  readonly canvas: HTMLCanvasElement;
  readonly strokes: Stroke[] = [];
  private ctx: CanvasRenderingContext2D;

  constructor(readonly size: number) {
    this.canvas = document.createElement('canvas');
    this.canvas.width = size;
    this.canvas.height = size;
    this.ctx = this.canvas.getContext('2d', { willReadFrequently: true })!;
  }

  redraw(): void {
    this.ctx.clearRect(0, 0, this.size, this.size);
    for (const s of this.strokes) drawStroke(this.ctx, s);
  }

  add(s: Stroke): void {
    this.strokes.push(s);
    drawStroke(this.ctx, s);
  }

  /** Takes back the last stroke; false when there was none. */
  undo(): boolean {
    if (!this.strokes.pop()) return false;
    this.redraw();
    return true;
  }

  clear(): void {
    this.strokes.length = 0;
    this.redraw();
  }

  /** Draws the stroke being made (without keeping it). */
  preview(s: Stroke): void {
    this.redraw();
    drawStroke(this.ctx, s);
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
