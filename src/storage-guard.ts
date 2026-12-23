// Damaged saves must never stop the app. Everything read back from the device
// passes through here first: a value of the wrong kind (half-written, edited,
// from some other version) is dropped or repaired, so the screens only ever
// see data of the shape they expect. The rest of the app stays simple.
import { AVATARS } from './i18n';
import { normChallenge, normCounts, normGrade } from './levels';
import type { Profile, Settings } from './db';

const DAMAGE_KEY = 'leerland-damage';
/** Set once a PIN has been saved: afterwards a store that reads back empty is lost data, not a fresh install. */
const SETUP_KEY = 'leerland-set-up';

export function markSetUp(): void {
  try { localStorage.setItem(SETUP_KEY, '1'); } catch { /* the note is a help only */ }
}
export function wasSetUp(): boolean {
  try { return localStorage.getItem(SETUP_KEY) === '1'; } catch { return false; }
}
export function clearSetUp(): void {
  try { localStorage.removeItem(SETUP_KEY); } catch { /* none */ }
}

const damaged = new Set<string>();

/** Notes that something stored was damaged and had to be left out or repaired (a parent is told, see the parents' area). */
export function noteDamage(what: string): void {
  damaged.add(what);
  try { localStorage.setItem(DAMAGE_KEY, JSON.stringify([...damaged].slice(-20))); } catch { /* the note is a help only */ }
}

/** What was found damaged (this time or an earlier time) and not yet looked at. */
export function damageList(): string[] {
  try {
    const old = JSON.parse(localStorage.getItem(DAMAGE_KEY) ?? '[]') as unknown;
    if (Array.isArray(old)) for (const x of old) if (typeof x === 'string') damaged.add(x);
  } catch { /* none */ }
  return [...damaged];
}

export function clearDamage(): void {
  damaged.clear();
  try { localStorage.removeItem(DAMAGE_KEY); } catch { /* none */ }
}

export const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const num = (v: unknown, fallback = 0): number => (typeof v === 'number' && Number.isFinite(v) ? v : fallback);
const count = (v: unknown): number => Math.max(0, num(v));

/** What kind of value each kind of key holds: a record, or a list. Keys not listed here are left alone (the zoo mends its own). */
const SHAPES: Array<[RegExp, 'object' | 'array']> = [
  [/^(levels|farm|farm2|time|chess|tasks|deep-lessons|pinTries):/, 'object'],
  [/^pinTries$/, 'object'],
  [/^stickerboard:/, 'array'],
];

/** The value as the app can use it: undefined (as if never saved) when it has the wrong shape. */
export function cleanKv(key: string, value: unknown): unknown {
  if (value === undefined) return undefined;
  const shape = SHAPES.find(([re]) => re.test(key))?.[1];
  if (!shape) return value;
  if (shape === 'object') {
    if (!isObject(value)) return undefined;
    if (key === 'pinTries') return { wrong: count(value.wrong), until: count(value.until) };
    if (key.startsWith('levels:')) {
      // each activity: a record or nothing
      return Object.fromEntries(Object.entries(value).filter(([, v]) => isObject(v)));
    }
    return value;
  }
  return Array.isArray(value) ? value.filter((x) => isObject(x)) : undefined;
}

/** True when a kv value is of the right kind (for the backup: damaged values are not copied). */
export const kvIsSound = (key: string, value: unknown): boolean => value === undefined || cleanKv(key, value) !== undefined;

function numberMap(v: unknown): Record<string, number> | undefined {
  if (!isObject(v)) return undefined;
  const out: Record<string, number> = {};
  for (const [k, x] of Object.entries(v)) if (typeof x === 'number' && Number.isFinite(x)) out[k] = x;
  return out;
}

