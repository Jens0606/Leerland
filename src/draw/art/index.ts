// The detailed pictures (see owl.ts for how one is made). Each file holds the pictures of one theme.
import type { Lesson } from '../lessons';
import { BIRDS } from './birds';
import { BUILDINGS } from './buildings';
import { FANTASY } from './fantasy';
import { FOREST } from './forest';
import { MANDALAS } from './mandala';
import { OWL } from './owl';
import { PETS } from './pets';
import { SAVANNA } from './savanna';
import { SEA } from './sea';
import { VEHICLES } from './vehicles';
import { SCENES_MEADOW } from './scenes-meadow';
import { SCENES_DINO } from './scenes-dino';
import { SCENES_KIDS } from './scenes-kids';
import { SCENES_FANTASY } from './scenes-fantasy';
import { SCENES_NATURE } from './scenes-nature';
import { SCENES_CUTE } from './scenes-cute';
import { SCENES_REEF } from './scenes-reef';
import { SCENES_WORLD } from './scenes-world';
import { DENSE } from './scenes-dense';
import { MANDALAS2 } from './scenes-mandala2';
import { MORE3 } from './scenes-more3';
import { MORE4 } from './scenes-more4';
import { VEHICLES2 } from './scenes-vehicles2';
import { CITY2 } from './scenes-city2';
import { ZEN } from './scenes-zen';
import { COUNTRY } from './scenes-country';
import { FESTIVE2, PATTERNS2, SPACE2 } from './scenes-more2';

/** The themes, in the order the tabs show them; `pic` is a picture of the picture set for the tab. */
/** A piece with nothing to draw (a pattern that fell outside its shape) is dropped, and so is a step left empty by that; a move with no line ("MZ") is taken out of a path, because a browser refuses the whole path. */
const tidy = (d: string): string => d.replace(/M\s*Z/g, '').trim();
const clean = (l: Lesson): Lesson => {
  // a picture that is built when it is first needed (kit2.ts) stays that way
  const lazy = Object.getOwnPropertyDescriptor(l, 'steps')?.get;
  if (!lazy) return cleanNow(l);
  let done: Lesson | null = null;
  const out = { ...Object.getOwnPropertyDescriptors(l) } as PropertyDescriptorMap;
  out.steps = { enumerable: true, configurable: true, get: () => (done ??= cleanNow(l)).steps };
  return Object.defineProperties({}, out) as Lesson;
};
const cleanNow = (l: Lesson): Lesson => ({
  ...l,
  steps: l.steps
    .map((st) => st.map((p) => (p.clip === undefined ? { ...p, d: tidy(p.d) } : { ...p, d: tidy(p.d), clip: tidy(p.clip) })).filter((p) => p.d !== '' && p.clip !== ''))
    .filter((st) => st.length > 0)
    // a step is something a child can copy in one go: a long one is cut into parts of at most twelve lines
    .flatMap((st) => (st.length <= 16 ? [st] : Array.from({ length: Math.ceil(st.length / 12) }, (_, i) => st.slice(i * 12, i * 12 + 12)))),
});

export const THEMES: Array<{ id: string; af: string; en: string; pic: string; items: Lesson[] }> = [
  { id: 'meadow', af: 'Voëls en natuurtonele', en: 'Birds and nature scenes', pic: 'butterfly', items: [...SCENES_MEADOW, ...DENSE.meadow].map(clean) },
  { id: 'dino', af: 'Dinosourusse en draaie', en: 'Dinosaurs and dragons', pic: 't-rex', items: [...SCENES_DINO, ...DENSE.dino].map(clean) },
  { id: 'kids', af: 'Kinders en troeteldiere', en: 'Children and pets', pic: 'girl', items: SCENES_KIDS.map(clean) },
  { id: 'fantasy2', af: 'Towerwêreld', en: 'Fairy-tale world', pic: 'unicorn', items: SCENES_FANTASY.map(clean) },
  { id: 'nature', af: 'Fyn natuur', en: 'Fine nature', pic: 'turtle', items: SCENES_NATURE.map(clean) },
  { id: 'patterns', af: 'Patroonprente', en: 'Pattern pages', pic: 'owl', items: [...ZEN, ...PATTERNS2, ...MORE3, ...MORE4.filter((a) => a.id === 'm4-clock')].map(clean) },
  { id: 'festive', af: 'Fees en lekkers', en: 'Feasts and sweets', pic: 'cupcake', items: [...FESTIVE2, ...MORE4.filter((a) => a.id === 'm4-gingerbread')].map(clean) },
  { id: 'countries', af: 'Lande-bladsye', en: 'Country pages', pic: 'world-map', items: COUNTRY.map(clean) },
  { id: 'cute', af: 'Oulike diere', en: 'Cute animals', pic: 'panda', items: SCENES_CUTE.map(clean) },
  { id: 'reef', af: 'Onder die see', en: 'Under the sea', pic: 'mermaid', items: [...SCENES_REEF, ...DENSE.reef].map(clean) },
  { id: 'world', af: 'Wêreld en ruim', en: 'World and space', pic: 'rocket', items: [...SCENES_WORLD, ...DENSE.world, ...SPACE2].map(clean) },
  { id: 'savanna', af: 'Wilde diere', en: 'Wild animals', pic: 'lion', items: [...SAVANNA, ...DENSE.savanna].map(clean) },
  { id: 'forest', af: 'Bos en berg', en: 'Forest and hills', pic: 'wolf', items: [...FOREST, OWL, ...DENSE.forest].map(clean) },
  { id: 'birds', af: 'Voëls', en: 'Birds', pic: 'eagle', items: BIRDS.map(clean) },
  { id: 'sea', af: 'Seediere', en: 'Sea animals', pic: 'dolphin', items: SEA.map(clean) },
  { id: 'pets', af: 'Plaas en troeteldiere', en: 'Farm and pets', pic: 'horse', items: PETS.map(clean) },
  { id: 'buildings', af: 'Geboue', en: 'Buildings', pic: 'castle', items: [...BUILDINGS, ...CITY2].map(clean) },
  { id: 'vehicles', af: 'Voertuie', en: 'Vehicles', pic: 'locomotive', items: [...VEHICLES, ...VEHICLES2, ...MORE4.filter((a) => ['m4-balloons', 'm4-tractor'].includes(a.id))].map(clean) },
  { id: 'fantasy', af: 'Draak en dinosourus', en: 'Dragons and dinosaurs', pic: 'dragon', items: FANTASY.map(clean) },
  { id: 'mandala', af: 'Mandalas', en: 'Mandalas', pic: 'cherry-blossom', items: [...MANDALAS, ...MANDALAS2].map(clean) },
];

export const ARTS: Lesson[] = THEMES.flatMap((t) => t.items);
export const ART_BY_ID = new Map(ARTS.map((l) => [l.id, l]));
