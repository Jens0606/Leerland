import { build } from './make';

// The USA and Canada (group "americas", continent "north-america").
export const NORTH_AMERICA = build('americas', [
  // ---- starters
  // ---- one star
  ['american-river-otter', 'Noord-Amerikaanse otter', 'North American river otter', 'wetland', 'otter', 2, 3, 2, 3, 'fish', 0, 700, 1, 9, 1, '#6a4a32', '#d8c8a8',
    'Rivierotters speel graag en gly op hul mae teen modderwalle en sneeuhange af.', 'River otters love to play and slide on their bellies down muddy banks and snowy slopes.'],
  // ---- two stars
  ['pronghorn', 'Gaffelbok', 'Pronghorn', 'grass', 'hoofed', 2, 6, 3, 6, 'plants', 0, 1400, 1, 7, 0, '#c8884a', '#fff6e8',
    'Die gaffelbok is die vinnigste landdier in Noord-Amerika en haal ongeveer 88 km per uur.', 'The pronghorn is the fastest land animal in North America and reaches about 88 km per hour.'],
  // ---- three stars and up
  ['moose', 'Amerikaanse eland', 'Moose', 'forest', 'hoofed', 4, 10, 1, 2, 'plants', 0, 3600, 3, 9, 1, '#5a3a28', '#3a2418',
    'Die moose is die grootste hert ter wêreld. Sy gewei kan twee meter breed wees.', 'The moose is the biggest deer in the world. Its antlers can be two metres wide.'],
  ['california-condor', 'Kaliforniese kondor', 'California condor', 'rock', 'bird', 3, 5, 1, 2, 'meat', 0, 7000, 4, 8, 0, '#2a2a2e', '#f2f0ea',
    'In 1982 was daar net 22 Kaliforniese kondors oor. Mense het hulle gehelp om weer meer te word.', 'In 1982 only 22 California condors were left. People helped them to become more numerous again.'],
], 'north-america');