/** A child as the app can use it, or null when the record is no child at all. */
export function sanitizeProfile(raw: unknown): Profile | null {
  if (!isObject(raw) || typeof raw.id !== 'string' || raw.id === '') return null;
  const p = { ...raw } as Record<string, unknown>;
  p.name = typeof raw.name === 'string' && raw.name.trim() ? raw.name.slice(0, 40) : '?';
  p.animal = (AVATARS as readonly string[]).includes(raw.animal as string) ? raw.animal : 'lion';
  p.colour = typeof raw.colour === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(raw.colour) ? raw.colour : '#ffd166';
  p.lang = raw.lang === 'en' ? 'en' : 'af';
  p.age = normGrade(raw.age);
  p.challenge = normChallenge(raw.challenge);
  p.stars = count(raw.stars);
  p.spent = count(raw.spent);
  p.createdAt = num(raw.createdAt, 0);
  if (raw.limit !== undefined) p.limit = count(raw.limit);
  if (raw.voiceSpeed !== undefined) {
    const s = num(raw.voiceSpeed, 0);
    if (s >= 0.5 && s <= 2) p.voiceSpeed = s;
    else delete p.voiceSpeed;
  }
  for (const k of ['pts', 'used'] as const) {
    const m = numberMap(raw[k]);
    if (m) p[k] = m;
    else delete p[k];
  }
  if (raw.threes !== undefined) {
    const m = numberMap(raw.threes);
    if (m) p.threes = normCounts(m);
    else delete p.threes;
  }
  if (raw.stickers !== undefined) {
    if (isObject(raw.stickers)) {
      const st: Record<string, unknown[]> = {};
      for (const [g, list] of Object.entries(raw.stickers)) if (Array.isArray(list)) st[g] = list.filter((x) => isObject(x));
      p.stickers = st;
    } else delete p.stickers;
  }
  if (raw.gender !== undefined && !['girl', 'boy', 'other'].includes(raw.gender as string)) delete p.gender;
  return p as unknown as Profile;
}

const LANGS = ['af', 'en'];

/** The settings as the app can use them: a field of the wrong kind falls back to the default. */
export function sanitizeSettings(raw: unknown, defaults: Settings): Settings {
  if (!isObject(raw)) return { ...defaults };
  const out: Settings = { ...defaults };
  if (typeof raw.lang === 'string' && LANGS.includes(raw.lang)) out.lang = raw.lang as Settings['lang'];
  for (const k of ['voice', 'sfx', 'timers', 'music'] as const) if (typeof raw[k] === 'boolean') out[k] = raw[k] as boolean;
  const s = num(raw.voiceSpeed, 0);
  if (s >= 0.5 && s <= 2) out.voiceSpeed = s;
  if (raw.readAnswers === 'always' || raw.readAnswers === 'young' || raw.readAnswers === 'off') out.readAnswers = raw.readAnswers;
  if (typeof raw.pinHash === 'string' && typeof raw.pinSalt === 'string' && raw.pinHash && raw.pinSalt) {
    out.pinHash = raw.pinHash;
    out.pinSalt = raw.pinSalt;
  }
  if (typeof raw.recoveryHash === 'string' && typeof raw.recoverySalt === 'string' && raw.recoveryHash && raw.recoverySalt) {
    out.recoveryHash = raw.recoveryHash;
    out.recoverySalt = raw.recoverySalt;
    if (typeof raw.recoveryShow === 'string' && raw.recoveryShow) out.recoveryShow = raw.recoveryShow;
  }
  return out;
}

/** A row of the progress table, or null. */
export function sanitizeProgress(raw: unknown): Record<string, unknown> | null {
  if (!isObject(raw) || typeof raw.key !== 'string' || typeof raw.profileId !== 'string' || typeof raw.game !== 'string' || typeof raw.item !== 'string') return null;
  return { ...raw, stars: Math.min(3, count(raw.stars)), plays: count(raw.plays), updatedAt: num(raw.updatedAt) };
}

/** A finished round of the report, or null. */
export function sanitizeRound(raw: unknown): Record<string, unknown> | null {
  if (!isObject(raw) || typeof raw.profileId !== 'string' || typeof raw.game !== 'string') return null;
  return { ...raw, item: typeof raw.item === 'string' ? raw.item : '', stars: count(raw.stars), total: count(raw.total), firstTry: count(raw.firstTry), duration: count(raw.duration), tier: count(raw.tier), at: num(raw.at), lang: raw.lang === 'en' ? 'en' : 'af', challenge: normChallenge(raw.challenge), age: normGrade(raw.age) };
}
