// Listening to a child read out loud, ON THE TABLET ONLY.
//
// In the Android app this talks to a small plugin (OnDeviceSpeechPlugin.java)
// that uses Android's on-device speech recogniser: the words are worked out on
// the tablet, with no internet, and nothing is recorded or kept.
//
// In the browser (the PWA) there is NO listening at all. The browser's
// SpeechRecognition usually sends the sound to a server, so it is never used,
// not even when it exists. The game then falls back to "read it, then tap
// 'I read it'". The automatic tests can put a fake recogniser at
// window.__leerland.fakeSpeech; see FakeSpeech.
import { registerPlugin } from '@capacitor/core';
import { hook } from '../hook';
import { isApp } from '../platform';

export type SpeechLang = 'en' | 'af';

export type Unavailable =
  /** the browser, or an app without the plugin */
  | 'no-plugin'
  /** Android older than 13: the recogniser cannot be made to stay on the tablet */
  | 'old-android'
  /** there is no recogniser that works on the tablet */
  | 'no-recogniser'
  /** the language pack for listening without internet is not installed */
  | 'no-pack'
  /** the parent said no to the microphone */
  | 'denied';

export interface Availability {
  ok: boolean;
  reason?: Unavailable;
  /** the microphone permission has not been asked yet: show the explanation first */
  needsPermission: boolean;
  /** the language tag the recogniser will use (en-ZA, en-GB ...) */
  tag?: string;
}

export interface SpeechEvent {
  type: 'partial' | 'final' | 'end' | 'error';
  /** what was heard so far (partial), or all of it (final) */
  text?: string;
  error?: string;
}

export type SpeechListener = (e: SpeechEvent) => void;

/** What a test puts at window.__leerland.fakeSpeech to stand in for the tablet's recogniser. */
export interface FakeSpeech {
  available?: boolean;
  /** 'prompt' makes the game show the explanation of the microphone first */
  permission?: 'granted' | 'prompt' | 'denied';
  start(lang: SpeechLang, emit: SpeechListener): void;
  stop?(): void;
}

interface PluginResult {
  available: boolean;
  reason?: Unavailable;
  permission: 'granted' | 'prompt' | 'prompt-with-rationale' | 'denied';
  tag?: string;
}

interface Handle {
  remove(): Promise<void>;
}

interface OnDeviceSpeechPlugin {
  isAvailable(o: { language: string }): Promise<PluginResult>;
  requestMicrophone(): Promise<{ granted: boolean }>;
  start(o: { language: string }): Promise<void>;
  stop(): Promise<void>;
  cancel(): Promise<void>;
  addListener(event: 'partial' | 'final' | 'end' | 'error', fn: (d: { text?: string; message?: string }) => void): Promise<Handle>;
}

const plugin = isApp ? registerPlugin<OnDeviceSpeechPlugin>('OnDeviceSpeech') : null;

const fake = (): FakeSpeech | undefined => hook().fakeSpeech as FakeSpeech | undefined;

/** Can the tablet listen in this language, without internet? */
export async function isAvailable(lang: SpeechLang): Promise<Availability> {
  const f = fake();
  if (f) {
    const permission = f.permission ?? 'granted';
    if (f.available === false) return { ok: false, reason: 'no-pack', needsPermission: false };
    if (permission === 'denied') return { ok: false, reason: 'denied', needsPermission: false };
    return { ok: true, needsPermission: permission !== 'granted', tag: lang === 'en' ? 'en-ZA' : 'af-ZA' };
  }
  if (!plugin) return { ok: false, reason: 'no-plugin', needsPermission: false };
  try {
    const r = await plugin.isAvailable({ language: lang });
    if (!r.available) return { ok: false, reason: r.reason ?? 'no-recogniser', needsPermission: false };
    if (r.permission === 'denied') return { ok: false, reason: 'denied', needsPermission: false };
    return { ok: true, needsPermission: r.permission !== 'granted', tag: r.tag };
  } catch {
    return { ok: false, reason: 'no-plugin', needsPermission: false };
  }
}

/** Asks for the microphone (Android shows its own question). */
export async function requestMicrophone(): Promise<boolean> {
  const f = fake();
  if (f) {
    f.permission = 'granted';
    return true;
  }
  if (!plugin) return false;
  try {
    return (await plugin.requestMicrophone()).granted;
  } catch {
    return false;
  }
}

let handles: Handle[] = [];
let active: SpeechListener | null = null;
let endTimer = 0;

function deliver(e: SpeechEvent): void {
  if (e.type === 'end' || e.type === 'error') clearTimeout(endTimer);
  active?.(e);
}

/** Starts listening. Partial and final transcripts, then 'end', arrive at the listener. */
export async function start(lang: SpeechLang, listener: SpeechListener, tag?: string): Promise<void> {
  await stop(true);
  active = listener;
  const f = fake();
  if (f) {
    f.start(lang, (e) => deliver(e));
    return;
  }
  if (!plugin) {
    listener({ type: 'error', error: 'no-plugin' });
    return;
  }
  handles = await Promise.all([
    plugin.addListener('partial', (d) => deliver({ type: 'partial', text: d.text ?? '' })),
    plugin.addListener('final', (d) => deliver({ type: 'final', text: d.text ?? '' })),
    plugin.addListener('end', () => deliver({ type: 'end' })),
    plugin.addListener('error', (d) => deliver({ type: 'error', error: d.message ?? 'error' })),
  ]);
  try {
    await plugin.start({ language: tag ?? (lang === 'en' ? 'en-ZA' : 'af-ZA') });
  } catch (e) {
    deliver({ type: 'error', error: String(e) });
  }
}

/** Stops listening. What was heard so far still arrives as a final transcript, then 'end'. */
export async function stop(quiet = false): Promise<void> {
  const f = fake();
  if (f) {
    f.stop?.();
    if (quiet) active = null;
    return;
  }
  if (!plugin) return;
  if (quiet) {
    active = null;
    await Promise.all(handles.map((h) => h.remove().catch(() => undefined)));
    handles = [];
    await plugin.cancel().catch(() => undefined);
    return;
  }
  // if the recogniser says nothing more, the listener is told it is over anyway
  endTimer = window.setTimeout(() => deliver({ type: 'end' }), 2500);
  await plugin.stop().catch(() => deliver({ type: 'end' }));
}

/** Stops for good: nothing more is delivered and the recogniser is let go. */
export async function release(): Promise<void> {
  await stop(true);
}
