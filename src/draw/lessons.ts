// Learn to draw: pictures made one step at a time, from simple shapes.
// A lesson is a list of steps; a step is the one or two lines the child
// draws next. The pictures are on a square of 100 × 100.

/** One line of a drawing: a path, or (dot) a little filled round spot. */
export interface Piece {
  d: string;
  dot?: boolean;
  /** how thick the line is, compared with the usual line (1): fine hatching is 0.5 */
  w?: number;
  /** a path (see `d`): only what lies inside it is drawn (for patterns such as scales and feathers) */
  clip?: string;
}

export interface Lesson {
  id: string;
  af: string;
  en: string;
  /** 1 easy · 2 a bit more · 3 for the best drawers · 4 detailed pictures for the older children */
  level: 1 | 2 | 3 | 4;
  /** the picture lies on a square of this many units (100 when it is not said): detailed pictures use 200 */
  size?: number;
  steps: Piece[][];
}

const f = (n: number): string => String(Math.round(n * 10) / 10);

/** An oval. */
export const oval = (cx: number, cy: number, rx: number, ry: number): Piece => ({
  d: `M${f(cx - rx)} ${f(cy)} A${f(rx)} ${f(ry)} 0 1 0 ${f(cx + rx)} ${f(cy)} A${f(rx)} ${f(ry)} 0 1 0 ${f(cx - rx)} ${f(cy)}Z`,
});
/** A circle. */
export const circle = (cx: number, cy: number, r: number): Piece => oval(cx, cy, r, r);
/** A little spot (an eye, a nose). */
export const spot = (x: number, y: number, r = 2.6): Piece => ({ d: `M${f(x - r)} ${f(y)} A${r} ${r} 0 1 0 ${f(x + r)} ${f(y)} A${r} ${r} 0 1 0 ${f(x - r)} ${f(y)}Z`, dot: true });
/** Any line, as a path (see the SVG path commands). */
export const line = (d: string): Piece => ({ d });

const P = line;
const C = circle;
const O = oval;
const S = spot;

