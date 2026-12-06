// Leerland starts here.
import '@fontsource/andika/latin-400.css';
import '@fontsource/andika/latin-ext-400.css';
import '@fontsource/andika/latin-700.css';
import './styles.css';
import { back, defineRoute, replace, startApp, state } from './app';
import { audio, installAudioUnlock, quietAudio } from './audio';
import { hook } from './hook';
import { registerGames } from './games/index';
import { game } from './games/registry';
import { h } from './ui/dom';
import { closeDialogs } from './ui/common';
import { farmScreen } from './farm/view';
import { islandScreen } from './ui/island';
import { mapScreen } from './ui/map';
import { parentsScreen } from './ui/parents';
import { profilesScreen } from './ui/profiles';
import { startScreen } from './ui/start';
import { checkForUpdate } from './ui/update';
import { welcomeScreen } from './ui/welcome';
import { missingLog, playedLog, spokenLog, stopVoice } from './voice/player';
import { sfxLog } from './sfx';

registerGames();

defineRoute('welcome', { make: welcomeScreen, parent: () => '/profiles' });
defineRoute('profiles', { make: profilesScreen, parent: () => '/profiles' });
defineRoute('parents', { make: parentsScreen, parent: () => '/profiles' });
defineRoute('start', { make: startScreen, needsProfile: true, parent: () => '/profiles' });
defineRoute('map', { make: mapScreen, needsProfile: true, parent: () => '/start' });
defineRoute('island', { make: islandScreen, needsProfile: true, parent: () => '/map' });
defineRoute('farm', { make: farmScreen, needsProfile: true, parent: () => '/map' });
defineRoute('game', {
  needsProfile: true,
  // Above a letter is the list of letters; above everything else, the island.
  parent: (args) => (args.length > 1 && game(args[0])?.picker ? `/game/${args[0]}` : `/island/${game(args[0])?.island ?? 'letters'}`),
  make: (args) => {
    const g = game(args[0]);
    // A game that does not exist, or is not offered at this child's age level.
    if (!g || !state.profile || !g.ages.includes(state.profile.age)) {
      replace('/map');
      return { el: h('main', {}) };
    }
    return g.open(args.slice(1));
  },
});

const h0 = hook();
h0.ready = false;
h0.state = state;
h0.spoken = spokenLog;
h0.missing = missingLog;
h0.played = playedLog;
h0.audioState = () => audio()?.state ?? 'none';
h0.sfx = sfxLog;
h0.back = back;

installAudioUnlock();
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

void startApp(document.getElementById('app')!).then(() => {
  h0.ready = true;
  void checkForUpdate();
});
