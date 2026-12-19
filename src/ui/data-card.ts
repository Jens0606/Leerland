// The parents' "Backup and data" part: save and restore a backup file, the automatic copies,
// notes about damaged data and problems, resetting one game, the recovery code, and updates.
import { acknowledgeRecovery, ensureRecovery, renewRecovery } from '../pin';
import { LAST_BACKUP_KEY, backupFileName, listSnapshots, makeBackup, parseBackup, resetGameProgress, restoreBackup, restoreSnapshot, serialize, type BackupData, type ParseFailure, type RestoreReport, type SnapshotInfo } from '../backup';
import { clearProblemLog, problemLog } from '../crash';
import { GAMES } from '../games/registry';
import { lang, t, ui, type UiKey } from '../i18n';
import { isApp } from '../platform';
import { copyText, saveTextFile } from '../savefile';
import { clearDamage, damageList } from '../storage-guard';
import { reloadProfiles, refresh, state } from '../app';
import { childProfiles } from '../testmode';
import { checkForUpdate, currentVersion, loadKnown, newerVersion } from './update';
import { button, h } from './dom';
import { dialog } from './common';

const DAY = 24 * 3600_000;

export const dateText = (ms: number): string => new Date(ms).toLocaleDateString(lang() === 'af' ? 'af-ZA' : 'en-ZA', { day: 'numeric', month: 'short', year: 'numeric' });

function lastBackup(): number | null {
  try {
    const v = Number(localStorage.getItem(LAST_BACKUP_KEY));
    return Number.isFinite(v) && v > 0 ? v : null;
  } catch {
    return null;
  }
}

const FAILURE: Record<ParseFailure, UiKey> = { unreadable: 'restoreUnreadable', 'not-leerland': 'restoreNotLeerland', newer: 'restoreNewer', damaged: 'restoreDamaged', empty: 'restoreEmpty' };

const REASON: Record<string, UiKey> = { auto: 'snapAuto', 'before-restore': 'snapBeforeRestore', 'before-reset': 'snapBeforeReset', 'before-remove': 'snapBeforeRemove' };

function reportText(r: RestoreReport): string {
  const list = (xs: string[]) => (xs.length ? xs.join(', ') : ui('restoreNone'));
  return ui('restoreDone', { added: list(r.added), updated: list(r.updated), kept: list(r.kept), rounds: r.rounds });
}

function info(text: string, onDone?: () => void): void {
  const d = dialog('confirm-dialog', h('p', { class: 'data-report' }, text), h('div', { class: 'dialog-actions' }, button('primary', () => {
    d.close();
    onDone?.();
  }, ui('close'))));
}

/** "Restore a backup": choose the file or paste the text, check it, then restore. */
function restoreDialog(): void {
  const status = h('p', { class: 'data-status', role: 'status' });
  const paste = h('textarea', { class: 'restore-paste', rows: '3', 'aria-label': ui('restorePaste'), placeholder: ui('restorePaste') });
  const file = h('input', { class: 'restore-file', type: 'file', accept: '.json,application/json,text/plain', 'aria-label': ui('restorePickFile') });
  const dlg = dialog('confirm-dialog restore-dialog', h('h2', {}, ui('restoreTitle')), h('p', {}, ui('restoreHelp')));
  const box = dlg.el.firstElementChild as HTMLElement;
  const check = async (text: string) => {
    const parsed = await parseBackup(text);
    if (!parsed.ok) {
      status.textContent = ui(FAILURE[parsed.reason]);
      return;
    }
    status.textContent = '';
    const data: BackupData = parsed.data;
    const names = data.profiles.filter((p) => !p.test).map((p) => p.name).join(', ') || '–';
    box.replaceChildren(
      h('h2', {}, ui('restoreTitle')),
      h('p', { class: 'restore-summary' }, ui('restoreSummary', { d: dateText(parsed.file.createdAt), n: parsed.file.counts.children, r: parsed.file.counts.rounds, names })),
      h('div', { class: 'dialog-actions' }, button('plain', () => dlg.close(), ui('cancel')), button('primary restore-go', async () => {
        const report = await restoreBackup(data);
        dlg.close();
        await reloadProfiles();
        info(reportText(report), () => void refresh());
      }, ui('restoreDo'))),
    );
  };
  file.addEventListener('change', async () => {
    const f = file.files?.[0];
    if (!f) return;
    try {
      await check(await f.text());
    } catch {
      status.textContent = ui('restoreUnreadable');
    }
  });
  const go = button('primary restore-check', () => void check(paste.value), ui('restoreCheck'));
  box.append(file, paste, status, h('div', { class: 'dialog-actions' }, button('plain', () => dlg.close(), ui('cancel')), go));
}

