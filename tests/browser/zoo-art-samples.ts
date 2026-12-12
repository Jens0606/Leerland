// Sample species for the zoo art sheet and the tests: [id, shape, size, body colour, accent].
import type { AnimalLook } from '../../src/zoo/art';

type Row = [string, string, 1 | 2 | 3 | 4, string, string];

const ROWS: Row[] = [
  // big cats and cats
  ['african-lion', 'bigcat', 3, '#d9a441', '#7a4a1c'], ['lioness', 'bigcat', 3, '#d9aa55', '#7a4a1c'], ['bengal-tiger', 'bigcat', 3, '#e8832a', '#241608'], ['leopard', 'bigcat', 3, '#e0b050', '#3a2810'],
  ['cheetah', 'bigcat', 3, '#e3b866', '#3a2a14'], ['snow-leopard', 'bigcat', 3, '#cfd2d4', '#4a4a50'], ['black-panther', 'bigcat', 3, '#2a2a30', '#3c3c46'], ['jaguar', 'bigcat', 3, '#d9a040', '#2a1a0c'],
  ['cougar', 'bigcat', 3, '#c9a272', '#8a6a4a'], ['serval', 'cat', 2, '#e0b060', '#2a1c10'], ['caracal', 'cat', 2, '#c08a50', '#2a1c10'], ['lynx', 'cat', 2, '#c4a070', '#2a1c10'], ['ocelot', 'cat', 2, '#d8b070', '#3a2410'], ['wildcat', 'cat', 1, '#a89070', '#4a3a28'],
  // bears
  ['brown-bear', 'bear', 4, '#7a4a28', '#4a2a14'], ['polar-bear', 'bear', 4, '#f2f0ea', '#cfd8e0'], ['giant-panda', 'bear', 3, '#f6f4ee', '#1e1e22'], ['black-bear', 'bear', 3, '#2a2420', '#4a3e30'], ['sun-bear', 'bear', 2, '#2a2420', '#d8b060'],
  // hoofed
  ['plains-zebra', 'hoofed', 3, '#f4f2ea', '#1c1c20'], ['horse', 'hoofed', 3, '#9a5a2c', '#2a1a10'], ['donkey', 'hoofed', 3, '#9a9aa4', '#3a3a40'], ['reindeer', 'hoofed', 3, '#8a6a4a', '#e8e0d0'], ['moose', 'hoofed', 4, '#5a3a28', '#3a2418'],
  ['red-deer', 'hoofed', 3, '#a8743c', '#f4e8d0'], ['fallow-deer', 'hoofed', 3, '#b88a50', '#fff6e0'], ['wildebeest', 'hoofed', 3, '#5a5a60', '#2a2a30'], ['american-bison', 'hoofed', 4, '#4a3020', '#2a1a10'], ['yak', 'hoofed', 3, '#3a2a22', '#2a1a10'],
  ['cow', 'hoofed', 3, '#f6f2ea', '#2a2420'], ['mountain-goat', 'hoofed', 2, '#ece6d8', '#8a7a60'], ['ibex', 'hoofed', 2, '#9a8062', '#3a2a1a'], ['sheep', 'hoofed', 2, '#f0ece4', '#3a3028'], ['bighorn-ram', 'hoofed', 3, '#a08a6a', '#3a2a1a'],
  ['okapi', 'hoofed', 3, '#5a3828', '#f4f0e6'], ['impala', 'hoofed', 2, '#b87a40', '#2a1c10'], ['springbok', 'hoofed', 2, '#c89050', '#6a3a1c'], ['gemsbok-oryx', 'hoofed', 3, '#b8a58a', '#2a1c10'], ['greater-kudu', 'hoofed', 3, '#8a7a6a', '#f0ece0'], ['eland', 'hoofed', 3, '#b89a6a', '#4a3a28'], ['gazelle', 'hoofed', 2, '#c8985a', '#5a3a1c'],
  ['giraffe', 'tall', 4, '#e8b850', '#8a5020'],
  ['african-elephant', 'elephant', 4, '#9a9ea6', '#f0e8d8'], ['asian-elephant', 'elephant', 4, '#8a8c92', '#f0e8d8'], ['woolly-mammoth', 'elephant', 4, '#6a4a30', '#f0e8d8'],
  ['white-rhino', 'rhino', 4, '#8e949c', '#d9d2c0'], ['indian-rhino', 'rhino', 4, '#7e8288', '#d9d2c0'], ['hippo', 'hippo', 4, '#8a7a98', '#e8a8b0'], ['pygmy-hippo', 'hippo', 3, '#6a6a7a', '#e8a8b0'],
  ['domestic-pig', 'pig', 2, '#f4a8b4', '#ee94a2'], ['warthog', 'pig', 2, '#8a6a50', '#d8c8a8'], ['wild-boar', 'pig', 2, '#5a4a3c', '#2a2018'], ['malayan-tapir', 'pig', 3, '#2a2a2e', '#f2f0ea'], ['peccary', 'pig', 2, '#6a5a4a', '#d8d0c0'],
  ['grey-wolf', 'dog', 2, '#8a8a8e', '#4a4a50'], ['arctic-fox', 'dog', 1, '#f6f6f6', '#dde4ea'], ['red-fox', 'dog', 2, '#d9702a', '#2a1a10'], ['fennec-fox', 'dog', 1, '#e8cfa0', '#8a6a40'], ['spotted-hyena', 'dog', 2, '#b8a070', '#4a3a28'], ['dingo', 'dog', 2, '#d8a060', '#8a5a2a'],
  ['painted-dog', 'dog', 2, '#c89a50', '#2a1c10'], ['raccoon', 'dog', 1, '#8a8a8a', '#2a2a2a'], ['dog', 'dog', 2, '#a8703c', '#6a4424'],
  ['bactrian-camel', 'camel', 4, '#c8a060', '#8a6a30'], ['dromedary', 'camel', 4, '#d4aa6a', '#8a6a30'], ['llama', 'camel', 3, '#e4d2b0', '#8a6a30'], ['alpaca', 'camel', 2, '#f0e6d0', '#8a6a30'], ['vicuna', 'camel', 2, '#c8a070', '#8a6a30'],
  ['river-otter', 'otter', 2, '#7a5a3a', '#e8d8c0'], ['sea-otter', 'otter', 2, '#5a4030', '#e8d8c0'], ['mongoose', 'otter', 1, '#9a8a6a', '#5a4a3a'], ['badger', 'otter', 2, '#5a5a5e', '#f4f4f4'], ['skunk', 'otter', 1, '#2a2a2a', '#ffffff'],
  ['red-squirrel', 'rodent', 1, '#b8703c', '#f0e0c0'], ['beaver', 'rodent', 2, '#7a4a2a', '#4a3020'], ['capybara', 'rodent', 2, '#a07850', '#6a4a2a'], ['porcupine', 'rodent', 2, '#5a4a3a', '#e8dcc0'], ['hedgehog', 'rodent', 1, '#8a6a4a', '#e8d8b8'], ['rabbit', 'rodent', 1, '#d8c4a8', '#f4ece0'], ['chinchilla', 'rodent', 1, '#a0a4a8', '#e8e8ec'],
  ['wombat', 'marsupial', 2, '#8a7a6a', '#5a4a3a'], ['tasmanian-devil', 'marsupial', 2, '#2a2a2e', '#ffffff'],
];

