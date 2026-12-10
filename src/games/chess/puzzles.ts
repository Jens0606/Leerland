// The challenges: the packs, the puzzles in them (see puzzles-data.ts), and how
// a move that the child tries is judged. A mate puzzle accepts every move that
// keeps a forced mate (the solver proves it); the others have one key move, and
// the rest of the line is shown afterwards.
import type { SayKey, UiKey } from '../../i18n';
import type { Challenge } from '../../levels';
import { chooseMove } from './bot';
import { Position, moveFrom, moveTo, uci, type Colour, type Move, BLACK, WHITE } from './engine';
import { mateMoves } from './search';
import { PUZZLE_DATA } from './puzzles-data';

export type PackId = 'm1' | 'hang' | 'fork' | 'back' | 'end' | 'pin' | 'skew' | 'disc' | 'm2';

export interface Pack {
  id: PackId;
  title: UiKey;
  goal: UiKey;
  why: UiKey;
  pic: string;
  /** what a puzzle of the pack is paid as (the harder, the more) */
  setting: Challenge;
}

/** In the order of difficulty. */
export const PACKS: Pack[] = [
  { id: 'm1', title: 'chessPackMate1', goal: 'chessGoalMate1', why: 'chessWhyMate1', pic: 'crown', setting: 'gentle' },
  { id: 'hang', title: 'chessPackHanging', goal: 'chessGoalHanging', why: 'chessWhyHanging', pic: 'direct-hit', setting: 'gentle' },
  { id: 'fork', title: 'chessPackFork', goal: 'chessGoalFork', why: 'chessWhyFork', pic: 'trident-emblem', setting: 'normal' },
  { id: 'back', title: 'chessPackBackrank', goal: 'chessGoalBackrank', why: 'chessWhyBackrank', pic: 'brick', setting: 'normal' },
  { id: 'end', title: 'chessPackEndgame', goal: 'chessGoalLone', why: 'chessWhyMate1', pic: 'flag-in-hole', setting: 'hard' },
  { id: 'pin', title: 'chessPackPin', goal: 'chessGoalPin', why: 'chessWhyPin', pic: 'pushpin', setting: 'hard' },
  { id: 'skew', title: 'chessPackSkewer', goal: 'chessGoalSkewer', why: 'chessWhySkewer', pic: 'dango', setting: 'veryhard' },
  { id: 'disc', title: 'chessPackDiscovered', goal: 'chessGoalDiscovered', why: 'chessWhyDiscovered', pic: 'magic-wand', setting: 'veryhard' },
  { id: 'm2', title: 'chessPackMate2', goal: 'chessGoalMate2', why: 'chessWhyMate1', pic: 'trophy', setting: 'extreme' },
];

export const packOf = (id: PackId): Pack => PACKS.find((p) => p.id === id)!;

export interface Puzzle {
  /** like "m1-07" */
  id: string;
  pack: PackId;
  theme: string;
  fen: string;
  /** the solution as moves like "e2e4": ours, theirs, ours ... */
  line: string[];
  /** mate in this many moves (0: the puzzle wins material instead) */
  mate: number;
  /** the number of the puzzle in its pack, from 1 */
  n: number;
}

export const PUZZLES: Puzzle[] = (() => {
  const counts: Record<string, number> = {};
  return PUZZLE_DATA.map(([pack, theme, fen, line, mate]) => {
    const n = (counts[pack] = (counts[pack] ?? 0) + 1);
    return { id: `${pack}-${String(n).padStart(2, '0')}`, pack: pack as PackId, theme, fen, line: line.split(' '), mate, n };
  });
})();

export const puzzlesOf = (pack: PackId): Puzzle[] => PUZZLES.filter((p) => p.pack === pack);
export const puzzleById = (id: string): Puzzle | undefined => PUZZLES.find((p) => p.id === id);

/** What the child is asked: which side moves, and the goal. */
export function goalKey(p: Puzzle): UiKey {
  if (p.pack === 'end') {
    if (p.theme === 'race') return 'chessGoalRace';
    return p.mate === 1 ? 'chessGoalMate1' : p.mate === 2 ? 'chessGoalMate2' : 'chessGoalMate3';
  }
  return packOf(p.pack).goal;
}

export const whyKey = (p: Puzzle): UiKey => (p.pack === 'end' && p.theme === 'race' ? 'chessWhyRace' : packOf(p.pack).why);

export const solverColour = (p: Puzzle): Colour => (p.fen.split(' ')[1] === 'b' ? BLACK : WHITE);

export type Verdict =
  | { kind: 'wrong' }
  /** a good first step of a longer mate: the opponent has answered with `reply` */
  | { kind: 'step'; reply: Move }
  | { kind: 'solved'; reply?: Move };

/** One try at a puzzle. */
export class PuzzleRun {
  readonly pos: Position;
  /** the moves of mate that are still to come */
  left: number;
  misses = 0;
  hints = 0;
  solved = false;
  readonly start: Position;

  constructor(readonly puzzle: Puzzle) {
    this.pos = Position.fromFen(puzzle.fen);
    this.start = Position.fromFen(puzzle.fen);
    this.left = puzzle.mate;
  }

  /** Is this move right? If so it is played (and the opponent's answer too). */
  try(m: Move): Verdict {
    const p = this.puzzle;
    if (!this.pos.legalMoves().includes(m)) return { kind: 'wrong' };
    if (p.mate > 0) {
      if (!mateMoves(this.pos, this.left).includes(m)) {
        this.misses++;
        return { kind: 'wrong' };
      }
      this.pos.make(m);
      if (!this.pos.hasLegalMove()) {
        this.solved = true;
        return { kind: 'solved' };
      }
      // the opponent answers: as the line does when we found its move, otherwise with a sensible reply
      const wanted = p.mate === this.left && uci(m) === p.line[0] ? this.pos.parseUci(p.line[1]) : undefined;
      const reply = wanted ?? chooseMove(this.pos.clone(), 4, () => 0.5, { maxNodes: 3000 });
      this.pos.make(reply);
      this.left--;
      return { kind: 'step', reply };
    }
    if (uci(m) !== p.line[0]) {
      this.misses++;
      return { kind: 'wrong' };
    }
    this.pos.make(m);
    this.solved = true;
    return { kind: 'solved' };
  }

  /** The move to show as a hint: the line's first move, or a mating move. */
  hintMove(): Move {
    this.hints++;
    if (this.puzzle.mate > 0) return mateMoves(this.pos, this.left)[0];
    return this.pos.parseUci(this.puzzle.line[0])!;
  }

  /** The rest of the line after the key move, to show what happens (not for mates). */
  followUp(): Move[] {
    const out: Move[] = [];
    const pos = this.pos.clone();
    for (const text of this.puzzle.line.slice(1)) {
      const m = pos.parseUci(text);
      if (m === undefined) break;
      out.push(m);
      pos.make(m);
    }
    return out;
  }
}

export { moveFrom, moveTo };
export type { SayKey };
