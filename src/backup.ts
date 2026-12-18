// Backing up and restoring everything the app remembers.
//
//  * A backup is ONE file (JSON): the children, their progress, rounds, farms, zoos, levels and the
//    settings, with a version and a checksum so that a damaged or cut-off file is noticed and never
//    half-restored. The parent's PIN is left out on purpose (a file that is passed around must not
//    carry it): a new tablet gets its own PIN on first start.
//  * Restoring MERGES: children that are not on this tablet are added; for a child that is already
//    here, whichever copy has gone further wins, and the progress rows and rounds of both are kept.
//    Nothing that is further along is ever overwritten with older data.
//  * The app also keeps a few automatic copies of the same kind inside its own storage (rolling), so
//    a parent can go back after a bad load or a mistake. A copy is always taken before a restore, a
//    reset or a removal.
import { DEFAULT_SETTINGS, getSettings, normProfile, rawDb, saveSettings, type Profile, type Progress, type RoundRecord, type Settings } from './db';
import { cleanKv, isObject, kvIsSound, sanitizeProfile, sanitizeProgress, sanitizeRound, sanitizeSettings } from './storage-guard';
import { normLevelStore } from './db';
import type { GameLevels } from './levels';

export const FORMAT = 1;
const APP = 'leerland';

/** What goes into a backup. */
export interface BackupData {
  settings: Partial<Settings>;
  profiles: Profile[];
  progress: Progress[];
  rounds: RoundRecord[];
  kv: Record<string, unknown>;
  local: Record<string, string>;
}

/** The file itself. `payload` is the BackupData as text, so that the checksum is of exactly what is stored. */
export interface BackupFile {
  app: typeof APP;
  format: number;
  createdAt: number;
  appVersion: string;
  /** a little to show before restoring */
  counts: { children: number; rounds: number };
  sum: 'sha256' | 'fnv';
  checksum: string;
  payload: string;
}

/** Settings of the tablet (not the PIN, and not what only belongs to this installation). */
const SETTING_FIELDS = ['lang', 'voice', 'sfx', 'timers', 'music', 'voiceSpeed', 'readAnswers'] as const;
/** kv keys that are never copied: the PIN's tries, the automatic copies themselves, the settings (copied by field). */
const KV_SKIP = /^(settings|pinTries|snap:.*)$/;
/** localStorage preferences worth carrying to another tablet. */
const LOCAL_KEEP = ['leerland-lessons', 'leerland-maps', 'leerland-listen', 'leerland-duel-layout', 'leerland-sticker-mode'];

export const LAST_BACKUP_KEY = 'leerland-lastbackup';

// ----- checksum -----

function fnv(text: string): string {
  // 2 x 32 bit FNV-1a; only used where crypto.subtle is missing (an insecure page)
  let a = 0x811c9dc5;
  let b = 0x01000193 ^ text.length;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    a = Math.imul(a ^ c, 16777619) >>> 0;
    b = Math.imul(b ^ c, 2246822519) >>> 0;
  }
  return a.toString(16).padStart(8, '0') + b.toString(16).padStart(8, '0');
}

export async function checksumOf(text: string): Promise<{ sum: 'sha256' | 'fnv'; checksum: string }> {
  try {
    if (globalThis.crypto?.subtle) {
      const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
      return { sum: 'sha256', checksum: [...new Uint8Array(digest)].map((x) => x.toString(16).padStart(2, '0')).join('') };
    }
  } catch { /* fall through */ }
  return { sum: 'fnv', checksum: fnv(text) };
}

// ----- making a backup -----

function appVersion(): string {
  return String(import.meta.env?.VITE_BUILD ?? 'dev');
}

/** Everything that is stored, as it is now. Damaged values are left out (they would only damage the copy). */
export async function collect(): Promise<BackupData> {
  const d = await rawDb();
  const profiles = (await d.getAll('profiles')).map(sanitizeProfile).filter((p): p is Profile => p !== null).map(normProfile);
  const progress = (await d.getAll('progress')).map(sanitizeProgress).filter((p) => p !== null) as unknown as Progress[];
  const rounds = (await d.getAll('rounds')).map(sanitizeRound).filter((p) => p !== null) as unknown as RoundRecord[];
  const kv: Record<string, unknown> = {};
  const keys = await d.getAllKeys('kv');
  for (const k of keys) {
    if (typeof k !== 'string' || KV_SKIP.test(k)) continue;
    const v = await d.get('kv', k);
    if (v === undefined || !kvIsSound(k, v)) continue;
    kv[k] = cleanKv(k, v);
  }
  const s = await getSettings();
  const settings: Partial<Settings> = {};
  for (const f of SETTING_FIELDS) if (s[f] !== undefined) (settings as Record<string, unknown>)[f] = s[f];
  const local: Record<string, string> = {};
  try {
    for (const k of LOCAL_KEEP) {
      const v = localStorage.getItem(k);
      if (v !== null) local[k] = v;
    }
  } catch { /* no localStorage */ }
  return { settings, profiles, progress, rounds, kv, local };
}

