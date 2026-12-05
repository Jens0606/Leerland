// The rules of tracing: follows the pen (or finger) along the strokes of a
// letter and decides how far the child has got. No drawing happens here, so
// the rules can be tested on their own.
import { dist, distanceToLine, type Point } from './path';

export interface TracerOptions {
  /** how far from the line still counts as on the line */
  tolerance: number;
  /** strict: lifting the pen in the middle of a stroke starts that stroke again */
  strict?: boolean;
}

/** How far ahead of the last reached point the pen may rejoin the line (in points). */
const SKIP = 4;
/** A stroke shorter than this is a dot: touching it is enough. */
export const DOT_LENGTH = 8;

export class Tracer {
  /** which stroke is being written */
  stroke = 0;
  /** how many points of that stroke have been reached */
  reached = 0;
  /** true while the pen is down and on the line */
  following = false;
  private down = false;
  /** a stroke has just been finished and the pen has not been lifted yet */
  private resting = false;
  private last: Point | null = null;
  private onLine = 0;
  private offLine = 0;

  constructor(
    /** each stroke as evenly spaced points */
    readonly strokes: Point[][],
    readonly options: TracerOptions,
  ) {}

  get done(): boolean {
    return this.stroke >= this.strokes.length;
  }

  /** The point the pen has to go to next (the start of a stroke, or where it left off). */
  get target(): Point | null {
    if (this.done) return null;
    const pts = this.strokes[this.stroke];
    return pts[Math.min(this.reached, pts.length - 1)];
  }

  /** Part of the current stroke that is written, 0 to 1. */
  get strokeProgress(): number {
    if (this.done) return 1;
    const n = this.strokes[this.stroke].length;
    return n <= 1 ? 0 : Math.min(1, Math.max(0, this.reached - 1) / (n - 1));
  }

  /** How neatly the child stayed on the lines so far, 0 to 1. */
  get accuracy(): number {
    const total = this.onLine + this.offLine;
    return total === 0 ? 1 : this.onLine / total;
  }

  private isDot(index: number): boolean {
    const pts = this.strokes[index];
    return dist(pts[0], pts[pts.length - 1]) < DOT_LENGTH && pts.length <= 4;
  }

  /** The pen touches the page. Returns true when it is at the right place to write. */
  penDown(p: Point): boolean {
    this.down = true;
    this.resting = false;
    this.last = p;
    if (this.done) return false;
    const tol = this.options.tolerance;
    const pts = this.strokes[this.stroke];
    if (this.isDot(this.stroke)) {
      if (distanceToLine(p, pts) <= tol * 1.6) {
        this.finishStroke();
        return true;
      }
      return false;
    }
    const at = pts[Math.min(this.reached, pts.length - 1)];
    this.following = dist(p, at) <= tol * 1.6;
    if (this.following) this.advance(p);
    return this.following;
  }

  penMove(p: Point): void {
    if (!this.down) return;
    const moved = this.last ? dist(this.last, p) : 0;
    this.last = p;
    if (this.done) return;
    const tol = this.options.tolerance;
    const pts = this.strokes[this.stroke];
    if (!this.following) {
      // The pen came down beside the line: writing starts once it reaches the right place.
      const at = pts[Math.min(this.reached, pts.length - 1)];
      if (!this.isDot(this.stroke) && dist(p, at) <= tol * 1.2) this.following = true;
      else {
        // Running on a little after the end of a stroke is not a mistake.
        if (!this.resting) this.offLine += moved;
        return;
      }
    }
    if (distanceToLine(p, pts) <= tol) this.onLine += moved;
    else this.offLine += moved;
    this.advance(p);
  }

  penUp(): void {
    this.down = false;
    this.resting = false;
    this.following = false;
    this.last = null;
    if (this.done) return;
    // In strict mode a stroke has to be written in one go.
    if (this.options.strict && this.reached < this.strokes[this.stroke].length) this.reached = 0;
  }

  private advance(p: Point): void {
    const tol = this.options.tolerance;
    for (;;) {
      if (this.done) return;
      const pts = this.strokes[this.stroke];
      let moved = false;
      // Step along the line while the pen is close to the next point; a
      // small gap may be jumped (a cut corner), a large one may not.
      for (let k = 0; k < SKIP && this.reached + k < pts.length; k++) {
        if (dist(p, pts[this.reached + k]) <= tol) {
          this.reached += k + 1;
          moved = true;
          break;
        }
      }
      if (this.reached >= pts.length) {
        this.finishStroke();
        // The next stroke may start right where this one ended.
        if (this.done || this.isDot(this.stroke)) {
          this.following = false;
          this.resting = true;
          return;
        }
        if (dist(p, this.strokes[this.stroke][0]) > tol) {
          this.following = false;
          this.resting = true;
          return;
        }
        continue;
      }
      if (!moved) return;
    }
  }

  private finishStroke(): void {
    this.stroke++;
    this.reached = 0;
  }
}

/** Stars for one traced letter: how neatly the lines were followed. */
export function traceStars(accuracy: number): 1 | 2 | 3 {
  if (accuracy >= 0.85) return 3;
  if (accuracy >= 0.65) return 2;
  return 1;
}
