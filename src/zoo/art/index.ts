import { type AnimalLook, type Frame, makeA } from './animal-kit';
import { FAMILIES } from './animals';
import { type Ctx, placed } from './kit';

export type { AnimalLook, Frame, PoseName } from './animal-kit';
export { FAMILIES };

/** Draws an animal standing on the ground at picture position (x, y), facing right (or left when `flip`). */
export function drawAnimal(ctx: Ctx, species: AnimalLook, frame: Frame, x: number, y: number, scale = 1, flip = false): void {
  const fn = FAMILIES[species.shape] ?? FAMILIES.cat;
  placed(ctx, x, y, scale, flip, () => fn(makeA(ctx, species, frame)));
}

export { drawVisitor, drawStaff, drawBubble, drawEmoji, visitorLook, fromGuest, personHeight, STAFF_ROLES, BUBBLE_ICONS, FACES, PERSON_POSES, SKIN_TONES } from './people';
export type { VisitorLook, PersonFrame, PersonPose, StaffRole, BubbleIcon, HairStyle, HatKind, Face, Carry, Accessory } from './people';

export { drawBuilding, BUILDING_IDS, BUILDINGS } from './buildings';
export type { GateStyle } from './buildings';

export { drawDecor, DECOR_IDS, DECOR } from './decor';
export { wallKind, parseWall, wallPostAt, PAINT as WALL_PAINT, HEIGHT_OF as WALL_HEIGHT, mainOf as wallMain, glowOf as wallGlow } from './walls';
export { drawTerrain, drawFence, drawFenceBack, drawFenceFront, TERRAIN_KINDS, FENCE_KINDS, terrainColour } from './terrain';
export type { TerrainKind, FenceKind, FenceEdges } from './terrain';
export { ART_ITEMS, TERRAIN_ITEMS, FENCE_ITEMS } from './catalogue-art';
export type { ArtItem } from './catalogue-art';

export { drawMeerkat, MEERKAT_W, MEERKAT_H } from './guide';
export type { MeerkatFrame } from './guide';
