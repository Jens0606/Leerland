#!/usr/bin/env node
// Release check: runs ALL browser suites (tests/browser/*.cjs) at both sizes, in parallel.
//
//   npm run regress                      build with the stand-in voice, then everything, N = cores workers
//   npm run regress -- --resume          go on where an interrupted run stopped (container restart)
//   npm run regress -- --only zoo,farm --sizes 360x740 --workers 2
//   npm run regress -- --no-build        the build in dist/ is current
//
// Options: --only a,b (names, `zoo*` globs ok)  --skip a,b  --sizes 1280x800,360x740  --workers N
//          --timeout SECONDS (per suite, default 1500)  --resume  --rerun-failed (run the failed/timed-out ones again after a fix, keep the passes)
//          --no-build  --results FILE  --list  --retries N (default 1, only for known flaky checks)
//
// Results are written to build/regress/results.json after EVERY suite, logs to build/regress/logs/.
// Exit code 0 = no real failures ("flaky, passed on retry" is not a failure but is listed).
import { spawn, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { createServer } from 'node:net';
import { cpus } from 'node:os';
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, writeFileSync, createWriteStream } from 'node:fs';
import { join } from 'node:path';
import http from 'node:http';

// ---------------------------------------------------------------- the suites

// The release set (the order only matters for balance: slow ones first).
export const SUITES = [
  'zoo', 'zoo-b2b', 'zoo-b5', 'farm', 'deep', 'zoo-b1', 'zoo-b3', 'zoo-b4', 'zoo-b6a', 'zoo-b6b', 'zoo-habitat', 'zoo-ra', 'zoo-lion',
  'zoo3d-flicker', 'zoo3d-game', 'mine', 'bible', 'know', 'chess', 'cursive', 'levels', 'levelmap', 'tutor', 'draw', 'english',
  'older', 'parents', 'duel', 'tales', 'wordsearch', 'daily', 'check', 'ptest', 'marks', 'world', 'thinking', 'puzzle',
  'maths-extras', 'readaloud', 'readopts', 'vspeed', 'areas', 'own-voice',
  'zoo-needs', 'zoo-turn', 'zoo-ux', 'zoo-b7a', 'zoo-b7b', 'farm-needs', 'farm-care', 'farm-polish', 'robust',
];
// Files in tests/browser that are tools or helpers, not part of the release set (so a NEW suite is noticed).
const NOT_SUITES = new Set([
  'lib', 'kit', 'farm-fixture', 'walk', 'shot-farm', 'zoo-play', 'zoo-art-sheet', 'zoo-mesh-pic', 'zoo3d', 'zoo3d-pic', 'zoo3d-sheet',
]);
export const SIZES = ['1280x800', '360x740'];

// Checks that failed now and then in the past, for reasons of timing and not of the app. A suite that fails with
// one of these lines is run once more; if the second run passes it is reported as "flaky", not as a failure.
// (A failure that does not match any of these is real and is NOT retried.)
export const FLAKY = [
  { suite: 'zoo', size: '360x740', re: /logo colour|STOPPED.*(animal|zoo-animal)/i, why: 'logo-colour probe / animal-card tap at 360' },
  { suite: 'zoo', re: /arctic theme tints|tints the paths/i, why: 'arctic tint probe' },
  { suite: 'zoo', re: /tapping an egg|Easter hides eggs/i, why: 'egg tap' },
  { suite: 'zoo', re: /bonus day/i, why: 'bonus-day check' },
  { suite: 'zoo-habitat', size: '360x740', re: /STOPPED.*(imeout|waiting|build)/i, why: 'habitat build wait at 360' },
];

// ---------------------------------------------------------------- arguments

const argv = process.argv.slice(2);
const flag = (n) => argv.includes(`--${n}`);
const opt = (n, d) => { const i = argv.indexOf(`--${n}`); return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : d; };
const list = (v) => (v ? v.split(',').map((s) => s.trim()).filter(Boolean) : []);
const globRe = (g) => new RegExp(`^${g.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')}$`);

