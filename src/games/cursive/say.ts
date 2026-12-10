// The words of the handwriting games, in both languages (they are spread into
// SAY in src/i18n.ts, so each one is also a clip of the voice), and the short
// lessons the tutor gives before each of them.
import type { Step } from '../../content/lessons';

type Pair = { af: string; en: string };

export const WRITING_SAY = {
  gameCursive: { af: 'Lopende skrif', en: 'Cursive letters' },
  gameJoin: { af: 'Skryf aanmekaar', en: 'Join the letters' },
  gamePenPattern: { af: 'Pen-patrone', en: 'Pen patterns' },
  writeTrace: { af: 'Volg die lyn met jou pen.', en: 'Follow the line with your pen.' },
  writeCopy: { af: 'Skryf dit onder die voorbeeld.', en: 'Write it under the model.' },
  writeMemory: { af: 'Kyk mooi. Skryf dit dan uit jou kop.', en: 'Look carefully. Then write it from memory.' },
  patternAsk: { af: 'Volg die patroon met jou pen.', en: 'Follow the pattern with your pen.' },
} satisfies Record<string, Pair>;

const s = (af: string, en: string, show: string): Step => ({ af, en, show });

export const WRITING_LESSONS: Record<string, Step[]> = {
  cursive: [
    s('Hier skryf jy letters aan mekaar, soos in lopende skrif. Begin by die groen kolletjie.', 'Here you write letters joined up, like in cursive. Start at the green dot.', 'big:a|arrow'),
    s('Volg die pyltjie met jou pen of vinger, in een lang lyn sonder om te lig.', 'Follow the arrow with your pen or finger, in one long line without lifting.', 'big:m|arrow'),
    s('Later is die lyn weg, en jy skryf onder die voorbeeld of uit jou kop.', 'Later the line is gone, and you write under the model or from memory.', 'pic:pen'),
  ],
  joinwrite: [
    s('Skryf twee letters of \'n hele woord aanmekaar. Die prentjie wys watter woord dit is.', 'Write two letters or a whole word joined up. The picture shows which word it is.', 'pic:cat|big:cat'),
    s('Die letters hou aan mekaar vas. Lig jou pen net aan die einde vir die kolletjies en streepies.', 'The letters hold on to each other. Lift your pen only at the end for the dots and the bars.', 'big:hi|arrow'),
  ],
  penpattern: [
    s('Volg die patroon met jou pen van links na regs. Begin by die groen kolletjie.', 'Follow the pattern with your pen from left to right. Start at the green dot.', 'pic:water-wave|arrow'),
    s('Gaan stadig en bly op die lyn. As jy afdwaal, wys ek jou weer die pad.', 'Go slowly and stay on the line. If you wander off, I show you the way again.', 'pic:pen'),
  ],
};
