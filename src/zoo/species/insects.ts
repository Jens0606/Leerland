import { build } from './make';

export const INSECTS = build('insects', [
  ['monarch-butterfly', 'Monarkvlinder', 'Monarch butterfly', 'aviary', 'insect', 1, 1, 4, 10, 'nectar', 0, 100, 0, 8, 0, '#e8802a', '#1f1f22',
    'Monarkvlinders vlieg elke jaar duisende kilometers na warmer plekke.', 'Monarch butterflies fly thousands of kilometres to warmer places every year.'],
  ['blue-morpho', 'Blou morfovlinder', 'Blue morpho butterfly', 'aviary', 'insect', 1, 1, 4, 8, 'nectar', 0, 150, 0, 9, 0, '#2a7ae0', '#1f2a4a',
    'Die blou kleur van die morfovlinder kom van piepklein skubbetjies wat lig weerkaats.', "The blue colour of a morpho's wings comes from tiny scales that reflect light."],
  ['dung-beetle', 'Miskruier', 'Dung beetle', 'savanna', 'insect', 1, 1, 2, 4, 'plants', 0, 100, 0, 6, 0, '#2a2a30', '#5a5a64',
    'Miskruiers rol balle mis en gebruik selfs die sterre om die pad te vind.', 'Dung beetles roll balls of dung and even use the stars to find their way.'],
  ['baboon-spider', 'Bobbejaanspinnekop', 'Baboon spider', 'reptile', 'spider', 1, 1, 1, 1, 'insects', 1, 500, 0, 6, 0, '#7a5a3a', '#4a3a24',
    'Bobbejaanspinnekoppe kry hul naam omdat hul harige pote soos bobbejaanvingers lyk.', 'Baboon spiders get their name because their hairy legs look like baboon fingers.'],
  ['emperor-scorpion', 'Keiserskerpioen', 'Emperor scorpion', 'reptile', 'spider', 1, 1, 1, 1, 'insects', 1, 600, 0, 7, 0, '#1f1f26', '#4a4a56',
    'Skerpioene gloei onder ultraviolet lig.', 'Scorpions glow under ultraviolet light.'],
]);
