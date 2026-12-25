// Plays the built-in voice. All clips of a language sit in one file
// (public/voice/<lang>.bin, made by scripts/make-voice.py) with an index
// that says where each clip is. A clip is asked for by the text it says.
import { audio } from '../audio';
import { duckMusic } from '../music';
import { BASE } from '../platform';
import type { Lang } from '../i18n';
import { clampSpeed, type VoiceSpeed } from './speed';
import { stretchChannels } from './stretch';
import { onOwnChange, ownVoice } from './own';

interface Pack {
  clips: Record<string, [offset: number, length: number, ms: number]>;
  data: ArrayBuffer;
  decoded: Map<string, AudioBuffer>;
  /** the same clips stretched to the voice speed in use (`speed|key`), so that the pitch stays natural */
  stretched: Map<string, AudioBuffer>;
}

const packs = new Map<Lang, Promise<Pack | null>>();
/**
 * Extra packs of clips that are loaded only while they are needed (the voice of one
 * Bible story is a file of its own: all of them together would be far too much to hold).
 */
const extras = new Map<string, Promise<Pack | null>>();
let enabled = true;
let currentLang: Lang = 'af';
let playing: AudioBufferSourceNode | null = null;
let turn = 0;
/** How fast the voice talks (1 is as recorded). Set from the active child's profile. */
let speed: VoiceSpeed = 1;
/** What the last clip that went to the loudspeaker was like (used by the automatic tests). */
export const lastPlayed: { speed: number; recordedMs: number; playedMs: number; recorded: AudioBuffer | null; buffer: AudioBuffer | null } = { speed: 1, recordedMs: 0, playedMs: 0, recorded: null, buffer: null };
/** How many things have been asked for, and how often the voice was told to be quiet. */
let asked = 0;
let stops = 0;

/** How much the two lists below remember. */
const LOG_LENGTH = 1000;
/** What was said last (newest at the end); used by the automatic tests. */
export const spokenLog: string[] = [];
/** every request to speak, as it was asked (the tests see what cut a sentence short) */
export const askedLog: string[] = [];
/** Clips that really went to the loudspeaker (newest at the end); used by the automatic tests. */
export const playedLog: string[] = [];
/** Clips that were asked for but do not exist. */
export const missingLog: string[] = [];

async function load(lang: Lang): Promise<Pack | null> {
  try {
    const [index, data] = await Promise.all([
      fetch(`${BASE}voice/${lang}.json`).then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status))))),
      fetch(`${BASE}voice/${lang}.bin`).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status))))),
    ]);
    return { clips: (index as { clips: Pack['clips'] }).clips, data, decoded: new Map(), stretched: new Map() };
  } catch (e) {
    console.warn(`Leerland: the ${lang} voice could not be loaded`, e);
    return null;
  }
}

async function loadExtra(name: string, lang: Lang): Promise<Pack | null> {
  try {
    const [index, data] = await Promise.all([
      fetch(`${BASE}voice/${name}/${lang}.json`).then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status))))),
      fetch(`${BASE}voice/${name}/${lang}.bin`).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(String(r.status))))),
    ]);
    return { clips: (index as { clips: Pack['clips'] }).clips, data, decoded: new Map(), stretched: new Map() };
  } catch (e) {
    console.warn(`Leerland: the ${lang} voice pack ${name} could not be loaded`, e);
    return null;
  }
}

/** Loads an extra pack of clips (says when it is ready; false when it could not be loaded). */
export function openVoicePack(name: string, lang: Lang = currentLang): Promise<boolean> {
  const id = `${lang}:${name}`;
  if (!extras.has(id)) extras.set(id, loadExtra(name, lang));
  return extras.get(id)!.then((p) => p !== null);
}

/** Lets go of an extra pack (a failed one is tried again next time). */
export function closeVoicePack(name: string): void {
  for (const id of [...extras.keys()]) if (id.endsWith(`:${name}`)) extras.delete(id);
}

/** The recordings the parent made in the app (src/voice/own.ts), as a pack like the others: they go before the built-in voice. */
const own = new Map<Lang, Promise<Pack | null>>();
onOwnChange(() => own.clear());
function ownPack(lang: Lang): Promise<Pack | null> {
  let p = own.get(lang);
  if (!p) own.set(lang, (p = ownVoice(lang).then((v) => v && { ...v, decoded: new Map(), stretched: new Map() }).catch(() => null)));
  return p;
}

/** The pack that holds a clip: the parent's own recordings, the main one of the language, or an extra one that is open. */
async function holder(lang: Lang, key: string, builtIn = false): Promise<Pack | null> {
  if (!builtIn) {
    const mine = await ownPack(lang);
    if (mine?.clips[key]) return mine;
  }
  const main = await (packs.get(lang) ?? (packs.set(lang, load(lang)), packs.get(lang)!));
  if (main?.clips[key]) return main;
  for (const [id, loading] of extras) {
    if (!id.startsWith(`${lang}:`)) continue;
    const p = await loading;
    if (p?.clips[key]) return p;
  }
  return main;
}

