// The voice of a unit is a pack of its own (like one Bible story): it is fetched when the unit opens,
// and let go of when another unit opens.
import { lang, type Lang } from '../i18n';
import { packOfUnit } from '../content/deep';
import type { Unit } from '../content/deep/kit';
import { closeVoicePack, openVoicePack } from '../voice/player';

let openPack: string | null = null;

export async function openUnitVoice(u: Unit, l: Lang = lang()): Promise<void> {
  const name = packOfUnit(u);
  if (openPack && openPack !== name) closeVoicePack(openPack);
  openPack = name;
  await openVoicePack(name, l);
}
