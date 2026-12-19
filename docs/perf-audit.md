# Performance audit (branch claude/perf)

All numbers: Chromium (Playwright) on the build machine, stand-in voice (the real af/en packs are about 100 MB each instead of 30 MB),
production build. "4x" = CDP CPU throttling 4x (a modest tablet); "1.6 Mbps" = CDP network throttling. Tools: `scripts/bundle-report.mjs`,
`tests/browser/perf-startup.cjs`, `perf-leak.cjs`, `perf-runtime.cjs`, `perf-prof2.cjs`, `perf-smoke.cjs`, `scripts/art-hash.ts`.

## Measured (before -> after)

| What | Before | After |
|---|---|---|
| Entry script (what every start parses) | 3,818 kB (1,274 kB gzip) | 923 kB (316 kB gzip) |
| Script bytes on a cold load | 1,246 kB | 309 kB |
| Cold start, 4x CPU + 1.6 Mbps, until the first screen is usable | 7.0-7.7 s | 2.1-2.6 s |
| Warm start (service worker), 4x CPU | 0.5 s (2.1 s while the cache is still filling) | 0.27-0.39 s |
| JS heap after start | 14 MB | 10 MB |
| Colour picker, first open of the drawing island, 4x | one 14.7 s task | 6.7 s task; now run in advance while the child looks at the island |
| Colouring: 6 fills, long-task time, 4x | 1,041 ms | 199 ms |
| Colouring: 4 brush strokes, long tasks, 4x | 174 tasks, 14.6 s | 60 tasks, 3.9 s |
| Colouring: 3 undos, 4x | 568 ms | 124 ms |
| Sticker book (all games filled), 4x | 1.9 s of long tasks (worst 1.6 s) | 0.16 s (worst 83 ms), `content-visibility: auto` on the pages |
| Leaks over 200 screen visits (all games) | none: heap +0.3 MB after the first round, nodes +-0, window/document listeners +-0 | unchanged (guarded by perf-smoke) |

## What is in the entry script now

The screens of the parents' area, progress, report card, tasks, stickers, journey, daily, together and time-up, the farm, the mine,
the zoo, the Bible (1.6 MB of story text), the Bible/zoo/tales/duel game code, the offline tasks (170 kB), the drawing island and
the chess game are all loaded the first time they are opened (route-level `import()`; `src/main.ts`, `src/games/index.ts`).
Still in the entry (923 kB): the question games and their content tables (`content/know` 325 kB, thinking/puzzle/cursive/trace/english
games about 230 kB), `i18n.ts` with the zoo/mine texts (110 kB) and the core screens.

Things that pulled heavy code into the entry, now cut: `voice/phrases.ts` (imported only for the constant `MAX_SPOKEN_NUMBER`, but it
carries every clip list incl. the Bible: now `voice/limits.ts`), `testmode.ts` (farm/zoo tool code: split into `testmode-core.ts`
and the tools), the farm/zoo store calls in `games/common.ts`, `games/duel`, `ui/map.ts`, `ui/reportcard.ts`.
`tests/perf-split.test.ts` keeps the two duplicated zoo-quiz constants (needed to register the game without loading the zoo) in step.

## Findings by area

1. Startup. After the split the remaining cost is mostly V8 parsing the 923 kB; JS execution is about 60 ms at 4x.
   The main voice is fetched (30-100 MB per language) into one ArrayBuffer at start: now deferred to idle time (still loaded on demand).
2. Service worker. Precache 1,176 entries, 24.5 MB: JS 13.6 MB (the 150 lesson-unit chunks are about 11 MB), zoo GLB 5.9 MB, pictures
   4 MB. Voice is not precached; the main voice, Bible and lesson packs are runtime CacheFirst (one request per pack, no request
   storms; clips are slices of a pack). Update flow (autoUpdate, revisioned files) only refetches what changed.
   The install downloads 24.5 MB in the background on first web visit (slow links): not changed (offline guarantee).
3. Memory. No leaks: 200 visits of every game; heap flat after caches fill; DOM nodes, listeners, intervals, rAF all flat.
   Resident: both main voice files stay in memory whole (100 MB each at real size) once a language is used.
4. Runtime. Slowest places at 4x were the colour picker (thumbnail SVGs for the whole tab drawn at once), the brush (every
   coalesced pointer event redrew the whole 2048x2048 layer), a fill/undo (re-rendered all 4 million pixels) and the first load of the
   drawing code (101 detailed pictures are computed when the code loads, about 3.5 s of work at 1x in Node, 2.4 s of it geometry). Chess, word search and quiz
   screens have no long tasks at 4x.
5. Audio. Clips decode lazily (`decodeAudioData` 2-60 ms at 4x each), cached (150 per pack, stretched copies cached too). A sentence of
   several clips decoded the next clip only after the first ended: now decoded while the first plays. Speech cut-off is by turn counter,
   no overlap found.
6. Storage. Idle map: 1 write/20 s; farm 5 writes/30 s (3.9 kB); zoo 3 writes/30 s (2.4 kB); a quiz writes nothing until the round ends;
   play clock saves every 15 s of play. A profile is under 1 kB. No problem found.
7. Battery. Quiz/drill timers use rAF/intervals that are cleared on leaving; the music scheduler (110 ms interval) only does work while
   the audio context runs, which is suspended when hidden; the play clock counts nothing while hidden; zoo and farm already stop on
   `document.hidden`. No change needed.

## Not done (ranked)

1. Stream the main voice instead of loading 100 MB per language into memory (range requests or per-pack slices); needs testing on a
   real tablet and in the APK's local server.
2. Build the detailed colouring pictures at build time (JSON, about 5.4 MB, parse in about 10 ms) or per theme on demand; removes the 2-3 s first open
   of the drawing island (now hidden by warming it while the island shows).
3. Lazy `content/know` (325 kB) and other question-game content: needs async `make` or a preload in every caller (daily, tests).
4. Stop precaching the lesson-unit chunks (11 MB) and the zoo GLB (5.9 MB) on first visit (runtime cache instead): changes offline behaviour.
5. Brush preview could draw only new segments (it redraws the dirty box once per frame now).
