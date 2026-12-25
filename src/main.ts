// Leerland starts here.
import '@fontsource/andika/latin-400.css';
import '@fontsource/andika/latin-ext-400.css';
import '@fontsource/andika/latin-700.css';
import './styles.css';
import { back, defineRoute, refresh, replace, screenName, startApp, state } from './app';
import { audio, installAudioUnlock, quietAudio } from './audio';
import { installCrashGuard, noteProblem, oopsScreen } from './crash';
import { hook } from './hook';
import { registerGames } from './games/index';
import { mapsOn } from './games/levelplay';
import { GAMES, game, islandOfGame, offeredAt } from './games/registry';
import { normGrade } from './levels';
import { h } from './ui/dom';
import { closeDialogs } from './ui/common';
import { islandScreen } from './ui/island';
import { mapScreen } from './ui/map';
import { clockSkip, clockState, startClock } from './playclock';
import { musicState } from './music';
import { profilesScreen } from './ui/profiles';
import { startScreen } from './ui/start';
import { checkForUpdate } from './ui/update';
import { welcomeScreen } from './ui/welcome';
import { withLesson } from './tutor';
import { askedLog, getVoiceSpeed, isSpeaking, lastPlayed, missingLog, playedLog, say, spokenLog, stopVoice } from './voice/player';
import { dropOwn, keepOwn, ownRows } from './voice/own';
import { sfxLog } from './sfx';
import { maybeAutoSnapshot, takeSnapshot } from './backup';

installCrashGuard();
registerGames();

defineRoute('welcome', { make: welcomeScreen, parent: () => '/profiles' });
defineRoute('lost', { make: async () => (await import('./ui/lost')).lostScreen(), parent: () => '/profiles' });
defineRoute('profiles', { make: profilesScreen, parent: () => '/profiles' });
defineRoute('together', { make: async () => (await import('./ui/together')).togetherScreen(), parent: () => '/profiles' });
defineRoute('parents', { make: async () => (await import('./ui/parents')).parentsScreen(), parent: () => '/profiles' });
defineRoute('progress', { make: async (args) => (await import('./ui/progress')).progressScreen(args), parent: () => '/parents' });
defineRoute('report', { make: async (args) => (await import('./ui/reportcard')).reportScreen(args), parent: (args) => `/progress/${args[0] ?? ''}` });
defineRoute('voice', { make: async () => (await import('./ui/record-voice')).recordVoiceScreen(), parent: () => '/parents' });
defineRoute('tasks', { make: async () => (await import('./ui/tasks-list')).tasksListScreen(), parent: () => '/parents' });
defineRoute('timeup', { make: async () => (await import('./ui/timeup')).timeUpScreen(), needsProfile: true, parent: () => '/profiles' });
// (the start screen, where a grade can be chosen, is only for the parent's test profile and the automatic tests)
const choosesGrade = (): boolean => state.profile?.test === true || !mapsOn();
defineRoute('start', { make: () => { if (choosesGrade()) return startScreen(); replace('/map'); return { el: h('main', {}) }; }, needsProfile: true, parent: () => '/profiles' });
defineRoute('map', { make: mapScreen, needsProfile: true, parent: () => (choosesGrade() ? '/start' : '/profiles') });
defineRoute('island', { make: islandScreen, needsProfile: true, parent: () => '/map' });
defineRoute('journey', { make: async () => (await import('./ui/journey')).journeyScreen(), needsProfile: true, parent: () => '/map' });
defineRoute('stickers', { make: async () => (await import('./ui/stickers')).stickerScreen(), needsProfile: true, parent: () => '/map' });
defineRoute('daily', { make: async (args) => (await import('./ui/daily')).dailyScreen(args), needsProfile: true, parent: (args) => (args[0] === 'play' ? '/daily' : '/map') });
defineRoute('farm', { make: async () => (await import('./farm/view')).farmScreen(), needsProfile: true, parent: () => '/map' });
defineRoute('zoo', { make: async () => (await import('./zoo/view')).zooScreen(), needsProfile: true, parent: () => '/map' });
defineRoute('mine', { make: async () => (await import('./farm/mine-view')).mineScreen(), needsProfile: true, parent: () => '/farm' });
defineRoute('game', {
  needsProfile: true,
  // Above a letter is the list of letters; above everything else, the island.
  parent: (args) => (args[0] === 'bible' && args.length < 2 ? '/map' : args[1] === 'play' ? `/game/${args[0]}` : args.length > 1 && game(args[0])?.picker ? `/game/${args[0]}` : `/island/${islandOfGame(args[0]) ?? 'reading'}`),
  make: (args) => {
    const g = game(args[0]);
    // A game that does not exist, or is not offered at this child's grade.
    if (!g || !state.profile || !offeredAt(g, state.profile.age)) {
      replace('/map');
      return { el: h('main', {}) };
    }
    return withLesson(g, args.slice(1));
  },
});

