# Screen QA: findings, ranked

How it was measured: a Playwright sweep (`/tmp` script, not part of the repo) opened every main screen, every island, one screen of **every game (about 80)**, and, in the zoo and the farm, the screen after tapping each button, in **Afrikaans and English** at **360x740, 800x1100 and 1280x800** (about 160 screens per language and size). On each screen it looked for: horizontal overflow of the page, clipped text (scrollWidth > clientWidth or text sticking out of the window), buttons that overlap, tap targets under 44 px, text contrast under 4.5:1 (3:1 for large text; the colour of the text against the real background colour, computed per element), and buttons that have no name for a screen reader.

Result in short: **no screen scrolls sideways at any size, in either language** (before and after). The long Afrikaans labels (`Natuurwetenskappe`, `Lewenswetenskappe`, `Dieretuin-bestuurder`) already wrap on the map. The real problems were the top bars of the zoo and the farm, small tap targets, and text colours.

Counts of findings (sum over all screens; one problem on a bar that is on 40 screens counts 40 times):

| | 360 before | 360 after | 800 before | 800 after |
|---|---|---|---|---|
| tap targets under 44 px | 392 | 58 | 32 | 29 |
| text under the contrast limit | 5141 | 560 | 5174 | 560 |
| overlapping buttons | 61 | 66 (all are short-lived toasts, see below) | 83 | 6 |
| clipped or out-of-window text | 85 | 35 (all are swipe strips, see below) | 44 | 34 |
| buttons without a name | 89 | 73 | 90 | 57 |

## Fixed (ranked by how much a child or parent would notice)

1. **Farm top bar, phone, Afrikaans** (`src/styles.css`): the star/plant/animal/house/paint chips ran off the right edge of the screen (`wallet-item` 23 px outside the window; five chips on a 360 px bar) and the back button sat under the level chip. Now the chips wrap to a second line. Pictures: `docs/screen-qa/farm-360-af-before.jpg` / `-after.jpg`.
2. **Zoo top bar, small tablet (800 px)**: the title "Dieretuin-bestuurder" was squeezed into a column behind the back button and the read-aloud button (they overlapped, 76 times in the sweep), and the clock chip ran off the screen. Now, up to about 990 px, the title and its speaker are hidden (the title only repeats the island name) and the chips share the room. Pictures: `docs/screen-qa/zoo-800-af-before.jpg` / `-after.jpg`.
3. **Farm top bar, small tablet (800 px)**: "My Plaas" had the same column squeeze. Same fix. Pictures: `farm-800-af-*.jpg`.
4. **Tap targets** (all now at least 44 px): the on/off switches in the parents' area (42 px), the farm material chips (40), zoom +/- (43), the colour swatches in the drawing game (40), the colour sliders (30-39), the coin pieces of the money game (42), zoo tool buttons (41 wide), the zoo banner "Slaan oor" (42) and the zoo/farm chips (43).
5. **Text contrast**: the amber text colour for numbers (stars total, game counts, streak, `Taak sonder skerm`, the word-sum question) was 2.5-2.7:1 and is now 6:1 (`--sun-text`); the level dots in "Leer" (2.5) and the passed-level numbers on the Bible map (4.2) and the empty sticker slot numbers (1.9) are now above 4.5.
6. **Clipped letters**: "Daaglikse uitdaging" and a child's name in the parents' list had their descenders (g, y) cut off by a too-tight line height and could end in "..." ; they now wrap and are tall enough.
7. **Names for screen readers**: every button that holds only a picture (answer cards, picture cards, memory cards) now gets the word of the picture as its name ("leeu", "lion"), in the language of the child (`src/ui/dom.ts`).

## Left (and why)

- **Swipe strips** (the 27 category tabs of "Kleur in", the page strip of the lessons "Het jy geweet?"): they are meant to scroll sideways; the cut-off last tab is the hint. A fade at the edge would be nicer.
- **Toast overlaps in the zoo at 360 px** (the "Gekoop"/"Nog nie" toast lies over the zoom buttons for two seconds): by design, short.
- **Star glyphs under 3:1** (the gold star on a pale yellow chip, 1.4:1; the grey empty star): they already have a darker edge (text-shadow); the number beside them is readable. A darker outline would help a child with poor eyesight; needs a design decision.
- **Buttons without a name that are cells of a puzzle** (sudoku cells, magic squares, the robot program slots, memory cards of a drawn kind): they need a spoken description of their content ("row 2, column 3, empty"), which has to be built into each game.
- **Island labels on the map** touch each other by a few pixels at 360 and 800 px for the last row (Dieretuin-bestuurder / My Plakkerboek). Not clipped; looks tidy in the picture.
- **Check box of "Diere in 3D"** is 20-26 px, but its label (the whole square) is 43-48 px: tapping works; the checker only sees the input.
- The sliders of the colour picker have a 44 px touch height now; the thumb is smaller.

## Text rules guarded by a test

`tests/text-quality.test.ts`: no straight or modifier apostrophe in the parents' text, no stray or doubled spaces, one word for plakker/app/vlak, compounds written as one word, `dieretuin` the only spelling, South African English spelling (no color, favorite, neighbor, plow, traveling, recognize, sulfur ...) in every spoken English phrase.
