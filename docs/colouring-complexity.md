# How complex is each colouring picture?

Children only get pictures to colour in that are *complex*: many separate closed areas to colour, like a
detailed colouring-book page (a whale with waves, seaweed and shells), not a plain icon. This is for every
grade, Grade 1 included.

## How it is measured

`scripts/complexity/measure.cjs` renders every picture the way the colouring page does, and counts the
areas the page finds with `src/draw/regions.ts` (the same code that makes a tap fill an area):

* **detailed pictures** (`src/draw/art/*`, drawn by code): rendered at 1024 px, areas found with `labelLineArt`
  (every closed shape is one area; the background counts as one too);
* **picture-set icons** (the 1002 Noto emoji pictures that used to fill the simple colouring groups): rendered at 480 px
  and split with `findRegions`, exactly as the old colouring page did;
* **learn-to-draw lessons, levels 1–3** (36): measured as if they were colouring pages, for comparison only.

Run `node scripts/complexity/measure.cjs && node scripts/complexity/report.cjs` again after adding or changing a picture:
it rewrites `src/draw/complexity.ts` (the numbers the app uses) and this file.

## The threshold: 120 areas

* The most complex icon of the picture set has 111 areas ("night-with-stars"); only 4 icons reach 100, and 0 reach 120. The typical icon has 14.
* The simple lessons (levels 1–3) have at most 12 areas.
* The detailed pictures run from 33 to 2092 areas. The reference screenshot the parent sent (a whale with waves, fish, seaweed and shells) scores about 185 with the same counter (a one-off measurement of a JPEG, so approximate).
* 120 lies above every icon and below the reference, so every offered page is at least about two thirds as busy as the reference page; below it a page is a drawing of one thing
  with a few shapes (a plain dolphin, a lion's silhouette with a mane), above it there is a scene or an ornamented animal.

Result: **143 of 169 detailed pictures are offered** (26 are hidden from colouring), **0 of 1002 icons**
and none of the simple lessons. The test `tests/colouring-complexity.test.ts` keeps this true.

Distribution of areas — detailed pictures: 0–9: 0 · 10–19: 0 · 20–39: 1 · 40–59: 1 · 60–79: 6 · 80–99: 14 · 100–119: 4 · 120–159: 14 · 160–239: 27 · 240–399: 44 · 400–…: 58

Distribution — icons: 0–9: 301 · 10–19: 352 · 20–39: 267 · 40–59: 56 · 60–79: 17 · 80–99: 5 · 100–119: 4 · 120–159: 0 · 160–239: 0 · 240–399: 0 · 400–…: 0

Distribution — simple lessons (levels 1–3): 0–9: 33 · 10–19: 3 · 20–39: 0 · 40–59: 0 · 60–79: 0 · 80–99: 0 · 100–119: 0 · 120–159: 0 · 160–239: 0 · 240–399: 0 · 400–…: 0

## Detailed pictures (169), most complex first

| picture | theme | areas | offered for colouring |
| --- | --- | ---: | --- |
| m2-owls | patterns | 2092 | yes |
| c2-oldtown | buildings | 1801 | yes |
| c2-iso | buildings | 1670 | yes |
| c2-bakery | buildings | 1455 | yes |
| c2-canal | buildings | 1376 | yes |
| c2-castle | buildings | 1347 | yes |
| z2-owl | patterns | 1231 | yes |
| m2-fruit | festive | 1191 | yes |
| m2-steam-octopus | patterns | 979 | yes |
| c2-pagoda | buildings | 919 | yes |
| m2-mushrooms | patterns | 839 | yes |
| v2-galleon | vehicles | 818 | yes |
| m2-coach | festive | 814 | yes |
| v2-regatta | vehicles | 811 | yes |
| v2-vintage-car | vehicles | 795 | yes |
| m4-tractor | vehicles | 766 | yes |
| v2-truck | vehicles | 753 | yes |
| m2-dahlia | mandala | 736 | yes |
| c2-lighthouse | buildings | 733 | yes |
| m3-teapot | patterns | 713 | yes |
| m2-sun | mandala | 697 | yes |
| v2-tram | vehicles | 696 | yes |
| m2-stars | mandala | 696 | yes |
| m3-dragonfly | patterns | 690 | yes |
| m2-eggs | festive | 670 | yes |
| z2-turtle | patterns | 660 | yes |
| co-holland | countries | 657 | yes |
| m2-square | mandala | 644 | yes |
| co-paris | countries | 639 | yes |
| co-japan | countries | 638 | yes |
| co-africa | countries | 636 | yes |
| m4-balloons | vehicles | 628 | yes |
| m3-peacock | patterns | 627 | yes |
| m2-cupcakes | festive | 617 | yes |
| m2-compass | mandala | 606 | yes |
| m4-gingerbread | festive | 597 | yes |
| m2-rosette | mandala | 590 | yes |
| dense-castle-clouds | world | 582 | yes |
| dense-butterfly-garden | meadow | 573 | yes |
| dense-peacock | meadow | 568 | yes |
| m2-bouquet | patterns | 565 | yes |
| kids-picnic | kids | 561 | yes |
| v2-race-car | vehicles | 545 | yes |
| dino-dragon | dino | 538 | yes |
| v2-loco | vehicles | 529 | yes |
| m2-steam-crab | patterns | 520 | yes |
| co-south-africa | countries | 520 | yes |
| m2-lotus | mandala | 519 | yes |
| m2-snow | mandala | 486 | yes |
| co-britain | countries | 475 | yes |
| m2-planets | world | 470 | yes |
| c2-cabin | buildings | 446 | yes |
| nature-butterfly-garden | nature | 437 | yes |
| fairy-knight-dragon-friends | fantasy2 | 429 | yes |
| dense-elephant-ornate | savanna | 420 | yes |
| m2-christmas | festive | 404 | yes |
| m3-fishbowl | patterns | 402 | yes |
| co-canada | countries | 402 | yes |
| m2-lace | mandala | 397 | yes |
| world-balloons-farm | world | 392 | yes |
| m3-seahorse | patterns | 380 | yes |
| m2-snowflakes | festive | 379 | yes |
| nature-peacock-fan | nature | 377 | yes |
| m2-bloom | mandala | 368 | yes |
| m2-pumpkins | festive | 364 | yes |
| dino-rexes | dino | 357 | yes |
| nature-protea-sugarbirds | nature | 353 | yes |
| cute-meerkats-kalahari | cute | 349 | yes |
| building-church | buildings | 346 | yes |
| co-usa | countries | 340 | yes |
| dense-lion-flowers | savanna | 340 | yes |
| dense-fox-forest | forest | 340 | yes |
| fairy-princess-castle | fantasy2 | 339 | yes |
| building-cape-dutch | buildings | 330 | yes |
| reef-turtle-coral | reef | 328 | yes |
| fantasy-trex | fantasy | 325 | yes |
| cute-panda-stream | cute | 324 | yes |
| building-castle | buildings | 324 | yes |
| m2-cats | patterns | 322 | yes |
| building-windmill | buildings | 321 | yes |
| nature-tortoise-rocks | nature | 316 | yes |
| z2-butterfly | patterns | 316 | yes |
| meadow-mother-nest | meadow | 311 | yes |
| nature-fox-forest | nature | 309 | yes |
| cute-penguin-iceberg | cute | 303 | yes |
| world-train-viaduct | world | 298 | yes |
| dense-turtle-waves | reef | 292 | yes |
| dense-rocket-stars | world | 286 | yes |
| meadow-owl-night | meadow | 285 | yes |
| meadow-toucan-rainforest | meadow | 285 | yes |
| nature-hedgehog-autumn | nature | 270 | yes |
| fantasy-triceratops | fantasy | 267 | yes |
| fantasy-dragon | fantasy | 266 | yes |
| vehicles-steam-train | vehicles | 259 | yes |
| kids-fetch-dog | kids | 251 | yes |
| dino-tricera | dino | 248 | yes |
| dense-whale-waves | reef | 247 | yes |
| kids-girl-bunny | kids | 244 | yes |
| forest-fox | forest | 243 | yes |
| forest-hedgehog | forest | 241 | yes |
| fantasy-phoenix | fantasy | 241 | yes |
| cute-bear-picnic | cute | 240 | yes |
| reef-crab-beach | reef | 238 | yes |
| bird-eagle | birds | 238 | yes |
| meadow-bird-hill | meadow | 233 | yes |
| fairy-wizard-tower | fantasy2 | 231 | yes |
| fairy-mushroom-house | fantasy2 | 230 | yes |
| fairy-mermaid-crown | fantasy2 | 226 | yes |
| forest-bear | forest | 224 | yes |
| building-pyramids | buildings | 222 | yes |
| m4-clock | patterns | 221 | yes |
| world-cape-town | world | 216 | yes |
| cute-elephant-bath | cute | 212 | yes |
| kids-kite-hill | kids | 207 | yes |
| cute-koala-tree | cute | 203 | yes |
| bird-peacock | birds | 199 | yes |
| dino-ptero | dino | 194 | yes |
| kids-rain-puddles | kids | 194 | yes |
| rooster-fencepost | pets | 188 | yes |
| world-safari | world | 187 | yes |
| kids-run-tree | kids | 181 | yes |
| meadow-hummingbird | meadow | 176 | yes |
| dino-stego | dino | 175 | yes |
| cow-meadow | pets | 175 | yes |
| reef-octopus-seahorse | reef | 174 | yes |
| dino-hatch | dino | 173 | yes |
| forest-squirrel | forest | 170 | yes |
| forest-stag | forest | 162 | yes |
| reef-shark-treasure | reef | 161 | yes |
| forest-wolf | forest | 158 | yes |
| savanna-giraffe | savanna | 157 | yes |
| vehicles-hot-air-balloon | vehicles | 156 | yes |
| vehicles-galleon | vehicles | 153 | yes |
| sea-turtle | sea | 146 | yes |
| mandala-flower | mandala | 145 | yes |
| bird-macaw | birds | 138 | yes |
| meadow-duck-pond | meadow | 136 | yes |
| vehicles-vintage-car | vehicles | 132 | yes |
| fantasy-monarch | fantasy | 131 | yes |
| bird-flamingo | birds | 125 | yes |
| building-lighthouse | buildings | 124 | yes |
| fairy-unicorn-meadow | fantasy2 | 120 | yes |
| mandala-star | mandala | 120 | yes |
| savanna-zebra | savanna | 115 | no |
| vehicles-biplane | vehicles | 115 | no |
| sea-octopus | sea | 112 | no |
| owl-night | forest | 104 | no |
| horse-gallop | pets | 99 | no |
| vehicles-rocket-launch | vehicles | 97 | no |
| world-lighthouse | world | 95 | no |
| savanna-rhino | savanna | 95 | no |
| cat-windowsill | pets | 94 | no |
| dog-retriever | pets | 90 | no |
| savanna-lion | savanna | 88 | no |
| bird-swan | birds | 88 | no |
| rabbit-garden | pets | 87 | no |
| bird-hummingbird | birds | 86 | no |
| sea-seahorse | sea | 86 | no |
| reef-dolphins-sunset | reef | 85 | no |
| reef-whale-boat | reef | 83 | no |
| world-rocket | world | 80 | no |
| savanna-cheetah | savanna | 78 | no |
| mandala-sun | mandala | 78 | no |
| savanna-elephant | savanna | 72 | no |
| sea-dolphin | sea | 71 | no |
| sea-shark | sea | 68 | no |
| fantasy-unicorn | fantasy | 68 | no |
| mandala-lotus | mandala | 54 | no |
| sea-whale | sea | 33 | no |

## Simple lessons, levels 1–3 (learn to draw only; never colouring pages)

train (12), butterfly (11), car (10), flower (9), owl (9), cow (8), house (8), frog (8), lion (8), monkey (8), unicorn (8), dinosaur (8), dog (7), snake (7), fish (6), rabbit (6), bird (6), turtle (6), elephant (6), giraffe (6), boat (6), rocket (6), cat (5), pig (5), bear (5), snail (5), mouse (4), tree (4), duck (4), penguin (4), crab (4), ladybird (3), whale (2), sun (2), heart (2), star (2)

## Picture-set icons (1002; none offered), most complex first

night-with-stars (111), sunset (105), cityscape-at-dusk (104), cityscape (102), goal-net (93), peacock (92), basket (91), japanese-castle (91), bridge-at-night (88), prayer-beads (78), notebook (77), mountain-railway (73), coin (71), ferris-wheel (71), fireworks (67), abacus (66), spiral-calendar (66), zebra (66), treasure-chest (64), keyboard (63), suspension-railway (62), melon (61), moon-cake (61), person-in-manual-wheelchair (61), person-biking (60), pinata (60), steaming-bowl (57), bicycle (55), japanese-dolls (55), laptop (55), tennis (55), badminton (53), department-store (53), railway-track (53), roller-coaster (53), locomotive (52), film-projector (51), leopard (51), person-lifting-weights (51), x-ray (51), brick (50), bricks (50), monarch-butterfly (50), wastebasket (50), coral (49), lacrosse (49), stadium (49), tractor (49), accordion (48), building-construction (48), chart-increasing (48), christmas-tree (47), knot (47), open-book (47), yarn (47), astronaut (46), sari (46), ship (46), statue-of-liberty (46), artist (45), ferry (45), octopus (45), carp-streamer (44), parachute (44), bank (43), bus-stop (43), station (43), train (43), chequered-flag (42), construction (42), softball (42), tiger (42), crab (41), satellite (41), spiral-notepad (41), studio-microphone (41), circus-tent (40), classical-building (40), genie (40), hotel (40), kiwi-fruit (40), motorway (40), castle (39), hiking-boot (39), mirror-ball (39), mosque (39), newspaper (39), passenger-ship (39), baseball (38), coat (38), maracas (38), popcorn (38), dragon-face (37), elf (37), green-salad (37), violin (37), bento-box (36), cactus (36), farmer (36), mermaid (36), national-park (36), net-with-handle (36), prince (36), spaghetti (36), chains (35), cupcake (35), factory-worker (35), globe-with-meridians (35), ice-skate (35), man-teacher (35), party-popper (35), person-with-crown (35), pot-of-food (35), singer (35), taco (35), tram-car (35), waffle (35), articulated-lorry (34), bookmark-tabs (34), bowling (34), cold-face (34), crocodile (34), detective (34), fondue (34), japanese-post-office (34), man-farmer (34), metro (34), motorcycle (34), necktie (34), princess (34), spider-web (34), tram (34), bagel (33), blowfish (33), carousel-horse (33), church (33), dna (33), hedgehog (33), kimono (33), level-slider (33), office-building (33), rolled-up-newspaper (33), shopping-cart (33), tamale (33), burrito (32), clapper-board (32), fire-engine (32), fountain (32), giraffe (32), long-drum (32), mage (32), post-office (32), roller-skate (32), scientist (32), teacher (32), aerial-tramway (31), alarm-clock (31), compass (31), cookie (31), diya-lamp (31), factory (31), fairy (31), falafel (31), foggy (31), house-with-garden (31), pancakes (31), partying-face (31), ring-buoy (31), wheel (31), woman-farmer (31), bride-with-veil (30), confetti-ball (30), guitar (30), hospital (30), ninja (30), person-climbing (30), person-with-veil (30), shopping-bags (30), world-map (30), bikini (29), bug (29), bus (29), camera (29), hamburger (29), harp (29), houses (29), mrs-claus (29), pretzel (29), radio (29), railway-car (29), shield (29), slot-machine (29), snowflake (29), speaker-high-volume (29), backpack (28), balance-scale (28), bouquet (28), candy (28), cucumber (28), curry-rice (28), doughnut (28), framed-picture (28), lobster (28), memo (28), pilot (28), police-officer (28), potted-plant (28), rocket (28), school-backpack (28), sloth (28), soccer-ball (28), watch (28), womans-hat (28), ballet-shoes (27), banjo (27), cook (27), crown (27), ear-with-hearing-aid (27), house (27), rosette (27), sushi (27), worm (27), airplane (26), bar-chart (26), light-bulb (26), mantelpiece-clock (26), motor-scooter (26), nail-polish (26), orangutan (26), people-holding-hands (26), phoenix (26), sailboat (26), school (26), sponge (26), stopwatch (26), tokyo-tower (26), woman-dancing (26), wrapped-gift (26), adhesive-bandage (25), carpentry-saw (25), convenience-store (25), ear-of-corn (25), guard (25), lab-coat (25), lighthouse (25), mechanic (25), monorail (25), nesting-dolls (25), oncoming-taxi (25), racing-car (25), scorpion (25), skis (25), small-airplane (25), toolbox (25), trolleybus (25), turkey (25), unicorn (25), books (24), clamp (24), firefighter (24), fishing-pole (24), health-worker (24), kick-scooter (24), lady-beetle (24), men-wrestling (24), playground-slide (24), scroll (24), squid (24), superhero (24), ticket (24), bathtub (23), beaver (23), bubble-tea (23), construction-worker (23), crossed-swords (23), dragon (23), flute (23), fly (23), grapes (23), helicopter (23), honeybee (23), jellyfish (23), mobile-phone (23), raccoon (23), tiger-face (23), wing (23), auto-rickshaw (22), beetle (22), coconut (22), delivery-truck (22), evergreen-tree (22), heart-with-ribbon (22), honey-pot (22), kiss (22), meteor (22), microbe (22), microscope (22), muted-speaker (22), oncoming-automobile (22), pickup-truck (22), sandwich (22), sled (22), taxi (22), telephone (22), telescope (22), triangular-ruler (22), volleyball (22), amphora (21), blossom (21), briefs (21), fountain-pen (21), french-fries (21), fuel-pump (21), hippopotamus (21), linked-paperclips (21), lotus (21), military-helmet (21), oden (21), person-standing (21), person-swimming (21), potable-water (21), razor (21), receipt (21), robot (21), skateboard (21), snow-capped-mountain (21), syringe (21), tropical-fish (21), ambulance (20), artist-palette (20), boar (20), bullseye (20), camping (20), cow (20), cricket (20), direct-hit (20), face-with-medical-mask (20), judge (20), lizard (20), oncoming-bus (20), owl (20), poodle (20), printer (20), ram (20), satellite-antenna (20), service-dog (20), strawberry (20), tear-off-calendar (20), woman-health-worker (20), atom-symbol (19), beverage-box (19), birthday-cake (19), butterfly (19), card-file-box (19), chocolate-bar (19), desert (19), diving-mask (19), field-hockey (19), fire-extinguisher (19), ice-cream (19), kite (19), light-rail (19), locked-with-key (19), man-dancing (19), man-in-tuxedo (19), mans-shoe (19), milky-way (19), moai (19), oncoming-police-car (19), pizza (19), red-paper-lantern (19), salt (19), smiling-face-with-hearts (19), snowman (19), american-football (18), bullet-train (18), face-holding-back-tears (18), five-oclock (18), hammer-and-wrench (18), horse (18), mammoth (18), moose (18), motor-boat (18), mountain (18), mouse (18), oil-drum (18), old-key (18), old-man (18), old-woman (18), otter (18), pen (18), person-bowing (18), postbox (18), ring (18), rugby-football (18), running-shoe (18), skull-and-crossbones (18), snake (18), soft-ice-cream (18), sport-utility-vehicle (18), t-rex (18), three-oclock (18), twelve-oclock (18), two-oclock (18), bottle-with-popping-cork (17), bow-and-arrow (17), brain (17), cat (17), cigarette (17), clipboard (17), dog (17), drum (17), electric-plug (17), fox (17), guide-dog (17), hot-face (17), man-cartwheeling (17), man-wearing-turban (17), nut-and-bolt (17), older-person (17), performing-arts (17), person-in-bed (17), police-car (17), pregnant-woman (17), ringed-planet (17), safety-vest (17), spouting-whale (17), straight-ruler (17), umbrella-with-rain-drops (17), automobile (16), ballet-dancer (16), cheese-wedge (16), chipmunk (16), donkey (16), flashlight (16), ginger-root (16), hyacinth (16), meat-on-bone (16), minibus (16), monkey (16), peanuts (16), pencil (16), person-raising-hand (16), pineapple (16), shortcake (16), sparkling-heart (16), test-tube (16), tropical-drink (16), volcano (16), yo-yo (16), beach-with-umbrella (15), bison (15), bubbles (15), chair (15), couch-and-lamp (15), cowboy-hat-face (15), crutch (15), curling-stone (15), dollar-banknote (15), face-with-tears-of-joy (15), globe-showing-asia-australia (15), gloves (15), goggles (15), hammer-and-pick (15), headstone (15), joker (15), lipstick (15), loudly-crying-face (15), man-with-white-cane (15), menorah (15), ox (15), purse (15), rabbit-face (15), rat (15), selfie (15), shooting-star (15), soap (15), socks (15), stethoscope (15), sun-behind-rain-cloud (15), trophy (15), video-game (15), water-buffalo (15), white-flower (15), wind-chime (15), ant (14), baby-angel (14), baby-bottle (14), beating-heart (14), briefcase (14), broom (14), butter (14), cricket-game (14), desktop-computer (14), elevator (14), goat (14), heart-with-arrow (14), hot-beverage (14), llama (14), megaphone (14), mosquito (14), mouse-face (14), nerd-face (14), nest-with-eggs (14), parrot (14), postal-horn (14), raising-hands (14), rescue-workers-helmet (14), rice-ball (14), safety-pin (14), scissors (14), seat (14), see-no-evil-monkey (14), thinking-face (14), toilet (14), top-hat (14), trombone (14), ballot-box-with-ballot (13), bed (13), broccoli (13), cat-face (13), child (13), dagger (13), dotted-six-pointed-star (13), eagle (13), elephant (13), face-with-thermometer (13), family-adult-adult-child-child (13), family-man-woman-girl-boy (13), feather (13), flying-saucer (13), footprints (13), fork-and-knife-with-plate (13), full-moon (13), girl (13), graduation-cap (13), hamster (13), high-speed-train (13), hourglass (13), hourglass-done (13), hourglass-not-done (13), hourglass-with-flowing-sand (13), ladder (13), lime (13), link (13), loudspeaker (13), lungs (13), magic-wand (13), man-running (13), oyster (13), package (13), pea-pod (13), rabbit (13), red-envelope (13), rhinoceros (13), santa-claus (13), sauropod (13), shaved-ice (13), shorts (13), shovel (13), shrimp (13), snowman-without-snow (13), sparkler (13), spider (13), spiral-shell (13), teddy-bear (13), television (13), thermometer (13), trident-emblem (13), window (13), admission-tickets (12), anatomical-heart (12), badger (12), beans (12), bell (12), black-cat (12), bucket (12), chicken (12), cloud-with-lightning-and-rain (12), cloud-with-rain (12), cow-face (12), crying-face (12), desert-island (12), dodo (12), dog-face (12), ewe (12), fingerprint (12), flying-disc (12), gem-stone (12), hatching-chick (12), hibiscus (12), koala (12), microphone (12), movie-camera (12), person-running (12), pig-face (12), potato (12), pushpin (12), rice-cracker (12), sheaf-of-rice (12), speedboat (12), teapot (12), trumpet (12), turtle (12), whale (12), yawning-face (12), 1st-place-medal (11), 2nd-place-medal (11), 3rd-place-medal (11), adult (11), anxious-face-with-sweat (11), bearded-person (11), bowl-with-spoon (11), boy (11), canned-food (11), canoe (11), carrot (11), cherries (11), cooked-rice (11), crayon (11), cut-of-meat (11), dashing-away (11), deer (11), door (11), duck (11), fork-and-knife (11), four-leaf-clover (11), fried-shrimp (11), gorilla (11), headphone (11), ice (11), input-latin-uppercase (11), jack-o-lantern (11), leaf-fluttering-in-wind (11), lollipop (11), magnifying-glass-tilted-left (11), magnifying-glass-tilted-right (11), man (11), musical-keyboard (11), musical-score (11), orca (11), panda (11), panda-face (11), paw-prints (11), person (11), pie (11), pig (11), revolving-hearts (11), ribbon (11), rooster (11), scarf (11), skunk (11), snail (11), sun (11), sun-behind-small-cloud (11), sunrise (11), tangerine (11), thong-sandal (11), thread (11), tornado (11), two-hearts (11), vertical-traffic-light (11), watermelon (11), waving-hand (11), alien-monster (10), anguished-face (10), basketball (10), bookmark (10), calendar (10), card-index-dividers (10), closed-umbrella (10), cup-with-straw (10), divide (10), dove (10), egg (10), family (10), grinning-face (10), identification-card (10), input-latin-lowercase (10), kangaroo (10), last-quarter-moon (10), leafy-green (10), litter-in-bin-sign (10), locked (10), man-walking (10), money-bag (10), mount-fuji (10), mushroom (10), paintbrush (10), pear (10), person-walking (10), recycling-symbol (10), red-apple (10), screwdriver (10), seal (10), shower (10), sports-medal (10), tomato (10), unlocked (10), wine-glass (10), worried-face (10), baby (9), banana (9), bat (9), bear (9), bell-pepper (9), blueberries (9), bomb (9), cherry-blossom (9), children-crossing (9), clapping-hands (9), custard (9), e-mail (9), fearful-face (9), frog (9), front-facing-baby-chick (9), glowing-star (9), hammer (9), heart-on-fire (9), horse-face (9), hut (9), ice-hockey (9), jeans (9), joystick (9), label (9), lion (9), monkey-face (9), name-badge (9), palm-tree (9), paperclip (9), person-kneeling (9), polar-bear (9), poultry-leg (9), roasted-sweet-potato (9), rose (9), saxophone (9), sewing-needle (9), shamrock (9), shark (9), sleeping-face (9), sun-behind-cloud (9), sun-behind-large-cloud (9), t-shirt (9), telephone-receiver (9), timer-clock (9), waning-crescent-moon (9), wilted-flower (9), woman (9), wood (9), writing-hand (9), anchor (8), angry-face (8), axe (8), battery (8), billed-cap (8), blue-book (8), boomerang (8), camel (8), chess-pawn (8), closed-book (8), cooking (8), cross-mark (8), crystal-ball (8), dango (8), eraser (8), exclamation-mark (8), eye (8), face-with-open-mouth (8), fallen-leaf (8), flamingo (8), flatbread (8), game-die (8), ghost (8), globe-showing-europe-africa (8), green-book (8), high-heeled-shoe (8), hot-dog (8), hugging-face (8), input-latin-letters (8), input-numbers (8), jar (8), key (8), kitchen-knife (8), love-letter (8), magnet (8), multiply (8), olive (8), orange-book (8), page-facing-up (8), page-with-curl (8), penguin (8), ping-pong (8), question-mark (8), red-exclamation-mark (8), red-question-mark (8), running-shirt (8), skull (8), smiling-face (8), sneezing-face (8), sparkles (8), sunrise-over-mountains (8), tent (8), tulip (8), umbrella-on-ground (8), wind-face (8), wolf (8), wrench (8), yin-yang (8), bird (7), black-bird (7), cloud-with-snow (7), clutch-bag (7), computer-mouse (7), croissant (7), dolphin (7), first-quarter-moon (7), fish (7), floppy-disk (7), globe-showing-americas (7), goose (7), green-apple (7), hand-with-fingers-splayed (7), heavy-equals-sign (7), herb (7), jigsaw (7), mango (7), new-moon-face (7), om (7), pill (7), plunger (7), plus (7), pool-8-ball (7), prohibited (7), puzzle-piece (7), rainbow (7), raised-hand (7), roll-of-paper (7), sun-with-face (7), sunflower (7), sweat-droplets (7), thought-balloon (7), thumbs-up (7), toothbrush (7), triangular-flag (7), two-hump-camel (7), umbrella (7), warning (7), waxing-crescent-moon (7), avocado (6), balloon (6), blue-heart (6), boxing-glove (6), brown-heart (6), chestnut (6), cloud-with-lightning (6), counterclockwise-arrows-button (6), eggplant (6), envelope (6), eyes (6), flag-in-hole (6), flat-shoe (6), flexed-biceps (6), folded-hands (6), gear (6), glasses (6), grey-heart (6), growing-heart (6), high-voltage (6), hot-pepper (6), hundred-points (6), keycap-10 (6), leg (6), lemon (6), light-blue-heart (6), mouth (6), o-button-blood-type (6), onion (6), people-hugging (6), pick (6), pink-heart (6), police-car-light (6), purple-heart (6), red-heart (6), smiling-face-with-smiling-eyes (6), speech-balloon (6), sunglasses (6), swan (6), white-heart (6), yellow-heart (6), alien (5), anger-symbol (5), bone (5), bread (5), brown-mushroom (5), cinema (5), collision (5), deciduous-tree (5), dizzy (5), dress (5), ear (5), fish-cake-with-swirl (5), fortune-cookie (5), glass-of-milk (5), heart-decoration (5), hole (5), information (5), keycap-0 (5), large-blue-diamond (5), latin-cross (5), map-of-japan (5), mirror (5), no-entry (5), one-piece-swimsuit (5), repeat-button (5), right-arrow-curving-left (5), round-pushpin (5), speaking-head (5), spoon (5), teacup-without-handle (5), tooth (5), victory-hand (5), white-flag (5), 8 (4), baby-chick (4), baguette-bread (4), black-heart (4), blue-circle (4), blue-square (4), brown-circle (4), check-mark-button (4), down-arrow (4), eight-pointed-star (4), eight-spoked-asterisk (4), file-folder (4), flower-playing-cards (4), foot (4), garlic (4), green-heart (4), handshake (4), large-orange-diamond (4), leafless-tree (4), left-arrow (4), left-right-arrow (4), minus (4), musical-notes (4), nose (4), orange-heart (4), peach (4), purple-circle (4), purple-square (4), raised-fist (4), red-circle (4), red-square (4), red-triangle-pointed-up (4), right-arrow (4), root-vegetable (4), seedling (4), sparkle (4), star (4), stop-sign (4), up-arrow (4), white-circle (4), white-heavy-check-mark (4), yellow-circle (4), yellow-square (4), zzz (4), 0 (3), 4 (3), 6 (3), 9 (3), black-circle (3), black-large-square (3), busts-in-silhouette (3), candle (3), crescent-moon (3), diamond-suit (3), drop-of-blood (3), droplet (3), green-circle (3), green-square (3), heart-suit (3), kiss-mark (3), left-speech-bubble (3), orange-circle (3), orange-square (3), tongue (3), water-wave (3), 1 (2), 2 (2), 3 (2), 5 (2), 7 (2), bust-in-silhouette (2), cloud (2), cyclone (2), fire (2), fog (2), maple-leaf (2), musical-note (2), new-moon (2), rock (2), comet (1)