export const LESSONS: Lesson[] = [
  {
    id: 'fish', af: 'Vis', en: 'Fish', level: 1,
    steps: [[O(46, 50, 28, 18)], [P('M72 50 L92 34 L92 66 Z')], [S(34, 45)], [P('M44 33 Q52 20 58 34'), P('M20 52 Q24 56 28 54')], [C(14, 30, 3.5), C(8, 18, 2.5)]],
  },
  {
    id: 'cat', af: 'Kat', en: 'Cat', level: 1,
    steps: [[O(50, 58, 28, 24)], [P('M26 46 L24 16 L44 33'), P('M74 46 L76 16 L56 33')], [S(40, 54), S(60, 54)], [P('M46 62 L54 62 L50 67 Z'), P('M50 67 Q44 74 38 70'), P('M50 67 Q56 74 62 70')], [P('M30 64 L10 60'), P('M30 68 L10 70'), P('M70 64 L90 60'), P('M70 68 L90 70')]],
  },
  {
    id: 'dog', af: 'Hond', en: 'Dog', level: 1,
    steps: [[O(50, 48, 24, 26)], [O(22, 52, 9, 20), O(78, 52, 9, 20)], [S(40, 44), S(60, 44)], [S(50, 58, 4.5)], [P('M50 62 V68'), P('M41 70 Q50 78 59 70'), P('M46 74 Q50 88 54 74')]],
  },
  {
    id: 'mouse', af: 'Muis', en: 'Mouse', level: 1,
    steps: [[O(50, 60, 26, 22)], [C(32, 34, 11), C(68, 34, 11)], [S(41, 56), S(59, 56)], [S(50, 66, 3.5)], [P('M30 66 L12 62'), P('M30 70 L12 76'), P('M70 66 L88 62'), P('M70 70 L88 76')], [P('M76 70 Q98 66 92 90')]],
  },
  {
    id: 'rabbit', af: 'Konyn', en: 'Rabbit', level: 1,
    steps: [[O(50, 64, 24, 22)], [O(38, 26, 8, 22), O(62, 26, 8, 22)], [S(42, 60), S(58, 60)], [S(50, 68, 3)], [P('M50 71 V75'), P('M43 78 Q50 82 50 75 Q50 82 57 78')], [P('M30 68 L12 64'), P('M30 72 L12 78'), P('M70 68 L88 64'), P('M70 72 L88 78')]],
  },
  {
    id: 'pig', af: 'Vark', en: 'Pig', level: 1,
    steps: [[C(50, 54, 28)], [P('M28 36 L22 14 L42 28'), P('M72 36 L78 14 L58 28')], [S(38, 46), S(62, 46)], [O(50, 64, 12, 9)], [S(45, 64, 2), S(55, 64, 2)]],
  },
  {
    id: 'bear', af: 'Beer', en: 'Bear', level: 1,
    steps: [[C(50, 56, 28)], [C(26, 30, 10), C(74, 30, 10)], [S(39, 50), S(61, 50)], [O(50, 66, 12, 9)], [S(50, 62, 3.5), P('M50 65 V70'), P('M44 73 Q50 77 56 73')]],
  },
  {
    id: 'cow', af: 'Koei', en: 'Cow', level: 1,
    steps: [[O(50, 56, 24, 28)], [O(20, 36, 11, 6), O(80, 36, 11, 6)], [P('M34 32 Q30 20 36 12'), P('M66 32 Q70 20 64 12')], [S(40, 48), S(60, 48)], [O(50, 74, 16, 11), S(44, 74, 2.2), S(56, 74, 2.2)], [C(34, 62, 4.5), C(68, 58, 3.5)]],
  },
  {
    id: 'ladybird', af: 'Liewenheersbesie', en: 'Ladybird', level: 1,
    steps: [[C(50, 58, 30)], [P('M32 36 Q50 20 68 36')], [P('M50 28 V88')], [S(36, 56, 5), S(64, 56, 5), S(38, 72, 5), S(62, 72, 5)], [P('M42 24 L36 12'), P('M58 24 L64 12')]],
  },
  {
    id: 'bird', af: 'Voël', en: 'Bird', level: 1,
    steps: [[C(46, 58, 24)], [C(70, 38, 14)], [S(74, 34), P('M82 36 L96 40 L82 44')], [P('M34 56 Q46 46 56 60 Q46 70 34 56')], [P('M26 62 L8 56'), P('M26 66 L8 68'), P('M42 82 V94'), P('M52 82 V94')]],
  },
  {
    id: 'whale', af: 'Walvis', en: 'Whale', level: 1,
    steps: [[P('M10 60 Q10 32 50 32 Q86 32 90 56 Q84 70 60 74 Q24 78 10 60 Z')], [P('M88 56 Q98 44 98 32'), P('M88 58 Q99 62 99 74')], [S(28, 52), P('M16 62 Q26 68 36 66')], [P('M46 32 V18'), P('M46 18 Q38 12 34 18'), P('M46 18 Q54 12 58 18')], [P('M4 86 Q14 80 24 86 Q34 92 44 86 Q54 80 64 86 Q74 92 84 86 Q92 82 98 86')]],
  },
  {
    id: 'house', af: 'Huis', en: 'House', level: 1,
    steps: [[P('M20 90 V50 H80 V90 Z')], [P('M12 52 L50 20 L88 52 Z')], [P('M44 90 V68 H56 V90')], [P('M62 58 H74 V70 H62 Z'), P('M26 58 H38 V70 H26 Z')], [P('M68 38 V24 H76 V44'), C(14, 14, 7)]],
  },
  {
    id: 'flower', af: 'Blom', en: 'Flower', level: 1,
    steps: [[C(50, 34, 8)], [C(50, 16, 9), C(68, 28, 9), C(62, 49, 9), C(38, 49, 9), C(32, 28, 9)], [P('M50 56 Q44 76 50 94')], [P('M49 78 Q32 66 27 76 Q38 86 49 78'), P('M50 70 Q66 58 73 68 Q62 78 50 70')]],
  },
  {
    id: 'tree', af: 'Boom', en: 'Tree', level: 1,
    steps: [[P('M43 94 V62 H57 V94')], [C(50, 38, 27)], [S(40, 32, 3.5), S(60, 28, 3.5), S(58, 48, 3.5), S(42, 50, 3.5)], [P('M18 94 H82')]],
  },
  {
    id: 'sun', af: 'Son', en: 'Sun', level: 1,
    steps: [[C(50, 50, 20)], [P('M50 20 V8'), P('M50 80 V92'), P('M20 50 H8'), P('M80 50 H92')], [P('M29 29 L21 21'), P('M71 71 L79 79'), P('M71 29 L79 21'), P('M29 71 L21 79')], [S(43, 45), S(57, 45)], [P('M41 56 Q50 65 59 56')]],
  },
  {
    id: 'heart', af: 'Hartjie', en: 'Heart', level: 1,
    steps: [[P('M50 88 L14 50 Q4 30 22 22 Q40 14 50 34 Q60 14 78 22 Q96 30 86 50 Z')], [P('M26 34 Q30 26 38 26')], [S(40, 52, 3), S(60, 52, 3)], [P('M42 62 Q50 70 58 62')]],
  },
  {
    id: 'star', af: 'Ster', en: 'Star', level: 1,
    steps: [[P('M50 8 L61 38 L93 38 L67 57 L77 88 L50 69 L23 88 L33 57 L7 38 L39 38 Z')], [S(42, 44, 3), S(58, 44, 3)], [P('M43 56 Q50 63 57 56')]],
  },
  {
    id: 'duck', af: 'Eend', en: 'Duck', level: 2,
    steps: [[O(44, 66, 30, 20)], [C(70, 38, 16)], [P('M84 38 L98 42 L84 46'), S(72, 34)], [P('M32 62 Q44 52 58 66')], [P('M16 60 L6 50 L20 66')], [P('M40 86 V94 H32'), P('M54 86 V94 H46'), P('M2 97 H98')]],
  },
  {
    id: 'owl', af: 'Uil', en: 'Owl', level: 2,
    steps: [[O(50, 58, 28, 34)], [P('M30 30 L28 14 L42 25'), P('M70 30 L72 14 L58 25')], [C(38, 46, 10), C(62, 46, 10)], [S(38, 46, 4), S(62, 46, 4), P('M45 54 L55 54 L50 64 Z')], [P('M24 54 Q14 72 30 84'), P('M76 54 Q86 72 70 84')], [P('M42 72 Q50 78 58 72'), P('M44 80 Q50 85 56 80'), P('M40 92 V98'), P('M60 92 V98')]],
  },
  {
    id: 'butterfly', af: 'Skoenlapper', en: 'Butterfly', level: 2,
    steps: [[O(50, 54, 4, 24)], [C(50, 26, 5.5), P('M48 22 Q44 10 38 8'), P('M52 22 Q56 10 62 8')], [P('M46 44 Q14 6 12 40 Q12 54 46 52'), P('M54 44 Q86 6 88 40 Q88 54 54 52')], [P('M46 56 Q18 58 24 80 Q40 90 46 64'), P('M54 56 Q82 58 76 80 Q60 90 54 64')], [C(28, 34, 5), C(72, 34, 5), C(32, 72, 4), C(68, 72, 4)]],
  },
  {
    id: 'snail', af: 'Slak', en: 'Snail', level: 2,
    steps: [[C(60, 46, 26)], [C(60, 46, 16), C(60, 46, 6)], [O(46, 82, 40, 9)], [P('M8 82 Q2 62 14 58')], [P('M14 58 L10 46'), P('M17 58 L22 46'), S(10, 44, 3), S(22, 44, 3), S(13, 66, 2.4)]],
  },
  {
    id: 'turtle', af: 'Skilpad', en: 'Turtle', level: 2,
    steps: [[P('M16 64 Q16 30 50 30 Q84 30 84 64 Z')], [P('M50 30 V64'), P('M32 40 Q36 52 34 64'), P('M68 40 Q64 52 66 64')], [O(90, 54, 9, 8), S(93, 51, 2)], [O(30, 72, 9, 6), O(70, 72, 9, 6)], [P('M16 64 L5 68 L16 69')]],
  },
  {
    id: 'frog', af: 'Padda', en: 'Frog', level: 2,
    steps: [[O(50, 58, 34, 24)], [C(34, 34, 11), C(66, 34, 11)], [S(34, 34, 4), S(66, 34, 4)], [P('M24 62 Q50 84 76 62'), S(46, 52, 2), S(54, 52, 2)], [O(20, 84, 13, 8), O(80, 84, 13, 8)]],
  },
  {
    id: 'penguin', af: 'Pikkewyn', en: 'Penguin', level: 2,
    steps: [[O(50, 56, 26, 36)], [O(50, 64, 17, 26)], [S(42, 34), S(58, 34), P('M44 40 L56 40 L50 49 Z')], [P('M24 52 Q10 66 20 80'), P('M76 52 Q90 66 80 80')], [P('M34 92 Q40 100 48 92'), P('M52 92 Q60 100 66 92')]],
  },
  {
    id: 'lion', af: 'Leeu', en: 'Lion', level: 2,
    steps: [[C(50, 50, 40)], [O(50, 56, 24, 26)], [C(26, 24, 8), C(74, 24, 8)], [S(40, 50), S(60, 50)], [P('M44 58 H56 L50 65 Z'), P('M50 65 V70'), P('M50 70 Q43 77 37 72'), P('M50 70 Q57 77 63 72')]],
  },
  {
    id: 'monkey', af: 'Aap', en: 'Monkey', level: 2,
    steps: [[C(50, 52, 26)], [C(22, 52, 10), C(78, 52, 10)], [O(50, 64, 15, 13)], [S(40, 46), S(60, 46)], [S(46, 60, 2), S(54, 60, 2), P('M42 69 Q50 76 58 69')], [P('M34 34 Q50 24 66 34')]],
  },
  {
    id: 'crab', af: 'Krap', en: 'Crab', level: 2,
    steps: [[O(50, 62, 27, 18)], [C(18, 34, 10), C(82, 34, 10), P('M30 54 Q18 50 18 44'), P('M70 54 Q82 50 82 44')], [P('M42 46 V36'), P('M58 46 V36'), S(42, 33, 3.5), S(58, 33, 3.5)], [P('M26 68 L10 76'), P('M28 74 L14 86'), P('M74 68 L90 76'), P('M72 74 L86 86')], [P('M43 68 Q50 75 57 68')]],
  },
  {
    id: 'snake', af: 'Slang', en: 'Snake', level: 2,
    steps: [[O(50, 84, 36, 10)], [O(50, 66, 28, 9)], [O(50, 49, 19, 8)], [C(52, 30, 11)], [S(47, 28, 2.2), S(57, 28, 2.2), P('M52 41 V50'), P('M52 50 L48 55'), P('M52 50 L56 55')]],
  },
  {
    id: 'unicorn', af: 'Eenhoring', en: 'Unicorn', level: 2,
    steps: [[O(52, 62, 22, 28)], [P('M52 10 L44 36'), P('M52 10 L60 36'), P('M47 26 H57')], [P('M34 38 L30 22 L42 32'), P('M70 38 L74 22 L62 32')], [P('M30 44 Q14 52 22 66 Q10 74 24 86'), P('M70 44 Q86 52 78 66')], [S(44, 58), S(60, 58), O(52, 78, 8, 5), S(49, 78, 1.6), S(55, 78, 1.6)], [P('M40 48 L44 44'), P('M64 48 L60 44')]],
  },
  {
    id: 'elephant', af: 'Olifant', en: 'Elephant', level: 3,
    steps: [[C(50, 46, 26)], [O(16, 46, 13, 22), O(84, 46, 13, 22)], [P('M42 64 Q38 92 54 92 Q66 92 66 82'), P('M58 64 Q58 80 56 83')], [S(40, 40, 2.8), S(60, 40, 2.8)], [P('M37 68 Q26 78 32 88'), P('M63 68 Q74 78 68 88')]],
  },
  {
    id: 'giraffe', af: 'Kameelperd', en: 'Giraffe', level: 3,
    steps: [[O(38, 74, 26, 14)], [P('M18 84 V98'), P('M28 87 V98'), P('M48 87 V98'), P('M58 84 V98')], [P('M52 64 L66 26'), P('M62 70 L78 30')], [O(80, 20, 13, 8), S(86, 19, 2)], [P('M76 13 L75 6'), P('M85 13 L87 6'), S(75, 5, 2), S(87, 5, 2)], [C(30, 72, 4), C(44, 78, 3.5), C(66, 50, 3), P('M12 70 Q6 76 8 86')]],
  },
  {
    id: 'dinosaur', af: 'Dinosourus', en: 'Dinosaur', level: 3,
    steps: [[O(48, 62, 34, 18)], [P('M24 46 L30 30 L36 44'), P('M38 44 L45 26 L52 43'), P('M54 44 L61 28 L67 46')], [P('M80 52 Q92 52 92 46 Q92 38 84 38 Q80 38 80 46'), S(86, 43, 2)], [P('M28 78 V94 H40 V78'), P('M58 78 V94 H70 V78')], [P('M14 64 L2 72 L16 72')]],
  },
  {
    id: 'car', af: 'Kar', en: 'Car', level: 2,
    steps: [[P('M8 68 V56 Q8 52 14 52 L26 52 L36 34 H66 L78 52 H88 Q94 52 94 56 V68 Z')], [P('M30 52 L38 38 H48 V52 Z'), P('M52 38 H64 L72 52 H52 Z')], [C(28, 70, 10), C(74, 70, 10)], [C(28, 70, 4), C(74, 70, 4)], [P('M88 56 H92'), P('M8 60 H12')]],
  },
  {
    id: 'boat', af: 'Boot', en: 'Boat', level: 2,
    steps: [[P('M14 68 H86 L74 86 H26 Z')], [P('M50 68 V14')], [P('M55 18 L84 62 H55 Z'), P('M45 28 L22 62 H45 Z')], [P('M50 14 L62 18 L50 22')], [P('M4 92 Q12 86 20 92 Q28 98 36 92 Q44 86 52 92 Q60 98 68 92 Q76 86 84 92 Q92 98 98 92')]],
  },
  {
    id: 'rocket', af: 'Vuurpyl', en: 'Rocket', level: 2,
    steps: [[P('M50 6 Q72 24 72 56 V78 H28 V56 Q28 24 50 6 Z')], [C(50, 40, 10)], [P('M28 62 L14 84 L28 76'), P('M72 62 L86 84 L72 76')], [P('M38 78 Q50 100 62 78')], [S(10, 20, 2), S(90, 30, 2), S(84, 10, 1.6), S(14, 50, 1.6)]],
  },
  {
    id: 'train', af: 'Trein', en: 'Train', level: 3,
    steps: [[P('M52 78 V28 H86 V78 Z')], [P('M58 36 H80 V54 H58 Z')], [P('M10 78 V48 H52')], [P('M18 48 V34 H32 V48')], [C(26, 22, 5), C(36, 12, 6)], [C(24, 84, 8), C(46, 84, 8), C(72, 84, 8)], [P('M8 78 H92'), P('M2 94 H98')]],
  },
];

