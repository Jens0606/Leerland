// The parent's own voice: what is cut out of a recording, the file it is saved in, the store on the tablet,
// and that the build (scripts/voice_overrides.py) reads the very file that the app writes.
import 'fake-indexeddb/auto';
import { beforeEach, describe, expect, it } from 'vitest';
import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { deflateRawSync } from 'node:zlib';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { OWN_RATE, cleanVoice, findVoice, toWav, wavMs } from '../src/voice/own-audio';
import { crc32, makeZip, readZip } from '../src/voice/zip';
import { dropOwn, keepOwn, onOwnChange, ownClips, ownRows, ownVoice, ownZip, readOwnZip } from '../src/voice/own';
import { ownListJson, slug } from '../scripts/recording-list';
import { phrasesFor } from '../src/voice/phrases';
import { LETTERS } from '../src/content/letters';
import { tilesOf } from '../src/ui/record-voice';

const R = OWN_RATE;
/** Room noise with sounds in it: [from second, to second, loudness, kind]. */
function room(seconds: number, sounds: Array<[number, number, number, ('hum' | 'hiss')?]>, noise = 0.0008): Float32Array {
  let seed = 7;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x3fffffff - 1);
  const out = new Float32Array(Math.round(seconds * R)).map(() => rnd() * noise);
  for (const [a, b, loud, kind = 'hum'] of sounds) {
    for (let i = Math.round(a * R); i < Math.round(b * R); i++) out[i] += loud * (kind === 'hiss' ? rnd() : Math.sin((2 * Math.PI * 180 * i) / R));
  }
  return out;
}
const secs = (n: number) => n / R;

describe('cutting the voice out of a recording', () => {
  it('finds the sound, with a short edge around it', () => {
    const at = findVoice(room(3, [[1.2, 1.6, 0.2]]), R)!;
    expect(secs(at.from)).toBeGreaterThan(1.12);
    expect(secs(at.from)).toBeLessThan(1.2);
    expect(secs(at.to)).toBeGreaterThan(1.6);
    expect(secs(at.to)).toBeLessThan(1.7);
  });
  it('leaves out the tap of a finger before and after', () => {
    const at = findVoice(room(3, [[0.1, 0.12, 0.5], [1.2, 1.6, 0.2], [2.5, 2.52, 0.6]]), R)!;
    expect(secs(at.from)).toBeGreaterThan(1.1);
    expect(secs(at.to)).toBeLessThan(1.7);
  });
  it('keeps the soft "s" at the end of a word and the "t" after a silence', () => {
    const es = findVoice(room(3, [[1, 1.3, 0.3], [1.3, 1.6, 0.03, 'hiss']]), R)!;
    expect(secs(es.to)).toBeGreaterThan(1.6);
    const kat = findVoice(room(3, [[1, 1.2, 0.3], [1.29, 1.36, 0.08, 'hiss']]), R)!;
    expect(secs(kat.to)).toBeGreaterThan(1.36);
  });
  it('keeps a held sound whole, a hiss as well', () => {
    const at = findVoice(room(3, [[0.8, 2, 0.05, 'hiss']]), R)!;
    expect(secs(at.to - at.from)).toBeGreaterThan(1.2);
  });
  it('says so when there is only the room', () => {
    expect(findVoice(room(3, []), R)).toBeNull();
    expect(cleanVoice(room(3, [], 0.02), R)).toBeNull();
    expect(cleanVoice(new Float32Array(0), R)).toBeNull();
    expect(cleanVoice(new Float32Array(R), R)).toBeNull();
  });
  it('makes a soft and a loud recording equally loud, without clicks at the ends', () => {
    for (const loud of [0.02, 0.9]) {
      const c = cleanVoice(room(2, [[0.8, 1.3, loud]], loud / 200), R)!;
      const peak = c.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
      expect(peak).toBeGreaterThan(0.8);
      expect(peak).toBeLessThanOrEqual(0.9);
      expect(Math.abs(c[0])).toBeLessThan(0.02);
      expect(Math.abs(c[c.length - 1])).toBeLessThan(0.02);
    }
  });
  it('writes a WAV that says how long it is', () => {
    const wav = toWav(new Float32Array(R / 2).fill(0.5), R);
    expect(wavMs(wav)).toBe(500);
    expect(wavMs(new ArrayBuffer(10))).toBe(0);
    expect(wavMs(new TextEncoder().encode('x'.repeat(100)).buffer as ArrayBuffer)).toBe(0);
  });
});

