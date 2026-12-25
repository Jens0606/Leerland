// What there is to learn about the world: the body, nature, space, cars and
// countries. Each topic has things to find by picture (Where is the heart?) and
// facts to answer (Which part pumps the blood?). The answers to the facts come
// in sets, so that the wrong answers are always of the same kind.
import type { Lang } from '../i18n';

import { F, FL, T, type Both, type Fact, type Thing, type Topic, type Upper } from './knowledge-kit';
import { ANIMALS } from './know/animals';
import { ART } from './know/art';
import { CULTURE } from './know/culture';
import { EARTH } from './know/earth';
import { HISTORY } from './know/history';
import { LANGUAGE } from './know/language';
import { LIFE } from './know/life';
import { MAPS } from './know/maps';
import { MEASURE } from './know/measure';
import { MUSIC } from './know/music';
import { SA } from './know/sa';
import { SCIENCE } from './know/science';
import { SHAPES } from './know/shapes';
import { UP_SCIENCE } from './know/up-science';
import { UP_ANIMALS } from './know/up-animals';
import { UP_LIFE } from './know/up-life';
import { UP_EARTH } from './know/up-earth';
import { UP_BODY } from './know/up-body';
import { UP_NATURE } from './know/up-nature';
import { UP_SPACE } from './know/up-space';
import { WORDS } from './know/words';
import { ZULU } from './know/zulu';
export { F, FL, T };
export type { Both, Fact, Thing, Topic, Upper };

const BODY: Topic = {
  id: 'body',
  tap: 'knowTap',
  what: 'knowWhat',
  things: [
    T('heart', 'anatomical-heart', 'hart', 'heart'),
    T('lungs', 'lungs', 'longe', 'lungs'),
    T('brain', 'brain', 'brein', 'brain'),
    T('tooth', 'tooth', 'tand', 'tooth'),
    T('bone', 'bone', 'been', 'bone'),
    T('eye', 'eye', 'oog', 'eye'),
    T('ear', 'ear', 'oor', 'ear'),
    T('nose', 'nose', 'neus', 'nose'),
    T('mouth', 'mouth', 'mond', 'mouth'),
    T('tongue', 'tongue', 'tong', 'tongue'),
    T('foot', 'foot', 'voet', 'foot'),
    T('hand', 'raised-hand', 'hand', 'hand'),
    T('muscle', 'flexed-biceps', 'spier', 'muscle'),
  ],
  facts: [
    F('organ', 'Watter deel pomp die bloed deur ons liggaam?', 'Which part pumps blood around our body?', 'hart', 'heart'),
    F('organ', 'Waarmee haal ons asem?', 'What do we breathe with?', 'longe', 'lungs'),
    F('organ', 'Waarmee dink ons?', 'What do we think with?', 'brein', 'brain'),
    F('organ', 'Waar gaan die kos heen as ons dit sluk?', 'Where does food go when we swallow it?', 'maag', 'stomach'),
    F('organ', 'Wat bedek ons hele liggaam?', 'What covers our whole body?', 'vel', 'skin'),
    F('organ', 'Wat hou ons liggaam regop?', 'What holds our body up?', 'bene', 'bones'),
    F('organ', 'Wat help ons om te beweeg?', 'What helps us to move?', 'spiere', 'muscles'),
    F('organ', 'Waarmee kou ons kos?', 'What do we chew our food with?', 'tande', 'teeth'),
    F('organ', 'Waarmee sien ons?', 'What do we see with?', 'oë', 'eyes'),
    F('organ', 'Waarmee hoor ons?', 'What do we hear with?', 'ore', 'ears'),
    F('organ', 'Watter deel maak die bloed skoon?', 'Which part cleans the blood?', 'niere', 'kidneys', true),
    F('organ', 'Watter groot deel in ons buik maak gal?', 'Which big part in our tummy makes bile?', 'lewer', 'liver', true),
  ],
};

