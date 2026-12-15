// Names (Afrikaans and English) and footprints, in tiles, of everything that
// the zoo art can draw as a building or a piece of scenery.
import { BUILDINGS } from './buildings';
import { DECOR } from './decor';
import { FENCE_KINDS, TERRAIN_KINDS } from './terrain';

export interface ArtItem {
  id: string;
  af: string;
  en: string;
  kind: 'building' | 'decor';
  /** footprint in tiles: w along x (lower right), h along y (lower left) */
  w: number;
  h: number;
}

const NAMES: Record<string, [string, string]> = {
  'entrance-gate': ['Ingangshek', 'Entrance gate'], toilets: ['Toilette', 'Toilets'],
  'stall-burger': ['Burgerstalletjie', 'Burger stall'], 'stall-icecream': ['Roomysstalletjie', 'Ice cream stall'], 'stall-drinks': ['Drankstalletjie', 'Drinks stall'],
  'stall-popcorn': ['Springmielie-stalletjie', 'Popcorn stall'], 'stall-pizza': ['Pizza-stalletjie', 'Pizza stall'], 'stall-pancakes': ['Pannekoekstalletjie', 'Pancake stall'],
  'shop-souvenir': ['Soewenierwinkel', 'Souvenir shop'], cafe: ['Kafee', 'Cafe'], restaurant: ['Restaurant', 'Restaurant'], 'first-aid': ['Noodhulp', 'First aid'],
  'info-kiosk': ['Inligtingskiosk', 'Information kiosk'], playground: ['Speelgrond', 'Playground'], carousel: ['Mallemeule', 'Carousel'], 'train-ride': ['Treinrit', 'Train ride'],
  'ferris-wheel': ['Reuserad', 'Ferris wheel'], 'show-arena': ['Skouarena', 'Show arena'], 'shelter-den': ['Skuiling', 'Shelter'], 'aquarium-tank': ['Akwarium', 'Aquarium'],
  'aviary-dome': ['Voëlhuis-koepel', 'Aviary dome'], 'reptile-house': ['Reptielhuis', 'Reptile house'], 'vet-clinic': ['Veearts-kliniek', 'Vet clinic'], 'staff-room': ['Personeelkamer', 'Staff room'],
  'car-park': ['Parkeerterrein', 'Car park'], 'gift-shop': ['Geskenkwinkel', 'Gift shop'],
  'night-zoo': ['Nag-dieretuin', 'Night Zoo'], 'conservation-centre': ['Dierehospitaal en bewaringsentrum', 'Animal hospital & conservation centre'],
  'tree-oak': ['Eikeboom', 'Oak tree'], 'tree-baobab': ['Kremetartboom', 'Baobab tree'], 'tree-acacia': ['Doringboom', 'Acacia tree'], 'tree-palm': ['Palmboom', 'Palm tree'],
  'tree-pine': ['Denneboom', 'Pine tree'], 'tree-birch': ['Berkeboom', 'Birch tree'], 'tree-willow': ['Treurwilg', 'Willow tree'], 'tree-jungle': ['Oerwoudboom', 'Jungle tree'],
  'tree-snowpine': ['Sneeudenneboom', 'Snowy pine'], 'tree-bamboo': ['Bamboes', 'Bamboo'], 'tree-cactus': ['Kaktus', 'Cactus'], 'tree-dead': ['Dooie boom', 'Dead tree'], 'tree-autumn': ['Herfsboom', 'Autumn tree'],
  bush: ['Bossie', 'Bush'], 'bush-flowers': ['Blomstruik', 'Flowering bush'], hedge: ['Heg', 'Hedge'], 'rock-small': ['Klein klip', 'Small rock'], 'rock-big': ['Groot klip', 'Big rock'],
  boulders: ['Rotse', 'Boulders'], cliff: ['Krans', 'Cliff'], log: ['Boomstam', 'Log'], 'log-hollow': ['Holle stam', 'Hollow log'], stump: ['Boomstomp', 'Tree stump'],
  waterfall: ['Waterval', 'Waterfall'], pond: ['Dam', 'Pond'], 'pond-small': ['Klein dammetjie', 'Small pond'], fountain: ['Fontein', 'Fountain'], 'flower-bed': ['Blombedding', 'Flower bed'], 'flower-bed-round': ['Ronde blombedding', 'Round flower bed'],
  'statue-lion': ['Leeubeeld', 'Lion statue'], 'statue-elephant': ['Olifantbeeld', 'Elephant statue'], bench: ['Bank', 'Bench'], 'picnic-table': ['Piekniektafel', 'Picnic table'],
  bin: ['Asblik', 'Bin'], 'lamp-post': ['Lamppaal', 'Lamp post'], signpost: ['Padwyser', 'Signpost'], 'drinking-fountain': ['Drinkfontein', 'Drinking fountain'],
  'climbing-frame': ['Klimraam', 'Climbing frame'], 'rope-swing': ['Toueskommel', 'Rope swing'], ball: ['Bal', 'Ball'], 'tyre-swing': ['Bandskommel', 'Tyre swing'], tyres: ['Bande', 'Tyres'],
  nest: ['Nes', 'Nest'], perch: ['Sitstok', 'Perch'], 'scratch-post': ['Krappaal', 'Scratching post'], 'feeding-station': ['Voerstasie', 'Feeding station'], coral: ['Koraal', 'Coral'],
  seaweed: ['Seegras', 'Seaweed'], shipwreck: ['Skeepswrak', 'Shipwreck'], 'ice-block': ['Ysblok', 'Ice block'], 'ice-pile': ['Yshoop', 'Pile of ice'], 'mud-pit': ['Modderpoel', 'Mud pit'],
  'food-trough': ['Voerbak', 'Food trough'], 'puzzle-feeder': ['Raaisel-voerder', 'Puzzle feeder'], 'toy-mirror': ['Speelspieël', 'Play mirror'],
  'shade-sail': ['Skadunet', 'Shade sail'], 'photo-spot': ['Fotoplek', 'Photo spot'], 'pet-corner': ['Troeteldierhoekie', 'Petting corner'],
  'zoo-shop': ['Dieretuinwinkel', 'Zoo shop'], 'zoo-train': ['Dieretuintrein', 'Zoo train'], 'lamp-lantern': ['Lanternpaal', 'Lantern post'], 'lamp-globe': ['Bolamp', 'Globe lamp'],
  'statue-giraffe': ['Kameelperdbeeld', 'Giraffe statue'], 'statue-penguin': ['Pikkewynbeeld', 'Penguin statue'], 'flower-tulips': ['Tulpbedding', 'Tulip bed'], 'sign-paw': ['Pootjie-bord', 'Paw sign'],
  'shop-slushy': ['Slushie-winkel', 'Slushy shop'], 'shop-icecream': ['Roomyswinkel', 'Ice-cream shop'], 'shop-waffle': ['Wafelwinkel', 'Waffle shop'],
  'shop-hotdog': ['Worsrol-kraam', 'Hot-dog stand'], 'shop-candyfloss': ['Spookasem-kraam', 'Candyfloss stand'], 'shop-hotdrinks': ['Warm sjokolade en koffie', 'Hot chocolate and coffee'],
  'shop-juice': ['Vrugtesap-kroeg', 'Fresh juice bar'], 'shop-cupcake': ['Koppiekoekie-winkel', 'Cupcake shop'], 'shop-pretzel': ['Pretzel-kraam', 'Pretzel stand'], 'shop-toys': ['Speelgoedwinkel', 'Toy and plush shop'],
  sand: ['Sand', 'Sand'], 'termite-mound': ['Termietheuwel', 'Termite mound'],
  kelp: ['Kelpwoud', 'Kelp forest'], anemone: ['See-anemoon', 'Sea anemone'], 'treasure-chest': ['Skatkis', 'Treasure chest'], 'rock-arch': ['Rotsboog', 'Rock arch'],
};

