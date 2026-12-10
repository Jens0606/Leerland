// isiZulu basics for children who do not speak it: each word is asked both ways
// (say it in isiZulu / what does it mean). The things are named in af/en only.
import { F, T, type Fact, type Topic } from '../knowledge-kit';

// [isiZulu, af, en, hard?]
type W = [string, string, string, boolean?];

/** "How do you say X in isiZulu?" (set) and "What does Y mean?" (set + '-m') */
const words = (set: string, list: W[]): Fact[] =>
  list.flatMap(([zu, af, en, hard]) => [
    F(set, `Hoe sê jy "${af}" in isiZulu?`, `How do you say "${en}" in isiZulu?`, zu, zu, hard),
    F(`${set}-m`, `Wat beteken "${zu}" in isiZulu?`, `What does "${zu}" mean in isiZulu?`, af, en, hard),
  ]);

const ANIMALS: W[] = [
  ['inja', 'hond', 'dog'],
  ['ikati', 'kat', 'cat'],
  ['inkomo', 'koei', 'cow'],
  ['imbuzi', 'bok', 'goat'],
  ['ingwe', 'luiperd', 'leopard'],
  ['ibhubesi', 'leeu', 'lion'],
  ['indlovu', 'olifant', 'elephant'],
  ['inyoni', 'voël', 'bird'],
  ['inyathi', 'buffel', 'buffalo', true],
  ['inyoka', 'slang', 'snake'],
  ['ihhashi', 'perd', 'horse'],
  ['ingulube', 'vark', 'pig'],
  ['imvu', 'skaap', 'sheep'],
  ['inkukhu', 'hoender', 'chicken'],
  ['inhlanzi', 'vis', 'fish'],
  ['idube', 'sebra', 'zebra', true],
  ['indlulamithi', 'kameelperd', 'giraffe', true],
  ['imvubu', 'seekoei', 'hippo', true],
  ['ingwenya', 'krokodil', 'crocodile', true],
  ['inkawu', 'aap', 'monkey', true],
];

const GREETINGS: W[] = [
  ['Sawubona', 'hallo (vir een persoon)', 'hello (to one person)'],
  ['Sanibonani', 'hallo (vir baie mense)', 'hello (to many people)', true],
  ['Hamba kahle', 'totsiens (vir die een wat loop)', 'goodbye (to the one who is leaving)'],
  ['Sala kahle', 'totsiens (vir die een wat bly)', 'goodbye (to the one who is staying)', true],
  ['Ngiyabonga', 'dankie', 'thank you'],
  ['Yebo', 'ja', 'yes'],
  ['Cha', 'nee', 'no'],
  ['Ngiyacela', 'asseblief', 'please', true],
  ['Uxolo', 'jammer', 'sorry', true],
];

const PHRASES: W[] = [
  ['Unjani?', 'Hoe gaan dit?', 'How are you?'],
  ['Ngikhona', 'Dit gaan goed met my.', 'I am well.'],
  ['Ngubani igama lakho?', 'Wat is jou naam?', 'What is your name?', true],
  ['Ngiyakuthanda', 'Ek is lief vir jou.', 'I love you.'],
  ['Ngiyaqonda', 'Ek verstaan.', 'I understand.', true],
  ['Angiqondi', 'Ek verstaan nie.', 'I do not understand.', true],
  ['Ngicela amanzi', 'Ek vra asseblief water.', 'Water, please.'],
  ['Ngiyabonga kakhulu', 'Baie dankie.', 'Thank you very much.', true],
];

const NUMBERS: W[] = [
  ['kunye', '1', '1'],
  ['kubili', '2', '2'],
  ['kuthathu', '3', '3'],
  ['kune', '4', '4'],
  ['kuhlanu', '5', '5'],
  ['isithupha', '6', '6', true],
  ['isikhombisa', '7', '7', true],
  ['isishiyagalombili', '8', '8', true],
  ['isishiyagalolunye', '9', '9', true],
  ['ishumi', '10', '10'],
];

const COLOURS: W[] = [
  ['bomvu', 'rooi', 'red'],
  ['mhlophe', 'wit', 'white'],
  ['mnyama', 'swart', 'black'],
  ['luhlaza', 'groen', 'green', true],
  ['nsundu', 'bruin', 'brown', true],
];

const FAMILY: W[] = [
  ['umama', 'ma', 'mum'],
  ['ubaba', 'pa', 'dad'],
  ['ugogo', 'ouma', 'grandmother'],
  ['umkhulu', 'oupa', 'grandfather'],
  ['umfowethu', 'my broer', 'my brother', true],
  ['udadewethu', 'my suster', 'my sister', true],
  ['umfana', 'seun', 'boy'],
  ['intombazane', 'meisie', 'girl', true],
];

const BODY: W[] = [
  ['ikhanda', 'kop', 'head'],
  ['iso', 'oog', 'eye'],
  ['indlebe', 'oor', 'ear'],
  ['ikhala', 'neus', 'nose'],
  ['umlomo', 'mond', 'mouth'],
  ['izinyo', 'tand', 'tooth'],
  ['isandla', 'hand', 'hand'],
  ['unyawo', 'voet', 'foot', true],
  ['ingalo', 'arm', 'arm', true],
  ['isisu', 'maag', 'stomach', true],
  ['inhliziyo', 'hart', 'heart', true],
  ['ulimi', 'tong', 'tongue', true],
];