export async function makeBackup(now = Date.now(), data?: BackupData): Promise<BackupFile> {
  data ??= await collect();
  const payload = JSON.stringify(data);
  return {
    app: APP,
    format: FORMAT,
    createdAt: now,
    appVersion: appVersion(),
    counts: { children: data.profiles.filter((p) => !p.test).length, rounds: data.rounds.length },
    ...(await checksumOf(payload)),
    payload,
  };
}

export const serialize = (f: BackupFile): string => JSON.stringify(f);

/** "leerland-backup-2026-12-18.json" */
export function backupFileName(now = Date.now()): string {
  const d = new Date(now);
  const two = (n: number) => String(n).padStart(2, '0');
  return `leerland-backup-${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}.json`;
}

// ----- reading a backup -----

export type ParseFailure = 'unreadable' | 'not-leerland' | 'newer' | 'damaged' | 'empty';
export type Parsed = { ok: true; file: BackupFile; data: BackupData } | { ok: false; reason: ParseFailure };

const arr = <T>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);

/** Checks a file's text: is it a Leerland backup, from this version or an older one, and whole? */
export async function parseBackup(text: string): Promise<Parsed> {
  let outer: unknown;
  try {
    outer = JSON.parse(text.trim());
  } catch {
    return { ok: false, reason: 'unreadable' };
  }
  if (!isObject(outer) || outer.app !== APP || typeof outer.payload !== 'string') return { ok: false, reason: 'not-leerland' };
  if (typeof outer.format !== 'number' || outer.format > FORMAT) return { ok: false, reason: 'newer' };
  if (typeof outer.checksum !== 'string' || (outer.sum !== 'sha256' && outer.sum !== 'fnv')) return { ok: false, reason: 'damaged' };
  const f = outer as unknown as BackupFile;
  const mine = await checksumOf(f.payload);
  // the file says which kind of checksum it holds; a tablet without crypto.subtle cannot check a sha256 (it trusts the structure instead)
  if (f.sum === mine.sum && mine.checksum !== f.checksum) return { ok: false, reason: 'damaged' };
  if (f.sum === 'fnv' && mine.sum === 'sha256' && fnv(f.payload) !== f.checksum) return { ok: false, reason: 'damaged' };
  let inner: unknown;
  try {
    inner = JSON.parse(f.payload);
  } catch {
    return { ok: false, reason: 'damaged' };
  }
  if (!isObject(inner)) return { ok: false, reason: 'damaged' };
  const data: BackupData = {
    settings: isObject(inner.settings) ? (inner.settings as Partial<Settings>) : {},
    profiles: arr(inner.profiles).map(sanitizeProfile).filter((p): p is Profile => p !== null),
    progress: arr(inner.progress).map(sanitizeProgress).filter((p) => p !== null) as unknown as Progress[],
    rounds: arr(inner.rounds).map(sanitizeRound).filter((p) => p !== null) as unknown as RoundRecord[],
    kv: isObject(inner.kv) ? inner.kv : {},
    local: isObject(inner.local) ? Object.fromEntries(Object.entries(inner.local).filter(([, v]) => typeof v === 'string')) as Record<string, string> : {},
  };
  if (data.profiles.length === 0) return { ok: false, reason: 'empty' };
  return { ok: true, file: f, data };
}

// ----- restoring (merging) -----

/** How far along a child is: the one with more is kept when both tablets know the child. */
export function progressScore(p: Profile): number {
  const pts = Object.values(p.pts ?? {}).reduce((n, x) => n + (x ?? 0), 0);
  const stickers = Object.values(p.stickers ?? {}).reduce((n, l) => n + l.length, 0);
  return p.stars + pts + stickers * 2 + Object.values(p.threes ?? {}).reduce((n, x) => n + (x ?? 0), 0);
}

export interface RestoreReport {
  /** children that were not on this tablet */
  added: string[];
  /** children whose data was further along in the backup */
  updated: string[];
  /** children already here with at least as much progress (left as they are) */
  kept: string[];
  rounds: number;
}

