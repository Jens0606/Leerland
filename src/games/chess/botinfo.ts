// The eight bots as the child meets them: a name, an animal and a few words.
import type { SayKey, UiKey } from '../../i18n';

export interface BotInfo {
  level: number;
  name: SayKey;
  blurb: UiKey;
  pic: string;
}

export const BOTS: BotInfo[] = [
  { level: 1, name: 'chessBot1', blurb: 'chessBotBlurb1', pic: 'sloth' },
  { level: 2, name: 'chessBot2', blurb: 'chessBotBlurb2', pic: 'monkey' },
  { level: 3, name: 'chessBot3', blurb: 'chessBotBlurb3', pic: 'hedgehog' },
  { level: 4, name: 'chessBot4', blurb: 'chessBotBlurb4', pic: 'turtle' },
  { level: 5, name: 'chessBot5', blurb: 'chessBotBlurb5', pic: 'lion' },
  { level: 6, name: 'chessBot6', blurb: 'chessBotBlurb6', pic: 'fox' },
  { level: 7, name: 'chessBot7', blurb: 'chessBotBlurb7', pic: 'elephant' },
  { level: 8, name: 'chessBot8', blurb: 'chessBotBlurb8', pic: 'owl' },
];

export const botOf = (level: number): BotInfo => BOTS[Math.max(1, Math.min(8, level)) - 1];
