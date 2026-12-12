// One drawing function per shape family of the zoo animals.
import { type A } from './animal-kit';
import { quad, seaOtter } from './animals-quad';
import { critter } from './animals-critter';
import { armadillo, spider, spiny } from './animals-small';
import { bat, bigbird, insect } from './animals-air';
import { bird } from './animals-birds';
import { croc, frog, reptile, snake } from './animals-crawl';
import { ape, marsupial, primate, sloth } from './animals-primate';
import { penguin, turtle } from './animals-water';
import { waterbird } from './animals-wader';
import { theropod, sauropod, ceratopsian, armored, hadrosaur, pterosaur, marineReptile, dimetrodon, archelon, groundSloth, glyptodon, flightless } from './animals-prehistoric';
import { dolphin, fish, jelly, manatee, octopus, ray, seahorse, seal, shark, starfish, whale } from './animals-sea';

export type Family = (a: A) => void;

export const drawCat: Family = (a) => quad(a, 'cat');
export const drawBigcat: Family = (a) => quad(a, 'bigcat');
export const drawBear: Family = (a) => quad(a, 'bear');
export const drawHoofed: Family = (a) => quad(a, 'hoofed');
export const drawTall: Family = (a) => quad(a, 'tall');
export const drawElephant: Family = (a) => quad(a, 'elephant');
export const drawRhino: Family = (a) => quad(a, 'rhino');
export const drawHippo: Family = (a) => quad(a, 'hippo');
export const drawPig: Family = (a) => quad(a, 'pig');
export const drawDog: Family = (a) => quad(a, 'dog');
export const drawCamel: Family = (a) => quad(a, 'camel');
export const drawOtter: Family = (a) => (a.has('skunk') ? critter(a) : a.has('sea-otter') ? seaOtter(a) : quad(a, 'otter'));
export const drawRodent: Family = (a) => (a.has('porcupine', 'hedgehog') ? quad(a, 'rodent') : critter(a));

export const drawBird: Family = bird;
export const drawBigbird: Family = (a) => (a.has('terror', 'gastornis', 'moa', 'dodo') ? flightless(a) : bigbird(a));
export const drawWaterbird: Family = waterbird;
export const drawPenguin: Family = penguin;
export const drawReptile: Family = (a) => (a.has('dimetrodon') ? dimetrodon(a) : reptile(a));
export const drawSnake: Family = snake;
export const drawCroc: Family = croc;
export const drawTurtle: Family = (a) => (a.has('archelon') ? archelon(a) : turtle(a));
export const drawFish: Family = fish;
export const drawShark: Family = shark;
export const drawDolphin: Family = dolphin;
export const drawSeal: Family = seal;
export const drawWhale: Family = whale;
export const drawJelly: Family = jelly;
export const drawOctopus: Family = octopus;
export const drawStarfish: Family = starfish;
export const drawSeahorse: Family = seahorse;
export const drawRay: Family = ray;
export const drawManatee: Family = manatee;
export const drawSpider: Family = spider;
export const drawArmadillo: Family = (a) => (a.has('glyptodon') ? glyptodon(a) : armadillo(a));
export const drawSpiny: Family = spiny;
export const drawBat: Family = bat;
export const drawFrog: Family = frog;
export const drawInsect: Family = insect;
export const drawPrimate: Family = primate;
export const drawApe: Family = ape;
export const drawSloth: Family = (a) => (a.has('ground-sloth') ? groundSloth(a) : sloth(a));
export const drawMarsupial: Family = (a) => (a.has('quokka', 'sugar-glider', 'opossum') ? critter(a) : marsupial(a));

export const drawTheropod: Family = theropod;
export const drawSauropod: Family = sauropod;
export const drawCeratopsian: Family = ceratopsian;
export const drawArmored: Family = armored;
export const drawHadrosaur: Family = hadrosaur;
export const drawPterosaur: Family = pterosaur;
export const drawMarineReptile: Family = marineReptile;

export const FAMILIES: Record<string, Family> = {
  cat: drawCat, bigcat: drawBigcat, bear: drawBear, hoofed: drawHoofed, tall: drawTall, elephant: drawElephant, rhino: drawRhino,
  hippo: drawHippo, pig: drawPig, dog: drawDog, camel: drawCamel, otter: drawOtter, rodent: drawRodent,
  bird: drawBird, bigbird: drawBigbird, waterbird: drawWaterbird, penguin: drawPenguin, reptile: drawReptile, snake: drawSnake, croc: drawCroc,
  turtle: drawTurtle, fish: drawFish, shark: drawShark, dolphin: drawDolphin, seal: drawSeal, bat: drawBat, frog: drawFrog, insect: drawInsect,
  whale: drawWhale, jelly: drawJelly, octopus: drawOctopus, starfish: drawStarfish, seahorse: drawSeahorse, ray: drawRay, spider: drawSpider, armadillo: drawArmadillo, spiny: drawSpiny, manatee: drawManatee,
  theropod: drawTheropod, sauropod: drawSauropod, ceratopsian: drawCeratopsian, armored: drawArmored, hadrosaur: drawHadrosaur, pterosaur: drawPterosaur, 'marine-reptile': drawMarineReptile,
  primate: drawPrimate, ape: drawApe, sloth: drawSloth, marsupial: drawMarsupial,
};