/** The child a kv key belongs to ("farm2:p1abc" and "zoo1:p1abc:bak" belong to p1abc), among the known children. */
function ownerOf(key: string, ids: Iterable<string>): string | null {
  for (const id of ids) if (key.endsWith(`:${id}`) || key.endsWith(`:${id}:bak`)) return id;
  return null;
}

function mergeProgressRow(a: Progress, b: Progress): Progress {
  const newer = a.updatedAt >= b.updatedAt ? a : b;
  const best = a.best === undefined ? b.best : b.best === undefined ? a.best : Math.max(a.best, b.best);
  return { ...newer, stars: Math.max(a.stars, b.stars), plays: Math.max(a.plays, b.plays), best, updatedAt: Math.max(a.updatedAt, b.updatedAt) };
}

/** Merges the backup into this tablet. Takes an automatic copy first. */
export async function restoreBackup(data: BackupData): Promise<RestoreReport> {
  await takeSnapshot('before-restore').catch(() => undefined);
  const d = await rawDb();
  const tx = d.transaction(['profiles', 'progress', 'rounds', 'kv'], 'readwrite');
  const report: RestoreReport = { added: [], updated: [], kept: [], rounds: 0 };
  const take = new Set<string>(); // children whose own data is replaced by the backup's
  const ids = new Set<string>();
  const profiles = tx.objectStore('profiles');
  for (const incoming of data.profiles) {
    ids.add(incoming.id);
    const have = sanitizeProfile(await profiles.get(incoming.id));
    const label = incoming.test ? '' : incoming.name;
    if (!have) {
      await profiles.put(incoming);
      take.add(incoming.id);
      if (label) report.added.push(label);
    } else if (progressScore(incoming) > progressScore(normProfile(have))) {
      await profiles.put({ ...incoming, limit: have.limit ?? incoming.limit });
      take.add(incoming.id);
      if (label) report.updated.push(label);
    } else if (label) report.kept.push(label);
  }
  // progress rows: the best of both
  const progress = tx.objectStore('progress');
  for (const row of data.progress) {
    if (!ids.has(row.profileId)) continue;
    const have = sanitizeProgress(await progress.get(row.key)) as Progress | null;
    await progress.put(have ? mergeProgressRow(have, row) : row);
  }
  // rounds: those that are not here yet
  const rounds = tx.objectStore('rounds');
  const seen = new Map<string, Set<string>>();
  for (const r of data.rounds) {
    if (!ids.has(r.profileId)) continue;
    let set = seen.get(r.profileId);
    if (!set) {
      set = new Set((await rounds.index('byProfile').getAll(r.profileId)).map((x) => `${x.at}|${x.game}|${x.item}`));
      seen.set(r.profileId, set);
    }
    const sig = `${r.at}|${r.game}|${r.item}`;
    if (set.has(sig)) continue;
    set.add(sig);
    const { id: _drop, ...rest } = r;
    await rounds.add(rest as RoundRecord);
    report.rounds++;
  }
  // everything else that is kept: a child's own keys follow the child; the rest only fills what is missing
  const kv = tx.objectStore('kv');
  for (const [key, raw] of Object.entries(data.kv)) {
    if (KV_SKIP.test(key)) continue;
    const value = cleanKv(key, raw);
    if (value === undefined) continue;
    const owner = ownerOf(key, ids);
    const have = await kv.get(key);
    if (owner && take.has(owner)) await kv.put(value, key);
    else if (have === undefined) await kv.put(value, key);
    else if (key.startsWith('levels:') && isObject(have)) {
      // levels reached: the furthest of both
      const mine = normLevelStore(have as Record<string, GameLevels>);
      const theirs = normLevelStore(value as Record<string, GameLevels>);
      for (const [g, lv] of Object.entries(theirs)) {
        const m = mine[g];
        if (!m) mine[g] = lv;
        else for (const [c, n] of Object.entries(lv.reached)) m.reached[c as keyof typeof m.reached] = Math.max(m.reached[c as keyof typeof m.reached] ?? 0, n as number);
      }
      await kv.put(mine, key);
    }
  }
  await tx.done;
  // the tablet's own settings stay; only what was never set here is taken
  const mine = await getSettings();
  const stored = await d.get('kv', 'settings');
  if (!isObject(stored)) await saveSettings({ ...sanitizeSettings(data.settings, DEFAULT_SETTINGS), pinHash: mine.pinHash, pinSalt: mine.pinSalt });
  try {
    for (const [k, v] of Object.entries(data.local)) if (LOCAL_KEEP.includes(k) && localStorage.getItem(k) === null) localStorage.setItem(k, v);
  } catch { /* no localStorage */ }
  return report;
}

