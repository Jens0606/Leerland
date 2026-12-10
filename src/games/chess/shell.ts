// What the parts of the chess game share: the little interface between the
// shell (top bar, progress) and the views (menu, game, challenges, tutorial).
import type { ChessProgress } from './progress';

export interface View {
  title: string;
  el: HTMLElement;
  /** what the back button does */
  back: () => void;
  right?: Array<Node | null | false>;
  /** called when the view is left */
  dispose?: () => void;
}

export interface Shell {
  show(v: View): void;
  /** the child's chess progress (changes are kept with save) */
  progress: ChessProgress;
  save(): Promise<void>;
  menu(): void;
  openPlay(): void;
  openPuzzles(): void;
  openLearn(): void;
  /** the screen is closed: go back to the games */
  leave(): void;
}