describe('the zip', () => {
  const files = [{ name: 'a/één.txt', data: new TextEncoder().encode('hallo') }, { name: 'b.bin', data: new Uint8Array(1000).map((_, i) => i % 7) }];
  it('comes back as it went in, and only what is asked for', async () => {
    expect(crc32(new TextEncoder().encode('123456789'))).toBe(0xcbf43926);
    expect(await readZip(makeZip(files), () => true)).toEqual(files);
    expect((await readZip(makeZip(files), (n) => n === 'b.bin')).map((f) => f.name)).toEqual(['b.bin']);
  });
  it('notices damage and other files', async () => {
    const z = makeZip(files);
    z[30 + 11 + 2] ^= 1; // (a letter of the first file itself)
    await expect(readZip(z, () => true)).rejects.toThrow();
    await expect(readZip(new Uint8Array(100), () => true)).rejects.toThrow('not a zip');
    await expect(readZip(makeZip(files).slice(0, 500), () => true)).rejects.toThrow();
  });
  it('reads a file that another program packed again', async () => {
    const plain = files[1].data;
    const packed = new Uint8Array(deflateRawSync(plain));
    const z = makeZip([{ name: 'b.bin', data: packed }]);
    const v = new DataView(z.buffer);
    const c = 30 + 5 + packed.length; // the line of the file in the list at the end
    v.setUint16(c + 10, 8, true); v.setUint32(c + 16, crc32(plain), true); v.setUint32(c + 24, plain.length, true);
    expect((await readZip(z, () => true))[0].data).toEqual(plain);
  });
});

const clip = (ms: number, level = 0.5) => toWav(new Float32Array(Math.round((R * ms) / 1000)).fill(level), R);

describe('the recordings on the tablet', () => {
  beforeEach(async () => { for (const c of await ownClips()) await dropOwn(c.lang, c.file); });

  it('take the place of every clip that says the same, in their own language only', async () => {
    let told = 0;
    onOwnChange(() => told++);
    expect(await ownVoice('af')).toBeNull();
    await keepOwn('af', 'sound-a', clip(400));
    await keepOwn('af', 'oor', clip(300));
    const v = (await ownVoice('af'))!;
    const key = (await ownRows()).af.find((r) => r.file === 'sound-a')!.keys[0];
    expect(Object.keys(v.clips).sort()).toEqual([key, 'Oor', 'oor'].sort());
    expect(v.clips[key][2]).toBe(400);
    const [at, length] = v.clips.oor;
    expect(wavMs(v.data.slice(at, at + length))).toBe(300);
    expect(await ownVoice('en')).toBeNull();
    await dropOwn('af', 'sound-a');
    expect((await ownVoice('af'))!.clips[key]).toBeUndefined();
    expect(told).toBe(3);
  });

  it('go into one file and come back on another tablet; a newer one that is there stays', async () => {
    await keepOwn('af', 'sound-a', clip(400), 1000);
    await keepOwn('en', 'sound-b', clip(200), 1000);
    const zip = await ownZip();
    await dropOwn('af', 'sound-a');
    await keepOwn('en', 'sound-b', clip(250), 2000);
    expect(await readOwnZip(zip)).toEqual({ added: 1, kept: 1 });
    expect((await ownClips()).map((c) => [c.id, c.ms])).toEqual([['af/sound-a', 400], ['en/sound-b', 250]]);
  });

  it('refuses a file that is something else, and leaves out what does not belong', async () => {
    await expect(readOwnZip(makeZip([{ name: 'x.txt', data: new Uint8Array(3) }]))).rejects.toThrow();
    const note = { name: 'voice.json', data: new TextEncoder().encode('{"app":"leerland-voice","made":{}}') };
    const odd = makeZip([note, { name: 'af/../../x.wav', data: new Uint8Array(clip(100)) }, { name: 'af/not-in-the-list.wav', data: new Uint8Array(clip(100)) }, { name: 'af/sound-a.wav', data: new Uint8Array(50) }]);
    expect(await readOwnZip(odd)).toEqual({ added: 0, kept: 0 });
  });

  it('holds nothing about the family in the file', async () => {
    await keepOwn('af', 'sound-a', clip(100), 5);
    const inside = await readZip(await ownZip(), () => true);
    expect(inside.map((f) => f.name)).toEqual(['voice.json', 'af/sound-a.wav']);
    expect(JSON.parse(new TextDecoder().decode(inside[0].data))).toEqual({ app: 'leerland-voice', version: 1, made: { 'af/sound-a': 5 } });
  });
});

