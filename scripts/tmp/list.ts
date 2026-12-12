import { SPECIES } from '../../src/zoo/species';
const g: Record<string,string[]> = {};
for (const s of SPECIES) (g[s.group] ??= []).push(`${s.id}:${s.shape}:${s.habitat}`);
for (const k in g) console.log(k, g[k].length, '\n  ', g[k].join(' '));
console.log(SPECIES.length);
