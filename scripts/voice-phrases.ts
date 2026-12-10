// Writes build/phrases.json: everything the voice must be able to say.
// Run with: npm run voice:list
import { mkdirSync, writeFileSync } from 'node:fs';
import { allPhrases } from '../src/voice/phrases';
import { deepPhrases } from '../src/voice/deep-phrases';

const phrases = { ...allPhrases(), ...deepPhrases() };
mkdirSync('build', { recursive: true });
writeFileSync('build/phrases.json', JSON.stringify(phrases, null, 1));
for (const [lang, list] of Object.entries(phrases)) console.log(`${lang}: ${list.length} phrases`);
