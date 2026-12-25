// "Record your own voice", in the parents' area: every letter name, letter sound, pair of letters and short word as a
// small tile; a tap opens the recorder for that one. A recording is used at once in the whole app, and all of them
// together can be saved to one file (for the project on GitHub, or for another tablet).
import { go, parentIsUnlocked, replace, unlockParent, type Screen } from '../app';
import { LANGS, LANG_NAME, lang, ui, type Lang, type UiKey } from '../i18n';
import { saveBytes } from '../savefile';
import { OWN_FILE, dropOwn, keepOwn, ownClips, ownRows, ownZip, readOwnZip, type OwnClip } from '../voice/own';
import type { OwnKind, OwnRow } from '../voice/own-types';
import { say, stopVoice } from '../voice/player';
import { canRecord, record, type RecordProblem, type Recording } from '../voice/record';
import { button, h, icon, pic } from './dom';
import { dialog, topBar } from './common';

export const UPLOAD_URL = 'https://github.com/Jens0606/Leerland/upload/main/voice-recordings';
const KINDS: OwnKind[] = ['sound', 'vowel', 'name', 'word'];
const KIND_LABEL: Record<OwnKind, UiKey> = { sound: 'ownSounds', vowel: 'ownPairs', name: 'ownNames', word: 'ownWords' };
const PROBLEM: Record<RecordProblem, UiKey> = { denied: 'ownDenied', none: 'ownNoMic', busy: 'ownBusy', quiet: 'ownQuiet', failed: 'ownFailed' };

/** where the parent was (kept while the app runs) */
let shownLang: Lang | null = null;
let kind: OwnKind = 'sound';

/** A tile: one recording, with every letter it is for ("c, k": the two say the same sound, so it is recorded once). */
interface Tile extends OwnRow { label: string }
const big = (r: OwnRow): string => (r.kind === 'name' ? r.of.toUpperCase() : r.of);

/** The tiles of a kind. A letter that shares the clip of another kind (Afrikaans y: its sound is its name) is there as well. */
export function tilesOf(rows: readonly OwnRow[], k: OwnKind): Tile[] {
  const out: Tile[] = [];
  for (const r of rows) {
    const same = (r.also ?? []).filter((i) => i.startsWith(`${k}:`)).map((i) => i.split(':')[1]).map((x) => (k === 'name' ? x.toUpperCase() : x));
    if (r.kind === k) out.push({ ...r, label: [big(r), ...same].join(', ') });
    else if (same.length) out.push({ ...r, label: same.join(', ') });
  }
  // (the letters stay in the order of the alphabet, the words and pairs in the order of the list)
  return k === 'sound' || k === 'name' ? out.sort((a, b) => a.label.localeCompare(b.label)) : out;
}

/** What to say, in words: "the sound of A, as at the start of 'appel'". */
function hint(r: OwnRow): string {
  const of = big(r);
  const base = r.kind === 'name' ? ui('ownSayName', { x: of }) : r.kind === 'word' ? ui('ownSayWord')
    : r.kind === 'sound' ? ui('ownSaySound', { x: of, w: r.like ?? '' }) : ui('ownSayPair', { x: of, w: r.like ?? '' });
  const also = (r.also ?? []).map((i) => ui(i.startsWith('name:') ? 'ownAlsoName' : 'ownAlsoSound', { x: i.split(':')[1].toUpperCase() }));
  return also.length ? `${base} ${ui('ownAlso', { x: also.join(', ') })}` : base;
}

