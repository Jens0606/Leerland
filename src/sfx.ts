// Short, friendly sound effects, made on the spot from simple tones (there
// are no sound files). Each can be switched off in the parents' area.
import { audio } from './audio';

let enabled = true;

export function setSfxEnabled(on: boolean): void {
  enabled = on;
}

/** Whether sound effects are on (other sound code, such as the zoo's animal calls, follows the same switch). */
export const sfxOn = (): boolean => enabled;

/** Names of the effects played, newest last (for the automatic tests). */
export const sfxLog: string[] = [];

interface Note {
  /** pitch in hertz */
  f: number;
  /** when it starts, in seconds from now */
  at: number;
  /** how long it sounds */
  len: number;
  /** loudness 0 to 1 */
  vol?: number;
  type?: OscillatorType;
  /** pitch at the end, for a slide */
  to?: number;
}

function tones(notes: Note[]): void {
  const ctx = audio();
  if (!ctx || ctx.state !== 'running') return;
  const now = ctx.currentTime + 0.01;
  for (const n of notes) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = n.type ?? 'sine';
    osc.frequency.setValueAtTime(n.f, now + n.at);
    if (n.to) osc.frequency.exponentialRampToValueAtTime(n.to, now + n.at + n.len);
    const vol = (n.vol ?? 0.5) * 0.35;
    gain.gain.setValueAtTime(0.0001, now + n.at);
    gain.gain.exponentialRampToValueAtTime(vol, now + n.at + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + n.at + n.len);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now + n.at);
    osc.stop(now + n.at + n.len + 0.03);
  }
}

const C5 = 523.25, D5 = 587.33, E5 = 659.25, G5 = 783.99, A5 = 880, C6 = 1046.5, E6 = 1318.5, G6 = 1568;

const EFFECTS = {
  /** any button */
  tap: [{ f: 660, at: 0, len: 0.06, vol: 0.35, type: 'triangle' }],
  /** a right answer */
  right: [
    { f: E5, at: 0, len: 0.14, type: 'triangle' },
    { f: A5, at: 0.1, len: 0.22, type: 'triangle' },
  ],
  /** a soft "not quite": never a buzzer */
  oops: [{ f: 330, at: 0, len: 0.22, vol: 0.4, to: 262 }],
  /** one stroke of a letter finished */
  stroke: [{ f: G5, at: 0, len: 0.1, vol: 0.4, type: 'triangle' }],
  /** a star is handed out */
  star: [
    { f: C6, at: 0, len: 0.12, type: 'triangle' },
    { f: E6, at: 0.07, len: 0.12, type: 'triangle' },
    { f: G6, at: 0.14, len: 0.25, type: 'triangle' },
  ],
  /** the end of a round */
  win: [
    { f: C5, at: 0, len: 0.15, type: 'triangle' },
    { f: E5, at: 0.13, len: 0.15, type: 'triangle' },
    { f: G5, at: 0.26, len: 0.15, type: 'triangle' },
    { f: C6, at: 0.39, len: 0.45, type: 'triangle' },
    { f: E5, at: 0.39, len: 0.45, vol: 0.3 },
  ],
  /** the clock is nearly out */
  tick: [{ f: D5, at: 0, len: 0.05, vol: 0.3, type: 'square' }],
  /** a coin: money earned */
  coin: [
    { f: G6, at: 0, len: 0.06, vol: 0.3, type: 'square' },
    { f: C6 * 2, at: 0.06, len: 0.14, vol: 0.3, type: 'square' },
  ],
  /** something built */
  build: [
    { f: 196, at: 0, len: 0.07, vol: 0.4, type: 'square' },
    { f: 262, at: 0.08, len: 0.1, vol: 0.4, type: 'triangle' },
  ],
  /** a baby animal */
  baby: [
    { f: A5, at: 0, len: 0.1, vol: 0.35, type: 'triangle' },
    { f: E6, at: 0.1, len: 0.1, vol: 0.35, type: 'triangle' },
    { f: A5, at: 0.2, len: 0.16, vol: 0.35, type: 'triangle' },
  ],
  /** a show begins, a mission is done */
  fanfare: [
    { f: C5, at: 0, len: 0.12, type: 'square', vol: 0.3 },
    { f: C5, at: 0.14, len: 0.12, type: 'square', vol: 0.3 },
    { f: G5, at: 0.28, len: 0.3, type: 'triangle' },
    { f: C6, at: 0.5, len: 0.4, type: 'triangle' },
  ],
  /** the camera */
  camera: [
    { f: 1800, at: 0, len: 0.03, vol: 0.3, type: 'square' },
    { f: 900, at: 0.05, len: 0.06, vol: 0.3, type: 'square' },
  ],
} satisfies Record<string, Note[]>;

export type Effect = keyof typeof EFFECTS;

export function sfx(name: Effect): void {
  sfxLog.push(name);
  if (sfxLog.length > 60) sfxLog.shift();
  if (enabled) tones(EFFECTS[name] as Note[]);
}