const NATURE: Topic = {
  id: 'nature',
  tap: 'knowTap',
  what: 'knowWhat',
  things: [
    T('tree', 'deciduous-tree', 'boom', 'tree'),
    T('flower', 'tulip', 'blom', 'flower'),
    T('leaf', 'maple-leaf', 'blaar', 'leaf'),
    T('mushroom', 'mushroom', 'sampioen', 'mushroom'),
    T('cactus', 'cactus', 'kaktus', 'cactus'),
    T('bee', 'honeybee', 'by', 'bee'),
    T('butterfly', 'butterfly', 'skoenlapper', 'butterfly'),
    T('ladybird', 'lady-beetle', 'liewenheersbesie', 'ladybird'),
    T('snail', 'snail', 'slak', 'snail'),
    T('spider', 'spider', 'spinnekop', 'spider'),
    T('frog', 'frog', 'padda', 'frog'),
    T('egg', 'egg', 'eier', 'egg'),
    T('fish', 'fish', 'vis', 'fish'),
    T('worm', 'worm', 'wurm', 'worm'),
    T('turtle', 'turtle', 'skilpad', 'turtle'),
    T('sunflower', 'sunflower', 'sonneblom', 'sunflower'),
  ],
  facts: [
    F('plant', 'Watter deel van \'n plant suig water uit die grond?', 'Which part of a plant takes water from the soil?', 'wortels', 'roots'),
    F('plant', 'Watter deel hou die plant regop?', 'Which part holds the plant up?', 'stam', 'stem'),
    F('plant', 'Watter deel maak kos met sonlig?', 'Which part makes food from sunlight?', 'blare', 'leaves'),
    F('plant', 'Watter deel word later \'n vrug?', 'Which part later becomes a fruit?', 'blom', 'flower'),
    F('plant', 'Wat groei tot \'n nuwe plant?', 'What grows into a new plant?', 'saad', 'seed'),
    F('kind', 'Watter diere het vere?', 'Which animals have feathers?', 'voëls', 'birds'),
    F('kind', '\'n Padda is \'n …', 'A frog is an …', 'amfibie', 'amphibian'),
    F('kind', '\'n Slang is \'n …', 'A snake is a …', 'reptiel', 'reptile'),
    F('kind', '\'n By is \'n …', 'A bee is an …', 'insek', 'insect'),
    F('kind', '\'n Haai is \'n …', 'A shark is a …', 'vis', 'fish'),
    F('kind', '\'n Dolfyn is \'n …', 'A dolphin is a …', 'soogdier', 'mammal', true),
    F('made', 'Wat maak bye?', 'What do bees make?', 'heuning', 'honey'),
    F('made', 'Wat gee \'n koei vir ons?', 'What does a cow give us?', 'melk', 'milk'),
    F('made', 'Wat lê \'n hen?', 'What does a hen lay?', 'eiers', 'eggs'),
    F('made', 'Wat gee \'n skaap vir ons?', 'What does a sheep give us?', 'wol', 'wool'),
    F('made', 'Wat maak \'n syworm?', 'What does a silkworm make?', 'sy', 'silk', true),
    F('baby', '\'n Baba-padda word \'n …', 'A baby frog is called a …', 'paddavis', 'tadpole'),
    F('baby', '\'n Baba-skaap word \'n …', 'A baby sheep is called a …', 'lam', 'lamb'),
    F('baby', '\'n Baba-koei word \'n …', 'A baby cow is called a …', 'kalf', 'calf'),
    F('baby', '\'n Baba-hen word \'n …', 'A baby hen is called a …', 'kuiken', 'chick'),
    F('baby', '\'n Ruspe verander in \'n …', 'A caterpillar turns into a …', 'skoenlapper', 'butterfly'),
  ],
};

