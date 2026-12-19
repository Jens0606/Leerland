// scripts/make-voice.py makes only the clips that are new or changed (clip-by-clip reuse, scripts/voice_reuse.py).
// Tested with a fake Piper: no model, no download.
import { expect, it } from 'vitest';
import { spawnSync } from 'node:child_process';

const python = (args: string[]) => spawnSync('python3', args, { encoding: 'utf8', maxBuffer: 1 << 26 });
const hasNumpy = python(['-c', 'import numpy']).status === 0;

it.skipIf(!hasNumpy)('make-voice.py reuses unchanged clips and speaks only new phrases', () => {
  const run = python(['scripts/test_voice_reuse.py']);
  expect(run.stderr).toContain('OK');
  expect(run.status).toBe(0);
});
