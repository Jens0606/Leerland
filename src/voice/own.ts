// The parent's own voice: recordings made in the app (src/ui/record-voice.ts). They live in a small database of their
// own on this tablet, take the place of the built-in clip at once, and can be saved to one file (voice-recordings/README.md).
import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import type { Lang } from '../i18n';
import type { OwnRow } from './own-types';
import { wavMs } from './own-audio';
import { makeZip, readZip } from './zip';

export interface OwnClip { id: string; lang: Lang; file: string; wav: ArrayBuffer; ms: number; at: number }
interface Schema extends DBSchema { clips: { key: string; value: OwnClip } }

let dbPromise: Promise<IDBPDatabase<Schema>> | null = null;
function db(): Promise<IDBPDatabase<Schema>> {
  dbPromise ??= openDB<Schema>('leerland-voice', 1, {
    upgrade(d) { d.createObjectStore('clips', { keyPath: 'id' }); },
    blocking() { void dbPromise?.then((d) => d.close()).catch(() => undefined); dbPromise = null; },
    terminated() { dbPromise = null; },
  });
  dbPromise.catch(() => { dbPromise = null; });
  return dbPromise;
}

let listLoaded: Promise<Record<Lang, OwnRow[]>> | null = null;
/** What can be recorded, per language. */
export const ownRows = (): Promise<Record<Lang, OwnRow[]>> => (listLoaded ??= import('./own-list.json').then((m) => m.default as Record<Lang, OwnRow[]>));

const changed = new Set<() => void>();
/** Tells the player that a recording was made or taken away. */
export const onOwnChange = (f: () => void): void => { changed.add(f); };
const tell = () => changed.forEach((f) => f());

export async function ownClips(lang?: Lang): Promise<OwnClip[]> {
  if (typeof indexedDB === 'undefined') return [];
  const all = await (await db()).getAll('clips');
  return lang ? all.filter((c) => c.lang === lang) : all;
}

export async function keepOwn(lang: Lang, file: string, wav: ArrayBuffer, at = Date.now()): Promise<OwnClip> {
  const clip: OwnClip = { id: `${lang}/${file}`, lang, file, wav, ms: wavMs(wav), at };
  await (await db()).put('clips', clip);
  tell();
  return clip;
}

export async function dropOwn(lang: Lang, file: string): Promise<void> {
  await (await db()).delete('clips', `${lang}/${file}`);
  tell();
}

/** The recordings of a language as one block of sound with an index, by the clips they take the place of. Null when there are none. */
export async function ownVoice(lang: Lang): Promise<{ clips: Record<string, [number, number, number]>; data: ArrayBuffer } | null> {
  const mine = await ownClips(lang);
  if (mine.length === 0) return null;
  const rows = new Map((await ownRows())[lang].map((r) => [r.file, r]));
  const clips: Record<string, [number, number, number]> = {};
  const data = new Uint8Array(mine.reduce((n, c) => n + c.wav.byteLength, 0));
  let at = 0;
  for (const c of mine) {
    data.set(new Uint8Array(c.wav), at);
    for (const key of rows.get(c.file)?.keys ?? []) clips[key] = [at, c.wav.byteLength, c.ms];
    at += c.wav.byteLength;
  }
  return { clips, data: data.buffer };
}

export const OWN_FILE = 'leerland-voice.zip';
const INSIDE = /^(af|en)\/([a-z0-9-]{1,40})\.wav$/;

/** All recordings in one file. (Nothing about the parent, the children or the tablet goes into it.) */
export async function ownZip(): Promise<Uint8Array> {
  const mine = (await ownClips()).sort((a, b) => (a.id < b.id ? -1 : 1));
  const made = Object.fromEntries(mine.map((c) => [c.id, c.at]));
  return makeZip([
    { name: 'voice.json', data: new TextEncoder().encode(JSON.stringify({ app: 'leerland-voice', version: 1, made })) },
    ...mine.map((c) => ({ name: `${c.id}.wav`, data: new Uint8Array(c.wav) })),
  ]);
}

/** Puts the recordings of a saved file on this tablet. A newer recording that is here already stays. */
export async function readOwnZip(zip: Uint8Array): Promise<{ added: number; kept: number }> {
  const files = await readZip(zip, (n) => n === 'voice.json' || INSIDE.test(n));
  const note = files.find((f) => f.name === 'voice.json');
  const info = note ? (JSON.parse(new TextDecoder().decode(note.data)) as { app?: string; made?: Record<string, number> }) : null;
  if (info?.app !== 'leerland-voice') throw new Error('not a voice file');
  const rows = await ownRows();
  const here = new Map((await ownClips()).map((c) => [c.id, c.at]));
  const good: OwnClip[] = [];
  let kept = 0;
  for (const f of files) {
    const m = INSIDE.exec(f.name);
    if (!m) continue;
    const lang = m[1] as Lang;
    const wav = f.data.slice().buffer as ArrayBuffer;
    const ms = wavMs(wav);
    if (!ms || !rows[lang].some((r) => r.file === m[2])) continue;
    const id = `${lang}/${m[2]}`;
    const at = Number(info.made?.[id]) || 0;
    if ((here.get(id) ?? -1) >= at) { kept++; continue; }
    good.push({ id, lang, file: m[2], wav, ms, at });
  }
  if (good.length) {
    const tx = (await db()).transaction('clips', 'readwrite');
    await Promise.all([...good.map((c) => tx.store.put(c)), tx.done]);
    tell();
  }
  return { added: good.length, kept };
}