function snapshotRow(s: SnapshotInfo): HTMLElement {
  const text = ui('snapRow', { d: new Date(s.at).toLocaleString(lang() === 'af' ? 'af-ZA' : 'en-ZA', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }), n: s.children, s: s.stars, why: ui(REASON[s.reason] ?? 'snapManual') });
  const row = h('div', { class: 'snap-row' }, h('span', {}, text), button('plain snap-go', () => {
    const ask = dialog('confirm-dialog', h('p', {}, ui('snapAsk', { d: dateText(s.at) })), h('div', { class: 'dialog-actions' },
      button('plain', () => ask.close(), ui('cancel')),
      button('primary', async () => {
        ask.close();
        const report = await restoreSnapshot(s.id);
        await reloadProfiles();
        info(report ? reportText(report) : ui('restoreDamaged'), () => void refresh());
      }, ui('snapGoBack'))));
  }, ui('snapGoBack')));
  row.dataset.snapshot = s.id;
  return row;
}

function resetSection(): HTMLElement {
  const kids = childProfiles(state.profiles);
  const box = h('div', { class: 'setting-block reset-block' }, h('h2', {}, ui('resetTitle')), h('small', {}, ui('resetHelp')));
  if (kids.length === 0) return box;
  const childSel = h('select', { class: 'reset-child', 'aria-label': ui('resetChild') });
  for (const k of kids) childSel.append(h('option', { value: k.id }, k.name));
  const gameSel = h('select', { class: 'reset-game', 'aria-label': ui('resetGame') });
  for (const g of GAMES.filter((x) => !x.fun)) gameSel.append(h('option', { value: g.id }, t(g.title)));
  const status = h('p', { class: 'data-status', role: 'status' });
  const go = button('plain danger reset-go', () => {
    const kid = kids.find((k) => k.id === childSel.value);
    const game = GAMES.find((g) => g.id === gameSel.value);
    if (!kid || !game) return;
    const ask = dialog('confirm-dialog', h('p', {}, ui('resetAsk', { name: kid.name, game: t(game.title) })), h('div', { class: 'dialog-actions' },
      button('plain', () => ask.close(), ui('cancel')),
      button('danger reset-yes', async () => {
        ask.close();
        await resetGameProgress(kid.id, game.id);
        status.textContent = ui('resetDone');
      }, ui('resetDo'))));
  }, ui('resetDo'));
  box.append(h('div', { class: 'reset-row' }, childSel, gameSel, go), status);
  return box;
}

/** The recovery code card: shown until the parent has written the code down. */
export function recoveryCard(): HTMLElement {
  const card = h('section', { class: 'card recovery-card', hidden: true, 'data-section': 'recovery' });
  void ensureRecovery().then((code) => {
    if (!code) return;
    const written = button('primary recovery-written', async () => {
      await acknowledgeRecovery();
      card.hidden = true;
    }, ui('recoveryWritten'));
    card.replaceChildren(h('h2', {}, ui('recoveryCardTitle')), h('p', {}, ui('recoveryCardText')), h('p', { class: 'recovery-code' }, code), written);
    card.hidden = false;
  }).catch(() => undefined);
  return card;
}

/** Damaged data was found: say so, once. */
function damageCard(): HTMLElement | null {
  if (damageList().length === 0) return null;
  const card = h('section', { class: 'card damage-card', role: 'status' }, h('p', {}, ui('damageNote')));
  card.append(button('plain damage-ok', () => {
    clearDamage();
    card.remove();
  }, ui('damageOk')));
  return card;
}

