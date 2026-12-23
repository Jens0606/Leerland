// Everything the app remembers, kept on the device only (IndexedDB):
// the children's profiles, their stars and progress, and the settings.
import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import type { Avatar, Lang } from './i18n';
import { CHALLENGES, isLegacyAge, levelsOpen, normChallenge, normCounts, normGameLevels, normGrade, passLevel, type Challenge, type GameLevels, type GradeBand } from './levels';
import { award, awardMilestone, type Award, type Collection, type Gender } from './content/stickers';
import { credit, payout, REPEAT_WINDOW_MS, type Payout, type Pts } from './wallet';
import { cleanKv, noteDamage, sanitizeProfile, sanitizeProgress, sanitizeRound, sanitizeSettings, markSetUp } from './storage-guard';

export interface Profile {
  id: string;
  /** first name; never leaves the device */
  name: string;
  animal: Avatar;
  colour: string;
  lang: Lang;
  /** the grade band chosen last time ('1', '2-3', '4-5' or '6-7'; saves from before the grades hold an age band, read by `normGrade`) */
  age: GradeBand;
  /** how fast the voice talks to this child (0.5 to 2); missing means the default of their band */
  voiceSpeed?: number;
  challenge: Challenge;
  /** stars earned in total (the coins for the animal park) */
  stars: number;
  /** stars already spent */
  spent: number;
  createdAt: number;
  /** minutes of play a day that a parent allows; none or 0 means no limit */
  limit?: number;
  /** points earned and used, by kind (plant, animal, building, decoration) */
  pts?: Pts;
  used?: Pts;
  /** rounds with three stars at each level (they unlock the next level) */
  threes?: Partial<Record<Challenge, number>>;
  /** used to pick sticker themes: girl, boy or other */
  gender?: Gender;
  /** the stickers won, by game */
  stickers?: Collection;
  /** the parent's test profile: left out of reports and totals, and it has the test tools */
  test?: boolean;
  /** test profile only: every level, setting and course unit is open */
  unlockAll?: boolean;
}

export interface Settings {
  lang: Lang;
  voice: boolean;
  sfx: boolean;
  /** allow the clock at the challenge level */
  timers: boolean;
  /** soft background music on the map and the farm */
  music: boolean;
  /** the voice speed when no child is active (0.5 to 2); missing means 1 */
  voiceSpeed?: number;
  /** read the options of a question aloud: always, for Grades 1–3 only (the default), or never (src/ui/readopts.ts) */
  readAnswers?: 'always' | 'young' | 'off';
  pinHash?: string;
  pinSalt?: string;
  /** the recovery code for a forgotten PIN: only a hash is kept; `recoveryShow` holds the code until the parent has written it down */
  recoveryHash?: string;
  recoverySalt?: string;
  recoveryShow?: string;
}

export const DEFAULT_SETTINGS: Settings = { lang: 'af', voice: true, sfx: true, timers: true, music: true };

/** What is remembered about one game (or one letter of a game) for one child. */
export interface Progress {
  key: string;
  profileId: string;
  game: string;
  /** a letter or number for the writing games, otherwise the grade band (older saves: the age band) */
  item: string;
  /** best stars so far, 0 to 3 */
  stars: number;
  plays: number;
  /** the step of difficulty for the next round */
  tier?: number;
  /** best score against the clock */
  best?: number;
  updatedAt: number;
}

/** One finished round, kept for the parents' progress view. */
export interface RoundRecord {
  id?: number;
  profileId: string;
  game: string;
  item: string;
  /** the grade band (older rounds hold an age band: they are read as the grade band, see `listRounds`) */
  age: GradeBand;
  challenge: Challenge;
  lang: Lang;
  tier: number;
  total: number;
  firstTry: number;
  stars: number;
  score?: number;
  /** the level of the map that was played (rounds from before the report card do not have it) */
  level?: number;
  /** milliseconds the round took */
  duration: number;
  at: number;
  /** played by the parent's test profile: never counted in reports */
  test?: boolean;
}

