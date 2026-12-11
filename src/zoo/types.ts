// My Zoo: shared types (agreed between the parts; the core part may add to this file, never rename)
export type Habitat = 'savanna'|'forest'|'jungle'|'desert'|'arctic'|'ocean'|'wetland'|'grass'|'rock'|'aviary'|'reptile'|'farm';
export type Diet = 'meat'|'plants'|'fish'|'both'|'insects'|'nectar';
export interface Species {
  id: string;               // stable kebab id e.g. 'african-lion'
  af: string; en: string;   // names
  habitat: Habitat;
  group: 'africa'|'asia'|'oceania'|'americas'|'polar'|'ocean'|'birds'|'reptiles'|'farm'|'insects';
  size: 1|2|3|4;            // 1 tiny .. 4 huge: drawn size and space per animal
  space: number;            // tiles needed per animal
  social: [number, number]; // min and ideal group size
  diet: Diet;
  predator: boolean;        // never kept with prey
  price: number;            // $
  upkeep: number;           // $ per day
  appeal: number;           // 1..10
  stars: 0|1|2|3|4|5;       // zoo rating needed to unlock
  needsWater: boolean;
  colours: [string,string]; // body colour, accent (for the code-drawn sprite)
  shape: string;            // sprite family: 'cat','bigcat','bear','hoofed','tall','elephant','rhino','hippo','primate','bird','bigbird','waterbird','penguin','reptile','snake','croc','turtle','fish','shark','dolphin','seal','rodent','marsupial','bat','frog','insect','sloth','camel','pig','dog','otter','ape' ...
  funAf: string; funEn: string; // one fun fact, 1–2 short sentences, true
  caps?: string;            // optional link to the CAPS animals/habitats topic
}
