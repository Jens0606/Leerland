// Undo and redo for what the child builds. Each step knows how to take itself back (`undo`, which says whether it
// could: things that changed since are left alone, so an undo never makes dollars out of nothing) and how to do
// itself again (`redo`, which runs the action again, so that it is checked against the dollars and the ground as they are now).
import type { Done, Why } from './actions';

export interface Step {
  label: string;
  undo: () => boolean;
  redo: () => Done;
}

export type Undone = { ok: true; label: string } | { ok: false; why: 'nothing' | 'stale' };
export type Redone = { ok: true; label: string } | { ok: false; why: 'nothing' | Why };

export class History {
  private past: Step[] = [];
  private future: Step[] = [];
  constructor(private readonly max = 60) {}

  get canUndo(): boolean { return this.past.length > 0; }
  get canRedo(): boolean { return this.future.length > 0; }
  get size(): number { return this.past.length; }

  /** A new action: the steps that were undone are forgotten. */
  push(step: Step): void {
    this.past.push(step);
    if (this.past.length > this.max) this.past.shift();
    this.future = [];
  }

  /** Takes the last step back. A step that can no longer be undone (the ground has changed under it) is dropped and the next one is tried. */
  undo(): Undone {
    let stale = false;
    while (this.past.length) {
      const step = this.past.pop()!;
      if (step.undo()) {
        this.future.push(step);
        return { ok: true, label: step.label };
      }
      stale = true;
    }
    return { ok: false, why: stale ? 'stale' : 'nothing' };
  }

  /** Does the last undone step again. When it cannot be done now (no dollars, no room) it stays for later. */
  redo(): Redone {
    const step = this.future.pop();
    if (!step) return { ok: false, why: 'nothing' };
    const r = step.redo();
    if (!r.ok) {
      this.future.push(step);
      return { ok: false, why: r.why };
    }
    // the action ran again: it has a new way back
    this.past.push({ ...step, undo: r.undo });
    return { ok: true, label: step.label };
  }

  clear(): void {
    this.past = [];
    this.future = [];
  }
}