interface Schema extends DBSchema {
  kv: { key: string; value: unknown };
  profiles: { key: string; value: Profile };
  progress: { key: string; value: Progress; indexes: { byProfile: string } };
  rounds: { key: number; value: RoundRecord; indexes: { byProfile: string } };
}

let dbPromise: Promise<IDBPDatabase<Schema>> | null = null;

function db(): Promise<IDBPDatabase<Schema>> {
  dbPromise ??= openDB<Schema>('leerland', 1, {
    upgrade(d) {
      d.createObjectStore('kv');
      d.createObjectStore('profiles', { keyPath: 'id' });
      d.createObjectStore('progress', { keyPath: 'key' }).createIndex('byProfile', 'profileId');
      d.createObjectStore('rounds', { keyPath: 'id', autoIncrement: true }).createIndex('byProfile', 'profileId');
    },
    // Another tab or a newer version wants to change the database: let go of it. And if the browser closes
    // the connection by itself (storage cleaned up, low memory), the next call opens it again.
    blocking() {
      void dbPromise?.then((d) => d.close()).catch(() => undefined);
      dbPromise = null;
    },
    terminated() {
      dbPromise = null;
    },
  });
  // A database that could not be opened is tried again next time, not remembered as broken.
  dbPromise.catch(() => { dbPromise = null; });
  return dbPromise;
}

/** For tests: forget the open database so the next call opens a fresh one. */
/** The open database, for the backup (src/backup.ts). */
export const rawDb = db;

export function resetDbForTests(): void {
  dbPromise = null;
}

// ----- settings -----

export async function getSettings(): Promise<Settings> {
  return sanitizeSettings(await (await db()).get('kv', 'settings'), DEFAULT_SETTINGS);
}

export async function saveSettings(patch: Partial<Settings>): Promise<Settings> {
  const next = { ...(await getSettings()), ...patch };
  await (await db()).put('kv', next, 'settings');
  if (next.pinHash) markSetUp();
  return next;
}

export async function getValue<T>(key: string): Promise<T | undefined> {
  const raw = await (await db()).get('kv', key);
  const clean = cleanKv(key, raw);
  if (raw !== undefined && clean === undefined) noteDamage(key);
  return clean as T | undefined;
}

export async function setValue(key: string, value: unknown): Promise<void> {
  await (await db()).put('kv', value, key);
}

// ----- profiles -----

/**
 * Older saves had five settings. 'veryhard' and 'extreme' are read as 'hard': the profile's setting,
 * its three-star counts (the furthest counts) and the "at" of the stickers of the level maps.
 * Saves from before the grades hold an age band: '3-5' is Grade 1, '6-8' Grades 2-3, '9-11' Grades 4-5.
 */
export function normProfile(p: Profile): Profile {
  const stored = p as { challenge?: unknown };
  const legacy = stored.challenge === 'veryhard' || stored.challenge === 'extreme' || Object.keys(p.threes ?? {}).some((k) => k === 'veryhard' || k === 'extreme');
  const stickers = p.stickers;
  const oldAt = stickers && Object.values(stickers).some((l) => l.some((x) => /^(veryhard|extreme):/.test(x.at ?? '')));
  const oldAge = isLegacyAge(p.age) || normGrade(p.age) !== p.age;
  if (!legacy && !oldAt && !oldAge && stored.challenge && ['gentle', 'normal', 'hard'].includes(stored.challenge as string)) return p;
  const out: Profile = { ...p, challenge: normChallenge(stored.challenge), age: normGrade(p.age) };
  if (p.threes) out.threes = normCounts(p.threes);
  if (stickers && oldAt) {
    const fixed: Collection = {};
    for (const [game, list] of Object.entries(stickers)) {
      const taken = new Set(list.map((x) => x.at).filter(Boolean));
      fixed[game] = list.map((x) => {
        const m = /^(?:veryhard|extreme):(\d+)$/.exec(x.at ?? '');
        if (!m) return x;
        const at = `hard:${m[1]}`;
        if (taken.has(at)) {
          const { at: _gone, ...rest } = x;
          return rest;
        }
        taken.add(at);
        return { ...x, at };
      });
    }
    out.stickers = fixed;
  }
  return out;
}

