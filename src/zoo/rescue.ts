// The animal hospital and conservation centre. Now and then a rescued, hurt animal of a rare kind is offered to the
// child (at most one a day, and only while the centre stands and no other patient is being nursed). The child and
// the vet nurse it over a few days (a care meter), then it is let go in the wild: dollars, a sticker, a goal and a
// short true fact about protecting that kind of animal. Gentle: an offer can be left, and nothing is ever lost.
// Pure; `rnd` is the zoo's random generator.
import { ITEM } from './catalogue';
import { speciesOf } from './data';
import type { FbEv } from './events';
import { onDuty } from './crew';
import { bedsFree, healMult, offerChance } from './b5-hosp';
import type { Zoo } from './types';

export const CENTRE = 'conservation-centre';

export interface RescueInfo {
  /** dollars for letting it go */
  reward: number;
  /** a short fact that is true (af and en) */
  fact: { af: string; en: string };
}

const RHINO: RescueInfo = {
  reward: 450,
  fact: { af: 'Renosters word gejag vir hul horings. Wagte patrolleer die parke om hulle veilig te hou.', en: 'Rhinos are hunted for their horns. Rangers patrol the parks to keep them safe.' },
};
const PANGOLIN: RescueInfo = {
  reward: 400,
  fact: { af: 'Ietermagô-skubbe is van keratien gemaak, net soos jou naels. Hulle word daarvoor gejag, daarom moet ons hierdie skaam diere beskerm.', en: 'Pangolin scales are made of keratin, just like your fingernails. Pangolins are hunted for them, so we must protect these shy animals.' },
};
const TURTLE: RescueInfo = {
  reward: 300,
  fact: { af: 'Seeskilpaaie lê hul eiers op strande. As ons strande skoon en snags donker hou, kan die kleintjies die see vind.', en: 'Sea turtles lay their eggs on beaches. Keeping beaches clean and dark at night helps the babies find the sea.' },
};

/** The animals that can be rescued, with what is true about protecting them (species ids). Only kinds where the fact is certain. */
export const RESCUE: Readonly<Record<string, RescueInfo>> = {
  'black-rhino': RHINO,
  'white-rhino': RHINO,
  'ground-pangolin': PANGOLIN,
  'african-penguin': {
    reward: 300,
    fact: { af: 'Afrikapikkewyne woon aan die kus van Suid-Afrika en Namibië. Vrywilligers maak olierige pikkewyne skoon en laat hulle weer vry.', en: 'African penguins live on the coast of South Africa and Namibia. Volunteers clean oiled penguins and set them free again.' },
  },
  'african-wild-dog': {
    reward: 350,
    fact: { af: 'Wildehonde jag in troppe en het groot wilde gebiede nodig. As ons hulle land beskerm, kan die troppe oorleef.', en: 'African wild dogs hunt in packs and need big wild spaces. Protecting their land helps the packs to survive.' },
  },
  'cape-vulture': {
    reward: 250,
    fact: { af: 'Aasvoëls ruim die natuur op en keer dat siektes versprei. Baie word per ongeluk vergiftig, daarom moet ons hulle beskerm.', en: 'Vultures clean up nature and stop diseases from spreading. Many are poisoned by accident, so we must protect them.' },
  },
  cheetah: {
    reward: 350,
    fact: { af: 'Jagluiperds is die vinnigste landdiere, maar daar is nie meer baie nie. Hulle het wye oop land nodig om te hardloop en te jag.', en: 'Cheetahs are the fastest land animals, but there are not many left. They need wide open land to run and hunt.' },
  },
  'green-sea-turtle': TURTLE,
  'loggerhead-turtle': TURTLE,
  'giant-panda': {
    reward: 500,
    fact: { af: 'Reuse-pandas woon in bamboesbosse in China. Omdat mense hierdie bosse beskerm, het hul getalle weer gegroei.', en: 'Giant pandas live in bamboo forests in China. Because people protect these forests, their numbers have grown again.' },
  },
};
export const RESCUE_IDS: readonly string[] = Object.keys(RESCUE).filter((id) => speciesOf(id));

