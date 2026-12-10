// Asks the bot for a move. The thinking runs in a Web Worker; if no worker can
// be started (or it does not answer), it is done on the main thread in small
// pieces with setTimeout in between, so that the screen never freezes.
import { think, positionAfter, levelOf } from './bot';
import { uci } from './engine';
import type { ThinkReply, ThinkRequest } from './worker';

export interface BotEngine {
  /** the move ("e7e5") the bot of this level plays after `moves` from `fen` */
  move(fen: string, moves: string[], level: number): Promise<string>;
  /** where the thinking happens: for the tests and for finding problems */
  readonly mode: 'worker' | 'chunked';
  dispose(): void;
}

/** Thinks on the main thread in slices of about 30 ms. */
export function chunkedMove(fen: string, moves: string[], level: number): Promise<string> {
  return new Promise((resolve) => {
    const t = think(positionAfter(fen, moves), level);
    const tick = () => {
      if (t.step(30)) resolve(uci(t.move()));
      else setTimeout(tick, 0);
    };
    setTimeout(tick, 0);
  });
}

export function createBot(): BotEngine {
  let worker: Worker | null = null;
  let broken = false;
  let next = 0;
  const waiting = new Map<number, { resolve: (m: string) => void; req: ThinkRequest; timer: ReturnType<typeof setTimeout> }>();

  const fallBack = () => {
    broken = true;
    worker?.terminate();
    worker = null;
    for (const [id, w] of [...waiting]) {
      clearTimeout(w.timer);
      waiting.delete(id);
      void chunkedMove(w.req.fen, w.req.moves, w.req.level).then(w.resolve);
    }
  };

  try {
    if (typeof Worker !== 'undefined') {
      worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
      worker.onmessage = (e: MessageEvent<ThinkReply>) => {
        const w = waiting.get(e.data.id);
        if (!w) return;
        clearTimeout(w.timer);
        waiting.delete(e.data.id);
        w.resolve(e.data.move);
      };
      worker.onerror = () => fallBack();
      worker.onmessageerror = () => fallBack();
    } else broken = true;
  } catch {
    broken = true;
    worker = null;
  }

  return {
    get mode() {
      return worker && !broken ? 'worker' : 'chunked';
    },
    move(fen, moves, level) {
      if (!worker || broken) return chunkedMove(fen, moves, level);
      const id = ++next;
      const req: ThinkRequest = { id, fen, moves, level };
      return new Promise<string>((resolve) => {
        // a worker that says nothing for long is given up on
        const timer = setTimeout(fallBack, levelOf(level).ms + 6000);
        waiting.set(id, { resolve, req, timer });
        try {
          worker!.postMessage(req);
        } catch {
          fallBack();
        }
      });
    },
    dispose() {
      worker?.terminate();
      worker = null;
      for (const w of waiting.values()) clearTimeout(w.timer);
      waiting.clear();
    },
  };
}