export async function listProfiles(): Promise<Profile[]> {
  const all = await (await db()).getAll('profiles');
  // a record that is no child at all is left out; the others are repaired where a field is damaged
  const good = all.map(sanitizeProfile).filter((p): p is Profile => p !== null);
  if (good.length < all.length) noteDamage('profiles');
  return good.map(normProfile).sort((a, b) => a.createdAt - b.createdAt);
}

export async function getProfile(id: string): Promise<Profile | undefined> {
  const p = sanitizeProfile(await (await db()).get('profiles', id));
  return p ? normProfile(p) : undefined;
}

export async function saveProfile(p: Profile): Promise<void> {
  await (await db()).put('profiles', p);
}

/** Removes a child and everything remembered about them. */
export async function deleteProfile(id: string): Promise<void> {
  const d = await db();
  const tx = d.transaction(['profiles', 'progress', 'rounds', 'kv'], 'readwrite');
  await tx.objectStore('profiles').delete(id);
  // everything else kept for the child (farm, zoo, time played, levels, lessons, stickers on the board ...): every key that ends with the id
  for (const k of await tx.objectStore('kv').getAllKeys()) {
    if (typeof k === 'string' && (k.endsWith(`:${id}`) || k.endsWith(`:${id}:bak`))) await tx.objectStore('kv').delete(k);
  }
  for (const store of ['progress', 'rounds'] as const) {
    let cursor = await tx.objectStore(store).index('byProfile').openCursor(id);
    while (cursor) {
      await cursor.delete();
      cursor = await cursor.continue();
    }
  }
  await tx.done;
}

