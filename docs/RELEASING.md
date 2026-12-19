# Releasing Leerland (for the assistant, in a fresh session)

The owner is not technical: he asks for "the update" and expects a link. Do the steps in order, say what you are doing
in plain words, and never push to `main` until the regression and the tablet test of the release branch are green.
Never push workflow changes (`.github/**`) without the owner reviewing them. Never touch the signing key steps.

## 0. Set up (once per session)

```
git fetch origin
git worktree add /tmp/wt-release -b claude/release-N origin/main    # N = the next number (git branch -a | grep release)
cd /tmp/wt-release && ln -s /path/to/a/checkout/node_modules node_modules   # or: npm ci (2 min)
```

Work in a worktree, not in the main checkout. Commit often: the container restarts now and then and loses
uncommitted work.

## 1. Merge the work

Merge each finished branch (`claude/art-1`, `claude/fixes`, ...) into `claude/release-N`:

```
git merge --no-ff claude/<branch>
```

Resolve conflicts by looking at both sides (never "take theirs" blindly in `src/`). Then:

```
npx tsc --noEmit          # must print nothing
npx vitest run            # all pass (about 2 minutes; `npm run test:fast` skips the chess-bot files (~2.5 min of CPU))
```

Commit the merge. If a merge brought in a missing import or a type error, fix it in its own small commit.

## 2. The browser regression

```
npm run regress                       # builds with the stand-in voice, runs every suite at 1280x800 and 360x740
```

- About N-fold faster than the old shell loops (N = cores). Runs 1-2 hours on 4 cores, not 5+.
- If the container restarts or the command is killed: `npm run regress -- --resume` carries on where it stopped
  (results are in `build/regress/results.json`; they are only reused when the code is unchanged).
- Quick subsets: `npm run regress -- --only zoo,farm --sizes 360x740`, `npm run regress:quick`.
- Read the summary table. `FLAKY (passed on retry)` is acceptable and was caused by timing (the runner lists which
  check). `FAIL` / `TIMEOUT` is real: read `build/regress/logs/<suite>-<size>.log`, fix the app (or the test only if the
  test is wrong), commit, then `npm run regress -- --rerun-failed` (runs only the failed/timed-out suites again, keeps the passes of
  before the fix; it rebuilds first). After the last fix of a release do one clean `npm run regress` if the fix touched shared code.
- Long jobs: start with `run_in_background`, poll `build/regress/results.json`; do not sleep in the foreground.

## 3. Push the release branch and wait for the tablet test

```
git push origin claude/release-N
gh run list --branch claude/release-N --limit 3
gh run watch <id>     # or poll: gh run view <id> --json status,conclusion
```

This runs `android-test.yml`: unit tests, the voice step, then the app on an Android emulator (13 tests). Normal
duration: ~40 min with new phrases, ~20 min when the voice is unchanged. Success needs the line `OK (13 tests)`.
If the voice step fails with "The voice is not finished", it ran out of its time budget: run it again (it carries on,
what was made is kept). If the emulator test fails, read the log (`gh run view <id> --log-failed`), fix, push again.

## 4. Push main

Only when step 3 is green:

```
git checkout main && git merge --ff-only claude/release-N     # (in the main checkout / another worktree)
git push origin main
```

This starts `android.yml` (signed APK, published as release `app-v1.0.<run>`) and `deploy.yml` (website).

## 5. Verify the release

```
gh run list --branch main --limit 3
gh release view --json tagName,assets --jq '[.tagName,(.assets[]|[.name,.size])]'
cat android/signing-fingerprint.txt
```

- The run log of "Check the signing certificate" prints `The certificate matches the released app.` If it prints an
  error, the APK was NOT published (a different key would not update the installed app). Stop and tell the owner.
  Never edit `android/signing-fingerprint.txt` by hand to make it pass.
- The release body shows `Signing certificate (SHA-256)`; it must equal the line in `android/signing-fingerprint.txt`
  (`8c70eab8...81f6f7` at the time of writing).
- APK size: about 1.3 GB (1,339,380,851 bytes for app-v1.0.20). A jump of more than ~10 % (up or down) means a
  content or voice problem: do not announce it, investigate.
- After the push the bot commits "Record the app signing certificate" only the very first time.

Give the owner the always-current link:
`https://github.com/Jens0606/Leerland/releases/latest/download/Leerland.apk`

## When something goes wrong

| Symptom | What to do |
|---|---|
| container restarted during the regression | `npm run regress -- --resume` |
| a suite times out | look at its log; one retry with `--only <suite> --timeout 3000`; if it hangs at the same screen it is real |
| voice step slow again (20 min) | the cache was lost/evicted or `PIPELINE` in `scripts/voice_overrides.py` was bumped on purpose; run once, the next runs are fast |
| missing clip error in `check-voice.mjs` | a phrase has no clip: run the action again; if it persists it is a phrase the voice cannot say (`make-voice.py` prints why) |
| signing certificate mismatch | stop, tell the owner; the key is in the Actions cache + `android/signing-key.enc` |
| bad release published | the previous release stays in the Releases list; the owner can install it from there. Do not delete releases without asking |
