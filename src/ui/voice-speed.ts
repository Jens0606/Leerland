// The voice speed choice for the parents' area: six buttons and a sample button.
import { t, ui } from '../i18n';
import { say } from '../voice/player';
import { VOICE_SPEEDS, speedLabel, type VoiceSpeed } from '../voice/speed';
import { button, h } from './dom';

/** Six speed buttons and "listen to a sample", which plays the sample phrase at the speed shown. */
export function voiceSpeedPicker(initial: VoiceSpeed, onChange: (s: VoiceSpeed) => void): HTMLElement {
  let current = initial;
  const row = h('div', { class: 'segmented voice-speeds' });
  const draw = () => [...row.children].forEach((c) => c.classList.toggle('on', Number((c as HTMLElement).dataset.speed) === current));
  for (const s of VOICE_SPEEDS) {
    const b = button('seg', () => {
      current = s;
      draw();
      onChange(s);
    }, speedLabel(s));
    b.dataset.speed = String(s);
    row.append(b);
  }
  const sample = button('plain voice-sample', () => void say(t('voiceSample'), { speed: current }), ui('voiceListen'));
  const box = h('div', { class: 'voice-speed' }, row, sample);
  draw();
  return box;
}
