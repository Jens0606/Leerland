// The things to find, and the places they hide: for the game where the
// tablet names something ("find the ball") and the child taps it in a busy
// picture. A thing is either a word of the picture vocabulary (words.ts) or
// one of the extra ones below. The pictures of the extra ones come from the
// Noto set (like the others), or are drawn in src/games/seek/art.ts (`draw`).
import type { Lang } from '../i18n';
import { WORD_BY_ID } from './words';

export interface Thing {
  id: string;
  af: string;
  en: string;
  /** a picture of the set */
  pic?: string;
  /** a picture drawn by the app (see art.ts) */
  draw?: string;
}

const T = (id: string, af: string, en: string, pic: string): Thing => ({ id, af, en, pic });
const D = (id: string, af: string, en: string): Thing => ({ id, af, en, draw: id });

export const EXTRA_THINGS: Thing[] = [
  T('scissors', 'skêr', 'scissors', 'scissors'),
  T('sunglasses', 'sonbril', 'sunglasses', 'sunglasses'),
  T('flipflops', 'plakkies', 'flip-flops', 'thong-sandal'),
  T('lifering', 'reddingsboei', 'life ring', 'ring-buoy'),
  T('anchor', 'anker', 'anchor', 'anchor'),
  T('palm', 'palmboom', 'palm tree', 'palm-tree'),
  T('coconut', 'klapper', 'coconut', 'coconut'),
  T('icecream', 'roomys', 'ice cream', 'ice-cream'),
  T('shell', 'skulp', 'shell', 'spiral-shell'),
  T('taxi', 'taxi', 'taxi', 'taxi'),
  T('police', 'polisiemotor', 'police car', 'police-car'),
  T('fireengine', 'brandweerwa', 'fire engine', 'fire-engine'),
  T('trafficlight', 'verkeerslig', 'traffic light', 'vertical-traffic-light'),
  T('school', 'skool', 'school', 'school'),
  T('church', 'kerk', 'church', 'church'),
  T('fountain', 'fontein', 'fountain', 'fountain'),
  T('newspaper', 'koerant', 'newspaper', 'newspaper'),
  T('shopping', 'inkopiesakke', 'shopping bags', 'shopping-bags'),
  T('scooter', 'step', 'scooter', 'kick-scooter'),
  T('phone', 'selfoon', 'phone', 'mobile-phone'),
  T('clock', 'horlosie', 'clock', 'alarm-clock'),
  T('flashlight', 'flitslig', 'flashlight', 'flashlight'),
  T('ferriswheel', 'reuserat', 'Ferris wheel', 'ferris-wheel'),
  T('swan', 'swaan', 'swan', 'swan'),
  T('camel', 'kameel', 'camel', 'camel'),
  T('koala', 'koala', 'koala', 'koala'),
  T('panda', 'panda', 'panda', 'panda'),
  T('polarbear', 'ysbeer', 'polar bear', 'polar-bear'),
  T('gorilla', 'gorilla', 'gorilla', 'gorilla'),
  T('peacock', 'pou', 'peacock', 'peacock'),
  T('deer', 'takbok', 'deer', 'deer'),
  T('hedgehog', 'krimpvarkie', 'hedgehog', 'hedgehog'),
  T('rooster', 'haan', 'rooster', 'rooster'),
  T('corn', 'mielie', 'corn', 'ear-of-corn'),
  T('jigsaw', 'legkaart', 'jigsaw', 'jigsaw'),
  T('crayon', 'kryt', 'crayon', 'crayon'),
  T('paintbrush', 'verfkwas', 'paintbrush', 'paintbrush'),
  T('ruler', 'liniaal', 'ruler', 'straight-ruler'),
  T('teapot', 'teepot', 'teapot', 'teapot'),
  T('fryingpan', 'braaipan', 'frying pan', 'cooking'),
  T('knife', 'mes', 'knife', 'kitchen-knife'),
  T('toothbrush', 'tandeborsel', 'toothbrush', 'toothbrush'),
  T('soap', 'seep', 'soap', 'soap'),
  T('sponge', 'spons', 'sponge', 'sponge'),
  T('dice', 'dobbelsteen', 'dice', 'game-die'),
  T('joystick', 'speelstok', 'joystick', 'joystick'),
  T('trophy', 'trofee', 'trophy', 'trophy'),
  T('trumpet', 'trompet', 'trumpet', 'trumpet'),
  T('violin', 'viool', 'violin', 'violin'),
  T('television', 'televisie', 'television', 'television'),
  T('radio', 'radio', 'radio', 'radio'),
  T('microphone', 'mikrofoon', 'microphone', 'microphone'),
  T('alien', 'ruimtewese', 'alien', 'alien'),
  T('astronaut', 'ruimtevaarder', 'astronaut', 'astronaut'),
  T('planet', 'planeet', 'planet', 'ringed-planet'),
  T('saucer', 'vlieënde piering', 'flying saucer', 'flying-saucer'),
  T('comet', 'komeet', 'comet', 'comet'),
  T('satellite', 'satelliet', 'satellite', 'satellite'),
  T('jellyfish', 'jellievis', 'jellyfish', 'jellyfish'),
  T('lobster', 'kreef', 'lobster', 'lobster'),
  T('seal', 'rob', 'seal', 'seal'),
  T('blocks', 'boublokke', 'blocks', 'bricks'),
  D('bench', 'bank', 'bench'),
  D('sandcastle', 'sandkasteel', 'sandcastle'),
  D('surfboard', 'branderplank', 'surfboard'),
  D('starfish', 'seester', 'starfish'),
  D('swing', 'swaai', 'swing'),
  D('barn', 'skuur', 'barn'),
  D('haybale', 'hooibaal', 'hay bale'),
  D('bin', 'asblik', 'bin'),
  D('lamppost', 'lamppaal', 'lamp post'),
];

