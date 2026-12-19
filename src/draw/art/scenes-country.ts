// @ts-nocheck -- art code
// Doodle pages: a country's name in big letters with the things it is known for scattered round it.
import type { Lesson } from '../lessons';
import { lazyPic } from './kit2';
import * as I from './icons2';

const page = (id: string, af: string, en: string, lines: string[], icons: I.Ic[], seed: number, h = 40): Lesson => lazyPic(id, af, en, (p) => I.collage(p, lines, icons, seed, h));

export const COUNTRY: Lesson[] = [
  page('co-south-africa', 'Suid-Afrika', 'South Africa', ['SOUTH', 'AFRICA'], [I.tableMountain, I.springbok, I.protea, I.braai, I.ballRugby, I.lionFace, I.vuvuzela, I.penguin, I.hutZulu, I.baobab, I.giraffe, I.elephantFace, I.sunIc, I.mask, I.flowerIc, I.cloudIc, I.tree], 3, 34),
  page('co-africa', 'Afrika', 'Africa', ['AFRICA'], [I.baobab, I.giraffe, I.elephantFace, I.lionFace, I.mask, I.hutZulu, I.sunIc, I.springbok, I.protea, I.tree, I.flowerIc, I.cloudIc], 5, 56),
  page('co-holland', 'Holland', 'Holland', ['HOLLAND'], [I.tulip, I.windmill, I.clog, I.cheese, I.bike, I.houseSmall, I.canalBoat, I.tulip, I.cloudIc, I.sunIc, I.tree, I.heart, I.flowerIc], 7, 44),
  page('co-japan', 'Japan', 'Japan', ['JAPAN'], [I.fujiIc, I.torii, I.fan, I.sushi, I.lantern, I.sakura, I.teapotIc, I.bonsai, I.sunIc, I.cloudIc, I.sakura, I.lantern, I.fan], 11, 56),
  page('co-canada', 'Kanada', 'Canada', ['CANADA'], [I.leafMaple, I.moose, I.puck, I.canoe, I.maplesyrup, I.beaver, I.pineIc, I.mountain, I.leafMaple, I.cloudIc, I.leafMaple, I.pineIc, I.flowerIc], 13, 52),
  page('co-britain', 'Groot-Brittanje', 'Great Britain', ['GREAT', 'BRITAIN'], [I.busIc, I.bigBen, I.unionFlag, I.phoneBox, I.guard, I.rose, I.fishChips, I.teacup, I.crown, I.teapotIc, I.cloudIc, I.tree, I.rose, I.unionFlag], 17, 34),
  page('co-paris', 'Parys', 'Paris', ['PARIS'], [I.eiffel, I.croissant, I.baguette, I.beret, I.macaron, I.arcTriomphe, I.wineGlass, I.notre, I.cafe, I.flowerIc, I.cloudIc, I.eiffel, I.macaron], 19, 60),
  page('co-usa', 'Amerika', 'USA', ['USA'], [I.usFlag, I.liberty, I.cowboyHat, I.burger, I.baseball, I.skyscraper, I.cactusIc, I.hotdog, I.route66, I.starIc, I.sunIc, I.cloudIc, I.starIc, I.usFlag], 23, 70),
];