export const LESSON_BY_ID = new Map(LESSONS.map((l) => [l.id, l]));

/** Which lessons suit a girl or a boy first (everyone can do all of them). */
const LIKES: Record<string, string[]> = {
  girl: ['unicorn', 'butterfly', 'flower', 'heart', 'cat', 'rabbit', 'ladybird', 'bird'],
  boy: ['car', 'rocket', 'dinosaur', 'train', 'boat', 'lion', 'whale', 'dog'],
  other: [],
};

/** The lessons in the order a child sees them: the easy ones first, and what suits the child before the rest. */
export function lessonsFor(gender: 'girl' | 'boy' | 'other' | undefined): Lesson[] {
  const likes = LIKES[gender ?? 'other'];
  const rank = (l: Lesson): number => {
    const i = likes.indexOf(l.id);
    return i < 0 ? 99 : i;
  };
  return [...LESSONS].sort((a, b) => a.level - b.level || rank(a) - rank(b));
}

/** The picture of a finished lesson, as the markup of an SVG (for the list and the "well done" page). */
export function lessonSvg(l: Lesson, upTo = l.steps.length, ink = '#2b2b2b'): string {
  const parts: string[] = [];
  const defs: string[] = [];
  const base = lineWidth(l);
  l.steps.slice(0, upTo).forEach((step) => {
    for (const p of step) parts.push(pathMarkup(p, defs, ink, base, ''));
  });
  return (defs.length ? `<defs>${defs.join('')}</defs>` : '') + parts.join('');
}

/** How thick the usual line of a lesson is: 2.6 on a square of 100, finer on the bigger squares of the detailed pictures. */
export const lineWidth = (l: Lesson): number => ((l.size ?? 100) > 300 ? 1.7 : (l.size ?? 100) > 100 ? 1.25 : 2.6);

let clipCount = 0;
/** One piece as markup; a piece with a clip puts the clip in the defs. (Ids only have to differ inside one drawing.) */
export function pathMarkup(p: Piece, defs: string[], ink: string, base: number, extra: string, style = ''): string {
  let clip = '';
  if (p.clip) {
    const id = `cp${++clipCount}`;
    defs.push(`<clipPath id="${id}"><path d="${p.clip}"/></clipPath>`);
    clip = ` clip-path="url(#${id})"`;
  }
  const w = Math.round(base * (p.w ?? 1) * 100) / 100;
  return `<path${extra} d="${p.d}" fill="${p.dot ? ink : 'none'}" stroke="${ink}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${clip}${style}/>`;
}