const SPACE: Topic = {
  id: 'space',
  tap: 'knowTap',
  what: 'knowWhat',
  things: [
    T('sun', 'sun', 'son', 'sun'),
    T('moon', 'full-moon', 'maan', 'moon'),
    T('earth', 'globe-showing-europe-africa', 'aarde', 'Earth'),
    T('star', 'star', 'ster', 'star'),
    T('planet', 'ringed-planet', 'planeet', 'planet'),
    T('comet', 'comet', 'komeet', 'comet'),
    T('rocket', 'rocket', 'vuurpyl', 'rocket'),
    T('astronaut', 'astronaut', 'ruimtevaarder', 'astronaut'),
    T('telescope', 'telescope', 'teleskoop', 'telescope'),
    T('satellite', 'satellite', 'satelliet', 'satellite'),
    T('ufo', 'flying-saucer', 'vlieënde piering', 'flying saucer'),
    T('galaxy', 'milky-way', 'melkweg', 'galaxy'),
  ],
  facts: [
    F('planet', 'Watter planeet is die naaste aan die son?', 'Which planet is closest to the sun?', 'Mercurius', 'Mercury'),
    F('planet', 'Op watter planeet woon ons?', 'Which planet do we live on?', 'Aarde', 'Earth'),
    F('planet', 'Watter planeet word die Rooi Planeet genoem?', 'Which planet is called the Red Planet?', 'Mars', 'Mars'),
    F('planet', 'Watter planeet is die grootste?', 'Which planet is the biggest?', 'Jupiter', 'Jupiter'),
    F('planet', 'Watter planeet het groot ringe?', 'Which planet has big rings?', 'Saturnus', 'Saturn'),
    F('planet', 'Watter planeet is die warmste?', 'Which planet is the hottest?', 'Venus', 'Venus', true),
    F('planet', 'Watter planeet is die verste van die son?', 'Which planet is farthest from the sun?', 'Neptunus', 'Neptune', true),
    F('planet', 'Watter planeet is groenblou en lê amper op sy sy?', 'Which blue-green planet lies almost on its side?', 'Uranus', 'Uranus', true),
    F('sky', 'Wat gee ons bedags lig en warmte?', 'What gives us light and warmth in the day?', 'die son', 'the sun'),
    F('sky', 'Wat draai om die aarde?', 'What goes around the Earth?', 'die maan', 'the moon'),
    F('sky', 'Waarmee reis ruimtevaarders na die ruimte?', 'What do astronauts travel to space in?', '\'n vuurpyl', 'a rocket'),
    F('sky', 'Waarmee kyk ons na die sterre?', 'What do we use to look at the stars?', '\'n teleskoop', 'a telescope'),
    F('sky', 'Wat het \'n lang, gloeiende stert?', 'What has a long, glowing tail?', '\'n komeet', 'a comet'),
    F('sky', 'Wat skyn soos klein ligte in die nag?', 'What shines like tiny lights at night?', 'sterre', 'stars'),
  ],
};