const OTHER: Row[] = [
  ['vervet-monkey', 'primate', 2, '#9a9a8a', '#3a3a3a'], ['mandrill', 'primate', 2, '#6a5a3a', '#4a78c8'], ['ring-tailed-lemur', 'primate', 2, '#9a9aa0', '#1a1a1a'], ['capuchin', 'primate', 2, '#c8a070', '#3a2a1a'],
  ['gorilla', 'ape', 4, '#2e2e34', '#9a9aa0'], ['chimpanzee', 'ape', 3, '#2a2420', '#c8a080'], ['orangutan', 'ape', 3, '#c8601e', '#8a3a10'], ['gibbon', 'ape', 2, '#3a3028', '#e8dcc0'],
  ['three-toed-sloth', 'sloth', 2, '#9a8a6a', '#3a2a1a'], ['red-kangaroo', 'marsupial', 3, '#c8703a', '#e8c8a0'], ['koala', 'marsupial', 2, '#8a8a90', '#e8e0d8'], ['quokka', 'marsupial', 1, '#a08060', '#e8d0b0'],
  ['scarlet-macaw', 'bird', 2, '#d83a30', '#2a68c8'], ['toco-toucan', 'bird', 2, '#1e1e24', '#f08a20'], ['barn-owl', 'bird', 2, '#c8a060', '#f4ead0'], ['bald-eagle', 'bird', 3, '#5a3a22', '#f6f6f6'], ['cockatoo', 'bird', 2, '#f6f6f2', '#f2d23a'], ['hummingbird', 'bird', 1, '#2aa86a', '#d83a50'], ['kookaburra', 'bird', 2, '#8a6a4a', '#f4ead0'],
  ['ostrich', 'bigbird', 4, '#26262a', '#f4f4f0'], ['emu', 'bigbird', 4, '#8a6a4a', '#6a4a30'], ['cassowary', 'bigbird', 3, '#1e1e24', '#2a78c8'],
  ['greater-flamingo', 'waterbird', 3, '#f08aa0', '#e86a8a'], ['pelican', 'waterbird', 3, '#f4f2ea', '#e8a850'], ['mute-swan', 'waterbird', 3, '#fbfbf6', '#f28a1e'], ['mallard-duck', 'waterbird', 1, '#8a6a4a', '#2a8a4a'], ['grey-heron', 'waterbird', 3, '#a0a8b0', '#e8a030'],
  ['emperor-penguin', 'penguin', 3, '#22262e', '#f2a22a'], ['macaroni-penguin', 'penguin', 2, '#22262e', '#f2c22a'], ['adelie-penguin', 'penguin', 2, '#22262e', '#f2f2f2'], ['african-penguin', 'penguin', 2, '#22262e', '#f2f2f2'],
  ['green-iguana', 'reptile', 2, '#6aa83a', '#3a7a28'], ['veiled-chameleon', 'reptile', 2, '#5ab048', '#f2c83a'], ['komodo-dragon', 'reptile', 3, '#7a6a4a', '#5a4a30'], ['leopard-gecko', 'reptile', 1, '#e8c860', '#5a3a1a'], ['frilled-lizard', 'reptile', 2, '#a08a5a', '#e8602a'],
  ['king-cobra', 'snake', 3, '#6a5a2a', '#2a2214'], ['burmese-python', 'snake', 3, '#9a8a4a', '#4a3a1a'], ['rattlesnake', 'snake', 2, '#b09a68', '#5a4a2a'], ['coral-snake', 'snake', 2, '#d83a30', '#1a1a1a'],
  ['nile-crocodile', 'croc', 4, '#5a7a3a', '#3a5a2a'], ['alligator', 'croc', 4, '#3a5a3a', '#2a4a2a'], ['gharial', 'croc', 4, '#7a8a5a', '#4a5a3a'],
  ['giant-tortoise', 'turtle', 3, '#8a7a4a', '#a89a6a'], ['green-sea-turtle', 'turtle', 3, '#5a7a3a', '#8aa860'],
  ['clownfish', 'fish', 1, '#f2762a', '#f6f6f6'], ['royal-angelfish', 'fish', 1, '#3a68c8', '#f2d23a'], ['blue-tang', 'fish', 1, '#2a68d8', '#f6d23a'], ['pufferfish', 'fish', 1, '#d8b858', '#8a6a2a'], ['moon-jellyfish', 'fish', 2, '#d8c8f0', '#f0e0ff'], ['octopus', 'fish', 2, '#d8503a', '#f08a60'], ['seahorse', 'fish', 1, '#f2b82a', '#d88a1a'], ['manta-ray', 'fish', 4, '#3a4658', '#e8eef4'], ['starfish', 'fish', 1, '#f0602a', '#f2a07a'],
  ['great-white-shark', 'shark', 4, '#7a8694', '#f4f2ea'], ['hammerhead-shark', 'shark', 4, '#7a8694', '#f4f2ea'], ['whale-shark', 'shark', 4, '#4a6a88', '#fffbe8'],
  ['bottlenose-dolphin', 'dolphin', 3, '#7a8ea0', '#e8eef4'], ['orca', 'dolphin', 4, '#1e2228', '#f4f4f4'], ['blue-whale', 'dolphin', 4, '#5a7a98', '#aac0d0'], ['narwhal', 'dolphin', 3, '#aab4bc', '#f4eedc'], ['beluga', 'dolphin', 3, '#f6f6f2', '#e8eef4'],
  ['harbour-seal', 'seal', 2, '#8a8a90', '#2a2a30'], ['california-sea-lion', 'seal', 3, '#6a4a30', '#8a6a4a'], ['walrus', 'seal', 4, '#8a6a52', '#f6f0dc'],
  ['fruit-bat', 'bat', 1, '#5a4030', '#f0c870'], ['red-eyed-tree-frog', 'frog', 1, '#4ab04a', '#f08a30'], ['poison-dart-frog', 'frog', 1, '#2a68d8', '#1a1a1a'], ['toad', 'frog', 1, '#8a7a4a', '#5a4a2a'], ['axolotl', 'frog', 1, '#f2b8c0', '#e8607a'],
  ['monarch-butterfly', 'insect', 1, '#f08a20', '#1a1410'], ['honey-bee', 'insect', 1, '#f2c22a', '#2a2214'], ['ladybird', 'insect', 1, '#d83a30', '#1a1410'], ['rhino-beetle', 'insect', 1, '#4a3828', '#2a2018'], ['leafcutter-ant', 'insect', 1, '#c8503a', '#2a2018'], ['dragonfly', 'insect', 1, '#3a98d8', '#2a68a8'], ['praying-mantis', 'insect', 1, '#7ab83a', '#5a982a'], ['scorpion', 'insect', 1, '#b89a5a', '#8a6a3a'], ['tarantula', 'insect', 1, '#5a3a2a', '#e86a3a'], ['stick-insect', 'insect', 1, '#7a6a3a', '#5a4a2a'],
];
export const SAMPLE_OTHER: AnimalLook[] = OTHER.map(([id, shape, size, a, b]) => ({ id, shape, size, colours: [a, b] }));
export const SAMPLE_QUAD: AnimalLook[] = ROWS.map(([id, shape, size, a, b]) => ({ id, shape, size, colours: [a, b] }));
