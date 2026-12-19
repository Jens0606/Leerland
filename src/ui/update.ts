// The Android app is installed from a file, so it cannot update itself. About
// twice a day it asks where its releases are published whether a newer
// version exists. The notice is shown in the parents' area only, so a child
// never taps a download link. Nothing about the children is sent: the request
// is a plain "which version is the newest?".
import { isApp } from '../platform';

export const REPO = 'Jens0606/Leerland';
export const APK_URL = `https://github.com/${REPO}/releases/latest/download/Leerland.apk`;
const LATEST = `https://api.github.com/repos/${REPO}/releases/latest`;
const KEY = 'leerland-update';
const CHECK_EVERY = 12 * 3600_000;

export interface Known {
  checkedAt: number;
  /** the newest version there is: the N of "1.0.N" */
  latest: number;
  /** what the release says is new (the start of its notes) */
  notes?: string;
}

/** "1.0.12 · 2026-12-05 · abc123" or "app-v1.0.12" → 12; null for a build without a number. */
export function versionNumber(text: string | null | undefined): number | null {
  const m = /(?:^|v)1\.0\.(\d+)/.exec(text ?? '');
  return m ? Number(m[1]) : null;
}

export function currentVersion(): number | null {
  return versionNumber(String(import.meta.env.VITE_BUILD ?? ''));
}

export function newerVersion(current: number | null, known: Known | null): number | null {
  return current !== null && known && known.latest > current ? known.latest : null;
}

export function loadKnown(): Known | null {
  try {
    const k = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Known | null;
    return k && typeof k.latest === 'number' && typeof k.checkedAt === 'number' ? k : null;
  } catch {
    return null;
  }
}

/** Asks for the newest version, at most twice a day. Never throws. */
export async function checkForUpdate(force = false): Promise<Known | null> {
  const known = loadKnown();
  if (!isApp || currentVersion() === null) return known;
  if (!force && known && Date.now() - known.checkedAt < CHECK_EVERY) return known;
  try {
    const res = await fetch(LATEST, { headers: { Accept: 'application/vnd.github+json' }, credentials: 'omit', cache: 'no-store' });
    if (!res.ok) return known;
    const body = (await res.json()) as { tag_name?: string; body?: string };
    const latest = versionNumber(body.tag_name);
    if (latest === null) return known;
    const notes = typeof body.body === 'string' ? body.body.replace(/\r/g, '').trim().slice(0, 700) : '';
    const next: Known = { checkedAt: Date.now(), latest, ...(notes ? { notes } : {}) };
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* asked again next time */ }
    return next;
  } catch {
    return known; // no internet: ask again another time
  }
}