const CARS: Topic = {
  id: 'cars',
  tap: 'knowTap',
  what: 'knowWhat',
  things: [
    T('car', 'automobile', 'motor', 'car'),
    T('wheel', 'wheel', 'wiel', 'wheel'),
    T('fuel', 'fuel-pump', 'petrolpomp', 'petrol pump'),
    T('battery', 'battery', 'battery', 'battery'),
    T('key', 'key', 'sleutel', 'key'),
    T('seat', 'seat', 'sitplek', 'seat'),
    T('door', 'door', 'deur', 'door'),
    T('window', 'window', 'venster', 'window'),
  ],
  facts: [
    F('part', 'Waarmee keer ons die motor?', 'What do we use to stop the car?', 'remme', 'brakes'),
    F('part', 'Waarmee draai ons die motor?', 'What do we use to steer the car?', 'stuurwiel', 'steering wheel'),
    F('part', 'Wat laat die motor ry?', 'What makes the car go?', 'enjin', 'engine'),
    F('part', 'Wat dra ons om veilig in die motor te wees?', 'What do we wear to stay safe in the car?', 'veiligheidsgordel', 'seat belt'),
    F('part', 'Waarmee sien ons in die nag?', 'What do we see with at night?', 'koplampe', 'headlights'),
    F('part', 'Wat vee die reën van die ruit af?', 'What wipes the rain off the windscreen?', 'ruitveërs', 'wipers'),
    F('part', 'Wat druk jy om hard te toeter?', 'What do you press to make a loud beep?', 'toeter', 'horn'),
    F('part', 'Waar gaan die petrol in?', 'Where does the petrol go?', 'brandstoftenk', 'fuel tank'),
    F('part', 'Wat gee krag om die enjin te begin?', 'What gives power to start the engine?', 'battery', 'battery'),
    F('part', 'Wat dra die rook weg?', 'What carries the smoke away?', 'uitlaatpyp', 'exhaust pipe'),
    F('part', 'Watter rubber rol op die pad?', 'Which rubber parts roll on the road?', 'bande', 'tyres'),
    F('part', 'Waarmee sien jy agter jou?', 'What lets you see behind you?', 'spieël', 'mirror', true),
    F('part', 'Wat verander die ratte van die enjin?', 'What changes the gears of the engine?', 'ratkas', 'gearbox', true),
  ],
};

const GEO: Topic = {
  id: 'geo',
  tap: 'knowTapFlag',
  what: 'knowWhatFlag',
  things: [
    FL('za', 'Suid-Afrika', 'South Africa'),
    FL('nl', 'Nederland', 'the Netherlands'),
    FL('fr', 'Frankryk', 'France'),
    FL('de', 'Duitsland', 'Germany'),
    FL('it', 'Italië', 'Italy'),
    FL('jp', 'Japan', 'Japan'),
    FL('se', 'Swede', 'Sweden'),
    FL('ru', 'Rusland', 'Russia'),
    FL('ng', 'Nigerië', 'Nigeria'),
    FL('br', 'Brasilië', 'Brazil'),
    FL('in', 'Indië', 'India'),
    FL('cn', 'China', 'China'),
    FL('ca', 'Kanada', 'Canada'),
    FL('mx', 'Meksiko', 'Mexico'),
    FL('gb', 'die Verenigde Koninkryk', 'the United Kingdom'),
    FL('us', 'die Verenigde State', 'the United States'),
  ],
  facts: [
    F('continent', 'Op watter vasteland woon ons?', 'Which continent do we live on?', 'Afrika', 'Africa'),
    F('continent', 'Watter vasteland is die koudste?', 'Which continent is the coldest?', 'Antarktika', 'Antarctica'),
    F('continent', 'Watter vasteland is die grootste?', 'Which continent is the biggest?', 'Asië', 'Asia'),
    F('continent', 'Op watter vasteland lê Egipte?', 'Which continent is Egypt on?', 'Afrika', 'Africa'),
    F('continent', 'Op watter vasteland lê Brasilië?', 'Which continent is Brazil on?', 'Suid-Amerika', 'South America'),
    F('continent', 'Op watter vasteland lê Frankryk?', 'Which continent is France on?', 'Europa', 'Europe'),
    F('continent', 'Op watter vasteland lê Japan?', 'Which continent is Japan on?', 'Asië', 'Asia'),
    F('continent', 'Op watter vasteland lê Kanada?', 'Which continent is Canada on?', 'Noord-Amerika', 'North America'),
    F('continent', 'Op watter vasteland woon kangaroes in die wild?', 'Which continent do kangaroos live on in the wild?', 'Australië', 'Australia'),
    F('country', 'In watter land woon ons?', 'Which country do we live in?', 'Suid-Afrika', 'South Africa'),
    F('country', 'Watter land het die piramides?', 'Which country has the pyramids?', 'Egipte', 'Egypt'),
    F('country', 'Watter land is die land van die kangaroes?', 'Which country is the land of the kangaroos?', 'Australië', 'Australia'),
    F('country', 'Watter land word die land van die opkomende son genoem?', 'Which country is called the land of the rising sun?', 'Japan', 'Japan'),
    F('country', 'Watter land het die Groot Muur?', 'Which country has the Great Wall?', 'China', 'China'),
    F('country', 'In watter land is die Eiffeltoring?', 'In which country is the Eiffel Tower?', 'Frankryk', 'France'),
    F('country', 'Watter land lyk soos \'n stewel?', 'Which country is shaped like a boot?', 'Italië', 'Italy', true),
    F('country', 'In watter land is Big Ben?', 'In which country is Big Ben?', 'die Verenigde Koninkryk', 'the United Kingdom', true),
    F('capital', 'Wat is die hoofstad van Frankryk?', 'What is the capital of France?', 'Parys', 'Paris'),
    F('capital', 'Wat is die hoofstad van Engeland?', 'What is the capital of England?', 'Londen', 'London'),
    F('capital', 'Wat is die hoofstad van Egipte?', 'What is the capital of Egypt?', 'Kaïro', 'Cairo'),
    F('capital', 'Wat is die hoofstad van Kenia?', 'What is the capital of Kenya?', 'Nairobi', 'Nairobi'),
    F('capital', 'Wat is die hoofstad van Namibië?', 'What is the capital of Namibia?', 'Windhoek', 'Windhoek'),
    F('capital', 'Wat is die hoofstad van Duitsland?', 'What is the capital of Germany?', 'Berlyn', 'Berlin'),
    F('capital', 'Wat is die hoofstad van Italië?', 'What is the capital of Italy?', 'Rome', 'Rome'),
    F('capital', 'Wat is die hoofstad van Japan?', 'What is the capital of Japan?', 'Tokio', 'Tokyo'),
    F('capital', 'Wat is die hoofstad van Spanje?', 'What is the capital of Spain?', 'Madrid', 'Madrid'),
    F('capital', 'Wat is die hoofstad van Australië?', 'What is the capital of Australia?', 'Kanberra', 'Canberra', true),
    F('capital', 'Wat is die hoofstad van China?', 'What is the capital of China?', 'Beijing', 'Beijing', true),
  ],
};