export const ART_ITEMS: ArtItem[] = [
  ...Object.entries(BUILDINGS).map(([id, b]) => ({ id, af: NAMES[id]?.[0] ?? id, en: NAMES[id]?.[1] ?? id, kind: 'building' as const, w: b.w, h: b.d })),
  ...Object.entries(DECOR).map(([id, d]) => ({ id, af: NAMES[id]?.[0] ?? id, en: NAMES[id]?.[1] ?? id, kind: 'decor' as const, w: d.w, h: d.d })),
];

const T_NAMES: Record<string, [string, string]> = {
  grass: ['Gras', 'Grass'], savanna: ['Savanne', 'Savanna'], forest: ['Woud', 'Forest floor'], jungle: ['Oerwoud', 'Jungle floor'], desert: ['Woestyn', 'Desert sand'], snow: ['Sneeu', 'Snow'],
  rock: ['Rots', 'Rock'], mud: ['Modder', 'Mud'], wetland: ['Vleiland', 'Wetland'], ice: ['Ys', 'Ice'], 'water-shallow': ['Vlak water', 'Shallow water'], 'water-deep': ['Diep water', 'Deep water'],
  'path-dirt': ['Grondpad', 'Dirt path'], 'path-stone': ['Klippad', 'Stone path'], 'path-brick': ['Baksteenpad', 'Brick path'], 'path-boardwalk': ['Plankpad', 'Boardwalk'], plaza: ['Plein', 'Plaza'],
};
const F_NAMES: Record<string, [string, string]> = {
  wire: ['Draadheining', 'Wire fence'], wood: ['Houtheining', 'Wooden fence'], stone: ['Klipmuur', 'Stone wall'], glass: ['Glaswand', 'Glass wall'], moat: ['Grag', 'Moat'], aviary: ['Voëlnet', 'Aviary mesh'],
};
export const TERRAIN_ITEMS = TERRAIN_KINDS.map((id) => ({ id, af: T_NAMES[id][0], en: T_NAMES[id][1], path: id.startsWith('path-') || id === 'plaza' }));
export const FENCE_ITEMS = FENCE_KINDS.map((id) => ({ id, af: F_NAMES[id][0], en: F_NAMES[id][1] }));
