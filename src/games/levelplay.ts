// Which level of the map a round is played at. The map sets this just before a
// round opens, and the round (src/games/quiz.ts) takes it when it starts.
import type { Challenge } from '../levels';

/** The map of levels can be switched off by the automatic tests (each of them looks at one thing at a time). */
export function mapsOn(): boolean {
  try {
    return localStorage.getItem('leerland-maps') !== 'off';
  } catch {
    return true;
  }
}

/** Tests may open every setting and every level. */
export function unlockAll(): boolean {
  try {
    return localStorage.getItem('leerland-unlock-all') === 'yes';
  } catch {
    return false;
  }
}

export interface PlayContext {
  game: string;
  setting: Challenge;
  level: number;
}

let waiting: PlayContext | null = null;

export function setPlayContext(c: PlayContext | null): void {
  waiting = c;
}

/** The level that was just chosen for this game, once (a round opened some other way has none). */
export function takePlayContext(game: string): PlayContext | null {
  const c = waiting;
  waiting = null;
  return c && c.game === game ? c : null;
}