export const TOPICS: Topic[] = [BODY, NATURE, SPACE, CARS, GEO, SCIENCE, SA, LIFE, ANIMALS, EARTH, HISTORY, CULTURE, MUSIC, LANGUAGE, WORDS, ZULU, MEASURE, SHAPES, ART, MAPS];

/** The questions of the older grades, by topic (know/up-*.ts). */
const UPPER: Record<string, Upper[]> = { science: UP_SCIENCE, animals: UP_ANIMALS, life: UP_LIFE, earth: UP_EARTH, body: UP_BODY, nature: UP_NATURE, space: UP_SPACE };
for (const tp of TOPICS) if (UPPER[tp.id]?.length) tp.upper = UPPER[tp.id];

export const topic = (id: Topic['id']): Topic => TOPICS.find((x) => x.id === id)!;

/** Every sentence and name that is read out, for the voice. */
export function knowledgeClips(lang: Lang): string[] {
  const out = new Set<string>();
  for (const tp of TOPICS) {
    for (const x of tp.things) out.add(x[lang]);
    for (const f of tp.facts) {
      out.add(f.q[lang]);
      out.add(f.a[lang]);
    }
    for (const u of tp.upper ?? []) {
      out.add(u.q[lang]);
      out.add(u.a[lang]);
    }
  }
  return [...out];
}

/** The pictures of the picture set that the topics use. */
export function knowledgePics(): string[] {
  return [...new Set(TOPICS.flatMap((tp) => tp.things.map((x) => x.pic).filter((p): p is string => Boolean(p))))];
}

/** Pictures used by the word search, kept here so that they are copied with the others. */
export const SEARCH_PICS = ['magnifying-glass-tilted-right'];
