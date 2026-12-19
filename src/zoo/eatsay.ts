// "The lion eats meat." The sentence the feed card shows and speaks for an animal (one for every species and language: they are in the voice list, see clips.ts).
import type { Lang } from '../i18n';
import { foodsOf, type FoodKind } from './diet';
import type { Species } from './types';

const FOOD_WORD: Record<Lang, Record<FoodKind, string>> = {
  en: { plants: 'plants', meat: 'meat', fish: 'fish', insects: 'insects', nectar: 'nectar' },
  af: { plants: 'plante', meat: 'vleis', fish: 'vis', insects: 'insekte', nectar: 'nektar' },
};

/** First words that keep their capital letter in the middle of a sentence (places, people and the names of the prehistoric animals). */
const KEEP: Record<Lang, ReadonlySet<string>> = {
  en: new Set(['African', 'American', 'Asian', 'Atlantic', 'Bactrian', 'Bengal', 'Bornean', 'California', 'Cape', 'Chacma', 'Chinese', 'Eurasian', 'European', 'Galápagos', 'Indian', 'Iberian', 'Japanese', 'Komodo', 'Malayan', 'North', 'Philippine', 'Siberian', 'Tasmanian', 'West', 'Adélie', 'Amur', 'Andean', 'Alpine', 'Pallas\'s', 'Przewalski\'s', 'Verreaux\'s', 'Nile', 'South', 'Compsognathus', 'Velociraptor', 'Pachycephalosaurus', 'Ichthyosaurus', 'Plesiosaurus', 'Parasaurolophus', 'Pteranodon', 'Stegosaurus', 'Ankylosaurus', 'Triceratops', 'Quetzalcoatlus', 'Diplodocus', 'Brachiosaurus', 'Mosasaurus', 'Spinosaurus', 'Tyrannosaurus', 'Gentoo']),
  af: new Set(['Afrikaanse', 'Amerikaanse', 'Asiatiese', 'Bengaalse', 'Chinese', 'Europese', 'Euro-Asiese', 'Iberiese', 'Indiese', 'Japannese', 'Kaapse', 'Kaliforniese', 'Kalifornië-seeleeu', 'Maleise', 'Noord-Amerikaanse', 'Siberiese', 'Suid-Amerikaanse', 'Tasmaniese', 'Adéliepikkewyn', 'Amoer-luiperd', 'Andes-kondor', 'Galapagos-reuseskilpad', 'Gentoo-pikkewyn', 'Pallas-kat', 'Przewalski-perd', 'Compsognathus', 'Velociraptor', 'Pachycephalosourus', 'Ichthyosourus', 'Plesiosourus', 'Parasaurolophus', 'Pteranodon', 'Stegosourus', 'Ankylosourus', 'Triceratops', 'Quetzalcoatlus', 'Diplodocus', 'Brachiosourus', 'Mosasourus', 'Spinosourus', 'Tyrannosourus', 'Komodovaraan']),
};

/** The animal's name in the middle of a sentence ("African lion", "lion"). */
function inSentence(name: string, lang: Lang): string {
  const first = name.split(' ')[0];
  return KEEP[lang].has(first) || KEEP[lang].has(name) ? name : name.charAt(0).toLowerCase() + name.slice(1);
}

/** The foods of an animal as words: "meat", or "a bit of everything" for an animal that takes plants, meat and fish. */
export function foodWords(sp: Pick<Species, 'diet'>, lang: Lang): string {
  if (sp.diet === 'both') return lang === 'af' ? 'bietjie van alles' : 'a bit of everything';
  const w = foodsOf(sp).map((f) => FOOD_WORD[lang][f]);
  return w.length < 2 ? w.join('') : `${w.slice(0, -1).join(', ')} ${lang === 'af' ? 'en' : 'and'} ${w[w.length - 1]}`;
}

/** "The lion eats meat." / "Die leeu eet vleis." */
export function eatsSentence(sp: Pick<Species, 'diet' | 'af' | 'en'>, lang: Lang): string {
  return lang === 'af' ? `Die ${inSentence(sp.af, 'af')} eet ${foodWords(sp, 'af')}.` : `The ${inSentence(sp.en, 'en')} eats ${foodWords(sp, 'en')}.`;
}
