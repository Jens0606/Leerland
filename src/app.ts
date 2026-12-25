// The heart of the app: what it knows right now (settings, children, who is
// playing) and which screen is showing. Screens are addressed like pages
// ("#/map", "#/game/letters/b") so the tablet's Back button works.
import { DEFAULT_SETTINGS, getSettings, listProfiles, saveProfile, saveSettings, type Profile, type Settings } from './db';
import { wasSetUp } from './storage-guard';
import { lang, setLang, type Lang } from './i18n';
import type { GradeBand } from './levels';
import { musicFor, setMusicEnabled } from './music';
import { noteProblem, oopsScreen, setCrashActions } from './crash';
import { PLAY_SCREENS, clockFor, clockIsUp, clockScreen } from './playclock';
import { setSfxEnabled } from './sfx';
import { setVoiceEnabled, setVoiceLang, setVoiceSpeed, stopVoice } from './voice/player';
import { speedFor } from './voice/speed';

export interface Screen {
  el: HTMLElement;
  /** called when the screen is left */
  dispose?: () => void;
}

export type ScreenMaker = (args: string[]) => Screen | Promise<Screen>;

interface RouteDef {
  make: ScreenMaker;
  /** needs a child to be chosen */
  needsProfile?: boolean;
  /** where the Back button leads when there is no history (after a reload) */
  parent: (args: string[]) => string;
}

/** One of the two places at a game for two: a child with a profile, or a friend who is visiting (typed name, nothing is stored). */
export type Seat = { id: string } | { guest: string; age: GradeBand };

/** Who has been chosen to play together (the first screen's "play together"). */
export interface Together {
  seats: [Seat, Seat];
}

export const state = {
  settings: { ...DEFAULT_SETTINGS } as Settings,
  profiles: [] as Profile[],
  profile: null as Profile | null,
  /** the parents' area stays open until this time (ms) after the PIN was entered */
  parentUntil: 0,
  /** the two children chosen to play together; null while one child plays alone */
  together: null as Together | null,
};

const routes = new Map<string, RouteDef>();
setCrashActions({
  // never opens the same broken screen again: Back to the map, or to the first screen when nobody is playing
  home: () => {
    const here = root?.dataset.screen ?? '';
    if (!here || here === 'profiles') location.reload();
    else replace(state.profile && state.settings.pinHash && here !== 'map' && here !== 'start' ? '/map' : '/profiles');
  },
  screen: () => root?.dataset.screen ?? '',
});
let root: HTMLElement;
let current: Screen | null = null;
let renderTurn = 0;

/** How many of our own pages lie before this one in the history, so Back never leaves the app by surprise. */
function depth(): number {
  const i = (history.state as { i?: number } | null)?.i;
  return typeof i === 'number' ? i : 0;
}

export function defineRoute(name: string, def: RouteDef): void {
  routes.set(name, def);
}

function parse(hash: string): { name: string; args: string[] } {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  return { name: parts[0] ?? '', args: parts.slice(1) };
}