describe('the list of the recording screen', () => {
  it('is up to date (run npm run voice:recordings)', () => {
    expect(readFileSync('src/voice/own-list.json', 'utf8')).toBe(ownListJson());
  });
  it('has the name and the sound of every letter, and a clip for every line', async () => {
    const rows = await ownRows();
    for (const lang of ['af', 'en'] as const) {
      const known = new Set(phrasesFor(lang).map((p) => p.key));
      for (const r of rows[lang]) {
        expect(r.keys.length, r.file).toBeGreaterThan(0);
        for (const k of r.keys) expect(known.has(k), k).toBe(true);
        if (r.kind === 'sound' || r.kind === 'vowel') expect(r.like, r.file).toBeTruthy();
      }
      const covered = new Set(rows[lang].flatMap((r) => r.keys));
      for (const p of phrasesFor(lang)) if (p.id && /^(name|sound):/.test(p.id)) expect(covered.has(p.key), p.id).toBe(true);
      // a parent finds every letter, also one that shares its clip with another
      for (const kind of ['sound', 'name'] as const) {
        const seen = tilesOf(rows[lang], kind).flatMap((t) => t.label.toLowerCase().split(', '));
        expect([...seen].sort(), `${lang} ${kind}`).toEqual([...LETTERS].sort());
      }
    }
  });
});

describe('the build reads the file that the app saved', () => {
  const plan = (folder: string) => {
    const file = join(mkdtempSync(join(tmpdir(), 'p-')), 'phrases.json');
    writeFileSync(file, JSON.stringify({ af: phrasesFor('af'), en: phrasesFor('en') }));
    const run = spawnSync('python3', ['scripts/voice_overrides.py', 'plan', '--phrases', file, '--recordings', folder], { encoding: 'utf8', maxBuffer: 1 << 28 });
    expect(run.status, run.stderr).toBe(0);
    const out = JSON.parse(run.stdout) as Record<string, Array<{ key: string; source: string; file?: string; fingerprint: string[] }>>;
    return { out, warnings: run.stderr };
  };
  const recorded = (p: ReturnType<typeof plan>['out'], lang: string) => p[lang].filter((x) => x.source === 'recording');

  it('uses each recording for exactly the clips the app uses it for', async () => {
    for (const c of await ownClips()) await dropOwn(c.lang, c.file);
    const rows = await ownRows();
    for (const lang of ['af', 'en'] as const) for (const r of rows[lang]) await keepOwn(lang, r.file, clip(20 + r.file.length));
    const folder = mkdtempSync(join(tmpdir(), 'zip-'));
    writeFileSync(join(folder, 'leerland-voice.zip'), await ownZip());
    const { out, warnings } = plan(folder);
    expect(warnings).toBe('');
    for (const lang of ['af', 'en'] as const) {
      const want = new Map(rows[lang].flatMap((r) => r.keys.map((k) => [k, `${r.file}.wav`] as const)));
      expect(new Map(recorded(out, lang).map((p) => [p.key, p.file!.split('/').pop()!]))).toEqual(want);
    }
  });

  it('takes the newest of two files, a loose file before both, and goes on when a zip is something else', async () => {
    const wav = (n: number) => new Uint8Array(clip(n));
    const zip = (at: number, ms: number) => makeZip([
      { name: 'voice.json', data: new TextEncoder().encode(JSON.stringify({ app: 'leerland-voice', made: { 'af/sound-a': at, 'af/kat': at } })) },
      { name: 'af/sound-a.wav', data: wav(ms) }, { name: 'af/kat.wav', data: wav(ms) }, { name: 'af/../../../evil.wav', data: wav(ms) }]);
    const folder = mkdtempSync(join(tmpdir(), 'two-'));
    mkdirSync(join(folder, 'af'));
    writeFileSync(join(folder, 'a.zip'), zip(20, 200));
    writeFileSync(join(folder, 'b.zip'), zip(10, 100));
    const only = mkdtempSync(join(tmpdir(), 'one-'));
    copyFileSync(join(folder, 'a.zip'), join(only, 'a.zip'));
    const print = (f: string) => recorded(plan(f).out, 'af').map((p) => [p.key, p.fingerprint[1]]);
    expect(print(folder)).toEqual(print(only));
    writeFileSync(join(folder, 'af', 'kat.mp3'), 'LOOSE');
    writeFileSync(join(folder, 'c.zip'), 'this is not a zip');
    writeFileSync(join(folder, 'd.zip'), makeZip([{ name: 'photo.jpg', data: new Uint8Array(9) }]));
    const { out, warnings } = plan(folder);
    expect(recorded(out, 'af').find((p) => p.key === 'kat')!.file).toMatch(/kat\.mp3$/);
    expect(recorded(out, 'af')).toHaveLength(2);
    expect(warnings).toContain('c.zip is not used');
    expect(warnings).toContain('d.zip is not used');
  });
});

it('the file names are made in one way only', () => expect(slug('reën')).toBe('re-e-dots-n'));