export const THING_BY_ID: ReadonlyMap<string, Thing> = new Map(EXTRA_THINGS.map((x) => [x.id, x]));

/** Everything that can be asked for: the extra things, and the words of the picture vocabulary. */
export function thing(id: string): Thing {
  const extra = THING_BY_ID.get(id);
  if (extra) return extra;
  const w = WORD_BY_ID.get(id);
  if (!w) throw new Error(`Unknown thing to find: ${id}`);
  return { id: w.id, af: w.af, en: w.en, pic: w.pic };
}

export type SceneId = 'beach' | 'city' | 'zoo' | 'farm' | 'park' | 'kitchen' | 'toyroom' | 'sea';

export interface Scene {
  id: SceneId;
  af: string;
  en: string;
  /** what can be found here (the thing asked for, and the others it hides among) */
  things: string[];
}

const S = (id: SceneId, af: string, en: string, things: string): Scene => ({ id, af, en, things: things.split(' ') });

export const SCENES: Scene[] = [
  S('beach', 'die strand', 'the beach',
    'ball bucket kite umbrella sandcastle surfboard shell starfish crab fish sunglasses flipflops lifering boat ship anchor palm coconut icecream hat dolphin whale seal bear camera bicycle'),
  S('city', 'die stad', 'the city',
    'car bus bicycle taxi police fireengine ambulance trafficlight bench house school church fountain newspaper shopping balloon dog cat tree flower clock helicopter motorcycle scooter phone umbrella key bell lamppost bin'),
  S('zoo', 'die dieretuin', 'the zoo',
    'lion elephant giraffe zebra monkey penguin flamingo parrot snake crocodile hippo rhino tiger kangaroo bear camel koala panda polarbear gorilla peacock bench balloon icecream camera bucket hat ball popcorn bin'),
  S('farm', 'die plaas', 'the farm',
    'cow pig horse sheep goat duck chicken rooster tractor barn haybale apple carrot corn egg bucket basket ladder hammer hat tree flower sunflower dog cat tomato'),
  S('park', 'die park', 'the park',
    'ball kite bench swing dog cat duck swan bicycle scooter balloon icecream flower tree hedgehog butterfly bee snail umbrella basket bin lamppost rabbit sunflower frog mushroom'),
  S('kitchen', 'die kombuis', 'the kitchen',
    'cup spoon plate pot teapot fryingpan knife apple banana bread cheese egg milk juice cake scissors tomato potato carrot lemon clock candle soap sponge basket key bell'),
  S('toyroom', 'die speelkamer', 'the playroom',
    'teddy robot ball drum balloon kite yoyo blocks jigsaw crayon pencil book guitar trumpet violin rocket car train boat dice joystick crown scissors paintbrush ruler bell clock'),
  S('sea', 'onder die see', 'under the sea',
    'fish octopus crab whale shark dolphin squid tortoise shell anchor lifering starfish jellyfish lobster seal boat ship frog key star'),
];

export const SCENE_BY_ID: ReadonlyMap<SceneId, Scene> = new Map(SCENES.map((s) => [s.id, s]));

/** The names of the things that are spoken, for the voice clips. */
export function seekClips(lang: Lang): string[] {
  const out = new Set<string>();
  for (const t of EXTRA_THINGS) out.add(t[lang]);
  for (const s of SCENES) for (const id of s.things) out.add(thing(id)[lang]);
  return [...out];
}