export function currentPath(): string {
  return location.hash.replace(/^#/, '') || '/';
}

/** Opens a screen. */
export function go(path: string): void {
  if (currentPath() === path) {
    void render();
    return;
  }
  history.pushState({ i: depth() + 1, from: currentPath() }, '', `#${path}`);
  void render();
}

/** Opens a screen in place of the current one (Back will skip the current one). */
export function replace(path: string): void {
  history.replaceState({ ...(history.state as object | null), i: depth() }, '', `#${path}`);
  void render();
}

/** Where the next step back should land, when it was taken only to leave no trace of a finished game (see `moveOn`). */
let landOn: string | null = null;

/**
 * From a finished round to another game. When the round was opened from the map (or list) of its own game, that page
 * gives way too, so that Back from the new game leads to the island and not to the game before.
 */
export function moveOn(gameId: string, path: string): void {
  stopVoice();
  const from = (history.state as { from?: string } | null)?.from;
  if (depth() > 0 && from === `/game/${gameId}`) {
    landOn = path;
    history.back();
    return;
  }
  replace(path);
}

/** One step back: to the previous screen, or to the screen "above" this one. */
export function back(): void {
  stopVoice();
  if (depth() > 0) {
    history.back();
    return;
  }
  const { name, args } = parse(location.hash);
  replace(routes.get(name)?.parent(args) ?? '/profiles');
}

const PROFILE_KEY = 'leerland-profile';

export function chooseProfile(p: Profile | null): void {
  state.profile = p;
  // a child chosen on the first screen plays alone; the chooser for two sets this afterwards
  state.together = null;
  try {
    if (p) sessionStorage.setItem(PROFILE_KEY, p.id);
    else sessionStorage.removeItem(PROFILE_KEY);
  } catch { /* private mode: the child is simply asked again after a reload */ }
  if (p) applyLang(p.lang);
  applySpeed();
}

/** The voice talks at the speed of the child who is playing (or the global one when nobody is). */
export function applySpeed(): void {
  setVoiceSpeed(speedFor(state.profile, state.settings.voiceSpeed));
}

export async function reloadProfiles(): Promise<void> {
  state.profiles = await listProfiles();
  if (state.profile) state.profile = state.profiles.find((p) => p.id === state.profile!.id) ?? null;
  applySpeed();
}

function applyLang(l: Lang): void {
  setLang(l);
  setVoiceLang(l);
}

/**
 * Switches the language. Each child keeps their own language (one may play in
 * Afrikaans, the other practise English): the switch on the child's screens
 * changes it for the child who is playing, the one in the parents' area
 * (`everyone`) changes it for all children.
 */
export async function switchLang(l: Lang, everyone = false): Promise<void> {
  applyLang(l);
  state.settings = await saveSettings({ lang: l });
  for (const p of state.profiles) {
    if (p.lang !== l && (everyone || p.id === state.profile?.id)) {
      p.lang = l;
      await saveProfile(p);
    }
  }
  if (state.profile) state.profile.lang = l;
  await render();
}

export async function updateSettings(patch: Partial<Settings>): Promise<void> {
  state.settings = await saveSettings(patch);
  setVoiceEnabled(state.settings.voice);
  setSfxEnabled(state.settings.sfx);
  setMusicEnabled(state.settings.music);
  applySpeed();
}

export function parentIsUnlocked(): boolean {
  return Date.now() < state.parentUntil;
}

export function unlockParent(minutes = 10): void {
  state.parentUntil = Date.now() + minutes * 60_000;
}

export function lockParent(): void {
  state.parentUntil = 0;
}

async function render(): Promise<void> {
  const turn = ++renderTurn;
  let { name, args } = parse(location.hash);
  // The very first time (no PIN yet) a parent sets the app up. But a tablet that HAD a PIN and now reads back none has
  // lost its store (the browser threw it away, or it could not be read): that is said, and nothing is written over it.
  if (!state.settings.pinHash) name = wasSetUp() && routes.has('lost') ? 'lost' : 'welcome';
  else if (!routes.has(name) || name === 'welcome') name = 'profiles';
  let def = routes.get(name)!;
  if (def.needsProfile && !state.profile) {
    name = 'profiles';
    args = [];
    def = routes.get(name)!;
  }
  // The play clock: who is playing, and whether their time for today is up.
  // (A round that is being played is never cut off: the screen only changes
  // when the child goes somewhere else.)
  await clockFor(state.profile, name);
  if (turn !== renderTurn) return;
  if (state.profile && PLAY_SCREENS.has(name) && clockIsUp() && routes.has('timeup')) {
    name = 'timeup';
    args = [];
    def = routes.get(name)!;
  }
  const wanted = `/${[name, ...args].map(encodeURIComponent).join('/')}`;
  if (currentPath() !== wanted) history.replaceState({ ...(history.state as object | null), i: depth() }, '', `#${wanted}`);
  // The old screen is told that it is over before the new one is made, so
  // that the new one starts with a clean slate (clocks, sounds, test hooks).
  try { current?.dispose?.(); } catch (e) { noteProblem(e, name); }
  current = null;
  let next: Screen;
  try {
    next = await def.make(args);
  } catch (e) {
    // a screen that cannot be made shows a friendly card with a way back (never a white screen)
    noteProblem(e, name);
    next = { el: oopsScreen(e) };
  }
  if (turn !== renderTurn) {
    try { next.dispose?.(); } catch { /* gone anyway */ }
    return;
  }
  current = next;
  root.replaceChildren(next.el);
  root.dataset.screen = name;
  clockScreen(name);
  musicFor(name);
  window.scrollTo(0, 0);
}

/** The name of the screen that is showing ("map", "game", ...). */
export function screenName(): string {
  return root?.dataset.screen ?? '';
}

/** Draws the current screen again (after a change of language or data). */
export function refresh(): Promise<void> {
  return render();
}

export async function startApp(el: HTMLElement): Promise<void> {
  root = el;
  state.settings = await getSettings();
  setVoiceEnabled(state.settings.voice);
  setSfxEnabled(state.settings.sfx);
  setMusicEnabled(state.settings.music);
  applyLang(state.settings.lang);
  applySpeed();
  state.profiles = await listProfiles();
  let remembered: string | null = null;
  try { remembered = sessionStorage.getItem(PROFILE_KEY); } catch { /* ignore */ }
  const p = state.profiles.find((x) => x.id === remembered);
  if (p) chooseProfile(p);
  // The tablet's Back button or gesture, and addresses typed by hand.
  window.addEventListener('popstate', () => {
    if (landOn !== null) {
      const path = landOn;
      landOn = null;
      replace(path);
      return;
    }
    void render();
  });
  await render();
}

export { lang };