/** Care that the vet gives, and that the child gives, as a share of the meter for each game minute / for each tap. */
export const CARE = { vet: 100 / (3 * 1440), alone: 100 / (12 * 1440), tap: 12, tapGap: 20 } as const;

export const hasCentre = (zoo: Zoo): boolean => zoo.items.some((i) => i.kind === CENTRE && ITEM.has(i.kind));
const stamp = (zoo: Zoo): number => zoo.day * 1440 + zoo.minute;

/** A rescued animal is offered (at most one a day; not while there is a patient or an offer); false when none. Call when a new day begins. */
export function maybeOffer(zoo: Zoo, rnd: () => number, ev: FbEv[]): boolean {
  const x = zoo.extra;
  if (!hasCentre(zoo) || (x.patient && bedsFree(zoo) <= 0) || x.offer || x.ev.rescue === zoo.day || !RESCUE_IDS.length) return false;
  x.ev.rescue = zoo.day;
  if (rnd() >= offerChance(zoo)) return false;
  x.offer = RESCUE_IDS[Math.floor(rnd() * RESCUE_IDS.length)];
  ev.push({ type: 'offer', sp: x.offer });
  return true;
}

/** The child takes the animal in. */
export function acceptOffer(zoo: Zoo): boolean {
  const x = zoo.extra;
  if (!x.offer || (x.patient && bedsFree(zoo) <= 0)) return false;
  const fresh = { sp: x.offer, care: 0, day: zoo.day, last: -1e9 };
  // (a free bed in the ward takes the next one when the first bed is full: see b5-hosp.ts)
  if (x.patient) x.b5.hosp.ward.push(fresh);
  else x.patient = fresh;
  x.offer = null;
  x.stats.rescued++;
  return true;
}
/** "Not now": the animal goes to another centre (nothing is lost). */
export function declineOffer(zoo: Zoo): void {
  zoo.extra.offer = null;
}

/** The child gives care (a cuddle, food, a clean bandage): the meter goes up a bit; not again for a short while. */
export function giveCare(zoo: Zoo): { ok: boolean; care: number } {
  const p = zoo.extra.patient;
  if (!p || p.care >= 100) return { ok: false, care: p?.care ?? 0 };
  if (stamp(zoo) - p.last < CARE.tapGap) return { ok: false, care: p.care };
  p.last = stamp(zoo);
  p.care = Math.min(100, p.care + CARE.tap);
  return { ok: true, care: p.care };
}

/** How many game minutes until the child can give care again (0: now). */
export const careWait = (zoo: Zoo): number => {
  const p = zoo.extra.patient;
  return p ? Math.max(0, Math.ceil(CARE.tapGap - (stamp(zoo) - p.last))) : 0;
};

/** The vet (and time) heal the patient: `gm` game minutes pass. */
export function stepRescue(zoo: Zoo, gm: number, ev: FbEv[]): void {
  const p = zoo.extra.patient;
  if (!p || p.care >= 100) return;
  const vet = onDuty(zoo, 'vet').length > 0;
  p.care = Math.min(100, p.care + (vet ? CARE.vet : CARE.alone) * gm * healMult(zoo));
  if (p.care >= 100) ev.push({ type: 'patient', phase: 'well', sp: p.sp });
}

/** The animal is well: it is let go in the wild. */
export function releasePatient(zoo: Zoo): { ok: boolean; sp: string; dollars: number } | null {
  const p = zoo.extra.patient;
  if (!p || p.care < 100) return null;
  const info = RESCUE[p.sp];
  const dollars = info?.reward ?? 200;
  zoo.dollars += dollars;
  zoo.extra.patient = null;
  zoo.extra.released.push(p.sp);
  zoo.extra.stats.released++;
  return { ok: true, sp: p.sp, dollars };
}

/** The true fact about protecting a kind of animal, in a language ('' when there is none). */
export const factOf = (sp: string, lang: 'af' | 'en'): string => RESCUE[sp]?.fact[lang] ?? '';

/** Every fact (for the voice list). */
export function rescueFacts(lang: 'af' | 'en'): string[] {
  return [...new Set(Object.values(RESCUE).map((r) => r.fact[lang]))];
}
