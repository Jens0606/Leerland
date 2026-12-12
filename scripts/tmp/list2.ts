import { SPECIES } from '../../src/zoo/species';
for (const s of SPECIES) console.log([s.group,s.id,s.af,s.habitat,s.shape,s.size,s.space,s.social.join('/'),s.diet,s.predator?1:0,s.price,s.stars,s.appeal,s.needsWater?1:0,s.colours.join(' ')].join('|'));
