// The picture vocabulary: every word has a picture, an Afrikaans word and an
// English word. `pic` is the name of the picture in the Noto Emoji set
// (Apache-2.0), copied into public/pics/ by scripts/copy-assets.mjs.
export interface Word {
  id: string;
  pic: string;
  af: string;
  en: string;
}

const W = (id: string, pic: string, af: string, en: string): Word => ({ id, pic, af, en });

export const WORDS: Word[] = [
  // Animals of the bush and the coast
  W('lion', 'lion', 'leeu', 'lion'),
  W('elephant', 'elephant', 'olifant', 'elephant'),
  W('giraffe', 'giraffe', 'kameelperd', 'giraffe'),
  W('zebra', 'zebra', 'sebra', 'zebra'),
  W('rhino', 'rhinoceros', 'renoster', 'rhino'),
  W('hippo', 'hippopotamus', 'seekoei', 'hippo'),
  W('leopard', 'leopard', 'luiperd', 'leopard'),
  W('monkey', 'monkey', 'aap', 'monkey'),
  W('crocodile', 'crocodile', 'krokodil', 'crocodile'),
  W('penguin', 'penguin', 'pikkewyn', 'penguin'),
  W('flamingo', 'flamingo', 'flamink', 'flamingo'),
  W('owl', 'owl', 'uil', 'owl'),
  W('tortoise', 'turtle', 'skilpad', 'tortoise'),
  W('otter', 'otter', 'otter', 'otter'),
  W('dolphin', 'dolphin', 'dolfyn', 'dolphin'),
  W('whale', 'spouting-whale', 'walvis', 'whale'),
  W('shark', 'shark', 'haai', 'shark'),
  W('snake', 'snake', 'slang', 'snake'),
  W('tiger', 'tiger', 'tier', 'tiger'),
  // Animals at home and on the farm
  W('cat', 'cat', 'kat', 'cat'),
  W('dog', 'dog', 'hond', 'dog'),
  W('horse', 'horse', 'perd', 'horse'),
  W('pig', 'pig', 'vark', 'pig'),
  W('rabbit', 'rabbit', 'konyn', 'rabbit'),
  W('goat', 'goat', 'bok', 'goat'),
  W('sheep', 'ewe', 'skaap', 'sheep'),
  W('cow', 'cow', 'koei', 'cow'),
  W('duck', 'duck', 'eend', 'duck'),
  W('chicken', 'chicken', 'hoender', 'chicken'),
  W('chick', 'baby-chick', 'kuiken', 'chick'),
  W('mouse', 'mouse', 'muis', 'mouse'),
  W('frog', 'frog', 'padda', 'frog'),
  // Small creatures and the sea
  W('fish', 'fish', 'vis', 'fish'),
  W('octopus', 'octopus', 'seekat', 'octopus'),
  W('squid', 'squid', 'inkvis', 'squid'),
  W('crab', 'crab', 'krap', 'crab'),
  W('bee', 'honeybee', 'by', 'bee'),
  W('butterfly', 'butterfly', 'skoenlapper', 'butterfly'),
  W('snail', 'snail', 'slak', 'snail'),
  W('spider', 'spider', 'spinnekop', 'spider'),
  W('ant', 'ant', 'mier', 'ant'),
  W('insect', 'cricket', 'insek', 'insect'),
  W('buzz', 'mosquito', 'zoem', 'buzz'),
  // Food
  W('apple', 'red-apple', 'appel', 'apple'),
  W('banana', 'banana', 'piesang', 'banana'),
  W('carrot', 'carrot', 'wortel', 'carrot'),
  W('egg', 'egg', 'eier', 'egg'),
  W('tomato', 'tomato', 'tamatie', 'tomato'),
  W('watermelon', 'watermelon', 'waatlemoen', 'watermelon'),
  W('strawberry', 'strawberry', 'aarbei', 'strawberry'),
  W('grapes', 'grapes', 'druiwe', 'grapes'),
  W('orange', 'tangerine', 'lemoen', 'orange'),
  W('pineapple', 'pineapple', 'pynappel', 'pineapple'),
  W('pear', 'pear', 'peer', 'pear'),
  W('lemon', 'lemon', 'suurlemoen', 'lemon'),
  W('bread', 'bread', 'brood', 'bread'),
  W('cheese', 'cheese-wedge', 'kaas', 'cheese'),
  W('milk', 'glass-of-milk', 'melk', 'milk'),
  W('juice', 'beverage-box', 'sap', 'juice'),
  W('ice', 'ice', 'ys', 'ice'),
  W('cake', 'birthday-cake', 'koek', 'cake'),
  // Things
  W('ball', 'soccer-ball', 'bal', 'ball'),
  W('bucket', 'bucket', 'emmer', 'bucket'),
  W('gift', 'wrapped-gift', 'geskenk', 'gift'),
  W('coat', 'coat', 'jas', 'coat'),
  W('hat', 'top-hat', 'hoed', 'hat'),
  W('shoe', 'running-shoe', 'skoen', 'shoe'),
  W('sock', 'socks', 'sokkie', 'sock'),
  W('bicycle', 'bicycle', 'fiets', 'bicycle'),
  W('car', 'automobile', 'motor', 'car'),
  W('van', 'minibus', 'bussie', 'van'),
  W('bus', 'bus', 'bus', 'bus'),
  W('train', 'locomotive', 'trein', 'train'),
  W('boat', 'sailboat', 'boot', 'boat'),
  W('plane', 'airplane', 'vliegtuig', 'aeroplane'),
  W('rocket', 'rocket', 'vuurpyl', 'rocket'),
  W('door', 'door', 'deur', 'door'),
  W('house', 'house', 'huis', 'house'),
  W('key', 'key', 'sleutel', 'key'),
  W('box', 'package', 'boks', 'box'),
  W('book', 'blue-book', 'boek', 'book'),
  W('pencil', 'pencil', 'potlood', 'pencil'),
  W('chair', 'chair', 'stoel', 'chair'),
  W('bed', 'bed', 'bed', 'bed'),
  W('bell', 'bell', 'klok', 'bell'),
  W('drum', 'drum', 'trom', 'drum'),
  W('balloon', 'balloon', 'ballon', 'balloon'),
  W('kite', 'kite', 'vlieër', 'kite'),
  W('teddy', 'teddy-bear', 'teddiebeer', 'teddy bear'),
  W('yoyo', 'yo-yo', 'jojo', 'yo-yo'),
  W('umbrella', 'umbrella', 'sambreel', 'umbrella'),
  W('web', 'spider-web', 'spinnerak', 'web'),
  W('xray', 'x-ray', 'x-straal', 'x-ray'),
  // People and the body
  W('nose', 'nose', 'neus', 'nose'),
  W('tooth', 'tooth', 'tand', 'tooth'),
  W('queen', 'princess', 'koningin', 'queen'),
  W('cowboy', 'cowboy-hat-face', 'cowboy', 'cowboy'),
  W('quiz', 'red-question-mark', 'quiz', 'quiz'),
  W('heart', 'red-heart', 'hart', 'heart'),
  // Nature and the sky
  W('sun', 'sun', 'son', 'sun'),
  W('moon', 'crescent-moon', 'maan', 'moon'),
  W('star', 'star', 'ster', 'star'),
  W('cloud', 'cloud', 'wolk', 'cloud'),
  W('rainbow', 'rainbow', 'reënboog', 'rainbow'),
  W('tree', 'deciduous-tree', 'boom', 'tree'),
  W('flower', 'tulip', 'blom', 'flower'),
];

export const WORD_BY_ID: ReadonlyMap<string, Word> = new Map(WORDS.map((w) => [w.id, w]));

export function word(id: string): Word {
  const w = WORD_BY_ID.get(id);
  if (!w) throw new Error(`Unknown word: ${id}`);
  return w;
}

/** Pictures used by the app that are not words (buttons, shapes, decorations). */
export const EXTRA_PICS = [
  'red-circle', 'blue-circle', 'green-circle', 'yellow-circle', 'orange-circle', 'purple-circle',
  'red-square', 'blue-square', 'green-square', 'yellow-square', 'orange-square', 'purple-square',
  'red-triangle-pointed-up', 'large-blue-diamond', 'large-orange-diamond',
  'glowing-star', 'trophy', 'party-popper', 'locked', 'gear', 'speaker-high-volume',
  'palm-tree', 'construction', 'building-construction', 'check-mark-button', 'stopwatch', 'unlocked',
  'abacus', 'puzzle-piece', 'pencil', 'input-numbers', 'heavy-equals-sign',
] as const;