export function dataCards(): HTMLElement[] {
  const out: HTMLElement[] = [];
  const dmg = damageCard();
  if (dmg) out.push(dmg);
  out.push(recoveryCard());

  const last = lastBackup();
  const progressMade = state.profiles.some((p) => !p.test && (p.stars > 0 || Object.keys(p.pts ?? {}).length > 0));
  const lastLine = h('p', { class: 'backup-last' }, last ? ui('backupLast', { d: dateText(last) }) : ui('backupNever'));
  if (progressMade && (!last || Date.now() - last > 30 * DAY)) lastLine.append(' ', h('strong', {}, ui('backupOld')));
  const status = h('p', { class: 'data-status', role: 'status' });
  const copyRow = h('div', { class: 'data-actions' });
  const save = button('primary backup-save', async () => {
    status.textContent = '';
    copyRow.replaceChildren();
    const file = await makeBackup();
    const text = serialize(file);
    const result = await saveTextFile(backupFileName(), text);
    if (result === 'saved') {
      try { localStorage.setItem(LAST_BACKUP_KEY, String(Date.now())); } catch { /* shown again next time */ }
      status.textContent = ui('backupSaved');
      lastLine.textContent = ui('backupLast', { d: dateText(Date.now()) });
    } else if (result === 'cancelled') status.textContent = ui('backupCancelled');
    else {
      status.textContent = ui('backupFailed');
      copyRow.append(button('plain backup-copy', async () => {
        status.textContent = (await copyText(text)) ? ui('backupCopied') : ui('backupCopyFailed');
      }, ui('backupCopy')));
    }
  }, ui('backupSave'));
  const restore = button('plain restore-open', () => restoreDialog(), ui('restoreTitle'));

  const snaps = h('div', { class: 'snap-list' });
  void listSnapshots().then((list) => {
    if (list.length === 0) snaps.append(h('p', { class: 'empty' }, ui('snapNone')));
    for (const s of list) snaps.append(snapshotRow(s));
  }).catch(() => undefined);

  out.push(h('section', { class: 'card data-card', 'data-section': 'data' },
    h('h2', {}, ui('dataTitle')),
    h('p', {}, ui('dataIntro')),
    lastLine,
    h('div', { class: 'data-actions' }, save, restore),
    copyRow,
    status,
    button('plain recovery-renew', async () => {
      await renewRecovery();
      await refresh();
    }, ui('recoveryRenew')),
    h('div', { class: 'setting-block' }, h('h2', {}, ui('snapTitle')), h('small', {}, ui('snapHelp')), snaps),
    resetSection(),
    problemsSection()));
  return out;
}

function problemsSection(): HTMLElement {
  const list = problemLog();
  const box = h('div', { class: 'setting-block problems-block' });
  if (list.length === 0) return box;
  box.append(h('details', {}, h('summary', {}, ui('problemsTitle', { n: list.length })), h('small', {}, ui('problemsHelp')),
    h('ul', { class: 'problem-list' }, ...list.slice().reverse().map((p) => h('li', {}, `${new Date(p.at).toLocaleString()} · ${p.screen || '-'} · ${p.message}`))),
    button('plain problems-clear', () => {
      clearProblemLog();
      box.remove();
    }, ui('problemsClear'))));
  return box;
}

/** The about card's update line: a button to check now (the app) or a note that the website updates itself. */
export function updateCheck(): HTMLElement {
  const out = h('p', { class: 'update-line', role: 'status' });
  if (!isApp) {
    out.textContent = ui('updWeb');
    return h('div', { class: 'update-check' }, out);
  }
  const check = button('plain update-check-btn', async () => {
    out.textContent = '';
    const before = loadKnown();
    const known = await checkForUpdate(true);
    const current = currentVersion();
    const newer = newerVersion(current, known);
    if (!known || (known === before && known.checkedAt < Date.now() - 5000)) out.textContent = ui('updOffline');
    else if (newer !== null) out.textContent = ui('updAvailable', { v: `1.0.${newer}`, c: `1.0.${current}` });
    else out.textContent = ui('updNewest');
    if (known?.notes && newer === null && known.latest === current) out.append(h('details', {}, h('summary', {}, ui('whatsNew')), h('p', { class: 'release-notes' }, known.notes)));
  }, ui('checkUpdates'));
  return h('div', { class: 'update-check' }, check, out);
}