export async function recordVoiceScreen(): Promise<Screen> {
  if (!parentIsUnlocked()) {
    replace('/parents');
    return { el: h('main', { class: 'screen' }) };
  }
  unlockParent();
  const rows = await ownRows();
  const mine = new Map<string, OwnClip>((await ownClips()).map((c) => [c.id, c]));
  // (the app may be in English while the parent is busy with the Afrikaans letters: go on where they were)
  shownLang ??= [...mine.values()].sort((a, b) => b.at - a.at)[0]?.lang ?? lang();
  const idOf = (r: OwnRow, l = shownLang!) => `${l}/${r.file}`;
  let open: { close: () => void } | null = null;

  const langRow = h('div', { class: 'segmented own-langs' });
  const kindRow = h('div', { class: 'segmented own-kinds' });
  const grid = h('div', { class: 'own-grid' });
  const status = h('p', { class: 'data-status', role: 'status' });
  const total = h('p', { class: 'own-total' });
  const save = button('primary own-save', () => void saveAll(), ui('ownSave'));

  function draw(): void {
    const l = shownLang!;
    langRow.replaceChildren(...LANGS.map((x) => {
      const b = button(x === l ? 'seg on' : 'seg', () => { shownLang = x; draw(); }, LANG_NAME[x]);
      b.dataset.lang = x;
      return b;
    }));
    kindRow.replaceChildren(...KINDS.map((k) => {
      const list = tilesOf(rows[l], k);
      const b = button(k === kind ? 'seg on' : 'seg', () => { kind = k; draw(); }, h('span', {}, ui(KIND_LABEL[k])), h('small', {}, `${list.filter((r) => mine.has(idOf(r))).length}/${list.length}`));
      b.dataset.kind = k;
      return b;
    }));
    grid.replaceChildren(...tilesOf(rows[l], kind).map((r) => {
      const has = mine.has(idOf(r));
      const b = button(`own-tile ${has ? 'has' : ''}`.trim(), () => openRecorder(r), h('span', {}, r.label), has ? icon('check') : null);
      b.dataset.file = r.file;
      b.setAttribute('aria-label', `${r.label}. ${ui(has ? 'ownHas' : 'ownHasNot')}`);
      return b;
    }));
    total.textContent = mine.size ? ui('ownTotal', { n: mine.size }) : ui('ownNone');
    save.disabled = mine.size === 0;
  }

  async function saveAll(): Promise<void> {
    status.textContent = '';
    const r = await saveBytes(OWN_FILE, await ownZip(), 'application/zip');
    status.textContent = ui(r === 'saved' ? 'ownSaved' : r === 'cancelled' ? 'backupCancelled' : 'ownSaveFailed');
  }

  function openRecorder(first: Tile): void {
    const l = shownLang!;
    const listKind = kind;
    const list = tilesOf(rows[l], listKind);
    let at = list.findIndex((r) => r.file === first.file);
    let busy: Recording | null = null;
    let closed = false;
    const letter = h('div', { class: 'own-big' });
    const text = h('p', { class: 'own-hint' });
    const line = h('p', { class: 'own-line', role: 'status' });
    const level = h('span', {});
    const meter = h('div', { class: 'own-meter', hidden: true }, level);
    // (no tap sound on this one: the microphone would hear it)
    const rec = h('button', { class: 'btn own-rec', type: 'button', 'data-action': 'own-record' });
    const builtIn = button('plain', () => { if (!busy) void say(list[at].keys[0], { lang: l, builtIn: true, speed: 1 }); }, icon('speaker'), h('span', {}, ui('ownHearBuiltIn')));
    builtIn.dataset.action = 'own-builtin';
    const hear = button('plain', () => { if (!busy) void say(list[at].keys[0], { lang: l, speed: 1 }); }, icon('speaker'), h('span', {}, ui('ownHearMine')));
    hear.dataset.action = 'own-hear';
    const drop = button('plain', async () => {
      if (busy) return;
      stopVoice();
      await dropOwn(l, list[at].file);
      mine.delete(idOf(list[at], l));
      line.textContent = ui('ownDropped');
      show();
      draw();
    }, icon('trash'), h('span', {}, ui('ownDrop')));
    drop.dataset.action = 'own-drop';
    const prev = button('plain', () => step(-1), icon('back'), h('span', {}, ui('ownPrev')));
    prev.dataset.action = 'own-prev';
    const next = button('primary', () => step(1), h('span', {}, ui('ownNext')), icon('next'));
    next.dataset.action = 'own-next';
    const shut = button('round own-close', () => close(), icon('close'));
    shut.dataset.action = 'close';
    shut.setAttribute('aria-label', ui('close'));
    const dlg = dialog('own-dialog', h('div', { class: 'own-top' }, h('span', { class: 'own-count' }), shut), letter, text, rec, meter, line,
      h('div', { class: 'own-hears' }, builtIn, hear, drop), h('div', { class: 'own-steps' }, prev, next));
    const count = dlg.el.querySelector('.own-count')!;

    function show(): void {
      const r = list[at];
      const has = mine.has(idOf(r, l));
      count.textContent = `${ui(KIND_LABEL[listKind])} · ${at + 1}/${list.length}`;
      letter.textContent = r.label;
      letter.dataset.file = r.file;
      text.textContent = hint(r);
      rec.replaceChildren(pic('studio-microphone'), h('span', {}, ui(busy ? 'ownStop' : has ? 'ownAgain' : 'ownRecord')));
      rec.classList.toggle('on', Boolean(busy));
      meter.hidden = !busy;
      for (const b of [hear, drop]) b.hidden = !has;
      for (const b of [builtIn, hear, drop, prev, next]) b.disabled = Boolean(busy);
      if (!busy) { prev.disabled = at === 0; next.disabled = at === list.length - 1; }
    }
    function step(d: number): void {
      if (busy || !list[at + d]) return;
      stopVoice();
      at += d;
      line.textContent = '';
      unlockParent();
      show();
    }
    async function onRecord(): Promise<void> {
      if (busy) { busy.stop(); return; }
      if (!canRecord()) { line.textContent = ui('ownNoMic'); return; }
      stopVoice();
      unlockParent();
      const r = list[at];
      line.textContent = ui('ownWait');
      const mineNow = (busy = record({
        ready: () => { if (!closed) line.textContent = ui('ownNow'); },
        level: (x) => { level.style.width = `${Math.round(x * 100)}%`; },
      }));
      show();
      const got = await mineNow.result;
      busy = null;
      level.style.width = '0';
      if (closed) return;
      if (got.ok) {
        try {
          const clip = await keepOwn(l, r.file, got.wav);
          mine.set(clip.id, clip);
          line.textContent = ui('ownKept');
          draw();
          void say(r.keys[0], { lang: l, speed: 1 });
        } catch {
          line.textContent = ui('ownFailed'); // (no room on the tablet)
        }
      } else line.textContent = got.why === 'stopped' ? '' : ui(PROBLEM[got.why]);
      line.dataset.result = got.ok ? 'ok' : got.why;
      show();
    }
    rec.addEventListener('click', () => void onRecord());
    // the app is put away: the microphone goes off
    const away = () => { if (document.hidden) busy?.cancel(); };
    document.addEventListener('visibilitychange', away);
    function close(): void {
      closed = true;
      busy?.cancel();
      stopVoice();
      document.removeEventListener('visibilitychange', away);
      dlg.close();
      open = null;
    }
    open = { close };
    show();
  }

  const file = h('input', { type: 'file', accept: '.zip,application/zip,application/octet-stream', class: 'own-file', 'aria-label': ui('ownLoad') });
  file.addEventListener('change', async () => {
    const f = file.files?.[0];
    if (!f) return;
    try {
      const r = await readOwnZip(new Uint8Array(await f.arrayBuffer()));
      mine.clear();
      for (const c of await ownClips()) mine.set(c.id, c);
      status.textContent = ui('ownLoaded', { n: r.added, k: r.kept });
      draw();
    } catch {
      status.textContent = ui('ownNotAFile');
    }
    file.value = '';
  });

  draw();
  const github = h('a', { class: 'btn plain', href: UPLOAD_URL, target: '_blank', rel: 'noopener', 'data-action': 'own-github' }, ui('ownGithub'));
  const el = h('main', { class: 'screen parents own-voice' },
    topBar({ title: ui('ownTitle'), back: () => go('/parents') }),
    h('div', { class: 'parents-body' },
      h('section', { class: 'card' }, h('p', {}, ui('ownIntro')), langRow, kindRow, grid),
      h('section', { class: 'card' }, h('h2', {}, ui('ownKeepTitle')), total, h('p', {}, ui('ownKeepText')), h('div', { class: 'data-actions' }, save), status,
        h('details', { class: 'own-how' }, h('summary', {}, ui('ownHowTitle')),
          h('ol', {}, ...(['ownHow1', 'ownHow2', 'ownHow3', 'ownHow4'] as UiKey[]).map((k) => h('li', {}, ui(k)))),
          h('p', { class: 'note' }, ui('ownPublic')), github),
        h('details', { class: 'own-other' }, h('summary', {}, ui('ownLoad')), h('p', {}, ui('ownLoadText')), file))));
  return { el, dispose: () => open?.close() };
}
