// The pictures of the hiding game, drawn here as simple shapes (original
// artwork): the places (160 x 100) and the few things the picture set has
// no picture of (each in a box of 40 x 40).
import type { SceneId } from '../../content/seek';

/** The scenery of each place: sky, ground and what stands about. Things to find are laid over it. */
export const SCENERY: Record<SceneId, string> = {
  beach: `
    <defs><linearGradient id="sk-beach" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd8ff"/><stop offset="1" stop-color="#e3f5ff"/></linearGradient></defs>
    <rect width="160" height="100" fill="url(#sk-beach)"/>
    <circle cx="136" cy="16" r="9" fill="#ffd54a"/>
    <rect y="38" width="160" height="26" fill="#3fa9e0"/>
    <path d="M0 44 q10 -5 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" fill="none" stroke="#bfe8ff" stroke-width="1.4"/>
    <path d="M0 52 q10 -5 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" fill="none" stroke="#8fd0f5" stroke-width="1.4"/>
    <path d="M0 62 q40 -8 80 0 t80 0 V100 H0 Z" fill="#f4dca6"/>
    <path d="M0 80 q50 -6 100 2 t60 -2" fill="none" stroke="#e6c887" stroke-width="1.2"/>`,
  city: `
    <rect width="160" height="100" fill="#cfe9ff"/>
    <g fill="#9bb4cc"><rect x="4" y="14" width="26" height="56"/><rect x="38" y="30" width="22" height="40"/><rect x="68" y="8" width="28" height="62"/><rect x="104" y="26" width="24" height="44"/><rect x="134" y="18" width="24" height="52"/></g>
    <g fill="#e9f4ff"><rect x="8" y="20" width="5" height="6"/><rect x="18" y="20" width="5" height="6"/><rect x="8" y="34" width="5" height="6"/><rect x="18" y="34" width="5" height="6"/><rect x="8" y="48" width="5" height="6"/><rect x="18" y="48" width="5" height="6"/><rect x="72" y="14" width="6" height="7"/><rect x="84" y="14" width="6" height="7"/><rect x="72" y="30" width="6" height="7"/><rect x="84" y="30" width="6" height="7"/><rect x="72" y="46" width="6" height="7"/><rect x="84" y="46" width="6" height="7"/><rect x="108" y="32" width="5" height="6"/><rect x="118" y="32" width="5" height="6"/><rect x="138" y="24" width="5" height="6"/><rect x="148" y="24" width="5" height="6"/><rect x="42" y="36" width="5" height="6"/><rect x="52" y="36" width="5" height="6"/></g>
    <rect y="70" width="160" height="30" fill="#7c8793"/>
    <rect y="68" width="160" height="5" fill="#c9c2b4"/>
    <path d="M0 87 H160" stroke="#f4f1d2" stroke-width="1.6" stroke-dasharray="8 6"/>`,
  zoo: `
    <rect width="160" height="100" fill="#cdeeff"/>
    <rect y="40" width="160" height="60" fill="#8fd074"/>
    <g fill="#5fa84c"><circle cx="20" cy="38" r="14"/><circle cx="62" cy="34" r="16"/><circle cx="108" cy="36" r="15"/><circle cx="146" cy="38" r="13"/></g>
    <g fill="#8a5a2b"><rect x="18" y="46" width="4" height="12"/><rect x="60" y="44" width="4" height="14"/><rect x="106" y="46" width="4" height="12"/><rect x="144" y="46" width="4" height="12"/></g>
    <g stroke="#a9754a" stroke-width="2"><path d="M0 58 H160 M0 66 H160"/><path d="M8 54 V70 M28 54 V70 M48 54 V70 M68 54 V70 M88 54 V70 M108 54 V70 M128 54 V70 M148 54 V70"/></g>
    <path d="M0 88 q60 -14 160 -4 V100 H0 Z" fill="#e8d3a2"/>`,
  farm: `
    <rect width="160" height="100" fill="#bfe6ff"/>
    <circle cx="20" cy="14" r="8" fill="#ffd54a"/>
    <path d="M0 52 q40 -22 80 -4 t80 -2 V100 H0 Z" fill="#9fd35f"/>
    <path d="M0 70 q50 -14 100 -2 t60 -4 V100 H0 Z" fill="#7fbf4a"/>
    <rect x="104" y="30" width="38" height="28" fill="#c8402f"/><path d="M100 31 L123 14 L146 31 Z" fill="#9c2f22"/><rect x="116" y="42" width="14" height="16" fill="#f1dcc0"/>
    <g stroke="#b88a5a" stroke-width="2"><path d="M0 72 H70 M0 80 H70"/><path d="M6 68 V84 M26 68 V84 M46 68 V84 M66 68 V84"/></g>
    <path d="M0 92 H160" stroke="#6ba63a" stroke-width="2" stroke-dasharray="3 5"/>`,
  park: `
    <rect width="160" height="100" fill="#c6ebff"/>
    <rect y="38" width="160" height="62" fill="#92d777"/>
    <g fill="#5fa84c"><circle cx="16" cy="32" r="13"/><circle cx="144" cy="30" r="15"/><circle cx="92" cy="30" r="12"/></g>
    <g fill="#8a5a2b"><rect x="14" y="40" width="4" height="12"/><rect x="142" y="40" width="4" height="14"/><rect x="90" y="40" width="4" height="10"/></g>
    <ellipse cx="46" cy="76" rx="26" ry="10" fill="#5fb8e8"/><ellipse cx="46" cy="75" rx="20" ry="6" fill="#8fd0f5"/>
    <path d="M70 100 q20 -34 60 -52" fill="none" stroke="#ead9ae" stroke-width="9" stroke-linecap="round"/>`,
  kitchen: `
    <rect width="160" height="100" fill="#fbeed3"/>
    <g stroke="#ecd9b3" stroke-width="1"><path d="M0 20 H160 M0 40 H160 M0 60 H160"/><path d="M20 0 V62 M40 0 V62 M60 0 V62 M80 0 V62 M100 0 V62 M120 0 V62 M140 0 V62"/></g>
    <rect x="62" y="8" width="36" height="28" rx="2" fill="#bfe6ff" stroke="#a9754a" stroke-width="3"/><path d="M80 8 V36 M62 22 H98" stroke="#a9754a" stroke-width="2"/>
    <rect y="62" width="160" height="38" fill="#b98a5a"/><rect y="58" width="160" height="8" fill="#e9dcc4"/>
    <g fill="#9c6f42"><rect x="6" y="72" width="44" height="22" rx="2"/><rect x="58" y="72" width="44" height="22" rx="2"/><rect x="110" y="72" width="44" height="22" rx="2"/></g>
    <g fill="#e9dcc4"><circle cx="28" cy="83" r="2"/><circle cx="80" cy="83" r="2"/><circle cx="132" cy="83" r="2"/></g>`,
  toyroom: `
    <rect width="160" height="100" fill="#ffe9f2"/>
    <g fill="#ffd6e6"><rect x="0" y="0" width="16" height="64"/><rect x="32" y="0" width="16" height="64"/><rect x="64" y="0" width="16" height="64"/><rect x="96" y="0" width="16" height="64"/><rect x="128" y="0" width="16" height="64"/></g>
    <rect y="64" width="160" height="36" fill="#d9a066"/>
    <g stroke="#c58d55" stroke-width="1"><path d="M0 76 H160 M0 88 H160"/></g>
    <ellipse cx="80" cy="82" rx="56" ry="12" fill="#7ec8e3"/><ellipse cx="80" cy="82" rx="42" ry="8" fill="#a9def0"/>
    <rect x="8" y="14" width="40" height="3" fill="#a9754a"/><rect x="112" y="24" width="40" height="3" fill="#a9754a"/>`,
  sea: `
    <defs><linearGradient id="sk-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#78d0f2"/><stop offset="1" stop-color="#1c78b8"/></linearGradient></defs>
    <rect width="160" height="100" fill="url(#sk-sea)"/>
    <g fill="#ffffff" opacity="0.35"><circle cx="20" cy="30" r="3"/><circle cx="26" cy="20" r="2"/><circle cx="120" cy="40" r="3"/><circle cx="130" cy="28" r="2"/><circle cx="76" cy="16" r="2"/></g>
    <path d="M0 88 q30 -10 60 0 t60 0 t40 -4 V100 H0 Z" fill="#efd89e"/>
    <g fill="none" stroke="#3aa05a" stroke-width="3" stroke-linecap="round"><path d="M14 92 q-5 -10 0 -18 q5 -8 0 -16"/><path d="M24 92 q5 -8 0 -14"/><path d="M140 92 q-5 -10 0 -18 q5 -8 0 -16"/></g>`,
};

