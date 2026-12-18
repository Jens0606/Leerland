# Where the time of a release goes (and what is cacheable)

Measured from the GitHub Actions runs of 2026-12-12 to 2026-12-16 (`gh api repos/Jens0606/Leerland/actions/runs/<id>/jobs`)
and from the log of run 49728602813. Seconds are per step.

## GitHub (per run)

| Step | `android-test.yml` (claude/**) | `android.yml` (main) | Cacheable? |
|---|---|---|---|
| checkout, node, java, SDK, `npm ci` | ~15 | ~15 | already cached (npm) |
| `npm test` (vitest) | 85-115 | 110-120 | no, but see "vitest" below |
| **Voice clips** | **1200-1330** | **1200-1700** | **yes: this was the waste** |
| web build for Android | 42-51 | 44-50 | partly (vite) |
| Gradle (APK / test APK) | 75-90 | 94-110 | Gradle cache would save ~30-40 s |
| emulator (13 tests) | 925-1025 | - | no (this is the real test) |
| publish the 1.3 GB APK | - | 46-58 | no |
| **Total** | **~40 min** | **~26-34 min** | |

(One run, 49074013348, had a voice step of 32 s: the cache had the exact pack. That is what every run without new
phrases should look like.)

### The voice step, in detail (run 49728602813, 20 minutes)

```
restore cache 1255 MB        11 s
pip install piper, lameenc    6 s
af: 8825 phrases  -> all 8825 clips made again    9 min 12 s
en: 9161 phrases  -> all 9161 clips made again   10 min 22 s
bible / deep packs: "kept" (their digest is unchanged)
save cache 1.3 GB             7 s
check-voice.mjs              <5 s
```

The cache was already there, but `make-voice.py` kept a language pack (`af`, `en`) **whole or not at all**: the digest of
the pack covers all phrases, so ONE new or changed phrase out of 8825 made all 8825 clips again (~16 clips/s on the
runner). Every release adds a few phrases, so every release paid ~20 minutes. The Bible/lesson packs are small
and are kept per pack, which already worked.

Secondary waste: the step saved a new 1.3 GB cache entry on EVERY run (key has the run id), even when nothing changed;
the repository's cache limit is 10 GB, so unchanged runs evicted useful entries (the signing key has its own key, but
eviction is least-recently-used and the voice copies push everything else out).

## The browser regression (local, 4 cores)

~80 runs (41 suites x 2 sizes). Measured dry run of the new runner (2 workers, container load average ~10 because other
jobs shared the 4 cores, so these are pessimistic): `check` 320-330 s per size, `world` 300 s, `marks` 70 s,
`thinking` 720-740 s; 8 runs in 23.9 min wall. The old shell loop (`/tmp/final-r9.sh`) ran one suite at a time
(5+ hours for everything). The work is CPU-bound (Chromium + SwiftShader), so the speed-up is roughly the number of
free cores; `scripts/regress.mjs` runs a worker pool with slowest-first ordering (durations are remembered in
`build/regress/durations.json`), a retry of known flaky checks and `--resume`, so a container restart costs at most
the suites that were running. Estimate for the full set with 4 workers on an otherwise idle box: ~1.5-2 hours
(not measured end to end).

Build for the regression (`npm run build:test`): `voice:list` ~10 s, stand-in voice ~1-2 min the first time and
**skipped** when the phrase list is unchanged (stamp file), copy-assets ~5 s, `vite build` ~2 min. ~4 min cold; with
the stand-in voice up to date and `--no-build` when `dist/` is current, 0.

## What is cacheable, summarised

| Thing | Cached now | Change in this branch |
|---|---|---|
| npm packages | yes (setup-node cache) | - |
| voice clips, per language pack | whole pack or nothing | **per clip** (fingerprints in `build/voice-meta`), cache saved only when something changed |
| voice models (Piper onnx, ~60 MB x2) | no, downloaded each run (~5 s) | left as is (small) |
| Gradle | no | not done: needs `gradle/actions/setup-gradle` (owner review), saves ~30 s |
| emulator AVD snapshot | no | not done: saves ~1-2 min of boot, risky on the free runner |
| vitest | n/a | `chess-bot.test.ts` split into 4 files (see below) |

## Not worth doing

- Not building the APK in `android-test.yml`: the emulator test needs the debug APK anyway.
- Skipping `npm test` on `main`: it is 2 minutes and is the last safety net after a merge.
- Smaller APK (1.3 GB): it is the voice (about 1 GB of MP3). A lower bitrate would speed up upload/publish and install,
  but changes the sound: a product decision, not a build one.

## Observations for the owner

- `deploy.yml` (GitHub Pages) failed on the last two runs with "Get Pages site failed ... Pages enabled?": Pages is not
  enabled in the repository settings (Settings > Pages > Source: GitHub Actions), or the earlier run raced. It also
  runs its own copy of the voice step and `npm test` in parallel with the APK build, so a main push uses two runners.
- A push to `main` repeats the voice step, `npm test` and the web build that `claude/release-N` just did. With the
  per-clip cache this repeat is ~1 minute instead of 20.

## vitest

`npx vitest run` (123 files, 1873 tests) was dominated by ONE file: `chess-bot.test.ts` took 194 s alone (the games
"level 8 beats level 7" 72 s, "7 beats 6" 44 s, ...), while all other files together are ~4 minutes of CPU spread over
the cores. Vitest runs files in parallel but a file serially, so that file set the wall time. The deterministic matches
were moved to `chess-bot-match-a/b/c.test.ts` (shared helpers in `chess-bot-helpers.ts`; the same tests, the same seeds, no
coverage lost: 1873 tests before and after). The longest file is now ~50 s. Measured wall time on this container
(shared with other jobs, load average 10+): 198 s before, 110 s after. On an idle 4-core runner expect ~70-90 s
(CI `npm test` was 85-120 s). `npm run test:fast` skips the chess-bot files entirely for quick loops.
