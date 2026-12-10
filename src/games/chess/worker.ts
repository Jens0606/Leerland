// The bot's thinking, off the main thread so that the screen never freezes.
import { Position, uci } from './engine';
import { chooseMove, positionAfter } from './bot';

export interface ThinkRequest {
  id: number;
  fen: string;
  moves: string[];
  level: number;
}
export interface ThinkReply {
  id: number;
  move: string;
}

const ctx = self as unknown as { onmessage: ((e: MessageEvent<ThinkRequest>) => void) | null; postMessage(m: ThinkReply): void };

ctx.onmessage = (e) => {
  const { id, fen, moves, level } = e.data;
  const pos: Position = positionAfter(fen, moves);
  ctx.postMessage({ id, move: uci(chooseMove(pos, level)) });
};
