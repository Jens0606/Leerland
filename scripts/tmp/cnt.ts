import { SPECIES } from '../../src/zoo/species';
const c: Record<string, number> = {}, g: Record<string, number> = {};
for (const s of SPECIES) { c[s.continent] = (c[s.continent] ?? 0) + 1; g[s.group] = (g[s.group] ?? 0) + 1; }
console.log(SPECIES.length, c, g);