const h0 = hook();
h0.ready = false;
h0.state = state;
h0.spoken = spokenLog;
h0.asked = askedLog;
h0.missing = missingLog;
h0.played = playedLog;
/** the voice speed in use and what the last clip played was like (recorded and played length) */
h0.voiceSpeed = getVoiceSpeed;
h0.voiceLast = lastPlayed;
h0.say = (key: string) => say(key);
h0.ownRows = ownRows;
h0.keepOwn = keepOwn;
h0.dropOwn = dropOwn;
h0.speaking = isSpeaking;
h0.audioState = () => audio()?.state ?? 'none';
h0.sfx = sfxLog;
h0.back = back;
h0.games = (age: string) => GAMES.filter((g) => offeredAt(g, normGrade(age))).map((g) => g.id);
h0.music = musicState;
h0.clock = clockState;
/** everything a child has earned so far: general stars and the points of all kinds (for the tests) */
h0.earned = (): number => {
  const p = state.profile;
  return p ? p.stars + Object.values(p.pts ?? {}).reduce((n, x) => n + (x ?? 0), 0) : 0;
};
h0.clockSkip = clockSkip;
/** an automatic copy now (for the tests) */
h0.snapshot = (reason = 'auto') => takeSnapshot(reason);

installAudioUnlock();
// The play clock. When the time a parent allows is up, the child is taken to
// the "see you tomorrow" screen, but never out of a round that is being
// played: there it waits until the round is over (see showResults).
startClock({
  warn: () => void import('./ui/timeup').then((m) => m.timeSoonNotice()),
  up: () => {
    if (screenName() !== 'game') void refresh();
  },
});
// Put away (the Home button, another app, the screen switched off): the voice
// does not go on talking in the background.
const hush = () => {
  stopVoice();
  return quietAudio();
};
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') void hush();
});
h0.hush = hush;
// A change of screen closes any pop-up left open on the old one.
window.addEventListener('popstate', closeDialogs);
// Long-pressing a picture should not offer to save or share it.
window.addEventListener('contextmenu', (e) => {
  if (!(e.target instanceof HTMLInputElement)) e.preventDefault();
});

/**
 * The tablet's Back button asks this first (see MainActivity.java): a pop-up that is open is closed (by its Cancel button
 * when it has one) and Back goes no further; otherwise the app goes one screen back as usual.
 */
(window as unknown as { __leerlandBack: () => boolean }).__leerlandBack = () => {
  const open = [...document.querySelectorAll<HTMLElement>('.overlay')].pop();
  if (!open) return false;
  const cancel = open.querySelector<HTMLButtonElement>('.dialog-actions .btn.plain:not(.danger)');
  if (cancel) cancel.click();
  else open.remove();
  return true;
};

void startApp(document.getElementById('app')!).then(() => {
  h0.ready = true;
  void checkForUpdate();
  // keep what is stored from being cleaned up by the browser (the website), and keep a rolling copy of it
  try { void navigator.storage?.persist?.(); } catch { /* not offered */ }
  window.setTimeout(() => void maybeAutoSnapshot(), 10_000);
}).catch((e: unknown) => {
  // the tablet's storage cannot be opened, or the first screen broke: say so kindly instead of staying blank
  noteProblem(e, 'start');
  document.getElementById('app')?.replaceChildren(oopsScreen(e));
  h0.ready = true;
  h0.startFailed = true;
});
