import { describe, expect, it } from 'vitest';
import { VOICE_SPEEDS, bandOf, clampSpeed, defaultSpeedForBand, isVoiceSpeed, speedFor } from '../src/voice/speed';
import { stretchChannel } from '../src/voice/stretch';
import { DEFAULT_SETTINGS } from '../src/db';

describe('voice speed setting', () => {
  it('has exactly the six speeds', () => {
    expect([...VOICE_SPEEDS]).toEqual([0.5, 0.75, 1, 1.25, 1.5, 2]);
  });
  it('clamps to the nearest of the six', () => {
    expect(clampSpeed(0.1)).toBe(0.5);
    expect(clampSpeed(0.9)).toBe(1);
    expect(clampSpeed(0.8)).toBe(0.75);
    expect(clampSpeed(1.4)).toBe(1.5);
    expect(clampSpeed(5)).toBe(2);
    expect(clampSpeed('1.25')).toBe(1.25);
    expect(clampSpeed(NaN)).toBe(1);
    expect(clampSpeed(undefined)).toBe(1);
    expect(isVoiceSpeed(0.75)).toBe(true);
    expect(isVoiceSpeed(0.9)).toBe(false);
  });
  it('defaults: grade 1 slower, everything else normal', () => {
    expect(defaultSpeedForBand('1')).toBe(0.75);
    for (const b of ['2-3', '4-5', '6-7', '6-8', '9-11']) expect(defaultSpeedForBand(b)).toBe(1);
  });
  it('a child uses their own speed, else the band default; nobody active uses the global one', () => {
    expect(speedFor({ age: '9-11' as never })).toBe(1);
    expect(speedFor({ age: '3-5' as never })).toBe(0.75);
    expect(speedFor({ age: '9-11' as never, voiceSpeed: 0.5 })).toBe(0.5);
    expect(speedFor({ age: '3-5' as never, voiceSpeed: 2 })).toBe(2);
    expect(speedFor({ age: '3-5' as never, voiceSpeed: 0.9 })).toBe(1);
    expect(speedFor(null)).toBe(1);
    expect(speedFor(null, 1.5)).toBe(1.5);
    expect(speedFor(null, 1.4)).toBe(1.5);
    expect(bandOf({ age: '6-8' as never })).toBe('6-8');
  });
  it('is stored as plain numbers (survives a save and load as JSON)', () => {
    const p = JSON.parse(JSON.stringify({ age: '6-8', voiceSpeed: 0.75 }));
    expect(speedFor(p)).toBe(0.75);
    expect(DEFAULT_SETTINGS.voiceSpeed).toBeUndefined();
  });
});

describe('pitch-preserving time stretch', () => {
  const rate = 24000;
  const tone = (hz: number, seconds: number) => Float32Array.from({ length: rate * seconds }, (_, i) => Math.sin((2 * Math.PI * hz * i) / rate));
  /** rising zero crossings per second, in the middle of the signal (a measure of pitch) */
  const hzOf = (x: Float32Array) => {
    const a = Math.floor(x.length * 0.25), b = Math.floor(x.length * 0.75);
    let n = 0;
    for (let i = a + 1; i < b; i++) if (x[i - 1] < 0 && x[i] >= 0) n++;
    return n / ((b - a) / rate);
  };
  for (const s of VOICE_SPEEDS) {
    it(`speed ${s}: length scales by 1/${s}, pitch stays at 220 Hz`, () => {
      const out = stretchChannel(tone(220, 2), s, rate);
      expect(Math.abs(out.length - (rate * 2) / s)).toBeLessThan(rate * 0.01);
      expect(Math.abs(hzOf(out) - 220)).toBeLessThan(8);
      expect(Math.max(...out.slice(1000, 3000).map(Math.abs))).toBeGreaterThan(0.8);
    });
  }
});
