// Flags of some countries, drawn by the app from stripes and simple shapes
// (a little simpler than the real ones, but each easy to tell from the others).
const NS = 'http://www.w3.org/2000/svg';

type Shape = string;

const rect = (x: number, y: number, w: number, h: number, fill: string): Shape => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
const circle = (cx: number, cy: number, r: number, fill: string): Shape => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
const poly = (points: string, fill: string): Shape => `<polygon points="${points}" fill="${fill}"/>`;
const star = (cx: number, cy: number, r: number, fill: string): Shape => {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 ? r * 0.4 : r;
    pts.push(`${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`);
  }
  return poly(pts.join(' '), fill);
};
const stripesH = (...colours: string[]): Shape[] => colours.map((c, i) => rect(0, (60 / colours.length) * i, 90, 60 / colours.length + 0.5, c));
const stripesV = (...colours: string[]): Shape[] => colours.map((c, i) => rect((90 / colours.length) * i, 0, 90 / colours.length + 0.5, 60, c));

/** The 90 × 60 drawings, by country code. */
const FLAGS: Record<string, Shape[]> = {
  nl: stripesH('#ae1c28', '#ffffff', '#21468b'),
  fr: stripesV('#21468b', '#ffffff', '#ed2939'),
  de: stripesH('#000000', '#dd0000', '#ffce00'),
  it: stripesV('#009246', '#ffffff', '#ce2b37'),
  ru: stripesH('#ffffff', '#0039a6', '#d52b1e'),
  se: [rect(0, 0, 90, 60, '#006aa7'), rect(25, 0, 12, 60, '#fecc00'), rect(0, 24, 90, 12, '#fecc00')],
  jp: [rect(0, 0, 90, 60, '#ffffff'), circle(45, 30, 17, '#bc002d')],
  ng: stripesV('#008751', '#ffffff', '#008751'),
  in: [...stripesH('#ff9933', '#ffffff', '#138808'), circle(45, 30, 7, 'none'), `<circle cx="45" cy="30" r="7" fill="none" stroke="#000080" stroke-width="1.6"/>`],
  cn: [rect(0, 0, 90, 60, '#de2910'), star(17, 17, 10, '#ffde00'), star(36, 8, 3.5, '#ffde00'), star(42, 16, 3.5, '#ffde00'), star(42, 26, 3.5, '#ffde00'), star(36, 33, 3.5, '#ffde00')],
  ca: [rect(0, 0, 90, 60, '#ffffff'), rect(0, 0, 22, 60, '#d52b1e'), rect(68, 0, 22, 60, '#d52b1e'), poly('45,12 50,25 62,22 54,33 58,46 47,41 47,50 43,50 43,41 32,46 36,33 28,22 40,25', '#d52b1e')],
  mx: [...stripesV('#006847', '#ffffff', '#ce1126'), circle(45, 30, 7, '#8a5a2b')],
  br: [rect(0, 0, 90, 60, '#009c3b'), poly('45,6 84,30 45,54 6,30', '#ffdf00'), circle(45, 30, 13, '#002776'), `<path d="M33 28 Q45 24 57 33" stroke="#ffffff" stroke-width="2.4" fill="none"/>`],
  za: [
    rect(0, 0, 90, 30, '#e03c31'), rect(0, 30, 90, 30, '#001489'),
    `<path d="M-2 -2L40 30L-2 62M40 30H92" stroke="#ffffff" stroke-width="17" fill="none"/>`,
    `<path d="M-2 -2L40 30L-2 62M40 30H92" stroke="#007749" stroke-width="10" fill="none"/>`,
    poly('0,3 29,30 0,57', '#ffb612'), poly('0,11 21,30 0,49', '#000000'),
  ],
  gb: [rect(0, 0, 90, 60, '#012169'), `<path d="M0 0L90 60M90 0L0 60" stroke="#ffffff" stroke-width="12"/>`, `<path d="M0 0L90 60M90 0L0 60" stroke="#c8102e" stroke-width="5"/>`, rect(36, 0, 18, 60, '#ffffff'), rect(0, 21, 90, 18, '#ffffff'), rect(39, 0, 12, 60, '#c8102e'), rect(0, 24, 90, 12, '#c8102e')],
  us: [...stripesH('#b22234', '#ffffff', '#b22234', '#ffffff', '#b22234', '#ffffff', '#b22234'), rect(0, 0, 40, 32, '#3c3b6e'), ...[[8, 7], [20, 7], [32, 7], [14, 16], [26, 16], [8, 25], [20, 25], [32, 25]].map(([x, y]) => star(x, y, 3.4, '#ffffff'))],
};

export const FLAG_IDS = Object.keys(FLAGS);

/** A flag as a picture that can sit in a button. */
export function flag(id: string, cls = 'flag'): SVGElement {
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 90 60');
  svg.setAttribute('class', cls);
  svg.setAttribute('data-flag', id);
  svg.setAttribute('role', 'img');
  svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
  svg.innerHTML = (FLAGS[id] ?? []).join('') + `<rect x="0.5" y="0.5" width="89" height="59" fill="none" stroke="rgba(0,0,0,0.25)" stroke-width="1"/>`;
  return svg;
}
