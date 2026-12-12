// What the zoo's extra panels (the logo panel, the animal book) need from the zoo screen. The screen hands this over,
// so that the panels live in their own files and stay free of the screen's inner state.
import type { Profile } from '../db';
import type { Dialog } from '../ui/common';
import type { Zoo } from './types';

export interface PanelCtx {
  zoo: Zoo;
  profile: Profile;
  /** opens a panel (and closes any other); `clips` are read by the speaker button */
  panel(cls: string, title: string, clips: string | string[], ...content: Array<Node | null>): Dialog;
  close(): void;
  toast(cls: string, ...content: Array<Node | string | null>): void;
  /** something in the zoo changed (it will be saved) */
  touched(): void;
  /** the bars and chips need drawing again */
  bars(): void;
}
