// The colouring pages: hundreds of pictures from the picture set, in groups.
// Each picture becomes an outline the child can colour in (see src/draw/).
// Which groups come first depends on who is playing, but every group is
// there for everyone.
import type { Gender } from './stickers';

export interface Group {
  id: string;
  af: string;
  en: string;
  /** a picture for the group's tab */
  pic: string;
  /** the pictures, by name in the picture set */
  items: string[];
}

/** A list of names in one string (a name that is listed twice counts once). */
const W = (s: string): string[] => [...new Set(s.trim().split(/\s+/))];

export const GROUPS: Group[] = [
  {
    id: 'wild', af: 'Wilde diere', en: 'Wild animals', pic: 'lion',
    items: W('lion tiger leopard elephant giraffe zebra hippopotamus rhinoceros gorilla monkey orangutan kangaroo koala panda polar-bear bear camel two-hump-camel llama sloth otter raccoon skunk badger beaver hedgehog fox wolf deer moose bison boar mammoth chipmunk water-buffalo ox mouse rat hamster bat seal'),
  },
  {
    id: 'farm', af: 'Plaas en troeteldiere', en: 'Farm and pets', pic: 'cow',
    items: W('cat dog poodle guide-dog service-dog black-cat horse cow pig ram ewe goat donkey rabbit chicken rooster turkey duck goose baby-chick front-facing-baby-chick hatching-chick teddy-bear cat-face dog-face cow-face pig-face horse-face rabbit-face mouse-face monkey-face tiger-face dragon-face paw-prints'),
  },
  {
    id: 'birds', af: 'Voëls en goggas', en: 'Birds and bugs', pic: 'parrot',
    items: W('parrot owl eagle penguin flamingo peacock swan dove bird black-bird dodo feather wing nest-with-eggs butterfly monarch-butterfly honeybee lady-beetle beetle ant bug snail spider spider-web cricket fly mosquito worm scorpion'),
  },
  {
    id: 'sea', af: 'Seediere', en: 'Sea animals', pic: 'dolphin',
    items: W('dolphin whale spouting-whale orca fish tropical-fish blowfish shark octopus squid shrimp lobster crab jellyfish oyster turtle coral spiral-shell crocodile frog lizard snake sauropod t-rex dragon'),
  },
  {
    id: 'cars', af: 'Karre en trokke', en: 'Cars and trucks', pic: 'racing-car',
    items: W('automobile taxi bus minibus trolleybus ambulance fire-engine police-car racing-car delivery-truck articulated-lorry pickup-truck tractor sport-utility-vehicle oncoming-automobile oncoming-bus oncoming-police-car oncoming-taxi motorcycle motor-scooter bicycle kick-scooter auto-rickshaw skateboard wheel fuel-pump police-car-light construction rescue-workers-helmet safety-vest'),
  },
  {
    id: 'go', af: 'Treine, vliegtuie en bote', en: 'Trains, planes and boats', pic: 'locomotive',
    items: W('locomotive train bullet-train high-speed-train metro light-rail monorail tram tram-car railway-car mountain-railway suspension-railway aerial-tramway airplane small-airplane helicopter rocket flying-saucer parachute ship passenger-ship ferry sailboat canoe speedboat motor-boat anchor ring-buoy lighthouse station railway-track bridge-at-night'),
  },
  {
    id: 'space', af: 'Ruimte en lug', en: 'Space and sky', pic: 'ringed-planet',
    items: W('sun crescent-moon full-moon first-quarter-moon last-quarter-moon waxing-crescent-moon waning-crescent-moon star glowing-star shooting-star meteor ringed-planet milky-way sunrise sunrise-over-mountains alien alien-monster astronaut robot telescope satellite satellite-antenna rainbow sun-behind-cloud sun-behind-large-cloud cloud-with-rain cloud-with-snow cloud-with-lightning tornado snowflake umbrella umbrella-with-rain-drops droplet volcano mountain snow-capped-mountain'),
  },
  {
    id: 'flowers', af: 'Blomme en plante', en: 'Flowers and plants', pic: 'tulip',
    items: W('rose tulip sunflower hibiscus cherry-blossom blossom bouquet hyacinth lotus white-flower wilted-flower potted-plant cactus palm-tree evergreen-tree deciduous-tree christmas-tree seedling herb four-leaf-clover shamrock fallen-leaf leaf-fluttering-in-wind mushroom brown-mushroom sheaf-of-rice wood coral'),
  },
  {
    id: 'fruit', af: 'Vrugte en groente', en: 'Fruit and vegetables', pic: 'red-apple',
    items: W('red-apple green-apple banana strawberry cherries grapes melon watermelon pear peach pineapple lemon lime tangerine kiwi-fruit coconut avocado blueberries tomato carrot ear-of-corn broccoli eggplant potato hot-pepper bell-pepper cucumber garlic onion peanuts chestnut beans pea-pod leafy-green olive root-vegetable ginger-root roasted-sweet-potato'),
  },
  {
    id: 'food', af: 'Kos en soetgoed', en: 'Food and sweets', pic: 'birthday-cake',
    items: W('birthday-cake cupcake shortcake doughnut cookie ice-cream soft-ice-cream shaved-ice lollipop candy chocolate-bar pancakes waffle pizza hamburger hot-dog french-fries taco burrito sandwich bread croissant baguette-bread pretzel bagel cheese-wedge egg popcorn pie honey-pot custard sushi rice-ball spaghetti cooked-rice bento-box dango fortune-cookie moon-cake bubble-tea cup-with-straw glass-of-milk hot-beverage teapot bowl-with-spoon green-salad fried-shrimp butter cut-of-meat poultry-leg meat-on-bone steaming-bowl pot-of-food curry-rice oden fish-cake-with-swirl rice-cracker tamale falafel flatbread fondue canned-food jar salt'),
  },
  {
    id: 'fairy', af: 'Feëverhale', en: 'Fairy tales', pic: 'unicorn',
    items: W('unicorn fairy mermaid princess prince mage genie elf crown magic-wand castle japanese-castle crystal-ball dragon phoenix ghost treasure-chest gem-stone ring diamond-suit baby-angel mrs-claus santa-claus superhero ninja rainbow sparkles sparkle star glowing-star eight-pointed-star rosette ribbon heart-with-ribbon wrapped-gift balloon party-popper confetti-ball magic-wand carousel-horse'),
  },
  {
    id: 'dress', af: 'Mooi aantrekkies', en: 'Dress up', pic: 'dress',
    items: W('dress kimono sari bikini one-piece-swimsuit high-heeled-shoe ballet-shoes flat-shoe purse clutch-bag lipstick nail-polish ribbon glasses sunglasses scarf gloves coat t-shirt jeans shorts socks billed-cap top-hat graduation-cap crown ring gem-stone backpack necktie hiking-boot running-shoe thong-sandal lab-coat running-shirt briefs military-helmet'),
  },
  {
    id: 'hearts', af: 'Hartjies en sterretjies', en: 'Hearts and stars', pic: 'red-heart',
    items: W('red-heart orange-heart yellow-heart green-heart blue-heart light-blue-heart purple-heart pink-heart brown-heart black-heart white-heart grey-heart two-hearts revolving-hearts sparkling-heart growing-heart beating-heart heart-with-arrow heart-decoration heart-suit star glowing-star sparkles eight-pointed-star dotted-six-pointed-star eight-spoked-asterisk rosette heart-on-fire love-letter envelope'),
  },
  {
    id: 'toys', af: 'Speelgoed en pret', en: 'Toys and fun', pic: 'kite',
    items: W('teddy-bear kite yo-yo puzzle-piece game-die joystick video-game nesting-dolls japanese-dolls balloon bubbles carousel-horse roller-skate skateboard ice-skate ferris-wheel circus-tent roller-coaster pinata fireworks sparkler carp-streamer jack-o-lantern slot-machine mirror-ball performing-arts clapper-board film-projector movie-camera camera television radio'),
  },
  {
    id: 'music', af: 'Musiek', en: 'Music', pic: 'guitar',
    items: W('guitar violin trumpet saxophone drum banjo accordion flute harp maracas trombone musical-keyboard long-drum musical-notes musical-score microphone studio-microphone headphone loudspeaker megaphone bell postal-horn'),
  },
  {
    id: 'sport', af: 'Sport', en: 'Sports', pic: 'soccer-ball',
    items: W('soccer-ball basketball american-football rugby-football tennis volleyball baseball softball cricket-game field-hockey ice-hockey ping-pong badminton boxing-glove bowling trophy 1st-place-medal 2nd-place-medal 3rd-place-medal sports-medal skis sled flying-disc lacrosse curling-stone running-shoe stadium pool-8-ball fishing-pole diving-mask bow-and-arrow boomerang'),
  },
  {
    id: 'tools', af: 'Gereedskap en bou', en: 'Tools and building', pic: 'hammer',
    items: W('hammer wrench screwdriver toolbox carpentry-saw nut-and-bolt gear ladder brick construction building-construction clamp shovel bucket magnet light-bulb battery electric-plug microscope test-tube compass key old-key anchor flashlight hammer-and-wrench hammer-and-pick pick plunger broom sponge soap toothbrush thread sewing-needle safety-pin scissors straight-ruler triangular-ruler paperclip pushpin'),
  },
  {
    id: 'places', af: 'Geboue en plekke', en: 'Buildings and places', pic: 'house',
    items: W('house house-with-garden houses school hospital bank hotel church lighthouse factory office-building department-store hut tent camping classical-building statue-of-liberty tokyo-tower fountain mountain desert-island desert beach-with-umbrella national-park volcano post-office convenience-store japanese-post-office cinema stadium bridge-at-night foggy sunrise-over-mountains moai door window bed chair couch-and-lamp bathtub shower toilet'),
  },
  {
    id: 'things', af: 'Goed om te kleur', en: 'Everyday things', pic: 'crayon',
    items: W('books closed-book open-book blue-book green-book orange-book pencil crayon paintbrush pen fountain-pen memo notebook backpack umbrella closed-umbrella camera telephone laptop desktop-computer keyboard computer-mouse headphone light-bulb alarm-clock hourglass-done watch bell key magnifying-glass-tilted-right balance-scale wheel globe-showing-europe-africa globe-showing-americas globe-showing-asia-australia world-map compass package envelope ticket framed-picture abacus artist-palette thermometer stethoscope bucket shopping-cart'),
  },
];

