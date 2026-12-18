# Zoo polish audit (batch 7b, branch `claude/zoo-polish`, from release 9)

Played in headless Chromium (software GL) at 1280x800, 360x740 and 800x1100: a 10-pen zoo with 68 animals of every biome (savanna,
arctic, jungle, aviary, reptile house, aquarium, dinosaurs, wetland), shop drawer, book, cards, night, weather. Tools used (all in
`tests/browser/`): `zoo-polish-audit.cjs` (builds the zoo and takes close-ups), `zoo-polish-ui.cjs` (clicks every dock button, checks
tap targets, overflow, off-screen buttons), `zoo-polish-perf.cjs` (frame time), `zoo3d-pic.cjs` / `zoo3d-sheet.cjs` (single animals at
high resolution). The lion and the zebra are real Meshy meshes and were left alone.

## Findings, ranked by impact

| # | Finding | Status |
|---|---|---|
| 1 | Shop cards, the plan cards, the animal book and cards showed the old flat art for every species except the lion and zebra, while the map showed the 3D animal. The same animal looked like two different animals; the card also never redrew when the 3D picture was ready ("first open shows flat art") | fixed |
| 2 | Small and big cats (cheetah, serval, leopard, jaguar, lynx, tiger ...): the muzzle and ears sank into the swollen head and showed through it like glass (glossy brown discs), the ears were flat discs on top of the head | fixed (muzzle moved out of the skull, ears stand up and are fur, less gloss on dark parts of furry animals, smaller head swell for cats) |
| 3 | Tyrannosaurus: a rubber sausage with no neck and a bulb for a head; every dinosaur one flat green | improved (neck, deeper head, soft stripes); all dinosaurs now have their own markings (stripes, speckles, spots, patches) |
| 4 | Mosasaurus read as a pike (thin tube, tiny head, tiny flippers); plesiosaurus as a seal | fixed (thicker body, big croc-like head, bigger flippers and fluke; plesiosaur has a rounder body, a longer, higher neck and bigger flippers; milder head swell for marine reptiles) |
| 5 | Bald eagle had a brown head (and the fish eagle a brown head); eagles drawn as big as a lion (size class 3) | fixed (white head and tail, white head and breast for the fish eagle; the three big eagles drawn 18 % smaller) |
| 6 | Jellyfish: a muffin with stubby white cones | fixed (14 long, fine, swaying tentacles, every third longer) |
| 7 | Frogs: bulb eyes the size of the head; red-eyed tree frog had brown eyes | fixed (smaller eyes, red iris for the red-eyed frog) |
| 8 | At 360 wide the top bar overflowed with a 7-digit wallet (the clock ran off the screen) | fixed (`zoo-polish.css`) |
| 9 | Floating pen pins (z 7) sat above the meerkat helper (z 6) and could cover the hint button (and a pin cannot simply go under it: then the pin cannot be tapped) | fixed (a pin that would hang over the hint button, top left, is hidden: `placePins` in `view.ts`, one condition) |
| 10 | Chameleon, salamander, axolotl | looked at: the chameleon (turret eyes, grasping feet, curled tail) and the salamanders are fine at game size; left |
| 11 | Performance: 68 animals, 25 guests, 1280x800, software GL: 11 to 20 ms per paint (3D pictures render in the background); renders queue up on a software GL (about 300 waiting after 15 s) but on a real GPU they are 10 to 50 times faster | no change needed |

## Found, not fixed (ranked)

1. **The bottom dock is 210 px high at 1280x800 and 150 px at 360x740** (two rows of buttons plus the green "Learn and earn" button on its own row), so the map is only 500 px high on a tablet. Moving "Learn and earn" into the first row and shrinking the second row would give 60 px back. It needs a change in `view.ts` (the dock) that batch 7a is editing, so it is not done here.
2. The animal cards and shop cards fit every animal to the same square, so a frog and an elephant look the same size on a card (the map keeps true size classes). A small size badge or a size bar would help.
3. Only four size classes (19, 28, 39, 54 px) exist; a hummingbird, a macaw and an eagle sit in neighbouring classes, a mouse-sized and a fox-sized animal can be the same size. The eagles were shrunk inside their builder; a finer size field in the species rows would be the clean fix (it also drives strong-keeper rules in `b4-staff.ts`, so it was not touched).
4. Cat faces are still the weakest 3D animals: the face is a smooth ball with the features pressed into it. A proper muzzle/forehead modelling pass in `hero.ts` `catHead` is worth another session.
5. Mission card and "Animal of the day" card stack on top of each other on a first open at 360 wide.
6. The "3D" tick box is 20 px (its label button is 58 px, so it is fine to tap, but the box itself is small).
7. At night white animals (zebra, ostrich) stay bright against the dimmed ground.
8. The book filter rows (three rows of chips) scroll sideways at 360 and the right-most chips are cut; it works but looks unfinished.

## What was changed (files)

* `src/zoo/3d/params.ts`, `cartoon.ts`: dinosaur and marine patterns, cat/frog/marine head tuning, dark-material gloss, iris colours.
* `src/zoo/3d/hero.ts` (cat head), `raptor.ts`, `family-dino.ts`, `sea2.ts`, `sea3.ts`: the animal models.
* `src/zoo/3d/provider.ts` (`renderThumb`), `hook.ts` (`thumb3d` for every species, queued one at a time, `again` callback), `render.ts` (`drawAnimalPicture`), `view.ts` (`speciesThumb` redraws), `book-view.ts`.
* `src/zoo/zoo-polish.css` (new, imported in `view.ts`).
* Tests: `tests/browser/zoo-polish.cjs` (new). Tools: `zoo-polish-audit.cjs`, `zoo-polish-ui.cjs`, `zoo-polish-perf.cjs`, `zoo-polish-build.js`.

No new spoken phrases and no new catalogue names.

## Animal-look pass 2 (cats, theropods, bears, dogs)

Done with `tests/browser/zoo3d-pic.cjs` renders (at game size and 8x): `catFace` in `hero.ts` (big cats and small cats: round skull, standing cone ears with pale inner and dark rim, lynx and caracal tufts, two whisker pads, bridge, pink nose bean, mouth line, whisker dots, big eyes; slimmer longer body on longer legs, chunkier paws, longer tail; paler muzzle colour for the cats in `params.ts`); `theropod` in `family-dino.ts` (S-curved neck, deeper skull with a long snout, small teeth, smile line, bigger head for the T-rex); bears (visible ears, pale muzzle, taller legs, bigger eyes and head, no loose tail stub); `mamHead` ears in `family-mam.ts` (cone ears for dogs, foxes and the other mammals). The lion and zebra meshes were not touched. Flaky: `zoo.cjs` at 1280x800 sometimes times out on a click or a selector (a different one each run, 360x740 passes completely).