const FOOD: W[] = [
  ['amanzi', 'water', 'water'],
  ['ubisi', 'melk', 'milk'],
  ['itiye', 'tee', 'tea'],
  ['isinkwa', 'brood', 'bread'],
  ['iqanda', 'eier', 'egg'],
  ['inyama', 'vleis', 'meat'],
  ['umbila', 'mielies', 'maize'],
  ['uphuthu', 'krummelpap', 'crumbly pap', true],
  ['ibhanana', 'piesang', 'banana'],
  ['iapula', 'appel', 'apple'],
  ['ushukela', 'suiker', 'sugar'],
  ['usawoti', 'sout', 'salt'],
  ['utamatisi', 'tamatie', 'tomato', true],
  ['ukherothi', 'wortel', 'carrot', true],
  ['amazambane', 'aartappels', 'potatoes', true],
  ['iklabishi', 'kool', 'cabbage', true],
];

const DAYS: W[] = [
  ['Msombuluko', 'Maandag', 'Monday'],
  ['Lwesibili', 'Dinsdag', 'Tuesday'],
  ['Lwesithathu', 'Woensdag', 'Wednesday', true],
  ['Lwesine', 'Donderdag', 'Thursday', true],
  ['Lwesihlanu', 'Vrydag', 'Friday'],
  ['Mgqibelo', 'Saterdag', 'Saturday', true],
  ['Sonto', 'Sondag', 'Sunday'],
];

const THINGS: W[] = [
  ['ibhuku', 'boek', 'book'],
  ['ipenseli', 'potlood', 'pencil'],
  ['indlu', 'huis', 'house'],
  ['isitulo', 'stoel', 'chair'],
  ['itafula', 'tafel', 'table'],
  ['umnyango', 'deur', 'door', true],
  ['imoto', 'motor', 'car'],
  ['isikole', 'skool', 'school'],
  ['ibhola', 'bal', 'ball'],
  ['ilanga', 'son', 'sun'],
  ['inkanyezi', 'ster', 'star', true],
  ['isihlahla', 'boom', 'tree', true],
  ['imvula', 'reën', 'rain', true],
  ['intaba', 'berg', 'mountain', true],
];

export const ZULU: Topic = {
  id: 'zulu',
  tap: 'knowTap',
  what: 'knowWhat',
  things: [
    T('dog', 'dog-face', 'hond', 'dog'),
    T('cat', 'cat-face', 'kat', 'cat'),
    T('cow', 'cow', 'koei', 'cow'),
    T('goat', 'goat', 'bok', 'goat'),
    T('leopard', 'leopard', 'luiperd', 'leopard'),
    T('lion', 'lion', 'leeu', 'lion'),
    T('elephant', 'elephant', 'olifant', 'elephant'),
    T('bird', 'bird', 'voël', 'bird'),
    T('snake', 'snake', 'slang', 'snake'),
    T('horse', 'horse', 'perd', 'horse'),
    T('pig', 'pig', 'vark', 'pig'),
    T('fish', 'fish', 'vis', 'fish'),
    T('zebra', 'zebra', 'sebra', 'zebra'),
    T('giraffe', 'giraffe', 'kameelperd', 'giraffe'),
    T('crocodile', 'crocodile', 'krokodil', 'crocodile'),
    T('monkey', 'monkey', 'aap', 'monkey'),
    T('hippo', 'hippopotamus', 'seekoei', 'hippo'),
    T('rooster', 'rooster', 'haan', 'rooster'),
    T('eye', 'eye', 'oog', 'eye'),
    T('ear', 'ear', 'oor', 'ear'),
    T('nose', 'nose', 'neus', 'nose'),
    T('mouth', 'mouth', 'mond', 'mouth'),
    T('tooth', 'tooth', 'tand', 'tooth'),
    T('tongue', 'tongue', 'tong', 'tongue'),
    T('foot', 'foot', 'voet', 'foot'),
    T('banana', 'banana', 'piesang', 'banana'),
    T('bread', 'bread', 'brood', 'bread'),
    T('milk', 'glass-of-milk', 'melk', 'milk'),
    T('egg', 'egg', 'eier', 'egg'),
    T('carrot', 'carrot', 'wortel', 'carrot'),
    T('tomato', 'tomato', 'tamatie', 'tomato'),
    T('house', 'house', 'huis', 'house'),
    T('book', 'open-book', 'boek', 'book'),
    T('pencil', 'pencil', 'potlood', 'pencil'),
    T('car', 'automobile', 'motor', 'car'),
    T('chair', 'chair', 'stoel', 'chair'),
    T('door', 'door', 'deur', 'door'),
    T('sun', 'sun', 'son', 'sun'),
    T('star', 'star', 'ster', 'star'),
  ],
  facts: [
    ...words('zu-animal', ANIMALS),
    ...words('zu-greeting', GREETINGS),
    ...words('zu-phrase', PHRASES),
    ...words('zu-number', NUMBERS),
    ...words('zu-colour', COLOURS),
    ...words('zu-family', FAMILY),
    ...words('zu-body', BODY),
    ...words('zu-food', FOOD),
    ...words('zu-day', DAYS),
    ...words('zu-thing', THINGS),
  ],
};