export function newProfileId(): string {
  return `p${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

// ----- the levels of each activity -----

const levelsKey = (profileId: string) => `levels:${profileId}`;
const levelsOf = (game: string, age: GradeBand) => `${game}:${age}`;

/** The levels of every activity as stored. Keys of older saves end in an age band ("maths:6-8"): they are read as the grade band ("maths:2-3"), the furthest level of the two counting. */
export function normLevelStore(all: Record<string, GameLevels> | undefined): Record<string, GameLevels> {
  const out: Record<string, GameLevels> = {};
  for (const [k, v] of Object.entries(all ?? {})) {
    const i = k.lastIndexOf(':');
    const suffix = k.slice(i + 1);
    const key = isLegacyAge(suffix) ? `${k.slice(0, i)}:${normGrade(suffix)}` : k;
    out[key] = key in out ? mergeLevels(out[key], v, !isLegacyAge(suffix)) : v;
  }
  return out;
}

/** Two records of the same activity: the furthest level of each setting counts; `second` also decides the setting last played when `preferSecond`. */
function mergeLevels(a: GameLevels, b: GameLevels, preferSecond: boolean): GameLevels {
  const x = normGameLevels(a);
  const y = normGameLevels(b);
  const reached = { ...x.reached };
  for (const [c, n] of Object.entries(y.reached)) reached[c as Challenge] = Math.max(reached[c as Challenge] ?? 0, n as number);
  return { setting: preferSecond ? y.setting : x.setting, reached };
}

async function readLevels(profileId: string): Promise<Record<string, GameLevels>> {
  return normLevelStore(cleanKv(levelsKey(profileId), await (await db()).get('kv', levelsKey(profileId))) as Record<string, GameLevels> | undefined);
}

export async function getGameLevels(profileId: string, game: string, age: GradeBand): Promise<GameLevels> {
  return normGameLevels((await readLevels(profileId))[levelsOf(game, age)]);
}

/** The level and setting of every activity of a child at one grade band (for the map of journeys). */
export async function listGameLevels(profileId: string, age: GradeBand): Promise<Record<string, GameLevels>> {
  const all = await readLevels(profileId);
  const out: Record<string, GameLevels> = {};
  for (const [k, v] of Object.entries(all)) if (k.endsWith(`:${age}`)) out[k.slice(0, -(age.length + 1))] = normGameLevels(v);
  return out;
}

/** The levels of every activity of a child at every grade band, by "<game>:<band>" (for the report card). */
export async function listAllGameLevels(profileId: string): Promise<Record<string, GameLevels>> {
  return readLevels(profileId);
}

/** Remembers the setting last used in an activity. */
export async function chooseSetting(profileId: string, game: string, age: GradeBand, setting: Challenge): Promise<void> {
  const d = await db();
  const all = normLevelStore(cleanKv(levelsKey(profileId), await d.get('kv', levelsKey(profileId))) as Record<string, GameLevels> | undefined);
  const key = levelsOf(game, age);
  all[key] = { ...normGameLevels(all[key]), setting };
  await d.put('kv', all, levelsKey(profileId));
}

// ----- progress -----

const progressKey = (profileId: string, game: string, item: string) => `${profileId}|${game}|${item}`;

/** The old age band that a grade band's progress was kept under before the grades (Grade 1 was '3-5'). */
const OLD_ITEM: Partial<Record<string, string>> = { '1': '3-5', '2-3': '6-8', '4-5': '9-11' };

export async function getProgress(profileId: string, game: string, item: string): Promise<Progress | undefined> {
  const d = await db();
  const now = (sanitizeProgress(await d.get('progress', progressKey(profileId, game, item))) ?? undefined) as Progress | undefined;
  const oldRaw = OLD_ITEM[item] ? await d.get('progress', progressKey(profileId, game, OLD_ITEM[item]!)) : undefined;
  const old = (sanitizeProgress(oldRaw) ?? undefined) as Progress | undefined;
  if (!old) return now;
  return now ? mergeProgress(now, old) : { ...old, item };
}

function mergeProgress(a: Progress, b: Progress): Progress {
  return { ...a, stars: Math.max(a.stars, b.stars), plays: a.plays + b.plays, best: a.best === undefined ? b.best : b.best === undefined ? a.best : Math.max(a.best, b.best), updatedAt: Math.max(a.updatedAt, b.updatedAt) };
}

/** What is remembered about the games of a child. Rows kept under an age band ("item" '6-8') are read as the grade band ('2-3'). */
export async function listProgress(profileId: string, game?: string): Promise<Progress[]> {
  const all = (await (await db()).getAllFromIndex('progress', 'byProfile', profileId)).map(sanitizeProgress).filter((r): r is Record<string, unknown> => r !== null) as unknown as Progress[];
  const rows = new Map<string, Progress>();
  for (const p of all) {
    const row = isLegacyAge(p.item) ? { ...p, item: normGrade(p.item) } : p;
    const key = `${row.game}|${row.item}`;
    const had = rows.get(key);
    rows.set(key, had ? mergeProgress(had, row) : row);
  }
  const out = [...rows.values()];
  return game ? out.filter((p) => p.game === game) : out;
}

export interface RoundOutcome {
  profileId: string;
  game: string;
  item: string;
  stars: number;
  tier?: number;
  score?: number;
  /** the island of the game: decides the kind of points */
  island?: string;
  /** extra points for finding more than was asked (a word search) */
  extra?: number;
  /** the level of the map that was played (then the setting is the challenge of the record) */
  level?: number;
  record: Omit<RoundRecord, 'id' | 'profileId' | 'game' | 'item' | 'stars' | 'score' | 'at'>;
}

export interface RoundSaved {
  /** the child's stars in total after this round */
  totalStars: number;
  /** true when the score beat the best one so far */
  newBest: boolean;
  best?: number;
  /** water the round brought to the child's farm */
  water?: number;
  /** dollars the round brought to the child's zoo */
  dollars?: number;
  /** what the round paid */
  paid?: Payout;
  /** a level that opened with this round */
  unlocked?: Challenge;
  /** the sticker this round won (three stars only) */
  sticker?: Award;
  /** the child's profile as it is now (points, stickers) */
  profile?: Profile;
  /** the level passed for the first time, and the level to play next */
  passed?: { level: number; next: number; firstTime: boolean };
}

/** Stores a finished round: the stars are added to the child's total and the progress is updated. */
export async function saveRound(o: RoundOutcome): Promise<RoundSaved> {
  const d = await db();
  const tx = d.transaction(['profiles', 'progress', 'rounds', 'kv'], 'readwrite');
  const now = Date.now();
  const key = progressKey(o.profileId, o.game, o.item);
  const old = (sanitizeProgress(await tx.objectStore('progress').get(key)) ?? undefined) as Progress | undefined;
  const newBest = o.score !== undefined && o.score > 0 && (old?.best === undefined || o.score > old.best);
  const best = o.score === undefined ? old?.best : Math.max(old?.best ?? 0, o.score);
  await tx.objectStore('progress').put({
    key,
    profileId: o.profileId,
    game: o.game,
    item: o.item,
    stars: Math.max(old?.stars ?? 0, o.stars),
    plays: (old?.plays ?? 0) + 1,
    tier: o.tier ?? old?.tier,
    best,
    updatedAt: now,
  });
  // the same game again and again pays less
  const before = await tx.objectStore('rounds').index('byProfile').getAll(o.profileId);
  const recent = before.filter((r) => r.game === o.game && now - r.at < REPEAT_WINDOW_MS).length;
  const storedProfile = await tx.objectStore('profiles').get(o.profileId);
  const cleanProfile = sanitizeProfile(storedProfile);
  const profile = cleanProfile ? normProfile(cleanProfile) : undefined;
  await tx.objectStore('rounds').add({ ...o.record, profileId: o.profileId, game: o.game, item: o.item, stars: o.stars, score: o.score, ...(o.level !== undefined ? { level: o.level } : {}), at: now, ...(profile?.test ? { test: true } : {}) });
  let totalStars = o.stars;
  let paid: Payout | undefined;
  let unlocked: Challenge | undefined;
  let sticker: Award | undefined;
  let passed: RoundSaved['passed'];
  if (profile) {
    paid = payout(o.stars, o.record.challenge, o.island ?? '', recent, o.extra ?? 0);
    credit(profile, paid);
    if (o.level !== undefined) {
      // the map of levels: a level is passed with enough stars, a sticker comes at every tenth level
      const store = tx.objectStore('kv');
      const all = normLevelStore(cleanKv(levelsKey(o.profileId), await store.get(levelsKey(o.profileId))) as Record<string, GameLevels> | undefined);
      const key = levelsOf(o.game, normGrade(o.record.age));
      const result = passLevel(all[key] ? normGameLevels(all[key]) : undefined, normChallenge(o.record.challenge), o.level, o.stars);
      all[key] = result.levels;
      await store.put(all, levelsKey(o.profileId));
      unlocked = result.opened;
      passed = { level: o.level, next: result.levels.reached[o.record.challenge] ?? 1, firstTime: result.firstTime };
      if (result.milestone) {
        profile.stickers ??= {};
        sticker = awardMilestone(profile.stickers, o.game, o.record.challenge, result.milestone, o.record.age, profile.gender) ?? undefined;
      }
    } else if (o.stars === 3) {
      const open = levelsOpen(profile.threes, profile.challenge);
      profile.threes = { ...profile.threes, [o.record.challenge]: (profile.threes?.[o.record.challenge] ?? 0) + 1 };
      if (levelsOpen(profile.threes, profile.challenge) > open) unlocked = CHALLENGES[open];
      profile.stickers ??= {};
      sticker = award(profile.stickers, o.game, o.record.challenge, o.record.age, profile.gender) ?? undefined;
    }
    totalStars = profile.stars;
    await tx.objectStore('profiles').put(profile);
  }
  await tx.done;
  return { totalStars, newBest, best, paid, unlocked, sticker, passed, profile: profile ?? undefined };
}

export async function listRounds(profileId: string): Promise<RoundRecord[]> {
  const all = (await (await db()).getAllFromIndex('rounds', 'byProfile', profileId)).map(sanitizeRound).filter((r): r is Record<string, unknown> => r !== null) as unknown as RoundRecord[];
  return all.map((r) => {
    const fine = r.challenge === 'gentle' || r.challenge === 'normal' || r.challenge === 'hard';
    const age = normGrade(r.age);
    return fine && age === r.age ? r : { ...r, challenge: normChallenge(r.challenge), age };
  });
}
