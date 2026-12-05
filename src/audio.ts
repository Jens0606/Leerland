// One shared sound output for the voice and the sound effects. Browsers only
// allow sound after the first touch, so the first tap anywhere unlocks it.

let ctx: AudioContext | null = null;

export function audio(): AudioContext | null {
  if (ctx) return ctx;
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  try {
    ctx = new Ctor({ latencyHint: 'interactive' });
  } catch {
    ctx = null;
  }
  return ctx;
}

/** Call from a touch handler. */
export function unlockAudio(): void {
  const c = audio();
  if (c && c.state === 'suspended') void c.resume().catch(() => undefined);
}

/** Switches the sound output off (the app is put away). The next touch, or coming back, switches it on again. */
export function quietAudio(): Promise<void> {
  if (!ctx || ctx.state !== 'running') return Promise.resolve();
  return ctx.suspend().catch(() => undefined);
}

export function installAudioUnlock(): void {
  const once = () => unlockAudio();
  window.addEventListener('pointerdown', once, { capture: true, passive: true });
  window.addEventListener('keydown', once, { capture: true, passive: true });
  // Coming back to the app after the tablet slept.
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') unlockAudio();
  });
}
