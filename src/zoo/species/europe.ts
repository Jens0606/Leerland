import { build } from './make';

export const EUROPE = build('europe', [
  // ---- starters ($150 or less)
  ['european-hedgehog', 'Europese krimpvarkie', 'European hedgehog', 'forest', 'spiny', 1, 1, 1, 1, 'insects', 0, 90, 0, 9, 0, '#8a6a4a', '#e8d8b8',
    'Die krimpvarkie rol hom in \'n bal op as hy bang is. Hy het ongeveer 5 000 stekels.', 'A hedgehog rolls into a ball when it is scared. It has about 5,000 spines.'],
  // ---- one star
  ['red-fox', 'Rooivos', 'Red fox', 'forest', 'dog', 2, 3, 1, 2, 'both', 1, 400, 0, 8, 0, '#d9702a', '#f4ecdc',
    'Die rooivos het skerp ore en kan \'n muis hoor wat onder die sneeu loop.', 'The red fox has sharp ears and can hear a mouse moving under the snow.'],
  ['eurasian-otter', 'Europese otter', 'Eurasian otter', 'wetland', 'otter', 2, 3, 1, 2, 'fish', 0, 650, 1, 9, 1, '#7a5a3a', '#e8d8c0',
    'Die otter se dik pels vang lug vas, sodat hy warm bly in koue water.', 'An otter\'s thick fur traps air, so it stays warm in cold water.'],
  ['white-stork', 'Witooievaar', 'White stork', 'wetland', 'waterbird', 2, 3, 2, 2, 'both', 0, 700, 1, 8, 1, '#f6f4ee', '#d8302a',
    'Witooievaars bou groot neste op dakke. Elke jaar vlieg baie van hulle tot in Suid-Afrika.', 'White storks build big nests on rooftops. Every year many of them fly all the way to South Africa.'],
  ['harbour-seal', 'Gewone rob', 'Harbour seal', 'rock', 'seal', 2, 5, 3, 6, 'fish', 0, 900, 1, 8, 1, '#8a8a90', '#2a2a30',
    'Die gewone rob kan tot 30 minute onder water bly en slaap soms in die water.', 'A harbour seal can stay under water for up to 30 minutes and sometimes sleeps in the water.'],
  // ---- two stars
  ['red-deer', 'Edelhert', 'Red deer', 'forest', 'hoofed', 3, 6, 3, 6, 'plants', 0, 1200, 1, 8, 0, '#a8743c', '#f4e8d0',
    'In die herfs brul die edelhert se bok om rivale weg te jaag. Sy gewei kan baie groot word.', 'In autumn the red deer stag roars to chase rivals away. His antlers can grow very big.'],
  ['alpine-ibex', 'Alpiene steenbok', 'Alpine ibex', 'rock', 'hoofed', 2, 5, 3, 6, 'plants', 0, 1500, 1, 8, 0, '#9a8062', '#3a2a1a',
    'Die steenbok klim teen byna loodregte rotse en selfs teen dam-mure uit.', 'The ibex climbs almost vertical rocks and even the walls of dams.'],
  ['eurasian-eagle-owl', 'Europese oehoe', 'Eurasian eagle-owl', 'aviary', 'bird', 2, 3, 1, 2, 'meat', 1, 1800, 2, 8, 0, '#a07a46', '#e8a030',
    'Die oehoe is een van die grootste uile ter wêreld. Sy vlerke is ongeveer 1,8 m wyd.', 'The eagle-owl is one of the biggest owls in the world. Its wings span about 1.8 m.'],
  ['golden-eagle', 'Goudarend', 'Golden eagle', 'rock', 'bird', 3, 5, 1, 2, 'meat', 1, 2400, 2, 9, 0, '#6a4a2a', '#d8a84a',
    'Die goudarend duik teen meer as 200 km per uur op sy prooi neer.', 'The golden eagle dives down on its prey at more than 200 km per hour.'],
  ['european-bison', 'Wisent', 'European bison', 'forest', 'hoofed', 4, 10, 3, 6, 'plants', 0, 2200, 2, 8, 1, '#5a4030', '#2a1c12',
    'Die wisent is Europa se swaarste landdier. Hy was amper uitgesterf, maar daar is weer baie.', 'The wisent is Europe\'s heaviest land animal. It nearly died out, but there are many again.'],
  // ---- three stars and up
  ['eurasian-lynx', 'Euro-Asiese lynx', 'Eurasian lynx', 'forest', 'cat', 2, 8, 1, 1, 'meat', 1, 3200, 2, 8, 0, '#c4a070', '#2a1c10',
    'Die lynx het kwassies op sy ore en groot, harige pote wat soos sneeuskoene werk.', 'The lynx has tufts on its ears and big furry paws that work like snow shoes.'],
  ['european-brown-bear', 'Europese bruinbeer', 'Brown bear', 'forest', 'bear', 4, 12, 1, 1, 'both', 1, 4200, 3, 9, 1, '#7a4a28', '#4a2a14',
    'In die herfs eet die bruinbeer baie om vet te word en slaap dan die winter in \'n hol.', 'In autumn the brown bear eats a lot to build up fat, then sleeps through winter in a den.'],
  ['bearded-vulture', 'Lammergeier', 'Bearded vulture', 'rock', 'bird', 3, 5, 1, 2, 'meat', 0, 3800, 3, 7, 0, '#c4784a', '#4a4036',
    'Die lammergeier laat bene van hoog af val om hulle te breek en eet dan die murg.', 'The bearded vulture drops bones from high up to break them and then eats the marrow.'],
  ['iberian-lynx', 'Iberiese lynx', 'Iberian lynx', 'forest', 'cat', 2, 8, 1, 1, 'meat', 1, 8000, 4, 9, 0, '#d2a860', '#2a1c10',
    'Die Iberiese lynx was een van die seldsaamste katte ter wêreld, maar daar word weer meer.', 'The Iberian lynx was one of the rarest cats in the world, but there are more again now.'],
]);