/** The groups in the order a child sees them: first what suits the child, then the rest. */
export const FIRST: Record<Gender, string[]> = {
  girl: ['fairy', 'flowers', 'dress', 'farm', 'food', 'hearts', 'birds', 'sea'],
  boy: ['cars', 'go', 'space', 'wild', 'sport', 'tools', 'sea', 'places'],
  other: ['wild', 'farm', 'sea', 'flowers', 'cars', 'fairy', 'space', 'food'],
};

export function groupsFor(gender: Gender | undefined): Group[] {
  const first = FIRST[gender ?? 'other'];
  return [...first.map((id) => GROUPS.find((g) => g.id === id)!), ...GROUPS.filter((g) => !first.includes(g.id))];
}

/** "For you": the first pictures of the groups that suit the child, taking turns. */
export function forYou(gender: Gender | undefined, perGroup = 7, groups = 4): string[] {
  const picks = groupsFor(gender).slice(0, groups).map((g) => g.items.slice(0, perGroup));
  const out: string[] = [];
  for (let i = 0; i < perGroup; i++) for (const p of picks) if (p[i] && !out.includes(p[i])) out.push(p[i]);
  return out;
}

/** Every different picture there is to colour. */
export const ALL_PAGES: string[] = [...new Set(GROUPS.flatMap((g) => g.items))];

/** Where a picture is first listed. */
export function groupOf(name: string): Group | undefined {
  return GROUPS.find((g) => g.items.includes(name));
}