/** Starts loading a language's voice (does nothing if it is loaded already). */
export function loadVoice(lang: Lang): Promise<boolean> {
  if (!packs.has(lang)) packs.set(lang, load(lang));
  return packs.get(lang)!.then((p) => p !== null);
}

export function setVoiceLang(lang: Lang): void {
  currentLang = lang;
  // The voice is big: it is fetched once the first screen has been drawn, not in the middle of starting up
  // (anything that needs a clip sooner starts the load itself, see `holder`).
  if (packs.has(lang)) return;
  const start = () => void loadVoice(lang);
  const idle = (globalThis as unknown as { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
  if (idle) idle.call(globalThis, start, { timeout: 1500 });
  else setTimeout(start, 300);
}

/** Sets the voice speed (one of 0.5, 0.75, 1, 1.25, 1.5, 2; anything else is snapped to the nearest). */
export function setVoiceSpeed(s: number): void {
  speed = clampSpeed(s);
}

/** True while a clip is coming out of the loudspeaker. */
export const isSpeaking = (): boolean => playing !== null;

export function getVoiceSpeed(): VoiceSpeed {
  return speed;
}

export function setVoiceEnabled(on: boolean): void {
  enabled = on;
  if (!on) stopVoice();
}

/** True when the voice is switched on (a parent can switch it off). */
export const voiceEnabled = (): boolean => enabled;

/** How many clips really went to the loudspeaker so far (does not stop at the length of the log). */
let heard = 0;
export const heardCount = (): number => heard;

/** Changes whenever anything is asked of the voice or it is told to be quiet: whoever speaks can see if someone else broke in. */
export const voiceEpoch = (): number => asked + stops;

export function stopVoice(): void {
  stops++;
  cut();
}

function cut(): void {
  turn++;
  if (playing) {
    try { playing.stop(); } catch { /* already stopped */ }
    playing = null;
  }
}

/**
 * A clip in a language of its own, whatever language the app is in: the
 * English island says English words to a child who plays in Afrikaans.
 */
export function inLang(lang: Lang, key: string): string {
  return `@${lang}:${key}`;
}

/** Takes the language off the front of a clip that carries its own. */
export function clipLang(key: string, fallback: Lang): { key: string; lang: Lang } {
  const m = /^@(af|en):([\s\S]*)$/.exec(key);
  return m ? { key: m[2], lang: m[1] as Lang } : { key, lang: fallback };
}

/** True when the voice can say this text. */
export async function canSay(key: string, lang: Lang = currentLang): Promise<boolean> {
  const c = clipLang(key, lang);
  const pack = await holder(c.lang, c.key);
  return Boolean(pack?.clips[c.key]);
}

/** Clips being decoded right now, so that asking twice (the next clip is decoded while the one before it plays) decodes once. */
const decoding = new WeakMap<Pack, Map<string, Promise<AudioBuffer | null>>>();

function buffer(pack: Pack, key: string): Promise<AudioBuffer | null> {
  const cached = pack.decoded.get(key);
  if (cached) return Promise.resolve(cached);
  let pending = decoding.get(pack);
  if (!pending) decoding.set(pack, (pending = new Map()));
  const running = pending.get(key);
  if (running) return running;
  const made = decode(pack, key).finally(() => pending!.delete(key));
  pending.set(key, made);
  return made;
}

async function decode(pack: Pack, key: string): Promise<AudioBuffer | null> {
  const where = pack.clips[key];
  const ctx = audio();
  if (!where || !ctx) return null;
  try {
    const decoded = await ctx.decodeAudioData(pack.data.slice(where[0], where[0] + where[1]));
    pack.decoded.set(key, decoded);
    if (pack.decoded.size > 150) pack.decoded.delete(pack.decoded.keys().next().value as string);
    return decoded;
  } catch {
    return null;
  }
}

/** Decodes a clip ahead of time (while the one before it is playing) so that there is no pause for it later. */
async function warm(raw: string, usual: Lang): Promise<void> {
  const { key, lang } = clipLang(raw, usual);
  const pack = await holder(lang, key);
  if (pack?.clips[key]) await buffer(pack, key);
}

/** The clip as it is to be played at a speed: stretched without changing the pitch (cached; speed 1 is the clip itself). */
function atSpeed(ctx: AudioContext, pack: Pack, key: string, buf: AudioBuffer, s: number): AudioBuffer {
  if (s === 1) return buf;
  const id = `${s}|${key}`;
  const cached = pack.stretched.get(id);
  if (cached) return cached;
  const channels: Float32Array[] = [];
  for (let c = 0; c < buf.numberOfChannels; c++) channels.push(buf.getChannelData(c));
  const out = stretchChannels(channels, s, buf.sampleRate);
  const made = ctx.createBuffer(out.length, out[0].length, buf.sampleRate);
  out.forEach((data, c) => made.copyToChannel(data as Float32Array<ArrayBuffer>, c));
  pack.stretched.set(id, made);
  if (pack.stretched.size > 150) pack.stretched.delete(pack.stretched.keys().next().value as string);
  return made;
}

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

function play(ctx: AudioContext, buf: AudioBuffer, myTurn: number): Promise<void> {
  return new Promise((resolve) => {
    if (myTurn !== turn) return resolve();
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.connect(ctx.destination);
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      if (playing === src) playing = null;
      // the music comes forward again, unless the voice goes straight on
      setTimeout(() => {
        if (!playing) duckMusic(false);
      }, 450);
      resolve();
    };
    src.onended = finish;
    playing = src;
    duckMusic(true);
    src.start();
    // If the sound output is asleep, "ended" never comes: do not wait for ever.
    setTimeout(finish, buf.duration * 1000 + 400);
  });
}

export interface SayOptions {
  /** pause between two clips, in milliseconds */
  gap?: number;
  lang?: Lang;
  /** wait for what is being said to finish, instead of cutting it off */
  after?: boolean;
  /** say it at this voice speed instead of the child's own (for the sample in the parents' area) */
  speed?: number;
  /** the built-in voice, also when the parent recorded this clip (to compare the two) */
  builtIn?: boolean;
}

let lastSpeech: Promise<void> = Promise.resolve();

/**
 * Says one or more clips, one after the other. Anything still being said is
 * cut off: the newest request wins (unless `after` is set, which lets the
 * voice finish its sentence first). Resolves when it has been said (or was
 * cut off, or the voice is switched off).
 */
export function say(keys: string | string[], options: SayOptions = {}): Promise<void> {
  const before = lastSpeech;
  const request = ++asked;
  askedLog.push((Array.isArray(keys) ? keys : [keys]).join(' | ').slice(0, 80));
  if (askedLog.length > LOG_LENGTH) askedLog.shift();
  const stopsAt = stops;
  const mine = (async () => {
    if (options.after) {
      await before;
      // Something newer was asked for while waiting, or the voice was told
      // to be quiet: then this is not said any more.
      if (asked !== request || stops !== stopsAt) return;
    }
    await speak(keys, options);
  })();
  lastSpeech = mine;
  return mine;
}

async function speak(keys: string | string[], options: SayOptions): Promise<void> {
  cut();
  const myTurn = turn;
  const list = (Array.isArray(keys) ? keys : [keys]).filter(Boolean);
  if (!enabled || list.length === 0) return;
  const usual = options.lang ?? currentLang;
  for (let i = 0; i < list.length; i++) {
    if (myTurn !== turn) return;
    const { key, lang } = clipLang(list[i], usual);
    let pack = await holder(lang, key, options.builtIn);
    if (myTurn !== turn) return;
    spokenLog.push(`${lang}:${key}`);
    if (spokenLog.length > LOG_LENGTH) spokenLog.shift();
    const ctx = audio();
    let buf = pack ? await buffer(pack, key) : null;
    if (!buf && ctx && pack && pack === (await ownPack(lang))) {
      // a recording that cannot be played: the built-in voice says it
      pack = await holder(lang, key, true);
      buf = pack ? await buffer(pack, key) : null;
    }
    if (!buf || !ctx) {
      if (pack && !pack.clips[key]) {
        missingLog.push(`${lang}:${key}`);
        console.warn(`Leerland: no voice clip for "${key}" (${lang})`);
      }
      continue;
    }
    if (myTurn !== turn) return;
    if (ctx.state === 'suspended') {
      // Not unlocked by a touch yet: nothing can be heard, so do not hold things up.
      continue;
    }
    heard++;
    playedLog.push(`${lang}:${key}`);
    if (playedLog.length > LOG_LENGTH) playedLog.shift();
    const use = options.speed === undefined ? speed : clampSpeed(options.speed);
    const slowed = pack ? atSpeed(ctx, pack, key, buf, use) : buf;
    if (myTurn !== turn) return;
    lastPlayed.speed = use;
    lastPlayed.recordedMs = Math.round(buf.duration * 1000);
    lastPlayed.playedMs = Math.round(slowed.duration * 1000);
    lastPlayed.recorded = buf;
    lastPlayed.buffer = slowed;
    if (i < list.length - 1) void warm(list[i + 1], usual).catch(() => undefined);
    await play(ctx, slowed, myTurn);
    if (i < list.length - 1 && myTurn === turn) await wait(options.gap ?? 220);
  }
}

/** How long a clip lasts at the voice speed in use, in milliseconds (0 if unknown). */
export async function clipLength(key: string, lang: Lang = currentLang): Promise<number> {
  const c = clipLang(key, lang);
  const pack = await holder(c.lang, c.key);
  const ms = pack?.clips[c.key]?.[2] ?? 0;
  return Math.round(ms / speed);
}
