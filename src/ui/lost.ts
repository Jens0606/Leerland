// The store read back empty on a tablet that had been set up: the data is lost or could not be read. Nothing is
// written over it (a fresh start would), and the parent is told; "start over" is their choice.
import { replace, type Screen } from '../app';
import { ui } from '../i18n';
import { clearSetUp } from '../storage-guard';
import { button, h, pic } from './dom';

export function lostScreen(): Screen {
  const retry = button('primary', () => location.reload(), ui('lostRetry'));
  retry.dataset.action = 'lost-retry';
  const over = button('plain', () => {
    clearSetUp();
    replace('/welcome');
  }, ui('lostStartOver'));
  over.dataset.action = 'lost-start-over';
  const el = h('main', { class: 'screen lost-screen' },
    h('div', { class: 'card lost-card' },
      pic('open-file-folder', 'lost-pic'),
      h('h1', {}, ui('lostTitle')),
      h('p', {}, ui('lostText')),
      h('div', { class: 'lost-actions' }, retry, over)));
  return { el };
}
