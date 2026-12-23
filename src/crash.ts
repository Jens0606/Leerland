// When something goes wrong the child sees a friendly card with a way back,
// never a white screen. Problems are also written to a small log that a
// parent can read in the parents' area. This file knows nothing about the
// rest of the app (it must keep working when the rest is broken): what the
// buttons do is handed in by `setCrashActions`.
import { h } from './ui/dom';

export interface CrashActions {
  /** the child's map (or the first screen when nobody is playing) */
  home: () => void;
  /** which screen was showing, for the log */
  screen: () => string;
}

export interface Problem {
  at: number;
  message: string;
  screen: string;
}

const LOG_KEY = 'leerland-problems';
const KEEP = 8;
let actions: CrashActions = { home: () => location.reload(), screen: () => '' };
let installed = false;
let overlay: HTMLElement | null = null;
let lastMessage = '';
let lastAt = 0;
let burst: number[] = [];
let quotaShown = false;

export function setCrashActions(a: CrashActions): void {
  actions = a;
}

const english = (): boolean => document.documentElement.lang === 'en';
const say = (af: string, en: string): string => (english() ? en : af);

export function messageOf(e: unknown): string {
  if (e instanceof Error) return `${e.name}: ${e.message}`.slice(0, 300);
  if (typeof e === 'string') return e.slice(0, 300);
  try { return JSON.stringify(e).slice(0, 300); } catch { return String(e).slice(0, 300); }
}

/** The problems noted so far (newest last). */
export function problemLog(): Problem[] {
  try {
    const v = JSON.parse(localStorage.getItem(LOG_KEY) ?? '[]') as unknown;
    return Array.isArray(v) ? v.filter((x): x is Problem => typeof x?.message === 'string' && typeof x?.at === 'number').slice(-KEEP) : [];
  } catch {
    return [];
  }
}

export function clearProblemLog(): void {
  try { localStorage.removeItem(LOG_KEY); } catch { /* nothing to clear */ }
}

/** Writes a problem down. Never throws. */
export function noteProblem(e: unknown, screen = actions.screen()): void {
  try {
    const next = [...problemLog(), { at: Date.now(), message: messageOf(e), screen }].slice(-KEEP);
    localStorage.setItem(LOG_KEY, JSON.stringify(next));
  } catch { /* the log is a help, not a need */ }
  console.warn('[Leerland] problem:', e);
}

/** Errors that mean nothing to a child: the browser's own noise, and a sound that would not play. */
function harmless(e: unknown, message: string): boolean {
  if (/ResizeObserver loop|^Script error\.?$/i.test(message)) return true;
  const name = e instanceof Error || e instanceof DOMException ? e.name : '';
  return name === 'AbortError' || name === 'NotAllowedError' || name === 'NotSupportedError' || /play\(\) request was interrupted|The play\(\)|AudioContext|speechSynthesis/i.test(message);
}

/** A card that says "oops" and gives a way back. Used on a screen that failed to draw, and over a screen that broke. */
export function oopsCard(detail: string, opts: { dismiss?: () => void } = {}): HTMLElement {
  const home = h('button', { class: 'btn primary oops-home', type: 'button' }, say('Terug na die kaart', 'Back to the map'));
  home.addEventListener('click', () => {
    opts.dismiss?.();
    actions.home();
  });
  const again = h('button', { class: 'btn plain oops-restart', type: 'button' }, say('Begin die program weer', 'Start the app again'));
  again.addEventListener('click', () => location.reload());
  const row = h('div', { class: 'oops-actions' }, home);
  if (opts.dismiss) {
    const carry = h('button', { class: 'btn plain oops-carry', type: 'button' }, say('Gaan voort', 'Carry on'));
    carry.addEventListener('click', () => opts.dismiss!());
    row.append(carry);
  }
  row.append(again);
  return h('div', { class: 'oops-card', role: 'alertdialog', 'aria-live': 'assertive' },
    h('img', { class: 'oops-face', src: `${import.meta.env.BASE_URL}favicon.svg`, alt: '' }),
    h('h1', {}, say('Oeps! Iets het skeefgeloop.', 'Oops! Something went wrong.')),
    h('p', {}, say('Niks is verlore nie. Jou sterre en vordering is veilig.', 'Nothing is lost. Your stars and progress are safe.')),
    row,
    h('details', { class: 'oops-detail' }, h('summary', {}, say('Vir \'n ouer', 'For a parent')), h('p', {}, detail)));
}

/** A whole screen showing the card (when a screen could not be made). */
export function oopsScreen(e: unknown): HTMLElement {
  noteProblem(e);
  // (a div: if making a <main> is what failed, this must still work)
  return h('div', { class: 'screen oops-screen', role: 'main' }, oopsCard(messageOf(e)));
}

function showOverlay(e: unknown): void {
  overlay?.remove();
  const dismiss = () => {
    overlay?.remove();
    overlay = null;
  };
  overlay = h('div', { class: 'crash-overlay' }, oopsCard(messageOf(e), { dismiss }));
  document.body.append(overlay);
}

/** A parent-facing note that the tablet's storage is full (shown once). */
function showQuota(): void {
  if (quotaShown) return;
  quotaShown = true;
  const box = h('div', { class: 'crash-banner', role: 'alert' },
    h('span', {}, say('Die tablet se bergingspasie is vol, so nuwe vordering kan nie gestoor word nie. Vra \'n ouer om spasie vry te maak.', 'The tablet’s storage is full, so new progress cannot be saved. Ask a parent to free some space.')));
  const ok = h('button', { class: 'btn plain', type: 'button' }, 'OK');
  ok.addEventListener('click', () => box.remove());
  box.append(ok);
  document.body.append(box);
}

export const isQuotaError = (e: unknown): boolean => (e instanceof DOMException || e instanceof Error) && (e.name === 'QuotaExceededError' || /quota/i.test(e.message));

/** Reports a failed save from code that catches it itself. */
export function reportSaveFailure(e: unknown): void {
  noteProblem(e);
  if (isQuotaError(e)) showQuota();
}

function onProblem(e: unknown, fatalLooking: boolean): void {
  const message = messageOf(e);
  if (isQuotaError(e)) {
    noteProblem(e);
    showQuota();
    return;
  }
  if (harmless(e, message)) return;
  const now = Date.now();
  if (message === lastMessage && now - lastAt < 3000) return;
  lastMessage = message;
  lastAt = now;
  noteProblem(e);
  // an exception stops what the child was doing; a promise that failed usually does not, unless it keeps happening
  if (!fatalLooking) burst = [...burst.filter((t) => now - t < 8000), now];
  if (fatalLooking || burst.length >= 3) showOverlay(e);
}

/** Catches what nothing else caught. Call once, as early as possible. */
export function installCrashGuard(): void {
  if (installed) return;
  installed = true;
  window.addEventListener('error', (ev) => {
    if (!ev.error && !ev.message) return;
    onProblem(ev.error ?? ev.message, true);
  });
  window.addEventListener('unhandledrejection', (ev) => {
    onProblem(ev.reason, false);
    ev.preventDefault();
  });
}

/** For the automatic tests. */
export function resetCrashGuardForTests(): void {
  overlay?.remove();
  overlay = null;
  lastMessage = '';
  lastAt = 0;
  burst = [];
  quotaShown = false;
}