if (flag('help') || flag('h')) {
  console.log(readFileSync(new URL(import.meta.url), 'utf8').split('\n').slice(1, 14).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
  process.exit(0);
}

const WORKERS = Math.max(1, Number(opt('workers', cpus().length)) || 1);
const TIMEOUT = Number(opt('timeout', 1500));
const RETRIES = Number(opt('retries', 1));
const RESULTS = opt('results', 'build/regress/results.json');
const LOGS = join(RESULTS, '..', 'logs');
const only = list(opt('only', '')).map(globRe);
const skip = list(opt('skip', '')).map(globRe);
const sizes = list(opt('sizes', SIZES.join(','))).map((s) => (s === '360' ? '360x740' : s === '1280' ? '1280x800' : s));
for (const s of sizes) if (!/^\d+x\d+$/.test(s)) { console.error(`bad size "${s}" (use 1280x800)`); process.exit(2); }

const onDisk = readdirSync('tests/browser').filter((f) => f.endsWith('.cjs')).map((f) => f.slice(0, -4));
const unknownFiles = onDisk.filter((f) => !SUITES.includes(f) && !NOT_SUITES.has(f));
const missing = SUITES.filter((s) => !onDisk.includes(s));
if (missing.length) { console.error(`SUITES lists files that do not exist: ${missing.join(', ')}`); process.exit(2); }
const chosen = SUITES.filter((s) => (!only.length || only.some((r) => r.test(s))) && !skip.some((r) => r.test(s)));
if (only.length && !chosen.length) { console.error(`--only matched nothing. Suites: ${SUITES.join(' ')}`); process.exit(2); }
if (flag('list')) { console.log(chosen.join('\n')); process.exit(0); }
if (unknownFiles.length) console.log(`note: tests/browser has files that are not in the release set (add them to scripts/regress.mjs SUITES or NOT_SUITES): ${unknownFiles.join(', ')}`);

// ---------------------------------------------------------------- state (resumable)

const sh = (cmd, args) => spawnSync(cmd, args, { encoding: 'utf8' }).stdout ?? '';
const codeStamp = createHash('sha1').update(sh('git', ['rev-parse', 'HEAD'])).update(sh('git', ['diff', 'HEAD', '--', 'src', 'tests', 'public', 'index.html', 'vite.config.ts'])).digest('hex').slice(0, 12);

let state = { stamp: codeStamp, started: new Date().toISOString(), results: {} };
if ((flag('resume') || flag('rerun-failed')) && existsSync(RESULTS)) {
  const old = JSON.parse(readFileSync(RESULTS, 'utf8'));
  if (old.stamp === codeStamp || flag('rerun-failed')) { state = { ...old, stamp: codeStamp }; console.log(`resuming: ${Object.keys(old.results).length} results kept from ${old.started}${old.stamp === codeStamp ? '' : ' (the code changed since: only the failed ones run again; finish with a full run)'}`); }
  else console.log(`the code changed since ${old.started} (${old.stamp} -> ${codeStamp}): the old results are not used, starting again`);
}
mkdirSync(LOGS, { recursive: true });
function save() {
  const tmp = `${RESULTS}.tmp`;
  writeFileSync(tmp, JSON.stringify(state, null, 1));
  renameSync(tmp, RESULTS);
}
const keyOf = (suite, size) => `${suite}@${size}`;

// ---------------------------------------------------------------- build

if (!flag('no-build')) {
  console.log('building (stand-in voice + vite build) ...');
  const t0 = Date.now();
  const b = spawnSync('npm', ['run', '-s', 'build:test'], { stdio: 'inherit' });
  if (b.status !== 0) { console.error('the build failed'); process.exit(2); }
  console.log(`built in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
} else if (!existsSync('dist/index.html')) { console.error('dist/ is missing: run without --no-build'); process.exit(2); }

// ---------------------------------------------------------------- jobs

// Slowest first (seen in earlier runs of this file, else the order of SUITES) keeps the workers evenly busy.
const jobs = [];
for (const suite of chosen) for (const size of sizes) {
  const done = state.results[keyOf(suite, size)];
  if (done && !(flag('rerun-failed') && (done.status === 'fail' || done.status === 'timeout'))) continue;
  jobs.push({ suite, size });
}
const prevSeconds = (() => { try { return JSON.parse(readFileSync(join(RESULTS, '..', 'durations.json'), 'utf8')); } catch { return {}; } })();
jobs.sort((a, b) => (prevSeconds[keyOf(b.suite, b.size)] ?? 0) - (prevSeconds[keyOf(a.suite, a.size)] ?? 0));
if (!jobs.length) console.log('nothing left to run');

const freePort = () => new Promise((res, rej) => { const s = createServer(); s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => res(p)); }); s.on('error', rej); });
const ping = (url) => new Promise((res) => { http.get(url, (r) => { r.resume(); res(r.statusCode === 200); }).on('error', () => res(false)); });
const children = new Set();
function killAll() { for (const c of children) { try { process.kill(-c.pid, 'SIGKILL'); } catch { /* gone */ } } }
process.on('SIGINT', () => { killAll(); console.log('\ninterrupted: run again with --resume'); process.exit(130); });
process.on('SIGTERM', () => { killAll(); process.exit(143); });
process.on('exit', killAll);

async function startPreview() {
  const port = await freePort();
  const p = spawn('node_modules/.bin/vite', ['preview', '--port', String(port), '--strictPort', '--host', '127.0.0.1'], { detached: true, stdio: 'ignore' });
  children.add(p);
  const url = `http://127.0.0.1:${port}/Leerland/`;
  for (let i = 0; i < 60; i++) { if (await ping(url)) return url; await new Promise((r) => setTimeout(r, 500)); }
  throw new Error(`the preview server on port ${port} did not start`);
}

function runOnce(job, url, attempt) {
  return new Promise((resolve) => {
    const [w, h] = job.size.split('x');
    const t0 = Date.now();
    const log = createWriteStream(join(LOGS, `${job.suite}-${job.size}${attempt ? `-retry${attempt}` : ''}.log`));
    const shots = join(RESULTS, '..', 'shots', `${job.suite}-${job.size}`);
    const child = spawn('node', [`tests/browser/${job.suite}.cjs`, w, h], { detached: true, env: { ...process.env, LEERLAND_URL: url, SHOTS: shots }, stdio: ['ignore', 'pipe', 'pipe'] });
    children.add(child);
    let out = '';
    const take = (d) => { out += d; log.write(d); };
    child.stdout.on('data', take); child.stderr.on('data', take);
    let timedOut = false;
    const timer = setTimeout(() => { timedOut = true; try { process.kill(-child.pid, 'SIGKILL'); } catch { /* gone */ } }, TIMEOUT * 1000);
    child.on('close', (code) => {
      clearTimeout(timer); children.delete(child); log.end();
      const lines = out.split('\n').filter((l) => /NOT OK|STOPPED|Error|FAIL/.test(l)).slice(0, 12);
      resolve({ code: timedOut ? -1 : code, timedOut, seconds: Math.round((Date.now() - t0) / 100) / 10, lines, tail: out.trim().split('\n').slice(-3) });
    });
  });
}

const flakyMatch = (job, attemptResult) => FLAKY.find((f) => f.suite === job.suite && (!f.size || f.size === job.size) && attemptResult.lines.some((l) => f.re.test(l)));

async function worker(n) {
  let url;
  try { url = await startPreview(); } catch (e) { console.error(e.message); return; }
  while (jobs.length) {
    const job = jobs.shift();
    const attempts = [];
    let r = await runOnce(job, url, 0);
    attempts.push(r);
    let flaky = null;
    for (let i = 1; i <= RETRIES && r.code !== 0 && !r.timedOut; i++) {
      const f = flakyMatch(job, r);
      if (!f) break;
      flaky = f;
      console.log(`  [w${n}] ${job.suite} ${job.size}: failed on a known flaky check (${f.why}), running it once more`);
      r = await runOnce(job, url, i);
      attempts.push(r);
    }
    const status = r.code === 0 ? (attempts.length > 1 ? 'flaky' : 'pass') : r.timedOut ? 'timeout' : 'fail';
    state.results[keyOf(job.suite, job.size)] = {
      suite: job.suite, size: job.size, status, seconds: attempts.reduce((a, x) => a + x.seconds, 0), attempts: attempts.map((a) => ({ code: a.code, seconds: a.seconds, timedOut: a.timedOut })),
      flakyCheck: flaky ? flaky.why : undefined, failLines: r.code === 0 ? attempts[0].lines : r.lines, tail: r.tail,
    };
    save();
    const left = jobs.length;
    console.log(`[w${n}] ${status.toUpperCase().padEnd(7)} ${job.suite} ${job.size} ${state.results[keyOf(job.suite, job.size)].seconds}s  (${left} waiting)`);
  }
}

const t0 = Date.now();
if (jobs.length) {
  console.log(`running ${jobs.length} suite runs with ${Math.min(WORKERS, jobs.length)} workers (timeout ${TIMEOUT}s each)`);
  await Promise.all(Array.from({ length: Math.min(WORKERS, jobs.length) }, (_, i) => worker(i + 1)));
}
killAll();

// ---------------------------------------------------------------- summary

const rows = Object.values(state.results).filter((r) => chosen.includes(r.suite) && sizes.includes(r.size))
  .sort((a, b) => a.suite.localeCompare(b.suite) || a.size.localeCompare(b.size));
const word = { pass: 'pass', flaky: 'FLAKY (passed on retry)', fail: 'FAIL', timeout: 'TIMEOUT' };
console.log(`\n${'suite'.padEnd(16)} ${'size'.padEnd(9)} ${'result'.padEnd(24)} seconds`);
for (const r of rows) console.log(`${r.suite.padEnd(16)} ${r.size.padEnd(9)} ${word[r.status].padEnd(24)} ${r.seconds}`);
const count = (s) => rows.filter((r) => r.status === s).length;
const real = rows.filter((r) => r.status === 'fail' || r.status === 'timeout');
const notRun = chosen.flatMap((s) => sizes.filter((z) => !state.results[keyOf(s, z)]).map((z) => `${s}@${z}`));
console.log(`\n${rows.length} runs: ${count('pass')} passed, ${count('flaky')} flaky-then-passed, ${real.length} REAL failures${notRun.length ? `, ${notRun.length} not run` : ''}; wall time ${((Date.now() - t0) / 60000).toFixed(1)} min`);
for (const r of rows.filter((x) => x.status === 'flaky')) console.log(`  flaky: ${r.suite} ${r.size} (${r.flakyCheck})`);
for (const r of real) {
  console.log(`\n--- ${r.status.toUpperCase()}: ${r.suite} ${r.size}  (log: ${join(LOGS, `${r.suite}-${r.size}.log`)})`);
  for (const l of r.failLines.length ? r.failLines : r.tail) console.log(`    ${l}`);
}
if (notRun.length) console.log(`\nnot run: ${notRun.join(' ')}`);

// remember the durations to order the next run (slowest first)
try {
  const dpath = join(RESULTS, '..', 'durations.json');
  const d = (() => { try { return JSON.parse(readFileSync(dpath, 'utf8')); } catch { return {}; } })();
  for (const r of rows) if (r.status === 'pass' || r.status === 'flaky') d[keyOf(r.suite, r.size)] = r.attempts[r.attempts.length - 1].seconds;
  writeFileSync(dpath, JSON.stringify(d));
} catch { /* not important */ }
process.exit(real.length || notRun.length ? 1 : 0);