const OUT = '#3b2a1a';

/** The things the picture set has no picture of (a box of 40 x 40 each). */
export const DRAWN: Record<string, string> = {
  bench: `<rect x="4" y="12" width="32" height="5" rx="1" fill="#b9814a" stroke="${OUT}" stroke-width="1.2"/><rect x="4" y="19" width="32" height="5" rx="1" fill="#b9814a" stroke="${OUT}" stroke-width="1.2"/><rect x="6" y="26" width="28" height="5" rx="1" fill="#a06d3c" stroke="${OUT}" stroke-width="1.2"/><path d="M8 31 V38 M32 31 V38 M6 12 V26 M34 12 V26" stroke="${OUT}" stroke-width="2" stroke-linecap="round"/>`,
  sandcastle: `<path d="M4 36 H36 V20 H4 Z" fill="#e8c46f" stroke="${OUT}" stroke-width="1.2"/><path d="M4 20 V14 H9 V17 H14 V14 H19 V17 H24 V14 H29 V17 H34 V14 H36 V20" fill="#e8c46f" stroke="${OUT}" stroke-width="1.2"/><rect x="15" y="8" width="10" height="12" fill="#f0d083" stroke="${OUT}" stroke-width="1.2"/><path d="M15 8 L20 3 L25 8" fill="#d94f3d" stroke="${OUT}" stroke-width="1.2"/><path d="M17 36 V28 q3 -5 6 0 V36" fill="#9c7a35"/>`,
  surfboard: `<g transform="rotate(35 20 20)"><path d="M20 2 C28 10 28 30 20 38 C12 30 12 10 20 2 Z" fill="#ff7a59" stroke="${OUT}" stroke-width="1.2"/><path d="M20 4 V36" stroke="#fff" stroke-width="2"/><path d="M14 20 H26" stroke="#ffd54a" stroke-width="2.4"/></g>`,
  starfish: `<path d="M20 3 L24.5 14.5 L37 15 L27.2 22.6 L30.6 34.6 L20 27.8 L9.4 34.6 L12.8 22.6 L3 15 L15.5 14.5 Z" fill="#ff9e5e" stroke="${OUT}" stroke-width="1.2" stroke-linejoin="round"/><g fill="#ffd2a8"><circle cx="20" cy="14" r="1.2"/><circle cx="14" cy="21" r="1.2"/><circle cx="26" cy="21" r="1.2"/><circle cx="20" cy="26" r="1.2"/></g>`,
  swing: `<path d="M6 36 L14 4 L26 4 L34 36" fill="none" stroke="${OUT}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 4 V28 M24 4 V28" stroke="#7a7a7a" stroke-width="1.4"/><rect x="13" y="28" width="14" height="3.4" rx="1" fill="#ff7a59" stroke="${OUT}" stroke-width="1"/>`,
  barn: `<rect x="5" y="16" width="30" height="21" fill="#c8402f" stroke="${OUT}" stroke-width="1.2"/><path d="M2 17 L20 3 L38 17 Z" fill="#9c2f22" stroke="${OUT}" stroke-width="1.2"/><rect x="14" y="24" width="12" height="13" fill="#f1dcc0" stroke="${OUT}" stroke-width="1"/><path d="M14 24 L26 37 M26 24 L14 37" stroke="${OUT}" stroke-width="1"/>`,
  haybale: `<rect x="4" y="12" width="32" height="22" rx="4" fill="#e9c35a" stroke="${OUT}" stroke-width="1.2"/><path d="M4 20 H36 M4 27 H36" stroke="#b8902c" stroke-width="1.2"/><path d="M13 12 V34 M27 12 V34" stroke="#8a6a1c" stroke-width="1.4"/>`,
  bin: `<path d="M9 12 H31 L29 36 H11 Z" fill="#6fb36f" stroke="${OUT}" stroke-width="1.2" stroke-linejoin="round"/><rect x="6" y="8" width="28" height="5" rx="1.5" fill="#559955" stroke="${OUT}" stroke-width="1.2"/><path d="M16 17 V32 M20 17 V32 M24 17 V32" stroke="#3f7f3f" stroke-width="1.4"/>`,
  lamppost: `<rect x="17" y="12" width="4" height="25" fill="#4b5b6b" stroke="${OUT}" stroke-width="1"/><rect x="13" y="35" width="12" height="3.4" fill="#4b5b6b" stroke="${OUT}" stroke-width="1"/><path d="M12 12 L14 4 H24 L26 12 Z" fill="#ffe27a" stroke="${OUT}" stroke-width="1.2" stroke-linejoin="round"/><rect x="12" y="11" width="14" height="3" fill="#4b5b6b"/>`,
};
