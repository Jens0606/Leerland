// Pen and finger on the same page. A tablet with a pen sends a lot of touches
// from the resting hand: while the pen is down (or has only just been lifted
// or is hovering over the glass) a finger or palm is ignored. A finger on its
// own, or a mouse, works as it always does.
export interface PointerLike {
  pointerType: string;
  pointerId: number;
}

/** How long after the pen was last seen (touching or hovering) a touch is still taken to be a palm. */
export const PEN_HOVER_MS = 800;

export class PalmGuard {
  private pens = new Set<number>();
  private seen = -Infinity;

  /** Tell the guard about every pointer event on the page (move, down, up, cancel). */
  note(e: PointerLike, kind: 'down' | 'move' | 'up', now: number): void {
    if (e.pointerType !== 'pen') return;
    this.seen = now;
    if (kind === 'down') this.pens.add(e.pointerId);
    else if (kind === 'up') this.pens.delete(e.pointerId);
  }

  get penDown(): boolean {
    return this.pens.size > 0;
  }

  /** Whether a pointer that touches the page now may write. */
  allows(e: PointerLike, now: number): boolean {
    if (e.pointerType === 'pen') return true;
    if (e.pointerType !== 'touch') return true;
    return !this.penDown && now - this.seen > PEN_HOVER_MS;
  }

  reset(): void {
    this.pens.clear();
    this.seen = -Infinity;
  }
}