// ----- automatic copies -----

export interface SnapshotInfo {
  id: string;
  at: number;
  /** 'auto' (every day or so), 'before-restore', 'before-reset', 'before-remove', 'manual' */
  reason: string;
  children: number;
  stars: number;
  rounds: number;
}

const INDEX = 'snap:index';
const AUTO_KEEP = 3;
const SAFETY_KEEP = 2;
const AUTO_EVERY = 20 * 3600_000;

async function readIndex(): Promise<SnapshotInfo[]> {
  const d = await rawDb();
  const v = await d.get('kv', INDEX);
  return Array.isArray(v) ? v.filter((x): x is SnapshotInfo => isObject(x) && typeof x.id === 'string' && typeof x.at === 'number') : [];
}

export const listSnapshots = async (): Promise<SnapshotInfo[]> => (await readIndex()).sort((a, b) => b.at - a.at);

/** Writes an automatic copy. Returns null when there is nothing worth keeping (no children). */
export async function takeSnapshot(reason: string, now = Date.now()): Promise<SnapshotInfo | null> {
  const data = await collect();
  if (data.profiles.length === 0) return null;
  const file = await makeBackup(now, data);
  const info: SnapshotInfo = {
    id: `${now.toString(36)}${Math.random().toString(36).slice(2, 5)}`,
    at: now,
    reason,
    children: file.counts.children,
    stars: data.profiles.filter((p) => !p.test).reduce((n, p) => n + progressScore(p), 0),
    rounds: file.counts.rounds,
  };
  const d = await rawDb();
  await d.put('kv', serialize(file), `snap:${info.id}`);
  const all = [...(await readIndex()), info].sort((a, b) => b.at - a.at);
  // keep the newest few automatic copies, the newest few made before a change, and the one with the most progress ever
  const auto = all.filter((s) => s.reason === 'auto').slice(0, AUTO_KEEP);
  const safety = all.filter((s) => s.reason !== 'auto').slice(0, SAFETY_KEEP);
  const best = [...all].sort((a, b) => b.stars - a.stars || b.at - a.at)[0];
  const keep = new Set([...auto, ...safety, ...(best ? [best] : [])].map((s) => s.id));
  for (const s of all) if (!keep.has(s.id)) await d.delete('kv', `snap:${s.id}`);
  await d.put('kv', all.filter((s) => keep.has(s.id)), INDEX);
  return info;
}

/** Once a day or so, when there is something worth keeping. Never throws. */
export async function maybeAutoSnapshot(now = Date.now()): Promise<SnapshotInfo | null> {
  try {
    const last = (await readIndex()).filter((s) => s.reason === 'auto').sort((a, b) => b.at - a.at)[0];
    if (last && now - last.at < AUTO_EVERY) return null;
    return await takeSnapshot('auto', now);
  } catch {
    return null;
  }
}

/** Reads a stored copy (checked like a file). */
export async function readSnapshot(id: string): Promise<Parsed> {
  const d = await rawDb();
  const text = await d.get('kv', `snap:${id}`);
  return typeof text === 'string' ? parseBackup(text) : { ok: false, reason: 'unreadable' };
}

export async function restoreSnapshot(id: string): Promise<RestoreReport | null> {
  const p = await readSnapshot(id);
  return p.ok ? restoreBackup(p.data) : null;
}

// ----- resetting one game for one child -----

/** Erases a child's levels, progress rows and rounds in one game. Stars and points already earned stay. A copy is taken first. */
export async function resetGameProgress(profileId: string, game: string): Promise<void> {
  await takeSnapshot('before-reset').catch(() => undefined);
  const d = await rawDb();
  const tx = d.transaction(['progress', 'rounds', 'kv'], 'readwrite');
  for (const store of ['progress', 'rounds'] as const) {
    let cursor = await tx.objectStore(store).index('byProfile').openCursor(profileId);
    while (cursor) {
      if ((cursor.value as { game?: unknown }).game === game) await cursor.delete();
      cursor = await cursor.continue();
    }
  }
  const key = `levels:${profileId}`;
  const levels = cleanKv(key, await tx.objectStore('kv').get(key));
  if (isObject(levels)) {
    const kept = Object.fromEntries(Object.entries(levels).filter(([k]) => !k.startsWith(`${game}:`)));
    await tx.objectStore('kv').put(kept, key);
  }
  await tx.done;
}
